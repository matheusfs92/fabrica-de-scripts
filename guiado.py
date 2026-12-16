#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Meu primeiro script guiado — Fábrica de Scripts
================================================
O assistente pergunta uma coisa por vez, em português simples,
e monta o script pronto para você. Você não escreve código.

Como rodar:
    python guiado.py

Teste automático (sem perguntas, gera exemplos e confere):
    python guiado.py --teste

Só biblioteca padrão do Python. Nada é enviado para a internet
por este assistente: ele só cria o arquivo do seu script.
"""

import sys
from pathlib import Path

# ------------------------------------------------------------------
# Os modelos que o assistente sabe montar.
# Cada um é um texto de script com {detalhe} para preencher.
# ------------------------------------------------------------------

MODELO_NOTICIAS = '''# Vigia de notícias — feito com o assistente guiado da Fábrica
# O que faz: procura no Google News e mostra só o que é novo.
# Como rodar:  python {arquivo}
# Teste sem internet:  python {arquivo} --teste
import json, sys, urllib.parse, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path

# ===== AJUSTE AQUI =====
PALAVRA = {detalhe!r}  # o assunto que você quer vigiar
# =======================

VISTOS = Path(__file__).with_name("noticias_vistas.json")

def buscar():
    q = urllib.parse.quote(PALAVRA)
    url = f"https://news.google.com/rss/search?q={q}&hl=pt-BR&gl=BR&ceid=BR:pt-419"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    xml = urllib.request.urlopen(req, timeout=30).read()
    return [(i.findtext("title", ""), i.findtext("link", ""))
            for i in ET.fromstring(xml).iter("item")]

def main():
    if "--teste" in sys.argv:
        print("TESTE OK: vigiando", PALAVRA); return
    vistos = set(json.loads(VISTOS.read_text())) if VISTOS.exists() else set()
    novos = [(t, l) for t, l in buscar() if l not in vistos]
    vistos.update(l for _, l in novos)
    VISTOS.write_text(json.dumps(sorted(vistos), ensure_ascii=False))
    if not novos:
        print("Nada novo sobre:", PALAVRA); return
    for titulo, link in novos:
        print("-", titulo); print(" ", link)

if __name__ == "__main__":
    main()
'''

MODELO_RESUMO = '''# Resumo do dia — feito com o assistente guiado da Fábrica
# O que faz: monta o textinho do dia e salva em arquivo.
# Como rodar:  python {arquivo}
from datetime import date
from pathlib import Path

# ===== AJUSTE AQUI =====
TAREFAS = [{detalhe!r}]  # acrescente outras tarefas entre aspas, separadas por vírgula
# =======================

def main():
    hoje = date.today()
    linhas = [f"Resumo de {hoje.strftime('%d/%m/%Y')}", ""]
    linhas += [f"[ ] {t}" for t in TAREFAS]
    texto = "\\n".join(linhas)
    print(texto)
    nome = f"resumo-{hoje.isoformat()}.txt"
    Path(__file__).with_name(nome).write_text(texto, encoding="utf-8")
    print("\\nSalvo em", nome)

if __name__ == "__main__":
    main()
'''

MODELO_LEMBRETE = '''# Lembrete de conta — feito com o assistente guiado da Fábrica
# O que faz: avisa quantos dias faltam para o vencimento.
# Como rodar:  python {arquivo}
from datetime import date

# ===== AJUSTE AQUI =====
CONTA = {detalhe!r}       # nome da conta
DIA_VENCIMENTO = 10       # dia do mês em que vence: troque pelo seu
# =======================

def main():
    hoje = date.today()
    vencimento = hoje.replace(day=DIA_VENCIMENTO)
    if vencimento < hoje:  # já passou neste mês: vale o mês que vem
        ano = hoje.year + (1 if hoje.month == 12 else 0)
        mes = 1 if hoje.month == 12 else hoje.month + 1
        vencimento = date(ano, mes, DIA_VENCIMENTO)
    faltam = (vencimento - hoje).days
    if faltam == 0:
        print(f"ATENÇÃO: {CONTA} vence HOJE!")
    elif faltam <= 3:
        print(f"Quase lá: {CONTA} vence em {faltam} dia(s), dia {vencimento.strftime('%d/%m')}.")
    else:
        print(f"Tranquilo: {CONTA} vence dia {vencimento.strftime('%d/%m')} (faltam {faltam} dias).")

if __name__ == "__main__":
    main()
'''

MODELO_LINKS = '''# Coletor de links — feito com o assistente guiado da Fábrica
# O que faz: lista os links de uma página pública.
# Como rodar:  python {arquivo}
# Teste sem internet:  python {arquivo} --teste
import re, sys, urllib.request

# ===== AJUSTE AQUI =====
PAGINA = {detalhe!r}  # endereço da página pública
# =======================

def main():
    if "--teste" in sys.argv:
        print("TESTE OK: página", PAGINA); return
    req = urllib.request.Request(PAGINA, headers={"User-Agent": "Mozilla/5.0"})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    links = sorted(set(re.findall(r'href=["\\'](https?://[^"\\']+)', html)))
    print(f"{len(links)} links encontrados:")
    for link in links:
        print("-", link)

if __name__ == "__main__":
    main()
'''

MODELO_LEGENDA = '''# Legenda automática — feito com o assistente guiado da Fábrica
# O que faz: monta legenda de Facebook e versão curta para o X.
# Como rodar:  python {arquivo}

# ===== AJUSTE AQUI =====
TEMA = {detalhe!r}  # o assunto do post
FONTE = "matheusfs92.github.io/emprego-no-brasil"
# =======================

def main():
    facebook = (f"{TEMA}\\n\\n"
                "O que você acha? Comenta aí.\\n"
                f"Dados completos e fontes: {FONTE}")
    x = f"{TEMA} Dados e fontes: {FONTE}"
    if len(x) > 280:  # o X sem Plus aceita até 280 letras
        x = x[:277] + "..."
    print("=== Facebook ==="); print(facebook)
    print(f"\\n=== X ({len(x)}/280) ==="); print(x)

if __name__ == "__main__":
    main()
'''

MODELO_ORGANIZADOR = '''# Organizador de arquivos — feito com o assistente guiado da Fábrica
# O que faz: MOSTRA como organizaria a pasta. Não move nada.
# Como rodar:  python {arquivo}
from pathlib import Path

# ===== AJUSTE AQUI =====
PASTA = {detalhe!r}  # pasta que você quer organizar (ex.: Downloads)
# =======================

TIPOS = {"Fotos": [".jpg", ".jpeg", ".png"], "Documentos": [".pdf", ".docx", ".txt"],
         "Vídeos": [".mp4", ".mkv"], "Músicas": [".mp3"]}

def main():
    pasta = Path(PASTA).expanduser()
    if not pasta.exists():
        print("Pasta não encontrada:", pasta); return
    for arquivo in sorted(pasta.iterdir()):
        if arquivo.is_file():
            destino = next((nome for nome, exts in TIPOS.items()
                            if arquivo.suffix.lower() in exts), "Outros")
            print(f"{arquivo.name}  ->  {destino}/")
    print("\\nIsto foi só uma simulação: nada foi movido.")

if __name__ == "__main__":
    main()
'''

TIPOS = {
    "1": ("Vigia de notícias", "meu_vigia_noticias.py",
          "Qual assunto você quer vigiar? (ex.: empresa fecha fábrica Brasil)",
          MODELO_NOTICIAS),
    "2": ("Resumo do dia", "meu_resumo.py",
          "Qual é a primeira tarefa do seu dia? (ex.: Conferir os vigias)",
          MODELO_RESUMO),
    "3": ("Lembrete de conta", "meu_lembrete.py",
          "Qual conta você quer lembrar? (ex.: conta de luz)",
          MODELO_LEMBRETE),
    "4": ("Coletor de links", "meu_coletor_links.py",
          "Qual página pública? (ex.: https://matheusfs92.github.io/fabrica-de-scripts/)",
          MODELO_LINKS),
    "5": ("Legenda automática", "minha_legenda.py",
          "Qual é o assunto do post? (ex.: Mais uma empresa fechando no Brasil)",
          MODELO_LEGENDA),
    "6": ("Organizador de arquivos (só mostra)", "meu_organizador.py",
          "Qual pasta? (ex.: Downloads)",
          MODELO_ORGANIZADOR),
}


def gerar(tipo, detalhe):
    """Monta o código do script a partir das respostas. Não executa nada."""
    nome, arquivo, _pergunta, modelo = TIPOS[tipo]
    detalhe = (detalhe or "").strip() or "troque aqui"
    codigo = modelo.replace("{detalhe!r}", repr(detalhe)).replace("{arquivo}", arquivo)
    return arquivo, codigo


def perguntar(texto, opcoes=None):
    while True:
        resposta = input(texto).strip()
        if opcoes is None:
            if resposta:
                return resposta
            print("  Escreva alguma coisa, ou aperte Ctrl+C para sair.")
        elif resposta in opcoes:
            return resposta
        else:
            print("  Escolha um número da lista:", ", ".join(sorted(opcoes)))


def assistente():
    print("🏭 Meu primeiro script guiado")
    print("Responda uma pergunta por vez. Eu monto o script para você.\n")
    print("O que você quer que o script faça?")
    for numero, (nome, _a, _p, _m) in TIPOS.items():
        print(f"  {numero}) {nome}")
    tipo = perguntar("\nDigite o número: ", set(TIPOS))
    nome, _arquivo, pergunta, _modelo = TIPOS[tipo]
    detalhe = perguntar("\n" + pergunta + "\n> ")
    arquivo, codigo = gerar(tipo, detalhe)
    destino = Path.cwd() / arquivo
    if destino.exists():
        trocar = perguntar(f"\nJá existe {arquivo}. Sobrescrever? (s/n) ", {"s", "n"})
        if trocar == "n":
            print("Nada foi alterado. Rode de novo quando quiser.")
            return
    destino.write_text(codigo, encoding="utf-8")
    print(f"\n✅ Pronto! Criei o arquivo {arquivo} ({nome}).")
    print("\nComo rodar:")
    print(f"  Windows:  python {arquivo}")
    print(f"  Android (Termux):  python {arquivo}")
    print("\nPara mudar depois, abra o arquivo e ajuste o bloco AJUSTE AQUI.")


def teste():
    """Gera todos os tipos com exemplo e confere a sintaxe. Não executa."""
    exemplos = {
        "1": "empresa fecha fábrica Brasil",
        "2": "Conferir os vigias",
        "3": "conta de luz",
        "4": "https://matheusfs92.github.io/fabrica-de-scripts/",
        "5": "Mais uma empresa fechando no Brasil",
        "6": "Downloads",
    }
    for tipo, detalhe in exemplos.items():
        arquivo, codigo = gerar(tipo, detalhe)
        compile(codigo, arquivo, "exec")  # só confere a escrita
        assert detalhe in codigo, arquivo
        print(f"OK  {arquivo} ({TIPOS[tipo][0]})")
    # detalhe com aspas não pode quebrar o código gerado
    arquivo, codigo = gerar("5", 'Ele disse "oi" e saiu')
    compile(codigo, arquivo, "exec")
    print("OK  detalhe com aspas")
    print("TESTE OK: todos os caminhos do assistente geram código válido.")


if __name__ == "__main__":
    if "--teste" in sys.argv:
        teste()
    else:
        try:
            assistente()
        except (KeyboardInterrupt, EOFError):
            print("\nTudo bem, nada foi criado. Até logo!")
