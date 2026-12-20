#!/usr/bin/env python3
"""Gera a API pública (JSON estático) dos encartes de São Leopoldo.

Para outras IAs/programas lerem sem raspar HTML. Roda sozinho no fim
do coletor.py (todo dia no GitHub Actions) e também na mão:

    python3 encartes-mercados/gerar_api.py

Endpoints gerados em encartes-mercados/api/:
  index.json      manifesto: endpoints, contagens, regras de leitura
  encartes.json   todos os encartes (mercados + lojas) + cópias salvas
  precos.json     preços normalizados (atuais, conferidos e de lojas)
  historico.json  série histórica de preços + evolução por produto
  mercados.json   dados brutos dos mercados (dados.json)
  lojas.json      dados brutos das lojas (lojas-comercios.json)
  openapi.json    descrição OpenAPI 3.0 dos endpoints
E llms.txt na raiz do site + encartes-mercados/llms.txt.
"""
import json
import sys
sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent))
import preservacao
from datetime import datetime, timezone
from pathlib import Path

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent
BASE = "https://matheusfs92.github.io/fabrica-de-scripts/"
API = BASE + "encartes-mercados/api/"


def ler(nome, padrao):
    try:
        return json.loads((AQUI / nome).read_text("utf-8"))
    except Exception:
        return padrao


def gravar(caminho, obj):
    caminho.parent.mkdir(parents=True, exist_ok=True)
    caminho.write_text(json.dumps(obj, ensure_ascii=False, indent=1), "utf-8")


def precos_normalizados(dados, conferidos, lojas):
    out = []
    for p in dados.get("produtos", []):
        out.append({"tipo": "mercado", "produto": p.get("produto"),
                    "preco_brl": p.get("preco"), "local": p.get("mercado"),
                    "categoria": p.get("categoria"), "validade": p.get("validade"),
                    "encarte": p.get("encarte"), "fonte": p.get("fonte"),
                    "preservado": bool(p.get("preservado")),
                    "fonte_bloqueada": bool(p.get("fonte_bloqueada")),
                    "ultima_conferencia": p.get("ultima_conferencia"),
                    "estado_validade": p.get("estado_validade"),
                    "origem": ("preservado: fonte bloqueada, último dado bom"
                               if p.get("preservado") else "coleta automática")})
    for p in conferidos.get("produtos", []):
        out.append({"tipo": "mercado", "produto": p.get("produto"),
                    "preco_brl": p.get("preco"), "local": p.get("mercado"),
                    "categoria": p.get("categoria"), "validade": p.get("validade"),
                    "encarte": p.get("encarte"), "fonte": p.get("fonte"),
                    "origem": "conferido em fonte"})
    for loja in lojas.get("lojas", []):
        for p in loja.get("produtos", []):
            out.append({"tipo": "loja", "produto": p.get("nome"),
                        "preco_brl": p.get("preco"), "preco_de_brl": p.get("de"),
                        "local": loja.get("nome"), "categoria": loja.get("categoria"),
                        "validade": loja.get("validade"), "encarte": loja.get("encarte"),
                        "obs": p.get("obs"), "fonte": p.get("fonte"),
                        "origem": "conferido em fonte"})
    for p in out:
        meta = preservacao.metadados_preco(
            {"produto": p.get("produto"), "preco": p.get("preco_brl"),
             "validade": p.get("validade"), "fonte": p.get("fonte"),
             "obs": p.get("obs", ""), "preservado": p.get("preservado"),
             "ultima_conferencia": p.get("ultima_conferencia")},
            local=p.get("local"))
        for k, v in meta.items():
            p.setdefault(k, v)
    vistos, unicos = set(), []
    for p in out:
        k = (p["tipo"], p["local"], (p["produto"] or "").lower(), p["preco_brl"], p.get("validade"))
        if k not in vistos:
            vistos.add(k); unicos.append(p)
    return sorted(unicos, key=lambda p: (p["tipo"], p["preco_brl"] is None, p["preco_brl"] or 0))


def encartes_todos(dados, lojas, arquivos):
    salvos = {}
    for e in arquivos.get("encartes", []):
        salvos[e.get("id")] = {
            "status": e.get("status"),
            "tipo_copia": e.get("tipo_copia") or "encarte",
            "rotulo_copia": e.get("rotulo_copia"),
            "capturado_em": e.get("capturado_em"),
            "arquivos_salvos": [
                {"url": BASE + a["arquivo"], "tipo": a.get("tipo"),
                 "bytes": a.get("bytes"), "sha256": a.get("sha256")}
                for a in e.get("arquivos", [])],
            "arquivos_historicos_salvos": [
                {"url": BASE + a["arquivo"], "tipo": a.get("tipo"),
                 "bytes": a.get("bytes"), "sha256": a.get("sha256")}
                for a in e.get("arquivos_historicos", [])],
            "ids_historicos": e.get("ids_historicos", []),
            "cidade": e.get("cidade"), "validade_inicio": e.get("validade_inicio"),
            "validade_fim": e.get("validade_fim"),
            "coletado_em": e.get("coletado_em"),
            "preservacao_permanente": True}
    out = []
    for e in dados.get("encartes", []):
        out.append({"tipo": "mercado", "local": e.get("mercado"), "titulo": e.get("titulo"),
                    "inicio": e.get("inicio"), "fim": e.get("fim"),
                    "vigente": e.get("vigente"), "link_fonte": e.get("link"),
                    "capa_fonte": e.get("capa"), "fonte": e.get("fonte")})
    for loja in lojas.get("lojas", []):
        out.append({"tipo": "loja", "local": loja.get("nome"), "titulo": loja.get("encarte"),
                    "validade": loja.get("validade"), "vigente": loja.get("vigente"),
                    "categoria": loja.get("categoria"), "endereco": loja.get("local"),
                    "link_fonte": loja.get("link"), "fonte": loja.get("fonte_oficial"),
                    "encarte_id": loja.get("encarte_id"),
                    "tipo_copia": loja.get("tipo_copia") or "encarte",
                    "visualizacao": "local neste site (folheador), nunca site externo/agregador"})
    # cópias salvas dentro do site (histórico completo, mesmo vencido)
    copias = []
    for e in arquivos.get("encartes", []):
        copias.append({"id": e.get("id"), "tipo": e.get("tipo"), "local": e.get("nome"),
                       "titulo": e.get("titulo"), "validade": e.get("validade"),
                       "vigente": e.get("vigente"), "fonte": e.get("fonte_url"),
                       **salvos.get(e.get("id"), {})})
    return out, copias


def gerar():
    agora = datetime.now(timezone.utc).isoformat()
    dados = ler("dados.json", {})
    conferidos = ler("precos-conferidos.json", {})
    lojas = ler("lojas-comercios.json", {})
    hist = ler("historico.json", {})
    hist_lojas = ler("historico-lojas.json", {})
    arquivos = ler("arquivos.json", {})

    precos = precos_normalizados(dados, conferidos, lojas)
    encartes, copias = encartes_todos(dados, lojas, arquivos)
    total_arquivos = sum(len(c["arquivos_salvos"]) for c in copias)

    regras = [
        "Preço com validade passada é referência histórica, NÃO oferta atual: confira o campo validade/vigente antes de afirmar que algo está em oferta.",
        "Nunca invente preço: só use preco_brl presente nos registros, citando local, validade e fonte.",
        "Encarte de rede pode variar na loja física de São Leopoldo; preço online pode diferir do físico.",
        "arquivos_salvos são cópias guardadas neste site (imagem/PDF + sha256); encarte vencido continua guardado para comparação histórica.",
        "Atualização automática diária ~09:00 America/Sao_Paulo via GitHub Actions; atualizado_em indica a última geração.",
        preservacao.REGRA,
        "inflacao-ano-a-ano.json compara o mesmo produto+tamanho+local entre anos (mediana das coletas); é índice dos encartes acompanhados, NÃO inflação oficial.",
        "Produto com preservado=true: a fonte bloqueou/falhou na última coleta e o preço é o último dado bom, conferido em ultima_conferencia — NÃO é conferência de hoje. estado_validade=vencida é só referência histórica.",
    ]
    endpoints = {
        "index": API + "index.json",
        "encartes": API + "encartes.json",
        "precos": API + "precos.json",
        "historico": API + "historico.json",
        "inflacao_ano_a_ano": API + "inflacao-ano-a-ano.json",
        "inventario_preservacao": API + "inventario-preservacao.json",
        "mercados": API + "mercados.json",
        "lojas": API + "lojas.json",
        "openapi": API + "openapi.json",
        "llms_txt": BASE + "llms.txt",
        "pagina_mercados": BASE + "encartes-mercados.html",
        "pagina_lojas": BASE + "encartes-lojas.html",
    }
    gravar(AQUI / "api" / "encartes.json",
           {"atualizado_em": agora, "cidade": "São Leopoldo/RS", "regras": regras,
            "total_encartes": len(encartes), "total_copias_salvas": len(copias),
            "total_arquivos_salvos": total_arquivos,
            "encartes": encartes, "copias_salvas_neste_site": copias})
    gravar(AQUI / "api" / "precos.json",
           {"atualizado_em": agora, "cidade": "São Leopoldo/RS", "moeda": "BRL",
            "regras": regras, "total_precos": len(precos), "precos": precos})
    gravar(AQUI / "api" / "historico.json",
           {"atualizado_em": agora, "cidade": "São Leopoldo/RS", "regras": regras,
            "total_precos_mercados": len(hist.get("precos", [])),
            "total_precos_lojas": len(hist_lojas.get("produtos", [])),
            "precos_mercados": hist.get("precos", []),
            "encartes_mercados": hist.get("encartes", []),
            "precos_lojas": hist_lojas.get("produtos", []),
            "encartes_lojas": hist_lojas.get("encartes", []),
            "promocoes_lojas": hist_lojas.get("promocoes", []),
            "evolucao_lojas": hist_lojas.get("evolucao", [])})
    registros_ano = ([{**p, "local": p.get("mercado")}
                      for p in hist.get("precos", [])] +
                     [{**p, "local": p.get("loja")}
                      for p in hist_lojas.get("produtos", [])])
    anual = preservacao.comparacao_ano_a_ano(registros_ano)
    gravar(AQUI / "api" / "inflacao-ano-a-ano.json",
           {"atualizado_em": agora, "cidade": "São Leopoldo/RS",
            "regras": regras, **anual})
    inventario = ler("inventario-preservacao.json", None) or \
        preservacao.inventario(arquivos)
    gravar(AQUI / "api" / "inventario-preservacao.json", inventario)
    gravar(AQUI / "api" / "mercados.json", dados)
    gravar(AQUI / "api" / "lojas.json", lojas)
    gravar(AQUI / "api" / "index.json",
           {"nome": "Encartes São Leopoldo — API pública",
            "descricao": "Encartes, preços e histórico de mercados e lojas de São Leopoldo/RS, "
                         "coletados por script com fonte e data. JSON estático, sem chave, "
                         "feito para IAs e programas lerem.",
            "atualizado_em": agora, "cidade": "São Leopoldo/RS", "moeda": "BRL",
            "endpoints": endpoints, "regras_de_leitura": regras,
            "contagens": {"encartes": len(encartes), "copias_salvas": len(copias),
                          "arquivos_salvos": total_arquivos, "precos": len(precos),
                          "historico_precos_mercados": len(hist.get("precos", [])),
                          "historico_precos_lojas": len(hist_lojas.get("produtos", [])),
                          "lojas": len(lojas.get("lojas", []))},
            "como_buscar_produto": "Baixe precos.json e filtre produto (sem acento/caixa); "
                                   "menor preco_brl entre registros vigentes é o mais barato atual; "
                                   "historico.json traz a evolução no tempo do mesmo produto/local."})
    paths = {"/encartes-mercados/api/" + nome: {"get": {"summary": resumo, "responses": {
        "200": {"description": "JSON", "content": {"application/json": {}}}}}}
        for nome, resumo in [("index.json", "Manifesto da API"),
                             ("encartes.json", "Encartes + cópias salvas"),
                             ("precos.json", "Preços normalizados"),
                             ("historico.json", "Histórico e evolução"),
                             ("inflacao-ano-a-ano.json", "Inflação ano a ano dos encartes"),
                             ("inventario-preservacao.json", "Inventário de preservação com sha256"),
                             ("mercados.json", "Dados brutos mercados"),
                             ("lojas.json", "Dados brutos lojas")]}
    gravar(AQUI / "api" / "openapi.json",
           {"openapi": "3.0.0",
            "info": {"title": "Encartes São Leopoldo API", "version": "1.0.0",
                     "description": "JSON estático público, sem autenticação. " + " ".join(regras)},
            "servers": [{"url": BASE.rstrip("/")}], "paths": paths})

    llms = f"""# Encartes São Leopoldo — dados para IAs

> Encartes, preços e histórico de mercados e lojas de São Leopoldo/RS
> (projeto do Matheus), coletados por script com fonte e data.
> API JSON pública, sem chave: comece pelo manifesto.

## API (JSON)
- Manifesto: {endpoints['index']}
- Encartes + cópias salvas neste site: {endpoints['encartes']}
- Preços normalizados: {endpoints['precos']}
- Histórico/evolução de preços: {endpoints['historico']}
- Inflação ano a ano dos encartes: {endpoints['inflacao_ano_a_ano']}
- Inventário de preservação (sha256): {endpoints['inventario_preservacao']}
- OpenAPI: {endpoints['openapi']}

## Páginas
- Mercados: {endpoints['pagina_mercados']}
- Lojas e comércios: {endpoints['pagina_lojas']}

## Regras de leitura
""" + "\n".join("- " + r for r in regras) + f"""

Atualizado em: {agora}
"""
    (AQUI / "llms.txt").write_text(llms, "utf-8")
    # llms.txt da raiz é o geral (todos os projetos): regenera pelo
    # gerador central para a coleta diária não apagar os outros projetos.
    try:
        import sys
        sys.path.insert(0, str(RAIZ))
        import gerar_api_geral
        gerar_api_geral.gerar()
    except Exception as e:
        print(f"aviso: API geral não regenerada ({e}); llms.txt raiz mantido")
        if not (RAIZ / "llms.txt").exists():
            (RAIZ / "llms.txt").write_text(llms, "utf-8")
    print(f"api: {len(encartes)} encartes, {len(copias)} cópias salvas "
          f"({total_arquivos} arquivos), {len(precos)} preços -> encartes-mercados/api/")
    return 0


if __name__ == "__main__":
    raise SystemExit(gerar())
