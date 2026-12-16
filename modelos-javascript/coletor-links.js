// Coletor de links em JavaScript (Node 18+)
// AJUSTE AQUI
const ENDERECO = "https://matheusfs92.github.io/fabrica-de-scripts/";

function linksDoHtml(html, base) {
  const achados = [...html.matchAll(/href=["']([^"']+)["']/gi)].map(m => m[1]);
  return [...new Set(achados.map(h => { try { return new URL(h, base).href; } catch { return h; } }))];
}
async function coletar() {
  if (process.argv.includes("--teste")) {
    console.log(linksDoHtml('<a href="a.html">A</a><a href="https://exemplo.com">E</a>', ENDERECO).join("\n"));
    return;
  }
  const html = await (await fetch(ENDERECO)).text();
  console.log(linksDoHtml(html, ENDERECO).join("\n"));
}
coletar().catch(e => { console.error("Erro:", e.message); process.exitCode = 1; });
