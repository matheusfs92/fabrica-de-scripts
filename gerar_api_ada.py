#!/usr/bin/env python3
"""API da página ADA (Simulador ADA Cardano) — só desta página.

Gera JSON estático (sem chave, somente leitura) em simulador-ada/api/:
  index.json           manifesto: endpoints + regras de leitura
  dados.json           dados de referência da página + parâmetros + ferramentas
  estrategias.json     as 6 estratégias da página + fórmulas
  rebalanceamento.json regra tirar 10% do ganho a cada +2% de alta, tabela ciclo a ciclo
                       (exemplo de 1.000 ADA) + cenários de queda depois
  openapi.json         descrição OpenAPI 3.0

Roda na mão:  python3 gerar_api_ada.py

Privacidade: NENHUM dado pessoal entra aqui — sem endereço de carteira,
sem saldo real, sem operações. O exemplo usa 1.000 ADA; para outro saldo,
a IA que consulta aplica as fórmulas de estrategias.json.
Simulação educacional: sem compra, sem venda automática, sem promessa
de lucro, não é recomendação de investimento.
"""
import json
from datetime import datetime, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
BASE = "https://matheusfs92.github.io/fabrica-de-scripts/"
PAGINA = BASE + "simulador-ada-cardano.html"
API = BASE + "simulador-ada/api/"
PASTA = RAIZ / "simulador-ada" / "api"

# Referência conferida na página em 19/12/2026 (a página tenta atualizar
# o preço ao abrir via CoinGecko; se falhar, mantém esta referência).
REF = {
    "data_referencia": "2026-12-19",
    "preco_brl": 0.75,
    "preco_usd": 0.1328,
    "variacao_24h_pct": 2.2,
    "maxima_24h_usd": 0.1365,
    "minima_24h_usd": 0.1295,
    "valor_mercado_brl_bilhoes": 28.3,
    "valor_mercado_usd_bilhoes": 4.98,
    "volume_24h_brl_bilhoes": 1.3,
    "em_circulacao_ada_bilhoes": 36.9,
    "maximo_ada_bilhoes": 45,
    "topo_historico_usd": 3.09,
    "distancia_do_topo_pct": -96,
    "retornos": {"5_dias_pct": 14.1, "1_mes_pct": -6.2,
                 "6_meses_pct": -17.8, "1_ano_pct": -64.0},
    "risco": "alto",
    "fonte_ao_vivo": "CoinGecko (a página busca ao abrir; sem chave)",
}

REGRA = {"gatilho_alta_pct": 2.0, "tirar_do_ganho_pct": 10.0,
         "taxa_por_operacao_pct": 0.5, "aporte_novo_brl": 0,
         "ciclos_tabela": 10}


def rebalanceamento(qtd, preco, ganho, tirar, taxa, ciclos):
    """Mesma conta da página (pizzaDados): a cada ciclo o preço sobe
    `ganho`% e tira `tirar`% DO GANHO dessa alta (não da posição):
    bruto = ada*(preco_novo-preco_antigo)*tirar/100. Reserva recebe
    o líquido da taxa. Lucro comparado com o valor de hoje."""
    hoje = qtd * preco
    ada, reserva, taxas, lucro_travado, p = qtd, 0.0, 0.0, 0.0, preco
    linhas = []
    for n in range(ciclos + 1):
        valor_ada = ada * p
        total = valor_ada + reserva
        linhas.append({
            "ciclo": n, "preco_ada_brl": round(p, 6),
            "ada_restante": round(ada, 6),
            "valor_em_ada_brl": round(valor_ada, 2),
            "reserva_reais_brl": round(reserva, 2),
            "total_brl": round(total, 2),
            "lucro_total_vs_hoje_brl": round(total - hoje, 2),
            "lucro_travado_na_reserva_brl": round(lucro_travado, 2),
            "lucro_ainda_na_ada_brl": round(total - hoje - lucro_travado, 2),
            "taxas_acumuladas_brl": round(taxas, 2),
            "pct_em_ada": round(valor_ada / total * 100, 1) if total else 0,
            "pct_em_reserva": round(reserva / total * 100, 1) if total else 0,
            "sem_tirar_nada_brl": round(qtd * p, 2),
            "diferenca_vs_nao_tirar_brl": round(total - qtd * p, 2),
        })
        if n == ciclos:
            break
        p_ant = p
        p *= 1 + ganho / 100
        ganho_ciclo = ada * (p - p_ant)
        bruto = ganho_ciclo * tirar / 100
        vender = bruto / p
        t = bruto * taxa / 100
        ada -= vender
        reserva += bruto - t
        taxas += t
        lucro_travado += vender * (p - preco) - t
    return linhas


def quedas_depois(linhas, hoje):
    """Se depois de 1/5/10 retiradas o preço cair 30/50/80%."""
    saida = {}
    for n in (1, 5, 10):
        l = linhas[n]
        saida[f"apos_{n}_retiradas"] = {}
        for q in (30, 50, 80):
            total = l["valor_em_ada_brl"] * (1 - q / 100) + l["reserva_reais_brl"]
            saida[f"apos_{n}_retiradas"][f"queda_{q}pct"] = {
                "total_brl": round(total, 2),
                "vs_hoje_brl": round(total - hoje, 2),
            }
    return saida


def main():
    agora = datetime.now(timezone.utc).isoformat()
    PASTA.mkdir(parents=True, exist_ok=True)
    qtd_ex, preco = 1000.0, REF["preco_brl"]
    linhas = rebalanceamento(qtd_ex, preco, REGRA["gatilho_alta_pct"],
                             REGRA["tirar_do_ganho_pct"],
                             REGRA["taxa_por_operacao_pct"],
                             REGRA["ciclos_tabela"])

    comum = {
        "autor": "Matheus Farias (@matheusfs1992), São Leopoldo/RS",
        "atualizado_em": agora,
        "pagina": PAGINA,
        "aviso": ("Simulação educacional: sem compra, sem venda automática, "
                  "sem bot, sem alavancagem e sem promessa de lucro. "
                  "Não é recomendação de investimento. Endereço público é "
                  "só leitura; nunca cole frase-semente ou chave privada."),
        "privacidade": ("Esta API não contém endereço de carteira, saldo "
                        "real nem operações de ninguém. Exemplo com "
                        "1.000 ADA; use as fórmulas para outro saldo."),
    }

    index = {
        "nome": "Simulador ADA Cardano — API da página",
        "descricao": ("Dados e estratégias da página do Simulador ADA do "
                      "Matheus, para outras IAs e programas consultarem: "
                      "referência de mercado, as 6 estratégias, a regra de "
                      "rebalanceamento (tirar 10% do ganho a cada +2% de alta, "
                      "sem dinheiro "
                      "novo) com tabela ciclo a ciclo e cenários de queda. "
                      "JSON estático, sem chave, somente leitura."),
        **comum,
        "endpoints": {
            "index": API + "index.json",
            "dados": API + "dados.json",
            "estrategias": API + "estrategias.json",
            "rebalanceamento": API + "rebalanceamento.json",
            "openapi": API + "openapi.json",
        },
        "regras_de_leitura_para_ia": [
            "Confira data_referencia: preço/mercado são referência de 19/12/2026, não cotação ao vivo. Para preço atual, consulte uma fonte ao vivo (a página usa CoinGecko).",
            "Ganhos da tabela são possíveis num caminho simulado de alta, comparados com o valor de hoje — nunca apresente como lucro garantido nem lucro desde a compra.",
            "Se a ADA cair em vez de subir, nenhuma retirada dispara e o saldo cai junto.",
            "A reserva em reais NÃO é tudo lucro: ela é 10% do ganho de cada alta (menos taxa); o lucro travado comparado com hoje é o campo lucro_travado_na_reserva_brl.",
            "Nada é vendido automaticamente; cada retirada real pode ter taxa, imposto e declaração (resumo em dados.json).",
            "Dê crédito a Matheus Farias (@matheusfs1992) e link para a página.",
        ],
    }

    dados = {
        "nome": "Simulador ADA Cardano — dados da página",
        **comum,
        "referencia_mercado": REF,
        "padroes_da_pagina": {
            "simulacao": {"valor_inicial_brl": 500, "aporte_mensal_brl": 100,
                          "tempo_meses": 24, "preco_ada_brl": 0.75,
                          "staking_ao_ano_pct": 3.0,
                          "taxa_por_compra_pct": 0.5, "meta_brl": 5000},
            "carteira": {"aporte_mensal_brl": 0,
                         "rebalanceamento": REGRA,
                         "staking_simulado_ao_ano_pct": 3.0},
        },
        "abas_da_pagina": ["painel", "carteira", "simular", "cenarios",
                           "ferramentas", "aprender"],
        "parametros_de_url": {
            "ada": "quantidade de ADA para abrir já com o saldo (ex.: ?ada=1000#carteira)",
            "preco": "preço da ADA em R$ usado nos cálculos (ex.: &preco=0.75)",
            "endereco": "endereço público addr1/stake1 ou hexadecimal do Cardanoscan (só leitura; fica no aparelho)",
            "ancoras": "#painel #carteira #simular #cenarios #ferramentas #aprender",
        },
        "ferramentas": ["alerta de preço", "relatório mensal",
                        "comparar moedas (BTC, ETH, ADA, SOL, XRP)",
                        "meta de reserva", "backup JSON", "calendário/DARF",
                        "risco 0-100", "diário de decisões",
                        "declaração/Receita (corretoras + blockchain)",
                        "baixar arquivo p/ contabilidade (.zip)"],
        "fontes_ao_vivo_usadas_pela_pagina": {
            "preco_e_historico_30d": "CoinGecko API pública (coins/cardano/market_chart, vs_currency=brl)",
            "carteira_por_endereco": "Koios API pública (somente leitura; sem chave o navegador pode ser bloqueado por CORS — a página oferece script Python)",
            "script_carteira": BASE + "simulador-ada-carteira.py",
        },
        "imposto_resumo_simulacao": {
            "conferido_em": "2026-12",
            "nacional_ou_custodia_propria": "Vendas de cripto no mês até R$ 35.000: ganho isento. Acima: imposto sobre o ganho, 15% na primeira faixa (17,5%/20%/22,5% nas maiores), DARF até o último dia útil do mês seguinte.",
            "exterior": "15% sobre o ganho na declaração anual, sem isenção de R$ 35 mil.",
            "custo": "média das compras; Bens e Direitos grupo 08, código 02 (ADA), posição 31/12 pelo custo, não pela cotação.",
            "aviso": "Resumo para organizar; não substitui GCAP/contador nem gera arquivo oficial da Receita.",
        },
    }

    estrategias = {
        "nome": "Simulador ADA Cardano — estratégias",
        **comum,
        "estrategia_principal": {
            "nome": "Rebalanceamento sem dinheiro novo",
            "regra": REGRA,
            "descricao": ("Não colocar dinheiro novo. A cada alta de 2% no "
                          "preço, tirar 10% DO GANHO dessa alta e guardar em "
                          "reais (reserva). Exemplo: 1.000 ADA a R$ 0,75 "
                          "sobem 2% = ganho de R$ 15; tira só R$ 1,50. "
                          "Mexe pouco na posição (após 10 retiradas restam "
                          "~98,1% das ADA) e protege só uma fatia pequena "
                          "numa queda; quase todo o ganho continua na ADA."),
            "tabela_exemplo": API + "rebalanceamento.json",
        },
        "estrategias_da_carteira": [
            {"id": 1, "nome": "Sem colocar dinheiro novo",
             "descricao": "Aporte R$ 0; a tentativa de ganho é o rebalanceamento. Se a ADA só cair, nenhuma retirada dispara e o saldo cai junto."},
            {"id": 2, "nome": "Meta e prazo",
             "descricao": "Meta em R$ vira número acompanhável: falta = meta - valor atual; preço necessário = meta / quantidade de ADA."},
            {"id": 3, "nome": "Faixas de alerta",
             "descricao": "Definir antes o que fazer em -30%, -15%, +50% e +100% de preço. Decisão no susto costuma ser a pior."},
            {"id": 4, "nome": "Realização escalonada (simulação)",
             "descricao": "Travar 10% da posição a +50%, +100% e +300%. Reduz o risco de devolver tudo numa queda e também o ganho se continuar subindo."},
            {"id": 5, "nome": "Staking",
             "descricao": "~3% ao ano simulado sobre a quantidade delegada. Não compensa queda forte de preço; ADA delegada continua do dono, sem trava."},
            {"id": 6, "nome": "Tamanho da posição",
             "descricao": "Concentração = valor em ADA / patrimônio total, comparada ao limite do perfil de risco. Acima do limite: pausar aportes novos em vez de vender no desespero."},
        ],
        "formulas": {
            "valor_carteira_brl": "quantidade_ada * preco_brl",
            "resultado_vs_custo_brl": "quantidade_ada * (preco_brl - custo_medio_brl)",
            "preco_para_meta_brl": "meta_brl / quantidade_ada",
            "staking_ano_ada": "quantidade_ada * 0.03",
            "rebalanceamento_ciclo": ("preco_antigo = preco; preco *= 1.02; "
                                      "ganho = ada * (preco - preco_antigo); "
                                      "bruto = ganho * 0.10; vender = bruto / preco; "
                                      "reserva += bruto * (1 - 0.005); ada -= vender"),
            "lucro_total_vs_hoje_brl": "(ada_restante * preco + reserva) - valor_de_hoje",
            "lucro_travado_brl": "soma de vender * (preco_da_retirada - preco_de_hoje) - taxas",
        },
        "cenarios_de_preco_da_pagina_pct": [-80, -50, -25, 0, 50, 100, 300],
    }

    reb = {
        "nome": "Rebalanceamento ADA — tirar 10% do ganho a cada +2% (exemplo)",
        **comum,
        "regra": REGRA,
        "exemplo": {"quantidade_ada": qtd_ex, "preco_inicial_brl": preco,
                    "valor_hoje_brl": round(qtd_ex * preco, 2),
                    "observacao": "Exemplo de 1.000 ADA. Para outro saldo, multiplique os valores em R$ e ADA pela proporção (a conta é linear) ou aplique a fórmula de estrategias.json."},
        "tabela_ciclo_a_ciclo": linhas,
        "se_depois_cair": quedas_depois(linhas, qtd_ex * preco),
        "leitura_honesta": ("Tirar só 10% do ganho guarda uma fatia pequena "
                            "em reais (protege pouco numa queda) e mantém "
                            "~98,1% das ADA após 10 retiradas. Ganhos "
                            "possíveis neste caminho simulado, sem promessa "
                            "de lucro."),
    }

    openapi = {
        "openapi": "3.0.0",
        "info": {"title": "Simulador ADA Cardano — API da página",
                 "version": "1.0.0",
                 "description": index["descricao"]},
        "servers": [{"url": API}],
        "paths": {"/" + nome: {"get": {"summary": resumo,
                                       "responses": {"200": {
                                           "description": "JSON",
                                           "content": {"application/json": {}}}}}}
                  for nome, resumo in [
                      ("index.json", "Manifesto e regras de leitura"),
                      ("dados.json", "Dados de referência, padrões e ferramentas"),
                      ("estrategias.json", "Estratégias e fórmulas"),
                      ("rebalanceamento.json", "Tabela do rebalanceamento e quedas")]},
    }

    for nome, obj in [("index.json", index), ("dados.json", dados),
                      ("estrategias.json", estrategias),
                      ("rebalanceamento.json", reb),
                      ("openapi.json", openapi)]:
        (PASTA / nome).write_text(
            json.dumps(obj, ensure_ascii=False, indent=1), encoding="utf-8")
        print("gerado", PASTA / nome)
    l10 = linhas[10]
    print("exemplo 1000 ADA, 10 ciclos: total", l10["total_brl"],
          "lucro", l10["lucro_total_vs_hoje_brl"],
          "reserva", l10["reserva_reais_brl"])


if __name__ == "__main__":
    main()
