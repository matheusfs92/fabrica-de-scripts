"""Lembrete de conta — receita pronta da Fábrica de Scripts.
Preencha o AJUSTE AQUI e rode: python lembrete-conta.py --teste
Modo seguro: não apaga, não posta, não compra nada.
"""
from datetime import date
CONTA="Internet"; VENCE=date(2026,12,25); VALOR=99.90  # AJUSTE AQUI
dias=(VENCE-date(2026,12,16)).days
print(f"{CONTA}: R$ {VALOR:.2f}, vence em {dias} dias")
