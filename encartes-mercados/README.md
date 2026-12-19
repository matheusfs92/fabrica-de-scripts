# Encartes e preços — mercados de São Leopoldo

Página: `encartes-mercados.html` (na Fábrica, ligada em Meus sites).

## Como atualizar (sem depender da Muse)

```bash
python3 coletor.py
```

O script busca os encartes na API pública do Macromix
(`macromix-cms.azurewebsites.net/encartes`), tenta os produtos com preço
da mesma API (`/ofertas`, só entra oferta dentro da validade) e os preços
publicados em JSON-LD nas páginas do Rissul Online. Grava `dados.json`,
que a página lê.

## Preços conferidos à mão

`precos-conferidos.json` guarda preço conferido em fonte com link e data.
Encarte vencido entra marcado como referência, nunca como oferta atual.
Para adicionar: copia um item, troca produto, preço, mercado, validade e fonte.

## Limites honestos

- Encarte do Macromix é imagem (Issuu): capa, validade e link entram
  automáticos; o preço de dentro da imagem não vira número sozinho.
- Preço de loja online pode diferir do preço da loja física.
- Nunca inventar preço: sem fonte, não entra na tabela.

## Lojas e comércios (busca IA + script)

`lojas-comercios.json`: encartes de móveis/eletro, construção, farmácia
e moda em São Leopoldo (Lebes, Quero-Quero, Colombo, Magalu, Renner,
Tumelero, Panvel, São João, Agafarma). A busca da IA confere loja,
endereço, encarte e validade em fonte real; o `coletor.py` confere a
cada coleta se os links continuam vivos e avisa o que quebrou.
Encarte de rede pode variar por loja — confirmar antes de ir.

## Lojas e comércios: página própria + arquivo automático

- Página: `encartes-lojas.html` (capas dos encartes, promoções em
  destaque, produtos com preço e fonte, filtro por categoria e o
  histórico arquivado). A página de mercados só tem a chamada e o
  link no menu inferior.
- Dados: `lojas-comercios.json` — a busca da IA confere loja,
  endereço, encarte, validade, produtos e preços em fonte real.
  Sem fonte, não entra; preço nunca é inventado.
- Arquivo: `historico-lojas.json` — o `coletor.py` baixa a página de
  cada encarte e guarda encartes, promoções, produtos e preços com
  data e fonte (página registrada por tamanho e sha256, sem
  republicar a página). Registro antigo nunca é apagado e o mesmo
  preço no mesmo dia não duplica.
- Automático: `.github/workflows/encartes.yml` roda o coletor todo
  dia às 09:00 (São Leopoldo) no GitHub e commita o histórico novo
  só se algo mudou — funciona sem a Muse e sem gastar crédito.
  Para rodar na mão: `python3 encartes-mercados/coletor.py`.

## Evolução dos valores das lojas + consultar tudo

- Na página `encartes-lojas.html`, a seção **📈 Evolução dos valores
  das lojas** mostra gráfico por produto da loja (seletor, selo
  subiu/desceu, maior alta/queda e lista de variações), igual ao
  histórico dos mercados. O `coletor.py` calcula o resumo em
  `historico-lojas.json` → `evolucao` (coletas, menor/maior preço,
  variação total e da última conferência).
- Preço de loja entra com a data da conferência registrada em
  `lojas-comercios.json` (`atualizado_em`): rodar o script sem
  conferir fonte nova não inventa coleta nem ponto no gráfico.
  O preço "de" anunciado no encarte aparece como desconto da
  oferta, nunca como coleta antiga, porque não tem data.
- A seção **🔎 Consultar tudo à venda** busca de uma vez em
  mercados (`dados.json`), lojas (`lojas-comercios.json`), encartes
  e históricos guardados (`historico.json` + `historico-lojas.json`),
  com filtro Tudo/Mercados/Lojas/Encartes/Histórico, sem acento e
  do menor preço para o maior. A página de mercados liga para ela.
