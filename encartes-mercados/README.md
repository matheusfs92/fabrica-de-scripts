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
