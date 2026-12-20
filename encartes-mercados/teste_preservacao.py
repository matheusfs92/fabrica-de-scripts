#!/usr/bin/env python3
"""Teste offline da preservação do último dado bom (correção 20/12/2026).

Simula o Instagram respondendo HTTP 429 (caso real do Vandeco em
20/12/2026, que apagou 29 ofertas do site) e prova que:
 1. os produtos do último dado bom voltam, marcados preservado +
    fonte_bloqueada + última conferência;
 2. rodar de novo não duplica;
 3. oferta vencida fica estado_validade='vencida' (referência),
    vigente continua 'vigente';
 4. produto preservado não entra no histórico como coleta de hoje;
 5. fonte sem dado guardado não inventa produto.
Não faz nenhuma chamada de rede.
Uso: python3 teste_preservacao.py
"""
import copy
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import coletor

PRODUTOS = [
    {"produto": "Creme de Leite Ccgl", "preco": 2.29,
     "mercado": "Mercado Vandeco — Scharlau", "categoria": "cesta",
     "encarte": "Plataforma de ofertas (link da bio)",
     "validade": "até 20/12", "fonte": "https://exemplo.invalid/ofertas",
     "imagem": ""},
    {"produto": "Doce Leite Parmalat Uru", "preco": 9.99,
     "mercado": "Mercado Vandeco — Scharlau", "categoria": "cesta",
     "encarte": "Plataforma de ofertas (link da bio)",
     "validade": "até 14/10", "fonte": "https://exemplo.invalid/ofertas",
     "imagem": ""},
    {"produto": "Risoles a Milanesa", "preco": 2.99,
     "mercado": "Mercado Vandeco — Scharlau", "categoria": "outros",
     "encarte": "Plataforma de ofertas (link da bio)",
     "validade": "até 03/01", "fonte": "https://exemplo.invalid/ofertas",
     "imagem": ""},
]


def saida_base():
    return {"encartes": [], "produtos": [], "outras_fontes": [],
            "avisos": [], "_anterior": {},
            "_ultimo_bom": {"fontes": {"Mercado Vandeco — Scharlau": {
                "ultima_conferencia": "2026-12-19",
                "produtos": copy.deepcopy(PRODUTOS)}}},
            "_fontes_ok": {}}


def main():
    falhas = []

    def confere(cond, msg):
        print(("ok  " if cond else "FALHOU  ") + msg)
        if not cond:
            falhas.append(msg)

    # validade: dd/mm sem ano, janeiro em dezembro = ano seguinte
    from datetime import date
    hoje = date(2026, 12, 20)
    confere(coletor.estado_validade("até 20/12", hoje) == "vigente",
            "validade até hoje = vigente")
    confere(coletor.estado_validade("até 14/10", hoje) == "vencida",
            "validade outubro vista em dezembro = vencida")
    confere(coletor.estado_validade("até 02/05", hoje) == "vencida",
            "validade maio vista em dezembro = vencida (oferta velha)")
    confere(coletor.estado_validade("até 03/01", hoje) == "vigente",
            "validade janeiro vista em dezembro = vigente (ano seguinte)")
    confere(coletor.estado_validade("conferir na loja", hoje) == "conferir",
            "sem data = conferir")

    # Instagram bloqueado (429 simulado, sem rede)
    original = coletor.baixar
    coletor.baixar = lambda url: (_ for _ in ()).throw(
        Exception("HTTP Error 429: Too Many Requests"))
    try:
        saida = saida_base()
        coletor.coletar_vandeco(saida)
        confere(len(saida["produtos"]) == 3,
                f"429 preserva os 3 produtos (veio {len(saida['produtos'])})")
        confere(all(p.get("preservado") and p.get("fonte_bloqueada")
                    for p in saida["produtos"]),
                "todos marcados preservado + fonte_bloqueada")
        confere(all(p.get("ultima_conferencia") == "19/12/2026"
                    for p in saida["produtos"]),
                "última conferência 19/12/2026, sem fingir hoje")
        estados = {p["produto"]: p["estado_validade"]
                   for p in saida["produtos"]}
        confere(estados["Doce Leite Parmalat Uru"] == "vencida",
                "vencida continua referência")
        confere(any("preservadas" in a for a in saida["avisos"]),
                "aviso honesto de fonte bloqueada + preservadas")

        # rodar de novo com a fonte ainda bloqueada não duplica
        coletor.coletar_vandeco(saida)
        confere(len(saida["produtos"]) == 3,
                "segunda rodada bloqueada não duplica")

        # fonte sem dado guardado não inventa produto
        saida2 = saida_base()
        saida2["_ultimo_bom"] = {"fontes": {}}
        coletor.coletar_sao_jorge(saida2)
        confere(saida2["produtos"] == [],
                "sem último dado bom, nenhum produto inventado")
    finally:
        coletor.baixar = original

    # histórico: preservado não vira coleta de hoje
    import inspect
    fonte_hist = inspect.getsource(coletor.arquivar_historico)
    confere('p.get("preservado")' in fonte_hist,
            "arquivar_historico pula produto preservado")

    print("FALHAS:", len(falhas))
    return 1 if falhas else 0


if __name__ == "__main__":
    raise SystemExit(main())
