#!/usr/bin/env python3
"""
Acompanhar carteira Cardano só pelo endereço PÚBLICO (addr1... ou stake1...).

Uso:
    python3 simulador-ada-carteira.py
    python3 simulador-ada-carteira.py addr1... 0,75 100

- Só lê dados públicos na API Koios. Não compra, não vende e não assina nada.
- NUNCA cole frase-semente (12/24 palavras), chave privada ou senha aqui.
- Estratégias são simulação educacional, sem promessa de lucro e sem
  recomendação de investimento.
"""
import json
import sys
import time
import urllib.request

KOIOS = "https://api.koios.rest/api/v1"


def post(caminho, dados):
    ultimo = None
    for tentativa in range(3):
        req = urllib.request.Request(
            KOIOS + caminho,
            data=json.dumps(dados).encode(),
            headers={"Content-Type": "application/json"},
        )
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except Exception as e:  # rede instável / limite temporário: tenta de novo
            ultimo = e
            time.sleep(2 * (tentativa + 1))
    raise SystemExit(f"Não consegui consultar a Koios agora ({ultimo}). Tente de novo em alguns minutos.")


def ada(lovelace):
    return int(lovelace or 0) / 1_000_000


def brl(v):
    return "R$ " + f"{v:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


def main():
    endereco = (sys.argv[1] if len(sys.argv) > 1 else input("Endereço público addr1... ou stake1...: ")).strip()
    if " " in endereco or not (endereco.startswith("addr1") or endereco.startswith("stake1")):
        raise SystemExit("Endereço inválido. Use só o endereço público addr1... ou stake1..., nunca a frase-semente.")
    preco = float((sys.argv[2] if len(sys.argv) > 2 else input("Preço da ADA em R$ [0,75]: ") or "0,75").replace(",", "."))
    aporte = float((sys.argv[3] if len(sys.argv) > 3 else input("Aporte mensal simulado em R$ [100]: ") or "100").replace(",", "."))

    stake = endereco if endereco.startswith("stake1") else None
    saldo_endereco = None
    if endereco.startswith("addr1"):
        info = post("/address_info?select=address,balance,stake_address", {"_addresses": [endereco]})
        if not info:
            raise SystemExit("Endereço não encontrado / sem saldo registrado.")
        saldo_endereco = ada(info[0].get("balance"))
        stake = info[0].get("stake_address")

    total = saldo_endereco or 0
    recompensas = 0
    pool = None
    if stake:
        conta = post("/account_info_cached", {"_stake_addresses": [stake]})
        if conta:
            total = ada(conta[0].get("total_balance"))
            recompensas = ada(conta[0].get("rewards_available"))
            pool = conta[0].get("delegated_pool")

    valor = total * preco
    print("\n=== Carteira Cardano (somente leitura) ===")
    print(f"Saldo total: {total:,.6f} ADA".replace(",", "X").replace(".", ",").replace("X", "."))
    print(f"Valor simulado: {brl(valor)}  (ADA a {brl(preco)})")
    print(f"Recompensas disponíveis: {recompensas:.6f} ADA")
    print(f"Pool delegada: {pool or 'não delegada / não informado'}")
    print("\n=== Estratégias simuladas (educacional) ===")
    print(f"1) Aporte constante: {brl(aporte)}/mês compra ~{aporte/preco:,.2f} ADA/mês neste preço; em 12 meses, {brl(aporte*12)}.")
    print(f"2) Staking simulado a 3% ao ano: ~{total*0.03:,.2f} ADA/ano, antes de taxas e sem garantia.")
    for pct in (-50, -25, 50, 100, 300):
        print(f"3) Se o preço mudar {pct:+d}%: saldo vai para {brl(valor*(1+pct/100))}.")
    print("4) Realização escalonada simulada: travar 10% a +50%, 10% a +100% e 10% a +300% reduz risco, mas também reduz ganho se continuar subindo.")
    # Rebalanceamento: tirar 10% a cada +2% (taxa simulada de 0,5%)
    for ciclos in (1, 5, 10):
        ada_r, reserva, preco_r = total, 0.0, preco
        for _ in range(ciclos):
            preco_r *= 1.02
            bruto = ada_r * 0.10 * preco_r
            reserva += bruto * 0.995
            ada_r *= 0.90
        print(f"5) Rebalanceamento {ciclos}x (+2%, tirar 10%): restam {ada_r:,.2f} ADA, reserva {brl(reserva)}, total {brl(ada_r*preco_r+reserva)} contra {brl(total*preco_r)} sem tirar.")
    print("6) Regra de segurança: não usar alavancagem, não conectar carteira em site que promete lucro e só aportar o que não faz falta.")
    print("\nNão é recomendação de investimento.")


if __name__ == "__main__":
    main()
