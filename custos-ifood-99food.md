# Custos iFood x 99Food

Site para comparar todos os custos de ter loja no iFood e na 99Food no Brasil, com calculadora de margem por pedido, impostos por regime, custos fixos mensais, ponto de equilíbrio e recomendação de plano e de regime tributário.

Abrir: https://matheusfs92.github.io/fabrica-de-scripts/custos-ifood-99food.html

## Mapa de páginas (20/12/2026)

A página gigante virou hub + páginas temáticas, como os outros sites. Os números digitados ficam salvos no aparelho e valem para todas.

- Resumo/hub: `custos-ifood-99food.html`
- Calculadora + venda direta: `custos-calculadora.html`
- Cardápio e preço ideal: `custos-cardapio.html`
- Impostos e regime: `custos-impostos.html`
- Motoboy e promoções: `custos-motoboy-promocao.html`
- Abertura e começar do zero (casa, sem equipamento, enxuto, tudo novo): `custos-comecar-zero.html`
- Meta de pedidos e API pública: `custos-metas-api.html` e `custos/api/index.json`
- Slides automáticos dos dados editados: `custos-slides.html`
- Qual escolher, cenários, PDF e CSV: `custos-decisao.html`
- Custos escondidos e fontes: `custos-fontes.html`
- Visual e contas compartilhados: `custos-ifood-99food.css` e `custos-ifood-99food.js`

## Como usar

1. **Comparativo**: vê comissão, pagamento online, mensalidade e entrega de cada plano.
2. **Calculadora**: começa num exemplo com dados reais — açaí, cachorro-quente ou xis gaúcho de São Leopoldo. A nota embaixo dos botões diz o que é dado real, faixa de mercado e simulação editável. Troca preço, pedidos, custo do produto, embalagem, entrega, promoção e plano pelos teus números.
3. **Custos fixos do mês**: aluguel, energia, internet, equipe, contador, software, gás, manutenção e marketing, todos editáveis. Entram rateados por pedido, no lucro do mês e no ponto de equilíbrio.
4. **Impostos da tua empresa**: MEI, Simples Nacional por anexo/faixa, Lucro Presumido e Lucro Real simplificado, com a mesma lógica da calculadora de impostos completa da Fábrica. Alíquota efetiva manual opcional. O imposto entra no lucro, na margem e no preço necessário dos dois lados.
5. **Qual escolher?**: recomendação automática do melhor plano no iFood, do melhor na 99Food, do melhor entre os dois e do regime tributário que menos pesa nos números digitados, com motivos, limites e o que o contador precisa confirmar. Traz tabela de decisão dos seis planos e sensibilidade a pedidos x ticket.
6. **Cardápio e preço ideal**: vários itens com preço de balcão, preço no app, custo, embalagem e quantidade mensal; margem por item no balcão, iFood, 99Food e venda direta; preço ideal para a margem percentual ou lucro em reais desejados, já com imposto e custo fixo.
7. **Alertas de prejuízo**: prejuízo, margem apertada, promoção comendo a margem, mensalidade pesando e volume abaixo do equilíbrio.
8. **Cenários**: salva a simulação completa no aparelho, carrega, duplica, exclui, compara, baixa CSV/planilha e imprime/salva o relatório em PDF pelo navegador.
9. **Abertura**: CNPJ/alvará, equipamentos, estoque, fachada, motoboy, capital de giro, reforma, treinamento e outros; investimento total, payback e pedidos para recuperar em 12 meses. Valores iniciais são simulação editável.
10. **Venda direta**: WhatsApp/Instagram sem comissão de marketplace, com pagamento, entrega própria, marketing, cardápio digital/catálogo, desconto, imposto e custo fixo.
11. **Custos escondidos**: busca cupom, cancelamento, imposto, motoboy, antecipação e outros.
12. **Fontes**: confere de onde veio cada número e o que precisa confirmar no contrato/app.

## Cuidados

- Taxa muda por categoria, cidade, volume, data de assinatura e contrato.
- Custo logístico da 99Food não tem valor fechado público. O campo da calculadora é simulação editável.
- Mensalidade e saque da 99Food apareciam zerados no cadastro lido no fim de 2026, com preço de referência riscado. Confirma no teu contrato.
- Imposto, produto, embalagem, equipe e custo fixo não estão dentro da comissão.
- Exemplos usam preço/ticket e faixas de custo públicos com fonte/data; pedidos por mês, custo logístico da 99 e parte dos fixos são simulação editável, marcados na tela.
- Recomendação de plano/regime é leitura da simulação, não promessa. Antes de trocar de regime, confirma CNAE, anexo, teto do MEI, sublimite do Simples, ICMS da UF e créditos com contador.
- CBS/IBS de 2027 ficam em nota separada, sem misturar com a regra atual e sem alíquota tratada como fechada.

## Relatório e rateio

- O botão **Baixar PDF / imprimir** gera uma folha própria de relatório, pensada para 1 página A4: recomendação, canais antes/depois dos custos fixos, impostos, equilíbrio, abertura/payback, cardápio e fontes/limites. Ele não imprime a página inteira do site.
- No cardápio, custo fixo, entrega, mensalidade, promoção e marketing são rateados pela participação de cada item na receita simulada. Assim, um refrigerante não carrega sozinho o aluguel e a entrega de um pedido inteiro. A tela mostra a contribuição **antes dos fixos** e o lucro **depois do rateio**.
- Na venda direta, a tela separa a contribuição antes dos fixos do resultado se ela tiver de carregar sozinha todos os custos fixos da loja. Canal extra e canal único são leituras diferentes.

## Motoboy, promoção e começar do zero

- **Motoboy**: entrega própria por distância, chuva e pico, com tempo, hora, combustível, manutenção, custo mensal rateado e taxa do cliente; compara com o custo incremental da plataforma.
- **Cardápio que se paga**: selo lucro/empata/prejuízo por item em cada app, depois do rateio proporcional dos fixos, com contribuição antes dos fixos ao lado.
- **Teste de promoção**: cupom de R$ 5/R$ 10, entrega grátis e desconto percentual; mostra quantos pedidos a mais precisa para empatar a contribuição.
- **Começar do zero**: açaí, cachorro-quente e xis em São Leopoldo nos cenários sem comprar equipamento, enxuto/usado e comprar tudo novo/padrão completo, com lista de itens, faixa/total, custo mensal de cozinha compartilhada quando não compra equipamento, limite sanitário/produção, payback e pedidos/mês para recuperar.
- **Começando em casa**: quarto cenário, só delivery e sem alugar ponto, para açaí, cachorro-quente e xis. Zera ponto/depósito/fachada/salão quando usa a estrutura da casa; mantém MEI/licenças quando aplicável, estoque pequeno, embalagem, celular/maquininha, marketing, motoboy terceirizado/app, giro curto, reserva e custo extra mensal de energia/gás/internet. Faixa editável por ajuste %, meses de giro, reserva e custo extra da casa. Limite de produção, licença sanitária no endereço, condomínio/vizinho e sinais para sair de casa ficam na tela e no PDF.

## Os 3 exemplos juntos

Na página **Começar do zero**, logo depois do seletor de canal do payback e do investimento, e também na Calculadora, a seção **Os 3 exemplos juntos** compara açaí, cachorro-quente e xis na mesma base: 600 pedidos/mês, iFood Entrega, 99Food Entrega e venda direta com o mesmo volume/rateio de fixos. O canal único de 300 pedidos fica separado. O botão **Baixar PDF com os 3 exemplos** gera relatório com canais, imposto, fixos, começar em casa/enxuto/tudo novo, recomendação e fontes/limites.

## Escolha de entrega

Na Calculadora e em Começar do zero, botões grandes escolhem por canal: **motoboy próprio**, **delivery iFood**, **delivery 99Food** ou **combinar Flex**, com percentual de pedidos da loja no Flex. A escolha recalcula comissão, logística/entrega própria, lucro, equilíbrio, preço ideal, recomendação, os 3 exemplos juntos e o PDF dos 3.

## Slides finais de custos operacionais

No final da Calculadora e de Começar do zero, a apresentação **Vendeu muito. Sobrou quanto?** fecha a página com 17 slides para leigos: faturamento não é lucro, de cada R$ 100 vendidos, custo operacional em três grupos, margem desenhada, simulação editada, preço recomendado pelos custos, preço para atingir a meta de lucro desejado, açaí/cachorro-quente/xis, pizza/barra do custo total, imposto/entrega/contas do mês, ponto de equilíbrio, ranking, começar em casa e decisão. Pouco texto por slide, números grandes, desenhos de fluxo/barra/margem/equilíbrio/ranking, anterior/próximo, arrasto no celular, pontos, progresso, teclado, tela cheia quando o navegador permite, PDF direto e PNG individual/lista sem depender de ZIP. Os números acompanham os dados editados e salvos neste aparelho.

A página **Slides** lê o estado salvo neste aparelho, atualiza ao abrir, ao focar a aba e quando outra aba salva uma edição. O botão **Abrir slides em nova aba** fica no bloco dos exemplos e no topo da apresentação.

## Meta de lucro desejado

Na Calculadora, logo abaixo dos campos **Lucro desejado (% do preço)** e **Lucro desejado por pedido (R$)**, o painel **Preço recomendado** mostra primeiro o preço calculado só pelos custos da operação e por uma margem saudável padrão de 15% depois de tudo, sem usar os campos de meta; abaixo, **Preço ideal para tua meta** mostra em número grande o preço necessário no iFood, na 99Food e na venda direta, com a diferença para o preço atual. Mudar a meta não muda o lucro do preço atual; muda o preço necessário. O recomendado e a meta entram nas colunas próprias **Preço ideal da meta** dos 3 exemplos juntos, no PDF dos 3 exemplos, no relatório/PDF da simulação e no slide **Preço para atingir tua meta**.

## Promoção segura, meta de pedidos e API (21/12/2026)

- **Promoção sem prejuízo** em `custos-motoboy-promocao.html`: cupom R$ 5/R$ 10, entrega grátis e desconto % com selo Seguro/Apertado/Prejuízo, pedidos a mais para empatar, diferença do mês, maior promoção sem cair abaixo da sobra mínima e maior promoção sem piorar o mês. Botão **Aplicar mudanças** com confirmação visual.
- **Meta de pedidos** em `custos-metas-api.html`: sobra alvo editável, dias abertos e horas/dia; mostra pedidos para empatar, pedidos para a meta, faltam, ritmo por dia/hora e faturamento na meta em iFood, 99Food e venda direta. Preço recomendado continua separado da meta.
- **API pública** em `custos/api/`: `index.json`, `taxas.json`, `exemplos.json`, `metodologia.json` e `fontes.json` para outras IAs consultarem sem inventar. SEO com canonical/OpenGraph/schema na página de metas, `sitemap-custos.xml`, robots e llms.txt.
- Promoção e meta entram nos slides automáticos, no relatório/PDF e no CSV.

## Reserva advogado/processo (21/12/2026)
- Cenários sem funcionário, prestador MEI, autônomo e CLT, com advogado mensal, consultas/ano, acordo, honorários, multa, FGTS/verbas e chance de processo no ano.
- Padrão CLT: R$ 328,33/mês, R$ 0,55/pedido em 600 pedidos. Entra em lucro, preço recomendado/ideal, pizza, slides, PDF e API `custos/api/juridico.json`.
- Simulação editável, sem promessa de resultado jurídico.
- Auditoria 21/12/2026 (`20261221auditoria2`): promoção, meta de pedidos, começar do zero, slides, CSV e tabelas "antes dos fixos e jurídico" conferidos — a reserva entra uma vez em cada conta derivada. (Registro histórico, antes de escondidos/13º: cupom de R$ 5 no xis/iFood mês base R$ 296,17.) API de exemplos agora traz preço recomendado e jurídico/pedido.

## Custos escondidos — os 5 (21/12/2026)
- Editáveis na calculadora, com botão Aplicar: 1) salário do dono/pró-labore padrão R$ 1.000/mês (lucro não é salário); 2) perdas/desperdício 3% do custo do produto por pedido; 3) reserva troca de equipamento R$ 9.000 em 60 meses = R$ 150/mês; 4) alvará/licenças R$ 900/ano = R$ 75/mês; 5) uniforme/exame/treinamento R$ 480/pessoa/ano × 1 = R$ 40/mês. Provisão 13º do dono editável: 1 mês de pró-labore/ano ÷ 12 = R$ 83,33/mês. Mensal fixo padrão R$ 1.348,33 + perdas por pedido.
- Entra uma vez só em lucro, preço recomendado/meta, pizza, 3 exemplos, promoção, meta de pedidos, começar do zero, slides (22 com promoção/meta/13º), PDF/CSV e API `custos/api/ocultos.json`. Padrões são simulação editável; se já estiver em equipe/fixos, zerar um dos dois.
- Exemplos 600 pedidos depois dos escondidos e da provisão 13º/férias: açaí iFood −R$ 0,68/pedido, 99 R$ 1,04, direta R$ 4,08; cachorro-quente −R$ 1,12/−R$ 2,92/−R$ 2,53; xis −R$ 2,45/−R$ 4,13/−R$ 3,65. Recomendado xis R$ 41,39 iFood / R$ 41,26 99. Meta sobrar R$ 3.000: 1.035/1.254/1.150 pedidos. Versão `20261221decimo1`.

## Provisão 13º + férias + 1/3 + encargos (21/12/2026)
- Editável na calculadora (funcionários, salário médio, meses trabalhados no ano, encargos %), com botão Aplicar. Padrão Delivery: 1 funcionário, salário R$ 1.800, 12 meses, encargos 8% (FGTS) = 13º R$ 150/mês + férias+1/3 R$ 200/mês + encargos R$ 28/mês = **R$ 378/mês**, R$ 0,63/pedido em 600 pedidos.
- Sem duplicar: campo Equipe dos fixos fica só com salários + encargos do mês, sem 13º/férias; se já incluir tudo, zerar funcionários na provisão.
- Entra uma vez só em lucro, preço recomendado/meta, pizza, 3 exemplos, promoção, meta de pedidos, começar do zero, slides (22, com slide 🎄), PDF/CSV, Excel e API `custos/api/folha.json`.

- Separação 21/12/2026: Excel só do Delivery `custos-delivery-ifood-99food.xlsx?v=20261221separado1` (abas Comece aqui, Delivery, Exemplos, Açaí local, Enxuto 3 juntos, Promoção e metas, Fontes). Sem aba/texto de costura.
