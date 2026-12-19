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
Também baixa e arquiva encartes, promoções e preços das lojas e
comércios em historico-lojas.json (com data, fonte e impressão
digital da página baixada), para comparar no futuro mesmo depois
que a promoção acabar, e calcula a evolução de cada produto das
lojas (coletas, menor/maior preço e variação) que alimenta o
gráfico da página encartes-lojas.html. Roda sozinho todo dia no GitHub Actions
(.github/workflows/encartes.yml) e commita o histórico novo.
Limite honesto: encarte do Macromix é imagem no Issuu; o preço de
dentro da imagem não vira número automático (entra capa + link).
Nunca inventa preço: só o que a fonte publica.
"""
import hashlib, json, re, sys, unicodedata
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



def baixar_bytes(url, limite=2_000_000):
    """Baixa a página do encarte (até 2 MB) para arquivar a evidência:
    tamanho, impressão digital (sha256), título e imagem de capa
    (og:image) quando a página publica. Não republica a página."""
    req = Request(url, headers={"User-Agent": "Mozilla/5.0 (coletor-encartes-matheus)"})
    with urlopen(req, timeout=25) as r:
        corpo = r.read(limite + 1)[:limite]
        return r.status, corpo


def calcular_evolucao_lojas(hist):
    """Evolução dos valores das lojas: junta os preços arquivados por
    loja+produto e resume cada série (quantas coletas, primeiro e
    último preço com data, menor/maior e variação em %). É o que
    alimenta o gráfico e a lista 'subiu ou desceu?' da página das
    lojas. Só usa ponto com data e fonte já arquivado: o preço 'de'
    anunciado no encarte (preco_anterior) NÃO vira ponto antigo,
    porque ele não tem data de coleta."""
    series = {}
    for p in sorted(hist.get("produtos", []), key=lambda x: x["data"]):
        k = (p["loja"], sem_acento(p["produto"]))
        s = series.setdefault(k, {"loja": p["loja"], "produto": p["produto"],
                                  "categoria": p.get("categoria", ""),
                                  "pontos": []})
        if p.get("categoria"):
            s["categoria"] = p["categoria"]
        if s["pontos"] and s["pontos"][-1]["data"] == p["data"]:
            s["pontos"][-1] = {"data": p["data"], "preco": p["preco"]}
        else:
            s["pontos"].append({"data": p["data"], "preco": p["preco"]})
    evolucao = []
    for s in series.values():
        pts = s["pontos"]
        precos = [p["preco"] for p in pts]
        item = {"loja": s["loja"], "produto": s["produto"],
                "categoria": s["categoria"], "coletas": len(pts),
                "primeira_data": pts[0]["data"], "primeiro_preco": pts[0]["preco"],
                "ultima_data": pts[-1]["data"], "ultimo_preco": pts[-1]["preco"],
                "menor_preco": min(precos), "maior_preco": max(precos),
                "variacao_total_pct": None, "variacao_ultima_pct": None}
        if len(pts) >= 2:
            item["variacao_total_pct"] = round(
                (pts[-1]["preco"] - pts[0]["preco"]) / pts[0]["preco"] * 100, 2)
            item["variacao_ultima_pct"] = round(
                (pts[-1]["preco"] - pts[-2]["preco"]) / pts[-2]["preco"] * 100, 2)
        evolucao.append(item)
    evolucao.sort(key=lambda e: (-e["coletas"], e["loja"],
                                 sem_acento(e["produto"])))
    return evolucao


def arquivar_lojas():
    """Baixa e arquiva encartes, promoções, produtos e preços das lojas
    e comércios em historico-lojas.json. Cada rodada do coletor guarda
    uma foto datada do que estava publicado; registro antigo nunca é
    apagado e o mesmo produto/preço no mesmo dia não duplica. É isso
    que permite, no futuro, ver quanto custava e qual era a promoção.
    Preço e promoção entram com a data da conferência registrada em
    lojas-comercios.json (atualizado_em), não com a data da rodada:
    rodar o script de novo sem conferir fonte nova não inventa uma
    coleta nova nem um ponto falso no gráfico de evolução."""
    caminho_lojas = AQUI / "lojas-comercios.json"
    if not caminho_lojas.exists():
        print("arquivo lojas: lojas-comercios.json não existe ainda"); return
    dados = json.loads(caminho_lojas.read_text("utf-8"))
    caminho = AQUI / "historico-lojas.json"
    try:
        hist = json.loads(caminho.read_text("utf-8"))
    except Exception:
        hist = {"encartes": [], "promocoes": [], "produtos": [], "paginas_baixadas": []}
    hoje = (datetime.now(timezone.utc) - timedelta(hours=3)).strftime("%Y-%m-%d")
    # data em que os preços foram conferidos na fonte (busca da IA);
    # sem ela, vale hoje. É a data do ponto no gráfico de evolução.
    conferido = dados.get("atualizado_em", "")
    data_preco = conferido if re.fullmatch(r"\d{4}-\d{2}-\d{2}", conferido or "") else hoje

    enc_vistos = {(e["loja"], sem_acento(e["encarte"]), e["validade"])
                  for e in hist.get("encartes", [])}
    promo_vistos = {(p["data"], p["loja"], sem_acento(p["texto"]))
                    for p in hist.get("promocoes", [])}
    prod_vistos = {(p["data"], p["loja"], sem_acento(p["produto"]), p["preco"])
                   for p in hist.get("produtos", [])}
    pag_vistos = {(p["data"], p["loja"], p["url"])  # 1 registro/dia/loja: pagina social muda o hash a cada visita
                  for p in hist.get("paginas_baixadas", [])}
    novos = {"encartes": 0, "promocoes": 0, "produtos": 0, "paginas": 0}

    for loja in dados.get("lojas", []):
        nome = loja.get("nome", "")
        k = (nome, sem_acento(loja.get("encarte", "")), loja.get("validade", ""))
        if k not in enc_vistos:
            hist.setdefault("encartes", []).append({
                "primeira_vez_visto": hoje, "loja": nome,
                "categoria": loja.get("categoria", ""), "local": loja.get("local", ""),
                "encarte": loja.get("encarte", ""), "validade": loja.get("validade", ""),
                "vigente_na_coleta": bool(loja.get("vigente")),
                "capa": loja.get("capa", []), "link": loja.get("link", ""),
                "fonte_oficial": loja.get("fonte_oficial", "")})
            enc_vistos.add(k); novos["encartes"] += 1
        if loja.get("promocao"):
            k = (data_preco, nome, sem_acento(loja["promocao"]))
            if k not in promo_vistos:
                hist.setdefault("promocoes", []).append({
                    "data": data_preco, "loja": nome, "texto": loja["promocao"],
                    "validade": loja.get("validade", ""), "link": loja.get("link", "")})
                promo_vistos.add(k); novos["promocoes"] += 1
        for pr in loja.get("produtos", []):
            k = (data_preco, nome, sem_acento(pr.get("nome", "")), pr.get("preco"))
            if pr.get("nome") and pr.get("preco") and k not in prod_vistos:
                hist.setdefault("produtos", []).append({
                    "data": data_preco, "loja": nome, "produto": pr["nome"],
                    "categoria": loja.get("categoria", ""),
                    "preco": pr["preco"], "preco_anterior": pr.get("de"),
                    "obs": pr.get("obs", ""), "fonte": pr.get("fonte", "")})
                prod_vistos.add(k); novos["produtos"] += 1
        # baixa a página do encarte e arquiva a evidência (não a página)
        url = loja.get("link", "")
        if url:
            try:
                codigo, corpo = baixar_bytes(url)
                texto = corpo.decode("utf-8", "ignore")
                titulo = re.search(r"<title[^>]*>(.*?)</title>", texto, re.S | re.I)
                capa = re.search(r'property=["\']og:image["\'][^>]*content=["\']([^"\']+)', texto, re.I) \
                    or re.search(r'content=["\']([^"\']+)["\'][^>]*property=["\']og:image', texto, re.I)
                registro = {
                    "data": hoje, "loja": nome, "url": url, "http": codigo,
                    "bytes_baixados": len(corpo),
                    "sha256": hashlib.sha256(corpo).hexdigest(),
                    "titulo_pagina": re.sub(r"\s+", " ", titulo.group(1)).strip()[:200] if titulo else "",
                    "capa_url": capa.group(1) if capa else ""}
                k = (hoje, nome, url)
                if k not in pag_vistos:
                    hist.setdefault("paginas_baixadas", []).append(registro)
                    pag_vistos.add(k); novos["paginas"] += 1
            except Exception as e:
                print(f"arquivo lojas: não baixou {nome} ({getattr(e, 'code', e)}) {url}")

    for chave in ("encartes", "promocoes", "produtos", "paginas_baixadas"):
        hist.setdefault(chave, [])
    # completa a categoria de registro antigo (antes ela não era guardada)
    categoria_loja = {l.get("nome", ""): l.get("categoria", "")
                      for l in dados.get("lojas", [])}
    for p in hist["produtos"]:
        if not p.get("categoria"):
            p["categoria"] = categoria_loja.get(p["loja"], "")
    hist["produtos"].sort(key=lambda p: (p["data"], p["loja"], p["preco"]))
    hist["evolucao"] = calcular_evolucao_lojas(hist)
    hist["atualizado_em"] = datetime.now(timezone.utc).isoformat()
    hist["nota"] = ("Arquivo histórico real: cada registro é um encarte, promoção ou "
                    "preço publicado naquela data, com fonte. Página baixada fica "
                    "registrada por tamanho e sha256 (a página em si não é republicada). "
                    "A evolução resume cada produto das lojas (coletas, menor/maior "
                    "preço e variação) só com ponto datado; o preço 'de' do encarte "
                    "não vira coleta antiga. Nada é estimado e nada antigo é apagado.")
    caminho.write_text(json.dumps(hist, ensure_ascii=False, indent=1), "utf-8")
    com_variacao = sum(1 for e in hist["evolucao"] if e["coletas"] >= 2)
    print(f"arquivo lojas: +{novos['encartes']} encartes, +{novos['promocoes']} promoções, "
          f"+{novos['produtos']} produtos/preços, +{novos['paginas']} páginas baixadas | "
          f"total {len(hist['encartes'])} encartes, {len(hist['produtos'])} preços guardados | "
          f"evolução: {len(hist['evolucao'])} produtos acompanhados, "
          f"{com_variacao} já com variação (2+ coletas)")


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
    arquivar_lojas()
    print(f"encartes: {len(saida['encartes'])} | produtos com preço: {len(saida['produtos'])}")
    for a in saida["avisos"]:
        print("aviso:", a)
    return 0


if __name__ == "__main__":
    sys.exit(main())
