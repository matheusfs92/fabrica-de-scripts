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

Regra de validade: a data é mostrada no horário de São Leopoldo
(UTC-3) e encarte que ainda não começou não conta como vigente —
ele aparece como "começa DD/MM" até o dia de começar.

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

## Encartes salvos DENTRO do site (arquivos locais)

Pedido do Matheus (19/12/2026): encarte guardado no site dele, seguro,
não só link para o site da loja. O `coletor.py` baixa as imagens/PDFs
de cada encarte para `arquivos/<encarte>/` e grava o índice em
`arquivos.json`; as páginas mostram a seção **💾 Encartes salvos neste
site** e o cartão do encarte abre o arquivo local.

- Macromix: capa do CMS + todas as páginas do folheto no Issuu
  (`image.isu.pub/.../page_N.jpg`, número de páginas da página pública
  do documento).
- Lojas: imagem de campanha/og:image e PDF de encarte achados na
  página da loja. PDF de termos/privacidade não entra.
- Segurança: só HTTPS público, só imagem (PNG/JPG/WEBP/GIF) ou PDF
  conferidos pela assinatura do arquivo, até 12 MB por arquivo,
  sha256 de cada um no índice. HTML/JS de terceiro nunca é guardado
  nem servido. Nome do arquivo leva o começo do sha256, então
  conteúdo novo nunca sobrescreve o guardado.
- Histórico: encarte antigo continua guardado mesmo depois de vencer
  ou sair da lista — é para olhar no futuro e comparar. Nada é apagado.
- Independente da Muse: o workflow `.github/workflows/encartes.yml`
  roda o coletor todo dia às 09:00 (São Leopoldo), baixa o que houver
  de novo e commita arquivos + índice só se algo mudou.
- Limite honesto: se a fonte bloquear o robô (ex.: Panvel, HTTP 403),
  o encarte fica marcado "não deu para baixar" com o link da fonte e
  o script tenta de novo na próxima rodada.

## Páginas separadas (telas menores)

A página não é mais uma rolagem gigante: cada assunto é uma tela
própria, aberta pelo menu inferior ou pelos cartões clicáveis do
início (o cartão inteiro é o botão). Os indicadores do panorama
também são clicáveis e abrem a página do assunto.

- Mercados (`encartes-mercados.html`): `#inicio` (cartões),
  `#panorama`, `#ofertas`, `#encartes` (semana + salvos + fontes),
  `#precos` (comparar + adicionar preço), `#historico`
  (evolução + metodologia) e `#notas`.
- Lojas (`encartes-lojas.html`): `#inicio`, `#panorama`,
  `#consulta`, `#promocoes`, `#lojas` (lojas + salvos) e
  `#evolucao` (evolução + histórico arquivado + metodologia).
- Link antigo continua valendo: `#salvos`, `#destaques`,
  `#metodologia` etc. abrem a página certa. Sem JavaScript, todas
  as seções aparecem de uma vez (nada fica escondido).

## Rede Ávila e Supermercado Nunes (19/12/2026)

- **Rede Ávila** (`redeavila.com.br/ofertas`): o script olha a página
  oficial todo dia, baixa as páginas do encarte (imagem Wix grande,
  banner/logo fora) e guarda dentro do site + histórico. Encarte novo
  troca o id e o antigo fica guardado. Atenção: em 19/12/2026 a
  página oficial ainda mostrava encarte de **11 a 14/04/2024** —
  ele está marcado vencido/referência, nunca vigente. A validade
  desse encarte foi conferida na imagem e está registrada no
  `coletor.py` (`REDE_AVILA_VALIDADE_CONFERIDA`); encarte novo sem
  validade conferida entra como "conferir", nunca vigente por chute.
  Preços conferidos da Ávila (abril/2024 da página oficial e
  encartes recentes do Facebook oficial, já vencidos) estão em
  `precos-conferidos.json` e alimentam o histórico.
- **Supermercado Nunes** (Av. Henrique Bier, Campina): não tem site
  próprio; oferta sai no Facebook/Instagram oficial. O script olha
  a página pública todo dia: se um dia publicar imagem de encarte
  aberta, guarda igual aos outros; se a rede social entregar só
  tela de login/bloquear o robô, registra o aviso na página (seção
  Mercados acompanhados) e não inventa oferta. Os links oficiais
  ficam na página para conferir antes de sair.
- Os avisos de cada coleta (site desatualizado, robô bloqueado etc.)
  aparecem na página, em Mercados acompanhados — autonomia com
  limite dito, não escondido.
- **Mercado Vandeco** (Av. Thomaz Edison, Scharlau,
  `@mercado_vandeco`): oferta do dia no Instagram e plataforma de
  ofertas no link da bio. O script olha o perfil público todo dia,
  procura o link da bio e o botão de ofertas e liga em Mercados
  acompanhados; se o Instagram entregar só tela de login, registra
  o aviso. Preços conferidos dos encartes do Instagram (08, 10 e
  15/12/2026, vencidos/referência) estão no histórico.
- **Plataforma de ofertas do link da bio**: quando o vigia de
  Instagram acha a plataforma (ex.: Vandeco em
  `consulta.cpwhats.com.br/ofertas/...`), o script lê os produtos
  com preço e validade dela direto para a comparação e o
  histórico — oferta de hoje, com fonte, sem depender da Muse.
- **Grupo Economix** (19/12/2026): Super Economix
  (`@supereconomix` — São Borja/Rio Branco, Felipe Uebel/Santo
  André, Aimoré/Campina e outras) e Eco Atacadista
  (`@ecoatacadista_`, Av. Mauá, 2035, Santos Dumont) são o mesmo
  grupo: o encarte de Natal 17–20/12/2026 saiu em coautoria nos
  dois perfis. Não foi achado site próprio de ofertas; sai no
  Instagram/Facebook oficial. O vigia olha os dois perfis todo
  dia com **dedupe de grupo**: mesmo link da bio, mesma
  plataforma ou mesmo produto+preço entra uma vez só, com aviso
  na página. Preço de dentro da imagem só entra conferido, com
  fonte, em `precos-conferidos.json`.
- **São Jorge Vicentina** (`@saojorgevicentina`, Rua Principal,
  85, Vicentina): mesmo vigia de Instagram do Vandeco. Preços
  conferidos da Black Friday 26–27/11/2026 e do Fecha Mês até
  29/11/2026 (vencidos/referência) estão no histórico.

## Cópia do encarte DENTRO do site (não só link externo)

Pedido do Matheus (19/12/2026): encarte guardado no site dele.
`encartes-instagram.json` lista os posts de encarte (Grupo
Economix/Eco, Vandeco, São Jorge); o `coletor.py` lê a página
pública de incorporação do post, baixa cada página do carrossel
para `arquivos/<encarte>/`, confere a assinatura do arquivo e
grava sha256 em `arquivos.json`. A página abre a cópia local
(seção 💾 Encartes salvos neste site); o link do Instagram fica
só como fonte registrada. Economix + Eco é o mesmo encarte em
coautoria: entra 1 cópia só. Post novo de encarte: adicionar um
item no JSON. Se o Instagram bloquear o robô, fica marcado
"não deu para baixar" e o script tenta de novo todo dia —
nunca finge que copiou.

## Correção 19/12/2026 — datas antigas e barra de pesquisa

- Preço com validade já passada (ex.: encarte da Rede Ávila de
  abril/2024) é referência: não entra em menor preço, destaques
  nem no carrinho do panorama (só coleta dos últimos 45 dias) e
  na comparação aparece sempre no fim, marcado vencido.
- Encarte vencido há mais de 14 dias sai da lista "Encartes da
  semana" e fica só em salvos/histórico (nada é apagado).
- Barra de pesquisa: digitar já mostra os resultados embaixo da
  barra (produto, mercado e preço, vigente primeiro); tocar ou
  apertar Buscar/Enter abre a comparação filtrada. Busca aceita
  várias palavras e procura em produto, mercado, encarte e
  categoria, sem acento.

## Facebook automático + compartilhar (19/12/2026)

- `encartes-facebook.json`: posts públicos/share de encarte do
  Facebook (Rede Ávila Horti e Sexta da Carne, São Jorge Fecha
  Mês). O coletor lê o post todo dia, pega a imagem principal em
  tamanho cheio (og:image sem o corte p600), copia para dentro
  do site com sha256 e dedupe — igual ao Instagram. Foto de
  perfil nunca entra; bloqueio fica marcado e tenta de novo.
  Supermercado Nunes continua vigiado na página pública: quando
  houver post de encarte aberto, entra na lista do JSON.
- A página tem botão **Compartilhar no Facebook** no topo, que
  monta o link de compartilhamento sozinho com o endereço
  atual da página.

## Buscar um produto (todos os lugares + menor preço)

Nas duas páginas (`encartes-mercados.html` e `encartes-lojas.html`), o
cartão **🔎 Procurar um produto** fica visível em qualquer tela:
escrever "ovos" mostra todos os lugares onde o produto foi achado
(mercados, lojas e histórico guardado, sem duplicar o mesmo registro),
vigente primeiro e do menor preço para o maior, com o mais barato em
destaque 🏆. Preço vencido aparece como referência, nunca como oferta
atual. A busca entende plural ("ovos" acha "ovo") e relevância
("massa com ovos" não ganha como menor preço de ovos), mostra preço
por unidade quando a embalagem informa (bandeja 20 un, 5kg, 500g...)
e avisa quando outra embalagem sai mais barata por unidade.
Abaixo do resultado: **📈 evolução do valor no tempo** (série por
produto+lugar, com gráfico e variação) e **⚖️ comparação entre
mercados e lojas por dia ou por mês** (menor preço de cada lugar em
cada período). Tudo calculado dos JSON guardados neste site
(`dados.json`, `precos-conferidos.json`, `lojas-comercios.json`,
`historico.json`, `historico-lojas.json`) — sem fonte, não entra.

## API pública para IAs/programas (JSON)

Pedido do Matheus (19/12/2026): outras IAs conseguirem ler os dados
via API, sem raspar HTML. JSON estático, sem chave, gerado pelo
`gerar_api.py` no fim de cada coleta (e na mão:
`python3 encartes-mercados/gerar_api.py`):

- Manifesto: `encartes-mercados/api/index.json`
- Encartes + cópias salvas neste site: `api/encartes.json`
- Preços normalizados: `api/precos.json`
- Histórico/evolução: `api/historico.json`
- Brutos: `api/mercados.json`, `api/lojas.json`; OpenAPI: `api/openapi.json`
- `llms.txt` na raiz do site aponta para a API.

Regra de leitura (vai dentro do JSON): preço vencido é referência
histórica, nunca oferta atual; nunca inventar preço; citar local,
validade e fonte.

## Diehl Atacadista — Facebook (19/12/2026)

Link share enviado pelo Matheus (`facebook.com/share/1NJkbMyiky/`)
= perfil oficial **Diehl Atacadista** (`@diehlatacadista`, Av.
Arnaldo Pereira da Silva, 05, Santos Dumont). Oferta sai no
Facebook (Segunda do Frango, Terça e Quarta do Hortifruti). O
`coletor.py` vigia o perfil todo dia (`coletar_diehl`, ligado em
Mercados acompanhados) e os posts de encarte listados em
`encartes-facebook.json` são copiados para dentro do site com
dedupe por post/sha256 — o vigia do perfil não cria encarte solto
para não duplicar post já copiado nem pegar foto de perfil.
Entraram copiados: Segunda do Frango 14/12 e 07/12/2026 e Horti
01–02/12/2026 (vencidos/referência), com 4 preços conferidos de
14/12 no histórico. Post novo: adicionar em
`encartes-facebook.json`.

## Monaco Atacado — Facebook (19/12/2026)

Link share enviado pelo Matheus (`facebook.com/share/p/1AXojneNnN/`)
= **Monaco Atacado/Varejo** (`@monacoatacadoevarejo`, Av. São
Borja, 606, Rio Branco). O script **não tinha pegado** — entrou
agora: `coletar_monaco` vigia o perfil todo dia e o post
"Carrinho Cheio Natal Monaco 18–20/12/2026" (vigente) está em
`encartes-facebook.json`, copiado para dentro do site com dedupe.
O post é carrossel de 6 páginas e o Facebook só entrega a capa
ao robô; o mesmo post no Instagram (@monacoatacado,
instagram.com/p/DhGHHFiBD2t) entrou como `instagram_url` no item
e o coletor copia TODAS as páginas (capa + 5 internas de preço)
para dentro do site, sem duplicar o encarte nem a capa. Post
novo: adicionar em `encartes-facebook.json` (com `instagram_url`
quando o carrossel também sair no Instagram).

## Página separada por mercado/loja (folhear) — 19/12/2026

Pedido do Matheus: encarte separado por mercado, abrindo uma página
nova a partir da página de encartes para olhar os encartes daquele
mercado. Página: `encartes-mercado.html` (lê `arquivos.json`).

- Sem parâmetro: índice com um cartão por mercado.
- `?mercado=<nome>`: página só daquele mercado — folheador do
  encarte atual (página anterior/seguinte, contador, miniaturas,
  ampliar, baixar, arrastar para o lado no celular, setas do
  teclado) + os outros encartes dele embaixo.
- `&encarte=<id>&pagina=<n>`: abre direto naquele encarte/página
  (é para onde os botões "pág. N" apontam).
- `?tipo=loja&mercado=<nome>`: mesmo folheador para as lojas.
- Na página de mercados, a seção de encartes ganhou
  "🏪 Escolhe o mercado" (cartão por mercado) e tocar num encarte
  abre a página do mercado dele, não mais a imagem solta. Nos
  encartes salvos (mercados e lojas), capa/"Folhear"/"pág. N"
  também abrem o folheador. Mercado novo coletado entra sozinho:
  a lista vem do `arquivos.json`, nada é fixo no código.

## Supermercado Vasconcelos — Facebook/Instagram (19/12/2026)

Link share enviado pelo Matheus (`facebook.com/share/1A9WUfYB1Y/`)
= **Supermercado Vasconcelos** (Av. Henrique Bier, 1091, Campina;
`@supermercado.vasconcelos`). Mesmo esquema do Diehl/Monaco:
`coletar_vasconcelos` vigia o perfil todo dia e os posts de encarte
listados em `encartes-facebook.json`/`encartes-instagram.json` são
copiados para dentro do site com dedupe. Entraram: Super Oferta
carne moída 14/12/2026 e Ofertas do Hortifruti 02/12/2026
(Facebook) e Quarta do Açougue 16/12/2026 (Instagram) — vencidos/
referência, com preços conferidos no histórico. Post novo:
adicionar no JSON da rede onde saiu.

## Maxireal Atacados — Facebook/Instagram (19/12/2026)

Link share enviado pelo Matheus (`facebook.com/share/1JsmBjryMG/`)
= **Maxireal Atacados** (Sapiranga, Portão RS-240 e Estância
Velha; `@maxirealatacados`). Mesmo esquema do Diehl/Monaco/
Vasconcelos: `coletar_maxireal` vigia o perfil todo dia e os
posts de encarte listados em `encartes-instagram.json` são
copiados para dentro do site com dedupe. Entraram bastante
encarte de dezembro/2026: Arrastão de Ofertas 18–20/12
(vigente), Ofertas da Semana 15–17, 08–10, 01–03/12 e
24–26/11, Segunda-feira 14 e 07/12, Super Ofertas 11–13 e
04–06/12 (vencidos/referência). Post novo: adicionar em
`encartes-instagram.json`.

O Instagram bloqueou o robô nesses 9 posts (tela de login no
`/embed/`), então em 19/12/2026 a Muse copiou **manualmente**
pela conta conectada, com
`python3 copiar_manual_instagram.py Maxireal`: **9 encartes,
88 páginas** guardadas dentro do site (Arrastão vigente com
10 páginas), sha256 e miniatura de cada uma. O coletor diário
preserva a cópia manual e avisa "já está copiado" em vez de
"bloqueou". Na mesma correção, o id do encarte de post ganhou
o código do post no fim (`id_encarte_post`): o slug cortado
fazia os 9 do Maxireal virarem só 4 no índice.

**Cache dos JSONs (correção 19/12/2026):** nunca voltar a
buscar os JSONs com `?v=` só do dia. No dia da cópia manual
do Maxireal, o celular já tinha o `arquivos.json?v=20261219`
da manhã (4 encartes, sem imagem) e a página nova continuou
mostrando o velho. As três páginas (`encartes-mercados`,
`encartes-lojas`, `encartes-mercado`) usam `urlJson()` +
`{cache:'no-cache'}`: o `?v=` do link da página entra no
JSON e o navegador revalida no servidor (304 se não mudou).
Miniaturas/imagens continuam em cache normal para não pesar.

**Registro com a cópia do próprio site (correção 19/12/2026):**
a capa que vem da coleta é link externo assinado (Instagram/
Facebook) e expira — a imagem quebrava na página, inclusive em
"Encartes que já passaram" no Histórico. Regra: primeiro o
coletor baixa as cópias para `arquivos/` (`arquivar_arquivos`),
depois registra (`registrar_copias_locais`): `dados.json` e
`historico.json` apontam para a cópia guardada neste site
(`capa`, `capa_local`, `capa_miniatura`, `id` do `arquivos.json`,
`paginas_guardadas`, `registro_local`), e a capa externa fica só
como `capa_externa` para auditoria. A página mostra a miniatura
local e o clique folheia dentro do site (`encartes-mercado.html`),
nunca depende do link externo. Encarte que trocou só de id (código
do post no slug) não duplica no histórico: os dois lados ganham o
id do índice e a duplicata sai (19/12: histórico de 50 para 34
encartes, todos com cópia local). Encarte cuja cópia ainda não
baixou fica `registro_local: false`. Capa nunca fica em branco
(22/12/2026, print do Matheus: Vandeco/Monaco sem capa): a causa
foi publicação manual que subiu a foto grande mas esqueceu os
arquivos `mini-*.jpg` — ao publicar encarte novo, subir páginas
E miniaturas juntas e conferir a miniatura da capa ao vivo.
Reserva na página (`capaErro`): miniatura falhou -> usa a foto
grande guardada; falhou tudo -> bloco verde com o nome, nunca
card vazio.

## Lojas: visualização sempre local, sem propaganda (19/12/2026)

Pedido do Matheus ao abrir a Quero-Quero e cair no agregador
PortaFolhetos com "PUBLICIDADE": **propaganda de terceiro não
aparece no site dele — ele não autorizou**. A propaganda era do
site externo, não deste site (aqui não há script/embed de anúncio;
a única monetização aprovada é o botão Pix de apoio do projeto de
emprego). Correção:

- Nenhum botão de ver/folhear leva para site de loja, agregador
  (PortaFolhetos/afolhetos) ou rede social. O destino local vem do
  cadastro da loja (`encarte_id` em `lojas-comercios.json`), então
  nem cache velho nem falha do `arquivos.json` fazem o botão cair
  para fora. Fonte externa fica só registrada nos dados
  (`fonte_url`, `link`, `fonte_oficial`) para auditoria.
- Cartão da loja mostra a capa guardada neste site e abre o
  folheador local (`encartes-mercado.html?tipo=loja&...`).
- Sem encarte baixável, guarda **print da fonte oficial**
  (`tipo_copia: "print"`, rótulo na página, data de captura):
  imagem oficial da campanha/post ou, quando houver Chrome
  headless, screenshot da página oficial (`tirar_print` no
  coletor; GitHub Actions tem Chrome). Nunca finge que print é
  encarte/PDF e nunca inventa preço.
- Colombo: carrossel oficial de 3 páginas copiado
  (`copia_post_url`). Lebes: catálogo de 14 páginas copiado do
  post oficial. Quero-Quero: capa do folheto Super Natal
  (01–31/12/2026) + imagem oficial da feira guardadas; as páginas
  internas o agregador não entrega ao robô — fica dito na página,
  sem mandar o Matheus para o agregador. Panvel e Magazine Luiza
  (Achadinhos da Lu): print/imagem oficial guardado neste site.
- Mercados: cartões de "fontes acompanhadas" e salvos sem cópia
  também não levam para fora; abrem a página local do mercado ou
  dizem "não deu para guardar ainda".

## Correção 20/12/2026 — fonte bloqueada preserva o último dado bom

Problema real: na coleta de 20/12/2026 o Instagram respondeu
**HTTP 429** para Vandeco, Super Economix, Eco e São Jorge, e o
coletor apagou as **29 ofertas da plataforma do Vandeco** dos dados
ao vivo (preços da API caíram de **141 para 112**). Bloqueio de fonte
não pode apagar o site.

Correção no `coletor.py`:

- `ultimo-bom.json` guarda, por fonte, os produtos da última coleta
  com sucesso + `ultima_conferencia`. É atualizado a cada coleta boa
  e commitado pelo GitHub Actions junto com os dados.
- Se a fonte bloquear/falhar (Instagram 429/login, link da bio não
  entregue, plataforma sem oferta legível, API do Macromix fora,
  páginas do Rissul fora), `preservar_produtos` recoloca o último
  dado bom (ou os produtos do `dados.json` anterior), marcando cada
  item com `preservado`, `fonte_bloqueada`, `ultima_conferencia` e
  `estado_validade` (`vigente`/`vencida`/`conferir`). Aviso honesto
  entra em `avisos` e o selo aparece no cartão de preço e na busca:
  "⚠️ fonte bloqueada hoje — última conferência DD/MM/AAAA".
- Oferta vencida preservada continua **referência**, nunca vigente
  nem menor preço. Validade `dd/mm` sem ano: janeiro/fevereiro
  vistos em dezembro são do ano seguinte; mês antigo (ex.: "até
  02/05" visto em dezembro) é oferta velha vencida.
- Produto preservado **não** entra no `historico.json` como coleta
  de hoje — não finge conferência que não houve.
- Encarte de Macromix/Rede Ávila/Nunes também é preservado do
  `dados.json` anterior se a fonte falhar, com `vigente`
  recalculado pela validade.
- API (`gerar_api.py`): `precos.json` traz `preservado`,
  `fonte_bloqueada`, `ultima_conferencia`, `estado_validade` e regra
  de leitura explicando que preservado não é conferência de hoje.
- Restauração de 20/12 sem novas chamadas ao Instagram: as 29
  ofertas do Vandeco voltaram da cópia local (última conferência
  19/12/2026; 27 vigentes, 2 vencidas/referência) e a API voltou a
  141 preços. Economix/Eco/São Jorge não tinham produto guardado —
  nada foi inventado para eles, só o aviso de bloqueio.
- Teste: `python3 teste_preservacao.py` (offline, simula o 429;
  prova preservação, marcação, vencida=referência, sem duplicar na
  segunda rodada e sem inventar produto sem dado guardado).

## Preservação permanente — encarte vencido nunca é excluído (20/12/2026)

Decisão do Matheus: **não excluir nenhum encarte vencido**, para daqui a
anos comparar a inflação ano a ano baseada nos encartes guardados.

- Nenhum script, limpeza, backup ou atualização apaga encarte vencido,
  cópia, página, print, preço histórico ou metadado. Vencido só sai da
  oferta vigente e do menor preço atual; continua pesquisável e
  folheável localmente como referência histórica.
- Página substituída por cópia nova (mesmo rótulo) vai para
  `arquivos_historicos`; id antigo de migração fica em `ids_historicos`;
  arquivo no disco fora do índice é reconciliado por `preservacao.py`
  (duplicado exato registrado como `copias_duplicadas`, cópia única
  restaurada) — nada é apagado sem autorização explícita do Matheus.
- Inventário com sha256 de tudo: `inventario-preservacao.json`
  (também na API). Metadados mínimos por encarte/preço: local, cidade,
  coleta, validade início/fim, fonte, arquivo local, sha256, produto
  normalizado, marca, tamanho/unidade, preço, preço por unidade,
  clube/normal, última conferência/preservado. Faltante = "não informado".
- Comparação ano a ano: página de Histórico e
  `api/inflacao-ano-a-ano.json` — mesmo produto+tamanho+local, mediana
  das coletas de cada ano, variação em R$ e %, nº de coletas, resumo
  cesta/higiene. É índice dos encartes acompanhados, **não** inflação
  oficial. Sem o mesmo produto em anos diferentes, mostra aviso e não
  estima nada.
- Teste: `python3 teste_preservacao_permanente.py` (offline).
- Auditoria de 20/12/2026: 43 encartes/186 arquivos no índice; 50
  arquivos no disco fora do índice foram reconciliados sem apagar
  (48 duplicados exatos registrados + 2 cópias únicas restauradas:
  Lebes e Monaco). Inventário total: 236 arquivos registrados.

## Rissul e Zaffari oficiais (21/12/2026)

- **Rissul** (`rissul.com.br/encartes`): o coletor lê a galeria oficial
  do encarte (título, validade e todas as páginas em imagem) e guarda
  as páginas dentro do site. Em 21/12/2026 entrou o Especial Natal
  14–23/12/2026, 16 páginas.
- **Zaffari** (`zaffari.com.br/revista-oferta`): o coletor lê as
  revistas/volantes oficiais embutidos na página (capa, PDF, nome e
  validade) e guarda capa + PDF dentro do site. Em 21/12/2026
  entraram Revista de Natal 15–24/12 (24 páginas no PDF), Volante
  Cuidados Pessoais 17/12–03/01/2027 (12 páginas), Revista Bazar
  Dezembro e Volante Cestas de Natal. O volante semanal 21–27/12 que
  agregadores mostravam não estava na página oficial de revistas
  nessa data — sem fonte oficial, não entra.
- Preço de dentro da imagem/PDF só entra conferido à mão em
  `precos-conferidos.json`, com validade e fonte; preço de clube/cartão
  entra marcado como tal, separado do preço normal.
