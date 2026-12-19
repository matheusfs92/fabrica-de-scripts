#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Coletor de encartes e preços de mercados de São Leopoldo/RS.
Uso:  python3 coletor.py
Fontes reais, sem precisar da Muse:
 1. Macromix Atacado: API pública do CMS do site
    (macromix-cms.azurewebsites.net/encartes) — encartes com título,
    validade, capa e link; e /ofertas (produtos com preço, quando a
    oferta está dentro da validade).
 2. Rissul Online: páginas de categoria com preços publicados
    (JSON-LD) — arroz, papel higiênico e ofertas.
Grava dados.json ao lado; encartes-mercados.html lê e compara.
Limite honesto: encarte do Macromix é imagem no Issuu; o preço de
dentro da imagem não vira número automático (entra capa + link).
Nunca inventa preço: só o que a fonte publica.
"""
import json, re, sys, unicodedata
from datetime import datetime, timezone, timedelta
from pathlib import Path
from urllib.request import Request, urlopen

AQUI = Path(__file__).resolve().parent
MACROMIX_API = "https://macromix-cms.azurewebsites.net"
RISSUL_PAGINAS = [
    ("cesta", "https://www.rissul.com.br/mercearia/cereais/arroz"),
    ("higiene", "https://www.rissul.com.br/limpeza/cuidados-com-o-banheiro/papel-higienico"),
    ("cesta", "https://www.rissul.com.br/ofertas-nestle"),
]
OUTRAS_FONTES = [
    {"mercado": "Macromix Atacado (ofertas)", "url": "https://macromixatacado.com.br/ofertas"},
    {"mercado": "Atacadão São Leopoldo", "url": "https://ofertas.seusfolhetos.com.br/lojas/sao-leopoldo/atacadao/av-arnaldo-pereira-da-silva-1223"},
    {"mercado": "Rissul Online", "url": "https://www.rissul.com.br/"},
    {"mercado": "Zaffari", "url": "https://www.zaffari.com.br/ofertas"},
    {"mercado": "Bourbon Supermercados", "url": "https://www.bourbonsupermercados.com.br/"},
]
CESTA = ["arroz", "feijao", "acucar", "cafe", "oleo", "farinha", "macarrao",
         "leite", "ovo", "frango", "carne", "banana", "batata", "tomate",
         "cebola", "pao", "manteiga", "margarina", "sal", "fuba", "aveia"]
HIGIENE = ["papel higienico", "sabonete", "shampoo", "condicionador",
           "creme dental", "pasta de dente", "escova de dente", "desodorante",
           "absorvente", "fralda", "detergente", "sabao em po", "amaciante",
           "agua sanitaria", "desinfetante", "alcool"]


def sem_acento(s):
    return unicodedata.normalize("NFD", str(s)).encode("ascii", "ignore").decode().lower()


def baixar(url):
    req = Request(url, headers={"User-Agent": "Mozilla/5.0 (coletor-encartes-matheus)",
                                "Accept": "application/json,text/html"})
    with urlopen(req, timeout=40) as r:
        return r.read().decode("utf-8", "ignore")


def categoria(nome, padrao="outros"):
    chave = sem_acento(nome)
    if any(h in chave for h in HIGIENE):
        return "higiene"
    if any(c in chave for c in CESTA):
        return "cesta"
    return padrao


def data_br(iso):
    try:
        return datetime.fromisoformat(iso.replace("Z", "+00:00")).strftime("%d/%m/%Y")
    except Exception:
        return iso or ""


def coletar_macromix(saida):
    hoje = datetime.now(timezone.utc)
    try:
        encartes = json.loads(baixar(MACROMIX_API + "/encartes"))
    except Exception as e:
        saida["avisos"].append(f"Macromix encartes: API não respondeu ({e})")
        encartes = []
    for e in encartes:
        fim = e.get("dataFim") or ""
        try:
            vigente = datetime.fromisoformat(fim.replace("Z", "+00:00")) >= hoje
        except Exception:
            vigente = False
        saida["encartes"].append({
            "mercado": "Macromix Atacado", "titulo": e.get("titulo", "Encarte"),
            "inicio": data_br(e.get("dataInicio", "")), "fim": data_br(fim),
            "vigente": vigente, "link": e.get("url") or "https://macromixatacado.com.br/ofertas",
            "capa": (e.get("thumbnail") or {}).get("url", ""),
            "fonte": "https://macromixatacado.com.br/ofertas"})
    try:
        ofertas = json.loads(baixar(MACROMIX_API + "/ofertas"))
    except Exception as e:
        saida["avisos"].append(f"Macromix ofertas: API não respondeu ({e})")
        return
    atuais = 0
    for o in ofertas:
        try:
            if datetime.fromisoformat((o.get("dataFinal") or "").replace("Z", "+00:00")) < hoje:
                continue
        except Exception:
            continue
        atuais += 1
        for item in o.get("itens") or []:
            nome = (item.get("DescricaoProduto") or "").strip()
            try:
                preco = float(item.get("PrecoReais") or 0) + float(item.get("PrecoCentavos") or 0) / 100
            except Exception:
                continue
            if nome and preco > 0:
                saida["produtos"].append({
                    "produto": nome, "preco": round(preco, 2), "mercado": "Macromix Atacado",
                    "categoria": categoria(nome), "encarte": o.get("titulo", ""),
                    "validade": f"{data_br(o.get('dataInicio',''))} a {data_br(o.get('dataFinal',''))}",
                    "fonte": "https://macromixatacado.com.br/ofertas",
                    "imagem": item.get("ImageUrl", "")})
    if not atuais:
        saida["avisos"].append("Macromix: encartes atuais são imagem (Issuu); "
                                "a API de produtos com preço está sem oferta vigente — "
                                "preço do encarte conferir na capa/link.")


def produtos_jsonld(html):
    achados = []
    for bloco in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            dados = json.loads(bloco)
        except Exception:
            continue
        pilha = [dados]
        while pilha:
            no = pilha.pop()
            if isinstance(no, dict):
                if no.get("@type") == "Product" and no.get("name"):
                    oferta = no.get("offers") or {}
                    if isinstance(oferta, list):
                        oferta = oferta[0] if oferta else {}
                    preco = oferta.get("price") or oferta.get("lowPrice")
                    if preco:
                        achados.append((no["name"], float(preco),
                                        "OutOfStock" in str(oferta.get("availability", ""))))
                pilha.extend(no.values())
            elif isinstance(no, list):
                pilha.extend(no)
    return achados


def coletar_rissul(saida):
    for cat, url in RISSUL_PAGINAS:
        try:
            html = baixar(url)
        except Exception as e:
            saida["avisos"].append(f"Rissul {url}: não abriu ({e})")
            continue
        for nome, preco, sem_estoque in produtos_jsonld(html):
            if sem_estoque:
                continue
            saida["produtos"].append({
                "produto": nome.strip(), "preco": round(preco, 2), "mercado": "Rissul Online",
                "categoria": categoria(nome, cat), "encarte": "Loja online (preço publicado)",
                "validade": "conferir na loja", "fonte": url, "imagem": ""})


def arquivar_historico(saida):
    """Guarda a coleta de hoje no historico.json (preços + encartes).
    É isso que alimenta o gráfico de aumentos da página: cada vez que o
    coletor roda, entra um ponto novo. Nunca apaga registro antigo e
    nunca repete o mesmo preço do mesmo produto no mesmo dia."""
    caminho = AQUI / "historico.json"
    try:
        hist = json.loads(caminho.read_text("utf-8"))
    except Exception:
        hist = {"precos": [], "encartes": []}
    hoje = (datetime.now(timezone.utc) - timedelta(hours=3)).strftime("%Y-%m-%d")
    vistos = {(p["data"], sem_acento(p["produto"]), p["mercado"], p["preco"])
              for p in hist.get("precos", [])}
    novos = 0
    for p in saida["produtos"]:
        k = (hoje, sem_acento(p["produto"]), p["mercado"], p["preco"])
        if k not in vistos:
            hist.setdefault("precos", []).append({
                "data": hoje, "produto": p["produto"], "preco": p["preco"],
                "mercado": p["mercado"], "categoria": p["categoria"],
                "fonte": p.get("fonte", ""), "origem": p.get("encarte", "")})
            vistos.add(k); novos += 1

    # Preços conferidos à mão entram no histórico só com a data em que
    # foram conferidos (validade dd/mm/aaaa) — nunca como coleta de hoje.
    try:
        conferidos = json.loads((AQUI / "precos-conferidos.json").read_text("utf-8"))
    except Exception:
        conferidos = {"produtos": []}
    for p in conferidos.get("produtos", []):
        m = re.fullmatch(r"(\d{2})/(\d{2})/(\d{4})", (p.get("validade") or "").strip())
        if not m:
            continue
        data = f"{m.group(3)}-{m.group(2)}-{m.group(1)}"
        k = (data, sem_acento(p["produto"]), p["mercado"], p["preco"])
        if k not in vistos:
            hist.setdefault("precos", []).append({
                "data": data, "produto": p["produto"], "preco": p["preco"],
                "mercado": p["mercado"], "categoria": p["categoria"],
                "fonte": p.get("fonte", ""), "origem": p.get("encarte", "")})
            vistos.add(k); novos += 1
    enc_vistos = {(sem_acento(e["titulo"]), e["inicio"]) for e in hist.get("encartes", [])}
    for e in saida["encartes"]:
        k = (sem_acento(e["titulo"]), e["inicio"])
        if k not in enc_vistos:
            hist.setdefault("encartes", []).append(e); enc_vistos.add(k)
    hist["precos"].sort(key=lambda p: (p["data"], p["produto"]))
    hist["atualizado_em"] = datetime.now(timezone.utc).isoformat()
    hist.setdefault("nota", "Histórico real: cada registro é um preço "
                    "publicado/conferido naquela data, com fonte. Nada é estimado.")
    caminho.write_text(json.dumps(hist, ensure_ascii=False, indent=1), "utf-8")
    print(f"histórico: +{novos} preços de hoje | total {len(hist['precos'])} registros, "
          f"{len(hist['encartes'])} encartes guardados")


def verificar_lojas():
    """Lojas e comércios: a busca da IA confere encarte/validade em fonte
    real e grava lojas-comercios.json; este script confere se cada link
    continua vivo e avisa o que quebrou (não apaga nada sozinho)."""
    caminho = AQUI / "lojas-comercios.json"
    if not caminho.exists():
        print("lojas: lojas-comercios.json não existe ainda"); return
    dados = json.loads(caminho.read_text("utf-8"))
    vivos = quebrados = 0
    for loja in dados.get("lojas", []):
        for campo in ("link", "fonte_oficial"):
            url = loja.get(campo, "")
            if not url:
                continue
            try:
                req = Request(url, method="HEAD",
                              headers={"User-Agent": "Mozilla/5.0"})
                with urlopen(req, timeout=15) as r:
                    codigo = r.status
            except Exception as e:
                codigo = getattr(e, "code", 0)
            # 403/405 = site bloqueia robô, mas o link existe p/ pessoa
            if codigo and codigo < 400 or codigo in (403, 405):
                vivos += 1
            else:
                quebrados += 1
                print(f"lojas: LINK QUEBRADO {loja['nome']} ({campo}) "
                      f"HTTP {codigo} {url}")
    print(f"lojas e comércios: {len(dados.get('lojas', []))} lojas | "
          f"links vivos {vivos} | quebrados {quebrados}")


def main():
    saida = {"atualizado_em": datetime.now(timezone.utc).isoformat(),
             "cidade": "São Leopoldo/RS", "encartes": [], "produtos": [],
             "outras_fontes": OUTRAS_FONTES, "avisos": []}
    coletar_macromix(saida)
    coletar_rissul(saida)
    vistos, unicos = set(), []
    for p in saida["produtos"]:
        k = (p["mercado"], sem_acento(p["produto"]), p["preco"])
        if k not in vistos:
            vistos.add(k); unicos.append(p)
    saida["produtos"] = sorted(unicos, key=lambda p: (p["categoria"], p["preco"]))
    saida["encartes"].sort(key=lambda e: (not e["vigente"], e["fim"]))
    (AQUI / "dados.json").write_text(json.dumps(saida, ensure_ascii=False, indent=1), "utf-8")
    arquivar_historico(saida)
    verificar_lojas()
    print(f"encartes: {len(saida['encartes'])} | produtos com preço: {len(saida['produtos'])}")
    for a in saida["avisos"]:
        print("aviso:", a)
    return 0


if __name__ == "__main__":
    sys.exit(main())
