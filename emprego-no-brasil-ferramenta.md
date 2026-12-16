# 🇧🇷 Emprego no Brasil — ferramenta de atualização

Página: https://matheusfs92.github.io/fabrica-de-scripts/emprego-no-brasil-ferramenta.html

A maior parte do trabalho de montar a atualização acontece **no próprio site**:
a ferramenta lê o `dados.json` oficial do Emprego no Brasil
(https://matheusfs92.github.io/emprego-no-brasil/dados.json) e gera no navegador:

- **Imagem resumo** (1080×1350) para Story/Instagram;
- **As 3 partes** com a lista completa de empresas em **30px** — item longo
  quebra de linha e a imagem cresce; a letra **nunca encolhe**;
  - Parte 1: CAGED + resumo + começo da lista;
  - Parte 2: lista continua + rotatividade;
  - Parte 3: fim da lista + situação de rua + serviços + “o que isso mostra”;
- **Capa pronta automática** nos 4 tamanhos — vídeo/YouTube 1280×720,
  Story/Reels/Shorts 1080×1920, post quadrado 1080×1080 e
  Facebook/X 1200×630 — com total de empresas, vagas e data do
  `dados.json`, gerada por script sem gastar crédito. **Toda atualização
  futura já sai com capa pronta**, baixando junto no pacote
  (botão “Baixar imagens + capas”); ajuste manual continua no
  Gerador de Capa (`gerador-de-capa.html`);
- **Legendas prontas**: Facebook (texto completo), X (até 280 caracteres,
  com contador) e Instagram;
- **Vídeo curto de prévia** (~6s, WebM gravado no navegador, sem narração);
- **Checklist** de conferência e publicação;
- Download de PNG, legendas `.txt` e pacote `.json`.

## Como a Muse usa no fluxo

1. Os vigias/scripts pegam o sinal de empresa fechando/cortando.
2. A Muse confirma cada caso na fonte original (script não confirma fonte).
3. Caso confirmado entra nos dados oficiais (`dados.json` + sites) —
   **nunca por esta página**.
4. A ferramenta gera imagens, **capa pronta nos 4 tamanhos**, legendas,
   prévia e checklist a partir dos
   dados oficiais, já com conferência automática (total × lista, estados
   somando o total, duplicados, estabelecimentos separados).
5. A Muse mostra o pacote ao Matheus e **só publica com a autorização dele**.
6. Depois: sincronizar sites/API, verificar ao vivo com link novo (`?v=`)
   e arquivar a fonte no mesmo dia.

## Regras que a ferramenta respeita

- Fechamento/corte é **notícia ruim**, nunca “novidade”.
- Estabelecimento pequeno é contagem separada, fora do total e das vagas.
- Vaga sem número na fonte fica “não informado” — nunca estimar.
- Caso ainda não confirmado/autorizado não aparece: só entra o que já
  está no `dados.json` oficial.
- A ferramenta **não posta nada** e **não altera dados oficiais**.

## Limites honestos

- Sem internet, não lê os dados (dá para colar o JSON na página).
- O vídeo é só prévia visual, sem narração; o vídeo narrado oficial
  continua no fluxo da Muse.
- Se a conferência automática apontar divergência, não publicar sem
  corrigir os dados oficiais primeiro.

Arquivos: `emprego-no-brasil-ferramenta.html` (página) e
`emprego-ferramenta.js` (regras: validação, divisão da lista, legendas).
