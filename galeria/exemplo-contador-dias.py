"""Conta dias até uma data importante.
EXEMPLO/MODELO da galeria da Fábrica — crédito genérico: comunidade Fábrica de Scripts.
Adapte à vontade. Rode: python exemplo-contador-dias.py --teste
"""
from datetime import date
ALVO=date(2027,1,1)
print("Faltam",(ALVO-date(2026,12,16)).days,"dias")
