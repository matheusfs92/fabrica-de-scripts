"""Renomear arquivos (simulação) — receita pronta da Fábrica de Scripts.
Preencha o AJUSTE AQUI e rode: python renomear-arquivos.py --teste
Modo seguro: não apaga, não posta, não compra nada.
"""
ARQUIVOS=["IMG_001.jpg","IMG_002.jpg","IMG_003.jpg"]
for i,nome in enumerate(ARQUIVOS,1):
    print(nome,"->",f"foto-{i:03d}.jpg")
print("Simulacao: nada foi renomeado.")
