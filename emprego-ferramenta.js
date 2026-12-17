/* Emprego no Brasil — ferramenta dos criadores
   Gera, no navegador, imagens (resumo + 4 partes), legendas e checklist
   a partir do dados.json oficial. Não posta nada e não altera dados.
   Regra do Matheus: lista sempre em 30px; item longo quebra de linha,
   a imagem cresce — a letra nunca encolhe. */
(function (global) {
  "use strict";
  var FONTE_LISTA_PX = 30;
  var PARTES = 4; // Matheus, 17/12/2026: 4 partes (em 3 ficava muito longa)
  var URL_DADOS = "https://matheusfs92.github.io/emprego-no-brasil/dados.json";
  var URL_SITE = "matheusfs92.github.io/emprego-no-brasil";

  function fmt(n) {
    if (n === null || n === undefined || isNaN(Number(n))) return "não informado";
    return Number(n).toLocaleString("pt-BR");
  }
  function dataBR(iso) {
    if (!iso) return "data não informada";
    var p = String(iso).slice(0, 10).split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : String(iso);
  }
  function mesBR(mes) {
    var nomes = ["janeiro","fevereiro","março","abril","maio","junho","julho",
      "agosto","setembro","outubro","novembro","dezembro"];
    var p = String(mes || "").split("-");
    if (p.length !== 2) return String(mes || "");
    return (nomes[Number(p[1]) - 1] || p[1]) + "/" + p[0];
  }
  function vagasCurto(v) {
    var s = String(v == null ? "" : v).trim();
    if (!s || /^n[ãa]o informado/i.test(s)) return "vagas não informadas";
    s = s.split("(")[0].trim();
    return s + " vagas";
  }
  function vagasImagem(v) {
    var s = String(v == null ? "" : v).trim();
    if (!s || s === "não informado") return "n/inf.";
    if (/^\d{4,}$/.test(s)) return Number(s).toLocaleString("pt-BR");
    return s;
  }
  function linhaEmpresa(e) {
    /* mesmo formato da imagem atual: "1 Grupo Bimbo — Guarapuava/PR — 100+" */
    return e.n + " " + e.empresa + " — " + e.cidade_uf + " — " + vagasImagem(e.vagas);
  }

  function validar(d) {
    var avisos = [], ok = [];
    if (!d || typeof d !== "object") return { ok: [], avisos: ["Dados vazios ou inválidos."] };
    var lista = Array.isArray(d.empresas) ? d.empresas : [];
    if (d.total_empresas === lista.length) ok.push("Total de empresas bate com a lista: " + lista.length + ".");
    else avisos.push("Total (" + d.total_empresas + ") não bate com a lista (" + lista.length + "). Não publicar sem conferir.");
    var estados = d.empresas_por_estado || {};
    var soma = Object.keys(estados).reduce(function (a, k) { return a + Number(estados[k] || 0); }, 0);
    if (soma === d.total_empresas) ok.push("Empresas por estado somam " + soma + ", igual ao total.");
    else avisos.push("Empresas por estado somam " + soma + ", diferente do total " + d.total_empresas + ".");
    var est = (d.estabelecimentos_fechados || {}).total;
    if (typeof est === "number") ok.push("Estabelecimentos separados: " + est + " (fora do total de empresas e das vagas).");
    else avisos.push("Total de estabelecimentos não encontrado nos dados.");
    if (d.atualizado_em) ok.push("Dados atualizados em " + dataBR(d.atualizado_em) + ".");
    else avisos.push("Campo atualizado_em ausente.");
    var vistos = {}, dup = [];
    lista.forEach(function (e) {
      var chave = (e.empresa + "|" + e.cidade_uf).toLowerCase();
      if (vistos[chave]) dup.push(e.empresa + " (" + e.cidade_uf + ")");
      vistos[chave] = true;
    });
    if (dup.length) avisos.push("Possível duplicado: " + dup.join("; ") + ".");
    else ok.push("Nenhum duplicado empresa+cidade na lista.");
    return { ok: ok, avisos: avisos };
  }

  function dividirLista(lista) {
    // 4 partes equilibrando a altura: parte 1 (CAGED+resumo) e parte 4
    // (servicos+conclusao) recebem menos itens. 67 -> 12/21/21/13.
    // Mesmos pesos do gerador Python (gerador-imagens/gerar_imagens.py).
    var n = lista.length, pesos = [0.18, 0.31, 0.31, 0.20];
    var fatias = [], inicio = 0, acumulado = 0;
    for (var i = 0; i < 3; i++) {
      acumulado += Math.max(1, Math.round(n * pesos[i]));
      var corte = Math.min(acumulado, n);
      fatias.push(lista.slice(inicio, corte));
      inicio = corte;
    }
    fatias.push(lista.slice(inicio));
    return fatias;
  }

  function ultimas(d, qtd) {
    var lista = Array.isArray(d.empresas) ? d.empresas : [];
    return lista.slice(-(qtd || 5)).reverse();
  }

  function gerarLegendas(d, opcoes) {
    opcoes = opcoes || {};
    var total = d.total_empresas, vagas = fmt(d.vagas_afetadas_aprox);
    var est = (d.estabelecimentos_fechados || {}).total;
    var caged = d.caged || {};
    var manchete = opcoes.manchete ||
      ("Notícia ruim para o trabalhador: já são " + total +
       " empresas fechando ou cortando vagas no Brasil, com cerca de " +
       vagas + " vagas afetadas.");
    var pergunta = opcoes.pergunta ||
      "Na tua cidade, alguma empresa fechou ou cortou vaga nos últimos meses?";
    var novas = ultimas(d, 3).map(function (e) {
      return "• " + e.empresa + " (" + e.cidade_uf + ") — " + vagasCurto(e.vagas);
    }).join("\n");
    var facebook = manchete + "\n\n" +
      "Últimos casos da lista:\n" + novas + "\n\n" +
      "Além das empresas, são " + est + " pequenos estabelecimentos fechados, contados separados.\n" +
      "Novo CAGED de " + mesBR(caged.mes) + ": saldo de " + fmt(caged.saldo) +
      " vagas formais no mês.\n\n" + pergunta + "\n\n" +
      "Dados completos e fontes: " + URL_SITE;
    var instagram = manchete + "\n\n" + pergunta + "\n\n" +
      "Lista completa, mapa e fontes no link da bio.\n" +
      "#emprego #trabalho #brasil #caged #empresas";
    var x = total + " empresas fechando ou cortando vagas no Brasil, ~" + vagas +
      " vagas afetadas. Lista completa e fontes: " + URL_SITE;
    if (x.length > 280) x = x.slice(0, 277) + "…";
    return { facebook: facebook, x: x, instagram: instagram,
             manchete: manchete, pergunta: pergunta };
  }

  /* Capa pronta automática: toda atualização já sai com capa por script,
     nos 4 tamanhos, com total/vagas/data do dados.json. Sem gastar crédito. */
  var CAPAS = [
    { id: "cvCapaVideo", nome: "capa-video-1280x720.png", rotulo: "Vídeo / YouTube", largura: 1280, altura: 720 },
    { id: "cvCapaStory", nome: "capa-story-1080x1920.png", rotulo: "Story / Reels / Shorts", largura: 1080, altura: 1920 },
    { id: "cvCapaPost", nome: "capa-post-1080x1080.png", rotulo: "Post quadrado", largura: 1080, altura: 1080 },
    { id: "cvCapaSocial", nome: "capa-facebook-x-1200x630.png", rotulo: "Facebook / X", largura: 1200, altura: 630 }
  ];
  function gerarTextoCapa(d) {
    var est = (d.estabelecimentos_fechados || {}).total;
    return {
      selo: "EMPREGO NO BRASIL",
      titulo: d.total_empresas + " empresas fechando ou cortando vagas",
      apoio: "~" + fmt(d.vagas_afetadas_aprox) + " vagas afetadas" +
        (typeof est === "number" ? " • +" + est + " estabelecimentos separados" : "") +
        " • Atualizado em " + dataBR(d.atualizado_em),
      assinatura: "Dados completos e fontes: " + URL_SITE
    };
  }

  var CHECKLIST = [
    "Fonte de cada caso novo conferida na matéria original",
    "Empresa nova não é duplicada (empresa + cidade) e é no Brasil",
    "Estabelecimento pequeno ficou na contagem separada",
    "Vagas sem número na fonte ficaram como “não informado” (nunca estimar)",
    "Totais conferidos: empresas, vagas, estados somando o total, data",
    "Imagens em 4 partes com lista em 30px, legíveis no celular",
    "Capa pronta automática conferida nos 4 tamanhos (vídeo, Story, post, Facebook/X)",
    "Legenda do X com até 280 caracteres",
    "Matheus autorizou publicar",
    "Publicar: Facebook, X, Instagram, YouTube (TikTok/Kwai ficam com o Matheus)",
    "Sites e dados.json sincronizados e verificados ao vivo com link novo (?v=)",
    "Fonte arquivada no arquivo de fontes no mesmo dia"
  ];

  var api = { FONTE_LISTA_PX: FONTE_LISTA_PX, PARTES: PARTES, URL_DADOS: URL_DADOS, URL_SITE: URL_SITE,
    fmt: fmt, dataBR: dataBR, mesBR: mesBR, vagasCurto: vagasCurto, vagasImagem: vagasImagem,
    linhaEmpresa: linhaEmpresa, validar: validar, dividirLista: dividirLista,
    ultimas: ultimas, gerarLegendas: gerarLegendas, CAPAS: CAPAS,
    gerarTextoCapa: gerarTextoCapa, CHECKLIST: CHECKLIST };
  global.EmpregoFerramenta = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
