# Modelos de script

Cada arquivo é um modelo pronto, comentado em português, só com a
biblioteca padrão do Python (não precisa instalar nada além do Python).

| Modelo | O que faz | Como testar |
|---|---|---|
| `vigia_noticias.py` | Busca notícia por palavra-chave e mostra só o novo | `python vigia_noticias.py --teste` |
| `vigia_preco.py` | Avisa se um preço mudar além do limite | `python vigia_preco.py --teste` |
| `resumo_diario.py` | Monta resumo do dia e salva em arquivo | `python resumo_diario.py` |
| `coletor_links.py` | Lista os links de uma página pública | `python coletor_links.py --teste` |
| `organizador_arquivos.py` | Organiza pasta por tipo (só mostra, não move) | `python organizador_arquivos.py` |
| `gerador_imagem_texto.py` | Cria imagem com título e texto (SVG) | `python gerador_imagem_texto.py` |
| `legenda_automatica.py` | Legenda Facebook + X até 280 letras | `python legenda_automatica.py` |

Regra de ouro: todo modelo tem um bloco **AJUSTE AQUI** no topo.
É ali que você muda palavra, limite, título. O resto não precisa mexer.
