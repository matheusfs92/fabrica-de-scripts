'use strict';
const $=id=>typeof document==='undefined'?null:document.getElementById(id);
const fmt=v=>(v<0?'-R$ ':'R$ ')+Math.abs(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const pct=v=>v.toLocaleString('pt-BR',{minimumFractionDigits:1,maximumFractionDigits:1})+'%';
const PADRAO={preco:93.9,pecas:77,baseManha77:1,planoInicialLucrativo:1,exemploAtivo:'biquini',canalSel:'combinado',tecido:14,aviamento:6,embalagem:2.5,tempo:50,valorHora:18,perda:8,devolucao:6,freteVolta:14,anuncios:2,mlComissao:14,mlEnvio:8.15,mlFull:0.45,shopeeCopart:5,freteProprio:16,pagDireta:1.5,maquinaPreco:1326,maquinaMeses:36,manutMes:15,energiaPeca:0.18,fixoAluguel:0,fixoEnergia:60,fixoInternet:60,fixoEquipe:0,fixoContador:60,fixoSoftware:0,fixoMarketing:30,fixoOutros:20,regime:'simples',anexo:'I',rbt12:86764,dasMei:82.05,icms:12,comprasNotaPct:70,mono:0,margemReal:15,aliquotaManual:6,usarManual:false,envioML:'envios',envioShopee:'xpress',flex:50,diretaMix:20,mixML:50,mixShopee:20,mixDireta:30,metaMargem:20,metaLucro:15,metragem:0.35,largura:1.4,precoMetro:39.99,forroMetro:0.2,precoForro:24,bojo:3.5,elastico:1.2,linha:0.5,etiqueta:0.4,pesoPacote:0.3,distanciaKm:300,prazoDias:5,parcelaMes:0,capacidadeDia:12,pctRevendavel:70,comissaoDevolvida:50,tempoAtendimento:15,horasLivresDia:3,diasSemana:5,estP:20,estM:40,estG:30,estGG:10,cores:3,kitDesconto:10,metaLucroMes:2000,marcaNome:'Maré & Movimento',marcaContato:'WhatsApp da loja',marcaCor:'#0b7a6e',concMin:36.69,concMax:79.09,veraoPct:140,invernoPct:65,tecidoEstoqueM:30,tecidoParadoMeses:3,custoCapitalMes:1.5,sobMedidaPct:25,sobMedidaTempo:25,provaCusto:12,entradaPct:50,sobMedidaPrazo:7,sobMedidaDesistencia:5,forn1Qualidade:4,forn2Qualidade:3,forn3Qualidade:5,atacadoDesconto:30,atacadoMinimo:20,atacadoLojas:3,atacadoPrazo:30,atacadoFretePeca:3,horaExtraValor:28,horaExtraHoras:10,forn1Preco:39.99,forn1Frete:35,forn1Prazo:3,forn2Preco:34.9,forn2Frete:55,forn2Prazo:7,forn3Preco:44.9,forn3Frete:0,forn3Prazo:1,ocultoProlaboreMes:500,ocultoDecimoDonoMeses:1,ocultoPerdasPct:2,ocultoEquipamentoValor:1800,ocultoEquipamentoMeses:36,ocultoAlvaraAno:600,ocultoUniformePessoaAno:480,ocultoPessoas:0,juridicoVinculo:'sem',juridicoAdvogadoMes:80,juridicoConsultaAno:400,juridicoFuncionarios:1,juridicoSalario:1800,juridicoMesesVerbas:2,juridicoAcordo:3000,juridicoHonorarios:2000,juridicoMulta:1000,juridicoChanceAno:5,folhaFuncionarios:0,folhaSalario:1800,folhaMeses:12,folhaEncargosPct:8,fotoLuz:false,fotoFundo:false,fotoDetalhe:false,fotoMedidas:false,fotoVideo:false,fotoCores:false};
let S={...PADRAO};
let CANAL_SEL='combinado', FATIA_SEL=null, EXEMPLO_ATIVO='biquini', SALVO_BRUTO=null;
const MIX_CHAVES=['mixML','mixShopee','mixDireta'];
function normalizarMixEstado(){
 const brutos=MIX_CHAVES.map(k=>Math.min(100,Math.max(0,+S[k]||0)));
 const total=brutos.reduce((a,b)=>a+b,0);
 if(total<=0){S.mixML=40;S.mixShopee=40;S.mixDireta=20;return}
 const exatos=brutos.map(v=>v/total*100),inteiros=exatos.map(Math.floor);
 let falta=100-inteiros.reduce((a,b)=>a+b,0);
 exatos.map((v,i)=>({i,resto:v-inteiros[i]})).sort((a,b)=>b.resto-a.resto).forEach(x=>{if(falta>0){inteiros[x.i]++;falta--}});
 MIX_CHAVES.forEach((k,i)=>S[k]=inteiros[i]);
}
try{const salvo=JSON.parse(localStorage.getItem('costuraMLShopeeV1')||'{}');SALVO_BRUTO=salvo;Object.assign(S,salvo);normalizarMixEstado();if(!salvo.baseManha77&&Object.keys(salvo).length){S.pecas=77;S.rbt12=Math.round((+S.preco||93.9)*77*12);S.baseManha77=1}if(salvo.exemploAtivo)EXEMPLO_ATIVO=salvo.exemploAtivo;CANAL_SEL=salvo.canalSel||(salvo.planoInicialLucrativo?null:'combinado')}catch(e){normalizarMixEstado()}
const num=id=>{const e=$(id);const v=e?parseFloat(String(e.value).replace(',','.')):S[id];return isFinite(v)?v:0};
let CAMPOS_CACHE=null,GRAVAR_TIMER=null;
function camposDaPagina(){
 if(typeof document==='undefined')return[];
 if(!CAMPOS_CACHE||CAMPOS_CACHE.some(([,e])=>!e.isConnected)){
  CAMPOS_CACHE=Object.keys(PADRAO).filter(k=>!MIX_CHAVES.includes(k)).map(k=>[k,$(k)]).filter(([,e])=>e);
 }
 return CAMPOS_CACHE;
}
function gravarEstadoAgora(){
 if(GRAVAR_TIMER){clearTimeout(GRAVAR_TIMER);GRAVAR_TIMER=null}
 try{localStorage.setItem('costuraMLShopeeV1',JSON.stringify(S))}catch(e){}
}
function agendarGravacao(){
 // Arrastar um slider dispara dezenas de eventos: grava 1 vez ao parar,
 // em vez de escrever no aparelho a cada micro-movimento.
 if(GRAVAR_TIMER)clearTimeout(GRAVAR_TIMER);
 GRAVAR_TIMER=setTimeout(gravarEstadoAgora,250);
}
if(typeof window!=='undefined'){
 window.addEventListener('pagehide',gravarEstadoAgora);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')gravarEstadoAgora()});
}
function salvar(){
 camposDaPagina().forEach(([k,e])=>{S[k]=e.type==='checkbox'?e.checked:(e.tagName==='SELECT'||isNaN(parseFloat(e.value))?e.value:parseFloat(e.value))});
 S.exemploAtivo=EXEMPLO_ATIVO;S.canalSel=CANAL_SEL;
 normalizarMixEstado();agendarGravacao();
}
function preencher(){camposDaPagina().forEach(([k,e])=>{if(e.type==='checkbox')e.checked=!!S[k];else e.value=S[k]})}
// Agrupa vários eventos de digitar/arrastar num render só por quadro da tela.
let RENDER_AGENDADO=false,RENDER_LEVE=true;
function agendarRender(leve){
 // Arrastando slider: render leve (lucro, cards, pizza, lucro final).
 // Ao soltar (change) ou digitar num campo: render completo.
 if(!RENDER_AGENDADO)RENDER_LEVE=!!leve;else if(!leve)RENDER_LEVE=false;
 if(RENDER_AGENDADO)return;RENDER_AGENDADO=true;
 const executar=()=>{RENDER_AGENDADO=false;render(RENDER_LEVE)};
 if(typeof requestAnimationFrame!=='undefined')requestAnimationFrame(executar);else setTimeout(executar,16);
}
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
const JURIDICO_CENARIOS={sem:{nome:'Sem funcionário',fator:.2,alerta:'Sem funcionário o risco trabalhista cai, mas cliente, fornecedor, aluguel e marketplace ainda podem gerar custo jurídico.'},mei:{nome:'Prestador MEI',fator:.4,alerta:'MEI prestador não é escudo automático: horário fixo, ordem direta e trabalho todo dia podem virar discussão de vínculo.'},autonomo:{nome:'Autônomo',fator:.65,alerta:'Autônomo com rotina, exclusividade e subordinação pode ser questionado. Contrato e recibo ajudam, mas não garantem resultado.'},clt:{nome:'Funcionário CLT',fator:1,alerta:'CLT pede folha, FGTS, férias, 13º e rescisão certos. A reserva aqui é para imprevisto/processo, não substitui encargos do mês.'}};
function provisaoJuridicaCostura(){
 const cenario=JURIDICO_CENARIOS[S.juridicoVinculo]||JURIDICO_CENARIOS.sem;
 const funcionarios=Math.max(0,+S.juridicoFuncionarios||0);
 const verbas=Math.max(0,+S.juridicoSalario||0)*Math.max(0,+S.juridicoMesesVerbas||0)*funcionarios;
 const processoBase=Math.max(0,+S.juridicoAcordo||0)+Math.max(0,+S.juridicoHonorarios||0)+Math.max(0,+S.juridicoMulta||0)+verbas;
 const processoExposto=processoBase*cenario.fator;
 const chanceAno=Math.min(100,Math.max(0,+S.juridicoChanceAno||0));
 const processoMes=processoExposto*chanceAno/100/12;
 const advogadoMes=Math.max(0,+S.juridicoAdvogadoMes||0);
 const consultaMes=Math.max(0,+S.juridicoConsultaAno||0)/12;
 const totalMes=advogadoMes+consultaMes+processoMes;
 return{vinculo:S.juridicoVinculo,cenarioNome:cenario.nome,fator:cenario.fator,alerta:cenario.alerta,funcionarios,verbas,processoBase,processoExposto,chanceAno,processoMes,advogadoMes,consultaMes,totalMes,porPeca:totalMes/Math.max(1,+S.pecas||1)};
}
function montarJuridicoCostura(){
 if(typeof document==='undefined'||document.getElementById('juridicoCostura'))return;
 const ancora=document.getElementById('fixoOutros')?.closest('section')||document.getElementById('resultadoCanais')?.closest('section');
 if(!ancora)return;
 const sec=document.createElement('section');sec.id='juridicoCostura';sec.className='juridico-card';
 sec.innerHTML=`<h2>⚖️ Advogado e processo trabalhista — reserva</h2>
 <p class="mini"><b>Em linguagem simples:</b> guarda um pouco todo mês para advogado/consulta e para um processo futuro não quebrar a costura. É <b>simulação editável</b>, não previsão nem promessa de resultado jurídico. Quem decide caso real é advogado, acordo ou Justiça.</p>
 <div class="form">
 <label>Cenário de quem trabalha contigo<select id="juridicoVinculo"><option value="sem">Sem funcionário</option><option value="mei">Prestador MEI</option><option value="autonomo">Autônomo</option><option value="clt">Funcionário CLT</option></select></label>
 <label>Advogado mensal / plano (R$/mês)<input id="juridicoAdvogadoMes" type="number" step="10" min="0" inputmode="decimal"></label>
 <label>Consultas no ano (R$/ano)<input id="juridicoConsultaAno" type="number" step="50" min="0" inputmode="decimal"></label>
 <label>Pessoas no cenário<input id="juridicoFuncionarios" type="number" step="1" min="0" inputmode="decimal"></label>
 <label>Salário/remuneração de referência (R$)<input id="juridicoSalario" type="number" step="50" min="0" inputmode="decimal"></label>
 <label>Meses de FGTS/verbas na reserva<input id="juridicoMesesVerbas" type="number" step="0.5" min="0" inputmode="decimal"></label>
 <label>Acordo provável se der processo (R$)<input id="juridicoAcordo" type="number" step="100" min="0" inputmode="decimal"></label>
 <label>Honorários/custas prováveis (R$)<input id="juridicoHonorarios" type="number" step="100" min="0" inputmode="decimal"></label>
 <label>Multa/indenização provável (R$)<input id="juridicoMulta" type="number" step="100" min="0" inputmode="decimal"></label>
 <label>Chance de 1 processo no ano (%)<input id="juridicoChanceAno" type="number" step="1" min="0" max="100" inputmode="decimal"></label>
 </div>
 <div id="juridicoResultado" aria-live="polite"></div>
 <div class="cta"><button class="btn teal" type="button" data-aplicar-juridico>✅ Aplicar mudanças</button></div>
 <p class="mini" id="juridicoStatus" aria-live="polite">Também recalcula ao digitar. Se não mudar na tela, toca em aplicar.</p>`;
 ancora.insertAdjacentElement('afterend',sec);
 const btn=sec.querySelector('[data-aplicar-juridico]');
 if(btn)btn.onclick=()=>{salvar();render();const st=document.getElementById('juridicoStatus');const j=provisaoJuridicaCostura();if(st)st.innerHTML=`<b>✅ Aplicado às ${new Date().toLocaleTimeString('pt-BR')}.</b> Reserva jurídica ${fmt(j.totalMes)}/mês · ${fmt(j.porPeca)}/peça. Pizza, exemplos e PDF já usam estes valores.`};
}
function renderJuridicoCostura(){
 const alvo=document.getElementById('juridicoResultado');if(!alvo)return;
 const j=provisaoJuridicaCostura();
 const risco=j.chanceAno===0&&j.vinculo!=='sem'?'⚠️ Chance zerada com gente trabalhando pode esconder o risco.':(j.totalMes<100&&j.vinculo==='clt'?'⚠️ Reserva baixa para CLT: confere se advogado, acordo e verbas estão realistas.':j.alerta);
 alvo.innerHTML=`<div class="grade-grid">
 <div class="grade-item ok"><b>Reserva no mês</b><span>${fmt(j.totalMes)}/mês</span><small>${fmt(j.porPeca)}/peça em ${Math.max(1,S.pecas)} peças</small></div>
 <div class="grade-item"><b>Advogado + consultas</b><span>${fmt(j.advogadoMes+j.consultaMes)}/mês</span><small>plano mensal + consultas/12</small></div>
 <div class="grade-item"><b>Processo diluído</b><span>${fmt(j.processoMes)}/mês</span><small>chance ${j.chanceAno}% no ano ÷ 12</small></div>
 <div class="grade-item"><b>Se acontecer</b><span>${fmt(j.processoExposto)}</span><small>exposto no cenário ${j.cenarioNome}</small></div>
 </div><p class="mini">Conta: acordo + honorários + multa + FGTS/verbas = <b>${fmt(j.processoBase)}</b>; cenário ${j.cenarioNome} usa <b>${Math.round(j.fator*100)}%</b> dessa exposição na simulação. ${risco}</p>`;
}

function custosEscondidosCostura(material,pecas){
 const pecasMes=Math.max(1,pecas===undefined?+S.pecas||1:pecas);
 const prolaboreMes=Math.max(0,+S.ocultoProlaboreMes||0);
 const decimoDonoMeses=Math.min(12,Math.max(0,+S.ocultoDecimoDonoMeses||0));
 const decimoDonoMes=prolaboreMes*decimoDonoMeses/12;
 const perdasPct=Math.min(100,Math.max(0,+S.ocultoPerdasPct||0));
 const perdasPeca=Math.max(0,material||0)*perdasPct/100;
 const equipamentoValor=Math.max(0,+S.ocultoEquipamentoValor||0);
 const equipamentoMeses=Math.max(1,+S.ocultoEquipamentoMeses||1);
 const equipamentoMes=equipamentoValor/equipamentoMeses;
 const alvaraMes=Math.max(0,+S.ocultoAlvaraAno||0)/12;
 const pessoas=Math.max(0,+S.ocultoPessoas||0);
 const uniformeMes=Math.max(0,+S.ocultoUniformePessoaAno||0)*pessoas/12;
 const mensalFixoMes=prolaboreMes+decimoDonoMes+equipamentoMes+alvaraMes+uniformeMes;
 const totalMes=mensalFixoMes+perdasPeca*pecasMes;
 return{prolaboreMes,decimoDonoMeses,decimoDonoMes,perdasPct,perdasPeca,perdasMes:perdasPeca*pecasMes,equipamentoValor,equipamentoMeses,equipamentoMes,alvaraMes,uniformeMes,pessoas,mensalFixoMes,totalMes,porPeca:totalMes/pecasMes,mensalFixoPeca:mensalFixoMes/pecasMes};
}
function montarOcultosCostura(){
 if(typeof document==='undefined'||document.getElementById('ocultosCostura'))return;
 const ancora=document.getElementById('juridicoCostura')||document.getElementById('fixoOutros')?.closest('section')||document.getElementById('resultadoCanais')?.closest('section');
 if(!ancora)return;
 const sec=document.createElement('section');sec.id='ocultosCostura';sec.className='juridico-card';
 sec.innerHTML=`<h2>🕳️ Custos escondidos — os 5 que muita gente esquece</h2>
 <p class="mini"><b>Em linguagem simples:</b> gestão/venda do dono não é lucro; tecido estraga ou vira defeito; ferro, tesoura e outros equipamentos quebram; alvará/licença vence todo ano; uniforme, exame e treinamento custam por pessoa. Valores são <b>padrões editáveis de simulação</b>. Não duplica: tempo de costura já paga quem costura, perda/corte já está na peça e a máquina principal já deprecia na conta — aqui entram gestão do dono, perda de estoque/defeito além do corte e troca dos outros equipamentos.</p>
 <div class="form">
 <label>1 · Salário do dono / pró-labore de gestão e vendas (R$/mês)<input id="ocultoProlaboreMes" type="number" step="50" min="0" inputmode="decimal"></label>
 <label>1b · 13º do dono (meses de pró-labore por ano; 0 = sem)<input id="ocultoDecimoDonoMeses" type="number" step="0.5" min="0" max="12" inputmode="decimal"></label>
 <label>2 · Perdas de estoque/defeito além da perda/corte (% do material)<input id="ocultoPerdasPct" type="number" step="0.5" min="0" max="100" inputmode="decimal"></label>
 <label>3 · Valor para trocar outros equipamentos (R$)<input id="ocultoEquipamentoValor" type="number" step="100" min="0" inputmode="decimal"></label>
 <label>3 · Em quantos meses guardar essa troca<input id="ocultoEquipamentoMeses" type="number" step="1" min="1" inputmode="decimal"></label>
 <label>4 · Alvará e licenças no ano (R$/ano)<input id="ocultoAlvaraAno" type="number" step="50" min="0" inputmode="decimal"></label>
 <label>5 · Uniforme, exame e treinamento por pessoa (R$/ano)<input id="ocultoUniformePessoaAno" type="number" step="50" min="0" inputmode="decimal"></label>
 <label>5 · Pessoas com uniforme/exame/treinamento<input id="ocultoPessoas" type="number" step="1" min="0" inputmode="decimal"></label>
 </div>
 <div id="ocultosResultado" aria-live="polite"></div>
 <div class="cta"><button class="btn teal" type="button" data-aplicar-ocultos>✅ Aplicar mudanças</button></div>
 <p class="mini" id="ocultosStatus" aria-live="polite">Também recalcula ao digitar. Se não mudar na tela, toca em aplicar.</p>`;
 ancora.insertAdjacentElement('afterend',sec);
 const btn=sec.querySelector('[data-aplicar-ocultos]');
 if(btn)btn.onclick=()=>{salvar();render();const st=document.getElementById('ocultosStatus');const o=custosEscondidosCostura((+S.tecido||0)+(+S.aviamento||0),S.pecas);if(st)st.innerHTML=`<b>✅ Aplicado às ${new Date().toLocaleTimeString('pt-BR')}.</b> Custos escondidos ${fmt(o.totalMes)}/mês · ${fmt(o.porPeca)}/peça. Pizza, exemplos e PDF já usam estes valores.`};
}
function renderOcultosCostura(){
 const alvo=document.getElementById('ocultosResultado');if(!alvo)return;
 const o=custosEscondidosCostura((+S.tecido||0)+(+S.aviamento||0),S.pecas);
 alvo.innerHTML=`<div class="grade-grid">
 <div class="grade-item ok"><b>Total dos 5 escondidos</b><span>${fmt(o.totalMes)}/mês</span><small>${fmt(o.porPeca)}/peça em ${Math.max(1,S.pecas)} peças</small></div>
 <div class="grade-item"><b>1 · Dono/gestão + 13º</b><span>${fmt(o.prolaboreMes+o.decimoDonoMes)}/mês</span><small>pró-labore ${fmt(o.prolaboreMes)} + provisão 13º ${fmt(o.decimoDonoMes)}; além do tempo de costura</small></div>
 <div class="grade-item"><b>2 · Perdas/defeito</b><span>${fmt(o.perdasPeca)}/peça</span><small>${o.perdasPct}% do material · ${fmt(o.perdasMes)}/mês</small></div>
 <div class="grade-item"><b>3 · Troca equipamento</b><span>${fmt(o.equipamentoMes)}/mês</span><small>${fmt(o.equipamentoValor)} em ${o.equipamentoMeses} meses</small></div>
 <div class="grade-item"><b>4 · Alvará/licenças</b><span>${fmt(o.alvaraMes)}/mês</span><small>custo do ano dividido por 12</small></div>
 <div class="grade-item"><b>5 · Uniforme/exame/treino</b><span>${fmt(o.uniformeMes)}/mês</span><small>${o.pessoas} pessoa(s) na simulação</small></div>
 </div><p class="mini">Lucro aqui é <b>depois</b> de pagar gestão/vendas do dono. Se esse valor já estiver em equipe/fixos ou no tempo de costura, zera um dos dois para não contar duas vezes.</p>`;
}

function provisaoFolhaCostura(){
 const funcionarios=Math.max(0,+S.folhaFuncionarios||0);
 const salario=Math.max(0,+S.folhaSalario||0);
 const meses=Math.min(12,Math.max(0,+S.folhaMeses||0));
 const encargosPct=Math.min(100,Math.max(0,+S.folhaEncargosPct||0));
 const base=salario*funcionarios*meses/12;
 const decimoMes=base/12;
 const feriasMes=base*(4/3)/12;
 const encargosMes=(decimoMes+feriasMes)*encargosPct/100;
 const totalMes=decimoMes+feriasMes+encargosMes;
 return{funcionarios,salario,meses,encargosPct,base,decimoMes,feriasMes,encargosMes,totalMes,porPeca:totalMes/Math.max(1,+S.pecas||1)};
}
function montarFolhaCostura(){
 if(typeof document==='undefined'||document.getElementById('folhaCostura'))return;
 const ancora=document.getElementById('ocultosCostura')||document.getElementById('juridicoCostura')||document.getElementById('fixoOutros')?.closest('section');
 if(!ancora)return;
 const sec=document.createElement('section');sec.id='folhaCostura';sec.className='juridico-card';
 sec.innerHTML=`<h2>🎄 13º, férias + 1/3 e encargos — provisão mensal</h2>
 <p class="mini"><b>Em linguagem simples:</b> se contratar CLT, guarda todo mês 1/12 do 13º e 1/12 das férias com mais 1/3, mais encargos sobre a reserva. Padrão aqui é <b>0 funcionário</b> (cenário sem funcionário), então não muda os exemplos até tu informar a equipe. <b>Sem duplicar:</b> “Equipe” nos fixos fica só com salários + encargos do mês, sem 13º/férias; o tempo de costura já paga quem costura por peça. Encargos padrão de 8% = FGTS; fora do Simples, confere com contador.</p>
 <div class="form">
 <label>Funcionários CLT na provisão<input id="folhaFuncionarios" type="number" step="1" min="0" inputmode="decimal"></label>
 <label>Salário médio de cada um (R$/mês)<input id="folhaSalario" type="number" step="50" min="0" inputmode="decimal"></label>
 <label>Meses trabalhados no ano (proporcional, até 12)<input id="folhaMeses" type="number" step="1" min="0" max="12" inputmode="decimal"></label>
 <label>Encargos sobre 13º/férias (%) — padrão 8% FGTS<input id="folhaEncargosPct" type="number" step="0.5" min="0" max="100" inputmode="decimal"></label>
 </div>
 <div id="folhaResultado" aria-live="polite"></div>
 <div class="cta"><button class="btn teal" type="button" data-aplicar-folha>✅ Aplicar mudanças</button></div>
 <p class="mini" id="folhaStatus" aria-live="polite">Também recalcula ao digitar. Se não mudar na tela, toca em aplicar.</p>`;
 ancora.insertAdjacentElement('afterend',sec);
 const btn=sec.querySelector('[data-aplicar-folha]');
 if(btn)btn.onclick=()=>{salvar();render();const st=document.getElementById('folhaStatus');const p=provisaoFolhaCostura();if(st)st.innerHTML=`<b>✅ Aplicado às ${new Date().toLocaleTimeString('pt-BR')}.</b> Provisão 13º/férias/encargos ${fmt(p.totalMes)}/mês · ${fmt(p.porPeca)}/peça. Pizza, exemplos e PDF já usam estes valores.`};
}
function renderFolhaCostura(){
 const alvo=document.getElementById('folhaResultado');if(!alvo)return;
 const p=provisaoFolhaCostura();
 alvo.innerHTML=`<div class="grade-grid">
 <div class="grade-item ok"><b>Provisão no mês</b><span>${fmt(p.totalMes)}/mês</span><small>${fmt(p.porPeca)}/peça em ${Math.max(1,S.pecas)} peças</small></div>
 <div class="grade-item"><b>🎄 13º</b><span>${fmt(p.decimoMes)}/mês</span><small>salário ÷ 12</small></div>
 <div class="grade-item"><b>🏖️ Férias + 1/3</b><span>${fmt(p.feriasMes)}/mês</span><small>salário × 4/3 ÷ 12</small></div>
 <div class="grade-item"><b>🧾 Encargos</b><span>${fmt(p.encargosMes)}/mês</span><small>${p.encargosPct}% sobre a provisão</small></div>
 </div><p class="mini">${p.funcionarios===0?'Funcionários zerado: provisão fora da conta, como no cenário sem funcionário. Ao contratar CLT, informa funcionários e salário.':'Entra uma vez só em lucro, preço ideal, pizza, exemplos, plano/meta, PDF e CSV.'}</p>`;
}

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
 if(canal==='combinado')return contaCombinada(op);
 const o=op||{},preco=o.preco!==undefined?o.preco:S.preco,pecas=o.pecas!==undefined?o.pecas:Math.max(1,S.pecas);
 const tecido=o.tecido!==undefined?o.tecido:S.tecido,avi=o.aviamento!==undefined?o.aviamento:S.aviamento,emb=o.embalagem!==undefined?o.embalagem:S.embalagem,tempo=o.tempo!==undefined?o.tempo:S.tempo;
 const material=tecido+avi,perda=material*S.perda/100,mao=tempo/60*S.valorHora;
 const maquina=S.maquinaPreco/Math.max(1,S.maquinaMeses)/pecas+S.manutMes/pecas+S.energiaPeca;
 let comissao=0,taxaFixa=0,pagamento=0,nome='';
 if(canal==='ml'){nome='Mercado Livre';comissao=preco*S.mlComissao/100}
 else if(canal==='shopee'){nome='Shopee';const t=taxaShopee(preco);comissao=preco*t.pct/100;taxaFixa=t.fixo}
 else{nome='Venda direta';pagamento=preco*S.pagDireta/100}
 const envio=o.frete!==undefined?{valor:o.frete,rotulo:'Frete de lote'}:envioCanal(canal,preco),anuncio=preco*S.anuncios/100;
 const perdaPeca=(1-S.pctRevendavel/100)*(material+emb);
 const comissaoPerdida=(comissao+taxaFixa)*(1-S.comissaoDevolvida/100);
 const atendimento=S.tempoAtendimento/60*S.valorHora;
 const devolucao=(o.devolucao!==undefined?o.devolucao:S.devolucao)/100*(S.freteVolta+envio.valor+perdaPeca+comissaoPerdida+atendimento);
 const receita=preco*pecas,imp=impostoMes(receita),imposto=imp.total/pecas,fixos=somaFixos()/pecas,juridico=provisaoJuridicaCostura(),juridicoPeca=juridico.totalMes/pecas,ocultos=custosEscondidosCostura(material,pecas),ocultosPeca=ocultos.porPeca,folha=provisaoFolhaCostura(),folhaPeca=folha.totalMes/pecas;
 const partes={'Tecido/reposicao':tecido,'Aviamento bojo/elástico':avi,'Perda/corte':perda,'Mão de obra (tempo)':mao,'Máquina/energia/manutenção':maquina,'Embalagem/etiqueta':emb,'Comissão plataforma':comissao,'Taxa fixa item':taxaFixa,'Pagamento':pagamento,'Frete/logística':envio.valor,'Devolução/troca esperada':devolucao,'Anúncios':anuncio,'Imposto':imposto,'Custos fixos':fixos,'⚖️ Advogado/processo':juridicoPeca,'🕳️ Custos escondidos':ocultosPeca,'🎄 13º/férias/encargos':folhaPeca};
 const custo=Object.values(partes).reduce((a,b)=>a+b,0),lucro=preco-custo;
 return{canal,nome,preco,pecas,partes,custo,lucro,lucroMes:lucro*pecas,margem:preco?lucro/preco*100:0,envioRotulo:envio.rotulo,impostoMes:imp,antesFixos:lucro+fixos+juridicoPeca+ocultos.mensalFixoPeca+folhaPeca,juridicoPeca,juridicoMes:juridico.totalMes,juridico,ocultosPeca,ocultosMes:ocultos.totalMes,ocultosMensalMes:ocultos.mensalFixoMes,ocultos,folhaPeca,folhaMes:folha.totalMes,folha,equilibrio:(preco-(custo-fixos-juridicoPeca-ocultos.mensalFixoPeca-folhaPeca))>0?Math.ceil((somaFixos()+juridico.totalMes+ocultos.mensalFixoMes+folha.totalMes)/(preco-(custo-fixos-juridicoPeca-ocultos.mensalFixoPeca-folhaPeca))):Infinity};
}
const canais=op=>['ml','shopee','direta'].map(c=>conta(c,op));
const melhor=op=>canais(op).sort((a,b)=>b.lucro-a.lucro)[0];
const CACHE_PRECO=new Map();
function chavePreco(tipo,canal,op){
 // Só entra na chave o que muda a conta: campo substituído pelo exemplo
 // (preço/peças/material) não invalida, e a meta não entra no recomendado.
 const base={...S,...(op||{})};
 delete base.preco;
 if(tipo==='recomendado'){delete base.metaMargem;delete base.metaLucro}
 return tipo+'|'+canal+'|'+JSON.stringify(base);
}
function buscarPreco(tipo,canal,op,alvo){
 const chave=chavePreco(tipo,canal,op);
 if(CACHE_PRECO.has(chave))return CACHE_PRECO.get(chave);
 // Varre primeiro: a taxa fixa da Shopee sobe de faixa e a margem cai de repente;
 // vale o MENOR preço que fecha a exigência, não um cruzamento depois da faixa.
 let lo=1,hi=600;
 for(let p=2;p<=600;p++){if(alvo(p)>=0){lo=p-1;hi=p;break}}
 for(let i=0;i<42;i++){const m=(lo+hi)/2;if(alvo(m)<0)lo=m;else hi=m}
 if(CACHE_PRECO.size>240)CACHE_PRECO.clear();
 CACHE_PRECO.set(chave,hi);
 return hi;
}
function precoIdeal(canal,op){
 // Preço da meta: precisa fechar margem E lucro em reais (vale a maior exigência).
 return buscarPreco('ideal',canal,op,p=>{const c=conta(canal,{...(op||{}),preco:p});return Math.min(c.margem-S.metaMargem,(c.lucro-S.metaLucro)*2)});
}
function precoRecomendado(canal,op){
 // Preço recomendado: só custos da operação + margem saudável padrão de 15%.
 // Não lê metaMargem/metaLucro: mudar a tua meta não muda o recomendado.
 return buscarPreco('recomendado',canal,op,p=>conta(canal,{...(op||{}),preco:p}).margem-15);
}
// ---- Modo combinado: vender no ML + Shopee + direta ao mesmo tempo ----
// Percentuais editáveis somando 100%. Lucro ponderado pelas peças de cada canal.
// Fixos, jurídico, escondidos, 13º/férias e imposto entram UMA vez só:
// cada canal já rateia pelo total de peças e os pesos somam 1.
function mixNormalizado(){
 const ml=Math.max(0,+S.mixML||0),sh=Math.max(0,+S.mixShopee||0),di=Math.max(0,+S.mixDireta||0),total=ml+sh+di;
 if(total<=0)return{ml:1/3,shopee:1/3,direta:1/3};
 return{ml:ml/total,shopee:sh/total,direta:di/total};
}
function ajustarMix(canal,valor){
 const chaves={ml:'mixML',shopee:'mixShopee',direta:'mixDireta'};
 const alvo=Math.min(100,Math.max(0,Math.round(+valor||0)));
 const outros=Object.keys(chaves).filter(c=>c!==canal);
 const resto=100-alvo,somaOutros=outros.reduce((t,c)=>t+Math.max(0,+S[chaves[c]]||0),0);
 S[chaves[canal]]=alvo;
 if(somaOutros>0){let acumulado=0;outros.forEach((c,i)=>{if(i===outros.length-1)S[chaves[c]]=resto-acumulado;else{S[chaves[c]]=Math.round(resto*Math.max(0,+S[chaves[c]]||0)/somaOutros);acumulado+=S[chaves[c]]}})}
 else{outros.forEach((c,i)=>S[chaves[c]]=i===0?Math.round(resto/2):resto-Math.round(resto/2))}
 salvar();
}
function contaCombinada(op){
 const mix=mixNormalizado(),pesos=[mix.ml,mix.shopee,mix.direta];
 const cs=['ml','shopee','direta'].map(c=>conta(c,op));
 const preco=cs[0].preco,pecas=cs[0].pecas;
 const partes={};Object.keys(cs[0].partes).forEach(k=>partes[k]=cs.reduce((t,c,i)=>t+c.partes[k]*pesos[i],0));
 const custo=Object.values(partes).reduce((a,b)=>a+b,0);
 const lucro=cs.reduce((t,c,i)=>t+c.lucro*pesos[i],0);
 const antesFixos=cs.reduce((t,c,i)=>t+c.antesFixos*pesos[i],0);
 const contasMes=somaFixos()+cs[0].juridicoMes+cs[0].ocultosMensalMes+cs[0].folhaMes;
 const rotuloMix=Math.round(mix.ml*100)+'% ML · '+Math.round(mix.shopee*100)+'% Shopee · '+Math.round(mix.direta*100)+'% direta';
 return{canal:'combinado',nome:'Combinado ML + Shopee + direta',preco,pecas,partes,custo,lucro,lucroMes:lucro*pecas,margem:preco?lucro/preco*100:0,
  envioRotulo:'Mix '+rotuloMix,mix,rotuloMix,
  pecasCanal:{ml:pecas*mix.ml,shopee:pecas*mix.shopee,direta:pecas*mix.direta},
  lucroCanal:{ml:cs[0].lucro,shopee:cs[1].lucro,direta:cs[2].lucro},
  impostoMes:cs[0].impostoMes,antesFixos,
  juridicoPeca:cs[0].juridicoPeca,juridicoMes:cs[0].juridicoMes,juridico:cs[0].juridico,
  ocultosPeca:cs[0].ocultosPeca,ocultosMes:cs[0].ocultosMes,ocultosMensalMes:cs[0].ocultosMensalMes,ocultos:cs[0].ocultos,
  folhaPeca:cs[0].folhaPeca,folhaMes:cs[0].folhaMes,folha:cs[0].folha,
  equilibrio:antesFixos>0?Math.ceil(contasMes/antesFixos):Infinity};
}
const canaisComCombinado=op=>[...canais(op),contaCombinada(op)];

const EXEMPLOS={
 biquini:{nome:'Biquíni conjunto',preco:93.9,pecas:77,tecido:14,aviamento:6,embalagem:2.5,tempo:50,nota:'Preço inicial do plano enxuto lucrativo (menor preço ,90 com lucro em cada canal nas manhãs). Faixa pública dez/2026: Shopee R$ 36,69–79,09 em conjuntos populares e marcas R$ 165,90+. Tecido: lycra poliamida R$ 39,99/m (out/2026); 0,35 m ≈ R$ 14. Bojo/forro/elástico e tempo são estimativa editável. Volume padrão só de manhã: 3h × 5 dias/semana, 50 min/peça = 77 peças/mês.'},
 maio:{nome:'Maiô',preco:129.9,pecas:55,tecido:24,aviamento:7,embalagem:3,tempo:70,nota:'Preço inicial do plano enxuto lucrativo. Maiô público dez/2026 de R$ 40,39 promocional a R$ 187,60–399,90 em marcas. Tecido 0,60 m × R$ 39,99 ≈ R$ 24. Forro/bojo/elástico e tempo estimativa editável. Volume padrão só de manhã: 3h × 5 dias/semana, 70 min/peça = 55 peças/mês.'},
 short:{nome:'Short de academia',preco:71.9,pecas:97,tecido:12,aviamento:4,embalagem:2.5,tempo:40,nota:'Preço inicial do plano enxuto lucrativo. Terceiro produto praia/academia para vender fora da sazonalidade do verão. Preço/custo são faixa de simulação editável; conferir suplex, cós/elástico e grade P–GG antes de anunciar. Volume padrão só de manhã: 3h × 5 dias/semana, 40 min/peça = 97 peças/mês.'}
};

const CONCORRENTES={
 biquini:{min:36.69,max:79.09,marca:165.9,nota:'Faixa real conferida dez/2026: conjuntos populares Shopee R$ 36,69–79,09; marcas R$ 165,90+. Fonte na página Fontes.'},
 maio:{min:40.39,max:187.6,marca:399.9,nota:'Faixa real conferida dez/2026: maiô promocional R$ 40,39 a marcas R$ 187,60–399,90. Fonte na página Fontes.'},
 short:{min:39.9,max:99.9,marca:149.9,nota:'Sem faixa fechada conferida para short nesta rodada: valores editáveis de simulação. Confere anúncios atuais antes de precificar.'}
};
function ilustracao(k){
 const c={biquini:'#0ea5e9',maio:'#db2777',short:'#0f766e'}[k]||'#0f766e';
 const forma=k==='biquini'
  ?`<path d="M28 38 Q45 18 62 38 Q78 18 95 38 L88 62 Q62 48 35 62 Z" fill="${c}"/><path d="M35 82 Q62 68 88 82 L82 108 Q62 98 41 108 Z" fill="${c}" opacity=".78"/><path d="M62 38 L62 68" stroke="#fff" stroke-width="3" stroke-dasharray="4 4"/>`
  :k==='maio'
  ?`<path d="M42 22 Q62 38 82 22 L88 72 Q92 102 74 112 L50 112 Q32 102 36 72 Z" fill="${c}"/><path d="M40 62 Q62 74 84 62" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="5 4"/>`
  :`<path d="M34 34 L90 34 L96 92 L70 92 L62 62 L54 92 L28 92 Z" fill="${c}"/><rect x="34" y="34" width="56" height="12" rx="4" fill="#17202e" opacity=".28"/><path d="M34 58 Q62 68 90 58" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="4 4"/>`;
 return `<svg class="produto-arte" viewBox="0 0 124 124" role="img" aria-label="Ilustração do produto, sem pessoa e sem marca"><title>Ilustração de biquíni, maiô ou short de academia</title><rect x="4" y="4" width="116" height="116" rx="22" fill="color-mix(in srgb, ${c} 13%, transparent)"/>${forma}</svg>`;
}
function kitConta(canal){
 const atual=EXEMPLOS[EXEMPLO_ATIVO], outro=EXEMPLOS[EXEMPLO_ATIVO==='short'?'biquini':'short'];
 const preco=(atual.preco+outro.preco)*(1-S.kitDesconto/100);
 return {atual,outro,preco,conta:conta(canal,{preco,pecas:Math.min(atual.pecas,outro.pecas),tecido:atual.tecido+outro.tecido,aviamento:atual.aviamento+outro.aviamento,embalagem:Math.max(atual.embalagem,outro.embalagem)+1,tempo:atual.tempo+outro.tempo})};
}
function anuncioTexto(){
 const ex=EXEMPLOS[EXEMPLO_ATIVO], marca=S.marcaNome||'Minha loja';
 const medidas=EXEMPLO_ATIVO==='short'?'P cintura 64–70 cm · M 70–76 · G 76–84 · GG 84–92 (confere tua modelagem)':'P busto 82–88 cm · M 88–94 · G 94–102 · GG 102–110 (confere tua modelagem)';
 return {
  titulo:`${ex.nome} ${marca} — P ao GG, várias cores, feito no Brasil`,
  descricao:`${ex.nome} confeccionado com tecido de praia/academia, acabamento reforçado e grade P ao GG.\n\nMedidas: ${medidas}.\nCores: confirma disponibilidade antes de fechar.\nTroca: por tamanho/cor conforme política da loja e regras do canal.\nPrazo: produção/postagem combinada no pedido.`,
  mensagem:`Oi! Vi o ${ex.nome} da ${marca} por ${fmt(S.preco)}. Tem no meu tamanho e cor? Pode me passar medidas, prazo e como funciona a troca?`
 };
}
function planoProducao(mPronto){
 const m=mPronto||melhor(), meta=+S.metaLucroMes||0;
 let pecasMeta=Infinity;
 if(m.antesFixos>0){let lo=1,hi=50000;if(conta(m.canal,{pecas:hi}).lucroMes>=meta){while(lo<hi){const mid=Math.floor((lo+hi)/2);if(conta(m.canal,{pecas:mid}).lucroMes>=meta)hi=mid;else lo=mid+1}pecasMeta=lo}}
 const pecasSemana=isFinite(pecasMeta)?Math.ceil(pecasMeta/4.33):Infinity;
 const tecidoComprar=isFinite(pecasMeta)?S.metragem*pecasMeta*(1+S.perda/100):Infinity;
 const horas=isFinite(pecasMeta)?pecasMeta*S.tempo/60:Infinity;
 return {m,meta,pecasMeta,pecasSemana,tecidoComprar,horas};
}
function estoqueGrade(){
 const tamanhos=[['P',S.estP,25],['M',S.estM,40],['G',S.estG,25],['GG',S.estGG,10]];
 const total=tamanhos.reduce((a,x)=>a+(+x[1]||0),0);
 return tamanhos.map(([t,estoque,share])=>{const demanda=S.pecas*share/100;const porCor=Math.max(1,+S.cores||1);return{t,estoque:+estoque||0,share,demanda,porCor:(+estoque||0)/porCor,risco:(+estoque||0)>demanda*1.5?'encalhe':((+estoque||0)<demanda*.6?'falta/troca':'ok')}}).concat([{total}]);
}
function limiteTroca(canal){
 let lo=0,hi=100;for(let i=0;i<40;i++){const mid=(lo+hi)/2;if(conta(canal,{devolucao:mid}).lucro>0)lo=mid;else hi=mid}return lo;
}

function rolarParaDetalhe(){const alvo=$('deck')||$('pizzaAtual')||$('resultadoCanais');if(!alvo)return;const reduz=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;requestAnimationFrame(()=>alvo.scrollIntoView({behavior:reduz?'auto':'smooth',block:'start'}))}
function precoLucrativoAtual(ex){
 // Menor preço ,90 com lucro >= R$ 3/peça em ML, Shopee, direta e combinado,
 // usando os custos que estão na conta agora (não apaga edição do usuário).
 const op={...ex,pecas:capacidadeManha(ex.tempo).pecas};
 let preco=39.9;
 for(let i=0;i<500;i++){
  const cs=['ml','shopee','direta'].map(c=>conta(c,{...op,preco}));
  if(cs.every(c=>c.lucro>=3)&&contaCombinada({...op,preco}).lucro>=3)break;
  preco=Math.round((preco+1)*100)/100;
 }
 return preco;
}
function aplicarExemplo(k,canal,rolar){if(!EXEMPLOS[k])return;EXEMPLO_ATIVO=k;FATIA_SEL=null;Object.assign(S,EXEMPLOS[k]);S.pecas=capacidadeManha(EXEMPLOS[k].tempo).pecas;S.preco=precoLucrativoAtual(EXEMPLOS[k]);CANAL_SEL=canal||'combinado';preencher();salvar();render();const n=$('notaExemplo');if(n)n.textContent=EXEMPLOS[k].nota;if(rolar)rolarParaDetalhe()}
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
function cardCanal(c,ehMelhor){const sel=CANAL_SEL===c.canal;const mixLinha=c.canal==='combinado'?`<br>🔀 Peças/mês: <b>${c.pecasCanal.ml.toFixed(0)} ML · ${c.pecasCanal.shopee.toFixed(0)} Shopee · ${c.pecasCanal.direta.toFixed(0)} direta</b> (de ${c.pecas})`:'';return `<button type="button" class="card ${sel?'sel':''}" data-canal="${c.canal}" aria-pressed="${sel}"><p class="kicker">${c.envioRotulo}</p><h3>${c.nome}${ehMelhor?'<span class="selo-melhor">★ MELHOR</span>':''}</h3><div class="lucro-grande ${c.lucro>=0?'pos':'neg'}">${fmt(c.lucro)}<small style="font-size:15px;color:var(--mut)"> /peça</small></div><p><b>${fmt(c.lucroMes)}/mês</b> · margem ${pct(c.margem)}<br>Antes dos fixos, jurídico, escondidos e 13º/férias do mês ${fmt(c.antesFixos)} · equilíbrio ${isFinite(c.equilibrio)?c.equilibrio+' peças/mês':'não fecha'}${mixLinha}<br>🧾 Imposto: <b>${fmt(c.impostoMes.total)}/mês</b> (${fmt(c.partes['Imposto'])}/peça)<br>⭐ Preço recomendado: <b class="preco-recomendado">${fmt(precoRecomendado(c.canal))}</b> <small>(custos + 15% de margem, sem tua meta)</small><br>🎯 Preço da tua meta: <b>${fmt(precoIdeal(c.canal))}</b></p></button>`}
function exemplosJuntos(){
 return Object.entries(EXEMPLOS).map(([k,ex])=>{const cs=canaisComCombinado(ex),m=[...cs].sort((a,b)=>b.lucro-a.lucro)[0],ativo=k===EXEMPLO_ATIVO;
 return `<article class="exemplo-card ${ativo?'selecionado':''}" data-exemplo-card="${k}"><button type="button" class="exemplo-top exemplo-escolher" data-exemplo-escolher="${k}" aria-pressed="${ativo}" aria-label="Simular ${ex.nome}">${ilustracao(k)}<span class="exemplo-nome">${ex.nome}${ativo?'<span class="exemplo-check" aria-hidden="true">✓ selecionado</span>':''}</span><span>${fmt(ex.preco)} · ${ex.pecas} peças/mês</span><span class="exemplo-dica">Toca para simular ↑</span></button><div class="exemplo-canais" role="group" aria-label="Canal de venda de ${ex.nome}">${cs.map(c=>{const sel=ativo&&CANAL_SEL===c.canal;return `<button type="button" class="exemplo-canal ${c.canal===m.canal?'melhor':''} ${sel?'selecionado':''}" data-exemplo-canal="${k}" data-canal-escolher="${c.canal}" aria-pressed="${sel}" aria-label="Simular ${ex.nome} em ${c.nome}"><small>${c.nome}${c.canal===m.canal?' ★ MELHOR':''}${sel?' · ✓':''}</small><span class="exemplo-valores"><span class="lucro-grande ${c.lucro>=0?'pos':'neg'}">${fmt(c.lucro)}</span><span class="exemplo-mes">${fmt(c.lucroMes)}/mês · ${pct(c.margem)}</span><span class="exemplo-rec">⭐ recomendado ${fmt(precoRecomendado(c.canal,ex))}</span></span></button>`}).join('')}</div><details class="fonte" ${ativo?'open':''}><summary>Fonte e limite do exemplo</summary><p>${ex.nota}</p></details></article>`}).join('');
}

// ---- Plano recomendado completo: preço + volume da manhã + canal ----
// Recomendado isolado por campo não basta: aplicar recomendados precisa
// fechar a operação com lucro na capacidade real das manhãs do Matheus.
function capacidadeManha(tempo){
 const horasEl=typeof document!=='undefined'?document.getElementById('capHorasManha'):null;
 const diasEl=typeof document!=='undefined'?document.getElementById('capDiasSemana'):null;
 const horas=Math.max(0,horasEl?parseFloat(horasEl.value)||0:+S.horasLivresDia||3);
 const dias=Math.min(7,Math.max(0,diasEl?parseFloat(diasEl.value)||0:+S.diasSemana||5));
 const t=Math.max(1,tempo||S.tempo||50);
 return{horas,dias,horasMes:horas*dias*4.33,pecas:Math.max(1,Math.floor(horas*dias*4.33*60/t))};
}
const RECOMENDADO_CUSTOS={fixoAluguel:0,fixoEnergia:90,fixoInternet:80,fixoEquipe:0,fixoContador:120,fixoSoftware:49,fixoMarketing:150,fixoOutros:60,anuncios:5,manutMes:25,mixML:50,mixShopee:20,mixDireta:30};
function planoRecomendado(ex){
 const base=ex||EXEMPLOS[EXEMPLO_ATIVO];
 const cap=capacidadeManha(base.tempo);
 const mix={ml:50,shopee:20,direta:30};
 const antes={};Object.keys(RECOMENDADO_CUSTOS).forEach(k=>antes[k]=S[k]);
 Object.assign(S,RECOMENDADO_CUSTOS);
 try{
  const op={...base,pecas:cap.pecas};
  let preco=Math.ceil(precoRecomendado('combinado',op)-0.9)+0.9;
  let contaPlano=contaCombinada({...op,preco});
  for(let i=0;i<30&&(contaPlano.lucro<=0||contaPlano.margem<15);i++){preco+=1;contaPlano=contaCombinada({...op,preco})}
  const canaisPlano=['ml','shopee','direta'].map(c=>conta(c,{...op,preco}));
  return{exemplo:base.nome,preco,pecas:cap.pecas,tempo:base.tempo,horas:cap.horas,dias:cap.dias,horasMes:cap.horasMes,
   mix,rotuloMix:'50% ML · 20% Shopee · 30% direta',lucro:contaPlano.lucro,lucroMes:contaPlano.lucroMes,
   margem:contaPlano.margem,conta:contaPlano,canais:canaisPlano};
 }finally{Object.assign(S,antes)}
}
function aplicarPlanoRecomendado(){
 const plano=planoRecomendado();
 Object.assign(S,RECOMENDADO_CUSTOS);
 S.preco=plano.preco;S.pecas=plano.pecas;S.mixML=plano.mix.ml;S.mixShopee=plano.mix.shopee;S.mixDireta=plano.mix.direta;
 S.horasLivresDia=plano.horas;S.diasSemana=plano.dias;CANAL_SEL='combinado';FATIA_SEL=null;
 preencher();sincronizarControlesMix();salvar();render();
 return plano;
}

// ---- Plano enxuto da Costura: preço menor, ainda lucrando em cada canal ----
// Casa, sem funcionário/aluguel, gastos do mês cortados. Imposto, advogado,
// escondidos, pró-labore + 13º da dona e o tempo de costura continuam na conta.
// Preço enxuto = menor preço ,90 com lucro >= R$ 3,00/peça em ML, Shopee,
// direta E combinado, no volume que cabe nas manhãs.
const ENXUTO_COSTURA={fixoAluguel:0,fixoEnergia:60,fixoInternet:60,fixoEquipe:0,fixoContador:60,fixoSoftware:0,fixoMarketing:30,fixoOutros:20,anuncios:2,manutMes:15,mixML:50,mixShopee:20,mixDireta:30};
function planoEnxuto(ex){
 const base=ex||EXEMPLOS[EXEMPLO_ATIVO];
 const cap=capacidadeManha(base.tempo);
 const antes={};Object.keys(ENXUTO_COSTURA).forEach(k=>antes[k]=S[k]);
 Object.assign(S,ENXUTO_COSTURA);
 try{
  const op={...base,pecas:cap.pecas};
  let preco=39.9,cs,comb;
  for(let i=0;i<400;i++){
   cs=['ml','shopee','direta'].map(c=>conta(c,{...op,preco}));
   comb=contaCombinada({...op,preco});
   if(cs.every(c=>c.lucro>=3)&&comb.lucro>=3)break;
   preco=Math.round((preco+1)*100)/100;
  }
  return{exemplo:base.nome,preco,pecas:cap.pecas,tempo:base.tempo,horas:cap.horas,dias:cap.dias,horasMes:cap.horasMes,
   mix:{ml:50,shopee:20,direta:30},rotuloMix:'50% ML · 20% Shopee · 30% direta',
   lucro:comb.lucro,lucroMes:comb.lucroMes,margem:comb.margem,conta:comb,canais:cs,
   custos:{...ENXUTO_COSTURA},fixosMes:230};
 }finally{Object.assign(S,antes)}
}
function aplicarPlanoEnxuto(){
 const plano=planoEnxuto();
 Object.assign(S,ENXUTO_COSTURA);
 S.preco=plano.preco;S.pecas=plano.pecas;S.horasLivresDia=plano.horas;S.diasSemana=plano.dias;
 CANAL_SEL='combinado';FATIA_SEL=null;
 preencher();sincronizarControlesMix();salvar();render();
 return plano;
}

// ---- Migração única: abrir lucrativo, sem apagar edição do usuário ----
// Estado salvo que é só o exemplo antigo (ex.: short R$ 69,90 combinado
// negativo) vira plano enxuto do mesmo exemplo. Valor que o usuário mudou
// de verdade (fora dos padrões conhecidos) fica como está.
const EXEMPLO_PRECO_ANTIGO={biquini:89.9,maio:119.9,short:69.9};
const VALORES_CONHECIDOS={fixoAluguel:[0],fixoEnergia:[90,60],fixoInternet:[80,60],fixoEquipe:[0],fixoContador:[120,60],fixoSoftware:[49,0],fixoMarketing:[150,30],fixoOutros:[60,20],anuncios:[5,2],manutMes:[25,15]};
function migrarPlanoInicial(){
 if(SALVO_BRUTO&&SALVO_BRUTO.planoInicialLucrativo)return;
 S.planoInicialLucrativo=1;
 if(!SALVO_BRUTO||!Object.keys(SALVO_BRUTO).length){EXEMPLO_ATIVO='biquini';CANAL_SEL='combinado';S.exemploAtivo=EXEMPLO_ATIVO;S.canalSel=CANAL_SEL;gravarEstadoAgora();return}
 const chave=Object.keys(EXEMPLOS).find(k=>{const ex=EXEMPLOS[k];
  return Math.abs((+S.tecido||0)-ex.tecido)<0.01&&Math.abs((+S.aviamento||0)-ex.aviamento)<0.01&&
   Math.abs((+S.embalagem||0)-ex.embalagem)<0.01&&(+S.tempo||0)===ex.tempo&&(+S.pecas||0)===ex.pecas&&
   [EXEMPLO_PRECO_ANTIGO[k],ex.preco,planoRecomendado(ex).preco].some(p=>Math.abs((+S.preco||0)-p)<0.01)});
 if(!chave){
  // Edição genuína: preserva todos os valores; só marca a migração feita.
  if(SALVO_BRUTO.exemploAtivo&&EXEMPLOS[SALVO_BRUTO.exemploAtivo])EXEMPLO_ATIVO=SALVO_BRUTO.exemploAtivo;
  CANAL_SEL=SALVO_BRUTO.canalSel||null;
  S.exemploAtivo=EXEMPLO_ATIVO;S.canalSel=CANAL_SEL;gravarEstadoAgora();return;
 }
 const ex=EXEMPLOS[chave];EXEMPLO_ATIVO=chave;
 const jaRecomendado=Math.abs((+S.preco||0)-planoRecomendado(ex).preco)<0.01;
 if(!jaRecomendado){
  Object.keys(ENXUTO_COSTURA).forEach(k=>{
   if(k.startsWith('mix'))return;
   const conhecidos=VALORES_CONHECIDOS[k];
   if(!conhecidos||conhecidos.some(v=>Math.abs((+S[k]||0)-v)<0.01))S[k]=ENXUTO_COSTURA[k];
  });
  if(S.mixML===40&&S.mixShopee===40&&S.mixDireta===20){S.mixML=50;S.mixShopee=20;S.mixDireta=30}
  S.preco=precoLucrativoAtual(ex);S.pecas=capacidadeManha(ex.tempo).pecas;
  const rbtAntigo=Math.round(EXEMPLO_PRECO_ANTIGO[chave]*ex.pecas*12);
  if(!SALVO_BRUTO.rbt12||Math.abs((+S.rbt12||0)-rbtAntigo)<=2||(+S.rbt12||0)===83068)S.rbt12=Math.round(S.preco*S.pecas*12);
 }
 CANAL_SEL='combinado';S.exemploAtivo=EXEMPLO_ATIVO;S.canalSel=CANAL_SEL;
 gravarEstadoAgora();
}
migrarPlanoInicial();

function relatorioHTML(){
 const data=new Date().toLocaleString('pt-BR');
 const blocos=Object.values(EXEMPLOS).map(ex=>{const cs=canaisComCombinado(ex),m=[...cs].sort((a,b)=>b.lucro-a.lucro)[0],comb=cs[3];
 return `<div class="print-exemplo"><h2>${ex.nome} — ticket ${fmt(ex.preco)} · ${ex.pecas} peças/mês · melhor: ${m.nome}</h2><div class="print-canais">${cs.map(c=>`<div class="print-canal"><b>${c.nome}</b><div class="lucro ${c.lucro>=0?'pos':'neg'}">${fmt(c.lucro)}/peça</div>${fmt(c.lucroMes)}/mês · margem ${pct(c.margem)}<br><small>${c.envioRotulo}</small></div>`).join('')}</div>${pizzaHTML(m,true)}<p class="mini">Imposto ${fmt(m.impostoMes.total)}/mês (${m.impostoMes.rotulo}) · fixos ${fmt(somaFixos())}/mês · ⚖️ advogado/processo ${fmt(m.juridicoMes)}/mês (${fmt(m.juridicoPeca)}/peça) · 🕳️ custos escondidos ${fmt(m.ocultosMes)}/mês (${fmt(m.ocultosPeca)}/peça) · 🎄 provisão 13º/férias/encargos ${fmt(m.folhaMes)}/mês (${fmt(m.folhaPeca)}/peça) · equilíbrio ${isFinite(m.equilibrio)?m.equilibrio+' peças':'não fecha'} · ⭐ preço recomendado ${fmt(precoRecomendado(m.canal,ex))} (custos + 15%, sem meta) · 🎯 preço da meta ${fmt(precoIdeal(m.canal,ex))}<br>🔀 <b>Combinado ${comb.rotuloMix}:</b> lucro final ponderado <b>${fmt(comb.lucro)}/peça · ${fmt(comb.lucroMes)}/mês</b> · ⭐ recomendado combinado ${fmt(precoRecomendado('combinado',ex))} · imposto ${fmt(comb.impostoMes.total)}/mês já descontado 1x.</p></div>`}).join('');
 return `<div class="print-doc"><div class="print-top" style="background:linear-gradient(115deg,#062e2b,${S.marcaCor||'#0b7a6e'} 58%,#b96a00)"><div><small>${(S.marcaNome||'Costura que Vende').toUpperCase()} · MERCADO LIVRE x SHOPEE x DIRETA</small><h1>Lucro dos 3 exemplos</h1><p class="print-marca">${S.marcaContato||''}</p></div><div class="data">Gerado em ${data}<br>Estimativa editável<br>Confirmar taxas no app/contrato</div></div><div class="print-rec"><b>Operação completa:</b> tecido, aviamento, perda, tempo/mão de obra, máquina, energia, embalagem, comissão, frete, devolução, anúncio, imposto, fixos, reserva de advogado/processo, os 5 custos escondidos, provisão 13º/férias/encargos e lucro. Biquíni/maiô têm sazonalidade e troca por tamanho/cor; short de academia ajuda fora do verão.</div>${(()=>{const pl=planoRecomendado();return `<div class="print-rec"><b>⭐ Plano recomendado com lucro (manhãs):</b> ${pl.exemplo} a <b>${fmt(pl.preco)}</b>, <b>${pl.pecas} peças/mês</b> (${pl.horas}h × ${pl.dias} dias/semana, ${pl.tempo} min/peça), canal <b>${pl.rotuloMix}</b> → lucro final <b>${fmt(pl.lucro)}/peça · ${fmt(pl.lucroMes)}/mês</b>, margem ${pct(pl.margem)}. Preço/volume/canal juntos; campo isolado não garante lucro.</div>`})()}${(()=>{const en=planoEnxuto(),rc=planoRecomendado();return `<div class="print-rec"><b>🌱 Plano enxuto x ⭐ recomendado (só costura, manhãs):</b> enxuto <b>${fmt(en.preco)}</b> → ML ${fmt(en.canais[0].lucro)} · Shopee ${fmt(en.canais[1].lucro)} · direta ${fmt(en.canais[2].lucro)} · combinado <b>${fmt(en.lucro)}/peça · ${fmt(en.lucroMes)}/mês</b>. Recomendado <b>${fmt(rc.preco)}</b> → combinado <b>${fmt(rc.lucro)}/peça · ${fmt(rc.lucroMes)}/mês</b>. Mesmo volume: ${en.pecas} peças/mês.</div>`})()}${blocos}<p class="print-fontes">Fontes/limites na página Fontes. Taxas dez/2026 conferidas em guias das políticas oficiais; categoria, peso, reputação e programa mudam a cobrança.</p></div>`;
}

// ---- PDF direto (download), sem depender da impressão do Android ----
// A impressão escondia o relatório dentro do <main> em várias páginas e
// gerava página vazia. Aqui o PDF é montado e baixado direto, legível.
function montarPdfDeJpegs(paginas){
 const enc=new TextEncoder();let objetos=[];
 const add=conteudo=>{objetos.push(typeof conteudo==='string'?enc.encode(conteudo):conteudo);return objetos.length};
 const idCatalogo=1,idPaginas=2;objetos=[null,null];
 const idsPagina=[];
 paginas.forEach(pg=>{
  const idImagem=add(pg.bytes);
  const conteudo='q '+pg.larguraPt+' 0 0 '+pg.alturaPt+' 0 0 cm /Im'+idImagem+' Do Q';
  const idConteudo=add(conteudo);
  const idPagina=add('');idsPagina.push(idPagina);
  objetos[idImagem-1]=(()=>{const cab=enc.encode('<< /Type /XObject /Subtype /Image /Width '+pg.width+' /Height '+pg.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+pg.bytes.length+' >>\nstream\n');const fim=enc.encode('\nendstream');const tudo=new Uint8Array(cab.length+pg.bytes.length+fim.length);tudo.set(cab);tudo.set(pg.bytes,cab.length);tudo.set(fim,cab.length+pg.bytes.length);return tudo})();
  objetos[idConteudo-1]=enc.encode('<< /Length '+conteudo.length+' >>\nstream\n'+conteudo+'\nendstream');
  objetos[idPagina-1]=enc.encode('<< /Type /Page /Parent '+idPaginas+' 0 R /MediaBox [0 0 '+pg.larguraPt+' '+pg.alturaPt+'] /Resources << /XObject << /Im'+idImagem+' '+idImagem+' 0 R >> >> /Contents '+idConteudo+' 0 R >>');
 });
 objetos[idCatalogo-1]=enc.encode('<< /Type /Catalog /Pages '+idPaginas+' 0 R >>');
 objetos[idPaginas-1]=enc.encode('<< /Type /Pages /Kids ['+idsPagina.map(i=>i+' 0 R').join(' ')+'] /Count '+idsPagina.length+' >>');
 let saida='%PDF-1.4\n';const partes=[enc.encode(saida)];let offset=saida.length;const offsets=[];
 objetos.forEach((obj,i)=>{offsets.push(offset);const cab=enc.encode((i+1)+' 0 obj\n'),fim=enc.encode('\nendobj\n');partes.push(cab,obj,fim);offset+=cab.length+obj.length+fim.length});
 const xref=offset;let rodape='xref\n0 '+(objetos.length+1)+'\n0000000000 65535 f \n';
 offsets.forEach(o=>{rodape+=String(o).padStart(10,'0')+' 00000 n \n'});
 rodape+='trailer\n<< /Size '+(objetos.length+1)+' /Root '+idCatalogo+' 0 R >>\nstartxref\n'+xref+'\n%%EOF';
 partes.push(enc.encode(rodape));
 return new Blob(partes,{type:'application/pdf'});
}
function canvasParaJpeg(cv){
 return new Promise((resolve,reject)=>cv.toBlob(async b=>{
  if(!b)return reject(new Error('imagem do PDF não gerada'));
  resolve({bytes:new Uint8Array(await b.arrayBuffer()),width:cv.width,height:cv.height});
 },'image/jpeg',0.92));
}
async function baixarPdfDeCanvas(canvases,nome,larguraPt,alturaPt){
 const paginas=[];
 for(const cv of canvases){const pg=await canvasParaJpeg(cv);pg.larguraPt=larguraPt;pg.alturaPt=alturaPt;paginas.push(pg)}
 const a=document.createElement('a');a.href=URL.createObjectURL(montarPdfDeJpegs(paginas));a.download=nome;
 document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function pdfTexto(x,texto,px,py,largura,alturaLinha){
 const palavras=String(texto).split(' ');let linha='',y=py;
 palavras.forEach(palavra=>{const teste=linha?linha+' '+palavra:palavra;
  if(x.measureText(teste).width>largura&&linha){x.fillText(linha,px,y);y+=alturaLinha;linha=palavra}else linha=teste});
 if(linha){x.fillText(linha,px,y);y+=alturaLinha}
 return y;
}
function pdfPaginaRelatorio(pagina){
 const cv=document.createElement('canvas');cv.width=1240;cv.height=1754;const x=cv.getContext('2d');
 x.fillStyle='#ffffff';x.fillRect(0,0,1240,1754);
 x.fillStyle='#062e2b';x.fillRect(0,0,1240,210);x.fillStyle='#ffd166';x.fillRect(0,210,1240,12);
 x.fillStyle='#ffd166';x.font='800 30px system-ui,sans-serif';x.fillText('COSTURA QUE VENDE · MERCADO LIVRE x SHOPEE x DIRETA',64,72);
 x.fillStyle='#ffffff';x.font='950 62px system-ui,sans-serif';x.fillText(pagina===1?'Lucro dos 3 exemplos':'Plano recomendado com lucro',64,148);
 x.font='600 28px system-ui,sans-serif';x.fillText(new Date().toLocaleString('pt-BR')+' · estimativa editável · confirmar taxas no app',64,190);
 let y=290;
 if(pagina===1){
  const pl=planoRecomendado();
  x.fillStyle='#fff7d6';x.strokeStyle='#b96a00';x.lineWidth=4;
  x.beginPath();x.roundRect(64,y,1112,396,28);x.fill();x.stroke();
  x.fillStyle='#17202e';x.font='900 38px system-ui,sans-serif';
  y=pdfTexto(x,'⭐ Plano que fecha com lucro nas tuas manhãs',96,y+62,1048,48);
  x.font='950 58px system-ui,sans-serif';x.fillStyle='#0b6b4f';
  y=pdfTexto(x,fmt(pl.lucro)+'/peça · '+fmt(pl.lucroMes)+'/mês',96,y+18,1048,68);
  x.fillStyle='#17202e';x.font='700 34px system-ui,sans-serif';
  y=pdfTexto(x,pl.exemplo+' a '+fmt(pl.preco)+' · '+pl.pecas+' peças/mês ('+pl.horas+'h × '+pl.dias+' dias/semana) · '+pl.rotuloMix+' · margem '+pct(pl.margem),96,y+8,1048,44);
  const enx=planoEnxuto();
  x.font='800 34px system-ui,sans-serif';x.fillStyle='#0b6b4f';
  y=pdfTexto(x,'🌱 Enxuto (preço menor): '+fmt(enx.preco)+' → '+fmt(enx.lucro)+'/peça · '+fmt(enx.lucroMes)+'/mês',96,y+10,1048,44);
  y+=40;
  Object.values(EXEMPLOS).forEach(ex=>{
   const cs=canaisComCombinado(ex);
   x.fillStyle='#17202e';x.font='950 42px system-ui,sans-serif';
   y=pdfTexto(x,ex.nome+' — '+fmt(ex.preco)+' · '+ex.pecas+' peças/mês',64,y,1112,46);
   cs.forEach(c=>{
    x.font='700 34px system-ui,sans-serif';x.fillStyle='#17202e';
    x.fillText(c.nome,88,y);
    x.font='950 40px system-ui,sans-serif';x.fillStyle=c.lucro>=0?'#0b6b4f':'#c81e1e';
    const txt=fmt(c.lucro)+'/peça · '+fmt(c.lucroMes)+'/mês';
    x.fillText(txt,1176-x.measureText(txt).width,y);y+=50;
   });
   y+=18;
  });
 }else{
  Object.values(EXEMPLOS).forEach(ex=>{
   const pl=planoRecomendado(ex);
   x.fillStyle='#e9f8f1';x.strokeStyle='#0b7a6e';x.lineWidth=3;
   x.beginPath();x.roundRect(64,y-48,1112,320,28);x.fill();x.stroke();
   x.fillStyle='#17202e';x.font='950 40px system-ui,sans-serif';
   y=pdfTexto(x,ex.nome+': '+fmt(pl.preco)+' · '+pl.pecas+' peças/mês',96,y+8,1048,48);
   x.font='700 30px system-ui,sans-serif';
   y=pdfTexto(x,'Canal: '+pl.rotuloMix+' · tempo '+pl.tempo+' min/peça · '+pl.horasMes.toFixed(1)+'h/mês de manhã',96,y+4,1048,38);
   x.font='950 50px system-ui,sans-serif';x.fillStyle='#0b6b4f';
   y=pdfTexto(x,'Lucro final '+fmt(pl.lucro)+'/peça · '+fmt(pl.lucroMes)+'/mês',96,y+14,1048,58);
   x.fillStyle='#17202e';x.font='650 29px system-ui,sans-serif';
   y=pdfTexto(x,'Por canal: '+pl.canais.map(c=>c.nome+' '+fmt(c.lucro)).join(' · ')+' · margem combinada '+pct(pl.margem),96,y+4,1048,36);
   const enx2=planoEnxuto(ex);
   x.font='800 30px system-ui,sans-serif';x.fillStyle='#0b6b4f';
   y=pdfTexto(x,'🌱 Enxuto: '+fmt(enx2.preco)+' → '+fmt(enx2.lucro)+'/peça · '+fmt(enx2.lucroMes)+'/mês',96,y+6,1048,38);
   y+=34;
  });
  x.fillStyle='#17202e';x.font='650 28px system-ui,sans-serif';
  y=pdfTexto(x,'Conta completa: tecido, aviamento, perda, tempo, máquina, embalagem, comissão, frete, troca, anúncio, imposto, fixos, advogado/processo, custos escondidos e 13º/férias. Preço maior pode vender menos: o plano mostra o preço necessário, não garante demanda.',64,y,1112,38);
 }
 x.fillStyle='#5b6b82';x.font='600 26px system-ui,sans-serif';
 x.fillText('Página '+pagina+' de 2 · Fontes e limites na página Fontes do site.',64,1688);
 return cv;
}
async function baixarPDF(){
 salvar();
 await baixarPdfDeCanvas([pdfPaginaRelatorio(1),pdfPaginaRelatorio(2)],'costura-lucro-3-exemplos.pdf',595,842);
}

function baixarCSV(){
 salvar();
 const nomeCanal={ml:'Mercado Livre',shopee:'Shopee',direta:'Venda direta',combinado:'ML + Shopee + direta'};
 const r2=v=>Math.round(v*100)/100;
 const M=v=>({v:r2(v),f:'moeda'}),P=v=>({v:Math.round(v*10)/10,f:'pct'}),I=v=>({v:Math.round(v),f:'int'}),N=v=>({v:r2(v),f:'num'});
 const exemplos=Object.values(EXEMPLOS);
 const dados=[];
 exemplos.forEach(ex=>canaisComCombinado(ex).forEach(c=>dados.push({ex,c})));
 const combDe=ex=>canaisComCombinado(ex)[3];
 /* Aba principal enxuta p/ celular: 5 colunas, lucro grande em R$.
    A informação completa vai nas abas seguintes, também verticais e
    legíveis no celular (pedido 21/12: faltava informação vs Delivery). */
 const resumo=[['Exemplo','Canal','Lucro por peça','Lucro no mês','Margem']];
 dados.forEach(({ex,c})=>resumo.push([ex.nome+'\n'+fmt(c.preco)+' · '+c.pecas+' peças/mês',nomeCanal[c.canal]||c.nome,r2(c.lucro),r2(c.lucroMes),Math.round(c.margem*10)/10]));

 /* Resumo e planos: um exemplo por coluna, item por linha. */
 const planos=[['Item',...exemplos.map(e=>e.nome)]];
 const linhaPlano=(rotulo,fn)=>planos.push([rotulo,...exemplos.map(fn)]);
 planos.push(['§ Preço e lucro de agora (combinado)']);
 linhaPlano('Preço atual',ex=>M(ex.preco));
 linhaPlano('Peças/mês (manhãs)',ex=>I(capacitySegura(ex)));
 function capacitySegura(ex){return capacidadeManha(ex.tempo).pecas}
 linhaPlano('Faturamento/mês',ex=>M(ex.preco*combDe(ex).pecas));
 linhaPlano('💰 Lucro combinado/peça',ex=>M(combDe(ex).lucro));
 linhaPlano('💰 Lucro combinado/mês',ex=>M(combDe(ex).lucroMes));
 linhaPlano('Margem combinada',ex=>P(combDe(ex).margem));
 linhaPlano('Custo total/peça',ex=>M(combDe(ex).custo));
 linhaPlano('Equilíbrio (peças/mês)',ex=>isFinite(combDe(ex).equilibrio)?I(combDe(ex).equilibrio):'não fecha');
 linhaPlano('🧾 Imposto/mês',ex=>M(combDe(ex).impostoMes.total));
 linhaPlano('🧾 Imposto/peça',ex=>M(combDe(ex).partes['Imposto']));
 planos.push(['§ 🌱 Plano enxuto (preço menor, lucro em cada canal)']);
 linhaPlano('🌱 Preço enxuto',ex=>M(planoEnxuto(ex).preco));
 linhaPlano('🌱 Lucro combinado/peça',ex=>M(planoEnxuto(ex).lucro));
 linhaPlano('🌱 Lucro combinado/mês',ex=>M(planoEnxuto(ex).lucroMes));
 linhaPlano('🌱 Lucro ML/peça',ex=>M(planoEnxuto(ex).canais[0].lucro));
 linhaPlano('🌱 Lucro Shopee/peça',ex=>M(planoEnxuto(ex).canais[1].lucro));
 linhaPlano('🌱 Lucro direta/peça',ex=>M(planoEnxuto(ex).canais[2].lucro));
 planos.push(['§ ⭐ Plano recomendado (margem 15%) e 🎯 meta']);
 linhaPlano('⭐ Preço recomendado combinado',ex=>M(planoRecomendado(ex).preco));
 linhaPlano('⭐ Lucro combinado/peça',ex=>M(planoRecomendado(ex).lucro));
 linhaPlano('⭐ Lucro combinado/mês',ex=>M(planoRecomendado(ex).lucroMes));
 linhaPlano('⭐ Recomendado Mercado Livre',ex=>M(precoRecomendado('ml',ex)));
 linhaPlano('⭐ Recomendado Shopee',ex=>M(precoRecomendado('shopee',ex)));
 linhaPlano('⭐ Recomendado venda direta',ex=>M(precoRecomendado('direta',ex)));
 linhaPlano('🎯 Preço da tua meta (combinado)',ex=>M(precoIdeal('combinado',ex)));
 linhaPlano('Mix dos planos',()=>'50% ML · 20% Shopee · 30% direta');

 /* Custos por peça: a pizza aberta, combinado, em R$ e % do preço. */
 const custos=[['Custo por peça (combinado)',...exemplos.map(e=>e.nome)]];
 const nomesPartes=Object.keys(combDe(exemplos[0]).partes);
 nomesPartes.forEach(n=>custos.push([n,...exemplos.map(ex=>M(combDe(ex).partes[n]))]));
 custos.push(['CUSTO TOTAL/peça',...exemplos.map(ex=>M(combDe(ex).custo))]);
 custos.push(['Preço',...exemplos.map(ex=>M(ex.preco))]);
 custos.push(['💰 LUCRO FINAL/peça',...exemplos.map(ex=>M(combDe(ex).lucro))]);
 custos.push(['§ Quanto cada custo pesa no preço']);
 nomesPartes.forEach(n=>custos.push([n,...exemplos.map(ex=>P(ex.preco?combDe(ex).partes[n]/ex.preco*100:0))]));
 custos.push(['💰 Lucro (margem)',...exemplos.map(ex=>P(combDe(ex).margem))]);

 /* Canais e logística: comissão, frete e troca por canal. */
 const logistica=[['Exemplo','Canal','Comissão + taxa','Frete/logística','Troca esperada']];
 dados.forEach(({ex,c})=>logistica.push([ex.nome,(nomeCanal[c.canal]||c.nome)+'\n'+c.envioRotulo,
  M(c.partes['Comissão plataforma']+c.partes['Taxa fixa item']+c.partes['Pagamento']),
  M(c.partes['Frete/logística']),M(c.partes['Devolução/troca esperada'])]));
 logistica.push(['§ Equilíbrio e anúncio por canal']);
 const log2=[['Exemplo','Canal','Equilíbrio (peças/mês)','Anúncios/peça','Imposto/peça']];
 dados.forEach(({ex,c})=>log2.push([ex.nome,nomeCanal[c.canal]||c.nome,
  isFinite(c.equilibrio)?I(c.equilibrio):'não fecha',M(c.partes['Anúncios']),M(c.partes['Imposto'])]));
 logistica.push(...log2.slice(1));

 /* Imposto e contas do mês: vertical, item por linha. */
 const receitaAtual=S.preco*S.pecas,impAtual=impostoMes(receitaAtual);
 const jur=provisaoJuridicaCostura(),oc=custosEscondidosCostura((+S.tecido||0)+(+S.aviamento||0),S.pecas),folha=provisaoFolhaCostura();
 const contasMes=somaFixos()+jur.totalMes+oc.mensalFixoMes+folha.totalMes;
 const imposto=[['Item','Valor','Leitura']];
 const li=(a,b,c)=>imposto.push([a,b,c||'']);
 imposto.push(['§ 🧾 Imposto (conta atual da tela)']);
 li('Regime usado',impAtual.rotulo,'muda na página Impostos');
 li('Preço × peças da tela',M(receitaAtual),fmt(S.preco)+' × '+S.pecas+' peças/mês');
 li('Faturamento 12 meses (faixa)',M(S.rbt12),'define a faixa do Simples');
 li('🧾 Imposto no mês',M(impAtual.total),'já descontado 1x no lucro');
 li('🧾 Imposto por peça',M(impAtual.total/Math.max(1,S.pecas)));
 li('Alíquota efetiva',P(impAtual.efetiva),'sobre o faturamento do mês');
 Object.entries(impAtual.detalhe).forEach(([k,v])=>li('· '+k,M(v)));
 if(impAtual.aviso)li('⚠️ Aviso',impAtual.aviso);
 imposto.push(['§ Comparação de regimes (mesmo faturamento)']);
 [['mei','MEI'],['simples','Simples Nacional'],['presumido','Lucro Presumido'],['real','Lucro Real simplificado']].forEach(([r,nome])=>{
  const i=impostoMes(receitaAtual,r);li(nome+' — imposto/mês',M(i.total),pct(i.efetiva)+' da receita'+(i.aviso?' · '+i.aviso:''))});
 li('MEI cabe?',receitaAtual*12<=81000?'cabe pelo faturamento':'⚠️ passa do teto de R$ 81 mil/ano','despesa não reduz faturamento nem DAS');
 imposto.push(['§ Custos fixos do mês']);
 [['Aluguel',S.fixoAluguel],['Energia',S.fixoEnergia],['Internet',S.fixoInternet],['Equipe (sem 13º/férias)',S.fixoEquipe],['Contador',S.fixoContador],['Software',S.fixoSoftware],['Marketing',S.fixoMarketing],['Outros',S.fixoOutros]].forEach(([n,v])=>li(n,M(v||0)));
 li('TOTAL fixos/mês',M(somaFixos()));
 imposto.push(['§ ⚖️ Advogado e processo (reserva)']);
 li('Cenário',jur.cenarioNome,'fator '+String(jur.fator).replace('.',','));
 li('Advogado mensal',M(jur.advogadoMes));li('Consultas/12',M(jur.consultaMes));
 li('Processo esperado/mês',M(jur.processoMes),'chance '+pct(jur.chanceAno)+'/ano sobre '+fmt(jur.processoExposto)+' expostos');
 li('Reserva jurídica/mês',M(jur.totalMes),fmt(jur.porPeca)+'/peça');
 imposto.push(['§ 🕳️ Custos escondidos']);
 li('Gestão/vendas do dono (pró-labore)',M(oc.prolaboreMes),'lucro não é salário do dono');
 li('🎄 13º da dona/mês',M(oc.decimoDonoMes),'pró-labore × meses ÷ 12');
 li('Perdas/defeito/mês',M(oc.perdasMes));li('Reserva equipamento/mês',M(oc.equipamentoMes));
 li('Alvará/licenças/mês',M(oc.alvaraMes));li('Uniforme/exame/treino/mês',M(oc.uniformeMes));
 li('Escondidos/mês (total)',M(oc.totalMes),fmt(oc.porPeca)+'/peça');
 imposto.push(['§ 🎄 13º/férias de funcionários']);
 li('Funcionários CLT',I(S.folhaFuncionarios));li('13º guardado/mês',M(folha.decimoMes||0));
 li('Férias + 1/3 guardado/mês',M(folha.feriasMes||0));li('Encargos guardados/mês',M(folha.encargosMes||0));
 li('Provisão folha/mês',M(folha.totalMes),fmt(folha.totalMes/Math.max(1,S.pecas))+'/peça');
 imposto.push(['§ Contas do mês que o lucro já pagou']);
 li('Fixos + advogado + escondidos fixos + folha',M(contasMes),'sem imposto e sem custo por peça');
 li('Contas do mês por peça',M(contasMes/Math.max(1,S.pecas)));

 /* Capacidade da manhã e troca. */
 const capacidade=[['Item',...exemplos.map(e=>e.nome)]];
 const linhaCap=(rotulo,fn)=>capacidade.push([rotulo,...exemplos.map(fn)]);
 linhaCap('Tempo de costura (min/peça)',ex=>I(ex.tempo));
 linhaCap('Peças/mês só de manhã',ex=>I(capacidadeManha(ex.tempo).pecas));
 linhaCap('Horas de costura/mês',ex=>N(capacidadeManha(ex.tempo).pecas*ex.tempo/60));
 linhaCap('Horas livres de manhã/mês',ex=>N(capacidadeManha(ex.tempo).horasMes));
 linhaCap('Manhãs',ex=>capacidadeManha(ex.tempo).horas+'h × '+capacidadeManha(ex.tempo).dias+' dias/semana');
 linhaCap('Equilíbrio combinado (peças/mês)',ex=>isFinite(combDe(ex).equilibrio)?I(combDe(ex).equilibrio):'não fecha');
 capacidade.push(['§ Troca/devolução']);
 linhaCap('Troca usada na conta',()=>P(S.devolucao));
 linhaCap('Provisão de troca/peça (combinado)',ex=>M(combDe(ex).partes['Devolução/troca esperada']));
 linhaCap('Limite de troca até lucro zero',ex=>{
  let lo=0,hi=100;for(let i=0;i<36;i++){const mid=(lo+hi)/2;if(contaCombinada({...ex,devolucao:mid}).lucro>0)lo=mid;else hi=mid}return P(lo)});
 linhaCap('Frete de volta',()=>M(S.freteVolta));
 linhaCap('Peça revendável após troca',()=>P(S.pctRevendavel));
 linhaCap('Comissão devolvida na troca',()=>P(S.comissaoDevolvida));
 linhaCap('Atendimento por troca (min)',()=>I(S.tempoAtendimento));
 capacidade.push(['Leitura','Atendimento, compra de tecido e postagem comem parte das horas da manhã: o volume real pode ser menor. Tabela de medidas clara reduz troca.']);

 const detalhes=[['Exemplo','Canal','Lucro/peça','Lucro/mês','Preço','Peças/mês','Margem','Custo/peça','Preço recomendado','Preço da meta','Imposto/mês','Advogado/peça','Advogado/mês','Escondidos/peça','Escondidos/mês','13º/férias/peça','13º/férias/mês','Mix ML','Mix Shopee','Mix direta','Pró-labore/mês','13º dono/mês','Perdas/mês','Equipamento/mês','Alvará/mês','Uniforme/mês']];
 dados.forEach(({ex,c})=>detalhes.push([ex.nome,nomeCanal[c.canal]||c.nome,r2(c.lucro),r2(c.lucroMes),c.preco,c.pecas,Math.round(c.margem*10)/10,r2(c.custo),r2(precoRecomendado(c.canal,ex)),r2(precoIdeal(c.canal,ex)),r2(c.impostoMes.total),r2(c.juridicoPeca),r2(c.juridicoMes),r2(c.ocultosPeca),r2(c.ocultosMes),r2(c.folhaPeca),r2(c.folhaMes),c.mix?Math.round(c.mix.ml*100):'',c.mix?Math.round(c.mix.shopee*100):'',c.mix?Math.round(c.mix.direta*100):'',r2(c.ocultos.prolaboreMes),r2(c.ocultos.decimoDonoMes),r2(c.ocultos.perdasMes),r2(c.ocultos.equipamentoMes),r2(c.ocultos.alvaraMes),r2(c.ocultos.uniformeMes)]));

 const fontes=[['Tema','Fonte / regra','Limite'],
  ['Mercado Livre','Clássico 10–14%, Premium 15–19% por categoria; envio por peso/preço/reputação (guias dez/2026)','confirmar categoria e reputação no app'],
  ['Shopee','desde 01/10/2026: até R$ 79,99 = 20% + R$ 4,50; faixas acima 14% + fixo','confirmar programa e faixa no app'],
  ['Tecido/máquina','lycra poliamida R$ 39,99/m; máquina nova R$ 899–1.430 (faixas públicas dez/2026)','preço local pode mudar; editável'],
  ['Imposto','MEI DAS fixo ou Simples Anexo I/II/III por faixa; Presumido/Real simplificados','CNAE/anexo/UF/créditos: contador confirma'],
  ['Advogado/processo','reserva editável por cenário (sem/MEI/autônomo/CLT)','não é previsão nem promessa jurídica'],
  ['Custos escondidos','pró-labore + 13º da dona, perdas, equipamento, alvará, uniforme','se já estiver nos fixos, zera um dos dois'],
  ['Troca/devolução','provisão por % de troca, frete de volta, peça revendável e comissão devolvida','tamanho/cor são o maior risco em biquíni/maiô'],
  ['Capacidade','3h por manhã × 5 dias/semana no padrão','atendimento/postagem comem parte das horas']];

 const hoje=new Date().toLocaleDateString('pt-BR');
 const aba=(nome,linhas,opcoes)=>({nome,linhas,opcoes});
 baixarPlanilhaXlsx(resumo,'costura-ml-shopee.xlsx','Lucro da costura',{
  titulo:'🧵 Lucro da Costura — Mercado Livre, Shopee e venda direta',
  subtitulo:'Gerado em '+hoje+' · lucro já desconta tecido, tempo, máquina, comissão, frete, troca, imposto, advogado, custos escondidos e 13º. Abas: Resumo e planos · Custos por peça · Canais e logística · Imposto e contas · Capacidade e troca · Detalhes · Fontes.',
  larguras:[26,24,17,17,11],formatos:['texto','texto','moeda','moeda','pct'],
  colunasLucro:[2,3],alturaDados:36,
  abasExtras:[
   aba('Resumo e planos',planos,{titulo:'Resumo e planos — enxuto x recomendado',subtitulo:'Preço, volume da manhã, lucro, equilíbrio e imposto dos 3 exemplos. Enxuto cobra menos e lucra em cada canal; recomendado é custos + 15% de margem.',larguras:[34,17,17,17],formatos:['texto','moeda','moeda','moeda'],alturaDados:26}),
   aba('Custos por peça',custos,{titulo:'Custos por peça — para onde vai o dinheiro',subtitulo:'Conta combinada (mix da tela) aberta custo a custo, em R$/peça e % do preço.',larguras:[34,17,17,17],formatos:['texto','moeda','moeda','moeda'],alturaDados:26}),
   aba('Canais e logística',logistica,{titulo:'Canais e logística — comissão, frete e troca',subtitulo:'Por canal: quanto a plataforma cobra, quanto custa entregar e quanto a troca esperada come por peça.',larguras:[22,26,17,17,17],formatos:['texto','texto','moeda','moeda','moeda'],alturaDados:36}),
   aba('Imposto e contas',imposto,{titulo:'Imposto e contas do mês',subtitulo:'Regime, regimes comparados, fixos, advogado/processo, custos escondidos e 13º — tudo que o lucro já descontou.',larguras:[38,18,44],formatos:['texto','moeda','texto'],alturaDados:26}),
   aba('Capacidade e troca',capacidade,{titulo:'Capacidade da manhã e troca',subtitulo:'Quantas peças cabem nas tuas manhãs e até onde a troca pode ir antes de comer o lucro.',larguras:[38,17,17,17],formatos:['texto','num','num','num'],alturaDados:26}),
   aba('Detalhes',detalhes,{titulo:'Detalhes da conta — todos os custos',subtitulo:'Mesmos valores da aba Lucro da costura, abertos por custo. Valores em R$, margem e mix em %.',larguras:[24,24,15,15,13,12,11,14,18,15,14,16,15,16,16,16,15,11,13,12,16,15,14,17,14,15],formatos:['texto','texto','moeda','moeda','moeda','int','pct','moeda','moeda','moeda','moeda','moeda','moeda','moeda','moeda','moeda','moeda','pct','pct','pct','moeda','moeda','moeda','moeda','moeda','moeda'],colunasLucro:[2,3],congelarColunas:2,alturaDados:26}),
   aba('Fontes e limites',fontes,{titulo:'Fontes e limites',subtitulo:'Conferido em dez/2026. Taxa que vale é a do teu contrato/app; imposto confirma com contador.',larguras:[24,52,44],formatos:['texto','texto','texto'],alturaDados:40})
  ]});
}

function alertas(cs){const a=[];cs.forEach(c=>{if(c.lucro<0)a.push(c.nome+' dá prejuízo de '+fmt(Math.abs(c.lucro))+' por peça neste preço.');else if(c.margem<10)a.push(c.nome+' margem apertada: '+pct(c.margem)+'.')});if(S.devolucao>=10)a.push('Devolução/troca alta: grade de tamanho/cor e tabela de medidas precisam estar muito claras.');
 cs.forEach(c=>{const prov=c.partes['Devolução/troca esperada'];if(prov>Math.max(0,c.lucro))a.push(c.nome+': provisão de troca '+fmt(prov)+'/peça come todo o lucro de '+fmt(c.lucro)+'. Sobe preço, melhora tabela de medidas ou reduz troca.')});if(S.anuncios>=10)a.push('Anúncio pesando: '+pct(S.anuncios)+' do preço.');const jur=provisaoJuridicaCostura();if(jur.chanceAno===0&&jur.vinculo!=='sem')a.push('Reserva jurídica com chance zerada e gente trabalhando: risco pode estar escondido.');if(jur.porPeca>Math.max(0,cs[0].lucro))a.push('Reserva advogado/processo de '+fmt(jur.porPeca)+'/peça passa do lucro do Mercado Livre neste cenário.');const oc=custosEscondidosCostura((+S.tecido||0)+(+S.aviamento||0),S.pecas);if(oc.porPeca>Math.max(0,cs[0].lucro))a.push('Custos escondidos de '+fmt(oc.porPeca)+'/peça passam do lucro do Mercado Livre neste cenário: preço, volume ou custo precisa mudar.');return a.length?a:['Sem alerta grave neste cenário. Confere taxa da categoria e peso do pacote antes de anunciar.']}
function transicao(){
 const c=contaCombinada();
 return{pctDireta:Math.round(c.mix.direta*100),mix:c.mix,rotuloMix:c.rotuloMix,lucro:c.lucro,lucroMes:c.lucroMes,combinado:c};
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


// ---- Valores recomendados nos campos principais ----
// Mostra o recomendado ao lado do campo. NUNCA sobrescreve sozinho:
// só troca quando o Matheus toca em "usar recomendado" (ou confirma aplicar todos).
// Depois de aplicar, o campo continua editável normalmente.
const RECOMENDADOS={
 valorHora:[18,'money','hora de costura de referência'],perda:[8,'pct','perda/corte do material'],
 devolucao:[6,'pct','troca/devolução esperada'],freteVolta:[14,'money','frete de volta da troca'],
 anuncios:[5,'pct','operação completa; enxuto usa 2%'],tempoAtendimento:[15,'num','min por troca'],
 pctRevendavel:[70,'pct','peça revendável após troca'],comissaoDevolvida:[50,'pct','comissão devolvida na troca'],
 mlComissao:[14,'pct','confirmar categoria/reputação'],mlEnvio:[8.15,'money','confirmar peso/preço'],
 mlFull:[0.45,'money','armazenagem Full/peça'],shopeeCopart:[5,'money','coparticipação se aplicável'],
 freteProprio:[16,'money','motoboy/correio próprio'],pagDireta:[1.5,'pct','pagamento venda direta'],flex:[50,'pct','metade loja, metade plataforma'],
 maquinaPreco:[1326,'money','doméstica nova; local Singer M1605 R$ 899'],maquinaMeses:[36,'num','meses para diluir a máquina'],
 manutMes:[25,'money','operação completa; enxuto usa R$ 15'],energiaPeca:[0.18,'money','energia por peça'],
 fixoAluguel:[0,'money','casa = 0; ponto muda aqui'],fixoEnergia:[90,'money','operação completa; enxuto usa R$ 60'],fixoInternet:[80,'money','operação completa; enxuto usa R$ 60'],
 fixoEquipe:[0,'money','sem funcionário; sem 13º/férias aqui'],fixoContador:[120,'money','operação completa; enxuto usa R$ 60'],fixoSoftware:[49,'money','operação completa; enxuto usa R$ 0'],
 fixoMarketing:[150,'money','operação completa; enxuto usa R$ 30'],fixoOutros:[60,'money','operação completa; enxuto usa R$ 20'],
 dasMei:[82.05,'money','DAS MEI comércio/indústria 2026'],icms:[12,'pct','confirmar UF/benefício'],
 comprasNotaPct:[70,'pct','compras com nota'],mono:[0,'pct','monofásico, confirmar'],margemReal:[15,'pct','margem Lucro Real simplificado'],aliquotaManual:[6,'pct','só se usar manual'],
 juridicoAdvogadoMes:[80,'money','advogado/plano mensal'],juridicoConsultaAno:[400,'money','consultas no ano'],
 juridicoFuncionarios:[1,'num','pessoas no cenário'],juridicoSalario:[1800,'money','salário de referência'],
 juridicoMesesVerbas:[2,'num','meses de FGTS/verbas'],juridicoAcordo:[3000,'money','acordo provável'],
 juridicoHonorarios:[2000,'money','honorários/custas'],juridicoMulta:[1000,'money','multa/indenização'],
 juridicoChanceAno:[5,'pct','chance de 1 processo/ano'],
 ocultoProlaboreMes:[500,'money','gestão/vendas do dono'],ocultoDecimoDonoMeses:[1,'num','13º do dono: meses/ano'],
 ocultoPerdasPct:[2,'pct','perdas/defeito além do corte'],ocultoEquipamentoValor:[1800,'money','outros equipamentos'],
 ocultoEquipamentoMeses:[36,'num','guardar em meses'],ocultoAlvaraAno:[600,'money','alvará/licenças ano'],
 ocultoUniformePessoaAno:[480,'money','uniforme/exame/treino pessoa/ano'],ocultoPessoas:[0,'num','sem funcionário'],
 folhaFuncionarios:[0,'num','sem funcionário no padrão'],folhaSalario:[1800,'money','salário médio CLT'],
 folhaMeses:[12,'num','meses trabalhados no ano'],folhaEncargosPct:[8,'pct','FGTS sobre 13º/férias'],
 metaMargem:[20,'pct','meta de margem'],metaLucro:[15,'money','meta de lucro/peça'],metaLucroMes:[2000,'money','meta de lucro/mês'],
 horasLivresDia:[3,'num','manhãs livres'],diasSemana:[5,'num','dias por semana'],
 metragem:[0.35,'num','m de tecido/peça'],largura:[1.4,'num','largura do tecido (m)'],precoMetro:[39.99,'money','lycra poliamida referência'],
 forroMetro:[0.2,'num','m de forro/peça'],precoForro:[24,'money','forro R$/m'],bojo:[3.5,'money','bojo/peça'],
 elastico:[1.2,'money','elástico/peça'],linha:[0.5,'money','linha/peça'],etiqueta:[0.4,'money','etiqueta/peça']
};
function valorRecomendado(id){
 const ex=EXEMPLOS[EXEMPLO_ATIVO];
 const pl=planoRecomendado(ex);const dinamico={preco:[pl.preco,'money','preço do plano com lucro: '+pl.pecas+' peças/mês, '+pl.rotuloMix],pecas:[pl.pecas,'num','capacidade só de manhã: '+pl.horas+'h × '+pl.dias+' dias/semana'],
  tecido:[ex.tecido,'money','tecido do exemplo'],aviamento:[ex.aviamento,'money','aviamento do exemplo'],
  embalagem:[ex.embalagem,'money','embalagem do exemplo'],tempo:[ex.tempo,'num','min/peça do exemplo'],
  rbt12:[Math.round(pl.preco*pl.pecas*12),'money','preço do plano × peças da manhã × 12 meses'],
  regime:['simples','text','Simples Nacional'],anexo:['I','text','Anexo I comércio/indústria'],
  juridicoVinculo:['sem','text','sem funcionário']};
 const r=dinamico[id]||RECOMENDADOS[id];if(!r)return null;
 return{valor:r[0],formato:r[1],nota:r[2]};
}
function rotuloRecomendado(rec){
 if(rec.formato==='money')return fmt(rec.valor);
 if(rec.formato==='pct')return pct(rec.valor);
 if(rec.formato==='text')return{simples:'Simples Nacional',I:'Anexo I',sem:'Sem funcionário'}[rec.valor]||rec.valor;
 return String(rec.valor).replace('.',',');
}
let DICAS_REC=null;
function montarRecomendados(){
 if(typeof document==='undefined')return;
 const existentes=new Set([...document.querySelectorAll('[data-rec-hint]')].map(h=>h.dataset.recHint));
 document.querySelectorAll('input[id],select[id]').forEach(e=>{
  const id=e.id;if(!valorRecomendado(id)||existentes.has(id))return;
  if(id==='mixML'||id==='mixShopee'||id==='mixDireta')return;
  const hint=document.createElement('span');hint.className='rec-hint';hint.dataset.recHint=id;
  e.insertAdjacentElement('afterend',hint);
 });
 atualizarRecomendados();
}
function atualizarRecomendados(){
 if(typeof document==='undefined')return;
 if(!DICAS_REC||DICAS_REC.some(h=>!h.isConnected))DICAS_REC=[...document.querySelectorAll('[data-rec-hint]')];
 DICAS_REC.forEach(hint=>{
  const id=hint.dataset.recHint,e=$(id),rec=valorRecomendado(id);if(!e||!rec)return;
  const atual=e.tagName==='SELECT'?e.value:parseFloat(String(e.value).replace(',','.'));
  const igual=rec.formato==='text'?String(atual)===String(rec.valor):isFinite(atual)&&Math.abs(atual-rec.valor)<0.005;
  const zerado=rec.formato!=='text'&&(!isFinite(atual)||atual===0)&&rec.valor>0;
  const classe='rec-hint'+(igual?' rec-ok':zerado?' rec-alerta':'');
  const html=igual
   ?'⭐ recomendado: <b>'+rotuloRecomendado(rec)+'</b> ✓ <small>'+rec.nota+'</small>'
   :(zerado?'⚠️ <b>zerado</b> · ':'')+'⭐ recomendado: <b>'+rotuloRecomendado(rec)+'</b> <small>'+rec.nota+'</small> <button type="button" class="rec-btn" data-aplicar-rec="'+id+'">usar recomendado</button>';
  if(hint.className!==classe)hint.className=classe;
  if(hint._html!==html){hint._html=html;hint.innerHTML=html;
   const b=hint.querySelector('[data-aplicar-rec]');
   if(b)b.onclick=ev=>{ev.preventDefault();ev.stopPropagation();aplicarRecomendado(b.dataset.aplicarRec)};
  }
 });
}
function aplicarRecomendado(id,emLote){
 const rec=valorRecomendado(id),e=$(id);if(!rec||!e)return false;
 S[id]=rec.valor;e.value=rec.valor;
 if(!emLote){salvar();render()}
 return true;
}
function aplicarTodosRecomendados(){
 // Em lote: campos recomendados + plano completo (preço/volume/canal)
 // para a operação fechar com lucro na capacidade das manhãs.
 let n=0;(DICAS_REC||[...document.querySelectorAll('[data-rec-hint]')]).forEach(h=>{if(aplicarRecomendado(h.dataset.recHint,true))n++});
 const plano=aplicarPlanoRecomendado();
 return{n,plano};
}

function sincronizarControlesMix(){
 normalizarMixEstado();
 MIX_CHAVES.forEach(id=>{
  const e=$(id),o=$(id+'Out'),n=$(id+'Num');
  if(e)e.value=S[id];
  if(o)o.textContent=S[id]+'%';
  if(n&&document.activeElement!==n)n.value=S[id];
 });
 const soma=$('mixSoma');if(soma)soma.textContent=(S.mixML+S.mixShopee+S.mixDireta)+'%';
}
function montarDeck(){
 const main=document.querySelector('main');if(!main||$('deck'))return;
 const deck=document.createElement('div');deck.className='deck';deck.id='deck';
 deck.innerHTML=`<div class="deck-top"><div class="deck-titulo"><b>Simula aqui, sem rolar a página</b><small>Abre no plano enxuto lucrativo, só de manhã. Edita à vontade: teus valores ficam salvos neste aparelho.</small></div><div class="deck-lucro" id="deckLucroBox"><span id="deckCanalNome">Lucro</span><b id="deckLucro">—</b><small id="deckLucroMes"></small><small id="deckPlanoStatus" class="deck-plano-status"></small></div></div>
 <div class="deck-planos"><button type="button" class="btn teal" id="deckPlanoEnxuto">🌱 Plano enxuto</button><button type="button" class="btn" id="deckPlanoRecomendado">⭐ Plano recomendado</button></div>
 <div class="chips" role="group" aria-label="Exemplo">${Object.entries(EXEMPLOS).map(([k,ex])=>`<button type="button" class="chip" data-deck-exemplo="${k}">${ex.nome.split(' ')[0]}<small>${fmt(ex.preco)}</small></button>`).join('')}</div>
 <div class="seg seg4" role="group" aria-label="Canal"><button type="button" data-deck-canal="ml">Mercado Livre</button><button type="button" data-deck-canal="shopee">Shopee</button><button type="button" data-deck-canal="direta">Venda direta</button><button type="button" data-deck-canal="combinado">🔀 ML + Shopee</button></div>
 <div class="mix-box" id="mixBox">
  <p class="mix-titulo"><b>🔀 Vender nos dois ao mesmo tempo</b> — arrasta, toca em −/+ ou digita o número. Os três percentuais sempre somam <b id="mixSoma">100%</b>; mexer num ajusta os outros.</p>
  <div class="mix-grid">
   ${[['mixML','ml','Mercado Livre'],['mixShopee','shopee','Shopee'],['mixDireta','direta','Venda direta']].map(([id,canal,rotulo])=>`<div class="ctl-bloco mix-bloco"><div class="ctl-topo"><label for="${id}">${rotulo}</label><output id="${id}Out"></output></div>
   <div class="mix-controle"><button type="button" class="mix-passo" data-mix-passo="${canal}:-5" aria-label="Diminuir ${rotulo} em 5 pontos">−</button>
   <input class="slider-grande mix-slider" id="${id}" type="range" min="0" max="100" step="1" value="${S[id]}" aria-label="Percentual das peças: ${rotulo}">
   <button type="button" class="mix-passo" data-mix-passo="${canal}:5" aria-label="Aumentar ${rotulo} em 5 pontos">+</button>
   <span class="mix-numero"><input id="${id}Num" type="number" inputmode="numeric" min="0" max="100" step="1" value="${S[id]}" aria-label="Digitar percentual: ${rotulo}"><span>%</span></span></div></div>`).join('')}
  </div>
  <p class="mini" id="mixResumo" aria-live="polite"></p>
 </div>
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
 const bEnx=$('deckPlanoEnxuto'),bRec=$('deckPlanoRecomendado');
 if(bEnx)bEnx.onclick=()=>{aplicarPlanoEnxuto()};
 if(bRec)bRec.onclick=()=>{aplicarPlanoRecomendado()};
 const dp=$('deckPreco'),dq=$('deckPecas');
 dp.addEventListener('input',()=>{S.preco=+dp.value;const e=$('preco');if(e)e.value=S.preco;$('deckPrecoOut').textContent=fmt(S.preco);agendarRender(true)});
 dp.addEventListener('change',()=>render());
 dq.addEventListener('input',()=>{S.pecas=+dq.value;const e=$('pecas');if(e)e.value=S.pecas;$('deckPecasOut').textContent=S.pecas+' peças';agendarRender(true)});
 dq.addEventListener('change',()=>render());
 const aplicarMix=(canal,valor,final)=>{ajustarMix(canal,valor);CANAL_SEL='combinado';FATIA_SEL=null;sincronizarControlesMix();if(final)render();else agendarRender(true)};
 [['mixML','ml'],['mixShopee','shopee'],['mixDireta','direta']].forEach(([id,canal])=>{
  const e=$(id),n=$(id+'Num');
  if(e){e.addEventListener('input',()=>aplicarMix(canal,+e.value));e.addEventListener('change',()=>aplicarMix(canal,+e.value,true))}
  if(n){n.addEventListener('input',()=>{if(n.value!==''&&isFinite(+n.value))aplicarMix(canal,+n.value)});n.addEventListener('change',()=>aplicarMix(canal,+n.value||0,true));n.addEventListener('blur',()=>sincronizarControlesMix())}
 });
 deck.querySelectorAll('[data-mix-passo]').forEach(b=>b.addEventListener('click',()=>{const[canal,passo]=b.dataset.mixPasso.split(':');const chave={ml:'mixML',shopee:'mixShopee',direta:'mixDireta'}[canal];aplicarMix(canal,(+S[chave]||0)+(+passo),true)}));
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
 const stPlano=$('deckPlanoStatus');
 if(stPlano)stPlano.textContent=sel.lucro>=0?'✅ Lucrando neste canal':'⚠️ Prejuízo neste preço — toca em 🌱 Plano enxuto';
 const boxLucro=$('deckLucroBox');if(boxLucro)boxLucro.classList.toggle('negativo',sel.lucro<0);
 const comb=cs.find(c=>c.canal==='combinado')||contaCombinada();
 sincronizarControlesMix();
 const mr=$('mixResumo');if(mr)mr.innerHTML=`🔀 <b>Combinado ${comb.rotuloMix}</b> de ${comb.pecas} peças/mês ≈ <b>${comb.pecasCanal.ml.toFixed(0)} ML · ${comb.pecasCanal.shopee.toFixed(0)} Shopee · ${comb.pecasCanal.direta.toFixed(0)} direta</b>. Lucro final ponderado <b class="${comb.lucro>=0?'pos':'neg'}">${fmt(comb.lucro)}/peça · ${fmt(comb.lucroMes)}/mês</b> · ⭐ recomendado combinado <b>${fmt(precoRecomendado('combinado'))}</b> · 🧾 imposto ${fmt(comb.impostoMes.total)}/mês já descontado 1x.`;
}


let CRONO={inicio:null,acumulado:0,timer:null};
function cronoTexto(ms){const s=Math.floor(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function renderFerramentas(cs,m,selC){
 if(!['concorrenteResultado','gradeResultado','tempoResultado','kitResultado','anuncioResultado','planoResultado','trocaResultado'].some(id=>$(id)))return;
 const set=(id,html)=>{const e=$(id);if(e)e.innerHTML=html};
 const ex=EXEMPLOS[EXEMPLO_ATIVO], conc=CONCORRENTES[EXEMPLO_ATIVO];
 const pos=Math.min(100,Math.max(0,(S.preco-conc.min)/Math.max(1,conc.max-conc.min)*100));
 set('concorrenteResultado',`<div class="arte-linha">${ilustracao(EXEMPLO_ATIVO)}<div><b>${ex.nome}: teu preço ${fmt(S.preco)}</b><p>${conc.nota}</p></div></div><div class="faixa-preco"><span style="left:${pos}%"></span></div><div class="faixa-rotulos"><span>${fmt(conc.min)}</span><span>marca ${fmt(conc.marca)}+</span><span>${fmt(conc.max)}</span></div><p>${S.preco<conc.min?'Abaixo da faixa popular: confere se não está pagando para vender.':S.preco>conc.max?'Acima da faixa popular: precisa foto, marca e acabamento para sustentar.':'Dentro da faixa observada.'}</p>`);
 const grade=estoqueGrade(), totalEst=grade[grade.length-1].total;
 set('gradeResultado',`<div class="grade-grid">${grade.slice(0,4).map(g=>`<div class="grade-item ${g.risco}"><b>${g.t}</b><span>${g.estoque} peças</span><small>demanda ~${g.demanda.toFixed(0)}/mês · ${g.porCor.toFixed(1)}/cor</small><em>${g.risco==='encalhe'?'risco de encalhe':g.risco==='falta/troca'?'risco de falta/troca':'equilibrado'}</em></div>`).join('')}</div><p>Total em estoque: <b>${totalEst} peças</b> em ${S.cores} cor(es). Grade sugerida de demanda: P 25% · M 40% · G 25% · GG 10%.</p>`);
 const minutosLivres=S.horasLivresDia*60*S.diasSemana*4.33, cabem=Math.floor(minutosLivres/Math.max(1,S.tempo));
 set('tempoResultado',`<p>Com <b>${S.horasLivresDia}h/dia × ${S.diasSemana} dias/semana</b> e ${S.tempo} min/peça, cabem cerca de <b>${cabem} peças/mês</b>. Para vender ${S.pecas}, precisa de ${(S.pecas*S.tempo/60).toFixed(1)}h/mês de costura.</p>`);
 const kit=kitConta(selC.canal);
 set('kitResultado',`<p><b>Kit ${kit.atual.nome} + ${kit.outro.nome}</b> com ${pct(S.kitDesconto)} de desconto: preço <b>${fmt(kit.preco)}</b> em ${selC.nome}.</p><div class="lucro-grande ${kit.conta.lucro>=0?'pos':'neg'}">${fmt(kit.conta.lucro)}<small> /kit</small></div><p>${fmt(kit.conta.lucroMes)}/mês · margem ${pct(kit.conta.margem)} · tempo ${kit.atual.tempo+kit.outro.tempo} min/kit</p>`);
 const an=anuncioTexto();
 set('anuncioResultado',`<label>Título<textarea id="anuncioTitulo" rows="2" readonly>${an.titulo}</textarea></label><button class="btn teal" type="button" data-copiar="anuncioTitulo">Copiar título</button><label>Descrição e medidas<textarea id="anuncioDescricao" rows="7" readonly>${an.descricao}</textarea></label><button class="btn teal" type="button" data-copiar="anuncioDescricao">Copiar descrição</button><label>Mensagem de venda<textarea id="anuncioMensagem" rows="3" readonly>${an.mensagem}</textarea></label><button class="btn teal" type="button" data-copiar="anuncioMensagem">Copiar mensagem</button>`);
 document.querySelectorAll('[data-copiar]').forEach(b=>b.onclick=()=>copiarTexto(b.dataset.copiar,b));
 const plano=planoProducao(m);
 set('planoResultado',isFinite(plano.pecasMeta)?`<p>Meta <b>${fmt(plano.meta)}/mês</b> no melhor canal (${plano.m.nome}, ${fmt(plano.m.lucro)}/peça): produzir/vender <b>${plano.pecasMeta} peças/mês</b>, cerca de <b>${plano.pecasSemana}/semana</b>.</p><p>Comprar tecido principal: <b>${plano.tecidoComprar.toFixed(1)} m</b> já com perda de ${pct(S.perda)}. Tempo de costura: <b>${plano.horas.toFixed(1)}h/mês</b>.</p>`:'<p class="alerta">No preço atual o melhor canal não dá lucro: plano de produção não fecha. Sobe preço, baixa custo ou troca canal.</p>');
 const lim=limiteTroca(selC.canal), prov=selC.partes['Devolução/troca esperada'];
 set('trocaResultado',`<p>Em <b>${selC.nome}</b>, troca/devolução atual de ${pct(S.devolucao)} provisiona <b>${fmt(prov)}/peça</b>. O lucro zera perto de <b>${pct(lim)} de troca</b>.</p>${S.devolucao>=lim?'<p class="alerta">Alerta: neste nível a troca come todo o lucro.</p>':prov>Math.max(0,selC.lucro)?'<p class="alerta">Alerta: provisão de troca maior que o lucro por peça.</p>':'<p>Troca sob controle neste cenário, se a tabela de medidas segurar a taxa real.</p>'}`);
}
async function copiarTexto(id,btn){const e=$(id);if(!e)return;try{await navigator.clipboard.writeText(e.value);btn.textContent='✓ Copiado'}catch(err){e.select();document.execCommand('copy');btn.textContent='✓ Copiado'}setTimeout(()=>btn.textContent=btn.textContent.replace('✓ Copiado','Copiar'),1800)}


function sazonalidade(mPronto){
 const meses=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
 const fatores=[S.veraoPct,S.veraoPct,115,90,75,S.invernoPct,S.invernoPct,80,95,115,130,S.veraoPct];
 const m=mPronto||melhor();
 return meses.map((mes,i)=>{const pecas=Math.max(1,Math.round(S.pecas*fatores[i]/100));return{mes,fator:fatores[i],pecas,lucro:conta(m.canal,{pecas}).lucroMes}});
}
function tecidoParado(){
 const valor=S.tecidoEstoqueM*S.precoMetro;
 const custoParado=valor*Math.pow(1+S.custoCapitalMes/100,S.tecidoParadoMeses)-valor;
 const pecasPossiveis=S.metragem>0?Math.floor(S.tecidoEstoqueM/(S.metragem*(1+S.perda/100))):0;
 return{valor,custoParado,pecasPossiveis,alerta:S.tecidoParadoMeses>=3||valor>1500};
}
function sobMedida(canal){
 const preco=S.preco*(1+S.sobMedidaPct/100);
 const c=conta(canal,{preco,tempo:S.tempo+S.sobMedidaTempo,tecido:S.tecido,aviamento:S.aviamento+S.provaCusto});
 return{preco,entrada:preco*S.entradaPct/100,conta:c};
}
function atacado(){
 const preco=S.preco*(1-S.atacadoDesconto/100);
 const pecas=S.atacadoMinimo*S.atacadoLojas;
 const c=conta('direta',{preco,pecas:Math.max(1,pecas),frete:S.atacadoFretePeca});
 const giro=c.custo*pecas*S.atacadoPrazo/30;
 return{preco,pecas,conta:c,giro};
}
function fornecedores(){
 return [1,2,3].map(i=>{const preco=S['forn'+i+'Preco'],frete=S['forn'+i+'Frete'],prazo=S['forn'+i+'Prazo'];
  const metrosCompra=Math.max(1,S.metragem*S.pecas);
  const efetivo=preco+frete/metrosCompra;
  return{nome:'Fornecedor '+i,preco,frete,prazo,qualidade:S['forn'+i+'Qualidade']||3,efetivo,custoPeca:S.metragem*efetivo}}).sort((a,b)=>a.efetivo-b.efetivo);
}
function whatsappRespostas(){
 const ex=EXEMPLOS[EXEMPLO_ATIVO],marca=S.marcaNome||'Minha loja';
 return {
  preco:`Oi! O ${ex.nome} da ${marca} está ${fmt(S.preco)}. Me diz teu tamanho e cor que confirmo disponibilidade e prazo.`,
  prazo:`Oi! Trabalhamos com produção/postagem combinada. Fechando hoje, confirmo o prazo exato antes do pagamento para não prometer errado.`,
  troca:`Oi! Troca por tamanho/cor segue a política da loja e as regras do canal. Me passa tuas medidas que te ajudo a escolher o tamanho certo e evitar troca.`,
  encomenda:`Oi! Faço sob medida com entrada de ${pct(S.entradaPct)} e o restante na entrega/postagem. Me manda medidas, cor e referência que calculo o valor fechado.`,
  atacado:`Oi! Para loja, atacado a partir de ${S.atacadoMinimo} peças com ${pct(S.atacadoDesconto)} de desconto sobre o varejo, grade P ao GG. Quer que eu monte a tabela por tamanho/cor?`
 };
}
function horaComparada(mPronto){
 const m=mPronto||melhor(),lucroHora=S.tempo>0?m.lucro/(S.tempo/60):0;
 return{lucroHora,horaExtra:S.horaExtraValor,ganhoExtra:S.horaExtraValor*S.horaExtraHoras,pecasEquivalentes:lucroHora>0?S.horaExtraValor*S.horaExtraHoras/lucroHora*60/S.tempo:Infinity};
}
function renderNegocio(cs,m,selC){
 if(!['sazonalidadeResultado','tecidoParadoResultado','sobMedidaResultado','atacadoResultado','fotoResultado','whatsappResultado','horaResultado','metaRendaResultado','fornecedorResultado'].some(id=>$(id)))return;
 const set=(id,html)=>{const e=$(id);if(e)e.innerHTML=html};
 const saz=sazonalidade(m),maxF=Math.max(...saz.map(x=>x.fator),1);
 set('sazonalidadeResultado',`<div class="saz-grid">${saz.map(x=>`<div class="saz-item"><b>${x.mes}</b><span class="saz-barra"><i style="height:${Math.max(8,x.fator/maxF*100)}%"></i></span><small>${x.pecas} peças<br>${fmt(x.lucro)}</small></div>`).join('')}</div><p>Verão a ${pct(S.veraoPct)} e inverno a ${pct(S.invernoPct)} da base de ${S.pecas} peças/mês. Short de academia ajuda a segurar o inverno.</p>`);
 const tp=tecidoParado();
 set('tecidoParadoResultado',`<p>Estoque parado: <b>${S.tecidoEstoqueM} m · ${fmt(tp.valor)}</b>. Custo de capital em ${S.tecidoParadoMeses} meses: <b>${fmt(tp.custoParado)}</b>. Dá para fazer cerca de <b>${tp.pecasPossiveis} peças</b>.</p>${tp.alerta?'<p class="alerta">Alerta: tecido parado vira dinheiro preso. Promo, kit ou encomenda antes de comprar mais.</p>':'<p>Estoque sob controle neste cenário.</p>'}`);
 const sm=sobMedida(selC.canal);
 set('sobMedidaResultado',`<p>Preço sob medida: <b>${fmt(sm.preco)}</b> · entrada ${pct(S.entradaPct)} = <b>${fmt(sm.entrada)}</b>.</p><div class="lucro-grande ${sm.conta.lucro>=0?'pos':'neg'}">${fmt(sm.conta.lucro)}<small> /peça em ${selC.nome}</small></div><p>Margem ${pct(sm.conta.margem)} com +${S.sobMedidaTempo} min e prova/ajuste de ${fmt(S.provaCusto)}. Prazo prometido: <b>${S.sobMedidaPrazo} dias</b>. Com desistência de ${pct(S.sobMedidaDesistencia)}, a entrada de ${fmt(sm.entrada)} ${sm.entrada>=sm.conta.custo*S.sobMedidaDesistencia/100?'cobre a perda esperada de material/tempo.':'pode não cobrir a perda: sobe a entrada.'}</p>`);
 const at=atacado();
 set('atacadoResultado',`<p>Preço atacado: <b>${fmt(at.preco)}/peça</b> · ${at.pecas} peças (${S.atacadoLojas} lojas × mínimo ${S.atacadoMinimo}).</p><div class="lucro-grande ${at.conta.lucro>=0?'pos':'neg'}">${fmt(at.conta.lucro)}<small> /peça</small></div><p>Lucro do lote ${fmt(at.conta.lucro*at.pecas)} · margem ${pct(at.conta.margem)} · capital de giro pelo prazo de ${S.atacadoPrazo} dias: cerca de ${fmt(at.giro)}. A loja revende a ${fmt(S.preco)} e fica com <b>${fmt(S.preco-at.preco)}/peça</b> de margem bruta (${pct(S.preco?(S.preco-at.preco)/S.preco*100:0)}).</p>`);
 const fotos=[['fotoLuz','Luz natural, sem sombra dura'],['fotoFundo','Fundo limpo e cor fiel'],['fotoDetalhe','Detalhe de tecido, bojo e acabamento'],['fotoMedidas','Tabela de medidas na foto/descrição'],['fotoVideo','Vídeo curto mostrando elasticidade'],['fotoCores','Todas as cores juntas']];
 const feitas=fotos.filter(([id])=>S[id]).length;
 set('fotoResultado',`<p><b>${feitas}/${fotos.length}</b> itens prontos. ${feitas===fotos.length?'Foto pronta para vender.':'Falta: '+fotos.filter(([id])=>!S[id]).map(x=>x[1]).join('; ')+'.'}</p><div class="faixa-preco"><span style="left:${feitas/fotos.length*100}%"></span></div>`);
 const wr=whatsappRespostas();
 set('whatsappResultado',Object.entries(wr).map(([k,v])=>`<label>${k}<textarea id="wa-${k}" rows="3" readonly>${v}</textarea></label><button class="btn teal" type="button" data-copiar="wa-${k}">Copiar ${k}</button>`).join(''));
 document.querySelectorAll('[data-copiar]').forEach(b=>b.onclick=()=>copiarTexto(b.dataset.copiar,b));
 const hc=horaComparada(m);
 set('horaResultado',`<p>Costura no melhor canal rende <b>${fmt(hc.lucroHora)}/hora</b> de lucro. Hora extra a ${fmt(hc.horaExtra)}/h × ${S.horaExtraHoras}h = <b>${fmt(hc.ganhoExtra)}</b>.</p><p>${hc.lucroHora>hc.horaExtra?'Costurar rende mais por hora neste cenário, se vender as peças.':'Hora extra rende mais por hora neste cenário: preço, tempo ou canal precisam melhorar.'}</p>`);
 const plano=planoProducao(m);
 set('metaRendaResultado',isFinite(plano.pecasMeta)?`<p>Meta de renda/lucro <b>${fmt(plano.meta)}/mês</b>: ${plano.pecasMeta} peças/mês, ${plano.pecasSemana}/semana, ${plano.horas.toFixed(1)}h de costura e ${plano.tecidoComprar.toFixed(1)} m de tecido.</p>`:'<p class="alerta">Meta não fecha com lucro negativo no melhor canal.</p>');
 const forn=fornecedores();
 set('fornecedorResultado',`<div class="grade-grid">${forn.map((f,i)=>`<div class="grade-item ${i===0?'ok':''}"><b>${f.nome}${i===0?' ★':''}</b><span>${fmt(f.preco)}/m + frete ${fmt(f.frete)}</span><small>efetivo ${fmt(f.efetivo)}/m · ${fmt(f.custoPeca)}/peça · prazo ${f.prazo} dias · qualidade ${f.qualidade}/5</small></div>`).join('')}</div><p>Comparado pelo custo efetivo do metro já com frete diluído na compra do mês.</p>`);
}


// ---- 2 · LUCRO FINAL grande no fim de cada página + 5 · recomendado ao lado ----
function montarLucroFinal(){
 if(typeof document==='undefined'||document.getElementById('lucroFinal'))return;
 const main=document.querySelector('main');if(!main)return;
 const sec=document.createElement('section');sec.id='lucroFinal';sec.className='lucro-final';
 sec.innerHTML=`<h2>🏁 LUCRO FINAL — depois de todas as despesas</h2>
 <p class="mini">Vendeu, gastou, sobrou. Já desconta tecido, aviamento, perda, teu tempo, máquina, embalagem, comissão, frete, troca, anúncio, imposto, contas fixas, ⚖️ advogado/processo, 🕳️ custos escondidos e 🎄 13º/férias. Verde sobrou, vermelho faltou.</p>
 <div id="lucroFinalCanais" aria-live="polite"></div>
 <p class="mini">⭐ <b>Preço recomendado</b> = custos da operação + margem saudável padrão de 15% (de cada R$ 100 vendidos, sobram R$ 15). Ele <b>não sofre influência da tua meta</b>: mudar a meta muda só o 🎯 preço da meta.</p>`;
 const excel=document.getElementById('baixar-excel');
 if(excel)main.insertBefore(sec,excel);else main.appendChild(sec);
}
function renderLucroFinal(cs,cs4Pronto){
 const alvo=document.getElementById('lucroFinalCanais');if(!alvo)return;
 const cs4=cs4Pronto||[...cs,contaCombinada()];alvo.innerHTML=`<div class="lucro-final-grid">${cs4.map(c=>`<article class="lucro-final-card ${c.canal===CANAL_SEL?'sel':''}">
  <h3>${c.nome}${c.canal===CANAL_SEL?' · selecionado':''}</h3>
  <div class="lucro-final-valor ${c.lucro>=0?'pos':'neg'}">${fmt(c.lucro)}<small> /peça</small></div>
  <p class="lucro-final-mes ${c.lucroMes>=0?'pos':'neg'}">${fmt(c.lucroMes)}/mês</p>
  <p>margem ${pct(c.margem)} · preço atual ${fmt(c.preco)} · ${c.pecas} peças/mês${c.canal==='combinado'?`<br>🔀 ${c.rotuloMix} ≈ ${c.pecasCanal.ml.toFixed(0)} ML · ${c.pecasCanal.shopee.toFixed(0)} Shopee · ${c.pecasCanal.direta.toFixed(0)} direta`:''}</p>
  <p class="recomendado-box">⭐ Preço recomendado<br><b>${fmt(precoRecomendado(c.canal))}</b></p>
  <p>🧾 Imposto <b>${fmt(c.impostoMes.total)}/mês</b> · 🎄 13º da dona <b>${fmt(c.ocultos.decimoDonoMes)}/mês</b></p><p>🎯 Preço da tua meta: <b>${fmt(precoIdeal(c.canal))}</b></p>
 </article>`).join('')}</div>`;
}
// ---- 7 · Exemplo local real São Leopoldo (fonte e limite, sem inventar preço) ----
function montarExemploLocal(){
 const alvo=document.getElementById('exemploLocal');if(!alvo||alvo.dataset.pronto)return;alvo.dataset.pronto='1';
 alvo.innerHTML=`<h2>📍 Exemplo local — São Leopoldo/RS (conferido em 21/12/2026)</h2>
 <p class="lead">Onde comprar perto de ti e o que deu para confirmar de preço. Print de preço local de tecido não apareceu em fonte pública nesta conferência: por isso o preço do tecido continua o de referência editável, sem inventar valor da loja.</p>
 <div class="grid3">
  <article class="card"><p class="kicker">TECIDO · SÃO LEOPOLDO</p><h3>Tecidos Bertei</h3>
   <p>R. São Caetano, 350 - Sala 1, São Leopoldo/RS. Loja de tecidos ativa, seg–sex 9h–18h, sáb 9h–17h.</p>
   <p><b>Preço da lycra na loja: não publicado</b> na fonte consultada. Referência usada na conta: lycra poliamida <b>R$ 39,99/m</b> (mínimo 2 m, post público de 13/10/2026). Confirma na loja e muda o campo preço do metro.</p>
   <div class="cta"><button class="btn teal" type="button" id="usarTecidoLocal">Usar R$ 39,99/m na conta</button><button class="btn" type="button" id="usarTecidoOnline">Testar R$ 33,90/m online</button></div>
   <p class="mini">Outra loja local: <b>A Casa do Tecido</b>, Av. Independência, 190 - Loja 01, Centro, São Leopoldo/RS; preço da lycra também não publicado na fonte. Referência online conferida: malha poliamida premium 1 m x 1,60 m a <b>R$ 33,90</b> na Impacto Tecidos (não é loja de São Leopoldo; frete pode mudar a conta). Fonte: cadastro público das lojas + post público de preço da lycra. <a href="http://instagram.com/tecidosbertei" rel="noopener">Instagram da loja</a></p></article>
  <article class="card"><p class="kicker">MÁQUINA · PREÇO PÚBLICO</p><h3>Singer M1605 — R$ 899,00</h3>
   <p>Máquina doméstica 6 pontos, LED, agulha dupla. Preço público da Lebes conferido em 21/12/2026; a loja atende São Leopoldo (montagem/entrega na cidade).</p>
   <p>Na conta padrão a máquina estava em R$ 1.326. Com R$ 899 em 36 meses, a depreciação cai e o lucro sobe um pouco por peça.</p>
   <div class="cta"><button class="btn teal" type="button" id="usarMaquinaLocal">Usar máquina de R$ 899</button></div>
   <p class="mini">Fonte: <a href="https://www.lebes.com.br/maquina-de-costura-domestica-6-pontos-singer-m1605-branca-p104362" rel="noopener">Lebes — Singer M1605</a>. Preço pode mudar; confirma antes de comprar.</p></article>
  <article class="card"><p class="kicker">MÁQUINA · SÃO LEOPOLDO</p><h3>Lojas locais de máquina</h3>
   <p><b>Singer Casa das Máquinas</b> — R. Dom João Becker, 432, São Leopoldo/RS.</p>
   <p><b>LT Máquinas de Costura</b> — Av. Getúlio Vargas, 918, São Leopoldo/RS.</p>
   <p>Preço de máquina nova/usada nessas lojas não estava publicado na fonte consultada: pede orçamento, testa a máquina com lycra e só então muda o campo preço da máquina.</p>
   <p class="mini">Fonte: cadastro público das lojas (endereço/horário), conferido em 21/12/2026.</p></article>
 </div>
 <p class="mini" id="exemploLocalStatus" aria-live="polite">Toca num botão para aplicar o valor na simulação deste aparelho. Nada é comprado nem encomendado.</p>`;
 const bt=document.getElementById('usarTecidoLocal'),bo=document.getElementById('usarTecidoOnline'),bm=document.getElementById('usarMaquinaLocal'),st=document.getElementById('exemploLocalStatus');
 if(bt)bt.onclick=()=>{S.precoMetro=39.99;preencher();render();if(st)st.innerHTML='<b>✅ Aplicado:</b> lycra a R$ 39,99/m. Confere o preço real na Tecidos Bertei e ajusta se for outro.'};
 if(bo)bo.onclick=()=>{S.precoMetro=33.90;preencher();render();if(st)st.innerHTML='<b>✅ Aplicado:</b> poliamida online a R$ 33,90/m, sem frete. Confere largura, qualidade e entrega antes de decidir.'};
 if(bm)bm.onclick=()=>{S.maquinaPreco=899;preencher();render();if(st)st.innerHTML='<b>✅ Aplicado:</b> máquina de R$ 899,00 (Singer M1605, Lebes). Lucro final recalculado.'};
}
// ---- 9 · Slides simples gerados dos dados editados ----
let SLIDE_ATUAL=0;
function dadosSlides(cs,m,sel){
 const ex=EXEMPLOS[EXEMPLO_ATIVO];
 const rec=precoRecomendado(sel.canal),meta=precoIdeal(sel.canal),comb=contaCombinada();
 const partes=Object.entries(sel.partes).filter(([,v])=>v>0.004).sort((a,b)=>b[1]-a[1]).slice(0,5);
 return [
  {titulo:'Vendeu muito. Sobrou quanto?',destaque:fmt(sel.lucro)+'/peça',linhas:[ex.nome+' a '+fmt(sel.preco)+' no '+sel.nome,sel.pecas+' peças por mês','Lucro final: '+fmt(sel.lucroMes)+'/mês, já pagando todas as despesas.']},
  {titulo:'Os 3 números',destaque:fmt(sel.lucroMes)+'/mês',linhas:['Vendeu: '+fmt(sel.preco*sel.pecas)+'/mês','Gastou: '+fmt(sel.custo*sel.pecas)+'/mês','Sobrou: '+fmt(sel.lucroMes)+'/mês ('+pct(sel.margem)+' do preço)']},
  {titulo:'Lucro final por canal',destaque:fmt(m.lucro)+'/peça',linhas:cs.map(c=>c.nome+': '+fmt(c.lucro)+'/peça · '+fmt(c.lucroMes)+'/mês'+(c.canal===m.canal?' ★ melhor':''))},
  {titulo:'🔀 ML + Shopee ao mesmo tempo',destaque:fmt(comb.lucro)+'/peça',linhas:['Mix: '+comb.rotuloMix+' de '+sel.pecas+' peças/mês','Lucro final ponderado: '+fmt(comb.lucroMes)+'/mês','⭐ Recomendado combinado: '+fmt(precoRecomendado('combinado'))+' · imposto '+fmt(comb.impostoMes.total)+'/mês, descontado 1x']},
  {titulo:'Para onde vai o dinheiro',destaque:fmt(sel.custo)+'/peça',linhas:partes.map(([n,v])=>n+': '+fmt(v)+'/peça')},
  {titulo:'⭐ Preço recomendado',destaque:fmt(rec),linhas:['Só custos da operação + 15% de margem saudável.','Não sofre influência da tua meta.','Preço atual: '+fmt(sel.preco)+' · 🎯 preço da tua meta: '+fmt(meta)]},
  {titulo:'Custos que muita gente esquece',destaque:fmt(sel.juridicoPeca+sel.ocultosPeca+sel.folhaPeca)+'/peça',linhas:['⚖️ Advogado/processo: '+fmt(sel.juridicoMes)+'/mês','🕳️ Custos escondidos: '+fmt(sel.ocultosMes)+'/mês','🎄 13º/férias/encargos: '+fmt(sel.folhaMes)+'/mês']},
  {titulo:'Troca pode comer o lucro',destaque:pct(S.devolucao)+' de troca',linhas:['Provisão de troca: '+fmt(sel.partes['Devolução/troca esperada'])+'/peça','Tabela de medidas clara e grade P–GG certa reduzem troca.','Equilíbrio: '+(isFinite(sel.equilibrio)?sel.equilibrio+' peças/mês':'não fecha neste preço')]},
  {titulo:'Decisão simples',destaque:m.nome,linhas:['Melhor canal agora: '+m.nome+' com '+fmt(m.lucro)+'/peça.','Preço recomendado nesse canal: '+fmt(precoRecomendado(m.canal))+'.','Combinado '+comb.rotuloMix+': '+fmt(comb.lucro)+'/peça.','Confere taxa, tecido e máquina na fonte antes de anunciar.']}
 ];
}
function montarSlides(){
 const alvo=document.getElementById('slidesCostura');if(!alvo||alvo.dataset.pronto)return;alvo.dataset.pronto='1';
 alvo.innerHTML=`<div class="slides-top"><button class="btn" type="button" id="slideAnterior">← Anterior</button><b id="slideContador"></b><button class="btn" type="button" id="slideProximo">Próximo →</button></div>
 <div id="slideAtual" aria-live="polite"></div>
 <div class="cta"><button class="btn teal" type="button" id="slidePng">⬇ PNG deste slide</button><button class="btn" type="button" id="slidesPdf">⬇ Baixar PDF dos slides</button></div>
 <p class="mini">Slides gerados dos dados que tu editaste neste aparelho. Muda preço, peças ou custo na calculadora e volta aqui: atualiza sozinho.</p>
 <div id="slidesImprimir"></div>`;
 document.getElementById('slideAnterior').onclick=()=>{SLIDE_ATUAL=Math.max(0,SLIDE_ATUAL-1);render()};
 document.getElementById('slideProximo').onclick=()=>{SLIDE_ATUAL=SLIDE_ATUAL+1;render()};
 document.getElementById('slidePng').onclick=baixarSlidePng;
 document.getElementById('slidesPdf').onclick=async()=>{const cs=canais(),cs4=canaisComCombinado(),m=[...cs].sort((a,b)=>b.lucro-a.lucro)[0],sel=cs4.find(c=>c.canal===CANAL_SEL)||m;await baixarPdfDeCanvas(dadosSlides(cs,m,sel).map((s,i)=>canvasSlide(s,i,sel)),'costura-slides.pdf',540,675)};
}
function renderSlides(cs,m,sel){
 const alvo=document.getElementById('slideAtual');if(!alvo)return;
 const slides=dadosSlides(cs,m,sel);
 SLIDE_ATUAL=Math.min(Math.max(0,SLIDE_ATUAL),slides.length-1);
 const s=slides[SLIDE_ATUAL];
 document.getElementById('slideContador').textContent=(SLIDE_ATUAL+1)+' de '+slides.length;
 alvo.innerHTML=`<article class="slide-card"><p class="kicker">COSTURA QUE VENDE · SLIDE ${SLIDE_ATUAL+1}</p><h2>${s.titulo}</h2><div class="slide-destaque ${sel.lucro>=0?'pos':'neg'}">${s.destaque}</div>${s.linhas.map(l=>`<p class="slide-linha">${l}</p>`).join('')}</article>`;
 // A versão de impressão dos 9 slides só é montada ao imprimir (beforeprint),
 // não a cada tecla/slider.
}
function canvasSlide(s,indice,sel){
 const cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const x=cv.getContext('2d');
 x.fillStyle='#04201d';x.fillRect(0,0,1080,1350);x.fillStyle='#ffd166';x.fillRect(0,0,1080,18);
 x.fillStyle='#ffffff';x.font='800 34px system-ui,sans-serif';x.fillText('COSTURA QUE VENDE · SLIDE '+(indice+1),64,110);
 x.font='950 72px system-ui,sans-serif';
 const titulo=s.titulo.split(' ');let linha='',y=230;
 titulo.forEach(p=>{if((linha+' '+p).length>18){x.fillText(linha.trim(),64,y);y+=88;linha=p}else linha+=' '+p});
 if(linha.trim()){x.fillText(linha.trim(),64,y);y+=60}
 x.fillStyle=sel&&sel.lucro<0?'#ffc4bc':'#8affc1';x.font='950 96px system-ui,sans-serif';x.fillText(s.destaque,64,y+110);y+=230;
 x.fillStyle='#ffffff';x.font='700 44px system-ui,sans-serif';
 s.linhas.forEach(l=>{const palavras=l.split(' ');let t='';palavras.forEach(p=>{if((t+' '+p).length>34){x.fillText(t.trim(),64,y);y+=58;t=p}else t+=' '+p});if(t.trim()){x.fillText(t.trim(),64,y);y+=78}});
 return cv;
}
function baixarSlidePng(){
 const cs=canais(),m=melhor(),sel=canaisComCombinado().find(c=>c.canal===CANAL_SEL)||m;
 const cv=canvasSlide(dadosSlides(cs,m,sel)[SLIDE_ATUAL],SLIDE_ATUAL,sel);
 const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download='costura-slide-'+(SLIDE_ATUAL+1)+'.png';a.click();
}

// ---- Melhorias 1-10 (21/12/2026): menu enxuto, imposto visível, aplicar, capacidade e comparação ----
function montarMenuEnxuto(){
 const nav=document.querySelector('.pagenav');if(!nav||nav.dataset.enxuto)return;nav.dataset.enxuto='1';
 const links=[...nav.querySelectorAll('a')];const porHref=h=>links.find(a=>a.getAttribute('href')?.startsWith(h));
 const grupos=[['🧮 Calcular',['costura-ml-shopee.html','costura-calculadora.html','costura-produtos.html','costura-impostos.html']],['💼 Vender',['costura-ferramentas.html','costura-negocio.html','costura-internacional.html','costura-slides.html']],['🌱 Começar',['costura-operacao.html','costura-comecar-zero.html','costura-decisao.html']],['🔎 Fontes',['costura-fontes.html']]];
 const ativo=links.find(a=>a.classList.contains('ativo'));
 nav.classList.add('pagenav-enxuta');
 nav.innerHTML=`<details class="menu-recolhido"><summary>☰ Menu${ativo?' · '+ativo.textContent.trim():''}</summary><div class="menu-recolhido-corpo">${grupos.map(([nome,hrefs])=>`<div class="menu-grupo-linha"><b>${nome}</b><div>${hrefs.map(porHref).filter(Boolean).map(a=>a.outerHTML).join('')}</div></div>`).join('')}</div></details>`;
}
function montarPainelMelhorias(){
 if(typeof document==='undefined'||document.getElementById('painelMelhorias'))return;
 const main=document.querySelector('main');if(!main)return;
 const sec=document.createElement('section');sec.id='painelMelhorias';sec.className='painel-melhorias';
 sec.innerHTML=`<h2>🧾 Imposto, 🎄 13º da dona e ⏰ capacidade</h2><div id="painelMelhoriasResultado" aria-live="polite"></div>
 <div class="form-grid"><label>Horas livres por manhã<input id="capHorasManha" type="number" min="0" step="0.5" inputmode="decimal" value="${S.horasLivresDia}"></label>
 <label>Dias por semana<input id="capDiasSemana" type="number" min="0" max="7" step="1" inputmode="decimal" value="${S.diasSemana}"></label></div>
 <div id="capacidadeResultado" aria-live="polite"></div><div id="planoRecomendadoResultado" aria-live="polite"></div><div class="cta"><button class="btn" type="button" id="aplicarPlanoRec">⭐ Aplicar plano recomendado com lucro</button></div>
 <h3>🌱 Plano enxuto x ⭐ plano recomendado — só costura</h3><div id="comparacaoEnxuta"></div>
 <p class="mini">Enxuto: casa, sem funcionário/aluguel, marketing R$ 30, software R$ 0, outros R$ 20, contador R$ 60, energia/internet R$ 60 cada, anúncios 2% e manutenção R$ 15/mês. Imposto, advogado, escondidos, pró-labore + 13º da dona e teu tempo continuam na conta. Preço menor, ainda lucrando em cada canal no tempo da manhã.</p><div class="cta"><button class="btn teal" type="button" id="aplicarPlanoEnxuto">🌱 Aplicar plano enxuto</button></div>`;
 const nav=document.querySelector('.pagenav');if(nav&&nav.nextSibling)main.insertBefore(sec,nav.nextSibling);else main.prepend(sec);
 ['capHorasManha','capDiasSemana'].forEach(id=>{const e=document.getElementById(id);if(e)e.addEventListener('input',agendarRender)});
 const be=document.getElementById('aplicarPlanoEnxuto');if(be)be.onclick=()=>{const pl=aplicarPlanoEnxuto();const st=document.getElementById('aplicarTudoStatus');if(st)st.innerHTML='<b>🌱 Plano enxuto aplicado:</b> '+fmt(pl.preco)+' · '+pl.pecas+' peças/mês · '+pl.rotuloMix+' → lucro '+fmt(pl.lucro)+'/peça · '+fmt(pl.lucroMes)+'/mês.'};
 const bp=document.getElementById('aplicarPlanoRec');if(bp)bp.onclick=()=>{const pl=aplicarPlanoRecomendado();const st=document.getElementById('aplicarTudoStatus');if(st)st.innerHTML='<b>⭐ Plano aplicado:</b> '+fmt(pl.preco)+' · '+pl.pecas+' peças/mês · '+pl.rotuloMix+' → lucro '+fmt(pl.lucro)+'/peça · '+fmt(pl.lucroMes)+'/mês.'};
 const barra=document.createElement('div');barra.className='aplicar-barra';barra.innerHTML=`<button class="btn teal" type="button" id="aplicarTudoCostura">✅ Aplicar mudanças</button><button class="btn" type="button" id="aplicarRecomendadosCostura">⭐ Aplicar recomendados</button><span id="aplicarTudoStatus" aria-live="polite">Recalcula ao digitar; aplicar confirma na tela.</span>`;
 document.body.appendChild(barra);
 const btnRec=document.getElementById('aplicarRecomendadosCostura');if(btnRec)btnRec.onclick=()=>{if(!confirm('Aplicar o plano recomendado completo? Preço, peças/mês pela tua capacidade de manhã e canal combinado serão ajustados para fechar com lucro. Os teus valores atuais serão trocados.'))return;const r=aplicarTodosRecomendados();const st=document.getElementById('aplicarTudoStatus');if(st)st.innerHTML='<b>⭐ Plano recomendado aplicado</b> ('+r.n+' campos): '+fmt(r.plano.preco)+' · '+r.plano.pecas+' peças/mês · '+r.plano.rotuloMix+' → <b>lucro '+fmt(r.plano.lucro)+'/peça · '+fmt(r.plano.lucroMes)+'/mês</b>. Podes editar qualquer valor depois.'};
 document.getElementById('aplicarTudoCostura').onclick=()=>{salvar();render();const cs=canais(),m=melhor(),imp=impostoMes(S.preco*S.pecas),oc=custosEscondidosCostura((+S.tecido||0)+(+S.aviamento||0),S.pecas);const st=document.getElementById('aplicarTudoStatus');if(st)st.innerHTML=`<b>✅ Aplicado às ${new Date().toLocaleTimeString('pt-BR')}.</b> Melhor ${m.nome}: ${fmt(m.lucro)}/peça · 🔀 combinado ${contaCombinada().rotuloMix}: ${fmt(contaCombinada().lucro)}/peça · imposto ${fmt(imp.total)}/mês · 13º da dona ${fmt(oc.decimoDonoMes)}/mês.`};
}
function renderPainelMelhorias(cs,combPronto){
 const alvo=document.getElementById('painelMelhoriasResultado');if(!alvo)return;
 const imp=impostoMes(S.preco*S.pecas),oc=custosEscondidosCostura((+S.tecido||0)+(+S.aviamento||0),S.pecas);
 alvo.innerHTML=`<div class="grade-custos"><div class="grade-item"><b>🧾 Imposto no mês</b><span>${fmt(imp.total)}/mês</span><small>${imp.rotulo} · ${pct(imp.efetiva)} · ${fmt(imp.total/Math.max(1,S.pecas))}/peça · já descontado 1x</small></div>
 <div class="grade-item"><b>🎄 13º da dona</b><span>${fmt(oc.decimoDonoMes)}/mês</span><small>pró-labore ${fmt(oc.prolaboreMes)}/mês × ${oc.decimoDonoMeses} mês/ano ÷ 12 · já nos escondidos</small></div>
 <div class="grade-item"><b>🕳️ Escondidos no mês</b><span>${fmt(oc.totalMes)}/mês</span><small>${fmt(oc.porPeca)}/peça, sem duplicar tempo de costura</small></div></div>`;
 const horas=Math.max(0,parseFloat(document.getElementById('capHorasManha')?.value)||0),dias=Math.min(7,Math.max(0,parseFloat(document.getElementById('capDiasSemana')?.value)||0));
 const horasMes=horas*dias*4.33,capacidade=S.tempo>0?Math.floor(horasMes*60/S.tempo):0,precisa=S.pecas*S.tempo/60;
 const cap=document.getElementById('capacidadeResultado');
 const combCap=combPronto||contaCombinada();if(cap)cap.innerHTML=`<p class="${capacidade>=S.pecas?'alerta-ok':'alerta'}"><b>⏰ Capacidade de manhã:</b> ${horas}h/dia × ${dias} dias/semana ≈ ${horasMes.toFixed(1)}h/mês. A ${S.tempo} min/peça, cabem <b>${capacidade} peças/mês</b>. A conta atual usa ${S.pecas} peças e pede ${precisa.toFixed(1)}h/mês${capacidade>=S.pecas?': cabe nas manhãs, sem contar atendimento, compra e postagem.':': <b>não cabe só de manhã</b>; reduz peças, acelera produção ou entra ajuda.'}</p><p>🔀 <b>Combinado na capacidade:</b> ${combCap.rotuloMix} de ${combCap.pecas} peças ≈ ${combCap.pecasCanal.ml.toFixed(0)} ML · ${combCap.pecasCanal.shopee.toFixed(0)} Shopee · ${combCap.pecasCanal.direta.toFixed(0)} direta. O tempo total de costura não muda com o mix: continua ${precisa.toFixed(1)}h/mês.</p>`;
 const plAlvo=document.getElementById('planoRecomendadoResultado');if(plAlvo){const pl=planoRecomendado();plAlvo.innerHTML=`<p class="alerta-ok"><b>⭐ Plano recomendado completo:</b> ${fmt(pl.preco)} · <b>${pl.pecas} peças/mês</b> (${pl.horas}h × ${pl.dias} dias/semana, ${pl.tempo} min/peça) · ${pl.rotuloMix} → <b>lucro final ${fmt(pl.lucro)}/peça · ${fmt(pl.lucroMes)}/mês</b>, margem ${pct(pl.margem)}. É preço + volume + canal juntos.</p>`}
 const comp=document.getElementById('comparacaoEnxuta');
 if(comp){const en=planoEnxuto(),rc=planoRecomendado();
  const linha=(rotulo,pl,nota)=>`<article><b>${rotulo}</b><span>${fmt(pl.preco)}</span><small>${pl.pecas} peças/mês · ${pl.rotuloMix}<br>ML ${fmt(pl.canais[0].lucro)} · Shopee ${fmt(pl.canais[1].lucro)} · direta ${fmt(pl.canais[2].lucro)} /peça<br>🔀 combinado <b>${fmt(pl.lucro)}/peça · ${fmt(pl.lucroMes)}/mês</b> · margem ${pct(pl.margem)}<br>${nota}</small></article>`;
  comp.innerHTML=`<div class="comparacao-grid">${linha('🌱 Enxuto — preço menor',en,'Lucra em cada canal, sobra menos e tem menos folga.')}${linha('⭐ Recomendado — margem 15%',rc,'Cobra mais, sobra mais e aguenta melhor imprevisto.')}</div>
  <p class="mini">Diferença: enxuto cobra <b>${fmt(rc.preco-en.preco)} a menos</b> por peça e sobra <b>${fmt(rc.lucroMes-en.lucroMes)} a menos</b> no mês, no mesmo volume da manhã (${en.pecas} peças). Os dois lucram em ML, Shopee, direta e combinado.</p>`;}
}

function montarImpressao(){
 // Relatório e slides de impressão são pesados: só monta ao imprimir/baixar PDF.
 salvar();
 const r=$('relatorio');if(r)r.innerHTML=relatorioHTML();
 const imp=document.getElementById('slidesImprimir');
 if(imp){
  const cs=canais(),cs4=canaisComCombinado(),m=[...cs].sort((a,b)=>b.lucro-a.lucro)[0];
  const sel=cs4.find(c=>c.canal===CANAL_SEL)||m;
  const slides=dadosSlides(cs,m,sel);
  imp.innerHTML=slides.map((x,i)=>`<article class="slide-card slide-print"><p class="kicker">COSTURA QUE VENDE · SLIDE ${i+1}</p><h2>${x.titulo}</h2><div class="slide-destaque">${x.destaque}</div>${x.linhas.map(l=>`<p class="slide-linha">${l}</p>`).join('')}</article>`).join('');
 }
}
let DELEGACAO_PRONTA=false;
function instalarDelegacao(){
 if(DELEGACAO_PRONTA||typeof document==='undefined')return;DELEGACAO_PRONTA=true;
 document.addEventListener('click',ev=>{
  const canal=ev.target.closest('[data-canal]');
  if(canal){CANAL_SEL=canal.dataset.canal;FATIA_SEL=null;render();return}
  const fatia=ev.target.closest('[data-fatia]');
  if(fatia){FATIA_SEL=FATIA_SEL===fatia.dataset.fatia?null:fatia.dataset.fatia;render();return}
  const esc=ev.target.closest('[data-exemplo-escolher]');
  if(esc){aplicarExemplo(esc.dataset.exemploEscolher,null,true);return}
  const exc=ev.target.closest('[data-exemplo-canal]');
  if(exc)aplicarExemplo(exc.dataset.exemploCanal,exc.dataset.canalEscolher,true);
 });
}
function render(leve){
 salvar();
 const cs4=canaisComCombinado(),cs=cs4.slice(0,3),comb=cs4[3];
 const m=[...cs].sort((a,b)=>b.lucro-a.lucro)[0];
 if(!CANAL_SEL)CANAL_SEL=m.canal;
 const selC=cs4.find(c=>c.canal===CANAL_SEL)||m;
 // Só monta o bloco que existe nesta página: página sem exemplos/decisão
 // não paga o cálculo deles a cada tecla ou arraste de slider.
 const set=(id,gerar)=>{const e=$(id);if(e)e.innerHTML=gerar()};
 set('tecidoDetalhado',()=>{const td=custoTecidoDetalhado();return '<p>Tecido principal: '+S.metragem+' m × '+fmt(S.precoMetro)+'/m = <b>'+fmt(td.tecido)+'</b> · forro '+S.forroMetro+' m × '+fmt(S.precoForro)+' = <b>'+fmt(td.forro)+'</b> · bojo '+fmt(S.bojo)+' + elástico '+fmt(S.elastico)+' + linha '+fmt(S.linha)+' + etiqueta '+fmt(S.etiqueta)+' = <b>'+fmt(td.aviamento)+'</b>. Total material detalhado: <b>'+fmt(td.total)+'/peça</b> antes da perda/corte. Largura de referência '+S.largura+' m.</p>'});
 set('resultadoCanais',()=>cs4.map(c=>cardCanal(c,c.canal===m.canal)).join(''));
 set('pizzaAtual',()=>`<div class="pizza-card"><div class="pizza-head"><b>Pizza do custo total</b><span>${selC.nome} · ${fmt(selC.preco)} · ${selC.pecas} peças/mês</span></div>`+pizzaHTML(selC)+'</div>');
 if(!leve)set('exemplosJuntos',()=>exemplosJuntos());
 if(!leve)set('alertas',()=>'<ul>'+alertas(cs).map(a=>'<li>'+a+'</li>').join('')+'</ul>');
 set('transicaoResultado',()=>`<p>🔀 <b>Combinado ${comb.rotuloMix}</b>: lucro final ponderado <b class="${comb.lucro>=0?'pos':'neg'}">${fmt(comb.lucro)}/peça · ${fmt(comb.lucroMes)}/mês</b>. Ajusta os percentuais no painel “Simula aqui”, no topo da página.</p>`);
 if(!leve)set('impostoResultado',()=>{const imp=impostoMes(S.preco*S.pecas);return `<p><b>${imp.rotulo}</b>: ${fmt(imp.total)}/mês · alíquota efetiva ${pct(imp.efetiva)} · ${fmt(imp.total/Math.max(1,S.pecas))}/peça.</p><ul>${Object.entries(imp.detalhe).map(([k,v])=>'<li>'+k+': '+fmt(v)+'</li>').join('')}</ul>${imp.aviso?'<p class="alerta">'+imp.aviso+'</p>':''}`});
 if(!leve)set('regimesComparados',()=>['mei','simples','presumido','real'].map(r=>{const i=impostoMes(S.preco*S.pecas,r);return `<article class="card"><h3>${i.rotulo}</h3><div class="lucro-grande" style="font-size:30px">${fmt(i.total)}/mês</div><p>${pct(i.efetiva)} da receita</p></article>`}).join(''));
 if(!leve)set('zeroResultado',()=>ZERO.map(z=>{const payback=m.lucroMes>0?z.inicial/m.lucroMes:Infinity;return `<article class="card"><h3>${z.nome}</h3><div class="lucro-grande" style="font-size:32px">${fmt(z.inicial)}</div><p>${z.detalhe}</p><p>Custo extra mensal estimado: ${fmt(z.mensalExtra)} · payback no melhor canal: <b>${isFinite(payback)?payback.toLocaleString('pt-BR',{maximumFractionDigits:1})+' meses':'não fecha'}</b></p></article>`}).join(''));
 if(!leve)set('decisaoResultado',()=>`<p>Melhor canal agora: <b>${m.nome}</b>, ${fmt(m.lucro)}/peça e ${fmt(m.lucroMes)}/mês. ⭐ Preço recomendado (custos + 15%, sem tua meta): ML ${fmt(precoRecomendado('ml'))} · Shopee ${fmt(precoRecomendado('shopee'))} · Direta ${fmt(precoRecomendado('direta'))}. 🎯 Preço da tua meta: ML ${fmt(precoIdeal('ml'))} · Shopee ${fmt(precoIdeal('shopee'))} · Direta ${fmt(precoIdeal('direta'))}.<br>🔀 <b>Combinado ${comb.rotuloMix}</b>: lucro final ponderado <b>${fmt(comb.lucro)}/peça · ${fmt(comb.lucroMes)}/mês</b> · ⭐ recomendado combinado ${fmt(precoRecomendado('combinado'))} · 🎯 meta combinada ${fmt(precoIdeal('combinado'))}.</p>`);
 document.querySelectorAll('[data-envio-ml]').forEach(b=>b.classList.toggle('ativo',b.dataset.envioMl===S.envioML));
 document.querySelectorAll('[data-envio-shopee]').forEach(b=>b.classList.toggle('ativo',b.dataset.envioShopee===S.envioShopee));
 const fo=$('flexOut');if(fo)fo.textContent=S.flex+'% loja · '+(100-S.flex)+'% plataforma';
 const dO=$('diretaOut');if(dO)dO.textContent='combinado: '+comb.rotuloMix;
 sincronizarDeck(cs4); atualizarRecomendados();
 if(!leve){renderFerramentas(cs,m,selC); renderNegocio(cs,m,selC);
 renderJuridicoCostura(); renderOcultosCostura(); renderFolhaCostura();
 renderSlides(cs,m,selC);}
 renderLucroFinal(cs,cs4); renderPainelMelhorias(cs,comb);
}
function cenarioSalvar(){
 salvar();const lista=JSON.parse(localStorage.getItem('costuraCenarios')||'[]');lista.push({nome:'Cenário '+(lista.length+1)+' · '+new Date().toLocaleDateString('pt-BR'),dados:{...S}});localStorage.setItem('costuraCenarios',JSON.stringify(lista));renderCenarios();
}
function renderCenarios(){const e=$('cenarios');if(!e)return;const lista=JSON.parse(localStorage.getItem('costuraCenarios')||'[]');e.innerHTML=lista.length?lista.map((c,i)=>`<p><b>${c.nome}</b> <button class="btn" type="button" data-cenario="${i}">Carregar</button> <button class="btn" type="button" data-excluir-cenario="${i}">Excluir</button></p>`).join(''):'<p>Nenhum cenário salvo neste aparelho.</p>';
 e.querySelectorAll('[data-cenario]').forEach(b=>b.onclick=()=>{Object.assign(S,lista[+b.dataset.cenario].dados);preencher();render()});
 e.querySelectorAll('[data-excluir-cenario]').forEach(b=>b.onclick=()=>{lista.splice(+b.dataset.excluirCenario,1);localStorage.setItem('costuraCenarios',JSON.stringify(lista));renderCenarios()});
}
if(typeof document!=='undefined')document.addEventListener('DOMContentLoaded',()=>{
 montarJuridicoCostura();
 montarOcultosCostura();
 montarFolhaCostura();
 preencher();
 const tema=$('tema');const aplicarTema=()=>{const escuro=localStorage.getItem('costuraTema')==='escuro';document.documentElement.classList.toggle('dark',escuro);if(tema)tema.textContent=escuro?'☀️ Tema claro':'🌙 Tema escuro'};aplicarTema();
 if(tema)tema.onclick=()=>{localStorage.setItem('costuraTema',document.documentElement.classList.contains('dark')?'claro':'escuro');aplicarTema()};
 montarMenuEnxuto(); montarPainelMelhorias(); montarDeck(); montarLucroFinal(); montarExemploLocal(); montarSlides(); montarRecomendados(); instalarDelegacao();
 window.addEventListener('beforeprint',montarImpressao);
 document.querySelectorAll('input,select').forEach(e=>{if(e.id==='deckPreco'||e.id==='deckPecas'||MIX_CHAVES.includes(e.id)||MIX_CHAVES.includes(e.id.replace(/Num$/,'')))return;e.addEventListener('input',agendarRender);e.addEventListener('change',agendarRender)});
 document.querySelectorAll('[data-exemplo]').forEach(b=>b.onclick=()=>aplicarExemplo(b.dataset.exemplo));
 document.querySelectorAll('[data-envio-ml]').forEach(b=>b.onclick=()=>{S.envioML=b.dataset.envioMl;salvar();render()});
 document.querySelectorAll('[data-envio-shopee]').forEach(b=>b.onclick=()=>{S.envioShopee=b.dataset.envioShopee;salvar();render()});
 const at=document.getElementById('aplicarTecido');if(at)at.onclick=()=>{const td=custoTecidoDetalhado();S.tecido=+(td.tecido+td.forro).toFixed(2);S.aviamento=+td.aviamento.toFixed(2);preencher();render()};
 document.querySelectorAll('[data-pdf]').forEach(b=>b.onclick=baixarPDF);
 document.querySelectorAll('[data-csv]').forEach(b=>b.onclick=baixarCSV);
 const sc=$('salvarCenario');if(sc)sc.onclick=cenarioSalvar;

 const cronoEl=$('cronometro');
 const atualizarCrono=()=>{if(cronoEl)cronoEl.textContent=cronoTexto(CRONO.acumulado+(CRONO.inicio?Date.now()-CRONO.inicio:0))};
 const bIni=$('cronoIniciar'),bPau=$('cronoPausar'),bZer=$('cronoZerar'),bApl=$('cronoAplicar');
 if(bIni)bIni.onclick=()=>{if(!CRONO.inicio){CRONO.inicio=Date.now();CRONO.timer=setInterval(atualizarCrono,500);bIni.textContent='▶ Rodando'}};
 if(bPau)bPau.onclick=()=>{if(CRONO.inicio){CRONO.acumulado+=Date.now()-CRONO.inicio;CRONO.inicio=null;clearInterval(CRONO.timer);atualizarCrono();if(bIni)bIni.textContent='▶ Iniciar'}};
 if(bZer)bZer.onclick=()=>{CRONO={inicio:null,acumulado:0,timer:null};atualizarCrono();if(bIni)bIni.textContent='▶ Iniciar'};
 if(bApl)bApl.onclick=()=>{const ms=CRONO.acumulado+(CRONO.inicio?Date.now()-CRONO.inicio:0);if(ms>0){S.tempo=Math.max(1,Math.round(ms/60000));preencher();render();bApl.textContent='✓ Tempo aplicado'}};
 atualizarCrono();
 render();renderCenarios();
});
if(typeof module!=='undefined')module.exports={planoRecomendado,planoEnxuto,aplicarPlanoEnxuto,ENXUTO_COSTURA,aplicarPlanoRecomendado,capacidadeManha,montarPdfDeJpegs,valorRecomendado,rotuloRecomendado,RECOMENDADOS,montarRecomendados,atualizarRecomendados,aplicarRecomendado,aplicarTodosRecomendados,conta,canais,canaisComCombinado,contaCombinada,mixNormalizado,ajustarMix,normalizarMixEstado,sincronizarControlesMix,melhor,precoIdeal,precoRecomendado,dadosSlides,taxaShopee,custoFixoML,impostoMes,aliquotaSimples,EXEMPLOS,exemplosJuntos,relatorioHTML,pizzaHTML,transicao,provisaoJuridicaCostura,custosEscondidosCostura,provisaoFolhaCostura,JURIDICO_CENARIOS,ZERO,custoTecidoDetalhado,ilustracao,kitConta,anuncioTexto,planoProducao,estoqueGrade,limiteTroca,sazonalidade,tecidoParado,sobMedida,atacado,fornecedores,whatsappRespostas,horaComparada,CONCORRENTES,aplicarExemplo,montarMenuEnxuto,montarPainelMelhorias,renderPainelMelhorias,getExemploAtivo:()=>EXEMPLO_ATIVO,migrarPlanoInicial,precoLucrativoAtual,RECOMENDADO_CUSTOS,baixarCSV,pdfPaginaRelatorio,getCanalSel:()=>CANAL_SEL,setS:v=>{Object.assign(S,v)},getS:()=>S};
