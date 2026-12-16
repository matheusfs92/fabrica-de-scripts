// Legenda automática em JavaScript
// AJUSTE AQUI
const TITULO = "61 empresas fechando ou cortando vagas no Brasil";
const LINK = "matheusfs92.github.io/emprego-no-brasil";

const facebook = `${TITULO}\n\nDados completos e fontes: ${LINK}`;
let x = `${TITULO} — ${LINK}`;
if (x.length > 280) x = x.slice(0, 277) + "...";
console.log("Facebook:\n" + facebook);
console.log(`\nX (${x.length}/280):\n` + x);
