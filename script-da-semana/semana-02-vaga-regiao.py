"""Vaga na região — Script da semana (Fábrica de Scripts).
Procura notícia de vaga/contratação na sua cidade (exemplo sem internet).
Modo seguro: só mostra na tela, não muda nada. Rode: python semana-02-vaga-regiao.py --teste
"""
CIDADE="Sao Leopoldo"
NOTICIAS=["Empresa abre 80 vagas em Sao Leopoldo","Feira de empregos no Vale do Sinos","Time vence jogo"]
def main():
    achou=[n for n in NOTICIAS if "vaga" in n.lower() or "emprego" in n.lower()]
    print(f"Vagas/emprego perto de {CIDADE}:")
    for n in achou: print("-",n)
    print("Para valer, troque NOTICIAS pelo modelo vigia_noticias.py.")
if __name__=="__main__": main()
