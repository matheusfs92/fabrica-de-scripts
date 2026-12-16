// Receita: lembrete de conta
const CONTA = "internet"; const VENCE_DIA = 10; // AJUSTE AQUI
const hoje = new Date().getDate();
console.log(hoje >= VENCE_DIA - 2 ? `⚠️ Conta de ${CONTA} vence dia ${VENCE_DIA}!` : `Conta de ${CONTA} tranquila por enquanto.`);
