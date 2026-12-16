# Gerador de imagem com texto — modelo da Fábrica de Scripts
# O que faz: cria uma imagem PNG simples com título e texto, sem biblioteca
# externa (desenha com o próprio Python via formato PPM convertido? Não:
# aqui geramos um SVG, que abre no navegador e vira imagem em qualquer editor).
# Como rodar:  python gerador_imagem_texto.py
from pathlib import Path
from xml.sax.saxutils import escape

# ===== AJUSTE AQUI =====
TITULO = "Título grande aqui"
TEXTO = "Texto menor aqui, uma linha só."
COR_FUNDO = "#10243e"; COR_TEXTO = "#ffffff"
# =======================

def main():
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080">
<rect width="1080" height="1080" fill="{COR_FUNDO}"/>
<text x="80" y="420" font-family="Arial" font-size="72" font-weight="bold" fill="{COR_TEXTO}">{escape(TITULO)}</text>
<text x="80" y="540" font-family="Arial" font-size="40" fill="{COR_TEXTO}">{escape(TEXTO)}</text>
</svg>'''
    destino = Path(__file__).with_name("imagem-gerada.svg")
    destino.write_text(svg, encoding="utf-8")
    print("Imagem criada:", destino, "(abra no navegador)")

if __name__ == "__main__":
    main()
