# 🎬 Roteiro da vídeo-aula — Clonador de sites no Windows

Formato sugerido: landscape 1920×1080, telas próprias legíveis, letra
grande, narração em português simples. Duração alvo: 3 a 5 minutos.
Exemplo da aula: clonar um site do próprio Matheus
(`https://matheusfs92.github.io/fabrica-de-scripts/`), nunca site de
terceiro sem permissão.

## Cena 1 — O que é (abertura)
- **Tela:** título "Clonador de sites — cópia do seu site para abrir offline".
- **Narração:** "Esse script baixa uma cópia do seu site para o
  computador: as páginas, as imagens e o visual. Depois você abre a
  cópia sem internet. Serve para backup, estudo e mudança de
  hospedagem."
- **Aviso na tela e na narração:** "Use só em site seu ou com
  permissão. Ele respeita o robots.txt, não entra em login e não
  burla paywall nem captcha."

## Cena 2 — Instalar o Python
- **Tela:** python.org/downloads, destaque na caixinha
  "Add python.exe to PATH".
- **Narração:** "Primeiro o Python. Baixa, instala e marca essa
  caixinha aqui, senão o Windows não acha o comando depois."

## Cena 3 — Baixar a Fábrica de Scripts
- **Tela:** GitHub da Fábrica, botão verde Code → Download ZIP;
  descompactar a pasta.
- **Narração:** "Baixa a Fábrica de Scripts e descompacta. O clonador
  fica na pasta modelos."

## Cena 4 — Abrir o Prompt na pasta certa
- **Tela:** Explorador de Arquivos, clicar na barra de endereço,
  digitar `cmd`, Enter.
- **Narração:** "Truque para não se perder: clica na barra de
  endereço, digita cmd e aperta Enter. O Prompt abre já na pasta."

## Cena 5 — Teste rápido
- **Tela:** comando `python modelos\clonador_sites.py --teste` e a
  resposta `Teste interno OK`.
- **Narração:** "Antes de baixar qualquer coisa, o teste. Se apareceu
  Teste interno OK, está tudo certo."

## Cena 6 — Clonar começando pequeno
- **Tela:** comando com limite pequeno e as linhas "baixou: ..."
  aparecendo uma a uma, com pausa entre elas.
  `python modelos\clonador_sites.py https://matheusfs92.github.io/fabrica-de-scripts/ --limite-paginas 5 --limite-recursos 30`
- **Narração:** "Agora clona o site, começando pequeno: no máximo
  cinco páginas. Repara que ele baixa com pausa, para não
  sobrecarregar o site. Página de login ele nem tenta."

## Cena 7 — Abrir a cópia offline
- **Tela:** pasta `copia-do-site`, clique duplo em `index.html`,
  site abrindo no navegador; clicar num link interno e mostrar que
  navega dentro da cópia. Se possível, mostrar o Wi-Fi desligado.
- **Narração:** "Terminou: abre a pasta copia-do-site e clica no
  index.html. Olha: navega nas páginas da cópia, sem internet."

## Cena 8 — O relatório
- **Tela:** `relatorio.txt` aberto, destacando baixados / falhas /
  pulados.
- **Narração:** "E o relatório conta tudo: o que baixou, o que
  falhou e o que ele pulou por limite ou pelo robots.txt. Nada fica
  escondido."

## Cena 9 — Ajustes e fechamento
- **Tela:** bloco AJUSTE AQUI no topo do arquivo; tabela curta das
  opções `--limite-paginas`, `--limite-recursos`, `--saida`.
- **Narração:** "Para clonar mais páginas, aumenta o limite aqui no
  AJUSTE AQUI ou na linha de comando. Guia completo escrito está no
  arquivo clonador-de-sites.md da Fábrica. E lembra: só site seu ou
  com permissão."
- **Tela final:** links da Fábrica (site e GitHub) e do guia.
