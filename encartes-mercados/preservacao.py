#!/usr/bin/env python3
"""Preservação permanente dos encartes (decisão do Matheus, 20/12/2026).

Regra: nenhum encarte vencido, cópia, página, print, preço histórico ou
metadado é excluído automaticamente. Vencido sai da oferta vigente e do
menor preço atual, mas fica guardado como referência histórica para
comparar a inflação ano a ano baseada nos encartes acompanhados.

Este módulo: metadados mínimos, reconciliação de arquivos no disco fora
do índice (sem apagar nada), inventário com sha256 e comparação ano a
ano (mesmo produto+marca+tamanho/unidade, mesmo local quando possível).
Não inventa dado faltante: marca "não informado".
"""
import hashlib
import json
import re
import statistics
import unicodedata
from datetime import datetime, timezone
from pathlib import Path

AQUI = Path(__file__).resolve().parent
NAO = "não informado"
REGRA = ("Preservação permanente (20/12/2026): encarte vencido, cópia, "
         "página, print, preço histórico e metadado nunca são excluídos "
         "automaticamente. Vencido é referência histórica pesquisável e "
         "folheável localmente; só sai da oferta vigente/menor preço atual.")


def sem_acento(t):
    return "".join(c for c in unicodedata.normalize("NFKD", str(t or ""))
                   if not unicodedata.combining(c)).lower()


def normalizar_produto(nome):
    t = sem_acento(nome)
    t = re.sub(r"\(.*?\)", " ", t)
    t = re.sub(r"[^a-z0-9]+", " ", t).strip()
    return re.sub(r"\s+", " ", t)


_TAM = re.compile(r"(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|un|unidades?|rolos?|m)\b", re.I)


def tamanho_unidade(nome):
    m = _TAM.search(str(nome or ""))
    if not m:
        return NAO, NAO, None
    q = float(m.group(1).replace(",", "."))
    u = m.group(2).lower()
    if u == "g":
        return f"{m.group(1)}g", "kg", q / 1000
    if u == "ml":
        return f"{m.group(1)}ml", "L", q / 1000
    if u in ("un", "unidade", "unidades"):
        return f"{m.group(1)}un", "un", q
    if u.startswith("rolo"):
        return f"{m.group(1)} rolos", "rolo", q
    return f"{m.group(1)}{u}", u, q


def metadados_preco(p, local=None, data=None):
    """Completa metadados mínimos sem inventar: faltante = não informado."""
    nome = p.get("produto") or p.get("nome") or ""
    tam, unidade, qtd = tamanho_unidade(nome)
    preco = p.get("preco", p.get("preco_brl"))
    clube = ("clube" in sem_acento(nome) or "clube" in sem_acento(p.get("obs", ""))
             or "clube" in sem_acento(p.get("origem", "")))
    return {
        "produto_normalizado": normalizar_produto(nome),
        "marca": p.get("marca") or NAO,
        "tamanho": p.get("tamanho") or tam,
        "unidade": p.get("unidade") or unidade,
        "preco_por_unidade": (round(preco / qtd, 4)
                              if preco and qtd else None),
        "tipo_preco": "clube" if clube else "normal",
        "local": local or p.get("mercado") or p.get("loja") or p.get("local") or NAO,
        "cidade": p.get("cidade") or NAO,
        "data_coleta": data or p.get("data") or p.get("data_coleta") or NAO,
        "validade": p.get("validade") or NAO,
        "fonte": p.get("fonte") or NAO,
        "ultima_conferencia": p.get("ultima_conferencia") or data or p.get("data") or NAO,
        "preservado": bool(p.get("preservado")),
    }


def enriquecer_preco(p, local=None, data=None):
    for k, v in metadados_preco(p, local, data).items():
        if p.get(k) in (None, ""):
            p[k] = v
    return p


def _datas_validade(texto):
    datas = re.findall(r"(\d{2})/(\d{2})/(\d{4})", str(texto or ""))
    iso = [f"{a}-{m}-{d}" for d, m, a in datas]
    return (iso[0] if iso else NAO, iso[-1] if iso else NAO)


def enriquecer_encarte(e):
    ini, fim = _datas_validade(e.get("validade"))
    e.setdefault("cidade", NAO)
    e.setdefault("validade_inicio", ini)
    e.setdefault("validade_fim", fim)
    e.setdefault("coletado_em", e.get("capturado_em") or e.get("conferido_em") or NAO)
    e.setdefault("fonte", e.get("fonte_url") or NAO)
    e["preservacao_permanente"] = True
    e.setdefault("arquivos_historicos", [])
    e.setdefault("ids_historicos", [])
    return e


def sha256_arquivo(caminho):
    h = hashlib.sha256()
    with open(caminho, "rb") as f:
        for bloco in iter(lambda: f.read(1 << 20), b""):
            h.update(bloco)
    return h.hexdigest()


def reconciliar_orfaos(indice, raiz_site):
    """Arquivo no disco fora do índice volta ao registro, sem apagar.

    Duplicado exato (mesmo sha256) fica registrado como cópia duplicada
    do arquivo indexado; cópia única entra em arquivos_historicos do
    encarte correspondente (ou de um registro histórico novo).
    Retorna (orfaos, duplicados, unicos_restaurados)."""
    encartes = indice.setdefault("encartes", [])
    por_sha, indexados = {}, set()
    for e in encartes:
        enriquecer_encarte(e)
        for a in e.get("arquivos", []) + e.get("arquivos_historicos", []):
            indexados.add(a["arquivo"])
            por_sha.setdefault(a.get("sha256"), (e, a))
            for dup in a.get("copias_duplicadas", []):
                indexados.add(dup["arquivo"])
    pasta = AQUI / "arquivos"
    orfaos = duplicados = unicos = 0
    if not pasta.exists():
        return 0, 0, 0
    for caminho in sorted(pasta.rglob("*")):
        if not caminho.is_file() or caminho.name.startswith("mini-"):
            continue
        rel = str(caminho.resolve().relative_to(Path(raiz_site).resolve()))
        if rel in indexados:
            continue
        orfaos += 1
        sha = sha256_arquivo(caminho)
        reg = {"arquivo": rel, "tipo": caminho.suffix.lstrip(".").lower(),
               "bytes": caminho.stat().st_size, "sha256": sha,
               "url_original": NAO, "baixado_em": NAO,
               "preservado_permanente": True}
        if sha in por_sha:
            _, alvo = por_sha[sha]
            dups = alvo.setdefault("copias_duplicadas", [])
            if all(d["arquivo"] != rel for d in dups):
                dups.append(reg)
            duplicados += 1
            continue
        # cópia única: anexa ao encarte cujo id é prefixo da pasta
        # (id antigo truncado) ou cria registro histórico próprio
        dir_nome = caminho.parent.name
        alvo = None
        for e in encartes:
            if e["id"].startswith(dir_nome[:40]) or dir_nome.startswith(e["id"][:40]):
                alvo = e
                break
        if alvo is None:
            alvo = enriquecer_encarte({
                "id": dir_nome, "tipo": "historico", "nome": NAO,
                "titulo": dir_nome, "validade": NAO, "vigente": False,
                "fonte_url": NAO, "arquivos": [], "status":
                "cópia histórica guardada neste site (registro restaurado)"})
            encartes.append(alvo)
        if all(a["arquivo"] != rel for a in alvo["arquivos_historicos"]):
            alvo["arquivos_historicos"].append(reg)
        por_sha[sha] = (alvo, reg)
        unicos += 1
    return orfaos, duplicados, unicos


def inventario(indice):
    itens = []
    for e in indice.get("encartes", []):
        for grupo in ("arquivos", "arquivos_historicos"):
            for a in e.get(grupo, []):
                itens.append({"encarte_id": e["id"], "local": e.get("nome"),
                              "titulo": e.get("titulo"),
                              "validade": e.get("validade"),
                              "vigente": bool(e.get("vigente")),
                              "grupo": grupo, **a})
                for dup in a.get("copias_duplicadas", []):
                    itens.append({"encarte_id": e["id"], "local": e.get("nome"),
                                  "titulo": e.get("titulo"),
                                  "validade": e.get("validade"),
                                  "vigente": bool(e.get("vigente")),
                                  "grupo": "copia_duplicada", **dup})
    return {"gerado_em": datetime.now(timezone.utc).isoformat(),
            "regra": REGRA,
            "total_encartes": len(indice.get("encartes", [])),
            "total_arquivos_registrados": len(itens),
            "arquivos": itens}


def comparacao_ano_a_ano(registros):
    """registros: preços com data/produto/preco/local/categoria.

    Agrupa por produto normalizado (inclui tamanho no nome) + local;
    por ano usa a mediana das coletas. Variação contra o ano anterior
    disponível. Índice dos encartes acompanhados, não inflação oficial."""
    grupos = {}
    for p in registros:
        data = str(p.get("data") or p.get("data_coleta") or "")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", data) or not p.get("preco"):
            continue
        meta = metadados_preco(p)
        chave = (meta["produto_normalizado"], meta["tamanho"],
                 sem_acento(meta["local"]), meta["tipo_preco"])
        g = grupos.setdefault(chave, {
            "produto": p.get("produto"), "produto_normalizado": chave[0],
            "marca": meta["marca"], "tamanho": meta["tamanho"],
            "unidade": meta["unidade"], "local": meta["local"],
            "categoria": p.get("categoria") or NAO,
            "tipo_preco": meta["tipo_preco"], "anos": {}})
        g["anos"].setdefault(int(data[:4]), []).append(p["preco"])
    itens = []
    for g in grupos.values():
        anos = []
        anterior = None
        for ano in sorted(g["anos"]):
            precos = g["anos"][ano]
            mediana = round(statistics.median(precos), 2)
            item = {"ano": ano, "preco_mediana": mediana,
                    "preco_minimo": min(precos), "preco_maximo": max(precos),
                    "coletas": len(precos),
                    "variacao_rs": None, "variacao_pct": None,
                    "ano_anterior": None}
            if anterior:
                item["variacao_rs"] = round(mediana - anterior[1], 2)
                item["variacao_pct"] = round(
                    (mediana / anterior[1] - 1) * 100, 2)
                item["ano_anterior"] = anterior[0]
            anos.append(item)
            anterior = (ano, mediana)
        itens.append({**{k: v for k, v in g.items() if k != "anos"},
                      "anos": anos, "anos_comparaveis": len(anos)})
    itens.sort(key=lambda i: (-i["anos_comparaveis"], i["categoria"],
                              i["produto_normalizado"]))
    # resumo cesta/higiene: média geométrica das variações pareadas
    resumo = {}
    for cat in ("cesta", "higiene"):
        vars_ = [a["variacao_pct"] for i in itens if i["categoria"] == cat
                 for a in i["anos"] if a["variacao_pct"] is not None]
        resumo[cat] = {
            "pares_comparaveis": len(vars_),
            "variacao_media_pct": (round(statistics.mean(vars_), 2)
                                   if vars_ else None),
            "aviso": (None if vars_ else
                      "ainda não há o mesmo produto em anos diferentes "
                      "nesta categoria; nada é estimado")}
    anos_todos = sorted({a["ano"] for i in itens for a in i["anos"]})
    return {
        "regra": REGRA,
        "metodo": ("Mesmo produto normalizado + tamanho + local + tipo de "
                   "preço (clube/normal); preço do ano = mediana das "
                   "coletas guardadas. Índice dos encartes acompanhados, "
                   "NÃO é inflação oficial (IPCA)."),
        "anos_presentes": anos_todos,
        "aviso": (None if len(anos_todos) >= 2 else
                  "ainda não há anos suficientes para comparar; o "
                  "histórico segue guardado e a comparação aparece "
                  "sozinha quando houver o mesmo produto em outro ano"),
        "resumo_cesta_higiene": resumo,
        "produtos": itens,
    }
