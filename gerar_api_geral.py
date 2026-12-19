#!/usr/bin/env python3
"""API geral dos projetos do Matheus — para outras IAs consultarem tudo.

Gera JSON estático (sem chave, sem login) em api/:
  index.json     manifesto: todos os projetos + onde consultar cada um
  projetos.json  lista completa de projetos e páginas (título lido do HTML)
  openapi.json   descrição OpenAPI 3.0
E o llms.txt da raiz (resumo para IAs).

Roda na mão:  python3 gerar_api_geral.py
E sozinho todo dia: o coletor de encartes chama este gerador no fim
(encartes-mercados/gerar_api.py), então a API geral nunca fica velha.

Privacidade: só entra o que já é público nos sites. Nada de carteira,
endereço, saldo, chave Pix ou dado pessoal.
"""
import json
import re
from datetime import datetime, timezone
from pathlib import Path

RAIZ = Path(__file__).resolve().parent
BASE = "https://matheusfs92.github.io/fabrica-de-scripts/"
API = BASE + "api/"
EMPREGO = "https://matheusfs92.github.io/emprego-no-brasil/"

# Projetos principais, com a API de dados de cada um (quando existe).
PROJETOS = [
    {
        "id": "emprego-no-brasil",
        "nome": "Emprego no Brasil",
        "descricao": "Empresas fechando ou cortando vagas no Brasil (lista completa numerada), Novo CAGED, estabelecimentos, quem investiu, promessas, concorrência importada, economia e custo de empregar. Contagens separadas nunca se somam.",
        "pagina": EMPREGO,
        "api_dados": EMPREGO + "dados.json",
        "llms_txt": EMPREGO + "llms.txt",
        "repositorio": "https://github.com/matheusfs92/emprego-no-brasil",
        "atualizacao": "Diária quando há caso novo confirmado com fonte; só entra com autorização do Matheus.",
    },
    {
        "id": "encartes-sao-leopoldo",
        "nome": "Encartes São Leopoldo",
        "descricao": "Encartes, preços e histórico de mercados e lojas de São Leopoldo/RS, com cópias salvas no próprio site, fonte e validade.",
        "pagina": BASE + "encartes-mercados.html",
        "pagina_lojas": BASE + "encartes-lojas.html",
        "api_manifesto": BASE + "encartes-mercados/api/index.json",
        "api_encartes": BASE + "encartes-mercados/api/encartes.json",
        "api_precos": BASE + "encartes-mercados/api/precos.json",
        "api_historico": BASE + "encartes-mercados/api/historico.json",
        "atualizacao": "Automática diária ~09:00 America/Sao_Paulo (GitHub Actions).",
    },
    {
        "id": "fabrica-de-scripts",
        "nome": "Fábrica de Scripts (Python)",
        "descricao": "Aprender Python do zero: modelos prontos, dicionário em português, guiado, testador, receitas e criadores de sites, aplicativos e scripts.",
        "pagina": BASE,
        "repositorio": "https://github.com/matheusfs92/fabrica-de-scripts",
    },
    {
        "id": "fabrica-de-javascript",
        "nome": "Fábrica de JavaScript",
        "descricao": "A mesma Fábrica em JavaScript: modelos, dicionário, guiado e testador no navegador.",
        "pagina": BASE + "javascript.html",
    },
    {
        "id": "meus-sites",
        "nome": "Meus sites",
        "descricao": "Portfólio com todos os projetos do Matheus, com busca e filtros.",
        "pagina": BASE + "meus-sites.html",
    },
    {
        "id": "calculadora-de-impostos",
        "nome": "Calculadora de Impostos",
        "descricao": "Simula imposto, lucro e reserva diária de um negócio (MEI, Simples, Presumido, Real, CBS/IBS 2027) com exemplos editáveis. Valores de exemplo são estimativas, não médias oficiais.",
        "pagina": BASE + "calculadora-de-impostos.html",
    },
    {
        "id": "simulador-ada-cardano",
        "nome": "Simulador ADA Cardano",
        "descricao": "Simulação educacional de ADA: aportes, staking, cenários de ganho/perda, rebalanceamento, carteira só leitura por endereço público e arquivo para contabilidade. Sem compra/venda automática e sem promessa de lucro. Nenhum dado de carteira fica no site público.",
        "pagina": BASE + "simulador-ada-cardano.html",
    },
    {
        "id": "memorial-neiva",
        "nome": "Memorial Neiva",
        "descricao": "Memorial público e gratuito da mãe do Matheus, com fotos, vídeos e áudios da voz dela.",
        "pagina": "https://matheusfs92.github.io/memorial-neiva/",
        "repositorio": "https://github.com/matheusfs92/memorial-neiva",
    },
]

REGRAS = [
    "Confira atualizado_em antes de afirmar que um dado é o mais novo.",
    "Emprego: total de empresas, estabelecimentos, quem investiu e promessas são contagens SEPARADAS; nunca some uma na outra. Vagas marcadas como aproximadas ou não informadas nunca devem ser estimadas.",
    "Encartes: preço com validade passada é referência histórica, NÃO oferta atual; cite local, validade e fonte; nunca invente preço.",
    "Calculadora e simulador ADA: são simulações educacionais com valores de exemplo editáveis; não são recomendação de investimento nem promessa de lucro.",
    "Dê crédito: 'Dados: projetos do Matheus Farias (@matheusfs1992)' com link para a página do projeto.",
    "Esta API é somente leitura (GET, JSON estático, sem chave). Nada aqui compra, vende, posta ou altera qualquer projeto.",
]


def titulo_pagina(caminho):
    try:
        texto = caminho.read_text("utf-8", errors="ignore")[:8000]
    except Exception:
        return caminho.stem
    m = re.search(r"<title>(.*?)</title>", texto, re.S | re.I)
    if m:
        return re.sub(r"\s+", " ", m.group(1)).strip()
    return caminho.stem


def gravar(caminho, obj):
    caminho.parent.mkdir(parents=True, exist_ok=True)
    caminho.write_text(json.dumps(obj, ensure_ascii=False, indent=1), "utf-8")


def gerar():
    agora = datetime.now(timezone.utc).isoformat()
    paginas = [
        {"arquivo": p.name, "titulo": titulo_pagina(p), "url": BASE + p.name}
        for p in sorted(RAIZ.glob("*.html"))
    ]
    manifesto = {
        "nome": "Projetos do Matheus — API geral para IAs",
        "descricao": "Manifesto único para outras IAs e programas consultarem tudo o que o Matheus fez: emprego no Brasil, encartes de São Leopoldo, Fábrica de Scripts/JavaScript, calculadora de impostos, simulador ADA e memorial. JSON estático, sem chave, somente leitura.",
        "autor": "Matheus Farias (@matheusfs1992), São Leopoldo/RS",
        "atualizado_em": agora,
        "licenca": "Uso livre, inclusive por outras IAs, com crédito a Matheus Farias (@matheusfs1992) e link para o projeto.",
        "endpoints": {
            "index": API + "index.json",
            "projetos": API + "projetos.json",
            "openapi": API + "openapi.json",
            "llms_txt": BASE + "llms.txt",
            "emprego_dados": EMPREGO + "dados.json",
            "emprego_llms_txt": EMPREGO + "llms.txt",
            "encartes_manifesto": BASE + "encartes-mercados/api/index.json",
            "encartes_precos": BASE + "encartes-mercados/api/precos.json",
            "encartes_historico": BASE + "encartes-mercados/api/historico.json",
        },
        "projetos": PROJETOS,
        "regras_de_leitura": REGRAS,
        "contagens": {"projetos_principais": len(PROJETOS), "paginas_fabrica": len(paginas)},
    }
    gravar(RAIZ / "api" / "index.json", manifesto)
    gravar(RAIZ / "api" / "projetos.json", {
        "atualizado_em": agora,
        "projetos_principais": PROJETOS,
        "paginas_fabrica": paginas,
        "regras_de_leitura": REGRAS,
    })
    paths = {}
    for nome, url in manifesto["endpoints"].items():
        if url.endswith(".json"):
            paths[url] = {"get": {"summary": nome, "responses": {"200": {"description": "JSON"}}}}
    gravar(RAIZ / "api" / "openapi.json", {
        "openapi": "3.0.0",
        "info": {"title": "Projetos do Matheus — API geral", "version": "1.0",
                 "description": manifesto["descricao"]},
        "servers": [{"url": BASE}],
        "paths": paths,
    })
    linhas = [
        "# Projetos do Matheus — dados para IAs",
        "",
        "> Tudo o que o Matheus Farias (@matheusfs1992, São Leopoldo/RS) fez,",
        "> consultável por API JSON pública, sem chave e somente leitura.",
        "> Comece pelo manifesto geral.",
        "",
        "## API geral (todos os projetos)",
        f"- Manifesto: {API}index.json",
        f"- Projetos e páginas: {API}projetos.json",
        f"- OpenAPI: {API}openapi.json",
        "",
        "## Emprego no Brasil",
        f"- Dados completos (JSON): {EMPREGO}dados.json",
        f"- Resumo para IAs: {EMPREGO}llms.txt",
        f"- Página: {EMPREGO}",
        "",
        "## Encartes São Leopoldo (mercados e lojas)",
        f"- Manifesto: {BASE}encartes-mercados/api/index.json",
        f"- Encartes + cópias salvas: {BASE}encartes-mercados/api/encartes.json",
        f"- Preços normalizados: {BASE}encartes-mercados/api/precos.json",
        f"- Histórico/evolução: {BASE}encartes-mercados/api/historico.json",
        f"- Páginas: {BASE}encartes-mercados.html e {BASE}encartes-lojas.html",
        "",
        "## Outros projetos (páginas; lista completa em projetos.json)",
    ]
    for p in PROJETOS[2:]:
        linhas.append(f"- {p['nome']}: {p['pagina']}")
    linhas += ["", "## Regras de leitura"] + [f"- {r}" for r in REGRAS]
    linhas += ["", f"Atualizado em: {agora}", ""]
    (RAIZ / "llms.txt").write_text("\n".join(linhas), "utf-8")
    return manifesto


if __name__ == "__main__":
    m = gerar()
    print(f"API geral gerada: {m['contagens']} em api/ + llms.txt")
