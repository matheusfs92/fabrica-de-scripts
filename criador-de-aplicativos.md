# 📱💻 Criador de Aplicativos Profissional

Página: https://matheusfs92.github.io/fabrica-de-scripts/criador-de-aplicativos.html

Página só para criar aplicativos, completa e profissional, em português simples:

- **💬 Conversar para criar** — assistente amigável que pergunta, sugere ideias
  e monta os parâmetros a partir das respostas. É assistente **por regras e
  modelos no navegador**, não IA na nuvem: nada sai do aparelho. Desenvolve
  livremente aplicativos legítimos; não ajuda a burlar login/paywall, roubar
  dados, criar malware/spam nem executar código perigoso.
- **24 modelos completos** — lista, loja, notícias, dados, memorial,
  formulário, agenda, restaurante, igreja, currículo, calculadora, chat,
  barbearia, escola, oficina, delivery, loja completa, agenda com horário,
  entrega/mapa, vídeo e música, jogo, dados ao vivo, assinatura e atendimento.
- **Editor visual de telas** — arrastar blocos, camadas, mostrar/ocultar,
  duplicar, grade de encaixe, desfazer/refazer (Ctrl+Z/Y) e propriedades.
- **Parâmetros avançados** — navegação inferior/superior/lateral, temas e
  fontes, splash, ícone SVG + PNG 512/192/180/32, busca/filtro, gráfico
  barras/linha/pizza, dados por JSON, login simulado (com aviso), permissões,
  notificações, offline, acessibilidade e idiomas.
- **Prévia** celular, tablet e Windows + **teste de qualidade** com nota e checklist.
- **Projetos** — salvar, abrir, duplicar, apagar, importar e exportar `.json`.
- **Publicar** — guia do GitHub Pages ou envio direto com token digitado na
  hora e nunca guardado.

## O que sai pronto

Pacote `.zip` com PWA instalável (`index.html`, `manifest.json`, `sw.js`,
ícones), código pronto em `electron/`, `tauri/` e `capacitor/`, `projeto.json`
para continuar editando e guias de cada caminho.

## IA local sem limite de uso (Ollama)

Caminho separado, no seu notebook: instale o Ollama (ollama.com) e baixe um
modelo que caiba na memória — ex.: `ollama run qwen3.5:4b` num notebook de
8 GB. Roda local, sem depender de nuvem. O assistente desta página continua
sendo por regras.

## Limites honestos

- Não compila `.exe` nem `.apk` no navegador: o PWA sai pronto e o pacote
  traz código e passo a passo para instalador e loja.
- Login simulado não é segurança de verdade.
- Notificação com o app fechado e formulário que guarda mensagens precisam
  de servidor.
- Projeto salvo fica naquele navegador; exporte o `.json`/`.zip` para guardar.

## As 12 ideias (16/12/2026)

1. **Começar conversando** — a conversa monta a primeira tela e aceita ajustes
   ("coloca banco de dados", "troca o nome para…", cor, letra grande).
2. **Modelos por profissão** — 16 modelos, com busca: loja, restaurante,
   barbearia/salão, escola/curso, oficina/serviços, delivery, igreja,
   currículo, memorial, notícias, agenda e mais.
3. **Desenhar arrastando** — arrastar com mouse ou dedo (alça ⠿), camadas,
   grade de encaixe, desfazer/refazer.
4. **Prévia** — celular, tablet, Windows e lado a lado.
5. **Banco de dados fácil** — bloco 🗄️ com campos próprios: cadastrar,
   buscar, apagar e exportar registros, salvos no aparelho sem servidor.
6. **Login e cadastro** simulados no aparelho, com sair — conta de verdade
   precisa de servidor.
7. **Notificação** — bloco 🔔, testar agora e aviso agendado com o app
   aberto; push com app fechado precisa de servidor.
8. **Publicar um toque** — cria o repositório público se não existir, liga o
   GitHub Pages e envia os arquivos; token digitado na hora, nunca guardado.
9. **Ícone e abertura** — prévia do ícone, baixar PNG 512, splash configurável.
10. **Meus aplicativos** — cartões com continuar, baixar app, duplicar e apagar.
11. **Teste de qualidade** — nota, checklist expandido e dica do que melhorar.
12. **Acessibilidade** — no app gerado e nesta página: letra grande, alto
    contraste, botões grandes e ouvir a tela/página.

## Novas 12 ideias (16/12/2026, segunda rodada)

1. **App por voz** — botão 🎙️ Falar usa o reconhecimento de voz do navegador
   quando existe; sem ele, digitar funciona igual.
2. **Foto/print de referência** — imagem de um app que você gostou fica no
   editor com transparência ajustável para olhar o estilo. Não é IA copiando
   o app e a foto não vai no aplicativo baixado.
3. **Loja completa** — bloco 🛍️ com carrinho, total, Pix, pedido no WhatsApp
   e estoque controlado no aparelho (linhas `Produto | preço | estoque`;
   link do bloco: `WhatsApp | chave Pix`).
4. **Agenda com horário** — bloco 📅: serviço, nome, dia e hora, confirmação
   pelo WhatsApp.
5. **Mapa e entrega** — bloco 🛵: taxa por bairro, endereço, total com
   entrega, rota no mapa e envio pelo WhatsApp.
6. **Vídeo e música** — bloco 🎬: playlist de YouTube, .mp3, .mp4 e imagem,
   um link por linha.
7. **Jogo simples** — bloco 🎮 personalizável: quiz, jogo da memória e
   caça-palavra.
8. **Dados ao vivo** — bloco 📡 lê um `dados.json` configurável, mostra o
   campo escolhido (ex.: `total_empresas`) e atualiza sozinho no intervalo
   definido, com hora da última atualização.
9. **Vários idiomas** — botão Português/English/Español no app gerado traduz
   a interface; o texto escrito por você continua como está.
10. **Assinatura mensal** — bloco ⭐ com planos, Pix e WhatsApp; pagamento e
    liberação de verdade precisam de servidor/serviço de pagamento.
11. **Chat com clientes** — bloco 🤝 com respostas prontas por palavra-chave,
    perguntas rápidas e botão para falar com pessoa no WhatsApp.
12. **Publicar na loja** — guia na página e no README do pacote: Google Play
    (conta US$ 25, .aab, ficha, privacidade, revisão/teste fechado) e
    Microsoft Store (conta, pacote, certificação). Loja não é obrigatória:
    o PWA instala direto, grátis e sem revisão.
