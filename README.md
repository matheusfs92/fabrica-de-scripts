# 🏭 Fábrica de Scripts

Site e repositório do **Matheus Farias** (@matheusfs1992) para criar scripts
que facilitam a vida — sem depender de ninguém. Tudo em português simples,
só com a biblioteca padrão do Python.

Página: https://matheusfs92.github.io/fabrica-de-scripts/

## O que tem aqui

- **[modelos/](modelos/)** — scripts prontos para copiar e ajustar:
  vigia de notícias, vigia de preço, resumo diário, coletor de links,
  organizador de arquivos, gerador de imagem com texto, legenda automática
  e clonador de sites (cópia local de site seu/com permissão, p/ offline).
- **[aprendizado/](aprendizado/)** — trilha do zero, 10 lições curtas,
  de "o que é um script" até agendar para rodar sozinho.
- **[emprego-no-brasil-ferramenta.html](emprego-no-brasil-ferramenta.html)** — ferramenta do Emprego no Brasil: lê o dados.json oficial e gera no navegador imagem resumo, 3 partes com lista em 30px, legendas Facebook/X/Instagram, vídeo de prévia e checklist ([guia](emprego-no-brasil-ferramenta.md)). Não posta nada.
- **[CATALOGO-EMPREGO.md](CATALOGO-EMPREGO.md)** — os scripts que já rodam
  no projeto Emprego no Brasil, com links.
- **[index.html](index.html)** — a página da Fábrica (GitHub Pages).
- **[automatizar.md](automatizar.md)** — "Quero automatizar isso": monte o
  pedido pronto para a Muse ([página](https://matheusfs92.github.io/fabrica-de-scripts/automatizar.html)).
- **[script-da-semana/](script-da-semana/)** — um script por semana:
  preço de mercado, vaga na região, edital, conta vencendo.
- **[corretor-erro.md](corretor-erro.md)** — erro de Python explicado em
  português simples ([página](https://matheusfs92.github.io/fabrica-de-scripts/corretor-erro.html)).
- **[dicionario.md](dicionario.md)** — dicionário de comandos: 164 comandos
  essenciais de Python em português simples, com exemplo copiável, o que
  sai na tela e quando usar, para quem não sabe escrever código
  ([página com busca](https://matheusfs92.github.io/fabrica-de-scripts/dicionario.html)).
- **[dicionario-javascript.md](dicionario-javascript.md)** — dicionário de JavaScript: 119 comandos, igual ao de Python, só que da linguagem das páginas de site ([página com busca](https://matheusfs92.github.io/fabrica-de-scripts/dicionario-javascript.html)).
- **[guiado.md](guiado.md)** — meu primeiro script guiado: assistente
  passo a passo, uma pergunta por vez, monta o script pronto para
  baixar ([página](https://matheusfs92.github.io/fabrica-de-scripts/guiado.html)
  ou `python guiado.py` no terminal).
- **[testador.md](testador.md)** — testador de script: confere a sintaxe
  antes de rodar, sem executar o código, aponta a linha e explica em
  português simples ([página](https://matheusfs92.github.io/fabrica-de-scripts/testador.html)
  ou `python testador.py meu_script.py`).
- **[testador-javascript.md](testador-javascript.md)** — testador de
  JavaScript: igual ao de Python, só que para a linguagem das páginas de
  site; compila sem executar, aponta a linha, explica o erro e avisa de
  trecho perigoso ([página](https://matheusfs92.github.io/fabrica-de-scripts/testador-javascript.html)).
- **[meus-scripts-rodando.md](meus-scripts-rodando.md)** — onde ver se os
  scripts automáticos rodaram (GitHub Actions).
- **[desafio-7-dias/](desafio-7-dias/)** — um mini script por dia, 10 minutos.
- **[tradutor-codigo.md](tradutor-codigo.md)** — código explicado linha por
  linha ([página por regras](https://matheusfs92.github.io/fabrica-de-scripts/tradutor-codigo.html)).
- **[receitas/](receitas/)** — receitas prontas: avisar notícia, baixar foto,
  renomear arquivos, lembrete de conta.
- **[cofre-senhas.md](cofre-senhas.md)** — senha fora do código: variável de
  ambiente e GitHub Secrets.
- **[termux-celular.md](termux-celular.md)** — script no Android com Termux.
- **[galeria/](galeria/)** — exemplos da comunidade para adaptar.
- **[clonador-de-sites.md](clonador-de-sites.md)** — clonador passo a passo
  no Windows e no Android (Termux), com roteiro das vídeo-aulas em
  [video/roteiro-clonador-windows.md](video/roteiro-clonador-windows.md) e
  [video/roteiro-clonador-android.md](video/roteiro-clonador-android.md).
  ⚠️ Só site seu ou com permissão; respeite direitos autorais e `robots.txt`.

## Como usar (Windows)

1. Instale o Python: https://www.python.org/downloads/
   (marque **"Add python.exe to PATH"**).
2. Baixe este repositório (botão verde **Code → Download ZIP**) e descompacte.
3. Abra o Prompt de Comando na pasta e rode um modelo, por exemplo:
   `python modelos\legenda_automatica.py`
4. Ajuste o bloco **AJUSTE AQUI** no topo do modelo e rode de novo.

## Como rodar no GitHub Actions (grátis, na nuvem)

Crie `.github/workflows/vigia.yml` no seu repositório (exemplo completo na
[lição 9](aprendizado/09-agendar-windows-github.md)). O script roda sozinho
no horário marcado, mesmo com o computador desligado. Horário é UTC
(Brasília = UTC-3).

## Como testar os modelos

Todos foram testados em 16/12/2026. Para testar você mesmo:

```
python modelos/vigia_noticias.py --teste
python modelos/vigia_preco.py --teste
python modelos/resumo_diario.py
python modelos/coletor_links.py --teste
python modelos/organizador_arquivos.py
python modelos/gerador_imagem_texto.py
python modelos/legenda_automatica.py
python modelos/clonador_sites.py --teste
python guiado.py --teste
```

O organizador **não move nada** sem `--mover`. Comece sempre sem.

## Regras de ouro

- Script vigia e prepara; **confirmar fonte e publicar é decisão humana**.
- Nunca cole senha ou token em código, print ou chat.
- Comece pelo `--teste` e pelo modo que só mostra, sem mover/apagar.
- Erro faz parte: leia a última linha da mensagem (lição 10).
