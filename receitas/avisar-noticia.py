"""Avisar quando sair notícia X — receita pronta da Fábrica de Scripts.
Preencha o AJUSTE AQUI e rode: python avisar-noticia.py --teste
Modo seguro: não apaga, não posta, não compra nada.
"""
PALAVRA="demit"  # AJUSTE AQUI
NOTICIAS=["Empresa demite 50 em Sao Leopoldo","Time ganha de 2 a 0"]
for n in NOTICIAS:
    if PALAVRA in n.lower(): print("ALERTA:",n)
print("Para valer: use modelos/vigia_noticias.py com sua palavra.")
