# 🎬 Roteiro da vídeo-aula — Clonador de sites no Android (Termux)

Formato sugerido: vertical 1080×1920 (tela de celular), letra grande,
narração em português simples. Duração alvo: 3 a 5 minutos.
Exemplo da aula: clonar um site do próprio Matheus
(`https://matheusfs92.github.io/fabrica-de-scripts/`), nunca site de
terceiro sem permissão.

## Cena 1 — O que é (abertura)
- **Tela:** título "Clonador de sites no celular — cópia offline com Termux".
- **Narração:** "Dá para baixar uma cópia do seu site direto no
  celular, com o Termux, e abrir a cópia sem internet."
- **Aviso na tela e na narração:** "Só site seu ou com permissão. Ele
  respeita o robots.txt, não entra em login e não burla paywall nem
  captcha. E faz no Wi-Fi, para não gastar teus dados nem a bateria."

## Cena 2 — Instalar o Termux
- **Tela:** Termux na F-Droid / Play Store, instalar e abrir.
- **Narração:** "Instala o Termux, de preferência pela F-Droid, que
  tem a versão atualizada. Ele é um terminal no celular: onde a gente
  digita comando."

## Cena 3 — Instalar Python e Git
- **Tela:** comando `pkg update && pkg install python git` rodando.
- **Narração:** "Um comando só instala o Python e o Git. Demora um
  pouquinho na primeira vez, é normal."

## Cena 4 — Baixar a Fábrica de Scripts
- **Tela:** `git clone https://github.com/matheusfs92/fabrica-de-scripts.git`
  e depois `cd fabrica-de-scripts`.
- **Narração:** "Baixa a Fábrica e entra na pasta. O clonador fica na
  pasta modelos."

## Cena 5 — Teste rápido
- **Tela:** `python modelos/clonador_sites.py --teste` e a resposta
  `Teste interno OK`.
- **Narração:** "Teste primeiro, sem baixar nada. Apareceu Teste
  interno OK, está pronto."

## Cena 6 — Clonar começando pequeno
- **Tela:** comando com limite pequeno e as linhas "baixou: ...".
  `python modelos/clonador_sites.py https://matheusfs92.github.io/fabrica-de-scripts/ --limite-paginas 5 --limite-recursos 30`
- **Narração:** "Clona começando pequeno: cinco páginas no máximo.
  Ele baixa com pausa, sem sobrecarregar o site, e página de login
  ele nem tenta."

## Cena 7 — Levar a cópia para Downloads
- **Tela:** `termux-setup-storage` (aceitar a permissão) e
  `cp -r copia-do-site ~/storage/downloads/`.
- **Narração:** "Para abrir no navegador, copia a pasta para
  Downloads. Na primeira vez o Android pede permissão: aceita."

## Cena 8 — Abrir a cópia offline
- **Tela:** gerenciador de arquivos → Downloads → copia-do-site →
  `index.html` abrindo no navegador; tocar num link interno e
  navegar dentro da cópia. Se possível, modo avião ligado.
- **Narração:** "Abre o index.html e navega na cópia, até no modo
  avião. É o teu site guardado no celular."

## Cena 9 — Relatório e fechamento
- **Tela:** `cat copia-do-site/relatorio.txt` mostrando baixados /
  falhas / pulados; depois o bloco AJUSTE AQUI.
- **Narração:** "O relatório mostra o que baixou, o que falhou e o
  que foi pulado. Para mais páginas, aumenta o limite. Guia escrito
  completo: clonador-de-sites.md na Fábrica. E lembra: só site seu ou
  com permissão."
- **Tela final:** links da Fábrica (site e GitHub) e do guia.
