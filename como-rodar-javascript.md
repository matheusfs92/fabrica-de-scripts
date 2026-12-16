# Como rodar JavaScript

## No navegador (mais fácil)
Abra uma página qualquer, aperte F12, aba Console, cole o código e Enter.
Para página sua, coloque o código entre `<script>` e `</script>` no HTML.

## No Windows com Node
Instale o Node em nodejs.org, salve o arquivo como `meu-script.js` e rode
no terminal: `node meu-script.js`.

## No Android com Termux
`pkg install nodejs` e depois `node meu-script.js`. Cuidado com bateria se
for vigia rodando o tempo todo; prefira GitHub Actions para agendar.

## Agendar sozinho
GitHub Actions com `actions/setup-node` e cron, igual aos vigias Python.
Senha e chave nunca no código: use Secrets do GitHub.
