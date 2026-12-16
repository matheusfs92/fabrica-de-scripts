// Vigia de preço em JavaScript
// AJUSTE AQUI
const PRODUTO = "arroz 5kg";
const PRECO_ANTES = 25.90;
const PRECO_AGORA = 21.90; // troque pelo preço lido da página/loja
const LIMITE_PORCENTO = 10;

function variacao(antes, agora) { return ((agora - antes) / antes) * 100; }
const v = variacao(PRECO_ANTES, PRECO_AGORA);
console.log(`${PRODUTO}: de R$ ${PRECO_ANTES.toFixed(2)} para R$ ${PRECO_AGORA.toFixed(2)} (${v.toFixed(1)}%)`);
console.log(Math.abs(v) >= LIMITE_PORCENTO ? "⚠️ Mudou além do limite!" : "Mudança pequena.");
