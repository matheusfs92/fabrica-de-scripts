# Criador de Sites — editor visual profissional

Página: `criador-de-sites.html` — criar site desenhando blocos, sem
escrever código e sem servidor. Tudo roda no navegador (JavaScript).

## O editor

- **Barra de ferramentas:** desfazer/refazer (Ctrl+Z / Ctrl+Y), zoom,
  ajustar à tela, grade, encaixe, salvar e baixar.
- **Abas:** Blocos, Modelos, Tema e Camadas.
- **Blocos:** menu, título, subtítulo, texto, imagem, botão, card,
  lista, vídeo (YouTube, Vimeo ou MP4), mapa, formulário, divisor e
  rodapé. Também dá para desenhar um retângulo e ele virar bloco.
- **Modelos:** página simples, loja, memorial, notícias/dados,
  portfólio e página de contato.
- **Temas:** 6 paletas prontas, fonte do site inteiro e cor de fundo.
- **Camadas:** lista dos blocos na ordem; toque para escolher,
  ↑ traz para a frente, ↓ manda para trás.
- **Grade e encaixe:** o bloco gruda de 10 em 10 pixels e no centro
  da página, com linha-guia rosa.
- **Prévia:** computador ou celular, ao vivo.

## Propriedades de cada bloco

Texto, link, cor do texto e do fundo, fonte, tamanho e peso da letra,
alinhamento, espaço interno, canto redondo, borda, sombra,
transparência, ajuste da imagem (preencher, mostrar inteira ou
esticar) e posição/tamanho exatos em números. Tudo muda na hora,
sem botão "aplicar". Duplicar e apagar também estão ali.
Tecla Delete apaga o bloco escolhido.

## Site e Google (SEO)

Nome/título, descrição para o Google, ícone da aba (emoji ou link de
imagem) e autor. O exportado leva título, descrição, Open Graph e
favicon.

## Exportar e projeto

- **Baixar site (.html):** um arquivo único, código limpo, responsivo
  de verdade — no celular os blocos empilham um embaixo do outro.
- **Copiar código:** o mesmo HTML, para colar onde quiser.
- **Salvar/abrir no navegador** com nome, rascunho automático,
  **baixar projeto (.json)** e **importar projeto** de volta.
  Projeto antigo (versão anterior do criador) também importa.

## Limites honestos

- Não é IA adivinhando desenho livre à mão: o desenho é por retângulo
  e o caminho principal é arrastar blocos prontos.
- Imagem, vídeo e mapa entram por endereço (link).
- Formulário envia para o link ou e-mail colocado no bloco; sem um
  serviço por trás, ele não guarda as mensagens sozinho.
- O site exportado é uma página só, em um arquivo. Para várias
  páginas, crie uma de cada vez e ligue pelos botões/menu.
- Projeto salvo no navegador fica só naquele aparelho. Para guardar
  de verdade, baixe o .html do site e o .json do projeto.

## Melhorias (10 ideias)

1. **Modelos de verdade:** loja, memorial, notícias/dados, portfólio,
   restaurante/delivery, igreja/comunidade, currículo, contato e
   página de dados.
2. **Tema com um toque:** botão Claro/Escuro na barra, além das
   6 paletas.
3. **Publicar no GitHub Pages:** direto da página com token digitado
   na hora (nunca guardado, campo apagado depois) ou pelo guia
   `publicar-site.html`, passo a passo com caixinhas para marcar.
4. **Blocos inteligentes:** WhatsApp, Pix (copiar chave), produto,
   galeria, contagem regressiva, mapa, vídeo e formulário.
5. **Celular automático:** o exportado empilha os blocos no celular;
   prévia celular/computador no editor.
6. **Banco de imagens grátis:** busca no Openverse por palavra, sem
   chave; se não responder, links de busca Unsplash/Pexels para colar
   o link. Confira a licença antes de uso comercial.
7. **Meus sites salvos:** listar, abrir, duplicar, baixar e apagar.
8. **Desenho vira site:** importar foto do rascunho como referência
   de fundo (com transparência) e desenhar os blocos por cima; a
   referência não vai no exportado e não é IA lendo o desenho.
9. **Loja simples:** produto com preço e botão de pedido, WhatsApp
   e Pix no modelo de loja.
10. **Página de dados:** bloco de número e gráfico ligados a um
    `dados.json` configurável no formato `endereço|campo`
    (ex.: `https://exemplo.com/dados.json|total_empresas`).

## Melhorias de 16/12/2026 (padrão dos criadores de aplicativos e scripts)

- **Conversar para criar:** assistente por regras no navegador monta o
  site a partir do pedido (tipo, nome, tema e blocos como WhatsApp,
  Pix, mapa, galeria), com botões rápidos. Recusa pedido de burlar
  login, roubar dados ou spam, sem alterar o projeto.
- **Prévia** computador, tablet e celular.
- **Qualidade do site gerado:** nota de 0 a 100 com checklist
  (nome, descrição, ícone, título, contato, foto, rodapé, responsivo,
  SEO e sem texto técnico na tela do visitante) e dica do que melhorar.
- **Publicar com um toque:** se o repositório não existir, o criador
  cria o repositório público, envia o `index.html` e liga o GitHub
  Pages. Token digitado na hora, nunca guardado e apagado do campo.
- **Visual moderno compacto** no celular, topo em uma linha rolável.


## Atualização de 19/12/2026 — automático, interações e histórico até 5

- **Criar site sozinho:** painel no topo com tipo, nome, cidade, estilo,
  descrição, produtos/serviços, WhatsApp e Pix opcionais. Um toque monta
  site completo e profissional: menu, título, sobre, destaques, benefícios,
  galeria, depoimento, perguntas frequentes, contato, mapa, rodapé e SEO.
  Também tem **Ideia automática** e **Melhorar o site atual sozinho**
  (preenche SEO/ícone e acrescenta título, FAQ, depoimento, contato e rodapé
  quando faltam). Nada é publicado sem a pessoa mandar.
- **Interações automáticas no site gerado:** animações ao rolar, menu que
  leva às seções, barra de leitura, voltar ao topo, WhatsApp flutuante
  quando há número, ampliar fotos, FAQ que abre/fecha e copiar chave Pix.
  Cada interação pode ser ligada/desligada no criador; sem JavaScript, o
  conteúdo continua visível.
- **Histórico até 5:** guarda só os **5 registros mais recentes** neste
  aparelho (automático, conversa/modelo, salvar, baixar, copiar, importar,
  publicar, melhorar e restaurar), com busca, filtro, estatísticas,
  restaurar, baixar de novo, salvar cópia, apagar, exportar e importar JSON.
  Sites já salvos entram na primeira abertura, respeitando o limite de 5.
  Histórico não é conta nem nuvem: para guardar em outro aparelho, baixe o
  JSON do histórico e/ou o HTML/JSON do projeto.
- **Visualizar / assumir controle:** tela cheia como visitante, com computador/tablet/celular, salvar, baixar e botão para voltar e editar os blocos.
- **Blocos novos:** perguntas frequentes e depoimento, também na paleta.

## Montagem ao vivo, exemplos e GitHub (19/12/2026)

- **Ver montando bloco a bloco:** ao criar sozinho, usar modelo, conversar
  ou melhorar, abre uma tela no tamanho do celular mostrando cada bloco
  entrando um por um, com destaque verde, nome do bloco, progresso
  "Montando X de Y", pausar/continuar, devagar/rápido, ver pronto e
  assumir controle a qualquer momento. Botão "▶️ Ver montando bloco a
  bloco" repete a montagem do site atual quando quiser. A marca de
  destaque só existe nessa prévia — o site baixado/publicado sai limpo.
- **Exemplos dos meus sites:** Emprego no Brasil, Encartes São Leopoldo,
  Calculadora de Impostos, Simulador ADA, Memorial Neiva e Fábrica de
  Scripts. "Ver montando" monta uma cópia editável do exemplo;
  "Melhorar este exemplo" monta e acrescenta o que falta; "Abrir site
  real" abre o site de verdade. O site real nunca muda pela cópia.
- **Pesquisar no GitHub:** busca repositórios públicos (sem token, só
  leitura) e lista os seus repositórios (matheusfs92). Confira a licença
  de cada projeto antes de usar. O GitHub pode limitar a busca sem conta
  por um tempo; a página avisa em vez de fingir resultado.

## Padrão Muse ensinado ao criador (19/12/2026, pedido do Matheus)

O Matheus viu a montagem e disse que não estava montando do jeito que a
Muse montou os sites dele. O criador foi ensinado a montar **igual aos
sites dele** (Encartes, Calculadora, Simulador ADA, Emprego no Brasil):

1. **Topo de aplicativo** — nome, cidade e selo; fixo no celular.
2. **Destaque grande** — título gigante, frase clara, selos e botões.
3. **Indicadores clicáveis** — números grandes, cartão inteiro leva à seção.
4. **Busca grande que funciona** — digita e a página filtra na hora,
   dizendo quantas partes achou; apagar volta tudo.
5. **Atalhos "O que tu quer ver?"** — cartões inteiros clicáveis.
6. **Destaques** (produtos/serviços/dados), **como funciona** em passos,
   galeria ou número+gráfico (site de dados).
7. **Fonte e aviso honesto** — metodologia e limites, sem inventar número.
8. **Depoimento, dúvidas frequentes, contato, mapa e rodapé.**
9. **Menu inferior no celular**, igual aplicativo, sem cortar dos lados.

Vale para **todos os caminhos**: criar sozinho, ideia automática,
exemplos dos meus sites, conversa e modelos prontos. O botão
**Melhorar sozinho** converte um site genérico antigo para esse padrão,
empurrando o conteúdo para baixo e colocando o topo novo. A nota de
qualidade agora cobra os 7 itens do padrão Muse. Os blocos novos
(topo, destaque, indicadores, busca, atalhos, passos, fonte/aviso e
menu inferior) também estão na paleta para montar à mão; o texto de
cada um usa linhas com `|` separando as partes.

### Correção da montagem no celular (19/12/2026, noite)

O Matheus abriu o link `?montando=1` e não viu nada montando. Causas
corrigidas: a grade da tela de montagem tinha 4 linhas para 3 partes
(o palco do site ficava numa faixa fina e os botões esticavam); os
blocos entravam com a animação "revelar" (invisíveis até rolar); e o
link montava o rascunho antigo guardado no aparelho, fora do padrão.
Agora o palco ocupa a tela toda entre o título e os botões, os blocos
aparecem na hora durante a montagem, o link/botão verde cria um site
novo no padrão Muse se o rascunho não estiver no padrão, e a abertura
automática é agendada no começo do script (abre mesmo se outra parte
da inicialização falhar).

### Reconstrução: aplicativo de telas separadas (19/12/2026, noite)

O Matheus achou o resultado "muito ruim, nem perto" dos sites dele —
e tinha razão: era uma página gigante de blocos empilhados com texto
genérico ("Consulte o valor"). O gerador foi reconstruído: com topo +
destaque, o site gerado é um **aplicativo de telas separadas** igual
aos sites dele — **Início, Destaques, Buscar, Como funciona e
Contato** — trocando pelo menu inferior (indicadores e atalhos também
trocam de tela), sem página gigante. A busca mostra **resultados em
cards, filtro por selo e o menor valor destacado** (🏆). São **6
destaques com selo, valor e descrição de verdade** por tipo de site,
galeria com legendas, 6 atalhos e dúvidas mais completas. Os exemplos
dos meus sites carregam os **dados reais** de cada site (71 empresas,
café a R$ 21,99, 601 áudios, 164 comandos…). Sem JavaScript, todas as
telas aparecem uma embaixo da outra; na montagem bloco a bloco, todas
ficam visíveis para acompanhar. A nota de qualidade cobra telas,
busca com resultado, cards completos e 6 destaques.

### Exemplos do YouTube (19/12/2026, pedido do Matheus)

Seção **▶️ Exemplos do YouTube** ao lado dos exemplos dos meus sites e
da pesquisa no GitHub: **Meu canal no YouTube** (canal Matheus F, com
o vídeo das 71 empresas tocando dentro da página), **Canal de aulas**
e **Vídeo de produto da loja**. Cada um monta na frente, bloco a
bloco, no aplicativo de telas separadas — vídeo 16:9 tocando na tela
de Destaques, lista de vídeos com busca ("Procurar um vídeo"),
indicadores e cards com selo. Para usar o vídeo dele, é só trocar o
link no bloco de vídeo. Também tem **pesquisa no YouTube** (abre os
resultados em outra aba, sem conta e sem baixar nada) para tirar
ideia de site profissional, loja e portfólio.

### Vitrine e visual novo (19/12/2026, noite — "parece que mudou quase nada")

O Matheus disse que a melhoria anterior quase não aparecia. Correção:
a página agora abre com uma **vitrine grande em gradiente** (título
gigante, números 5 telas / 19 blocos / qualidade 100, botões grandes e
**celular desenhado na tela** mostrando o site montado: topo, destaque,
indicadores, busca, card com capa e menu inferior). Os botões de estilo
(verde, azul, escuro, rosa, terra) trocam a cor da vitrine e já deixam
o estilo escolhido no formulário. O **site gerado** ganhou arte no
destaque (ícone grande em painel de vidro com selos), **capa colorida
em cada card** de produto/destaque (também nos resultados da busca),
avatar no topo de aplicativo, faixa colorida nos indicadores, ícone em
quadrado nos atalhos, título de tela com barra colorida e aba ativa
verde no menu inferior. Os exemplos dos meus sites e do YouTube
ganharam capa colorida com ícone grande.
Ferramentas do editor também ganharam CSS novo: barra e painéis em
padrão de aplicativo, abas em pílula, paleta de blocos com faixa
colorida por grupo (aplicativo, texto, foto/vídeo, ação, dados, loja),
**busca de bloco** ("Procurar um bloco…") e ferramentas rápidas na
vitrine (ideia automática, melhorar, visualizar/controle, histórico).
