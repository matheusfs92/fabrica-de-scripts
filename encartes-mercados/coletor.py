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
 3. Rede Ávila Supermercados: página oficial de ofertas
    (redeavila.com.br/ofertas) — o encarte é imagem (Wix), então o
    script baixa e guarda as páginas do encarte dentro do site e
    arquiva no histórico; preço de dentro da imagem não vira número
    automático (preço conferido entra em precos-conferidos.json).
    Em 19/12/2026 a página oficial ainda mostrava encarte de
    11 a 14/04/2024: ele entra vencido/referência, nunca vigente.
 4. Supermercado Nunes (Campina): não tem site próprio; as ofertas
    saem no Facebook/Instagram. O script olha a página pública todo
    dia, tenta achar imagem de encarte e avisa quando a rede social
    bloqueia o robô — sem inventar oferta.
 5. Mercado Vandeco (Scharlau, @mercado_vandeco): oferta do dia no
    Instagram e plataforma de ofertas no link da bio (linktr.ee ->
    consulta.cpwhats.com.br/ofertas/...). O script olha o perfil
    público todo dia, acha a plataforma e lê os produtos com preço
    e validade dela direto para a comparação e o histórico.
 6. Grupo Economix: Super Economix (@supereconomix, lojas em São
    Leopoldo) e Eco Atacadista (@ecoatacadista_, Av. Mauá, 2035,
    Santos Dumont) são o mesmo grupo e publicam o mesmo encarte em
    coautoria — o vigia olha os dois perfis, mas deduplica link da
    bio, plataforma e produto igual para não contar a oferta 2x.
    Não foi achado site próprio de ofertas; a oferta sai no
    Instagram/Facebook oficial.
 7. São Jorge Vicentina (@saojorgevicentina, Rua Principal, 85,
    Vicentina): mesmo vigia de Instagram — perfil público, link da
    bio e plataforma de ofertas se houver.
 8. Encartes de Instagram (encartes-instagram.json): cópia DENTRO
    deste site, não só link externo — o script lê a página pública
    de incorporação do post e baixa cada página do carrossel para
    arquivos/ (sha256, dedupe). Vale para Economix/Eco (1 cópia só,
    mesmo encarte em coautoria), Vandeco e São Jorge.
 9. Encartes de Facebook (encartes-facebook.json): mesmo esquema —
    post público/share, imagem principal em tamanho cheio copiada
    para dentro do site (Rede Ávila, São Jorge, Diehl Atacadista;
    Nunes é vigiado na página pública e entra aqui quando houver
    post de encarte). Carrossel do Facebook só entrega a capa ao
    robô; quando o mesmo post existe no Instagram, o item traz
    "instagram_url" e TODAS as páginas são copiadas de lá, sem
    duplicar o encarte (ex.: Monaco, 6 páginas).
10. Diehl Atacadista (Av. Arnaldo Pereira da Silva, 05, Santos
    Dumont; facebook.com/diehlatacadista, link share enviado pelo
    Matheus em 19/12/2026): oferta sai no Facebook (Segunda do
    Frango, Terça e Quarta do Hortifruti). O script vigia o perfil
    todo dia e os posts de encarte listados em encartes-facebook.json
    são copiados para dentro do site com dedupe (mesmo post/imagem
    não entra 2x); o vigia do perfil não cria encarte solto para não
    duplicar o post já copiado.
11. Monaco Atacado (Av. São Borja, 606, Rio Branco;
    facebook.com/monacoatacadoevarejo, link share enviado pelo
    Matheus em 19/12/2026): mesmo esquema do Diehl — vigia diário
    do perfil + posts de encarte copiados de encartes-facebook.json
    (Carrinho Cheio Natal Monaco 18–20/12/2026, 6 páginas: capa +
    5 internas de preço, copiadas do post igual no Instagram
    @monacoatacado porque o carrossel do Facebook só entrega a capa).
12. Supermercado Vasconcelos (Av. Henrique Bier, 1091, Campina;
    facebook.com/people/Supermercado-Vasconcelos/100063652221667 e
    @supermercado.vasconcelos, link share enviado pelo Matheus em
    19/12/2026): mesmo esquema — vigia diário do perfil + posts de
    encarte copiados de encartes-facebook.json/encartes-instagram.json
    (Super Oferta 14/12, Hortifruti 02/12, Quarta do Açougue 16/12).
13. Maxireal Atacados (Sapiranga, Portão RS-240 e Estância Velha;
    facebook.com/maxirealatacados e @maxirealatacados, link share
    enviado pelo Matheus em 19/12/2026): mesmo esquema — vigia
    diário do perfil + bastante encarte copiado de
    encartes-instagram.json (Arrastão 18–20/12/2026 vigente e os
    anteriores de dezembro, vencidos/referência).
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
Correção 20/12/2026 — fonte bloqueada NÃO apaga o site: se uma
fonte bloquear/falhar (ex.: Instagram HTTP 429), o coletor preserva
o último dado bom dela (ultimo-bom.json, atualizado a cada coleta
com sucesso; ou os produtos do dados.json anterior), marcando cada
produto como preservado + fonte bloqueada + última conferência.
Oferta vencida preservada continua referência, nunca vigente, e
produto preservado NÃO entra no histórico como coleta de hoje.
Regra permanente 20/12/2026 (Matheus): nenhum encarte vencido, cópia,
página, print, preço histórico ou metadado é excluído automaticamente.
Vencido sai da oferta vigente/menor preço atual e fica guardado como
referência histórica pesquisável/folheável, para comparar a inflação
ano a ano baseada nos encartes. Ver preservacao.py.
"""
import hashlib, html as html_lib, ipaddress, json, os, re, shutil, socket, subprocess, sys, tempfile, unicodedata
from datetime import datetime, timezone, timedelta
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import preservacao
MACROMIX_API = "https://macromix-cms.azurewebsites.net"
RISSUL_PAGINAS = [
    ("cesta", "https://www.rissul.com.br/mercearia/cereais/arroz"),
    ("higiene", "https://www.rissul.com.br/limpeza/cuidados-com-o-banheiro/papel-higienico"),
    ("cesta", "https://www.rissul.com.br/ofertas-nestle"),
]
REDE_AVILA_URL = "https://www.redeavila.com.br/ofertas"
RISSUL_ENCARTES_URL = "https://www.rissul.com.br/encartes"
ZAFFARI_REVISTAS_URL = "https://www.zaffari.com.br/revista-oferta"
# Validade conferida NA IMAGEM do encarte (o script não lê texto de
# imagem): impressão das páginas -> (início, fim). Encarte novo, sem
# validade conferida, entra como "conferir", nunca como vigente.
REDE_AVILA_VALIDADE_CONFERIDA = {"45ef114d": ("11/04/2024", "14/04/2024")}
NUNES_FACEBOOK = "https://www.facebook.com/ComercialNunesLTDA"
NUNES_INSTAGRAM = "https://www.instagram.com/comercial.nunes/"
VANDECO_INSTAGRAM = "https://www.instagram.com/mercado_vandeco/"
ECO_INSTAGRAM = "https://www.instagram.com/ecoatacadista_/"
ECONOMIX_INSTAGRAM = "https://www.instagram.com/supereconomix/"
ECONOMIX_FACEBOOK = "https://www.facebook.com/Supereconomix"
SAO_JORGE_INSTAGRAM = "https://www.instagram.com/saojorgevicentina/"
DIEHL_FACEBOOK = "https://www.facebook.com/diehlatacadista"
DIEHL_SHARE = "https://www.facebook.com/share/1NJkbMyiky/"
MONACO_FACEBOOK = "https://www.facebook.com/monacoatacadoevarejo"
MONACO_SHARE = "https://www.facebook.com/share/p/1AXojneNnN/"
VASCONCELOS_FACEBOOK = "https://www.facebook.com/people/Supermercado-Vasconcelos/100063652221667/"
VASCONCELOS_SHARE = "https://www.facebook.com/share/1A9WUfYB1Y/"
VASCONCELOS_INSTAGRAM = "https://www.instagram.com/supermercado.vasconcelos/"
MAXIREAL_FACEBOOK = "https://www.facebook.com/maxirealatacados"
MAXIREAL_SHARE = "https://www.facebook.com/share/1JsmBjryMG/"
MAXIREAL_INSTAGRAM = "https://www.instagram.com/maxirealatacados/"
OUTRAS_FONTES = [
    {"mercado": "Macromix Atacado (ofertas)", "url": "https://macromixatacado.com.br/ofertas"},
    {"mercado": "Rede Ávila Supermercados (ofertas)", "url": REDE_AVILA_URL},
    {"mercado": "Supermercado Nunes — Campina (Facebook)", "url": NUNES_FACEBOOK},
    {"mercado": "Supermercado Nunes — Campina (Instagram)", "url": NUNES_INSTAGRAM},
    {"mercado": "Mercado Vandeco — Scharlau (Instagram)", "url": VANDECO_INSTAGRAM},
    {"mercado": "Grupo Economix — Super Economix (Instagram)", "url": ECONOMIX_INSTAGRAM},
    {"mercado": "Grupo Economix — Eco Atacadista, Av. Mauá (Instagram)", "url": ECO_INSTAGRAM},
    {"mercado": "Grupo Economix — Super Economix (Facebook)", "url": ECONOMIX_FACEBOOK},
    {"mercado": "São Jorge Vicentina — Rua Principal, 85 (Instagram)", "url": SAO_JORGE_INSTAGRAM},
    {"mercado": "Diehl Atacadista — Santos Dumont (Facebook)", "url": DIEHL_FACEBOOK},
    {"mercado": "Monaco Atacado — São Borja, 606 (Facebook)", "url": MONACO_FACEBOOK},
    {"mercado": "Supermercado Vasconcelos — Campina (Facebook)", "url": VASCONCELOS_FACEBOOK},
    {"mercado": "Supermercado Vasconcelos — Campina (Instagram)", "url": VASCONCELOS_INSTAGRAM},
    {"mercado": "Maxireal Atacados — Portão/Sapiranga/Estância Velha (Facebook)", "url": MAXIREAL_FACEBOOK},
    {"mercado": "Maxireal Atacados — Portão/Sapiranga/Estância Velha (Instagram)", "url": MAXIREAL_INSTAGRAM},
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


# ---------- preservação do último dado bom (correção 20/12/2026) ----------
# Problema real: em 20/12/2026 o Instagram respondeu HTTP 429 para
# Vandeco/Economix/Eco/São Jorge e a coleta do dia apagou as 29
# ofertas da plataforma do Vandeco do site (preços da API 141 -> 112).
# Regra: fonte bloqueada/falhando preserva o último dado bom, marcado
# como preservado/fonte bloqueada/última conferência — nunca some,
# nunca finge conferência de hoje, vencida continua referência.

def hoje_local():
    return (datetime.now(timezone.utc) - timedelta(hours=3)).date()


def estado_validade(validade, hoje=None):
    """'vigente' | 'vencida' | 'conferir' a partir do texto de validade.
    Aceita dd/mm/aaaa e dd/mm (plataforma do Vandeco: "até 20/12").
    Sem ano: janeiro/fevereiro vistos em dezembro são do ano seguinte;
    o resto é do ano corrente (ex.: "até 02/05" visto em dezembro é
    oferta velha vencida, não maio do ano que vem)."""
    hoje = hoje or hoje_local()
    datas = re.findall(r"(\d{2})/(\d{2})(?:/(\d{4}))?", str(validade or ""))
    if not datas:
        return "conferir"
    dia, mes, ano = datas[-1]
    dia, mes = int(dia), int(mes)
    if ano:
        ano = int(ano)
    else:
        ano = hoje.year + (1 if mes <= 2 and hoje.month == 12 else 0)
    try:
        fim = datetime(ano, mes, dia).date()
    except ValueError:
        return "conferir"
    return "vigente" if fim >= hoje else "vencida"


def carregar_ultimo_bom():
    try:
        return json.loads((AQUI / "ultimo-bom.json").read_text("utf-8"))
    except Exception:
        return {"fontes": {}}


def _data_conferencia_iso(saida, nome):
    fonte = (saida.get("_ultimo_bom") or {}).get("fontes", {}).get(nome) or {}
    if fonte.get("ultima_conferencia"):
        return fonte["ultima_conferencia"]
    anterior = saida.get("_anterior") or {}
    if anterior.get("atualizado_em"):
        return data_br(anterior["atualizado_em"])
    return ""


def preservar_produtos(saida, nome, motivo):
    """Fonte bloqueou/falhou: recoloca os produtos do último dado bom
    (ultimo-bom.json; senão, os do dados.json anterior), marcados.
    Sem duplicar produto que já esteja na coleta de hoje."""
    fonte = (saida.get("_ultimo_bom") or {}).get("fontes", {}).get(nome) or {}
    guardados = fonte.get("produtos") or [
        p for p in (saida.get("_anterior") or {}).get("produtos", [])
        if p.get("mercado") == nome]
    if not guardados:
        return 0
    conferencia = _data_conferencia_iso(saida, nome)
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}", conferencia or ""):
        a, m, d = conferencia.split("-")
        conferencia_br = f"{d}/{m}/{a}"
    else:
        conferencia_br = conferencia
    existentes = {(p["mercado"], sem_acento(p["produto"]), p["preco"])
                  for p in saida["produtos"]}
    recolocados = vencidas = 0
    for p in guardados:
        k = (nome, sem_acento(p["produto"]), p["preco"])
        if k in existentes:
            continue
        novo = dict(p)
        novo["mercado"] = nome
        novo["preservado"] = True
        novo["fonte_bloqueada"] = True
        novo["ultima_conferencia"] = conferencia_br
        novo["estado_validade"] = estado_validade(novo.get("validade"))
        if novo["estado_validade"] == "vencida":
            vencidas += 1
        saida["produtos"].append(novo)
        existentes.add(k)
        recolocados += 1
    if recolocados:
        saida["avisos"].append(
            f"{nome}: fonte bloqueada/falhou hoje ({motivo}); "
            f"{recolocados} ofertas do último dado bom preservadas no "
            f"site, última conferência {conferencia_br or 'anterior'} "
            f"({vencidas} já vencidas, só referência). Não é "
            "conferência de hoje — conferir na loja.")
    return recolocados


def preservar_encartes(saida, mercado, motivo):
    """Mesma regra para encarte: API/página falhou, o encarte do
    dados.json anterior fica (a cópia local já está em arquivos/),
    com vigente recalculado pela validade — vencido não volta vigente."""
    anteriores = [e for e in (saida.get("_anterior") or {}).get("encartes", [])
                  if e.get("mercado") == mercado]
    existentes = {(e.get("mercado"), sem_acento(e.get("titulo", "")))
                  for e in saida["encartes"]}
    recolocados = 0
    for e in anteriores:
        if (mercado, sem_acento(e.get("titulo", ""))) in existentes:
            continue
        novo = dict(e)
        novo["preservado"] = True
        novo["fonte_bloqueada"] = True
        novo["vigente"] = estado_validade(novo.get("fim")) == "vigente"
        if novo.get("estado") == "vigente" and not novo["vigente"]:
            novo["estado"] = "vencido"
        saida["encartes"].append(novo)
        recolocados += 1
    if recolocados:
        saida["avisos"].append(
            f"{mercado}: fonte falhou hoje ({motivo}); {recolocados} "
            "encarte(s) do último dado bom preservados neste site.")
    return recolocados


def registrar_fonte_ok(saida, nome):
    """Coleta com sucesso vira o novo último dado bom da fonte."""
    produtos = [dict(p) for p in saida["produtos"]
                if p.get("mercado") == nome and not p.get("preservado")]
    if produtos:
        saida.setdefault("_fontes_ok", {})[nome] = produtos


def salvar_ultimo_bom(saida):
    bom = saida.get("_ultimo_bom") or {"fontes": {}}
    bom.setdefault("nota",
        "Último dado bom por fonte: quando a fonte bloqueia/falha, o "
        "coletor preserva estes produtos marcados como preservados "
        "(fonte bloqueada + última conferência), em vez de apagar do "
        "site. Atualizado a cada coleta com sucesso.")
    for nome, produtos in (saida.get("_fontes_ok") or {}).items():
        bom.setdefault("fontes", {})[nome] = {
            "ultima_conferencia": hoje_local().isoformat(),
            "produtos": produtos}
    (AQUI / "ultimo-bom.json").write_text(
        json.dumps(bom, ensure_ascii=False, indent=1), "utf-8")


def coletar_macromix(saida):
    agora = datetime.now(timezone.utc)
    try:
        encartes = json.loads(baixar(MACROMIX_API + "/encartes"))
    except Exception as e:
        saida["avisos"].append(f"Macromix encartes: API não respondeu ({e})")
        encartes = []
        preservar_encartes(saida, "Macromix Atacado", f"API de encartes: {e}")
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
        preservar_produtos(saida, "Macromix Atacado", f"API de ofertas: {e}")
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
    registrar_fonte_ok(saida, "Macromix Atacado")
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
    abriu = 0
    for cat, url in RISSUL_PAGINAS:
        try:
            html = baixar(url)
            abriu += 1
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
    if abriu:
        registrar_fonte_ok(saida, "Rissul Online")
    else:
        preservar_produtos(saida, "Rissul Online", "páginas não abriram")


def _vigente_entre(inicio, fim):
    hoje = hoje_local().isoformat()
    def iso(d):
        dia, mes, ano = d.split("/")
        return f"{ano}-{mes}-{dia}"
    return bool(inicio and fim and iso(inicio) <= hoje <= iso(fim))


def coletar_rissul_encartes(saida):
    """Rissul: encarte oficial em imagem na página /encartes (VTEX).
    Cada encarte traz título e validade no texto da página e a galeria
    com todas as páginas; as imagens são guardadas dentro do site por
    arquivar_arquivos(). Preço de dentro da imagem só entra conferido
    em precos-conferidos.json, nunca inventado."""
    try:
        pagina = baixar(RISSUL_ENCARTES_URL)
    except Exception as e:
        saida["avisos"].append(f"Rissul encartes: página não abriu ({e})")
        preservar_encartes(saida, "Rissul", str(e))
        return
    achou = 0
    for bloco in re.split(r'encarteItem" data-id="', pagina)[1:]:
        rotulo = re.search(r'aria-label="([^"]+)"', bloco)
        titulo = html_lib.unescape(rotulo.group(1)).strip() if rotulo else "Encarte Rissul"
        titulo = re.sub(r"\s+", " ", titulo)
        datas = re.findall(r"(\d{2}/\d{2}/\d{4})", titulo)
        inicio, fim = (datas[0], datas[-1]) if datas else ("", "")
        paginas = []
        for url in re.findall(r'<a href="([^"]+)" data-pswp-width=', bloco):
            if url not in paginas:
                paginas.append(url)
        if not paginas:
            continue
        achou += 1
        nome = re.sub(r"^RISSUL \| ", "", titulo)
        nome = re.sub(r" \| Ofertas válidas.*$", "", nome).strip()
        saida["encartes"].append({
            "mercado": "Rissul", "titulo": f"{nome} {inicio} a {fim}".strip(),
            "inicio": inicio, "fim": fim,
            "vigente": _vigente_entre(inicio, fim),
            "link": RISSUL_ENCARTES_URL, "capa": paginas[0],
            "paginas": paginas,
            "id": slug(f"rissul-{nome}-{inicio}"),
            "fonte": RISSUL_ENCARTES_URL})
    if achou:
        registrar_fonte_ok(saida, "Rissul encartes")
    else:
        saida["avisos"].append("Rissul encartes: nenhum encarte achado na "
                                "página oficial — conferir se o site mudou.")
        preservar_encartes(saida, "Rissul", "nenhum encarte na página oficial")


def coletar_zaffari_revistas(saida):
    """Zaffari: revistas/volantes oficiais na página /revista-oferta.
    A página embute capa, PDF para download, nome e validade de cada
    revista; capa e PDF são guardados dentro do site. Preço de dentro
    do PDF só entra conferido em precos-conferidos.json."""
    try:
        pagina = baixar(ZAFFARI_REVISTAS_URL).replace("\\u002F", "/")
    except Exception as e:
        saida["avisos"].append(f"Zaffari revistas: página não abriu ({e})")
        preservar_encartes(saida, "Zaffari", str(e))
        return
    padrao = re.compile(
        r'"image(\d*)":"([^"]+)","url\1":"[^"]*","dateDownloadShare\1":\w+,'
        r'"downloadUrl\1":"([^"]+)","name\1":"([^"]+)","start\1":"([^"]*)",'
        r'"expiration\1":"([^"]*)"')
    achou = 0
    for _n, capa, pdf, nome, inicio, fim in padrao.findall(pagina):
        if not pdf.lower().endswith(".pdf"):
            continue
        achou += 1
        saida["encartes"].append({
            "mercado": "Zaffari", "titulo": f"{nome} {inicio} a {fim}".strip(),
            "inicio": inicio, "fim": fim,
            "vigente": _vigente_entre(inicio, fim),
            "link": pdf, "capa": capa, "paginas": [capa, pdf],
            "id": slug(f"zaffari-{nome}-{inicio}"),
            "fonte": ZAFFARI_REVISTAS_URL})
    if achou:
        registrar_fonte_ok(saida, "Zaffari revistas")
    else:
        saida["avisos"].append("Zaffari revistas: nenhuma revista achada na "
                                "página oficial — conferir se o site mudou.")
        preservar_encartes(saida, "Zaffari", "nenhuma revista na página oficial")


def paginas_rede_avila(html):
    """Páginas do encarte na página oficial de ofertas da Rede Ávila.
    O site é Wix: cada imagem mora em static.wixstatic.com/media/ e a
    URL traz o tamanho pedido (w_984,h_984). Página de encarte é a
    imagem grande (largura e altura de folheto); banner fino, logo e
    ícone ficam fora. Devolve as URLs originais, na ordem da página,
    sem repetir a mesma imagem em tamanhos diferentes."""
    paginas, vistas = [], set()
    padrao = re.compile(
        r"https://static\.wixstatic\.com/media/([A-Za-z0-9_]+~mv2\.(?:jpe?g|png|webp))"
        r"(?:/v1/fill/w_(\d+),h_(\d+)[^\"' ]*)?")
    for m in padrao.finditer(html.replace("\\/", "/")):
        arquivo, largura, altura = m.group(1), m.group(2), m.group(3)
        if arquivo in vistas:
            continue
        if largura and altura:
            largura, altura = int(largura), int(altura)
            # folheto: grande nos dois lados; banner de topo é fino
            # (ex.: 932x232) e logo/ícone é pequeno.
            if largura < 700 or altura < 500:
                continue
        vistas.add(arquivo)
        paginas.append(f"https://static.wixstatic.com/media/{arquivo}")
    return paginas[:20]


def coletar_rede_avila(saida):
    """Rede Ávila: encarte em imagem na página oficial de ofertas.
    A página não publica validade em texto, então o encarte entra como
    'na página oficial' (vigente na coleta) com validade a conferir —
    nunca inventa data. As páginas da imagem são baixadas e guardadas
    dentro do site por arquivar_arquivos(); quando o encarte troca,
    o id muda (impressão das páginas) e o antigo fica no histórico."""
    try:
        html = baixar(REDE_AVILA_URL)
    except Exception as e:
        saida["avisos"].append(f"Rede Ávila ofertas: página não abriu ({e})")
        preservar_encartes(saida, "Rede Ávila Supermercados", str(e))
        return
    paginas = paginas_rede_avila(html)
    if not paginas:
        saida["avisos"].append("Rede Ávila: nenhuma página de encarte achada "
                                "na página oficial de ofertas — conferir se o "
                                "site mudou de formato.")
        return
    impressao = hashlib.sha256("\n".join(paginas).encode()).hexdigest()[:8]
    inicio, fim = REDE_AVILA_VALIDADE_CONFERIDA.get(impressao, ("", ""))
    hoje = (datetime.now(timezone.utc) - timedelta(hours=3)).date()
    vigente, estado = False, "conferir"
    if fim:
        dia, mes, ano = (int(x) for x in fim.split("/"))
        vigente = hoje.isoformat() <= f"{ano:04d}-{mes:02d}-{dia:02d}"
        estado = "vigente" if vigente else "vencido"
    saida["encartes"].append({
        "mercado": "Rede Ávila Supermercados",
        "titulo": "Ofertas Rede Ávila — encarte da página oficial",
        "inicio": inicio, "fim": fim, "vigente": vigente, "estado": estado,
        "link": REDE_AVILA_URL, "capa": paginas[0], "paginas": paginas,
        "id": f"rede-avila-ofertas-{impressao}",
        "fonte": REDE_AVILA_URL})
    if estado == "vencido":
        saida["avisos"].append(
            f"Rede Ávila: a página oficial de ofertas está desatualizada — "
            f"o encarte guardado é de {inicio} a {fim} (vencido, só "
            "referência/histórico). Oferta atual da rede sai nas redes "
            "sociais; preço conferido de lá entra na comparação.")
    else:
        saida["avisos"].append(
            "Rede Ávila: encarte novo em imagem, sem validade publicada em "
            "texto — páginas salvas neste site e marcadas 'conferir a "
            "validade'; preço de dentro da imagem não vira número sozinho.")



def coletar_nunes(saida):
    """Supermercado Nunes (Av. Henrique Bier, Campina): sem site
    próprio, oferta sai no Facebook/Instagram. O script olha a página
    pública todo dia: se achar imagem grande de encarte publicada,
    guarda como as outras; se a rede social entregar só a tela de
    login/bloquear o robô, registra o aviso e não inventa oferta.
    O link oficial fica em 'Mercados acompanhados' para conferir."""
    try:
        html = baixar(NUNES_FACEBOOK).replace("&amp;", "&")
    except Exception as e:
        saida["avisos"].append(
            f"Supermercado Nunes: Facebook não abriu para o robô ({e}); "
            "oferta conferir no link oficial em Mercados acompanhados.")
        preservar_encartes(saida, "Supermercado Nunes — Campina", str(e))
        return
    imagens, vistas = [], set()
    for url in re.findall(r"https://scontent[^\"' ]+\.(?:jpg|png)(?:\?[^\"' ]*)?", html):
        chave = url.split("?")[0]
        # t39.30808-1 = foto de perfil, t39.30808-6 = capa/foto solta,
        # ctp=s160x160 = miniatura ilegível. Encarte de verdade precisa
        # vir grande (s720 ou mais) para dar para ler preço e validade.
        grande = any(t in url for t in ("ctp=s720", "ctp=s1080", "mx1080", "mx1440x1440&ctp=s720"))
        if chave in vistas or not grande or "t39.30808-1" in chave:
            continue
        vistas.add(chave); imagens.append(url)
    if len(imagens) < 2:
        saida["avisos"].append(
            "Supermercado Nunes (Campina): sem site de ofertas; o Facebook "
            "não entrega o encarte legível para o robô (só miniatura/"
            "tela de login). "
            "O script olha todo dia e guarda se um dia publicar aberto; "
            "por enquanto, conferir no Facebook/Instagram oficial.")
        return
    paginas = imagens[:10]
    impressao = hashlib.sha256("\n".join(paginas).encode()).hexdigest()[:8]
    saida["encartes"].append({
        "mercado": "Supermercado Nunes — Campina",
        "titulo": "Ofertas Supermercado Nunes — Facebook oficial",
        "inicio": "", "fim": "", "vigente": False, "estado": "conferir",
        "link": NUNES_FACEBOOK, "capa": paginas[0], "paginas": paginas,
        "id": f"supermercado-nunes-{impressao}", "fonte": NUNES_FACEBOOK})
    saida["avisos"].append(
        "Supermercado Nunes: imagens achadas no Facebook oficial e "
        "salvas neste site; validade conferir no encarte.")


def produtos_plataforma_ofertas(html):
    """Produtos com preço da plataforma de ofertas do link da bio
    (consulta.cpwhats.com.br/ofertas/<loja>): a página lista nome,
    preço de/por e validade ("Até 20/12"). Lê do texto da página,
    sem inventar: só entra o que casar nome + preço + validade."""
    texto = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", html, flags=re.S | re.I)
    texto = html_lib.unescape(re.sub(r"<[^>]+>", "\n", texto))
    linhas = [re.sub(r"\s+", " ", l).strip() for l in texto.splitlines()]
    linhas = [l for l in linhas if l]
    produtos, vistos = [], set()
    padrao = re.compile(
        r"^(?P<nome>.{3,80}?)\s+(?:de\s+)?R\$\s*[\d.]+,\d{2}\s+"
        r"R\$\s*(?P<preco>[\d.]+,\d{2})(?P<kg>\s+o kg)?\s+"
        r"Até\s+(?:\w+,\s*)?(?P<validade>\d{2}/\d{2})", re.I)
    # nome e preços podem vir em linhas separadas: junta janelas curtas
    for i in range(len(linhas)):
        janela = " ".join(linhas[i:i + 4])
        m = padrao.match(janela)
        if not m:
            continue
        nome = re.sub(r"^(Valem hoje|Ofertas?)\b[^A-ZÀ-Ú]*", "", m.group("nome")).strip(" -·")
        if len(nome) < 3 or sem_acento(nome) in vistos:
            continue
        vistos.add(sem_acento(nome))
        if m.group("kg") and "(kg)" not in nome:
            nome += " (kg)"
        produtos.append({"produto": nome,
                         "preco": float(m.group("preco").replace(".", "").replace(",", ".")),
                         "validade": "até " + m.group("validade")})
    return produtos


def coletar_instagram_ofertas(saida, nome, handle, url, vistos_grupo=None):
    """Vigia de Instagram de mercado: olha o perfil público todo dia,
    procura o link da bio (linktr.ee) e, dentro dele, o botão de
    ofertas. Achando plataforma de ofertas com preço publicado
    (ex.: cpwhats), lê os produtos para a comparação/histórico.
    Instagram costuma entregar só tela de login para robô — nesse
    caso registra o aviso, sem inventar oferta. Com vistos_grupo
    (Grupo Economix), link da bio/plataforma/produto já lido pelo
    outro perfil do mesmo grupo é pulado: mesma oferta, 1 registro."""
    try:
        html = baixar(url).replace("\\/", "/").replace("&amp;", "&")
    except Exception as e:
        saida["avisos"].append(
            f"{nome}: Instagram não abriu para o robô ({e}); "
            f"oferta do dia conferir no {handle}.")
        preservar_produtos(saida, nome, f"Instagram: {e}")
        return
    m = re.search(r"https://linktr\.ee/[A-Za-z0-9_.-]+", html)
    if not m:
        saida["avisos"].append(
            f"{nome}: o Instagram não entregou o link da bio para o robô "
            f"(tela de login/bloqueio). O script olha todo dia; oferta "
            f"do dia conferir no {handle} e preço conferido entra no "
            "histórico.")
        preservar_produtos(saida, nome, "Instagram sem link da bio p/ robô")
        return
    link_bio = m.group(0)
    if vistos_grupo is not None:
        if link_bio in vistos_grupo:
            saida["avisos"].append(
                f"{nome}: mesmo link da bio do outro perfil do grupo "
                "— deduplicado, oferta não conta 2x.")
            return
        vistos_grupo.add(link_bio)
    saida["outras_fontes"].append(
        {"mercado": f"{nome} — link da bio (ofertas)", "url": link_bio})
    try:
        pagina = baixar(link_bio).replace("\\/", "/").replace("&amp;", "&")
    except Exception as e:
        saida["avisos"].append(
            f"{nome}: link da bio achado ({link_bio}), mas a página não "
            f"abriu para o robô ({e}).")
        preservar_produtos(saida, nome, f"link da bio: {e}")
        return
    ofertas = [u for u in re.findall(r"https://[^\"' ]+", pagina)
               if "oferta" in sem_acento(u)
               and not any(t in u for t in ("linktr.ee", "instagram.com",
                                            "facebook.com", "wa.me"))]
    if not ofertas:
        saida["avisos"].append(
            f"{nome}: link da bio ligado em Mercados acompanhados; "
            "botão de ofertas conferir lá dentro.")
        preservar_produtos(saida, nome, "sem botão de ofertas no link da bio")
        return
    url_ofertas = ofertas[0]
    if vistos_grupo is not None:
        if url_ofertas in vistos_grupo:
            saida["avisos"].append(
                f"{nome}: mesma plataforma de ofertas do outro perfil "
                "do grupo — deduplicado, preço não conta 2x.")
            return
        vistos_grupo.add(url_ofertas)
    saida["outras_fontes"].append(
        {"mercado": f"{nome} — plataforma de ofertas", "url": url_ofertas})
    try:
        produtos = produtos_plataforma_ofertas(baixar(url_ofertas))
    except Exception as e:
        produtos = []
        saida["avisos"].append(
            f"{nome}: plataforma de ofertas ligada, mas não abriu para "
            f"o robô ({e}).")
    for pr in produtos:
        if vistos_grupo is not None:
            chave = ("produto", sem_acento(pr["produto"]), pr["preco"])
            if chave in vistos_grupo:
                continue
            vistos_grupo.add(chave)
        saida["produtos"].append({
            "produto": pr["produto"], "preco": pr["preco"], "mercado": nome,
            "categoria": categoria(pr["produto"]),
            "encarte": "Plataforma de ofertas (link da bio)",
            "validade": pr["validade"], "fonte": url_ofertas, "imagem": ""})
    if produtos:
        registrar_fonte_ok(saida, nome)
        saida["avisos"].append(
            f"{nome}: {len(produtos)} ofertas com preço lidas da "
            "plataforma do link da bio (comparação + histórico).")
    else:
        saida["avisos"].append(
            f"{nome}: plataforma de ofertas ligada em Mercados "
            "acompanhados; preço conferir lá dentro.")
        preservar_produtos(saida, nome, "plataforma sem oferta legível hoje")


def coletar_vandeco(saida):
    coletar_instagram_ofertas(saida, "Mercado Vandeco — Scharlau",
                              "@mercado_vandeco", VANDECO_INSTAGRAM)


def coletar_grupo_economix(saida):
    """Super Economix + Eco Atacadista = Grupo Economix (mesmo
    encarte em coautoria nos dois perfis). Olha os dois, mas com
    conjunto de vistos compartilhado: bio, plataforma e produto
    igual entram uma vez só."""
    vistos = set()
    coletar_instagram_ofertas(saida, "Grupo Economix — Super Economix",
                              "@supereconomix", ECONOMIX_INSTAGRAM, vistos)
    coletar_instagram_ofertas(saida, "Grupo Economix — Eco Atacadista",
                              "@ecoatacadista_", ECO_INSTAGRAM, vistos)


def coletar_sao_jorge(saida):
    coletar_instagram_ofertas(saida, "São Jorge Vicentina",
                              "@saojorgevicentina", SAO_JORGE_INSTAGRAM)

def coletar_diehl(saida):
    """Diehl Atacadista (Santos Dumont): oferta sai no Facebook.
    Vigia o perfil público todo dia; a cópia do encarte entra pelos
    posts listados em encartes-facebook.json (dedupe por post/sha256
    no arquivar_arquivos). O vigia não cria encarte a partir do
    perfil para não duplicar post já copiado nem pegar foto de
    perfil. Bloqueio -> aviso, sem inventar oferta."""
    try:
        html = baixar(DIEHL_FACEBOOK).replace("&amp;", "&")
    except Exception as e:
        saida["avisos"].append(
            f"Diehl Atacadista: Facebook não abriu para o robô ({e}); "
            "encartes listados continuam copiados neste site e o "
            "script tenta de novo todo dia.")
        return
    if "diehlatacadista" not in html.lower() and "Diehl" not in html:
        saida["avisos"].append(
            "Diehl Atacadista: Facebook entregou só tela de login "
            "para o robô; encartes listados seguem copiados neste "
            "site, conferir oferta nova no link oficial.")
    else:
        saida["avisos"].append(
            "Diehl Atacadista (Santos Dumont): Facebook oficial "
            "vigiado todo dia; encarte novo entra em "
            "encartes-facebook.json e é copiado para dentro do site "
            "sem duplicar.")


def coletar_monaco(saida):
    """Monaco Atacado (Av. São Borja, 606, Rio Branco): oferta sai
    no Facebook. Mesmo esquema do Diehl: vigia o perfil todo dia e
    os posts listados em encartes-facebook.json são copiados para
    dentro do site com dedupe; bloqueio -> aviso, sem inventar."""
    try:
        html = baixar(MONACO_FACEBOOK).replace("&amp;", "&")
    except Exception as e:
        saida["avisos"].append(
            f"Monaco Atacado: Facebook não abriu para o robô ({e}); "
            "encartes listados continuam copiados neste site e o "
            "script tenta de novo todo dia.")
        return
    if "monacoatacado" not in html.lower() and "Monaco" not in html:
        saida["avisos"].append(
            "Monaco Atacado: Facebook entregou só tela de login "
            "para o robô; encartes listados seguem copiados neste "
            "site, conferir oferta nova no link oficial.")
    else:
        saida["avisos"].append(
            "Monaco Atacado (São Borja, 606): Facebook oficial "
            "vigiado todo dia; encarte novo entra em "
            "encartes-facebook.json e é copiado para dentro do site "
            "sem duplicar.")


def coletar_vasconcelos(saida):
    """Supermercado Vasconcelos (Av. Henrique Bier, 1091, Campina):
    oferta sai no Facebook/Instagram. Mesmo esquema do Diehl/Monaco:
    vigia o perfil todo dia e os posts listados em
    encartes-facebook.json/encartes-instagram.json são copiados para
    dentro do site com dedupe; bloqueio -> aviso, sem inventar."""
    try:
        html = baixar(VASCONCELOS_FACEBOOK).replace("&amp;", "&")
    except Exception as e:
        saida["avisos"].append(
            f"Supermercado Vasconcelos: Facebook não abriu para o robô ({e}); "
            "encartes listados continuam copiados neste site e o "
            "script tenta de novo todo dia.")
        return
    if "vasconcelos" not in html.lower():
        saida["avisos"].append(
            "Supermercado Vasconcelos: Facebook entregou só tela de login "
            "para o robô; encartes listados seguem copiados neste "
            "site, conferir oferta nova no link oficial.")
    else:
        saida["avisos"].append(
            "Supermercado Vasconcelos (Campina): Facebook/Instagram oficial "
            "vigiado todo dia; encarte novo entra em "
            "encartes-facebook.json/encartes-instagram.json e é copiado "
            "para dentro do site sem duplicar.")


def coletar_maxireal(saida):
    """Maxireal Atacados (Sapiranga, Portão e Estância Velha):
    oferta sai no Facebook/Instagram. Mesmo esquema do
    Diehl/Monaco/Vasconcelos: vigia o perfil todo dia e os posts
    de encarte listados em encartes-instagram.json são copiados
    para dentro do site com dedupe; bloqueio -> aviso, sem inventar."""
    try:
        html = baixar(MAXIREAL_FACEBOOK).replace("&amp;", "&")
    except Exception as e:
        saida["avisos"].append(
            f"Maxireal Atacados: Facebook não abriu para o robô ({e}); "
            "encartes listados continuam copiados neste site e o "
            "script tenta de novo todo dia.")
        return
    if "maxireal" not in html.lower():
        saida["avisos"].append(
            "Maxireal Atacados: Facebook entregou só tela de login "
            "para o robô; encartes listados seguem copiados neste "
            "site, conferir oferta nova no link oficial.")
    else:
        saida["avisos"].append(
            "Maxireal Atacados (Portão/Sapiranga/Estância Velha): "
            "Facebook/Instagram oficial vigiado todo dia; encarte "
            "novo entra em encartes-instagram.json e é copiado "
            "para dentro do site sem duplicar.")


def imagens_post_instagram(url_post, item=None):
    """Páginas do encarte de um post público do Instagram, pela
    página de incorporação (/embed/): ela publica a display_url de
    cada página do carrossel. Devolve as URLs na ordem, sem repetir
    a mesma imagem e sem foto de perfil. Se o Instagram bloquear,
    devolve [] e o encarte fica marcado 'não deu para baixar'."""
    m = re.search(r"instagram\.com/(?:p|reel)/([A-Za-z0-9_-]+)", url_post or "")
    if not m:
        return []
    try:
        html = baixar(f"https://www.instagram.com/p/{m.group(1)}/embed/")
    except Exception:
        return []
    # o JSON do embed vem com escape duplo (\\/ e \\"): tirar as
    # barras deixa display_url":"https://... legível de uma vez
    html = html.replace("\\", "").replace("&amp;", "&")
    urls, vistos = [], set()
    for u in re.findall(r'"display_url":"(https://[^"]+)"', html):
        arquivo = u.split("?")[0].rsplit("/", 1)[-1]
        if "t51.82787-19" in u or arquivo in vistos:   # foto de perfil
            continue
        vistos.add(arquivo); urls.append(u)
    if not urls:
        # post de imagem única: sem display_url, a imagem principal
        # vem no srcset do embed. Pega só a primeira imagem que não
        # é foto de perfil (as seguintes são sugestão de outro post),
        # na variante maior/sem corte.
        for u in re.findall(r"https://scontent[^\"\' ,]+", html):
            if "-19/" in u:      # foto de perfil
                continue
            urls.append(u)
            break
    return urls[:20]


def imagens_post_facebook(url_post, item=None):
    """Páginas de um post público/share do Facebook. Carrossel só
    entrega a imagem principal (og:image sem o corte ctp=p600x600);
    se o item traz "instagram_url" (mesmo post no Instagram), copia
    TODAS as páginas de lá. Foto de perfil (t39.30808-1) nunca
    entra. Bloqueio -> [] e tenta amanhã."""
    if item and item.get("instagram_url"):
        paginas = imagens_post_instagram(item["instagram_url"])
        if paginas:
            return paginas
    # permalink.php cai na tela de login p/ robô; /<id>/posts/<pfbid> abre
    url_post = re.sub(
        r"facebook\.com/permalink\.php\?story_fbid=(pfbid[0-9A-Za-z]+)&id=(\d+)",
        r"facebook.com/\2/posts/\1", url_post or "")
    try:
        html = baixar(url_post).replace("&amp;", "&")
    except Exception:
        return []
    m = re.search(r'property="og:image" content="([^"]+)"', html)
    if not m or "t39.30808-1" in m.group(1):
        return []
    url = re.sub(r"&ctp=[^&]+", "", m.group(1))
    return [url]


def id_encarte_post(mercado, titulo, url):
    """Id único do encarte de post. O slug cortado em 60 fazia os
    9 encartes do Maxireal virarem 4 no índice (títulos parecidos
    colidiam: 'ofertas-da...' x4). O código do post no fim separa
    um encarte do outro sem duplicar."""
    m = re.search(r"/(?:p|reel|posts)/([A-Za-z0-9_-]+)", url or "")
    codigo = (m.group(1).lower() if m else
              hashlib.sha256((url or titulo).encode()).hexdigest()[:11])
    return f"{slug(f'{mercado}-{titulo}', 48)}-{codigo}"


def _guardado_no_site(url):
    """Cópia já guardada em arquivos.json para este post (ex.: cópia
    manual feita pela Muse quando o Instagram bloqueou o robô).
    Devolve a entrada ou None."""
    try:
        indice = json.loads((AQUI / "arquivos.json").read_text("utf-8"))
    except Exception:
        return None
    for e in indice.get("encartes", []):
        if e.get("fonte_url") == url and e.get("arquivos"):
            return e
    return None


def _coletar_encartes_posts(saida, arquivo_config, extrator, rede):
    """Encartes de post (Instagram/Facebook) listados no JSON de
    configuração: entra na lista da semana e as páginas são
    COPIADAS para dentro do site pelo arquivar_arquivos
    (arquivos/), não só link externo/share. Grupo Economix
    aparece uma vez só (Super + Eco, mesmo encarte)."""
    try:
        config = json.loads((AQUI / arquivo_config).read_text("utf-8"))
    except Exception:
        return
    hoje = (datetime.now(timezone.utc) - timedelta(hours=3)).date()
    for item in config.get("encartes", []):
        paginas = extrator(item.get("url", ""), item)
        vigente = False
        try:
            ini = datetime.strptime(item["inicio"], "%d/%m/%Y").date()
            fim = datetime.strptime(item["fim"], "%d/%m/%Y").date()
            vigente = ini <= hoje <= fim
        except Exception:
            pass
        guardado = None if paginas else _guardado_no_site(item["url"])
        encarte = {"mercado": item["mercado"], "titulo": item["titulo"],
                   "inicio": item.get("inicio", ""), "fim": item.get("fim", ""),
                   "vigente": vigente, "link": item["url"],
                   "capa": paginas[0] if paginas else
                   (guardado["arquivos"][0]["arquivo"] if guardado else ""),
                   "paginas": paginas, "fonte": item["url"],
                   "id": id_encarte_post(item["mercado"], item["titulo"],
                                         item["url"])}
        if guardado:
            encarte["paginas_guardadas"] = len(guardado["arquivos"])
        if item.get("estado"):
            encarte["estado"] = item["estado"]
        saida["encartes"].append(encarte)
        if paginas:
            saida["avisos"].append(
                f"{item['mercado']}: encarte '{item['titulo']}' copiado "
                f"para dentro do site ({len(paginas)} página(s)), "
                "não só link externo.")
        elif guardado:
            saida["avisos"].append(
                f"{item['mercado']}: encarte '{item['titulo']}' já está "
                f"copiado dentro do site ({len(guardado['arquivos'])} "
                "página(s) guardadas); o robô segue vigiando a fonte.")
        else:
            saida["avisos"].append(
                f"{item['mercado']}: não deu para copiar o encarte "
                f"'{item['titulo']}' agora ({rede} bloqueou); o "
                "script tenta de novo todo dia.")


def registrar_copias_locais(encartes):
    """Registra nos encartes a cópia guardada DENTRO do próprio site.

    A capa que vem da coleta é link externo (Instagram/Facebook
    assinado expira e a imagem quebra na página, como o Matheus viu
    em 19/12/2026). Depois que arquivar_arquivos() baixou as páginas
    para arquivos/, o registro (dados.json e historico.json) passa a
    apontar para a cópia local: capa, miniatura, id do índice e nº de
    páginas guardadas. A capa externa fica só como capa_externa, para
    auditoria — a página nunca depende dela. Encarte cuja cópia ainda
    não baixou (fonte bloqueou) fica marcado registro_local=False.
    Devolve quantos encartes ficaram com cópia local registrada."""
    try:
        indice = json.loads((AQUI / "arquivos.json").read_text("utf-8"))
    except Exception:
        return 0
    salvos = [e for e in indice.get("encartes", []) if e.get("arquivos")]
    por_id = {e["id"]: e for e in salvos}
    registrados = 0
    for e in encartes:
        salvo = por_id.get(e.get("id") or "")
        if salvo is None:
            candidatos = [s for s in salvos
                          if s.get("nome") == e.get("mercado")
                          and sem_acento(s.get("titulo", ""))
                          == sem_acento(e.get("titulo", ""))]
            if not candidatos:
                fontes = {e.get("link"), e.get("fonte")} - {None, ""}
                candidatos = [s for s in salvos
                              if s.get("fonte_url") in fontes]
            salvo = candidatos[0] if len(candidatos) == 1 else None
        if salvo is None:
            e["registro_local"] = False
            continue
        capa = next((a for a in salvo["arquivos"] if a.get("tipo") != "pdf"),
                    salvo["arquivos"][0])
        if str(e.get("capa", "")).startswith("http"):
            e["capa_externa"] = e["capa"]
        e["id"] = salvo["id"]
        e["capa"] = capa["arquivo"]
        e["capa_local"] = capa["arquivo"]
        e["capa_miniatura"] = capa.get("miniatura") or capa["arquivo"]
        e["paginas_guardadas"] = len(salvo["arquivos"])
        e["registro_local"] = True
        registrados += 1
    return registrados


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
        if p.get("preservado"):
            continue  # fonte bloqueada: não finge coleta de hoje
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
    # Registro do histórico usa a cópia guardada dentro do próprio
    # site (arquivos/), nunca a capa externa assinada que expira.
    # Isso também corrige o passado: encarte antigo que já foi baixado
    # ganha capa/miniatura locais aqui, sem precisar coletar de novo.
    registrar_copias_locais(hist.get("encartes", []))
    registrar_copias_locais(saida["encartes"])
    # chave com mercado + id: encarte de imagem sem data (Rede Ávila)
    # troca de id quando as páginas trocam, então a versão nova entra
    # no histórico sem apagar nem sobrescrever a antiga. Mas o mesmo
    # encarte que só trocou de id (código do post entrou no slug)
    # não pode duplicar: depois do registro local os dois lados têm
    # o id do índice arquivos.json, e a duplicata antiga sai.
    def chave_encarte(e):
        return ("id", e["id"]) if e.get("id") else \
            (e.get("mercado", ""), sem_acento(e["titulo"]), e["inicio"])
    enc_guardados = {}
    unicos = []
    for e in hist.get("encartes", []):
        k = chave_encarte(e)
        if k in enc_guardados:
            # duplicata do mesmo encarte: fica a versão com cópia
            # local registrada e mais campos, a outra sai do registro
            atual = enc_guardados[k]
            # duplicata não é excluída: fica em registros históricos
            hist.setdefault("encartes_registros_historicos", []).append(e)
            if (e.get("registro_local"), len(e)) > \
                    (atual.get("registro_local"), len(atual)):
                hist["encartes_registros_historicos"].append(atual)
                unicos[unicos.index(atual)] = e
                enc_guardados[k] = e
            continue
        enc_guardados[k] = e
        unicos.append(e)
    hist["encartes"] = unicos
    for e in saida["encartes"]:
        k = chave_encarte(e)
        if k in enc_guardados:
            # mesmo encarte: atualiza fim/vigente/link/capa com a coleta
            # de hoje (corrige validade gravada errada), sem duplicar
            # nem apagar o registro guardado.
            enc_guardados[k].update(e)
        else:
            hist.setdefault("encartes", []).append(e); enc_guardados[k] = e
    for p in hist["precos"]:
        preservacao.enriquecer_preco(p)
    hist["precos"].sort(key=lambda p: (p["data"], p["produto"]))
    hist["regra_preservacao"] = preservacao.REGRA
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
    for p in hist["produtos"]:
        preservacao.enriquecer_preco(p)
    hist["produtos"].sort(key=lambda p: (p["data"], p["loja"], p["preco"]))
    hist["regra_preservacao"] = preservacao.REGRA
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
        return gerar_miniatura(ja_salvos[url])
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
    gerar_miniatura(registro)
    ja_salvos[url] = registro
    return registro


def salvar_bytes(corpo, pasta_rel, nome_base, url_original, ja_salvos=None):
    """Guarda bytes de imagem/PDF já baixados/capturados (print da
    fonte oficial) em arquivos/<pasta_rel>/, com sha256 e miniatura.
    Mesmo conteúdo não duplica; nome leva o começo do sha256."""
    ext = tipo_real(corpo)
    if not ext or len(corpo) < 2000:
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
                "url_original": url_original, "url_final": url_original,
                "baixado_em": datetime.now(timezone.utc).isoformat(),
                "print_fonte_oficial": True}
    gerar_miniatura(registro)
    if ja_salvos is not None:
        ja_salvos[url_original] = registro
    return registro


def tirar_print(url):
    """Print (screenshot) limpo da página oficial da oferta, para loja
    sem encarte baixável — pedido do Matheus (19/12/2026): 'Quero
    local. Tira print então se não tiver encartes'. Usa o Chrome/
    Chromium headless quando existe (GitHub Actions tem Chrome);
    sem navegador ou com a fonte bloqueando, devolve None e o
    encarte fica 'não deu para guardar ainda', sem inventar imagem
    e sem botão para site externo com propaganda."""
    if not url or not url_publica_https(url):
        return None
    chrome = (os.environ.get("CHROME_BIN")
              or shutil.which("google-chrome")
              or shutil.which("google-chrome-stable")
              or shutil.which("chromium")
              or shutil.which("chromium-browser")
              or shutil.which("chrome-headless-shell"))
    if not chrome:
        # navegador baixado pelo puppeteer/playwright, se houver
        for base in (Path.home() / ".cache" / "pptr",
                     Path.home() / ".cache" / "ms-playwright"):
            achados = sorted(base.glob("**/chrome-headless-shell")) + \
                sorted(base.glob("**/headless_shell")) + \
                sorted(base.glob("**/chrome"))
            achados = [a for a in achados if a.is_file() and os.access(a, os.X_OK)]
            if achados:
                chrome = str(achados[-1]); break
    if not chrome:
        return None
    try:
        with tempfile.TemporaryDirectory() as tmp:
            destino = Path(tmp) / "print.png"
            subprocess.run(
                [chrome, "--headless=new", "--no-sandbox", "--disable-gpu",
                 "--hide-scrollbars", "--window-size=900,1400",
                 "--virtual-time-budget=20000",
                 f"--screenshot={destino}", url],
                timeout=90, capture_output=True)
            if destino.exists() and destino.stat().st_size > 2000:
                return destino.read_bytes()
    except Exception:
        return None
    return None


def imagens_da_loja(loja):
    """Imagens para guardar DENTRO do site, com rótulo de cada uma:
    post oficial do encarte (carrossel completo, pagina-NN), post
    extra (print-01, ex.: feira da loja) e imagens da página do
    encarte (capa/arquivo-NN). Agregador (PortaFolhetos e afins)
    só serve para baixar a capa — a visualização nunca volta para
    lá, porque lá tem propaganda de terceiro que o Matheus não
    autorizou. Sem imagem nenhuma e tipo 'print': tenta o print da
    página oficial. Devolve ([(url, rotulo)], print_bytes_ou_None)."""
    pares = []
    post = loja.get("copia_post_url", "")
    if post:
        imgs = (imagens_post_instagram(post) if "instagram.com" in post
                else imagens_post_facebook(post) if "facebook.com" in post
                else [])
        if loja.get("tipo_copia") == "print":
            pares += [(u, f"print-{n:02d}") for n, u in enumerate(imgs, 1)]
        else:
            pares += [(u, f"pagina-{n:02d}") for n, u in enumerate(imgs, 1)]
    extra = loja.get("copia_extra_url", "")
    if extra:
        imgs = (imagens_post_instagram(extra) if "instagram.com" in extra
                else imagens_post_facebook(extra) if "facebook.com" in extra
                else [])
        pares += [(u, f"print-{n:02d}") for n, u in enumerate(imgs, 1)]
    if not pares:
        imgs = imagens_da_pagina(loja.get("link", ""))
        if not imgs and loja.get("fonte_oficial") != loja.get("link"):
            imgs = imagens_da_pagina(loja.get("fonte_oficial", ""))
        if loja.get("tipo_copia") == "print":
            pares = [(u, f"arquivo-{n:02d}") for n, u in enumerate(imgs, 1)]
        elif imgs:
            pares = [(imgs[0], "capa")] + [
                (u, f"arquivo-{n:02d}") for n, u in enumerate(imgs[1:], 2)]
    elif loja.get("copia_extra_url") and not any(
            r == "capa" for _, r in pares):
        # capa do folheto (agregador só entrega a capa ao robô) entra
        # como 'capa', sem duplicar as páginas do post oficial
        imgs = imagens_da_pagina(loja.get("link", ""))
        if imgs:
            pares.append((imgs[0], "capa"))
    vistos, unicos = set(), []
    for u, r in pares:
        if u not in vistos:
            vistos.add(u); unicos.append((u, r))
    print_bytes = None
    if not unicos and loja.get("tipo_copia") == "print":
        print_bytes = tirar_print(loja.get("print_url") or loja.get("link", ""))
    return unicos[:20], print_bytes

def gerar_miniatura(registro):
    """Miniatura leve (480px, JPEG) ao lado do original, para a página
    carregar rápido no celular: o cartão mostra a miniatura e só o
    folheador abre a imagem grande. Original e sha256 intactos.
    Sem Pillow instalado, segue sem miniatura (página usa o original)."""
    if registro.get("tipo") == "pdf" or registro.get("miniatura"):
        return registro
    origem = AQUI.parent / registro["arquivo"]
    if not origem.exists():
        return registro
    destino = origem.with_name("mini-" + origem.stem + ".jpg")
    try:
        if not destino.exists():
            from PIL import Image
            with Image.open(origem) as im:
                im = im.convert("RGB")
                if im.width > 480:
                    im = im.resize((480, round(im.height * 480 / im.width)),
                                   Image.LANCZOS)
                im.save(destino, "JPEG", quality=72, optimize=True)
        registro["miniatura"] = str(destino.relative_to(AQUI.parent))
        registro["miniatura_bytes"] = destino.stat().st_size
    except Exception:
        pass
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

    def registrar(id_encarte, dados, urls, rotulos, print_bytes=None):
        arquivos, falhas = [], 0
        if print_bytes:
            reg = salvar_bytes(print_bytes, id_encarte, "print-01",
                               dados.get("fonte_url", ""), ja_salvos)
            if reg:
                arquivos.append(reg)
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
        # migração de id: entrada antiga do mesmo mercado e mesma
        # fonte, com id diferente (slug cortado que colidia), entra
        # nesta e sai do índice — sem duplicar nem perder arquivo.
        for outro_id, outra in list(por_id.items()):
            # Só migra se for o MESMO encarte (mesmo título): fonte
            # genérica igual (ex.: rissul.com.br/encartes) com título
            # diferente é outro encarte — juntar misturava capa e
            # páginas do Horti com o Especial Natal em 23/12/2026.
            if outro_id != id_encarte and outra.get("nome") == dados.get("nome") \
                    and sem_acento(outra.get("titulo", "")) \
                    == sem_acento(dados.get("titulo", "")) \
                    and outra.get("fonte_url") \
                    and outra.get("fonte_url") == dados.get("fonte_url"):
                if not antigo:
                    antigo = outra
                else:
                    antigo = {**outra, **antigo,
                              "arquivos": (outra.get("arquivos", [])
                                           + antigo.get("arquivos", []))}
                antigo.setdefault("ids_historicos", [])
                if outro_id not in antigo["ids_historicos"]:
                    antigo["ids_historicos"].append(outro_id)
                del por_id[outro_id]  # só o id antigo sai; arquivos e registro ficam
        # mesma página baixada de outra rede (ex.: capa do Facebook e
        # do Instagram) tem sha diferente mas é a MESMA página: o
        # rótulo novo (capa/pagina-NN) substitui o antigo, sem
        # duplicar; página que falhou hoje mantém a guardada.
        def rotulo(a):
            nome = a["arquivo"].rsplit("/", 1)[-1]
            return nome.rsplit("-", 1)[0]
        rotulos_novos = {rotulo(a) for a in arquivos}
        def manter_antigo(a):
            if rotulo(a) in rotulos_novos:
                return False
            # migração: capa solta antiga (arquivo-01) sai quando o
            # carrossel completo (pagina-01...) ou a capa nova entra,
            # para a mesma página não aparecer duas vezes no folheador
            if rotulo(a).startswith("arquivo-") and any(
                    r.startswith("pagina-") or r == "capa"
                    for r in rotulos_novos):
                return False
            return True
        juntos = {a["sha256"]: a for a in antigo.get("arquivos", [])
                  if manter_antigo(a)}
        # Regra permanente: página substituída (mesmo rótulo, outra
        # cópia) NÃO é excluída — vai para arquivos_historicos.
        historicos = {a["sha256"]: a for a in
                      antigo.get("arquivos_historicos", [])}
        for a in antigo.get("arquivos", []):
            if not manter_antigo(a):
                historicos[a["sha256"]] = {**a, "preservado_permanente": True}
        for a in arquivos:
            juntos[a["sha256"]] = a
        entrada = {**antigo, **dados, "id": id_encarte,
                   "arquivos_historicos": sorted(historicos.values(),
                                                 key=lambda a: a["arquivo"]),
                   "ids_historicos": antigo.get("ids_historicos", []),
                   "arquivos": sorted(juntos.values(),
                                      key=lambda a: a["arquivo"]),
                   "total_bytes": sum(a["bytes"] for a in juntos.values()),
                   "conferido_em": datetime.now(timezone.utc).isoformat()}
        tipo_copia = entrada.get("tipo_copia") or "encarte"
        entrada["tipo_copia"] = tipo_copia
        entrada["rotulo_copia"] = (
            "print da fonte oficial" if tipo_copia == "print"
            else "encarte copiado")
        if entrada["arquivos"]:
            entrada["capturado_em"] = min(
                a.get("baixado_em", "") for a in entrada["arquivos"])
        entrada["status"] = (
            ("print da fonte oficial salvo neste site"
             if tipo_copia == "print" else "salvo neste site")
            if entrada["arquivos"]
            else "não deu para guardar ainda — script tenta de novo todo dia")
        por_id[id_encarte] = entrada
        return len(arquivos)

    novos = 0
    for e in saida.get("encartes", []):
        # Macromix mantém o id antigo (arquivo já guardado não duplica);
        # encarte com id próprio (Rede Ávila) usa o id da coleta, que
        # muda quando as páginas do encarte trocam.
        id_encarte = e.get("id") or slug(f"macromix-{e['titulo']}-{e['inicio']}")
        urls, rotulos = [], []
        if e.get("paginas"):
            # páginas já achadas na coleta (ex.: Rede Ávila/Wix)
            for n, url in enumerate(e["paginas"], 1):
                urls.append(url)
                rotulos.append("capa" if n == 1 else
                               "revista" if url.lower().endswith(".pdf")
                               else f"pagina-{n:02d}")
        else:
            if e.get("capa"):
                urls.append(e["capa"]); rotulos.append("capa")
            paginas = paginas_issuu(e.get("link", ""))
            if e.get("capa"):
                paginas = paginas[1:]
            for n, url in enumerate(paginas, 2 if e.get("capa") else 1):
                urls.append(url); rotulos.append(f"pagina-{n:02d}")
        validade = (f"{e['inicio']} a {e['fim']}" if e.get("inicio")
                    else "validade não publicada — conferir na loja")
        novos += registrar(id_encarte, {
            "tipo": "mercado", "nome": e["mercado"], "titulo": e["titulo"],
            "validade": validade, "vigente": e["vigente"],
            "fonte_url": e.get("link", "")}, urls, rotulos)

    try:
        lojas = json.loads((AQUI / "lojas-comercios.json").read_text("utf-8"))
    except Exception:
        lojas = {"lojas": []}
    for loja in lojas.get("lojas", []):
        id_encarte = loja.get("encarte_id") or slug(
            f"{loja.get('nome','loja')}-{loja.get('encarte','')}")
        pares, print_bytes = imagens_da_loja(loja)
        urls = [u for u, _ in pares]
        rotulos = [r for _, r in pares]
        novos += registrar(id_encarte, {
            "tipo": "loja", "nome": loja.get("nome", ""),
            "titulo": loja.get("encarte", ""), "validade": loja.get("validade", ""),
            "vigente": bool(loja.get("vigente")),
            "tipo_copia": loja.get("tipo_copia") or "encarte",
            # fonte externa só como referência de auditoria nos dados;
            # a página nunca usa isto como destino do botão de ver
            "fonte_url": loja.get("copia_post_url") or loja.get("link", "")},
            urls, rotulos, print_bytes=print_bytes)

    indice["encartes"] = list(por_id.values())
    orfaos, dups, unicos = preservacao.reconciliar_orfaos(
        indice, AQUI.parent)
    por_id = {e["id"]: e for e in indice["encartes"]}
    if orfaos:
        print(f"preservação: {orfaos} arquivo(s) fora do índice "
              f"reconciliados sem apagar ({dups} duplicados exatos "
              f"registrados, {unicos} cópias únicas restauradas)")
    for e in por_id.values():
        preservacao.enriquecer_encarte(e)
        for a in e.get("arquivos", []):
            gerar_miniatura(a)
    indice["encartes"] = sorted(por_id.values(),
                                key=lambda e: (e["tipo"], not e.get("vigente"),
                                               e["nome"], e["titulo"]))
    indice["atualizado_em"] = datetime.now(timezone.utc).isoformat()
    indice["nota"] = ("Encartes guardados DENTRO deste site (pasta arquivos/): "
                      "imagem/PDF baixado da fonte, conferido pela assinatura do "
                      "arquivo e com sha256. Abrir aqui não depende do site da "
                      "loja continuar no ar. HTML de terceiro nunca é guardado. "
                      "Encarte antigo não é apagado. " + preservacao.REGRA)
    (AQUI / "inventario-preservacao.json").write_text(
        json.dumps(preservacao.inventario(indice),
                   ensure_ascii=False, indent=1), "utf-8")
    caminho_indice.write_text(json.dumps(indice, ensure_ascii=False, indent=1), "utf-8")
    total_arquivos = sum(len(e["arquivos"]) for e in indice["encartes"])
    total_mb = sum(e["total_bytes"] for e in indice["encartes"]) / 1048576
    sem = [e["nome"] for e in indice["encartes"] if not e["arquivos"]]
    print(f"arquivos locais: {len(indice['encartes'])} encartes no índice, "
          f"{total_arquivos} arquivos salvos no site ({total_mb:.1f} MB)"
          + (f" | sem arquivo baixável: {', '.join(sem)}" if sem else ""))


def main():
    try:
        anterior = json.loads((AQUI / "dados.json").read_text("utf-8"))
    except Exception:
        anterior = {}
    saida = {"atualizado_em": datetime.now(timezone.utc).isoformat(),
             "cidade": "São Leopoldo/RS", "encartes": [], "produtos": [],
             "outras_fontes": OUTRAS_FONTES, "avisos": [],
             "_anterior": anterior, "_ultimo_bom": carregar_ultimo_bom(),
             "_fontes_ok": {}}
    coletar_macromix(saida)
    coletar_rissul(saida)
    coletar_rissul_encartes(saida)
    coletar_zaffari_revistas(saida)
    coletar_rede_avila(saida)
    coletar_nunes(saida)
    coletar_vandeco(saida)
    coletar_grupo_economix(saida)
    coletar_sao_jorge(saida)
    coletar_diehl(saida)
    coletar_monaco(saida)
    coletar_vasconcelos(saida)
    coletar_maxireal(saida)
    _coletar_encartes_posts(saida, "encartes-instagram.json",
                            imagens_post_instagram, "Instagram")
    _coletar_encartes_posts(saida, "encartes-facebook.json",
                            imagens_post_facebook, "Facebook")
    vistos, unicos = set(), []
    for p in saida["produtos"]:
        k = (p["mercado"], sem_acento(p["produto"]), p["preco"])
        if k not in vistos:
            vistos.add(k); unicos.append(p)
    saida["produtos"] = sorted(unicos, key=lambda p: (p["categoria"], p["preco"]))
    saida["encartes"].sort(key=lambda e: (not e["vigente"], e["fim"]))
    # Primeiro baixa as cópias para dentro do site, depois registra:
    # dados.json e historico.json apontam para a cópia local
    # (arquivos/), nunca para a capa externa que expira e quebra.
    arquivar_arquivos(saida)
    registrados = registrar_copias_locais(saida["encartes"])
    print(f"registro local: {registrados}/{len(saida['encartes'])} "
          "encartes com cópia guardada neste site")
    salvar_ultimo_bom(saida)
    publica = {k: v for k, v in saida.items() if not k.startswith("_")}
    (AQUI / "dados.json").write_text(json.dumps(publica, ensure_ascii=False, indent=1), "utf-8")
    arquivar_historico(saida)
    verificar_lojas()
    arquivar_lojas()
    try:
        import gerar_api; gerar_api.gerar()
    except Exception as e:
        print("aviso: API pública não gerada:", e)
    print(f"encartes: {len(saida['encartes'])} | produtos com preço: {len(saida['produtos'])}")
    for a in saida["avisos"]:
        print("aviso:", a)
    return 0


if __name__ == "__main__":
    sys.exit(main())
