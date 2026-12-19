#!/usr/bin/env python3
"""
Acompanhar carteira Cardano só pelo endereço PÚBLICO (addr1... ou stake1...).

Uso:
    python3 simulador-ada-carteira.py
    python3 simulador-ada-carteira.py addr1... 0,75 100
    python3 simulador-ada-carteira.py endereco1,endereco2 0,75 100

Aceita addr1..., stake1... e o formato hexadecimal que o Cardanoscan
mostra na URL (ex.: 01fda4c3...), convertendo para addr1... sozinho.
Vários endereços da mesma carteira (mesmo stake) não duplicam o saldo.

- Só lê dados públicos na API Koios. Não compra, não vende e não assina nada.
- NUNCA cole frase-semente (12/24 palavras), chave privada ou senha aqui.
- Estratégias são simulação educacional, sem promessa de lucro e sem
  recomendação de investimento.
"""
import json
import re
import sys
import time
import urllib.parse
import urllib.request

KOIOS = "https://api.koios.rest/api/v1"

_CHARSET = "qpzry9x8gf2tvdw0s3jn54khce6mua7l"


def _bech32(hrp, dados):
    def polymod(vals):
        chk = 1
        for v in vals:
            b = chk >> 25
            chk = ((chk & 0x1FFFFFF) << 5) ^ v
            for i, gen in enumerate((0x3B6A57B2, 0x26508E6D, 0x1EA119FA, 0x3D4233DD, 0x2A1462B3)):
                if (b >> i) & 1:
                    chk ^= gen
        return chk

    acc = bits = 0
    vals = []
    for byte in dados:
        acc = (acc << 8) | byte
        bits += 8
        while bits >= 5:
            bits -= 5
            vals.append((acc >> bits) & 31)
    if bits:
        vals.append((acc << (5 - bits)) & 31)
    expand = [ord(c) >> 5 for c in hrp] + [0] + [ord(c) & 31 for c in hrp]
    pm = polymod(expand + vals + [0] * 6) ^ 1
    checksum = [(pm >> 5 * (5 - i)) & 31 for i in range(6)]
    return hrp + "1" + "".join(_CHARSET[d] for d in vals + checksum)


def normalizar(endereco):
    """addr1/stake1 passa direto; hexadecimal do Cardanoscan vira addr1/stake1."""
    e = (endereco or "").strip()
    if e.startswith("addr1") or e.startswith("stake1"):
        return e
    if re.fullmatch(r"[0-9a-fA-F]{58,}", e) and len(e) % 2 == 0:
        dados = bytes.fromhex(e)
        tipo = dados[0] >> 4
        if tipo in (14, 15):  # endereço de recompensa/stake
            return _bech32("stake", dados)
        if tipo <= 7:
            return _bech32("addr", dados)
    raise SystemExit(
        "Endereço inválido. Use addr1..., stake1... ou o hexadecimal do "
        "Cardanoscan. Nunca a frase-semente."
    )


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
    bruto = sys.argv[1] if len(sys.argv) > 1 else input(
        "Endereço(s) público(s) addr1/stake1/hexadecimal, separados por vírgula: "
    )
    enderecos = [normalizar(e) for e in re.split(r"[,;]", bruto) if e.strip()]
    if not enderecos:
        raise SystemExit("Nenhum endereço informado.")
    preco = float((sys.argv[2] if len(sys.argv) > 2 else input("Preço da ADA em R$ [0,75]: ") or "0,75").replace(",", "."))
    aporte = float((sys.argv[3] if len(sys.argv) > 3 else input("Aporte mensal simulado em R$ [100]: ") or "100").replace(",", "."))

    detalhes = []          # (endereço, saldo do endereço, stake)
    stakes = {}            # stake -> conta (sem duplicar a mesma carteira)
    sem_stake = 0.0
    addrs = [e for e in enderecos if e.startswith("addr1")]
    for e in enderecos:
        if e.startswith("stake1"):
            stakes.setdefault(e, None)
    if addrs:
        info = post("/address_info?select=address,balance,stake_address", {"_addresses": addrs})
        achados = {i.get("address"): i for i in info}
        for e in addrs:
            i = achados.get(e)
            if not i:
                detalhes.append((e, 0.0, None))
                continue
            saldo = ada(i.get("balance"))
            stake = i.get("stake_address")
            detalhes.append((e, saldo, stake))
            if stake:
                stakes.setdefault(stake, None)
            else:
                sem_stake += saldo
    if stakes:
        for conta in post("/account_info_cached", {"_stake_addresses": list(stakes)}):
            stakes[conta.get("stake_address")] = conta

    total = sem_stake
    recompensas = 0.0
    pools = []
    for conta in stakes.values():
        if conta:
            total += ada(conta.get("total_balance"))
            recompensas += ada(conta.get("rewards_available"))
            if conta.get("delegated_pool") and conta["delegated_pool"] not in pools:
                pools.append(conta["delegated_pool"])
    pool = ", ".join(pools) if pools else None

    tokens = None
    try:
        chaves = set()
        if stakes:
            for a in post("/account_assets", {"_stake_addresses": list(stakes)}):
                chaves.add((a.get("policy_id"), a.get("asset_name")))
        soltos = [e for e, _, s in detalhes if not s]
        if soltos:
            for a in post("/address_assets", {"_addresses": soltos}):
                chaves.add((a.get("policy_id"), a.get("asset_name")))
        tokens = len(chaves)
    except SystemExit:
        tokens = None

    valor = total * preco
    print("\n=== Carteira Cardano (somente leitura) ===")
    for e, saldo, stake in detalhes:
        linha = f"Endereço {e}: {saldo:,.6f} ADA".replace(",", "X").replace(".", ",").replace("X", ".")
        print(linha + (f" (stake {stake})" if stake else ""))
    for stake, conta in stakes.items():
        if conta:
            linha = (f"Carteira {stake}: {ada(conta.get('total_balance')):,.6f} ADA no total, "
                     f"recompensas {ada(conta.get('rewards_available')):,.6f} ADA")
            print(linha.replace(",", "X").replace(".", ",").replace("X", "."))
    if len(stakes) > 1:
        print(f"Carteiras (stake) diferentes: {len(stakes)} — saldos somados sem duplicar.")
    elif stakes and len(detalhes) > 1:
        print("Os endereços são da mesma carteira (mesmo stake): saldo contado uma vez só.")
    print(f"Tokens diferentes: {tokens if tokens is not None else 'não consultado'}")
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
    # Rebalanceamento: tirar 10% DO GANHO a cada +2% de alta (taxa 0,5%)
    for ciclos in (1, 5, 10):
        ada_r, reserva, preco_r = total, 0.0, preco
        for _ in range(ciclos):
            preco_ant = preco_r
            preco_r *= 1.02
            bruto = ada_r * (preco_r - preco_ant) * 0.10
            reserva += bruto * 0.995
            ada_r -= bruto / preco_r
        print(f"5) Rebalanceamento {ciclos}x (+2%, tirar 10% do ganho): restam {ada_r:,.2f} ADA, reserva {brl(reserva)}, total {brl(ada_r*preco_r+reserva)} contra {brl(total*preco_r)} sem tirar.")
    print("6) Regra de segurança: não usar alavancagem, não conectar carteira em site que promete lucro e só aportar o que não faz falta.")
    link = ("https://matheusfs92.github.io/fabrica-de-scripts/simulador-ada-cardano.html"
            f"?ada={total:.6f}&preco={preco}&endereco={urllib.parse.quote(enderecos[0])}#carteira")
    print("\nAbrir esta análise no simulador (saldo já preenchido):")
    print(link)
    print("\nNão é recomendação de investimento.")


if __name__ == "__main__":
    main()
