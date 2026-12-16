# 7. Ler notícia (RSS)

RSS é uma lista de notícias que o site entrega pronta para robô ler. O Google News tem RSS de busca.

O modelo `modelos/vigia_noticias.py` já faz isso. Abra o arquivo e ache:

- `PALAVRAS` — o que procurar (você ajusta)
- `buscar()` — baixa a lista
- o arquivo de "vistos" — para não avisar a mesma notícia duas vezes

**Exercício:** troque uma palavra por algo da sua cidade e rode com `--teste`, depois sem.
