"""Conta vencendo — Script da semana (Fábrica de Scripts).
Lista contas e avisa as que vencem em até 5 dias.
Modo seguro: só mostra na tela, não muda nada. Rode: python semana-04-conta-vencendo.py --teste
"""
from datetime import date
CONTAS=[("Luz",date(2026,12,20),142.30),("Internet",date(2026,12,25),99.90),("Agua",date(2027,1,5),68.00)]
def main():
    hoje=date(2026,12,16)
    for nome,vence,valor in CONTAS:
        dias=(vence-hoje).days
        aviso="  <-- VENCE LOGO" if dias<=5 else ""
        print(f"{nome}: R$ {valor:.2f}, vence em {dias} dias{aviso}")
if __name__=="__main__": main()
