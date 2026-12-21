'use strict';
const $=id=>typeof document==='undefined'?null:document.getElementById(id);
const fmt=v=>(v<0?'-R$ ':'R$ ')+Math.abs(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const pct=v=>v.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+'%';
const PADRAO={preco:89.9,pecas:120,tecido:14,aviamento:6,embalagem:2.5,tempo:50,valorHora:18,perda:8,devolucao:6,freteVolta:14,anuncios:5,mlComissao:14,mlEnvio:8.15,mlFull:0.45,shopeeCopart:5,freteProprio:16,pagDireta:1.5,maquinaPreco:1326,maquinaMeses:36,manutMes:25,energiaPeca:0.18,fixoAluguel:0,fixoEnergia:90,fixoInternet:80,fixoEquipe:0,fixoContador:120,fixoSoftware:49,fixoMarketing:150,fixoOutros:60,regime:'simples',anexo:'I',rbt12:129456,dasMei:76,icms:12,comprasNotaPct:70,mono:0,margemReal:15,aliquotaManual:6,usarManual:false,envioML:'envios',envioShopee:'xpress',flex:50,diretaMix:20,metaMargem:20,metaLucro:15,metragem:0.35,largura:1.4,precoMetro:39.99,forroMetro:0.2,precoForro:24,bojo:3.5,elastico:1.2,linha:0.5,etiqueta:0.4,pesoPacote:0.3,distanciaKm:300,prazoDias:5,parcelaMes:0,capacidadeDia:12,pctRevendavel:70,comissaoDevolvida:50,tempoAtendimento:15};
let S={...PADRAO};
let CANAL_SEL=null, FATIA_SEL=null, EXEMPLO_ATIVO='biquini';
try{Object.assign(S,JSON.parse(localStorage.getItem('costuraMLShopeeV1')||'{}'))}catch(e){}
const num=id=>{const e=$(id);const v=e?parseFloat(String(e.value).replace(',','.')):S[id];return isFinite(v)?v:0};
function salvar(){Object.keys(PADRAO).forEach(k=>{const e=$(k);if(e)S[k]=e.type==='checkbox'?e.checked:(e.tagName==='SELECT'||isNaN(parseFloat(e.value))?e.value:parseFloat(e.value))});try{localStorage.setItem('costuraMLShopeeV1',JSON.stringify(S))}catch(e){}}
function preencher(){Object.keys(PADRAO).forEach(k=>{const e=$(k);if(!e)return;if(e.type==='checkbox')e.checked=!!S[k];else e.value=S[k]})}
const SIMPLES={I:[[180000,4,0],[360000,7.3,5940],[720000,9.5,13860],[1800000,10.7,22500],[3600000,14.3,87300],[4800000,19,378000]],II:[[180000,4.5,0],[360000,7.8,5940],[720000,10,13860],[1800000,11.2,22500],[3600000,14.7,85500],[4800000,30,720000]],III:[[180000,6,0],[360000,11.2,9360],[720000,13.5,17640],[1800000,16,35640],[3600000,21,125640],[4800000,33,648000]]};
function aliquotaSimples(anexo,rbt){const t=SIMPLES[anexo]||SIMPLES.I;let f=t[t.length-1];for(const x of t)if(rbt<=x[0]){f=x;break}return rbt<=0?t[0][1]:Math.max(0,(rbt*f[1]/100-f[2])/rbt*100)}
function faixaSimples(anexo,rbt){const t=SIMPLES[anexo]||SIMPLES.I;for(let i=0;i<t.length;i++)if(rbt<=t[i][0])return i+1;return t.length}
const NOMES={mei:'MEI',simples:'Simples Nacional',presumido:'Lucro Presumido',real:'Lucro Real simplificado'};
function impostoMes(receita,forcado){
 const regime=forcado||S.regime,compras=receita*Math.min(100,Math.max(0,S.comprasNotaPct))/100;
 let total=0,detalhe={},aviso='',rotulo=NOMES[regime];
 if(S.usarManual&&!forcado){total=receita*S.aliquotaManual/100;detalhe={'Alíquota manual':total};rotulo+=' (manual)'}
 else if(regime==='mei'){total=+S.dasMei;detalhe={'DAS mensal':total};if(receita*12>81000)aviso='Receita anual estimada acima de R$ 81 mil: MEI pode não caber.'}
 else if(regime==='simples'){const a=aliquotaSimples(S.anexo,S.rbt12);total=receita*a/100;detalhe={['DAS Anexo '+S.anexo+' faixa '+faixaSimples(S.anexo,S.rbt12)]:total};rotulo+=' · Anexo '+S.anexo;if(S.rbt12>3600000)aviso='Acima do sublimite de R$ 3,6 mi: ICMS/ISS podem sair do DAS.';if(S.rbt12>4800000)aviso='Acima de R$ 4,8 mi: Simples pode não caber.'}
 else if(regime==='presumido'){const pc=receita*(1-Math.min(100,S.mono)/100)*.0365,bIR=receita*.08,bCS=receita*.12,ir=bIR*.15+Math.max(0,bIR-20000)*.1,cs=bCS*.09,ic=Math.max(0,(receita-compras)*S.icms/100);detalhe={'PIS/Cofins 3,65%':pc,IRPJ:ir,CSLL:cs,'ICMS líquido':ic};total=pc+ir+cs+ic}
 else{const pc=Math.max(0,(receita-compras)*.0925),ic=Math.max(0,(receita-compras)*S.icms/100),lt=Math.max(0,receita*S.margemReal/100),ir=lt*.15+Math.max(0,lt-20000)*.1,cs=lt*.09;detalhe={'PIS/Cofins líquido':pc,'ICMS líquido':ic,IRPJ:ir,CSLL:cs};total=pc+ic+ir+cs}
 return{regime,rotulo,total,detalhe,aviso,efetiva:receita?total/receita*100:0};
}
const FIXOS=['fixoAluguel','fixoEnergia','fixoInternet','fixoEquipe','fixoContador','fixoSoftware','fixoMarketing','fixoOutros'];
const somaFixos=()=>FIXOS.reduce((t,k)=>t+(+S[k]||0),0);
function taxaShopee(preco){if(preco<9)return{pct:20,fixo:preco/2};if(preco<=79.99)return{pct:20,fixo:4.5};if(preco<=99.99)return{pct:14,fixo:16};if(preco<=199.99)return{pct:14,fixo:20};return{pct:14,fixo:26}}
function custoFixoML(preco){if(preco>=79)return 0;if(preco<12.5)return preco/2;if(preco<29)return 6.25;if(preco<50)return 6.5;return 6.75}
function envioCanal(canal,preco){
 const flex=S.flex/100;
 if(canal==='ml'){
  if(S.envioML==='envios')return{valor:S.mlEnvio,rotulo:'Mercado Envios (Coleta/Agência)'};
  if(S.envioML==='full')return{valor:S.mlEnvio+S.mlFull,rotulo:'Mercado Envios Full + armazenagem'};
  if(S.envioML==='flex')return{valor:S.freteProprio*flex+S.mlEnvio*(1-flex),rotulo:'Flex combinado'};
  if(S.envioML==='retirada')return{valor:0,rotulo:'Retirada/combinar'};
  return{valor:S.freteProprio+custoFixoML(preco),rotulo:'Envio próprio + custo fixo se < R$ 79'};
 }
 if(canal==='shopee'){
  if(S.envioShopee==='xpress')return{valor:0,rotulo:'Shopee Xpress (cupom da Shopee)'};
  if(S.envioShopee==='flex')return{valor:S.freteProprio*flex+S.shopeeCopart*(1-flex),rotulo:'Combinado loja/Shopee'};
  return{valor:S.freteProprio,rotulo:'Logística própria'};
 }
 return{valor:S.freteProprio,rotulo:'Motoboy/correio próprio'};
}
function conta(canal,op){
 salvar();const o=op||{},preco=o.preco!==undefined?o.preco:S.preco,pecas=o.pecas!==undefined?o.pecas:Math.max(1,S.pecas);
 const tecido=o.tecido!==undefined?o.tecido:S.tecido,avi=o.aviamento!==undefined?o.aviamento:S.aviamento,emb=o.embalagem!==undefined?o.embalagem:S.embalagem,tempo=o.tempo!==undefined?o.tempo:S.tempo;
 const material=tecido+avi,perda=material*S.perda/100,mao=tempo/60*S.valorHora;
 const maquina=S.maquinaPreco/Math.max(1,S.maquinaMeses)/pecas+S.manutMes/pecas+S.energiaPeca;
 let comissao=0,taxaFixa=0,pagamento=0,nome='';
 if(canal==='ml'){nome='Mercado Livre';comissao=preco*S.mlComissao/100}
 else if(canal==='shopee'){nome='Shopee';const t=taxaShopee(preco);comissao=preco*t.pct/100;taxaFixa=t.fixo}
 else{nome='Venda direta';pagamento=preco*S.pagDireta/100}
 const envio=envioCanal(canal,preco),anuncio=preco*S.anuncios/100;
 const perdaPeca=(1-S.pctRevendavel/100)*(material+emb);
 const comissaoPerdida=(comissao+taxaFixa)*(1-S.comissaoDevolvida/100);
 const atendimento=S.tempoAtendimento/60*S.valorHora;
 const devolucao=S.devolucao/100*(S.freteVolta+envio.valor+perdaPeca+comissaoPerdida+atendimento);
 const receita=preco*pecas,imp=impostoMes(receita),imposto=imp.total/pecas,fixos=somaFixos()/pecas;
 const partes={'Tecido/reposicao':tecido,'Aviamento bojo/elástico':avi,'Perda/corte':perda,'Mão de obra (tempo)':mao,'Máquina/energia/manutenção':maquina,'Embalagem/etiqueta':emb,'Comissão plataforma':comissao,'Taxa fixa item':taxaFixa,'Pagamento':pagamento,'Frete/logística':envio.valor,'Devolução/troca esperada':devolucao,'Anúncios':anuncio,'Imposto':imposto,'Custos fixos':fixos};
 const custo=Object.values(partes).reduce((a,b)=>a+b,0),lucro=preco-custo;
 return{canal,nome,preco,pecas,partes,custo,lucro,lucroMes:lucro*pecas,margem:preco?lucro/preco*100:0,envioRotulo:envio.rotulo,impostoMes:imp,antesFixos:lucro+fixos,equilibrio:(preco-(custo-fixos))>0?Math.ceil(somaFixos()/(preco-(custo-fixos))):Infinity};
}
const canais=op=>['ml','shopee','direta'].map(c=>conta(c,op));
const melhor=op=>canais(op).sort((a,b)=>b.lucro-a.lucro)[0];
function precoIdeal(canal,op){
 let lo=1,hi=3000;const alvo=p=>{const c=conta(canal,{...(op||{}),preco:p});return Math.max(c.margem-S.metaMargem,(c.lucro-S.metaLucro)*2)};
 for(let i=0;i<60;i++){const m=(lo+hi)/2;if(alvo(m)<0)lo=m;else hi=m}return hi;
}
const EXEMPLOS={
 biquini:{nome:'Biquíni conjunto',preco:89.9,pecas:120,tecido:14,aviamento:6,embalagem:2.5,tempo:50,nota:'Preço dentro da faixa pública dez/2026: Shopee R$ 36,69–79,09 em conjuntos populares e marcas R$ 165,90+. Tecido: lycra poliamida R$ 39,99/m (out/2026); 0,35 m ≈ R$ 14. Bojo/forro/elástico e tempo são estimativa editável.'},
 maio:{nome:'Maiô',preco:119.9,pecas:80,tecido:24,aviamento:7,embalagem:3,tempo:70,nota:'Maiô público dez/2026 de R$ 40,39 promocional a R$ 187,60–399,90 em marcas. Tecido 0,60 m × R$ 39,99 ≈ R$ 24. Forro/bojo/elástico e tempo estimativa editável.'},
 short:{nome:'Short de academia',preco:69.9,pecas:150,tecido:12,aviamento:4,embalagem:2.5,tempo:40,nota:'Terceiro produto praia/academia para vender fora da sazonalidade do verão. Preço/custo são faixa de simulação editável; conferir suplex, cós/elástico e grade P–GG antes de anunciar.'}
};
function rolarParaDetalhe(){const alvo=$('deck')||$('pizzaAtual')||$('resultadoCanais');if(!alvo)return;const reduz=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;requestAnimationFrame(()=>alvo.scrollIntoView({behavior:reduz?'auto':'smooth',block:'start'}))}
function aplicarExemplo(k,canal,rolar){if(!EXEMPLOS[k])return;EXEMPLO_ATIVO=k;if(canal)CANAL_SEL=canal;FATIA_SEL=null;Object.assign(S,EXEMPLOS[k]);preencher();salvar();render();const n=$('notaExemplo');if(n)n.textContent=EXEMPLOS[k].nota;if(rolar)rolarParaDetalhe()}
const CORES=['#0f766e','#14b8a6','#f59e0b','#e4572e','#7c3aed','#2563eb','#db2777','#64748b','#0891b2','#65a30d','#b45309','#9333ea','#0ea5e9','#475569','#16a34a'];
function fatiaPath(cx,cy,r,ri,a0,a1){
 const p=(ang,rr)=>[cx+rr*Math.sin(ang),cy-rr*Math.cos(ang)];
 const [x0,y0]=p(a0,r),[x1,y1]=p(a1,r),[x2,y2]=p(a1,ri),[x3,y3]=p(a0,ri);
 const grande=(a1-a0)>Math.PI?1:0;
 return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${grande} 1 ${x1.toFixed(2)} ${y1.toFixed(2)} L${x2.toFixed(2)} ${y2.toFixed(2)} A${ri} ${ri} 0 ${grande} 0 ${x3.toFixed(2)} ${y3.toFixed(2)} Z`;
}
function pizzaHTML(c,compacta){
 const itens=Object.entries(c.partes).filter(([,v])=>v>0.004);if(c.lucro>0)itens.push(['Lucro',c.lucro]);
 const total=itens.reduce((a,[,v])=>a+v,0)||1;let acc=0;
 const paths=itens.map(([n,v],i)=>{const a0=acc/total*2*Math.PI;acc+=v;const a1=acc/total*2*Math.PI;
  const d=itens.length===1?'':fatiaPath(60,60,56,34,a0,Math.min(a1,a0+2*Math.PI-0.0001));
  const sel=!compacta&&FATIA_SEL===n, dim=!compacta&&FATIA_SEL&&FATIA_SEL!==n;
  return `<path d="${d}" fill="${CORES[i%CORES.length]}" data-fatia="${n}" class="${sel?'sel':''} ${dim?'dim':''}"><title>${n}: ${pct(v/total*100)} · ${fmt(v)}/peça</title></path>`}).join('');
 const selItem=!compacta&&FATIA_SEL?itens.find(([n])=>n===FATIA_SEL):null;
 const centro=selItem?`<text x="60" y="52" text-anchor="middle" class="pizza-centro-rotulo">${selItem[0].split('/')[0].toUpperCase().slice(0,16)}</text><text x="60" y="68" text-anchor="middle" class="pizza-centro-valor">${fmt(selItem[1])}</text><text x="60" y="79" text-anchor="middle" class="pizza-centro-sub">${pct(selItem[1]/total*100)} · toca de novo p/ limpar</text>`
  :`<text x="60" y="52" text-anchor="middle" class="pizza-centro-rotulo">${c.lucro>=0?'LUCRO':'FALTA'}</text><text x="60" y="68" text-anchor="middle" class="pizza-centro-valor">${fmt(Math.abs(c.lucro))}</text><text x="60" y="79" text-anchor="middle" class="pizza-centro-sub">por peça · toca numa fatia</text>`;
 const legenda=itens.map(([n,v],i)=>{const sel=!compacta&&FATIA_SEL===n,dim=!compacta&&FATIA_SEL&&FATIA_SEL!==n;
  return `<button type="button" data-fatia="${n}" class="${sel?'sel':''} ${dim?'dim':''}" aria-pressed="${sel}"><i style="background:${CORES[i%CORES.length]}"></i><span class="nome">${n}</span><span class="val"><b>${pct(v/total*100)} · ${fmt(v)}</b><small>${fmt(v*c.pecas)}/mês</small></span></button>`}).join('');
 return `<div class="${compacta?'print-pizza':'pizza-wrap'}"><svg class="pizza-svg" viewBox="0 0 120 120" role="img" aria-label="Pizza do custo total">${paths}${centro}</svg><div class="legenda">${legenda}</div></div><p class="pizza-nota">${c.lucro>=0?'Fatias somam 100% do preço de '+fmt(c.preco)+'.':'Custo passa do preço: fatias somam 100% do custo total e falta '+fmt(Math.abs(c.lucro))+' por peça.'}</p>`;
}
function cardCanal(c,ehMelhor){const sel=CANAL_SEL===c.canal;return `<button type="button" class="card ${sel?'sel':''}" data-canal="${c.canal}" aria-pressed="${sel}"><p class="kicker">${c.envioRotulo}</p><h3>${c.nome}${ehMelhor?'<span class="selo-melhor">★ MELHOR</span>':''}</h3><div class="lucro-grande ${c.lucro>=0?'pos':'neg'}">${fmt(c.lucro)}<small style="font-size:15px;color:var(--mut)"> /peça</small></div><p><b>${fmt(c.lucroMes)}/mês</b> · margem ${pct(c.margem)}<br>Antes dos fixos ${fmt(c.antesFixos)} · equilíbrio ${isFinite(c.equilibrio)?c.equilibrio+' peças/mês':'não fecha'}<br>Preço ideal: <b>${fmt(precoIdeal(c.canal))}</b></p></button>`}
function exemplosJuntos(){
 return Object.entries(EXEMPLOS).map(([k,ex])=>{const cs=canais(ex),m=[...cs].sort((a,b)=>b.lucro-a.lucro)[0],ativo=k===EXEMPLO_ATIVO;
 return `<article class="exemplo-card ${ativo?'selecionado':''}" data-exemplo-card="${k}"><button type="button" class="exemplo-top exemplo-escolher" data-exemplo-escolher="${k}" aria-pressed="${ativo}" aria-label="Simular ${ex.nome}"><span class="exemplo-nome">${ex.nome}${ativo?'<span class="exemplo-check" aria-hidden="true">✓ selecionado</span>':''}</span><span>${fmt(ex.preco)} · ${ex.pecas} peças/mês</span><span class="exemplo-dica">Toca para simular ↑</span></button><div class="exemplo-canais" role="group" aria-label="Canal de venda de ${ex.nome}">${cs.map(c=>{const sel=ativo&&CANAL_SEL===c.canal;return `<button type="button" class="exemplo-canal ${c.canal===m.canal?'melhor':''} ${sel?'selecionado':''}" data-exemplo-canal="${k}" data-canal-escolher="${c.canal}" aria-pressed="${sel}" aria-label="Simular ${ex.nome} em ${c.nome}"><small>${c.nome}${c.canal===m.canal?' ★ MELHOR':''}${sel?' · ✓':''}</small><span class="exemplo-valores"><span class="lucro-grande ${c.lucro>=0?'pos':'neg'}">${fmt(c.lucro)}</span><span class="exemplo-mes">${fmt(c.lucroMes)}/mês · ${pct(c.margem)}</span></span></button>`}).join('')}</div><details class="fonte" ${ativo?'open':''}><summary>Fonte e limite do exemplo</summary><p>${ex.nota}</p></details></article>`}).join('');
}
function relatorioHTML(){
 const data=new Date().toLocaleString('pt-BR');
 const blocos=Object.values(EXEMPLOS).map(ex=>{const cs=canais(ex),m=[...cs].sort((a,b)=>b.lucro-a.lucro)[0];
 return `<div class="print-exemplo"><h2>${ex.nome} — ticket ${fmt(ex.preco)} · ${ex.pecas} peças/mês · melhor: ${m.nome}</h2><div class="print-canais">${cs.map(c=>`<div class="print-canal"><b>${c.nome}</b><div class="lucro ${c.lucro>=0?'pos':'neg'}">${fmt(c.lucro)}/peça</div>${fmt(c.lucroMes)}/mês · margem ${pct(c.margem)}<br><small>${c.envioRotulo}</small></div>`).join('')}</div>${pizzaHTML(m,true)}<p class="mini">Imposto ${fmt(m.impostoMes.total)}/mês (${m.impostoMes.rotulo}) · fixos ${fmt(somaFixos())}/mês · equilíbrio ${isFinite(m.equilibrio)?m.equilibrio+' peças':'não fecha'} · preço ideal ${fmt(precoIdeal(m.canal,ex))}</p></div>`}).join('');
 return `<div class="print-doc"><div class="print-top"><div><small>COSTURA · MERCADO LIVRE x SHOPEE x DIRETA</small><h1>Lucro dos 3 exemplos</h1></div><div class="data">Gerado em ${data}<br>Estimativa editável<br>Confirmar taxas no app/contrato</div></div><div class="print-rec"><b>Operação completa:</b> tecido, aviamento, perda, tempo/mão de obra, máquina, energia, embalagem, comissão, frete, devolução, anúncio, imposto, fixos e lucro. Biquíni/maiô têm sazonalidade e troca por tamanho/cor; short de academia ajuda fora do verão.</div>${blocos}<p class="print-fontes">Fontes/limites na página Fontes. Taxas dez/2026 conferidas em guias das políticas oficiais; categoria, peso, reputação e programa mudam a cobrança.</p></div>`;
}
function baixarPDF(){salvar();const r=$('relatorio');if(r)r.innerHTML=relatorioHTML();window.print()}
function baixarCSV(){
 const linhas=[['exemplo','canal','preco','pecas_mes','lucro_peca','lucro_mes','margem_pct','custo_total_peca']];
 Object.values(EXEMPLOS).forEach(ex=>canais(ex).forEach(c=>linhas.push([ex.nome,c.nome,c.preco,c.pecas,c.lucro.toFixed(2),c.lucroMes.toFixed(2),c.margem.toFixed(1),c.custo.toFixed(2)])));
 const csv=linhas.map(l=>l.join(';')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='costura-ml-shopee.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function alertas(cs){const a=[];cs.forEach(c=>{if(c.lucro<0)a.push(c.nome+' dá prejuízo de '+fmt(Math.abs(c.lucro))+' por peça neste preço.');else if(c.margem<10)a.push(c.nome+' margem apertada: '+pct(c.margem)+'.')});if(S.devolucao>=10)a.push('Devolução/troca alta: grade de tamanho/cor e tabela de medidas precisam estar muito claras.');
 cs.forEach(c=>{const prov=c.partes['Devolução/troca esperada'];if(prov>Math.max(0,c.lucro))a.push(c.nome+': provisão de troca '+fmt(prov)+'/peça come todo o lucro de '+fmt(c.lucro)+'. Sobe preço, melhora tabela de medidas ou reduz troca.')});if(S.anuncios>=10)a.push('Anúncio pesando: '+pct(S.anuncios)+' do preço.');return a.length?a:['Sem alerta grave neste cenário. Confere taxa da categoria e peso do pacote antes de anunciar.']}
function transicao(){
 const d=S.diretaMix/100,cs=canais(),ml=cs[0],sh=cs[1],di=cs[2],apps=(ml.lucro+sh.lucro)/2,lucro=di.lucro*d+apps*(1-d);
 return{pctDireta:S.diretaMix,lucro,lucroMes:lucro*S.pecas};
}
const ZERO=[
 {nome:'Em casa, sem comprar máquina',inicial:950,mensalExtra:120,detalhe:'Máquina alugada/emprestada, tecido inicial pequeno, embalagem, MEI/licenças quando aplicável, marketing e giro curto. Limite: prazo, manutenção e qualidade dependem de terceiro.'},
 {nome:'Em casa bem enxuto',inicial:2400,mensalExtra:90,detalhe:'Máquina doméstica usada/revisada, tesoura/régua/agulhas, tecido e aviamento iniciais, embalagem, celular/maquininha, marketing e giro curto.'},
 {nome:'Enxuto com máquina nova',inicial:4300,mensalExtra:70,detalhe:'Máquina doméstica nova na faixa pública R$ 899–1.430, acessórios, estoque inicial maior, embalagem, fotos/anúncios e giro.'},
 {nome:'Comprar tudo novo',inicial:9800,mensalExtra:180,detalhe:'Máquina doméstica forte + overloque, mesa/corte, ferro, estoque por cor/tamanho, embalagem, identidade/fotos, sistema e giro maior.'}
];
function custoTecidoDetalhado(){
 const tecido=S.metragem*S.precoMetro,forro=S.forroMetro*S.precoForro,avi=S.bojo+S.elastico+S.linha+S.etiqueta;
 return{tecido,forro,aviamento:avi,total:tecido+forro+avi};
}

function montarDeck(){
 const main=document.querySelector('main');if(!main||$('deck'))return;
 const deck=document.createElement('div');deck.className='deck';deck.id='deck';
 deck.innerHTML=`<div class="deck-top"><b>Simula aqui, sem rolar a página</b><div class="deck-lucro"><span id="deckCanalNome">Lucro</span><b id="deckLucro">—</b><small id="deckLucroMes"></small></div></div>
 <div class="chips" role="group" aria-label="Exemplo">${Object.entries(EXEMPLOS).map(([k,ex])=>`<button type="button" class="chip" data-deck-exemplo="${k}">${ex.nome.split(' ')[0]}<small>${fmt(ex.preco)}</small></button>`).join('')}</div>
 <div class="seg" role="group" aria-label="Canal"><button type="button" data-deck-canal="ml">Mercado Livre</button><button type="button" data-deck-canal="shopee">Shopee</button><button type="button" data-deck-canal="direta">Venda direta</button></div>
 <div class="ctl">
  <div class="ctl-bloco"><div class="ctl-topo"><label for="deckPreco">Preço da peça</label><output id="deckPrecoOut"></output></div>
  <input class="slider-grande" id="deckPreco" type="range" min="30" max="220" step="1" aria-label="Preço da peça em reais"><div class="slider-marcas"><span>R$ 30</span><span>R$ 220</span></div></div>
  <div class="ctl-bloco"><div class="ctl-topo"><label for="deckPecas">Peças por mês</label><output id="deckPecasOut"></output></div>
  <input class="slider-grande" id="deckPecas" type="range" min="10" max="400" step="5" aria-label="Peças vendidas por mês"><div class="slider-marcas"><span>10</span><span>400</span></div></div>
 </div>`;
 const match=Object.entries(EXEMPLOS).find(([,ex])=>Math.abs(ex.preco-S.preco)<0.01&&ex.pecas===S.pecas);if(match)EXEMPLO_ATIVO=match[0];
 const nav=main.querySelector('.pagenav');
 if(nav)nav.after(deck);else main.prepend(deck);
 deck.querySelectorAll('[data-deck-exemplo]').forEach(b=>b.onclick=()=>aplicarExemplo(b.dataset.deckExemplo));
 deck.querySelectorAll('[data-deck-canal]').forEach(b=>b.onclick=()=>{CANAL_SEL=b.dataset.deckCanal;FATIA_SEL=null;render()});
 const dp=$('deckPreco'),dq=$('deckPecas');
 dp.addEventListener('input',()=>{S.preco=+dp.value;const e=$('preco');if(e)e.value=S.preco;render()});
 dq.addEventListener('input',()=>{S.pecas=+dq.value;const e=$('pecas');if(e)e.value=S.pecas;render()});
}
function sincronizarDeck(cs){
 const deck=$('deck');if(!deck)return;
 const sel=cs.find(c=>c.canal===CANAL_SEL)||cs[0];
 deck.querySelectorAll('[data-deck-exemplo]').forEach(b=>{const a=b.dataset.deckExemplo===EXEMPLO_ATIVO;b.classList.toggle('ativo',a);b.setAttribute('aria-pressed',a)});
 deck.querySelectorAll('[data-deck-canal]').forEach(b=>{const a=b.dataset.deckCanal===CANAL_SEL;b.classList.toggle('ativo',a);b.setAttribute('aria-pressed',a)});
 const dp=$('deckPreco'),dq=$('deckPecas');
 if(document.activeElement!==dp)dp.value=Math.min(220,Math.max(30,S.preco));
 if(document.activeElement!==dq)dq.value=Math.min(400,Math.max(10,S.pecas));
 $('deckPrecoOut').textContent=fmt(S.preco);
 $('deckPecasOut').textContent=S.pecas+' peças';
 $('deckCanalNome').textContent='Lucro · '+sel.nome;
 const dl=$('deckLucro');dl.textContent=fmt(sel.lucro)+'/peça';dl.className=sel.lucro>=0?'pos':'neg';
 $('deckLucroMes').textContent=fmt(sel.lucroMes)+'/mês · margem '+pct(sel.margem);
}

function render(){
 const td=custoTecidoDetalhado();const el=document.getElementById('tecidoDetalhado');
 if(el)el.innerHTML='<p>Tecido principal: '+S.metragem+' m × '+fmt(S.precoMetro)+'/m = <b>'+fmt(td.tecido)+'</b> · forro '+S.forroMetro+' m × '+fmt(S.precoForro)+' = <b>'+fmt(td.forro)+'</b> · bojo '+fmt(S.bojo)+' + elástico '+fmt(S.elastico)+' + linha '+fmt(S.linha)+' + etiqueta '+fmt(S.etiqueta)+' = <b>'+fmt(td.aviamento)+'</b>. Total material detalhado: <b>'+fmt(td.total)+'/peça</b> antes da perda/corte. Largura de referência '+S.largura+' m.</p>';
 salvar();const cs=canais(),m=melhor();if(!CANAL_SEL)CANAL_SEL=m.canal;const selC=cs.find(c=>c.canal===CANAL_SEL)||m;
 const set=(id,html)=>{const e=$(id);if(e)e.innerHTML=html};
 set('resultadoCanais',cs.map(c=>cardCanal(c,c.canal===m.canal)).join(''));
 set('pizzaAtual',`<div class="pizza-card"><div class="pizza-head"><b>Pizza do custo total</b><span>${selC.nome} · ${fmt(selC.preco)} · ${selC.pecas} peças/mês</span></div>`+pizzaHTML(selC)+'</div>');
 set('exemplosJuntos',exemplosJuntos());
 set('alertas','<ul>'+alertas(cs).map(a=>'<li>'+a+'</li>').join('')+'</ul>');
 const t=transicao();set('transicaoResultado',`<p><b>${t.pctDireta}% venda direta/off</b> + ${100-t.pctDireta}% apps: lucro médio <b class="${t.lucro>=0?'pos':'neg'}">${fmt(t.lucro)}/peça · ${fmt(t.lucroMes)}/mês</b>.</p>`);
 const imp=impostoMes(S.preco*S.pecas);set('impostoResultado',`<p><b>${imp.rotulo}</b>: ${fmt(imp.total)}/mês · alíquota efetiva ${pct(imp.efetiva)} · ${fmt(imp.total/Math.max(1,S.pecas))}/peça.</p><ul>${Object.entries(imp.detalhe).map(([k,v])=>'<li>'+k+': '+fmt(v)+'</li>').join('')}</ul>${imp.aviso?'<p class="alerta">'+imp.aviso+'</p>':''}`);
 set('regimesComparados',['mei','simples','presumido','real'].map(r=>{const i=impostoMes(S.preco*S.pecas,r);return `<article class="card"><h3>${i.rotulo}</h3><div class="lucro-grande" style="font-size:30px">${fmt(i.total)}/mês</div><p>${pct(i.efetiva)} da receita</p></article>`}).join(''));
 set('zeroResultado',ZERO.map(z=>{const payback=m.lucroMes>0?z.inicial/m.lucroMes:Infinity;return `<article class="card"><h3>${z.nome}</h3><div class="lucro-grande" style="font-size:32px">${fmt(z.inicial)}</div><p>${z.detalhe}</p><p>Custo extra mensal estimado: ${fmt(z.mensalExtra)} · payback no melhor canal: <b>${isFinite(payback)?payback.toLocaleString('pt-BR',{maximumFractionDigits:1})+' meses':'não fecha'}</b></p></article>`}).join(''));
 set('decisaoResultado',`<p>Melhor canal agora: <b>${m.nome}</b>, ${fmt(m.lucro)}/peça e ${fmt(m.lucroMes)}/mês. Preço ideal para meta: ML ${fmt(precoIdeal('ml'))} · Shopee ${fmt(precoIdeal('shopee'))} · Direta ${fmt(precoIdeal('direta'))}.</p>`);
 document.querySelectorAll('[data-envio-ml]').forEach(b=>b.classList.toggle('ativo',b.dataset.envioMl===S.envioML));
 document.querySelectorAll('[data-envio-shopee]').forEach(b=>b.classList.toggle('ativo',b.dataset.envioShopee===S.envioShopee));
 const fo=$('flexOut');if(fo)fo.textContent=S.flex+'% loja · '+(100-S.flex)+'% plataforma';
 const dO=$('diretaOut');if(dO)dO.textContent=S.diretaMix+'% direta/off · '+(100-S.diretaMix)+'% apps';
 sincronizarDeck(cs);
 document.querySelectorAll('[data-canal]').forEach(b=>b.onclick=()=>{CANAL_SEL=b.dataset.canal;FATIA_SEL=null;render()});
 document.querySelectorAll('[data-fatia]').forEach(el=>el.onclick=()=>{FATIA_SEL=FATIA_SEL===el.dataset.fatia?null:el.dataset.fatia;render()});
 document.querySelectorAll('[data-exemplo-escolher]').forEach(b=>b.onclick=()=>aplicarExemplo(b.dataset.exemploEscolher,null,true));
 document.querySelectorAll('[data-exemplo-canal]').forEach(b=>b.onclick=()=>aplicarExemplo(b.dataset.exemploCanal,b.dataset.canalEscolher,true));
 const r=$('relatorio');if(r)r.innerHTML=relatorioHTML();
}
function cenarioSalvar(){
 salvar();const lista=JSON.parse(localStorage.getItem('costuraCenarios')||'[]');lista.push({nome:'Cenário '+(lista.length+1)+' · '+new Date().toLocaleDateString('pt-BR'),dados:{...S}});localStorage.setItem('costuraCenarios',JSON.stringify(lista));renderCenarios();
}
function renderCenarios(){const e=$('cenarios');if(!e)return;const lista=JSON.parse(localStorage.getItem('costuraCenarios')||'[]');e.innerHTML=lista.length?lista.map((c,i)=>`<p><b>${c.nome}</b> <button class="btn" type="button" data-cenario="${i}">Carregar</button> <button class="btn" type="button" data-excluir-cenario="${i}">Excluir</button></p>`).join(''):'<p>Nenhum cenário salvo neste aparelho.</p>';
 e.querySelectorAll('[data-cenario]').forEach(b=>b.onclick=()=>{Object.assign(S,lista[+b.dataset.cenario].dados);preencher();render()});
 e.querySelectorAll('[data-excluir-cenario]').forEach(b=>b.onclick=()=>{lista.splice(+b.dataset.excluirCenario,1);localStorage.setItem('costuraCenarios',JSON.stringify(lista));renderCenarios()});
}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{
 preencher();
 const tema=$('tema');const aplicarTema=()=>{const escuro=localStorage.getItem('costuraTema')==='escuro';document.documentElement.classList.toggle('dark',escuro);if(tema)tema.textContent=escuro?'☀️ Tema claro':'🌙 Tema escuro'};aplicarTema();
 if(tema)tema.onclick=()=>{localStorage.setItem('costuraTema',document.documentElement.classList.contains('dark')?'claro':'escuro');aplicarTema()};
 montarDeck();
 document.querySelectorAll('input,select').forEach(e=>{if(e.id==='deckPreco'||e.id==='deckPecas')return;e.addEventListener('input',render);e.addEventListener('change',render)});
 document.querySelectorAll('[data-exemplo]').forEach(b=>b.onclick=()=>aplicarExemplo(b.dataset.exemplo));
 document.querySelectorAll('[data-envio-ml]').forEach(b=>b.onclick=()=>{S.envioML=b.dataset.envioMl;salvar();render()});
 document.querySelectorAll('[data-envio-shopee]').forEach(b=>b.onclick=()=>{S.envioShopee=b.dataset.envioShopee;salvar();render()});
 const at=document.getElementById('aplicarTecido');if(at)at.onclick=()=>{const td=custoTecidoDetalhado();S.tecido=+(td.tecido+td.forro).toFixed(2);S.aviamento=+td.aviamento.toFixed(2);preencher();render()};
 document.querySelectorAll('[data-pdf]').forEach(b=>b.onclick=baixarPDF);
 document.querySelectorAll('[data-csv]').forEach(b=>b.onclick=baixarCSV);
 const sc=$('salvarCenario');if(sc)sc.onclick=cenarioSalvar;
 render();renderCenarios();
});
if(typeof module!=='undefined')module.exports={conta,canais,melhor,precoIdeal,taxaShopee,custoFixoML,impostoMes,aliquotaSimples,EXEMPLOS,exemplosJuntos,relatorioHTML,pizzaHTML,transicao,ZERO,custoTecidoDetalhado,aplicarExemplo,getExemploAtivo:()=>EXEMPLO_ATIVO,getCanalSel:()=>CANAL_SEL,setS:v=>{Object.assign(S,v)},getS:()=>S};
