# 📱💻 Criador de Aplicativos

Página: https://matheusfs92.github.io/fabrica-de-scripts/criador-de-aplicativos.html

Assistente guiado, em português simples, para criar aplicativo para celular e
Windows só respondendo parâmetros: nome, descrição, ícone, cor, tipo
(lista, loja, notícias, dados/gráfico, memorial, formulário, calculadora,
chat simples, agenda), telas/abas, blocos (WhatsApp, Pix, mapa, vídeo),
tema claro/escuro, fonte, idioma, acessibilidade, offline e salvar no
aparelho. Prévia ao vivo em moldura de celular e janela de Windows.

## O que sai pronto

Baixa um pacote `.zip` com aplicativo web instalável (PWA) de verdade:

- `index.html` — o aplicativo
- `manifest.json` — nome, ícone e cor para instalar
- `sw.js` — funcionamento sem internet
- `icone.svg` — ícone
- `README.md` — como usar
- `empacotar-windows.md` — virar programa de Windows (Electron/Tauri)
- `empacotar-celular.md` — virar aplicativo de celular (Capacitor/PWABuilder)

Publicando os arquivos numa hospedagem (GitHub Pages, por exemplo), o
aplicativo instala na tela inicial do celular e no Windows pelo navegador.

## Limites honestos

- Não compila `.exe` nem `.apk` no navegador: isso é o passo seguinte,
  explicado nos arquivos de empacotar.
- Notificação com o aplicativo fechado precisa de servidor.
- Formulário sem serviço por trás não guarda mensagens.
- Projeto salvo fica naquele navegador; baixe o `.zip` para guardar de verdade.
