# Vigia de preço/variação — modelo da Fábrica de Scripts
# O que faz: guarda um preço de referência e avisa se mudar além do limite.
# Aqui o preço vem de uma função simples: troque `pegar_preco` pela sua fonte
# (uma página, uma API pública...). Sem fonte, use --teste.
# Como rodar:  python vigia_preco.py --teste
import json, sys
from pathlib import Path

# ===== AJUSTE AQUI =====
NOME = "Produto de exemplo"
LIMITE_PORCENTO = 10          # avisa se mudar 10% ou mais
ARQUIVO = Path(__file__).with_name("vigia_preco_estado.json")
# =======================

def pegar_preco():
    # TODO: troque por leitura real (urllib + página/API pública).
    return 100.0

def main():
    preco = 85.0 if "--teste" in sys.argv else pegar_preco()  # teste simula queda
    if ARQUIVO.exists() and "--teste" not in sys.argv:
        antigo = json.loads(ARQUIVO.read_text())["preco"]
    else:
        antigo = 100.0
    mudanca = (preco - antigo) / antigo * 100 if antigo else 0
    print(f"{NOME}: antes R$ {antigo:.2f}, agora R$ {preco:.2f} ({mudanca:+.1f}%)")
    if abs(mudanca) >= LIMITE_PORCENTO:
        print("ALERTA: mudou além do limite!")
    else:
        print("Dentro do limite, nada a fazer.")
    if "--teste" not in sys.argv:
        ARQUIVO.write_text(json.dumps({"preco": preco}))

if __name__ == "__main__":
    main()
