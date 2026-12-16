// Receita: avisar quando sair notícia com a palavra
const PALAVRA = "São Leopoldo"; // AJUSTE AQUI
const manchetes = ["Obra em São Leopoldo avança", "Tempo firme no RS"]; // troque pela leitura real
manchetes.filter(m => m.includes(PALAVRA)).forEach(m => console.log("🔔", m));
