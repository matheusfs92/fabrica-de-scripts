"""Preço no mercado — Script da semana (Fábrica de Scripts).
Anota preços e avisa se subir além do limite.
Modo seguro: só mostra na tela, não muda nada. Rode: python semana-01-preco-mercado.py --teste
"""
PRECOS={"arroz 5kg":24.90,"feijao 1kg":8.49,"oleo":7.99}
LIMITE=10
def main():
    antigos={"arroz 5kg":21.90,"feijao 1kg":8.49,"oleo":7.99}
    for item,preco in PRECOS.items():
        velho=antigos.get(item,preco); var=(preco-velho)/velho*100
        print(f"{item}: R$ {preco:.2f} ({var:+.1f}% na semana)")
        if var>LIMITE: print(f"  ATENCAO: {item} subiu mais de {LIMITE}%!")
if __name__=="__main__": main()
