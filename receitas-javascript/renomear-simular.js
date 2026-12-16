// Receita: renomear arquivos (só simula, não mexe em nada)
const arquivos = ["foto1.jpg", "foto2.jpg"]; const PREFIXO = "memorial-"; // AJUSTE AQUI
arquivos.forEach(a => console.log(`${a} -> ${PREFIXO}${a}`));
console.log("Simulação: nenhum arquivo foi mexido.");
