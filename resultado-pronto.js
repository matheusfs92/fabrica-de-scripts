/* Resultado pronto — painel compartilhado dos criadores da Fábrica.
   Mostra o resultado antes de baixar, com os dados da pessoa, posts prontos,
   imagem/vídeo de prévia, qualidade com conserto, compartilhar e versões.
   Tudo roda no navegador; nada sai do aparelho. */
(function(){
"use strict";
var cfg=window.RESULTADO_PRONTO||{};
var tipo=cfg.tipo||"criador";
var rotuloTipo={script:"script",site:"site",aplicativo:"aplicativo"}[tipo]||"projeto";
var chave="resultado-pronto:"+tipo;
function $(id){return document.getElementById(id)}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function campo(id){var e=$(id);return e?String(e.value||"").trim():""}
function tituloDoCriador(){
  return campo("nomeSite")||campo("nome")||campo("pedido")||"Meu "+rotuloTipo;
}
function descricaoDoCriador(){
  return campo("descricaoSite")||campo("descricao")||campo("alvo")||"";
}
var estado={nome:"Matheus",cidade:"São Leopoldo/RS",tema:"",titulo:"",descricao:"",cor:"#0f766e",chamada:"Confira e compartilhe!"};
try{var salvo=JSON.parse(localStorage.getItem(chave+":dados")||"null");if(salvo)Object.assign(estado,salvo)}catch(e){}
if(!estado.titulo)estado.titulo=tituloDoCriador();
if(!estado.descricao)estado.descricao=descricaoDoCriador();
if(!estado.tema)estado.tema="emprego e economia no Brasil";
/* Compartilhar por link: #resultado=... restaura os dados da prévia */
try{
  var m=location.hash.match(/resultado=([A-Za-z0-9\-_]+)/);
  if(m){var json=decodeURIComponent(escape(atob(m[1].replace(/-/g,"+").replace(/_/g,"/"))));Object.assign(estado,JSON.parse(json));}
}catch(e){}

var css=document.createElement("style");
css.textContent=[
".rp{margin-top:14px;background:var(--painel,#fff);color:var(--texto,#17202b);border:1px solid var(--linha,#dde3ea);border-radius:16px;box-shadow:var(--sombra,0 10px 28px rgba(16,24,40,.06));padding:18px}",
".rp h2{font-size:1.15rem;margin:0 0 6px}.rp h3{font-size:1rem;margin:16px 0 8px}.rp p{margin:6px 0}",
".rp .suave{color:var(--suave,#5b6877)}",
".rp .grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px}",
".rp label{display:block;font-weight:650;font-size:.92rem;margin:8px 0 4px}",
".rp input,.rp textarea{width:100%;box-sizing:border-box;font:inherit;color:inherit;background:var(--painel2,#eef1f5);border:1px solid var(--linha,#dde3ea);border-radius:10px;padding:10px}",
".rp input[type=color]{height:44px;padding:4px}",
".rp .acoes{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}",
".rp button{font:inherit;font-weight:700;border:1px solid var(--linha,#dde3ea);background:var(--painel2,#eef1f5);color:inherit;border-radius:999px;padding:10px 14px;cursor:pointer;min-height:44px}",
".rp button.principal{background:#f5c518;color:#17202b;border-color:#e3b505}",
".rp .antesdepois{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:640px){.rp .antesdepois{grid-template-columns:1fr}}",
".rp .cartao{border:1px solid var(--linha,#dde3ea);border-radius:16px;overflow:hidden;background:var(--painel,#fff)}",
".rp .cartao .topo{padding:22px 18px;color:#fff;background:linear-gradient(135deg,var(--rpcor,#0f766e),#123)}",
".rp .cartao.antes .topo{background:linear-gradient(135deg,#8a94a3,#5b6877)}",
".rp .cartao .topo b{font-size:1.35rem;line-height:1.15;display:block;overflow-wrap:anywhere}",
".rp .cartao .corpo{padding:14px 18px}.rp .selo{display:inline-block;background:rgba(255,255,255,.2);border-radius:999px;padding:2px 10px;font-size:.8rem;font-weight:700;margin-bottom:8px}",
".rp .posts{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}",
".rp .post{border:1px solid var(--linha,#dde3ea);border-radius:14px;padding:14px;background:var(--painel,#fff);white-space:pre-wrap;overflow-wrap:anywhere}",
".rp .post b{display:block;margin-bottom:8px}.rp .post small{color:var(--suave,#5b6877)}",
".rp .nota{font-size:1.6rem;font-weight:850}.rp ul{margin:8px 0;padding-left:20px}",
".rp canvas{max-width:100%;height:auto;border-radius:14px;border:1px solid var(--linha,#dde3ea)}",
".rp .versao{display:flex;flex-wrap:wrap;gap:8px;align-items:center;border:1px solid var(--linha,#dde3ea);border-radius:12px;padding:10px;margin-top:8px}",
".rp .versao span{margin-right:auto}.rp .msg{font-weight:700}"
].join("\n");
document.head.appendChild(css);

var sec=document.createElement("section");
sec.className="rp";sec.id="resultadoPronto";
sec.innerHTML=
'<h2>🎁 Resultado pronto — vê antes de baixar</h2>'+
'<p class="suave">Mexeu, mudou na hora. A prévia usa os teus dados (editáveis) e já sai como imagem, post, resumo e vídeo curto. Nada sai do aparelho.</p>'+
'<div class="grade">'+
'<div><label for="rpNome">Teu nome</label><input id="rpNome"></div>'+
'<div><label for="rpCidade">Cidade</label><input id="rpCidade"></div>'+
'<div><label for="rpTema">Tema</label><input id="rpTema"></div>'+
'<div><label for="rpCor">Cor principal</label><input id="rpCor" type="color"></div>'+
'</div>'+
'<label for="rpTitulo">Título do resultado</label><input id="rpTitulo">'+
'<label for="rpDescricao">Descrição</label><textarea id="rpDescricao" rows="2"></textarea>'+
'<label for="rpChamada">Chamada final</label><input id="rpChamada">'+

'<h3>Antes e depois</h3><div class="antesdepois">'+
'<div class="cartao antes"><div class="topo"><span class="selo">ANTES · genérico</span><b>Meu '+esc(rotuloTipo)+'</b></div><div class="corpo"><p>Texto de exemplo, sem nome, sem cidade e sem chamada.</p><p class="suave">Produto 1 · R$ 00,00</p></div></div>'+
'<div class="cartao" id="rpCartao"><div class="topo" id="rpTopo"><span class="selo">DEPOIS · com teus dados</span><b id="rpCartaoTitulo"></b></div><div class="corpo"><p id="rpCartaoDesc"></p><p><b id="rpCartaoChamada"></b></p><p class="suave" id="rpCartaoAssinatura"></p></div></div>'+
'</div>'+

'<h3>Post pronto — Facebook, X e Instagram lado a lado</h3><div class="posts">'+
'<div class="post"><b>📘 Facebook</b><span id="rpPostFb"></span></div>'+
'<div class="post"><b>𝕏 X <small id="rpContaX"></small></b><span id="rpPostX"></span></div>'+
'<div class="post"><b>📸 Instagram</b><span id="rpPostIg"></span></div>'+
'</div>'+

'<h3>Qualidade do resultado</h3><p><span class="nota" id="rpNota">–</span> / 100</p><ul id="rpCheck"></ul>'+
'<div class="acoes"><button type="button" class="principal" id="rpArrumar">🛠️ Arrumar pra mim</button></div>'+

'<h3>Baixar e compartilhar o resultado</h3><div class="acoes">'+
'<button type="button" class="principal" id="rpBaixarPng">⬇ Imagem PNG</button>'+
'<button type="button" id="rpBaixarTxt">⬇ Posts + resumo (.txt)</button>'+
'<button type="button" id="rpBaixarJson">⬇ Dados (.json)</button>'+
'<button type="button" id="rpVideo">🎬 Vídeo de prévia (4s)</button>'+
'<button type="button" id="rpCompartilhar">🔗 Compartilhar prévia</button>'+
'</div><p class="suave">O vídeo é gravado aqui no navegador (WebM). Se o navegador não gravar vídeo, a animação roda na tela e tu baixas a imagem.</p>'+
'<div id="rpVideoBox"></div>'+

'<h3>Versões salvas</h3><p class="suave">Guarda como está agora e volta quando quiseres. Fica só neste aparelho.</p>'+
'<div class="acoes"><button type="button" id="rpSalvarVersao">💾 Salvar esta versão</button></div><div id="rpVersoes"></div>'+
'<p class="msg" id="rpMsg" role="status"></p>';

var main=document.querySelector("main")||document.body;
main.appendChild(sec);

function msg(t){$("rpMsg").textContent=t}
function posts(){
  var base=estado.titulo+"\n\n"+estado.descricao+"\n\n"+estado.chamada+"\n— "+estado.nome+", "+estado.cidade;
  var x=(estado.titulo+" — "+estado.descricao+" "+estado.chamada);
  if(x.length>280)x=x.slice(0,277).trim()+"…";
  var tags="#"+estado.tema.replace(/[^A-Za-zÀ-ÿ0-9 ]/g,"").trim().split(/\s+/).slice(0,3).join(" #");
  return{fb:base,x:x,ig:base+"\n\n"+tags};
}
function qualidade(){
  var itens=[
    ["Tem título claro",estado.titulo.trim().length>=4],
    ["Tem descrição que explica",estado.descricao.trim().length>=20],
    ["Tem teu nome",!!estado.nome.trim()],
    ["Tem cidade",!!estado.cidade.trim()],
    ["Tem tema definido",!!estado.tema.trim()],
    ["Tem chamada final",estado.chamada.trim().length>=5],
    ["Post do X cabe em 280",posts().x.length<=280],
    ["Sem texto de exemplo",!/produto 1|r\$ 00|exemplo\.com|lorem/i.test(estado.titulo+" "+estado.descricao)]
  ];
  var nota=Math.round(itens.filter(function(i){return i[1]}).length/itens.length*100);
  return{itens:itens,nota:nota};
}
function desenhar(){
  $("rpNome").value=estado.nome;$("rpCidade").value=estado.cidade;$("rpTema").value=estado.tema;
  $("rpTitulo").value=estado.titulo;$("rpDescricao").value=estado.descricao;$("rpChamada").value=estado.chamada;
  $("rpCor").value=/^#[0-9a-f]{6}$/i.test(estado.cor)?estado.cor:"#0f766e";
  $("rpTopo").style.background="linear-gradient(135deg,"+estado.cor+",#101820)";
  $("rpCartaoTitulo").textContent=estado.titulo||"Sem título";
  $("rpCartaoDesc").textContent=estado.descricao||"Sem descrição ainda.";
  $("rpCartaoChamada").textContent=estado.chamada;
  $("rpCartaoAssinatura").textContent=estado.nome+" · "+estado.cidade+" · "+estado.tema;
  var p=posts();
  $("rpPostFb").textContent=p.fb;$("rpPostX").textContent=p.x;$("rpPostIg").textContent=p.ig;
  $("rpContaX").textContent="("+p.x.length+"/280)";
  var q=qualidade();
  $("rpNota").textContent=q.nota;
  $("rpCheck").innerHTML=q.itens.map(function(i){return "<li>"+(i[1]?"✅":"⬜")+" "+esc(i[0])+"</li>"}).join("");
  try{localStorage.setItem(chave+":dados",JSON.stringify(estado))}catch(e){}
}
["rpNome:nome","rpCidade:cidade","rpTema:tema","rpTitulo:titulo","rpDescricao:descricao","rpChamada:chamada","rpCor:cor"].forEach(function(par){
  var p=par.split(":");
  $(p[0]).addEventListener("input",function(){estado[p[1]]=this.value;desenharSemFoco(p[0])});
});
function desenharSemFoco(id){
  var ativo=document.activeElement,valor=ativo&&ativo.value,inicio=ativo&&ativo.selectionStart;
  desenhar();
  if(ativo&&ativo.id===id){ativo.focus();try{ativo.setSelectionRange(inicio,inicio)}catch(e){} if(valor!==undefined)ativo.value=valor;}
}
/* Mexer no criador atualiza a prévia, sem apagar o que a pessoa editou aqui */
document.addEventListener("input",function(e){
  if(e.target.closest&&e.target.closest("#resultadoPronto"))return;
  var t=tituloDoCriador(),d=descricaoDoCriador();
  if(t&&!/^meu[ _]/i.test(t))estado.titulo=t.replace(/_/g," ");
  if(d)estado.descricao=d;
  desenhar();
});

$("rpArrumar").onclick=function(){
  if(!estado.nome.trim())estado.nome="Matheus";
  if(!estado.cidade.trim())estado.cidade="São Leopoldo/RS";
  if(!estado.tema.trim())estado.tema="emprego e economia no Brasil";
  if(estado.titulo.trim().length<4)estado.titulo=tituloDoCriador();
  estado.titulo=estado.titulo.replace(/_/g," ").trim();
  estado.titulo=estado.titulo.charAt(0).toUpperCase()+estado.titulo.slice(1);
  if(estado.descricao.trim().length<20)estado.descricao="Resultado feito por "+estado.nome+", de "+estado.cidade+", sobre "+estado.tema+". Veja, compartilhe e acompanhe as atualizações.";
  if(estado.chamada.trim().length<5)estado.chamada="Confira e compartilhe!";
  desenhar();msg("Pronto! Arrumei nome, cidade, tema, título, descrição e chamada. Nota agora: "+qualidade().nota+"/100.");
};

function baixar(nome,blob){
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=nome;
  document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800);
}
function quebrar(ctx,texto,x,y,largura,altura,maxLinhas){
  var palavras=String(texto).split(/\s+/),linha="",linhas=0;
  for(var i=0;i<palavras.length;i++){
    var teste=linha?linha+" "+palavras[i]:palavras[i];
    if(ctx.measureText(teste).width>largura&&linha){
      ctx.fillText(linha,x,y);y+=altura;linhas++;linha=palavras[i];
      if(linhas>=maxLinhas-1){ctx.fillText(linha.slice(0,60)+"…",x,y);return y+altura}
    }else linha=teste;
  }
  if(linha)ctx.fillText(linha,x,y);
  return y+altura;
}
function desenharCanvas(ctx,W,H,progresso){
  var g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,estado.cor);g.addColorStop(1,"#101820");
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle="rgba(255,255,255,.16)";ctx.beginPath();ctx.arc(W*.88,H*.12,150*(progresso||1),0,7);ctx.fill();
  ctx.fillStyle="#fff";ctx.textBaseline="top";
  ctx.font="700 34px system-ui,sans-serif";ctx.fillText(estado.tema.slice(0,42).toUpperCase(),64,64);
  ctx.font="850 76px system-ui,sans-serif";
  var y=quebrar(ctx,estado.titulo,64,150,W-128,88,4);
  ctx.font="400 40px system-ui,sans-serif";
  y=quebrar(ctx,estado.descricao,64,y+24,W-128,52,5);
  ctx.font="800 44px system-ui,sans-serif";ctx.fillText(estado.chamada.slice(0,44),64,H-190);
  ctx.font="400 36px system-ui,sans-serif";ctx.fillText(estado.nome+" · "+estado.cidade,64,H-120);
}
function canvasImagem(){
  var c=document.createElement("canvas");c.width=1080;c.height=1080;
  desenharCanvas(c.getContext("2d"),1080,1080,1);return c;
}
$("rpBaixarPng").onclick=function(){canvasImagem().toBlob(function(b){baixar("resultado-pronto.png",b);msg("Imagem baixada, pronta pra postar.")},"image/png")};
$("rpBaixarTxt").onclick=function(){
  var p=posts(),texto="RESULTADO PRONTO\n"+estado.titulo+"\n"+estado.descricao+"\n"+estado.nome+" · "+estado.cidade+" · "+estado.tema+"\n\nFACEBOOK\n"+p.fb+"\n\nX ("+p.x.length+"/280)\n"+p.x+"\n\nINSTAGRAM\n"+p.ig+"\n\nRESUMO\n"+estado.chamada+"\n";
  baixar("resultado-pronto.txt",new Blob([texto],{type:"text/plain;charset=utf-8"}));msg("Posts e resumo baixados.");
};
$("rpBaixarJson").onclick=function(){
  baixar("resultado-pronto.json",new Blob([JSON.stringify({tipo:tipo,dados:estado,posts:posts(),qualidade:qualidade().nota},null,2)],{type:"application/json"}));
  msg("Dados baixados em JSON.");
};
$("rpCompartilhar").onclick=function(){
  var codigo=btoa(unescape(encodeURIComponent(JSON.stringify(estado)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  var link=location.origin+location.pathname+"#resultado="+codigo;
  function copiar(){if(navigator.clipboard)navigator.clipboard.writeText(link).then(function(){msg("Link da prévia copiado. Quem abrir vê este resultado.")},function(){msg(link)});else msg(link)}
  if(navigator.share){navigator.share({title:estado.titulo,text:posts().fb,url:link}).then(function(){msg("Prévia compartilhada.")},copiar)}
  else copiar();
};
$("rpVideo").onclick=function(){
  var box=$("rpVideoBox");box.innerHTML="";
  var c=document.createElement("canvas");c.width=720;c.height=720;box.appendChild(c);
  var ctx=c.getContext("2d"),inicio=performance.now(),gravador=null,pedacos=[];
  var podeGravar=!!(c.captureStream&&window.MediaRecorder);
  if(podeGravar){
    try{gravador=new MediaRecorder(c.captureStream(30),{mimeType:"video/webm"});
      gravador.ondataavailable=function(e){if(e.data.size)pedacos.push(e.data)};
      gravador.onstop=function(){
        var blob=new Blob(pedacos,{type:"video/webm"});
        var v=document.createElement("video");v.controls=true;v.src=URL.createObjectURL(blob);v.style.maxWidth="100%";
        box.appendChild(v);baixar("previa-resultado.webm",blob);msg("Vídeo de prévia gravado e baixado (WebM).");
      };gravador.start();
    }catch(e){podeGravar=false}
  }
  if(!podeGravar)msg("Este navegador não grava vídeo aqui; a animação roda na tela e a imagem PNG sai pronta.");
  (function quadro(agora){
    var t=Math.min(1,(agora-inicio)/4000);
    desenharCanvas(ctx,720,720,.4+.6*t);
    ctx.fillStyle="rgba(255,255,255,.85)";ctx.fillRect(64,664,592*t,10);
    if(t<1)requestAnimationFrame(quadro);
    else if(gravador&&gravador.state!=="inactive")gravador.stop();
  })(inicio);
};

/* Versões: guarda dados da prévia + campos do criador (nunca senha/token) */
function camposDoCriador(){
  var dados={};
  document.querySelectorAll("input,textarea,select").forEach(function(e){
    if(!e.id||e.closest("#resultadoPronto"))return;
    if(/token|senha|password|secret/i.test(e.id)||e.type==="password")return;
    dados[e.id]=e.type==="checkbox"?e.checked:e.value;
  });
  return dados;
}
function versoes(){try{return JSON.parse(localStorage.getItem(chave+":versoes")||"[]")}catch(e){return[]}}
function listarVersoes(){
  var lista=versoes(),box=$("rpVersoes");
  if(!lista.length){box.innerHTML='<p class="suave">Nenhuma versão salva ainda.</p>';return}
  box.innerHTML="";
  lista.forEach(function(v,i){
    var d=document.createElement("div");d.className="versao";
    d.innerHTML="<span><b>"+esc(v.nome)+"</b><br><small>"+esc(v.quando)+"</small></span>";
    var voltar=document.createElement("button");voltar.type="button";voltar.textContent="↩ Voltar pra esta";
    voltar.onclick=function(){
      Object.assign(estado,v.dados);
      Object.keys(v.campos||{}).forEach(function(id){var e=$(id);if(!e)return;
        if(e.type==="checkbox")e.checked=!!v.campos[id];else e.value=v.campos[id];
        e.dispatchEvent(new Event("input",{bubbles:true}));e.dispatchEvent(new Event("change",{bubbles:true}));});
      desenhar();msg("Voltei pra versão “"+v.nome+"”.");
    };
    var apagar=document.createElement("button");apagar.type="button";apagar.textContent="Apagar";
    apagar.onclick=function(){var l=versoes();l.splice(i,1);localStorage.setItem(chave+":versoes",JSON.stringify(l));listarVersoes()};
    d.appendChild(voltar);d.appendChild(apagar);box.appendChild(d);
  });
}
$("rpSalvarVersao").onclick=function(){
  var lista=versoes();
  lista.unshift({nome:estado.titulo||("Versão "+(lista.length+1)),quando:new Date().toLocaleString("pt-BR"),dados:Object.assign({},estado),campos:camposDoCriador()});
  try{localStorage.setItem(chave+":versoes",JSON.stringify(lista.slice(0,20)));msg("Versão salva neste aparelho.");}
  catch(e){msg("Não coube salvar mais versões neste aparelho. Apaga uma antiga.")}
  listarVersoes();
};
desenhar();listarVersoes();
window.__resultadoPronto={estado:function(){return Object.assign({},estado)},posts:posts,qualidade:qualidade};
})();
