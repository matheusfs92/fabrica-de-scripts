# Clonador de sites — modelo da Fábrica de Scripts
# =================================================
# O que faz: baixa uma cópia local de um site PÚBLICO para você abrir
# offline: página inicial + páginas internas do mesmo domínio (até o
# limite) + CSS, JavaScript, imagens e fontes referenciados.
# Os links internos são reescritos para funcionar sem internet e, no
# fim, ele salva um relatório do que baixou, falhou ou pulou.
#
# ⚠️ AVISO IMPORTANTE — LEIA ANTES DE USAR
# - Use SÓ em site seu ou com permissão de quem é dono do site.
# - Respeite direitos autorais e os termos de uso do site. Baixar uma
#   cópia para backup/estudo/migração é uma coisa; republicar o
#   conteúdo de outra pessoa como se fosse seu é outra, e é errado.
# - Este script respeita o robots.txt, faz pausa entre os pedidos,
#   NÃO entra em login, NÃO burla paywall nem captcha e não usa senha.
#   Se o site disser "não" (robots.txt, erro 401/403), ele pula e
#   registra no relatório. Não tente forçar.
#
# Como rodar (exemplo com um site seu):
#   python clonador_sites.py https://matheusfs92.github.io/fabrica-de-scripts/
# Com limites menores:
#   python clonador_sites.py https://SEU-SITE/ --limite-paginas 10 --limite-recursos 50
# Teste rápido sem internet (só confere as contas internas):
#   python clonador_sites.py --teste
#
# Só usa a biblioteca padrão do Python. Não precisa instalar nada.

import argparse
import hashlib
import json
import mimetypes
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
from collections import deque
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath

# ============================ AJUSTE AQUI ============================
SITE = "https://matheusfs92.github.io/fabrica-de-scripts/"  # site SEU ou com permissão
PASTA_SAIDA = "copia-do-site"   # onde a cópia vai ficar
LIMITE_PAGINAS = 30             # máximo de páginas internas
LIMITE_RECURSOS = 200           # máximo de CSS/JS/imagens/fontes
LIMITE_RECURSOS_EXTERNOS = 30   # recursos de outro domínio (só os referenciados)
PAUSA_SEGUNDOS = 0.5            # pausa entre pedidos (não sobrecarrega o site)
LIMITE_MB_POR_ARQUIVO = 10      # arquivo maior que isso é pulado
RESPEITAR_ROBOTS = True         # deixe True. É a regra do site.
# =====================================================================

AGENTE = "FabricaDeScripts-Clonador/1.0 (backup/estudo; respeita robots.txt)"
# Páginas de login/conta nunca são baixadas.
PALAVRAS_LOGIN = ("login", "signin", "sign-in", "entrar", "auth",
                  "captcha", "checkout", "minha-conta", "wp-admin")
EXTENSOES_RECURSO = {
    ".css", ".js", ".mjs", ".json", ".xml", ".txt", ".pdf", ".zip",
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".ico", ".avif",
    ".woff", ".woff2", ".ttf", ".otf", ".eot",
    ".mp3", ".mp4", ".webm", ".ogg", ".wav",
}


def limpar_url(url):
    """Tira o pedaço depois do # e padroniza a URL."""
    partes = urllib.parse.urlsplit(url)
    if partes.scheme not in ("http", "https") or not partes.netloc:
        return None
    caminho_bruto = urllib.parse.unquote(partes.path or "/")
    # "/" e "/index.html" são a mesma página: não baixa duas vezes.
    for fim in ("/index.html", "/index.htm"):
        if caminho_bruto.lower().endswith(fim):
            caminho_bruto = caminho_bruto[: -len(fim) + 1]
            break
    caminho = urllib.parse.quote(
        caminho_bruto, safe="/%:@&=$,;~+()!'*-._")
    return urllib.parse.urlunsplit(
        (partes.scheme.lower(), partes.netloc.lower(), caminho, partes.query, ""))


def eh_login(url):
    caminho = urllib.parse.urlsplit(url).path.lower()
    return any(p in caminho for p in PALAVRAS_LOGIN)


def extensao(url):
    return PurePosixPath(urllib.parse.urlsplit(url).path).suffix.lower()


class ColetorDeLinks(HTMLParser):
    """Lê o HTML e junta links de página e de recursos."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.paginas = []
        self.recursos = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "a" and a.get("href"):
            self.paginas.append(a["href"])
        elif tag == "iframe" and a.get("src"):
            self.paginas.append(a["src"])
        elif tag == "link" and a.get("href"):
            rel = (a.get("rel") or "").lower()
            if "canonical" not in rel and "alternate" not in rel:
                self.recursos.append(a["href"])
        elif tag in ("script", "img", "source", "video", "audio",
                     "embed", "track", "input"):
            if a.get("src"):
                self.recursos.append(a["src"])
            if a.get("poster"):
                self.recursos.append(a["poster"])
            if a.get("srcset"):
                for pedaco in a["srcset"].split(","):
                    endereco = pedaco.strip().split(" ")[0]
                    if endereco:
                        self.recursos.append(endereco)


class Clonador:
    def __init__(self, site, saida, limite_paginas, limite_recursos,
                 limite_externos, pausa):
        self.inicial = limpar_url(site)
        if not self.inicial:
            raise ValueError("Endereço inválido. Use http:// ou https://")
        self.saida = Path(saida)
        self.limite_paginas = limite_paginas
        self.limite_recursos = limite_recursos
        self.limite_externos = limite_externos
        self.pausa = pausa
        partes = urllib.parse.urlsplit(self.inicial)
        self.dominio = partes.netloc
        # Só segue páginas dentro da pasta inicial. Assim, clonar
        # usuario.github.io/meu-site/ não baixa os outros sites da conta.
        caminho = partes.path or "/"
        self.prefixo = caminho if caminho.endswith("/") else caminho.rsplit("/", 1)[0] + "/"
        self.baixados = {}       # url -> caminho local (Path relativo)
        self.conteudos = {}      # url -> (bytes, tipo) p/ reescrever depois
        self.usados = {}         # caminho local -> url (evita colisão)
        self.robots = {}         # domínio -> RobotFileParser ou None
        self.relatorio = {"site": self.inicial, "baixados": [],
                          "falhas": [], "pulados": []}
        self.ultimo_pedido = 0.0
        self.externos = 0

    # ---------- rede, com pausa e respeito ----------
    def esperar(self):
        falta = self.pausa - (time.time() - self.ultimo_pedido)
        if falta > 0:
            time.sleep(falta)
        self.ultimo_pedido = time.time()

    def buscar(self, url):
        self.esperar()
        pedido = urllib.request.Request(url, headers={"User-Agent": AGENTE})
        with urllib.request.urlopen(pedido, timeout=30) as resposta:
            limite = LIMITE_MB_POR_ARQUIVO * 1024 * 1024
            dados = resposta.read(limite + 1)
            if len(dados) > limite:
                raise ValueError(f"arquivo maior que {LIMITE_MB_POR_ARQUIVO} MB")
            tipo = resposta.headers.get_content_type()
            charset = resposta.headers.get_content_charset() or "utf-8"
            return limpar_url(resposta.geturl()) or url, dados, tipo, charset

    def robots_permite(self, url):
        if not RESPEITAR_ROBOTS:
            return True
        partes = urllib.parse.urlsplit(url)
        chave = f"{partes.scheme}://{partes.netloc}"
        if chave not in self.robots:
            leitor = urllib.robotparser.RobotFileParser()
            try:
                self.esperar()
                pedido = urllib.request.Request(
                    chave + "/robots.txt", headers={"User-Agent": AGENTE})
                with urllib.request.urlopen(pedido, timeout=15) as r:
                    texto = r.read().decode("utf-8", "ignore")
                leitor.parse(texto.splitlines())
                self.robots[chave] = leitor
            except Exception:
                self.robots[chave] = None  # sem robots.txt legível: segue com pausa
        leitor = self.robots[chave]
        return True if leitor is None else leitor.can_fetch(AGENTE, url)

    # ---------- onde cada URL vira arquivo ----------
    def caminho_local(self, url, eh_pagina):
        partes = urllib.parse.urlsplit(url)
        caminho = urllib.parse.unquote(partes.path or "/")
        if partes.netloc == self.dominio and caminho.startswith(self.prefixo):
            relativo = caminho[len(self.prefixo):]
        elif partes.netloc == self.dominio:
            relativo = "_mesmo-dominio/" + caminho.lstrip("/")
        else:
            relativo = f"_externos/{partes.netloc}/" + caminho.lstrip("/")
        if not relativo or relativo.endswith("/"):
            relativo += "index.html"
        elif eh_pagina and not PurePosixPath(relativo).suffix:
            relativo += "/index.html" if not partes.query else ".html"
        # Nome seguro para Windows/Linux, sem apagar a estrutura.
        pedacos = []
        for pedaco in PurePosixPath(relativo).parts:
            limpo = re.sub(r'[<>:"\\|?*\x00-\x1f]', "_", pedaco).strip(" .")
            pedacos.append(limpo or "_")
        relativo = "/".join(pedacos)
        if partes.query:  # ?v=123 vira parte do nome, sem duplicar arquivo
            marca = hashlib.sha1(partes.query.encode()).hexdigest()[:8]
            p = PurePosixPath(relativo)
            relativo = str(p.with_name(f"{p.stem}-{marca}{p.suffix}"))
        if relativo in self.usados and self.usados[relativo] != url:
            marca = hashlib.sha1(url.encode()).hexdigest()[:8]
            p = PurePosixPath(relativo)
            relativo = str(p.with_name(f"{p.stem}-{marca}{p.suffix}"))
        self.usados[relativo] = url
        return Path(relativo)

    def dentro_do_site(self, url):
        partes = urllib.parse.urlsplit(url)
        return (partes.netloc == self.dominio
                and (partes.path or "/").startswith(self.prefixo))

    # ---------- baixar ----------
    def baixar_um(self, url, eh_pagina):
        """Baixa uma URL. Devolve True se baixou (ou já tinha)."""
        if url in self.baixados:
            return True
        if eh_login(url):
            self.relatorio["pulados"].append(f"{url} (login/conta: não entra)")
            return False
        if not self.robots_permite(url):
            self.relatorio["pulados"].append(f"{url} (robots.txt não permite)")
            return False
        try:
            try:
                final, dados, tipo, charset = self.buscar(url)
            except urllib.error.HTTPError as erro:
                if erro.code not in (502, 503, 504):
                    raise
                # Erro passageiro do servidor: espera e tenta mais uma vez.
                time.sleep(max(self.pausa, 1.0))
                final, dados, tipo, charset = self.buscar(url)
        except urllib.error.HTTPError as erro:
            self.relatorio["falhas"].append(f"{url} (HTTP {erro.code})")
            return False
        except Exception as erro:
            self.relatorio["falhas"].append(f"{url} ({erro})")
            return False
        # Se redirecionou para login, não guarda.
        if eh_login(final):
            self.relatorio["pulados"].append(f"{url} -> {final} (login: não entra)")
            return False
        eh_html = tipo in ("text/html", "application/xhtml+xml")
        local = self.caminho_local(final, eh_pagina or eh_html)
        self.baixados[url] = local
        self.baixados[final] = local
        self.conteudos[final] = (dados, tipo, charset)
        self.relatorio["baixados"].append(f"{final} -> {local.as_posix()}")
        print(f"  baixou: {final}")
        return True

    def rodar(self):
        self.saida.mkdir(parents=True, exist_ok=True)
        fila_paginas = deque([self.inicial])
        fila_recursos = deque()
        vistas_paginas, vistas_recursos = set(), set()
        paginas_baixadas = recursos_baixados = 0

        while fila_paginas or fila_recursos:
            # Páginas primeiro: elas revelam mais links e recursos.
            while fila_paginas and paginas_baixadas < self.limite_paginas:
                url = fila_paginas.popleft()
                if url in vistas_paginas:
                    continue
                vistas_paginas.add(url)
                if not self.baixar_um(url, eh_pagina=True):
                    continue
                paginas_baixadas += 1
                final = next(u for u, l in self.baixados.items()
                             if l == self.baixados[url] and u in self.conteudos)
                dados, tipo, charset = self.conteudos[final]
                if tipo not in ("text/html", "application/xhtml+xml"):
                    continue
                coletor = ColetorDeLinks()
                coletor.feed(dados.decode(charset, "replace"))
                for bruto in coletor.paginas:
                    alvo = limpar_url(urllib.parse.urljoin(final, bruto))
                    if not alvo or alvo in vistas_paginas:
                        continue
                    if extensao(alvo) in EXTENSOES_RECURSO:
                        fila_recursos.append(alvo)
                    elif self.dentro_do_site(alvo):
                        fila_paginas.append(alvo)
                    # Link para outro site: fica como link normal, não baixa.
                for bruto in coletor.recursos:
                    alvo = limpar_url(urllib.parse.urljoin(final, bruto))
                    if alvo and alvo not in vistas_recursos:
                        fila_recursos.append(alvo)
            if fila_paginas and paginas_baixadas >= self.limite_paginas:
                for url in fila_paginas:
                    self.relatorio["pulados"].append(
                        f"{url} (limite de {self.limite_paginas} páginas)")
                fila_paginas.clear()

            while fila_recursos and recursos_baixados < self.limite_recursos:
                url = fila_recursos.popleft()
                if url in vistas_recursos or url in self.baixados:
                    continue
                vistas_recursos.add(url)
                externo = urllib.parse.urlsplit(url).netloc != self.dominio
                if externo and self.externos >= self.limite_externos:
                    self.relatorio["pulados"].append(
                        f"{url} (limite de recursos externos)")
                    continue
                if not self.baixar_um(url, eh_pagina=False):
                    continue
                recursos_baixados += 1
                if externo:
                    self.externos += 1
                # CSS pode chamar fonte/imagem/outro CSS: segue também.
                final = next((u for u in self.conteudos
                              if self.baixados.get(u) == self.baixados[url]), url)
                dados, tipo, charset = self.conteudos[final]
                if tipo == "text/css" or extensao(final) == ".css":
                    texto = dados.decode(charset, "replace")
                    achados = re.findall(r"url\(\s*['\"]?([^'\")]+)", texto)
                    achados += re.findall(r"@import\s+['\"]([^'\"]+)", texto)
                    for bruto in achados:
                        alvo = limpar_url(urllib.parse.urljoin(final, bruto.strip()))
                        if alvo and alvo not in vistas_recursos:
                            fila_recursos.append(alvo)
            if fila_recursos and recursos_baixados >= self.limite_recursos:
                for url in fila_recursos:
                    self.relatorio["pulados"].append(
                        f"{url} (limite de {self.limite_recursos} recursos)")
                fila_recursos.clear()

        self.salvar_tudo()
        self.salvar_relatorio(paginas_baixadas, recursos_baixados)
        return paginas_baixadas, recursos_baixados

    # ---------- reescrever links para offline e salvar ----------
    def link_offline(self, origem_url, bruto):
        """Link baixado vira caminho relativo; o resto fica como está."""
        if not bruto or bruto.startswith(("#", "mailto:", "tel:",
                                           "javascript:", "data:", "blob:")):
            return bruto
        alvo = limpar_url(urllib.parse.urljoin(origem_url, bruto))
        if not alvo:
            return bruto
        if alvo in self.baixados:
            de = self.baixados[origem_url].parent
            para = self.baixados[alvo]
            return Path(os.path.relpath(para, de)).as_posix()
        # Não baixou (limite, outro site, robots): mantém endereço
        # completo, para não virar link quebrado fingindo ser local.
        return alvo

    def reescrever_html(self, url, texto):
        def trocar(m):
            return f'{m.group(1)}="{self.link_offline(url, m.group(2))}"'
        texto = re.sub(r'\b(href|src|poster)\s*=\s*"([^"]*)"', trocar, texto,
                       flags=re.I)
        texto = re.sub(r"\b(href|src|poster)\s*=\s*'([^']*)'",
                       lambda m: f"{m.group(1)}='{self.link_offline(url, m.group(2))}'",
                       texto, flags=re.I)

        def srcset(m):
            partes = []
            for pedaco in m.group(2).split(","):
                pedaco = pedaco.strip()
                if not pedaco:
                    continue
                bits = pedaco.split()
                bits[0] = self.link_offline(url, bits[0])
                partes.append(" ".join(bits))
            return f'{m.group(1)}="{", ".join(partes)}"'
        return re.sub(r'\b(srcset)\s*=\s*"([^"]*)"', srcset, texto, flags=re.I)

    def reescrever_css(self, url, texto):
        return re.sub(r"url\(\s*(['\"]?)([^'\")]+)\1\s*\)",
                      lambda m: f'url("{self.link_offline(url, m.group(2).strip())}")',
                      texto)

    def salvar_tudo(self):
        for url, (dados, tipo, charset) in self.conteudos.items():
            destino = self.saida / self.baixados[url]
            destino.parent.mkdir(parents=True, exist_ok=True)
            if tipo in ("text/html", "application/xhtml+xml"):
                texto = self.reescrever_html(url, dados.decode(charset, "replace"))
                destino.write_text(texto, encoding="utf-8")
            elif tipo == "text/css" or extensao(url) == ".css":
                texto = self.reescrever_css(url, dados.decode(charset, "replace"))
                destino.write_text(texto, encoding="utf-8")
            else:
                destino.write_bytes(dados)

    def salvar_relatorio(self, paginas, recursos):
        # Sem repetir a mesma linha várias vezes no relatório.
        for chave in ("baixados", "falhas", "pulados"):
            self.relatorio[chave] = list(dict.fromkeys(self.relatorio[chave]))
        self.relatorio["resumo"] = {
            "paginas_baixadas": paginas,
            "recursos_baixados": recursos,
            "falhas": len(self.relatorio["falhas"]),
            "pulados": len(self.relatorio["pulados"]),
        }
        linhas = [
            "Relatório da cópia local (clonador de sites)",
            f"Site: {self.inicial}",
            f"Páginas baixadas: {paginas}",
            f"Recursos baixados (CSS/JS/imagens/fontes): {recursos}",
            "",
            "Use só em site seu ou com permissão. Respeite direitos",
            "autorais e os termos do site. Robots.txt foi respeitado;",
            "login, paywall e captcha não foram burlados.",
            "",
            "== Baixados ==", *self.relatorio["baixados"],
            "", "== Falhas ==", *(self.relatorio["falhas"] or ["(nenhuma)"]),
            "", "== Pulados (limite, robots.txt, login) ==",
            *(self.relatorio["pulados"] or ["(nenhum)"]),
        ]
        (self.saida / "relatorio.txt").write_text(
            "\n".join(linhas) + "\n", encoding="utf-8")
        (self.saida / "relatorio.json").write_text(
            json.dumps(self.relatorio, ensure_ascii=False, indent=2),
            encoding="utf-8")


def teste():
    """Confere as contas internas sem acessar a internet."""
    c = Clonador("https://exemplo.com/meu-site/", "/tmp/nao-usa",
                 5, 10, 2, 0)
    assert c.dentro_do_site("https://exemplo.com/meu-site/pagina.html")
    assert not c.dentro_do_site("https://exemplo.com/outro-site/")
    assert not c.dentro_do_site("https://outro.com/meu-site/")
    assert c.caminho_local("https://exemplo.com/meu-site/", True) == Path("index.html")
    assert c.caminho_local(
        "https://exemplo.com/meu-site/sobre", True) == Path("sobre/index.html")
    c.baixados["https://exemplo.com/meu-site/"] = Path("index.html")
    c.baixados["https://exemplo.com/meu-site/sobre/"] = Path("sobre/index.html")
    html = c.reescrever_html(
        "https://exemplo.com/meu-site/",
        '<a href="sobre/">Sobre</a> <a href="https://outro.com/">Fora</a>')
    assert 'href="sobre/index.html"' in html, html
    assert 'href="https://outro.com/"' in html, html
    assert eh_login("https://exemplo.com/login")
    print("Teste interno OK: limites de domínio, nomes de arquivo e links offline.")


def main():
    parser = argparse.ArgumentParser(
        description="Baixa cópia local de site público seu ou com permissão.")
    parser.add_argument("site", nargs="?", default=SITE)
    parser.add_argument("--saida", default=PASTA_SAIDA)
    parser.add_argument("--limite-paginas", type=int, default=LIMITE_PAGINAS)
    parser.add_argument("--limite-recursos", type=int, default=LIMITE_RECURSOS)
    parser.add_argument("--limite-externos", type=int,
                        default=LIMITE_RECURSOS_EXTERNOS)
    parser.add_argument("--pausa", type=float, default=PAUSA_SEGUNDOS)
    parser.add_argument("--teste", action="store_true",
                        help="só confere as contas internas, sem internet")
    args = parser.parse_args()
    if args.teste:
        teste()
        return 0
    print("⚠️ Use só em site seu ou com permissão. Respeite direitos")
    print("   autorais, os termos do site e o robots.txt.")
    print(f"Baixando cópia de {args.site} para a pasta {args.saida}/ ...")
    clonador = Clonador(args.site, args.saida, args.limite_paginas,
                        args.limite_recursos, args.limite_externos, args.pausa)
    paginas, recursos = clonador.rodar()
    print(f"\nPronto: {paginas} página(s) e {recursos} recurso(s).")
    print(f"Abra {args.saida}/index.html no navegador (funciona offline).")
    print(f"Detalhes em {args.saida}/relatorio.txt")
    if clonador.relatorio["falhas"]:
        print(f"Atenção: {len(clonador.relatorio['falhas'])} falha(s) no relatório.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
