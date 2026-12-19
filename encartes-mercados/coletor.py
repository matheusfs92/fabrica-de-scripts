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
import hashlib, ipaddress, json, re, socket, sys, unicodedata
from datetime import datetime, timezone, timedelta
from pathlib import Path
from urllib.parse import urljoin, urlparse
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


# São Leopoldo é UTC-3 fixo (o Brasil não tem mais horário de verão).
# A API do Macromix manda as datas em UTC: o fim "2026-12-20T01:30Z" é
# 19/12 às 22:30 aqui — sem converter, a validade aparece um dia a mais.
FUSO_SAO_LEOPOLDO = timezone(timedelta(hours=-3))


def parse_iso(iso):
    dt = datetime.fromisoformat(str(iso).replace("Z", "+00:00"))
    return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)


def data_br(iso):
    try:
        return parse_iso(iso).astimezone(FUSO_SAO_LEOPOLDO).strftime("%d/%m/%Y")
    except Exception:
        return iso or ""


def coletar_macromix(saida):
    agora = datetime.now(timezone.utc)
    try:
        encartes = json.loads(baixar(MACROMIX_API + "/encartes"))
    except Exception as e:
        saida["avisos"].append(f"Macromix encartes: API não respondeu ({e})")
        encartes = []
    for e in encartes:
        fim = e.get("dataFim") or ""
        try:
            # vigente de verdade: já começou E ainda não acabou.
            # Encarte que começa depois (ex.: dia 21 visto no dia 19)
            # não conta como vigente.
            vigente = parse_iso(e.get("dataInicio", "")) <= agora <= parse_iso(fim)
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
            if parse_iso(o.get("dataFinal") or "") < agora:
                continue          # já venceu
            try:
                if parse_iso(o.get("dataInicio") or "") > agora:
                    continue      # ainda não começou
            except Exception:
                pass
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
    enc_guardados = {(sem_acento(e["titulo"]), e["inicio"]): e
                     for e in hist.get("encartes", [])}
    for e in saida["encartes"]:
        k = (sem_acento(e["titulo"]), e["inicio"])
        if k in enc_guardados:
            # mesmo encarte: atualiza fim/vigente/link/capa com a coleta
            # de hoje (corrige validade gravada errada), sem duplicar
            # nem apagar o registro guardado.
            enc_guardados[k].update(e)
        else:
            hist.setdefault("encartes", []).append(e); enc_guardados[k] = e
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


# ===== encartes salvos NO SITE (arquivos locais, não link externo) =====
# Pedido do Matheus (19/12/2026): o encarte tem que ficar guardado no
# site dele, seguro — não só apontar para o site da loja/Issuu, que pode
# sair do ar. O script baixa as imagens/PDFs do encarte para a pasta
# arquivos/ (servida pelo próprio GitHub Pages) e grava o índice em
# arquivos.json, que as páginas leem para mostrar/abrir o arquivo local.
# Segurança: só HTTPS público, só imagem (PNG/JPG/WEBP/GIF) ou PDF
# conferidos pela assinatura do arquivo (magic bytes), tamanho limitado,
# sha256 de cada arquivo, HTML/JS de terceiro NUNCA é salvo nem servido.
PASTA_ARQUIVOS = AQUI / "arquivos"
LIMITE_ARQUIVO = 12 * 1024 * 1024      # 12 MB por imagem/PDF
LIMITE_PAGINA = 3 * 1024 * 1024        # página HTML só para achar as imagens
ASSINATURAS = [(b"\x89PNG\r\n\x1a\n", "png"), (b"\xff\xd8\xff", "jpg"),
               (b"GIF87a", "gif"), (b"GIF89a", "gif"), (b"%PDF-", "pdf")]


def slug(texto, limite=60):
    s = re.sub(r"[^a-z0-9]+", "-", sem_acento(texto)).strip("-")
    return (s[:limite].strip("-") or "encarte")


def tipo_real(corpo):
    """Tipo de verdade do arquivo, pela assinatura — não confia na
    extensão nem no Content-Type que o servidor declara."""
    for assinatura, ext in ASSINATURAS:
        if corpo.startswith(assinatura):
            return ext
    if corpo[:4] == b"RIFF" and corpo[8:12] == b"WEBP":
        return "webp"
    return None


def url_publica_https(url):
    """Só HTTPS e só endereço público (nada de rede interna/local)."""
    try:
        partes = urlparse(url)
        if partes.scheme != "https" or not partes.hostname:
            return False
        bloqueadas = [ipaddress.ip_network(r) for r in
                      ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16",
                       "127.0.0.0/8", "169.254.0.0/16", "100.64.0.0/10",
                       "::1/128", "fe80::/10", "fc00::/7")]
        for info in socket.getaddrinfo(partes.hostname, 443, proto=socket.IPPROTO_TCP):
            ip = ipaddress.ip_address(info[4][0])
            # 198.18.0.0/15 é a faixa que o proxy de DNS de alguns
            # ambientes usa para nome público; rede interna de verdade
            # (faixas acima) continua bloqueada.
            if ip.is_loopback or ip.is_link_local or ip.is_multicast \
                    or ip.is_unspecified or any(ip in r for r in bloqueadas):
                return False
        return True
    except Exception:
        return False


def baixar_seguro(url, limite=LIMITE_ARQUIVO):
    """Baixa com trava: HTTPS público, redirecionamento só para HTTPS
    público e tamanho limitado. Devolve (url_final, corpo) ou None."""
    if not url_publica_https(url):
        return None
    try:
        req = Request(url, headers={"User-Agent": "Mozilla/5.0 (coletor-encartes-matheus)",
                                    "Accept": "image/*,application/pdf,text/html"})
        with urlopen(req, timeout=30) as r:
            if not url_publica_https(r.geturl()):
                return None
            corpo = r.read(limite + 1)
            if len(corpo) > limite:
                return None
            return r.geturl(), corpo
    except Exception:
        return None


def salvar_arquivo(url, pasta_rel, nome_base, ja_salvos):
    """Baixa uma imagem/PDF e guarda em arquivos/<pasta_rel>/.
    Se a mesma URL já foi salva antes e o arquivo existe, reaproveita
    (não baixa de novo). Nome leva o começo do sha256: conteúdo
    diferente nunca sobrescreve o guardado."""
    if url in ja_salvos and (AQUI.parent / ja_salvos[url]["arquivo"]).exists():
        return ja_salvos[url]
    baixado = baixar_seguro(url)
    if not baixado:
        return None
    url_final, corpo = baixado
    ext = tipo_real(corpo)
    if not ext or len(corpo) < 2000:      # ícone/lixo não entra
        return None
    sha = hashlib.sha256(corpo).hexdigest()
    destino = PASTA_ARQUIVOS / pasta_rel
    destino.mkdir(parents=True, exist_ok=True)
    nome = f"{nome_base}-{sha[:8]}.{ext}"
    caminho = destino / nome
    if not caminho.exists():
        caminho.write_bytes(corpo)
    registro = {"arquivo": f"encartes-mercados/arquivos/{pasta_rel}/{nome}",
                "tipo": ext, "bytes": len(corpo), "sha256": sha,
                "url_original": url, "url_final": url_final,
                "baixado_em": datetime.now(timezone.utc).isoformat()}
    ja_salvos[url] = registro
    return registro


def paginas_issuu(link_embed):
    """Acha TODAS as páginas do folheto no Issuu: a página pública do
    documento (issuu.com/<loja>/docs/<doc>) publica o número de páginas
    e a base das imagens (image.isu.pub/.../jpg/page_N.jpg). Devolve as
    URLs na ordem; se não achar, [] e fica só a capa — sem inventar."""
    m = re.search(r"[?&]d=([^&]+)&u=([^&]+)", link_embed or "")
    if not m:
        return []
    baixado = baixar_seguro(f"https://issuu.com/{m.group(2)}/docs/{m.group(1)}",
                            LIMITE_PAGINA)
    if not baixado:
        return []
    html = baixado[1].decode("utf-8", "ignore").replace("\\/", "/")
    base = re.search(r"(https://image\.isu\.pub/[^\"' ]+?/)page_1", html)
    total = re.search(r'pageCount\\?"\s*:\s*(\d+)', html)
    if not base:
        return []
    n = min(int(total.group(1)) if total else 1, 60)
    return [f"{base.group(1)}page_{i}.jpg" for i in range(1, n + 1)]

def imagens_da_pagina(url_pagina):
    """Numa página de loja/folheto, acha os candidatos a arquivo do
    encarte: PDF ligado, og:image e imagens grandes de campanha.
    A página em si nunca é salva. Devolve URLs absolutas, sem repetir."""
    baixado = baixar_seguro(url_pagina, LIMITE_PAGINA)
    if not baixado:
        return []
    url_final, corpo = baixado
    if tipo_real(corpo) == "pdf":
        return [url_pagina]
    html = corpo.decode("utf-8", "ignore")
    candidatos = []
    for padrao in (r'property=["\']og:image["\'][^>]*content=["\']([^"\']+)',
                   r'content=["\']([^"\']+)["\'][^>]*property=["\']og:image',
                   r'name=["\']twitter:image["\'][^>]*content=["\']([^"\']+)'):
        candidatos += re.findall(padrao, html, re.I)
    for pdf in re.findall(r'href=["\']([^"\']+\.pdf(?:\?[^"\']*)?)["\']', html, re.I):
        if any(k in sem_acento(pdf) for k in
               ("encarte", "folheto", "catalogo", "oferta", "tabloide", "jornal")):
            candidatos.append(pdf)   # PDF de termos/privacidade não entra
    for src in re.findall(r'<img[^>]+(?:src|data-src)=["\']([^"\']+)["\']', html, re.I):
        chave = sem_acento(src)
        if any(t in chave for t in ("encarte", "folheto", "catalogo", "oferta",
                                    "campanha", "banner", "tabloide", "jornal")) \
                and not any(t in chave for t in ("logo", "icon", "sprite", "avatar",
                                                 "selo", "badge", "sticker")):
            candidatos.append(src)
    vistos, urls = set(), []
    for c in candidatos:
        u = urljoin(url_final, c.replace("&amp;", "&"))
        if u.startswith("https://") and u not in vistos:
            vistos.add(u); urls.append(u)
    return urls[:14]


def arquivar_arquivos(saida):
    """Baixa os encartes (mercados + lojas) para dentro do site e grava
    arquivos.json. Histórico: encarte antigo continua guardado mesmo
    quando sai da lista atual; nada é apagado."""
    caminho_indice = AQUI / "arquivos.json"
    try:
        indice = json.loads(caminho_indice.read_text("utf-8"))
    except Exception:
        indice = {"encartes": []}
    por_id = {e["id"]: e for e in indice.get("encartes", [])}
    ja_salvos = {}
    for e in indice.get("encartes", []):
        for a in e.get("arquivos", []):
            ja_salvos[a["url_original"]] = a

    def registrar(id_encarte, dados, urls, rotulos):
        arquivos, falhas = [], 0
        for url, rotulo in zip(urls, rotulos):
            reg = salvar_arquivo(url, id_encarte, rotulo, ja_salvos)
            if reg:
                if all(reg["sha256"] != a["sha256"] for a in arquivos):
                    arquivos.append(reg)
                falhas = 0
            else:
                falhas += 1
                if rotulo.startswith("pagina-") and falhas >= 2:
                    break          # acabou o folheto do Issuu
        antigo = por_id.get(id_encarte, {})
        juntos = {a["sha256"]: a for a in antigo.get("arquivos", [])}
        for a in arquivos:
            juntos[a["sha256"]] = a
        entrada = {**antigo, **dados, "id": id_encarte,
                   "arquivos": sorted(juntos.values(),
                                      key=lambda a: a["arquivo"]),
                   "total_bytes": sum(a["bytes"] for a in juntos.values()),
                   "conferido_em": datetime.now(timezone.utc).isoformat()}
        entrada["status"] = ("salvo neste site" if entrada["arquivos"]
                             else "não deu para baixar — só o link da fonte")
        por_id[id_encarte] = entrada
        return len(arquivos)

    novos = 0
    for e in saida.get("encartes", []):
        id_encarte = slug(f"macromix-{e['titulo']}-{e['inicio']}")
        urls, rotulos = [], []
        if e.get("capa"):
            urls.append(e["capa"]); rotulos.append("capa")
        paginas = paginas_issuu(e.get("link", ""))
        if e.get("capa"):
            paginas = paginas[1:]
        for n, url in enumerate(paginas, 2 if e.get("capa") else 1):
            urls.append(url); rotulos.append(f"pagina-{n:02d}")
        novos += registrar(id_encarte, {
            "tipo": "mercado", "nome": e["mercado"], "titulo": e["titulo"],
            "validade": f"{e['inicio']} a {e['fim']}", "vigente": e["vigente"],
            "fonte_url": e.get("link", "")}, urls, rotulos)

    try:
        lojas = json.loads((AQUI / "lojas-comercios.json").read_text("utf-8"))
    except Exception:
        lojas = {"lojas": []}
    for loja in lojas.get("lojas", []):
        id_encarte = slug(f"{loja.get('nome','loja')}-{loja.get('encarte','')}")
        urls = imagens_da_pagina(loja.get("link", ""))
        if not urls and loja.get("fonte_oficial") != loja.get("link"):
            urls = imagens_da_pagina(loja.get("fonte_oficial", ""))
        rotulos = [f"arquivo-{n:02d}" for n in range(1, len(urls) + 1)]
        novos += registrar(id_encarte, {
            "tipo": "loja", "nome": loja.get("nome", ""),
            "titulo": loja.get("encarte", ""), "validade": loja.get("validade", ""),
            "vigente": bool(loja.get("vigente")),
            "fonte_url": loja.get("link", "")}, urls, rotulos)

    indice["encartes"] = sorted(por_id.values(),
                                key=lambda e: (e["tipo"], not e.get("vigente"),
                                               e["nome"], e["titulo"]))
    indice["atualizado_em"] = datetime.now(timezone.utc).isoformat()
    indice["nota"] = ("Encartes guardados DENTRO deste site (pasta arquivos/): "
                      "imagem/PDF baixado da fonte, conferido pela assinatura do "
                      "arquivo e com sha256. Abrir aqui não depende do site da "
                      "loja continuar no ar. HTML de terceiro nunca é guardado. "
                      "Encarte antigo não é apagado.")
    caminho_indice.write_text(json.dumps(indice, ensure_ascii=False, indent=1), "utf-8")
    total_arquivos = sum(len(e["arquivos"]) for e in indice["encartes"])
    total_mb = sum(e["total_bytes"] for e in indice["encartes"]) / 1048576
    sem = [e["nome"] for e in indice["encartes"] if not e["arquivos"]]
    print(f"arquivos locais: {len(indice['encartes'])} encartes no índice, "
          f"{total_arquivos} arquivos salvos no site ({total_mb:.1f} MB)"
          + (f" | sem arquivo baixável: {', '.join(sem)}" if sem else ""))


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
    arquivar_arquivos(saida)
    print(f"encartes: {len(saida['encartes'])} | produtos com preço: {len(saida['produtos'])}")
    for a in saida["avisos"]:
        print("aviso:", a)
    return 0


if __name__ == "__main__":
    sys.exit(main())
