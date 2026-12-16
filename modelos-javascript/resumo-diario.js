// Resumo diário em JavaScript
// AJUSTE AQUI
const NOME = "Matheus";
const TAREFAS = ["conferir vigias", "olhar comentários", "postar atualização se houver"];

const hoje = new Date().toLocaleDateString("pt-BR");
console.log(`Bom dia, ${NOME}! Hoje é ${hoje}.`);
TAREFAS.forEach((t, i) => console.log(`${i + 1}. ${t}`));
