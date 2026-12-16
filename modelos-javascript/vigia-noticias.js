// Vigia de notícias em JavaScript (Node 18+ ou navegador com fetch)
// AJUSTE AQUI
const PALAVRA = "emprego";
const ENDERECO_RSS = "https://news.google.com/rss/search?q=emprego&hl=pt-BR&gl=BR&ceid=BR:pt-419";

function titulosDoRss(xml) {
  return [...xml.matchAll(/<title>(.*?)<\/title>/gs)]
    .map(m => m[1].replace(/<!\[CDATA\[|\]\]>/g, "").trim())
    .filter(Boolean);
}
async function vigiar() {
  if (process.argv.includes("--teste")) {
    const exemplo = "<rss><channel><title>Emprego sobe</title><title>Outra</title></channel></rss>";
    console.log(titulosDoRss(exemplo).filter(t => t.toLowerCase().includes(PALAVRA)));
    return;
  }
  const resposta = await fetch(ENDERECO_RSS);
  const xml = await resposta.text();
  const achados = titulosDoRss(xml).filter(t => t.toLowerCase().includes(PALAVRA.toLowerCase()));
  console.log(achados.length ? achados.join("\n") : "Nada novo com essa palavra.");
}
vigiar().catch(e => { console.error("Erro:", e.message); process.exitCode = 1; });
