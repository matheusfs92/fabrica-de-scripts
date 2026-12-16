# 📱💻 Criador de Aplicativos Profissional

Página: https://matheusfs92.github.io/fabrica-de-scripts/criador-de-aplicativos.html

Página só para criar aplicativos, completa e profissional, em português simples:

- **💬 Conversar para criar** — assistente amigável que pergunta, sugere ideias
  e monta os parâmetros a partir das respostas. É assistente **por regras e
  modelos no navegador**, não IA na nuvem: nada sai do aparelho. Desenvolve
  livremente aplicativos legítimos; não ajuda a burlar login/paywall, roubar
  dados, criar malware/spam nem executar código perigoso.
- **12 modelos completos** — lista, loja, notícias, dados, memorial,
  formulário, agenda, restaurante, igreja, currículo, calculadora e chat.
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
