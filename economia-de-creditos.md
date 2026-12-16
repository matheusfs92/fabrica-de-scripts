# Economia de créditos — os 6 combinados (16/12/2026)

Matheus escolheu 1, 2, 3, 4, 5, 6. Regra geral: **script faz o repetido;
IA só entra na exceção; Matheus autoriza publicar.**

## 1. Script primeiro, IA depois
Vigias (empresas, regionais, ações, leis, investimentos, risco, radar
trabalhista, indicadores) filtram notícia/dado público, comparam com o já
conhecido e **só acordam a Muse com sinal novo relevante**. Baseline e
duplicado não acordam. Sem novidade, silêncio — nada de mensagem "sem
novidade" sem ele perguntar.

## 2. Resumo curto automático
`contador-scripts/resumo_dia.py` monta o resumo do dia (rodadas, sinais,
contador). A Muse só cruza exceção, pendência e decisão do Matheus.
Entrega diária ~18:33, mesmo sem novidade, curta.

## 3. Imagem, capa e legenda sempre no site
Ferramenta do Emprego (`emprego-no-brasil-ferramenta.html`) lê o
`dados.json` oficial e gera no navegador: resumo, 3 partes no mesmo modelo
(lista 30px, nunca encolhe), capas nos 4 tamanhos e legendas
Facebook/X (≤280)/Instagram. Gerar imagem na mão/IA é exceção justificada.

## 4. Conferência automática antes de atualizar
`auditoria.py` + esteira (41 testes): total × lista, estados somando o
total, duplicado empresa+cidade, estabelecimento separado, vagas nunca
estimadas, fonte obrigatória, links e visual. **Divergiu do padrão, não
atualiza até corrigir no mesmo dia** (`esteira-automatica/correcoes.md`).

## 5. Respostas prontas
Modelos em `economia-de-creditos.html` (copiar e trocar nome/cidade/número
conferido): sinal novo, duplicado, fora do Brasil, monitoramento,
atualização pronta, sem novidade. Fechamento/demissão = notícia ruim,
nunca "novidade". Número sem fonte não entra no modelo.

## 6. Juntar pedidos
Vários pedidos numa mensagem só gastam menos que um por vez. Montador em
`economia-de-creditos.html`: marca os itens, escreve o detalhe uma vez,
copia a mensagem pronta. Exemplo: "Empresa X, cidade Y, link… Faz junto:
confere a fonte; gera imagem, capa e legenda no site; prepara o post e
espera minha autorização."

## Continua manual, de propósito
Confirmar fonte e julgar se o caso entra; autorização do Matheus antes de
aplicar/postar; publicar nas redes; leitura logada quando a fonte pública
bloqueia.
