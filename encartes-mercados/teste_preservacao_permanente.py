#!/usr/bin/env python3
"""Teste offline da preservação permanente (20/12/2026).

Simula encarte vencendo, fonte sumindo/bloqueando, arquivo fora do
índice e coleta anos depois: nada é excluído, vencido vira referência,
comparação ano a ano calcula certo e histórico não duplica.
Uso: python3 teste_preservacao_permanente.py
"""
import hashlib
import inspect
import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import coletor
import preservacao


def main():
    falhas = []

    def confere(cond, msg):
        print(("ok  " if cond else "FALHOU  ") + msg)
        if not cond:
            falhas.append(msg)

    # ano a ano: mesmo produto+tamanho+mercado, mediana por ano
    regs = [
        {"data": "2026-12-10", "produto": "Arroz Namorado 5kg", "preco": 20.0,
         "mercado": "Mercado X", "categoria": "cesta", "fonte": "f"},
        {"data": "2026-12-20", "produto": "Arroz Namorado 5kg", "preco": 22.0,
         "mercado": "Mercado X", "categoria": "cesta", "fonte": "f"},
        {"data": "2027-12-10", "produto": "Arroz Namorado 5kg", "preco": 23.10,
         "mercado": "Mercado X", "categoria": "cesta", "fonte": "f"},
        {"data": "2027-12-10", "produto": "Arroz Namorado 1kg", "preco": 6.0,
         "mercado": "Mercado X", "categoria": "cesta", "fonte": "f"},
        {"data": "2027-12-10", "produto": "Sabonete Ypê 85g", "preco": 2.0,
         "mercado": "Mercado X", "categoria": "higiene", "fonte": "f"},
    ]
    anual = preservacao.comparacao_ano_a_ano(regs)
    arroz = [i for i in anual["produtos"]
             if i["produto"] == "Arroz Namorado 5kg"][0]
    confere(arroz["anos"][0]["preco_mediana"] == 21.0
            and arroz["anos"][0]["coletas"] == 2,
            "mediana 2026 = 21,00 com 2 coletas")
    confere(arroz["anos"][1]["variacao_pct"] == 10.0
            and arroz["anos"][1]["variacao_rs"] == 2.10,
            "2027 contra 2026 = +10% (+R$ 2,10)")
    confere(anual["resumo_cesta_higiene"]["cesta"]["pares_comparaveis"] == 1,
            "cesta tem 1 par comparável; tamanho diferente não mistura")
    confere(anual["resumo_cesta_higiene"]["higiene"]["variacao_media_pct"] is None,
            "higiene sem par não estima inflação")

    # metadados sem inventar
    meta = preservacao.metadados_preco(regs[0])
    confere(meta["tamanho"] == "5kg" and meta["preco_por_unidade"] == 4.0
            and meta["marca"] == "não informado",
            "metadados: tamanho/preço por kg; marca faltante = não informado")

    # arquivo fora do índice volta ao registro; duplicado exato também
    with tempfile.TemporaryDirectory() as td:
        raiz = Path(td)
        pasta = raiz / "encartes-mercados" / "arquivos" / "mercado-x-oferta"
        pasta.mkdir(parents=True)
        conteudo = b"imagem-da-pagina"
        (pasta / "capa-aaaa.jpg").write_bytes(conteudo)
        (pasta / "capa-bbbb.jpg").write_bytes(conteudo)      # duplicado exato
        (pasta / "pagina-02-cccc.jpg").write_bytes(b"outra-pagina")
        sha = hashlib.sha256(conteudo).hexdigest()
        indice = {"encartes": [{
            "id": "mercado-x-oferta-2026", "tipo": "mercado",
            "nome": "Mercado X", "titulo": "Oferta", "validade": "01/12/2026 a 02/12/2026",
            "vigente": False, "fonte_url": "https://exemplo.invalid",
            "arquivos": [{"arquivo": "encartes-mercados/arquivos/mercado-x-oferta/capa-aaaa.jpg",
                          "tipo": "jpg", "bytes": len(conteudo), "sha256": sha}]}]}
        orig = preservacao.AQUI
        preservacao.AQUI = raiz / "encartes-mercados"
        try:
            orfaos, dups, unicos = preservacao.reconciliar_orfaos(indice, raiz)
            # rodar de novo não duplica nem apaga
            de_novo = preservacao.reconciliar_orfaos(indice, raiz)
        finally:
            preservacao.AQUI = orig
        e = indice["encartes"][0]
        confere((orfaos, dups, unicos) == (2, 1, 1),
                f"órfãos reconciliados sem apagar {(orfaos, dups, unicos)}")
        confere(de_novo == (0, 0, 0), "segunda reconciliação não duplica")
        confere(len(e["arquivos_historicos"]) == 1
                and len(e["arquivos"][0]["copias_duplicadas"]) == 1,
                "cópia única histórica + duplicado registrado, nada excluído")
        confere(e["vigente"] is False and e["preservacao_permanente"],
                "vencido continua referência preservada")
        inv = preservacao.inventario(indice)
        confere(inv["total_arquivos_registrados"] == 3,
                "inventário registra os 3 arquivos com sha256")

    # coletor: página substituída vai para históricos, não some
    fonte = inspect.getsource(coletor.arquivar_arquivos)
    confere("arquivos_historicos" in fonte and "reconciliar_orfaos" in fonte,
            "coletor preserva substituída e reconcilia órfãos")
    confere("preservacao.REGRA" in inspect.getsource(coletor.arquivar_historico),
            "histórico carrega a regra permanente")

    print("FALHAS:", len(falhas))
    return 1 if falhas else 0


if __name__ == "__main__":
    raise SystemExit(main())
