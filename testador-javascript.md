# 🧪 Testador de JavaScript

Confere se um código JavaScript está **escrito certo** antes de rodar — sem
executar o código. Igual ao [testador de Python](testador.md), só que para a
linguagem das páginas de site.

- **Página:**
  https://matheusfs92.github.io/fabrica-de-scripts/testador-javascript.html
  Cole o código, aperte **Testar**. Ela aponta a linha e explica em
  português simples, com sugestão de correção.

## O que ele confere

- **Erro de escrita** — faltou fechar chave `}`, parêntese `)` ou aspas,
  nome declarado duas vezes com `let`/`const`, `const` sem valor, `break`
  fora de repetição, nome começando com número, objeto sem vírgula.
- **Engano que o navegador aceita** — `=` dentro do `if` (comparar é
  `===`), `==`/`!=` que enganam, `return` fora de função, trocar valor de
  `const`, e costume de Python: `print()`, `True`/`False`/`None`, `elif`,
  `def`, `lista.length()`.
- **Trecho perigoso, para conferir antes de rodar** — `eval` e
  `new Function` (executam texto como código), `innerHTML` (pode injetar
  código na página), apagar elemento ou coisa guardada no navegador,
  senha/token/chave escritos no código, `fetch` para endereço de fora
  (mostra o endereço e avisa se manda dados), mudar de página sozinho,
  comando do sistema no Node.
- Código com `import`/`export` (módulo) e `await` no topo também é
  conferido, com aviso do que foi adaptado só para a conferência.

Tem botões de **exemplo certo**, **exemplo com erro** e **exemplo de engano
e perigo** para ver como ele responde.

## Segurança e limites honestos

- **Nada é executado.** O navegador só compila o código para conferir a
  escrita (lê e monta, sem rodar nenhuma linha) e passa as regras de
  aviso. Nada sai do aparelho.
- **Escrita certa não quer dizer script certo.** O código pode estar bem
  escrito e mesmo assim fazer a coisa errada (erro de lógica).
- Nunca rode código de desconhecido sem entender o que ele faz. Se tiver
  aviso de `eval`, apagar coisa, senha no código ou `fetch` para endereço
  estranho, pare e confira antes.

Não sabe o comando que quer? Veja o
[dicionário de JavaScript](dicionario-javascript.md). Senha fora do código:
[cofre de senhas](cofre-senhas.md).
