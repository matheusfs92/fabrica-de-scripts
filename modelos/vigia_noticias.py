# Vigia de notícias — modelo da Fábrica de Scripts
# O que faz: busca no Google News (RSS) por palavras que VOCÊ escolher
# e mostra só o que é novo desde a última vez que rodou.
# Como rodar:  python vigia_noticias.py
# Teste sem internet:  python vigia_noticias.py --teste
import json, sys, urllib.parse, urllib.request, xml.etree.ElementTree as ET
from pathlib import Path

# ===== AJUSTE AQUI =====
PALAVRAS = ["empresa fecha fábrica Brasil", "demissão em massa"]  # troque pelas suas
ARQUIVO_VISTOS = Path(__file__).with_name("vigia_noticias_vistos.json")
# =======================

def buscar(palavra):
    q = urllib.parse.quote(palavra)
    url = f"https://news.google.com/rss/search?q={q}&hl=pt-BR&gl=BR&ceid=BR:pt-419"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    xml = urllib.request.urlopen(req, timeout=30).read()
    itens = []
    for item in ET.fromstring(xml).iter("item"):
        itens.append({"titulo": item.findtext("title", ""), "link": item.findtext("link", "")})
    return itens

def main():
    if "--teste" in sys.argv:
        print("TESTE OK: modelo vigia_noticias pronto. Palavras:", PALAVRAS); return
    vistos = set(json.loads(ARQUIVO_VISTOS.read_text())) if ARQUIVO_VISTOS.exists() else set()
    novos = []
    for palavra in PALAVRAS:
        for item in buscar(palavra):
            if item["link"] not in vistos:
                vistos.add(item["link"]); novos.append(item)
    ARQUIVO_VISTOS.write_text(json.dumps(sorted(vistos), ensure_ascii=False))
    if not novos:
        print("Nada novo."); return
    for item in novos:
        print("-", item["titulo"]); print(" ", item["link"])

if __name__ == "__main__":
    main()
