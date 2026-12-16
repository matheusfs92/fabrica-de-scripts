"""Edital e concurso — Script da semana (Fábrica de Scripts).
Lembra prazos de edital e conta os dias que faltam.
Modo seguro: só mostra na tela, não muda nada. Rode: python semana-03-edital.py --teste
"""
from datetime import date
EDITAIS=[("Concurso prefeitura (exemplo)",date(2027,1,20)),("Curso gratuito (exemplo)",date(2026,12,28))]
def main():
    hoje=date(2026,12,16)
    for nome,prazo in EDITAIS:
        dias=(prazo-hoje).days
        print(f"{nome}: faltam {dias} dias (prazo {prazo.strftime('%d/%m/%Y')})")
if __name__=="__main__": main()
