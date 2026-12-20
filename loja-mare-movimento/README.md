# Maré & Movimento — loja de biquínis, maiôs e academia

Página: `loja-mare-movimento.html` (na raiz da Fábrica de Scripts).
Fotos: pasta `loja-mare-movimento/img/`.

## Como trocar os dados da loja (para valer para todo mundo)

Abra `loja-mare-movimento.html` e, no começo do script, troque o bloco
`CONFIG_PADRAO`:

- `nome` — nome da loja
- `whatsapp` — só números, com 55 + DDD. Exemplo: `"5551999999999"`.
  Vazio = botão copia o pedido em vez de abrir a conversa.
- `pix` — texto da chave Pix mostrado para a cliente
- `cidade` e `entrega` — textos de atendimento/entrega

Na própria página, em **Comprar → Sou a loja: editar dados e fotos**, dá para
testar nome, WhatsApp, Pix, cidade e trocar foto de produto. Isso fica salvo
**só naquele aparelho** — para todas as clientes, precisa trocar no arquivo.

## Como trocar produtos e preços

No mesmo script, a lista `PRODUTOS` tem 12 produtos demonstrativos
(4 biquínis, 4 maiôs, 4 academia). Cada um tem: `nome`, `categoria`,
`preco`, `foto`, `tamanhos`, `cores`, `selo` e `desc`. Troque pelos produtos
reais, preços e estoque verdadeiros antes de divulgar a loja.

## Fotos — origem e licença

As fotos atuais foram **geradas para esta loja** (produto em fundo limpo, sem
pessoa) e estão guardadas na pasta `img/`. Não são fotos de Instagram nem de
nenhuma marca/pessoa.

Ao trocar, use só foto que você tem direito de usar: foto sua, do fornecedor
com permissão por escrito, ou banco de imagens com licença comercial
(guardando o crédito quando a licença exigir). Foto de pessoa ou marca do
Instagram sem autorização pode gerar problema de direito de imagem/autoral,
ainda mais vendendo.

## O que falta para a loja ficar real

Nome definitivo, WhatsApp da loja, chave Pix, fotos dos produtos reais,
preços, tamanhos/cores em estoque, cidade, forma de entrega/frete, prazo e
regra de troca.
