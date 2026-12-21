
// ===== Páginas temáticas: dados compartilhados no aparelho =====
const PAGINAS_CUSTOS={comparativo:'custos-ifood-99food.html',calculadora:'custos-calculadora.html',direta:'custos-calculadora.html',cardapio:'custos-cardapio.html',impostos:'custos-impostos.html',motoboy:'custos-motoboy-promocao.html',promocoes:'custos-motoboy-promocao.html',metas:'custos-metas-api.html',api:'custos-metas-api.html',abertura:'custos-comecar-zero.html','comecar-zero':'custos-comecar-zero.html',decisao:'custos-decisao.html',cenarios:'custos-decisao.html',escondidos:'custos-fontes.html',fontes:'custos-fontes.html'};
const PADROES_CUSTOS={"preco": {"kind": "input", "value": "28.90", "checked": false}, "itens": {"kind": "input", "value": "1", "checked": false}, "pedidos": {"kind": "input", "value": "600", "checked": false}, "custoProduto": {"kind": "input", "value": "24", "checked": false}, "embalagem": {"kind": "input", "value": "2.60", "checked": false}, "lucroDesejado": {"kind": "input", "value": "15", "checked": false}, "lucroDesejadoReais": {"kind": "input", "value": "4", "checked": false}, "entregaPropria": {"kind": "input", "value": "8", "checked": false}, "logistico99": {"kind": "input", "value": "6", "checked": false}, "promo": {"kind": "input", "value": "0", "checked": false}, "promoPct": {"kind": "input", "value": "0", "checked": false}, "outrosPedido": {"kind": "input", "value": "0", "checked": false}, "flexLoja": {"kind": "input", "value": "50", "checked": false}, "mixDireta": {"kind": "input", "value": "0", "checked": false}, "mensalIf": {"kind": "input", "value": "150", "checked": false}, "mensal99": {"kind": "input", "value": "0", "checked": false}, "saque99": {"kind": "input", "value": "0", "checked": false}, "fixoAluguel": {"kind": "input", "value": "1800", "checked": false}, "fixoEnergia": {"kind": "input", "value": "700", "checked": false}, "fixoInternet": {"kind": "input", "value": "100", "checked": false}, "fixoEquipe": {"kind": "input", "value": "2000", "checked": false}, "fixoContador": {"kind": "input", "value": "200", "checked": false}, "fixoSoftware": {"kind": "input", "value": "80", "checked": false}, "fixoGas": {"kind": "input", "value": "300", "checked": false}, "fixoManutencao": {"kind": "input", "value": "150", "checked": false}, "fixoMarketing": {"kind": "input", "value": "200", "checked": false}, "rbt12": {"kind": "input", "value": "208080", "checked": false}, "dasMei": {"kind": "input", "value": "82.05", "checked": false}, "comprasNotaPct": {"kind": "input", "value": "33", "checked": false}, "icms": {"kind": "input", "value": "12", "checked": false}, "mono": {"kind": "input", "value": "15", "checked": false}, "margemReal": {"kind": "input", "value": "10", "checked": false}, "aliquotaManual": {"kind": "input", "value": "6", "checked": false}, "usarManual": {"kind": "checkbox", "value": "", "checked": false}, "motoDistancia": {"kind": "input", "value": "4", "checked": false}, "motoVelocidade": {"kind": "input", "value": "24", "checked": false}, "motoEspera": {"kind": "input", "value": "6", "checked": false}, "motoHora": {"kind": "input", "value": "22", "checked": false}, "motoCombustivel": {"kind": "input", "value": "6.20", "checked": false}, "motoConsumo": {"kind": "input", "value": "35", "checked": false}, "motoManutencaoKm": {"kind": "input", "value": "0.25", "checked": false}, "motoFixoMes": {"kind": "input", "value": "180", "checked": false}, "motoPedidosSaida": {"kind": "input", "value": "1.5", "checked": false}, "motoEntregasMes": {"kind": "input", "value": "600", "checked": false}, "motoTaxaCliente": {"kind": "input", "value": "6", "checked": false}, "motoChuvaTempo": {"kind": "input", "value": "35", "checked": false}, "motoChuvaAdicional": {"kind": "input", "value": "20", "checked": false}, "motoPicoTempo": {"kind": "input", "value": "25", "checked": false}, "motoPicoAdicional": {"kind": "input", "value": "15", "checked": false}, "promoValor": {"kind": "input", "value": "5", "checked": false}, "promoParteLoja": {"kind": "input", "value": "100", "checked": false}, "promoPedidosBase": {"kind": "input", "value": "600", "checked": false}, "promoCobertura": {"kind": "input", "value": "100", "checked": false}, "promoAumento": {"kind": "input", "value": "20", "checked": false}, "promoEntregaValor": {"kind": "input", "value": "8", "checked": false}, "promoSobraMinima": {"kind": "input", "value": "0", "checked": false}, "metaSobraMes": {"kind": "input", "value": "3000", "checked": false}, "metaDiasMes": {"kind": "input", "value": "26", "checked": false}, "metaHorasDia": {"kind": "input", "value": "6", "checked": false}, "nomeCenario": {"kind": "input", "value": "", "checked": false}, "aberturaLegal": {"kind": "input", "value": "2500", "checked": false}, "aberturaEquipamentos": {"kind": "input", "value": "18000", "checked": false}, "aberturaEstoque": {"kind": "input", "value": "4000", "checked": false}, "aberturaFachada": {"kind": "input", "value": "3500", "checked": false}, "aberturaMotoboy": {"kind": "input", "value": "1500", "checked": false}, "aberturaGiro": {"kind": "input", "value": "10000", "checked": false}, "aberturaReforma": {"kind": "input", "value": "8000", "checked": false}, "aberturaTreinamento": {"kind": "input", "value": "1500", "checked": false}, "aberturaOutros": {"kind": "input", "value": "2000", "checked": false}, "zeroAluguel": {"kind": "input", "value": "1800", "checked": false}, "zeroGiroMeses": {"kind": "input", "value": "2", "checked": false}, "zeroReservaPct": {"kind": "input", "value": "10", "checked": false}, "zeroCozinhaMes": {"kind": "input", "value": "1200", "checked": false}, "zeroCasaMes": {"kind": "input", "value": "250", "checked": false}, "zeroCasaAjuste": {"kind": "input", "value": "0", "checked": false}, "diretaPedidos": {"kind": "input", "value": "300", "checked": false}, "diretaPagamentoPct": {"kind": "input", "value": "1.5", "checked": false}, "diretaEntrega": {"kind": "input", "value": "8", "checked": false}, "diretaMarketing": {"kind": "input", "value": "300", "checked": false}, "diretaFerramenta": {"kind": "input", "value": "49", "checked": false}, "diretaDescontoPct": {"kind": "input", "value": "0", "checked": false}, "ocultoProlaboreMes": {"kind": "input", "value": "1000", "checked": false}, "ocultoDecimoDonoMeses": {"kind": "input", "value": "1", "checked": false}, "ocultoPerdasPct": {"kind": "input", "value": "3", "checked": false}, "ocultoEquipamentoValor": {"kind": "input", "value": "9000", "checked": false}, "ocultoEquipamentoMeses": {"kind": "input", "value": "60", "checked": false}, "ocultoAlvaraAno": {"kind": "input", "value": "900", "checked": false}, "ocultoUniformePessoaAno": {"kind": "input", "value": "480", "checked": false}, "ocultoPessoas": {"kind": "input", "value": "1", "checked": false}, "juridicoVinculo": {"kind": "select", "value": "clt", "options": ["sem", "mei", "autonomo", "clt"]}, "juridicoAdvogadoMes": {"kind": "input", "value": "150", "checked": false}, "juridicoConsultaAno": {"kind": "input", "value": "600", "checked": false}, "juridicoFuncionarios": {"kind": "input", "value": "1", "checked": false}, "juridicoSalario": {"kind": "input", "value": "1800", "checked": false}, "juridicoMesesVerbas": {"kind": "input", "value": "3", "checked": false}, "juridicoAcordo": {"kind": "input", "value": "5000", "checked": false}, "juridicoHonorarios": {"kind": "input", "value": "3000", "checked": false}, "juridicoMulta": {"kind": "input", "value": "2000", "checked": false}, "juridicoChanceAno": {"kind": "input", "value": "10", "checked": false}, "folhaFuncionarios": {"kind": "input", "value": "1", "checked": false}, "folhaSalario": {"kind": "input", "value": "1800", "checked": false}, "folhaMeses": {"kind": "input", "value": "12", "checked": false}, "folhaEncargosPct": {"kind": "input", "value": "8", "checked": false}, "planoIf": {"kind": "select", "value": "entrega", "options": ["basico", "entrega", "flex"]}, "plano99": {"kind": "select", "value": "entrega", "options": ["entrega", "basico", "flex"]}, "regime": {"kind": "select", "value": "simples", "options": ["mei", "simples", "presumido", "real"]}, "anexo": {"kind": "select", "value": "I", "options": ["I", "II", "III"]}, "promoTipo": {"kind": "select", "value": "cupom5", "options": ["cupom5", "cupom10", "entrega", "desconto"]}, "canalPayback": {"kind": "select", "value": "melhor", "options": ["melhor", "if", "99", "direta"]}, "zeroNicho": {"kind": "select", "value": "xis", "options": ["acai", "cachorro", "xis"]}, "zeroCenario": {"kind": "select", "value": "casa", "options": ["casa", "sem", "enxuto", "padrao"]}};
const IDS_SAIDA_CUSTOS=["adicionarItem", "alertas", "alertasDireta", "anexo", "avisoCenario", "baixarCsv", "busca", "canalPayback", "comparativoRegimes", "comparativoZero", "exemplosJuntos", "custos", "grafico", "imprimirRelatorio", "listaCardapio", "listaCenarios", "motoDistancia", "nomeCenario", "notaAbertura", "notaExemplo", "notaSensibilidade", "notaZero", "promoTipo", "promoValor", "recomendacao", "regime", "relatorioAtual", "relatorioImpressao", "restaurarCardapio", "resultadoDireta", "resultadoPromocao", "resultadoMetas", "juridicoResultado", "ocultosResultado", "folhaResultado", "vereditoMetas", "resultados", "resumoAbertura", "resumoCardapio", "resumoFixos", "resumoImposto", "resumoMotoboy", "resumoZero", "salvarCenario", "sensibilidade", "tabelaCenarios", "tabelaDecisao", "tabelaMotoboy", "tabelaPrecoIdeal", "tabelaZero", "tema", "usarManual", "veredito", "vereditoMotoboy", "vereditoPromocao", "zeroCenario", "zeroNicho"];
(function(){
 const caixa=document.createElement('div');caixa.style.display='none';caixa.setAttribute('aria-hidden','true');
 for(const [id,d] of Object.entries(PADROES_CUSTOS)){
   if(document.getElementById(id))continue;
   let el;
   if(d.kind==='select'){el=document.createElement('select');(d.options||[d.value]).forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;el.appendChild(o)});el.value=d.value;}
   else{el=document.createElement('input');el.type=d.kind==='checkbox'?'checkbox':'number';el.value=d.value;if(d.checked)el.checked=true;}
   el.id=id;caixa.appendChild(el);
 }
 IDS_SAIDA_CUSTOS.forEach(id=>{if(!document.getElementById(id)){const el=document.createElement('div');el.id=id;caixa.appendChild(el);}});
 document.body.appendChild(caixa);
 try{if(localStorage.getItem('custosDeliveryTema')==='dark')document.body.classList.add('dark');}catch(e){}
})();
function lerEstadoCustos(){try{return JSON.parse(localStorage.getItem('custosDeliveryEstadoV1')||'null')}catch(e){return null}}
function salvarEstadoCustos(){
 try{
  const estado={campos:{}};
  Object.keys(PADROES_CUSTOS).forEach(id=>{const el=document.getElementById(id);if(el)estado.campos[id]=el.type==='checkbox'?el.checked:el.value;});
  if(typeof cardapio!=='undefined')estado.cardapio=cardapio;
  localStorage.setItem('custosDeliveryEstadoV1',JSON.stringify(estado));
 }catch(e){}
}
function restaurarEstadoCustos(){
 const estado=lerEstadoCustos(); if(!estado)return false;
 Object.entries(estado.campos||{}).forEach(([id,v])=>{const el=document.getElementById(id);if(!el)return;if(el.type==='checkbox')el.checked=!!v;else el.value=v;});
 if(estado.cardapio&&typeof cardapio!=='undefined')cardapio=estado.cardapio;
 return true;
}

const $=id=>document.getElementById(id), fmt=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const num=id=>{const el=$(id);return el?parseFloat(String(el.value).replace(/\s/g,'').replace(',','.'))||0:0};
function ir(id){const alvo=document.getElementById(id);if(!alvo||alvo.closest('[aria-hidden="true"]')){const pg=PAGINAS_CUSTOS[id];if(pg){salvarEstadoCustos();location.href=pg+'?v=20261221decimo1#'+id;return;}}document.querySelectorAll('.aba').forEach(a=>a.classList.toggle('ativo',a.dataset.ir===id));alvo.scrollIntoView({behavior:'smooth',block:'start'});}
document.querySelectorAll('[data-ir]').forEach(b=>b.onclick=()=>ir(b.dataset.ir));
$('tema').textContent=document.body.classList.contains('dark')?'☀️ Tema claro':'🌙 Tema escuro';
$('tema').onclick=()=>{const escuro=!document.body.classList.contains('dark');document.body.classList.toggle('dark',escuro);$('tema').textContent=escuro?'☀️ Tema claro':'🌙 Tema escuro';try{localStorage.setItem('custosDeliveryTema',escuro?'dark':'light')}catch(e){}};

const exemplos={
acai:{preco:53,itens:1,pedidos:600,custoProduto:28,embalagem:2.25,entregaPropria:8,logistico99:6,regime:'simples',anexo:'I',rbt12:381600,comprasNotaPct:32.3,
fixoAluguel:2750,fixoEnergia:1150,fixoInternet:120,fixoEquipe:4500,fixoContador:250,fixoSoftware:100,fixoGas:0,fixoManutencao:200,fixoMarketing:300,
nota:'<b>Exemplo açaí — dado real:</b> ticket médio de R$ 53,00 (levantamento aiqfome citado pela Teknisa, conferido em 20/12/2026). <b>Faixa de mercado:</b> CMV de tigela média 28%–35% (SisFood) — aqui produto 28% + embalagem R$ 2,25, ponto médio da faixa de R$ 1,50–R$ 3,00 do blog de parceiros do iFood; aluguel, equipe e energia são o ponto médio das faixas de quiosque do mesmo blog. <b>Simulação editável:</b> 600 pedidos/mês, custo logístico da 99 e os demais fixos.'},
cachorro:{preco:28,itens:1,pedidos:600,custoProduto:24.6,embalagem:1.80,entregaPropria:8,logistico99:6,regime:'simples',anexo:'I',rbt12:201600,comprasNotaPct:31,
fixoAluguel:1500,fixoEnergia:600,fixoInternet:100,fixoEquipe:1800,fixoContador:200,fixoSoftware:80,fixoGas:250,fixoManutencao:150,fixoMarketing:200,
nota:'<b>Exemplo cachorro-quente — dado real:</b> R$ 28,00, preço do cachorro-quente prensado em cardápio público de lanchonete do Centro de São Leopoldo/RS (sem data visível no cardápio indexado — conferir preço atual). <b>Relato público:</b> CMV de 30%–32% dito por dono de operação de hot dog em vídeo de 06/11/2026 — aqui 31% somando produto e embalagem de R$ 1,80 (kit básico de exemplo da Kardapo, 15/12/2026). <b>Simulação editável:</b> 600 pedidos/mês, custo logístico da 99 e custos fixos.'},
xis:{preco:28.90,itens:1,pedidos:600,custoProduto:24,embalagem:2.60,entregaPropria:8,logistico99:6,regime:'simples',anexo:'I',rbt12:208080,comprasNotaPct:33,
fixoAluguel:1800,fixoEnergia:700,fixoInternet:100,fixoEquipe:2000,fixoContador:200,fixoSoftware:80,fixoGas:300,fixoManutencao:150,fixoMarketing:200,
nota:'<b>Exemplo xis gaúcho — dado real:</b> xis salada de R$ 28,90 em cardápio público de delivery de São Leopoldo/RS publicado em 05/11/2026. <b>Faixa de mercado:</b> CMV de lanchonete 28%–38% (SetorFood) — aqui ponto médio de 33% somando produto (24%) e embalagem de R$ 2,60 (kit pensado por produto da Kardapo, 15/12/2026). Entrega própria de R$ 8,00 é o ponto médio da faixa de motoboy autônomo R$ 4–R$ 12 (Kardapo, 12/12/2026). <b>Simulação editável:</b> 600 pedidos/mês, custo logístico da 99 e custos fixos.'}};
function aplicarExemplo(nome){
 const ex=exemplos[nome]; if(!ex)return;
 Object.entries(ex).forEach(([k,v])=>{if(k!=='nota')$(k).value=v});
 $('usarManual').checked=false; $('notaExemplo').innerHTML=ex.nota;
 const nomesExemplo={acai:'Açaí (ticket de referência)',cachorro:'Cachorro-quente prensado',xis:'Xis salada'};
 if(typeof cardapio!=='undefined'&&cardapio.length)cardapio[0]={...cardapio[0],nome:nomesExemplo[nome]||cardapio[0].nome,balcao:ex.preco,app:ex.preco,custo:+(ex.preco*ex.custoProduto/100).toFixed(2),embalagem:ex.embalagem};
 document.querySelectorAll('[data-exemplo]').forEach(b=>b.classList.toggle('teal',b.dataset.exemplo===nome));
 calcular();
}
document.querySelectorAll('[data-exemplo]').forEach(b=>b.onclick=()=>{aplicarExemplo(b.dataset.exemplo);ir('calculadora');});


// Mesma base da calculadora-de-impostos.html: tabelas do Simples e fórmulas por regime.
const SIMPLES={I:[[180000,4,0],[360000,7.3,5940],[720000,9.5,13860],[1800000,10.7,22500],[3600000,14.3,87300],[4800000,19,378000]],
II:[[180000,4.5,0],[360000,7.8,5940],[720000,10,13860],[1800000,11.2,22500],[3600000,14.7,85500],[4800000,30,720000]],
III:[[180000,6,0],[360000,11.2,9360],[720000,13.5,17640],[1800000,16,35640],[3600000,21,125640],[4800000,33,648000]]};
function aliquotaSimples(anexo,receita12){
 const tab=SIMPLES[anexo]||SIMPLES.I; let faixa=tab[tab.length-1];
 for(const x of tab){if(receita12<=x[0]){faixa=x;break}}
 if(receita12<=0)return tab[0][1];
 return Math.max(0,(receita12*faixa[1]/100-faixa[2])/receita12*100);
}
function faixaSimples(anexo,receita12){
 const tab=SIMPLES[anexo]||SIMPLES.I;
 for(let i=0;i<tab.length;i++){if(receita12<=tab[i][0])return i+1}
 return tab.length;
}
const NOMES_REGIME={mei:'MEI',simples:'Simples Nacional',presumido:'Lucro Presumido',real:'Lucro Real simplificado'};
function impostoMes(receita,regimeForcado){
 const regime=regimeForcado||$('regime').value;
 const comprasNota=receita*Math.min(100,Math.max(0,num('comprasNotaPct')))/100;
 let total=0,detalhe={},aviso='',rotulo=NOMES_REGIME[regime];
 if($('usarManual').checked&&!regimeForcado){
   total=receita*num('aliquotaManual')/100;
   detalhe={'Alíquota manual':total}; rotulo+=' (manual)';
 }else if(regime==='mei'){
   total=num('dasMei'); detalhe={'DAS mensal':total};
   if(receita*12>81000)aviso='Receita anual estimada acima de R$ 81 mil: MEI pode não caber; valor só como referência.';
 }else if(regime==='simples'){
   const anexo=$('anexo').value,aliq=aliquotaSimples(anexo,num('rbt12'));
   total=receita*aliq/100; detalhe={['DAS Anexo '+anexo+' · faixa '+faixaSimples(anexo,num('rbt12'))]:total};
   rotulo+=' · Anexo '+anexo;
   if(num('rbt12')>3600000)aviso='Acima do sublimite de R$ 3,6 mi: ICMS/ISS podem sair do DAS; confirma com contador.';
   if(num('rbt12')>4800000)aviso='Acima de R$ 4,8 mi: Simples pode não caber; valor só como referência.';
 }else if(regime==='presumido'){
   const pisCofins=receita*(1-Math.min(100,Math.max(0,num('mono')))/100)*.0365;
   const baseIR=receita*.08,baseCS=receita*.12;
   const irpj=baseIR*.15+Math.max(0,baseIR-20000)*.10;
   const csll=baseCS*.09;
   const icms=Math.max(0,receita*num('icms')/100-comprasNota*num('icms')/100);
   detalhe={'PIS/Cofins 3,65%':pisCofins,IRPJ:irpj,CSLL:csll,'ICMS líquido de crédito':icms};
   total=pisCofins+irpj+csll+icms;
 }else{
   const pisCofins=Math.max(0,receita*.0925-comprasNota*.0925);
   const icms=Math.max(0,receita*num('icms')/100-comprasNota*num('icms')/100);
   const lucroTributavel=Math.max(0,receita*num('margemReal')/100);
   const irpj=lucroTributavel*.15+Math.max(0,lucroTributavel-20000)*.10;
   const csll=lucroTributavel*.09;
   detalhe={'PIS/Cofins líquido de crédito':pisCofins,'ICMS líquido de crédito':icms,IRPJ:irpj,CSLL:csll};
   total=pisCofins+icms+irpj+csll;
 }
 return{regime,rotulo,total,detalhe,aviso,efetiva:receita?total/receita*100:0,comprasNota};
}
const FIXOS=['fixoAluguel','fixoEnergia','fixoInternet','fixoEquipe','fixoContador','fixoSoftware','fixoGas','fixoManutencao','fixoMarketing'];
function somaFixos(){return FIXOS.reduce((t,id)=>t+num(id),0)}
const JURIDICO_CENARIOS={sem:{nome:'Sem funcionário',fator:.2,alerta:'Sem funcionário o risco trabalhista cai, mas cliente, fornecedor, aluguel e plataforma ainda podem gerar custo jurídico.'},mei:{nome:'Prestador MEI',fator:.4,alerta:'MEI prestador não é escudo automático: horário fixo, ordem direta e trabalho todo dia podem virar discussão de vínculo.'},autonomo:{nome:'Autônomo',fator:.65,alerta:'Autônomo com rotina, exclusividade e subordinação pode ser questionado. Contrato e recibo ajudam, mas não garantem resultado.'},clt:{nome:'Funcionário CLT',fator:1,alerta:'CLT pede folha, FGTS, férias, 13º e rescisão certos. A reserva aqui é para imprevisto/processo, não substitui encargos do mês.'}};
function provisaoJuridicaCustos(){
 const vinculo=$('juridicoVinculo')?$('juridicoVinculo').value:'clt';
 const cenario=JURIDICO_CENARIOS[vinculo]||JURIDICO_CENARIOS.clt;
 const funcionarios=Math.max(0,num('juridicoFuncionarios'));
 const verbas=Math.max(0,num('juridicoSalario'))*Math.max(0,num('juridicoMesesVerbas'))*funcionarios;
 const processoBase=Math.max(0,num('juridicoAcordo'))+Math.max(0,num('juridicoHonorarios'))+Math.max(0,num('juridicoMulta'))+verbas;
 const processoExposto=processoBase*cenario.fator;
 const chanceAno=Math.min(100,Math.max(0,num('juridicoChanceAno')));
 const processoMes=processoExposto*chanceAno/100/12;
 const advogadoMes=Math.max(0,num('juridicoAdvogadoMes'));
 const consultaMes=Math.max(0,num('juridicoConsultaAno'))/12;
 const totalMes=advogadoMes+consultaMes+processoMes;
 const pedidos=Math.max(1,num('pedidos'));
 return{vinculo,cenarioNome:cenario.nome,fator:cenario.fator,alerta:cenario.alerta,funcionarios,verbas,processoBase,processoExposto,chanceAno,processoMes,advogadoMes,consultaMes,totalMes,porPedido:totalMes/pedidos};
}
function montarJuridicoCustos(){
 if(document.getElementById('juridicoCustos'))return;
 const fixo=document.getElementById('fixoMarketing');
 const ancora=fixo&&!fixo.closest('[aria-hidden="true"]')?fixo.closest('.card'):null;
 if(!ancora)return;
 const sec=document.createElement('div');
 sec.id='juridicoCustos';sec.className='card juridico-card';sec.style.gridColumn='1/-1';
 sec.innerHTML=`<h3>⚖️ Advogado e processo trabalhista — reserva</h3>
 <p class="mini"><b>Em linguagem simples:</b> guarda um pouco todo mês para advogado/consulta e para um processo futuro não quebrar a loja. É <b>simulação editável</b>, não previsão nem promessa de resultado jurídico. Quem decide caso real é advogado, acordo ou Justiça.</p>
 <div class="form" data-juridico-campos></div>
 <div id="juridicoResultado" aria-live="polite"></div>
 <div class="aplicar-bar nao-imprimir"><button class="btn aplicar-mudancas" type="button" data-aplicar-mudancas>✅ Aplicar mudanças</button><p class="aplicar-status">Mudou vínculo, advogado ou chance de processo? Toca em aplicar e confere lucro, pizza, slides e PDF.</p></div>`;
 ancora.insertAdjacentElement('afterend',sec);
 const campos=[
  ['juridicoVinculo','Cenário de quem trabalha contigo'],
  ['juridicoAdvogadoMes','Advogado mensal / plano (R$/mês)'],
  ['juridicoConsultaAno','Consultas no ano (R$/ano)'],
  ['juridicoFuncionarios','Pessoas no cenário'],
  ['juridicoSalario','Salário/remuneração de referência (R$)'],
  ['juridicoMesesVerbas','Meses de FGTS/verbas na reserva'],
  ['juridicoAcordo','Acordo provável se der processo (R$)'],
  ['juridicoHonorarios','Honorários/custas prováveis (R$)'],
  ['juridicoMulta','Multa/indenização provável (R$)'],
  ['juridicoChanceAno','Chance de 1 processo no ano (%)']
 ];
 const caixa=sec.querySelector('[data-juridico-campos]');
 campos.forEach(([id,rotulo])=>{
  const el=document.getElementById(id); if(!el)return;
  const label=document.createElement('label');label.textContent=rotulo;label.appendChild(el);caixa.appendChild(label);
 });
 const sel=document.getElementById('juridicoVinculo');
 if(sel)[...sel.options].forEach(o=>{o.textContent=(JURIDICO_CENARIOS[o.value]||{}).nome||o.value});
}
function renderJuridicoCustos(){
 const alvo=document.getElementById('juridicoResultado');
 if(!alvo||alvo.closest('[aria-hidden="true"]'))return;
 const j=provisaoJuridicaCustos();
 const risco=j.chanceAno===0&&j.vinculo!=='sem'?'⚠️ Chance zerada com gente trabalhando pode esconder o risco.':(j.totalMes<100&&j.vinculo==='clt'?'⚠️ Reserva baixa para CLT: confere se advogado, acordo e verbas estão realistas.':j.alerta);
 alvo.innerHTML=`<div class="resultado">
 <div class="linha">Reserva jurídica no mês<b>${fmt(j.totalMes)}/mês</b></div>
 <div class="linha">Peso em cada pedido<b>${fmt(j.porPedido)}/pedido</b></div>
 <div class="linha">Advogado + consultas<b>${fmt(j.advogadoMes+j.consultaMes)}/mês</b></div>
 <div class="linha">Processo esperado diluído<b>${fmt(j.processoMes)}/mês</b></div>
 <div class="linha">Se 1 processo acontecer<b>${fmt(j.processoExposto)} exposto no cenário ${j.cenarioNome}</b></div>
 </div><p class="mini">Conta: acordo + honorários + multa + FGTS/verbas = <b>${fmt(j.processoBase)}</b>; cenário ${j.cenarioNome} usa <b>${Math.round(j.fator*100)}%</b> dessa exposição na simulação, com chance de <b>${j.chanceAno}% no ano</b>, dividido por 12 meses. ${risco}</p>`;
}

function custosEscondidosCustos(produto,pedidos){
 const pedidosMes=Math.max(1,pedidos===undefined?num('pedidos'):pedidos);
 const prolaboreMes=Math.max(0,num('ocultoProlaboreMes'));
 const decimoDonoMeses=Math.min(12,Math.max(0,num('ocultoDecimoDonoMeses')));
 const decimoDonoMes=prolaboreMes*decimoDonoMeses/12;
 const perdasPct=Math.min(100,Math.max(0,num('ocultoPerdasPct')));
 const perdasPedido=Math.max(0,produto||0)*perdasPct/100;
 const equipamentoValor=Math.max(0,num('ocultoEquipamentoValor'));
 const equipamentoMeses=Math.max(1,num('ocultoEquipamentoMeses')||1);
 const equipamentoMes=equipamentoValor/equipamentoMeses;
 const alvaraMes=Math.max(0,num('ocultoAlvaraAno'))/12;
 const pessoas=Math.max(0,num('ocultoPessoas'));
 const uniformeMes=Math.max(0,num('ocultoUniformePessoaAno'))*pessoas/12;
 const mensalFixoMes=prolaboreMes+decimoDonoMes+equipamentoMes+alvaraMes+uniformeMes;
 const totalMes=mensalFixoMes+perdasPedido*pedidosMes;
 return{prolaboreMes,decimoDonoMeses,decimoDonoMes,perdasPct,perdasPedido,perdasMes:perdasPedido*pedidosMes,equipamentoValor,equipamentoMeses,equipamentoMes,alvaraMes,uniformeMes,pessoas,mensalFixoMes,totalMes,porPedido:totalMes/pedidosMes,mensalFixoPedido:mensalFixoMes/pedidosMes};
}
function montarOcultosCustos(){
 if(document.getElementById('ocultosCustos'))return;
 const juridico=document.getElementById('juridicoCustos');
 const fixo=document.getElementById('fixoMarketing');
 const ancora=juridico||(fixo&&!fixo.closest('[aria-hidden="true"]')?fixo.closest('.card'):null);
 if(!ancora)return;
 const sec=document.createElement('div');
 sec.id='ocultosCustos';sec.className='card juridico-card';sec.style.gridColumn='1/-1';
 sec.innerHTML=`<h3>🕳️ Custos escondidos — os 5 que muita gente esquece</h3>
 <p class="mini"><b>Em linguagem simples:</b> salário do dono não é lucro; comida estraga; equipamento quebra um dia; alvará/licença vence todo ano; uniforme, exame e treinamento custam por pessoa. Valores são <b>padrões editáveis de simulação</b>, não preço de mercado garantido. Perdas entram por pedido; os outros quatro diluem no mês. Nada entra duas vezes: manutenção do mês continua nos fixos, esta reserva é para trocar o equipamento.</p>
 <div class="form" data-ocultos-campos></div>
 <div id="ocultosResultado" aria-live="polite"></div>
 <div class="aplicar-bar nao-imprimir"><button class="btn aplicar-mudancas" type="button" data-aplicar-mudancas>✅ Aplicar mudanças</button><p class="aplicar-status">Mudou salário do dono, perdas, equipamento, alvará ou equipe? Toca em aplicar e confere lucro, pizza, slides e PDF.</p></div>`;
 ancora.insertAdjacentElement('afterend',sec);
 const campos=[
  ['ocultoProlaboreMes','1 · Salário do dono / pró-labore (R$/mês)'],
  ['ocultoDecimoDonoMeses','1b · 13º do dono (meses de pró-labore por ano; 0 = sem)'],
  ['ocultoPerdasPct','2 · Perdas e desperdício (% do custo do produto)'],
  ['ocultoEquipamentoValor','3 · Valor para trocar equipamentos (R$)'],
  ['ocultoEquipamentoMeses','3 · Em quantos meses guardar essa troca'],
  ['ocultoAlvaraAno','4 · Alvará e licenças no ano (R$/ano)'],
  ['ocultoUniformePessoaAno','5 · Uniforme, exame e treinamento por pessoa (R$/ano)'],
  ['ocultoPessoas','5 · Pessoas com uniforme/exame/treinamento']
 ];
 const caixa=sec.querySelector('[data-ocultos-campos]');
 campos.forEach(([id,rotulo])=>{
  const el=document.getElementById(id); if(!el)return;
  const label=document.createElement('label');label.textContent=rotulo;label.appendChild(el);caixa.appendChild(label);
 });
}
function renderOcultosCustos(){
 const alvo=document.getElementById('ocultosResultado');
 if(!alvo||alvo.closest('[aria-hidden="true"]'))return;
 const produto=num('preco')*num('itens')*num('custoProduto')/100;
 const o=custosEscondidosCustos(produto,num('pedidos'));
 alvo.innerHTML=`<div class="resultado">
 <div class="linha">1 · Salário do dono / pró-labore<b>${fmt(o.prolaboreMes)}/mês</b></div>
 <div class="linha">1b · Provisão 13º do dono (${o.decimoDonoMeses} mês(es)/ano ÷ 12)<b>${fmt(o.decimoDonoMes)}/mês</b></div>
 <div class="linha">2 · Perdas e desperdício (${o.perdasPct}% do produto)<b>${fmt(o.perdasPedido)}/pedido · ${fmt(o.perdasMes)}/mês</b></div>
 <div class="linha">3 · Reserva troca de equipamento (${fmt(o.equipamentoValor)} em ${o.equipamentoMeses} meses)<b>${fmt(o.equipamentoMes)}/mês</b></div>
 <div class="linha">4 · Alvará e licenças<b>${fmt(o.alvaraMes)}/mês</b></div>
 <div class="linha">5 · Uniforme, exame e treinamento (${o.pessoas} pessoa(s))<b>${fmt(o.uniformeMes)}/mês</b></div>
 <div class="linha">Total dos 5 custos escondidos<b>${fmt(o.totalMes)}/mês · ${fmt(o.porPedido)}/pedido</b></div>
 </div><p class="mini">Lucro aqui é <b>depois</b> de pagar o dono. Se o pró-labore já estiver dentro de “equipe” nos custos fixos, zera um dos dois para não contar duas vezes.</p>`;
}

function provisaoFolhaCustos(){
 const funcionarios=Math.max(0,num('folhaFuncionarios'));
 const salario=Math.max(0,num('folhaSalario'));
 const meses=Math.min(12,Math.max(0,num('folhaMeses')));
 const encargosPct=Math.min(100,Math.max(0,num('folhaEncargosPct')));
 const base=salario*funcionarios*meses/12;
 const decimoMes=base/12;
 const feriasMes=base*(4/3)/12;
 const encargosMes=(decimoMes+feriasMes)*encargosPct/100;
 const totalMes=decimoMes+feriasMes+encargosMes;
 const pedidos=Math.max(1,num('pedidos'));
 return{funcionarios,salario,meses,encargosPct,base,decimoMes,feriasMes,encargosMes,totalMes,porPedido:totalMes/pedidos};
}
function montarFolhaCustos(){
 if(document.getElementById('folhaCustos'))return;
 const ancora=document.getElementById('ocultosCustos')||document.getElementById('juridicoCustos');
 if(!ancora)return;
 const sec=document.createElement('div');
 sec.id='folhaCustos';sec.className='card juridico-card';sec.style.gridColumn='1/-1';
 sec.innerHTML=`<h3>🎄 13º, férias + 1/3 e encargos — provisão mensal</h3>
 <p class="mini"><b>Em linguagem simples:</b> funcionário CLT não custa só o salário do mês. Todo mês guarda 1/12 do 13º e 1/12 das férias com mais 1/3, mais os encargos sobre essa reserva. <b>Sem duplicar:</b> o campo “Equipe” nos fixos deve ficar só com salários + encargos do mês, <b>sem</b> 13º/férias; esta seção guarda essa parte separada. Se a tua folha já inclui tudo no campo Equipe, zera funcionários aqui. Encargos padrão de 8% = FGTS sobre a provisão; no Simples a contribuição patronal costuma ir no DAS — fora do Simples, confere com contador e aumenta o %.</p>
 <div class="form" data-folha-campos></div>
 <div id="folhaResultado" aria-live="polite"></div>
 <div class="aplicar-bar nao-imprimir"><button class="btn aplicar-mudancas" type="button" data-aplicar-mudancas>✅ Aplicar mudanças</button><p class="aplicar-status">Mudou funcionários, salário, meses ou encargos? Toca em aplicar e confere lucro, pizza, slides e PDF.</p></div>`;
 ancora.insertAdjacentElement('afterend',sec);
 const campos=[
  ['folhaFuncionarios','Funcionários CLT na provisão'],
  ['folhaSalario','Salário médio de cada um (R$/mês)'],
  ['folhaMeses','Meses trabalhados no ano (proporcional, até 12)'],
  ['folhaEncargosPct','Encargos sobre 13º/férias (%) — padrão 8% FGTS']
 ];
 const caixa=sec.querySelector('[data-folha-campos]');
 campos.forEach(([id,rotulo])=>{
  const el=document.getElementById(id); if(!el)return;
  const label=document.createElement('label');label.textContent=rotulo;label.appendChild(el);caixa.appendChild(label);
 });
}
function renderFolhaCustos(){
 const alvo=document.getElementById('folhaResultado');
 if(!alvo||alvo.closest('[aria-hidden="true"]'))return;
 const p=provisaoFolhaCustos();
 alvo.innerHTML=`<div class="resultado">
 <div class="linha">13º guardado por mês<b>${fmt(p.decimoMes)}/mês</b></div>
 <div class="linha">Férias + 1/3 guardado por mês<b>${fmt(p.feriasMes)}/mês</b></div>
 <div class="linha">Encargos sobre a provisão (${p.encargosPct}%)<b>${fmt(p.encargosMes)}/mês</b></div>
 <div class="linha">Total da provisão da folha<b>${fmt(p.totalMes)}/mês · ${fmt(p.porPedido)}/pedido</b></div>
 </div><p class="mini">Conta: ${p.funcionarios} funcionário(s) × ${fmt(p.salario)} × ${p.meses}/12 meses. 13º = salário/12; férias+1/3 = salário×4/3/12; encargos incidem sobre os dois. ${p.funcionarios===0?'⚠️ Funcionários zerado: se tem CLT, a provisão está fora da conta.':'Entra uma vez só em lucro, preço recomendado/meta, pizza, exemplos, promoção, meta de pedidos, slides, PDF e CSV.'}</p>`;
}

function plano(lado,forcado){
 const p=forcado||$(lado==='if'?'planoIf':'plano99').value, flex=num('flexLoja')/100;
 if(lado==='if'){
   if(p==='basico')return{nome:'iFood Básico',comissao:.12,entrega:num('entregaPropria'),mensalidade:num('mensalIf')};
   if(p==='entrega')return{nome:'iFood Entrega',comissao:.23,entrega:0,mensalidade:num('mensalIf')};
   return{nome:'iFood Flex',comissao:.12*flex+.23*(1-flex),entrega:num('entregaPropria')*flex,mensalidade:num('mensalIf')};
 }
 if(p==='basico')return{nome:'99Food Básico',comissao:.109,entrega:num('entregaPropria'),mensalidade:num('mensal99')};
 if(p==='entrega')return{nome:'99Food Entrega',comissao:.089,entrega:num('logistico99'),mensalidade:num('mensal99')};
 return{nome:'99Food Flex',comissao:.109*flex+.089*(1-flex),entrega:num('entregaPropria')*flex+num('logistico99')*(1-flex),mensalidade:num('mensal99')};
}
function conta(lado,opcoes){
 const op=typeof opcoes==='number'?{ticket:opcoes}:(opcoes||{});
 const ticket=op.ticket===undefined?num('preco')*num('itens'):op.ticket;
 const pedidos=Math.max(1,op.pedidos===undefined?num('pedidos'):op.pedidos), pl=plano(lado,op.plano);
 const receita=ticket*pedidos;
 const mensalidade=(lado==='if'&&receita<=1800)?0:pl.mensalidade;
 const comissao=ticket*pl.comissao, pagamento=ticket*.032, saque=lado==='99'?ticket*num('saque99')/100:0;
 const produto=op.produtoFixo!==undefined?op.produtoFixo:ticket*num('custoProduto')/100;
 const imp=impostoMes(receita), imposto=pedidos?imp.total/pedidos:0;
 const promo=num('promo')*num('promoPct')/100, outros=num('outrosPedido');
 const fixoPedido=somaFixos()/pedidos, mensalidadePedido=mensalidade/pedidos;
 const juridico=provisaoJuridicaCustos(), juridicoPedido=juridico.totalMes/pedidos;
 const ocultos=custosEscondidosCustos(produto,pedidos), ocultosPedido=ocultos.porPedido;
 const folha=provisaoFolhaCustos(), folhaPedido=folha.totalMes/pedidos;
 const custoPedido=comissao+pagamento+saque+pl.entrega+produto+num('embalagem')+imposto+promo+outros+fixoPedido+mensalidadePedido+juridicoPedido+ocultosPedido+folhaPedido;
 const lucro=ticket-custoPedido, margem=ticket?lucro/ticket*100:0;
 return{lado,nome:pl.nome,planoNome:pl.nome,...pl,embalagem:num('embalagem'),ticket,pedidos,receita,mensalidade,mensalidadePedido,comissao,pagamento,saque,produto,imposto,impostoMes:imp.total,impostoInfo:imp,promo,outros,fixoPedido,juridicoPedido,juridicoMes:juridico.totalMes,juridico,ocultosPedido,ocultosMes:ocultos.totalMes,ocultosMensalMes:ocultos.mensalFixoMes,ocultos,folhaPedido,folhaMes:folha.totalMes,folha,custoPedido,lucro,lucroMes:lucro*pedidos,margem,lucroAntesFixo:lucro+fixoPedido+juridicoPedido+ocultos.mensalFixoPedido+folhaPedido,margemAntesFixo:ticket?(lucro+fixoPedido+juridicoPedido+ocultos.mensalFixoPedido+folhaPedido)/ticket*100:0,contribuicaoMesAntesFixo:(lucro+fixoPedido+juridicoPedido+ocultos.mensalFixoPedido+folhaPedido)*pedidos,contribuicaoPedido:lucro+fixoPedido+juridicoPedido+ocultos.mensalFixoPedido+folhaPedido+mensalidadePedido,
 plataforma:comissao+pagamento+saque+pl.entrega+mensalidadePedido};
}
function equilibrio(lado,planoForcado){
 // primeiro volume (pedidos/mês) em que o lucro do mês fecha >= 0, resto igual
 for(let p=1;p<=20000;p++){if(conta(lado,{pedidos:p,plano:planoForcado}).lucroMes>=0)return p}
 return 0;
}
const TODOS_PLANOS=[['if','basico'],['if','entrega'],['if','flex'],['99','basico'],['99','entrega'],['99','flex']];
function todosPlanos(){
 return TODOS_PLANOS.map(([lado,pl])=>{const r=conta(lado,{plano:pl});r.chavePlano=pl;r.equilibrio=equilibrio(lado,pl);return r});
}
function recomendacaoRegime(receita){
 const receitaAnual=Math.max(receita*12,num('rbt12'));
 const opcoes=Object.keys(NOMES_REGIME).map(reg=>{
   const x=impostoMes(receita,reg); let cabe=true,motivo='';
   if(reg==='mei'){cabe=receitaAnual<=81000;motivo=cabe?'DAS fixo dilui bem neste volume, mas teto de R$ 81 mil/ano, CNAE permitido e limite de funcionário precisam caber.':'Receita anual estimada de '+fmt(receitaAnual)+' passa do teto de R$ 81 mil do MEI.'}
   if(reg==='simples'){cabe=num('rbt12')<=4800000;motivo=cabe?'Alíquota efetiva pela faixa do Anexo '+$('anexo').value+' sobre o faturamento de 12 meses.'+(num('rbt12')>3600000?' Acima do sublimite: ICMS/ISS podem sair do DAS.':''):'Faturamento de 12 meses acima de R$ 4,8 mi: Simples não cabe.'}
   if(reg==='presumido')motivo='Depende forte do ICMS da UF, da parte monofásica e dos créditos das compras com nota informados.';
   if(reg==='real')motivo='Simplificado: depende da margem tributável e dos créditos informados; na prática pede contabilidade completa.';
   return{reg,...x,cabe,motivo};
 });
 const validas=opcoes.filter(o=>o.cabe).sort((a,b)=>a.total-b.total);
 return{opcoes,melhor:validas[0],receitaAnual};
}
function precoNecessario(lado){
 const desejado=num('lucroDesejado')/100;
 const produtoFixo=num('preco')*num('itens')*num('custoProduto')/100; const f=ticket=>{const r=conta(lado,{ticket,produtoFixo});return r.lucro-desejado*ticket};
 let lo=0,hi=Math.max(1,num('preco')*num('itens'));
 if(f(hi)>=0){
   // preço atual já atinge a meta; procura o menor ticket que mantém a meta
   for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(f(mid)>=0)hi=mid;else lo=mid}
 }else{
   let achou=false;
   for(let i=0;i<40;i++){lo=hi;hi*=2;if(f(hi)>=0){achou=true;break}}
   if(!achou)return 0;
   for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(f(mid)>=0)hi=mid;else lo=mid}
 }
 return num('itens')?hi/num('itens'):0;
}
function cartao(r){
 const cls=r.lucro>=0?'pos':'neg';
 return `<article class="card"><h3>${r.nome}</h3>
 <div class="lucro ${cls}">${fmt(r.lucro)}<small style="font-size:16px;color:var(--mut)"> / pedido</small></div>
 <p>Margem de <b>${r.margem.toFixed(1).replace('.',',')}%</b> sobre ticket de ${fmt(r.ticket)}. No mês: <b>${fmt(r.lucro*r.pedidos)}</b> em ${r.pedidos} pedidos.</p>
 <div class="resultado">
 <div class="linha">Comissão (${(r.comissao/r.ticket*100||0).toFixed(1).replace('.',',')}%)<b>${fmt(r.comissao)}</b></div>
 <div class="linha">Pagamento online 3,2%<b>${fmt(r.pagamento)}</b></div>
 ${r.saque?`<div class="linha">Saque<b>${fmt(r.saque)}</b></div>`:''}
 <div class="linha">Entrega/logística<b>${fmt(r.entrega)}</b></div>
 <div class="linha">Mensalidade rateada<b>${fmt(r.mensalidadePedido)}</b></div>
 <div class="linha">Contribuição antes dos fixos, jurídico, escondidos e 13º/férias do mês<b>${fmt(r.lucroAntesFixo)}</b></div>
  <div class="linha">Custos fixos rateados<b>− ${fmt(r.fixoPedido)}</b></div>
 <div class="linha">⚖️ Reserva advogado/processo<b>− ${fmt(r.juridicoPedido||0)}</b></div>
 <div class="linha">🕳️ Custos escondidos (dono, perdas, equipamento, alvará, uniforme)<b>− ${fmt(r.ocultosPedido||0)}</b></div>
 <div class="linha">🎄 Provisão 13º + férias/1/3 + encargos<b>− ${fmt(r.folhaPedido||0)}</b></div>
 <div class="linha">Produto + embalagem<b>${fmt(r.produto+num('embalagem'))}</b></div>
 <div class="linha">Imposto — ${r.impostoInfo.rotulo} (${r.impostoInfo.efetiva.toFixed(2).replace('.',',')}%)<b>${fmt(r.imposto)}</b></div>
 <div class="linha">Imposto no mês<b>${fmt(r.impostoMes)}</b></div>
 <div class="linha">Promoção/outros da loja<b>${fmt(r.promo+r.outros)}</b></div>
 <div class="linha">Custo total por pedido<b>${fmt(r.custoPedido)}</b></div>
 </div>
 <p>Ponto de equilíbrio: <b>${r.equilibrio?r.equilibrio+' pedidos/mês':'não fecha nem com 20 mil pedidos nestas condições'}</b> (hoje ${r.pedidos}).</p>
 <p><b>⭐ Preço recomendado: ${r.precoRecomendado?fmt(r.precoRecomendado):'não fecha nestas condições'} por item.</b> Ele usa os custos da operação e uma margem saudável padrão de ${margemRecomendadaTexto()} depois de tudo; não usa tua meta editável.</p>
 <p>Preço ideal para lucrar <b>${num('lucroDesejado')}% ou ${fmt(num('lucroDesejadoReais'))} por pedido</b> — o que exigir mais — já com imposto e custo fixo: <b>${r.precoNecessario?fmt(r.precoNecessario):'não fecha nestas condições'}</b> por item (hoje ${fmt(num('preco'))}), mantendo o resto igual.</p></article>`;
}
const MARGEM_SAUDAVEL_RECOMENDADA=.15;
function margemRecomendadaTexto(){return (MARGEM_SAUDAVEL_RECOMENDADA*100).toFixed(0)+'%'}
function diferencaRecomendadoTexto(recomendado,atual,idealMeta){
 if(!recomendado)return 'não fecha nestas condições';
 const atualTxt=Math.abs(recomendado-atual)<.005?'igual ao preço atual':(recomendado>atual?'faltam '+fmt(recomendado-atual)+' para o preço atual chegar nele':'está '+fmt(atual-recomendado)+' abaixo do preço atual');
 if(!idealMeta)return atualTxt+' · tua meta não fecha';
 const metaTxt=Math.abs(recomendado-idealMeta)<.005?'igual ao preço da tua meta':(recomendado>idealMeta?fmt(recomendado-idealMeta)+' acima do preço da tua meta':fmt(idealMeta-recomendado)+' abaixo do preço da tua meta');
 return atualTxt+' · '+metaTxt;
}
function metaLucroTexto(){return num('lucroDesejado')+'% ou '+fmt(num('lucroDesejadoReais'))+' por pedido'}
function diferencaPrecoTexto(ideal,atual){
 if(!ideal)return 'não fecha nestas condições';
 const d=ideal-atual;
 if(Math.abs(d)<.005)return 'igual ao preço atual';
 return d>0?'faltam '+fmt(d)+' por item':'pode baixar '+fmt(Math.abs(d))+' por item e ainda bater a meta';
}
function renderPrecoIdealMeta(a,b){
 const alvo=document.getElementById('precoIdealMeta');
 if(!alvo||alvo.closest('[aria-hidden="true"]'))return null;
 const atual=num('preco'), itens=Math.max(.1,num('itens'));
 const itemDireta={custo:atual*itens*num('custoProduto')/100,embalagem:num('embalagem')};
 const diretaTicket=precoIdealCanal('direta',itemDireta,a.pedidos);
 const diretaRecomendadoTicket=precoRecomendadoCanal('direta',itemDireta,a.pedidos);
 const canais=[
  {nome:a.nome,ideal:a.precoNecessario,recomendado:a.precoRecomendado},
  {nome:b.nome,ideal:b.precoNecessario,recomendado:b.precoRecomendado},
  {nome:'Venda direta',ideal:diretaTicket?diretaTicket/itens:0,recomendado:diretaRecomendadoTicket?diretaRecomendadoTicket/itens:0}
 ];
 alvo.innerHTML=`<section class="preco-recomendado" aria-label="Preço recomendado independente da meta">
 <h4>⭐ Preço recomendado</h4>
 <p><b>Este preço não usa tua meta.</b> Ele nasce dos custos informados — produto, embalagem, canal, entrega, imposto, promoção e contas do mês rateadas — e deixa uma <b>margem saudável padrão de ${margemRecomendadaTexto()}</b> depois de tudo. Em linguagem simples: de cada R$ 100 vendidos nesse preço, sobram R$ 15 antes de qualquer meta maior que tu inventar. Se mudar só “lucro desejado”, ele não muda; se mudar custo, entrega, imposto ou fixos, ele muda.</p>
 <div class="meta-ideal-grid">${canais.map(c=>`<div class="meta-ideal-canal recomendado-canal"><span>${c.nome}</span><b>${c.recomendado?fmt(c.recomendado):'não fecha'}</b><small>${diferencaRecomendadoTexto(c.recomendado,atual,c.ideal)}</small></div>`).join('')}</div>
 </section>
 <section class="preco-meta-editavel" aria-label="Preço ideal para a meta editável">
 <h4>🎯 Preço ideal para tua meta</h4>
 <p>Meta atual: <b>${metaLucroTexto()}</b> — vale a maior exigência. Preço atual: <b>${fmt(atual)} por item</b>${itens!==1?' · ticket de '+fmt(atual*itens):''}. O lucro no preço atual continua o mesmo; o que muda aqui é o preço necessário. Custo do produto congelado em <b>${fmt(atual*itens*num('custoProduto')/100)} por pedido</b> (${num('custoProduto')}% do preço atual): subir o preço não encarece o ingrediente.</p>
 <div class="meta-ideal-grid">${canais.map(c=>`<div class="meta-ideal-canal"><span>${c.nome}</span><b>${c.ideal?fmt(c.ideal):'não fecha'}</b><small>${c.ideal?diferencaPrecoTexto(c.ideal,atual):'a meta passa do que a conta aguenta nestas condições'}</small></div>`).join('')}</div>
 </section>`;
 return canais;
}
const escapar=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pctFmt=v=>(Number(v)||0).toFixed(1).replace('.',',')+'%';
const menuPadrao=[
 {nome:'Xis salada',balcao:28.90,app:28.90,custo:6.94,embalagem:2.60,qtd:220},
 {nome:'Cachorro-quente prensado',balcao:28,app:28,custo:6.89,embalagem:1.80,qtd:160},
 {nome:'Açaí (ticket de referência)',balcao:53,app:53,custo:14.84,embalagem:2.25,qtd:120},
 {nome:'Xis bacon — simulação editável',balcao:34.90,app:36.90,custo:10.50,embalagem:2.60,qtd:100},
 {nome:'Refrigerante lata — simulação editável',balcao:7,app:8,custo:3.20,embalagem:.30,qtd:180}
];
let cardapio=JSON.parse(JSON.stringify(menuPadrao)),editandoCardapio=false;
function taxaImpostoAtual(){const receita=num('preco')*num('itens')*Math.max(1,num('pedidos'));return receita?impostoMes(receita).total/receita:0}
function contaCanal(lado,preco,custoProduto,embalagem,pedidosForcados,opcoes){
 opcoes=opcoes||{};
 const pedidos=Math.max(1,pedidosForcados||(lado==='direta'?num('diretaPedidos'):num('pedidos')));
 const modoCardapio=!!opcoes.cardapio;
 const receitaPrincipal=num('preco')*num('itens')*Math.max(1,num('pedidos'));
 const imp=impostoMes(receitaPrincipal);
 let nome,comissao=0,pagamento=0,saque=0,entrega=0,mensalidade=0,marketing=0,desconto=0;
 let pl=null;
 if(lado==='direta'||lado==='balcao'){
  nome=lado==='direta'?'Venda direta':'Balcão'; pagamento=preco*num('diretaPagamentoPct')/100;
  if(lado==='direta'){entrega=num('diretaEntrega');marketing=(num('diretaMarketing')+num('diretaFerramenta'))/pedidos;desconto=preco*num('diretaDescontoPct')/100}
 }else{
  pl=plano(lado); nome=pl.nome; comissao=preco*pl.comissao; pagamento=preco*.032;
  saque=lado==='99'?preco*num('saque99')/100:0; entrega=pl.entrega;
  mensalidade=(lado==='if'&&receitaPrincipal<=1800)?0:pl.mensalidade;
 }
 let promo=(lado==='direta'||lado==='balcao')?0:num('promo')*num('promoPct')/100;
 let outros=(lado==='direta'||lado==='balcao')?0:num('outrosPedido');
 let imposto=preco*taxaImpostoAtual();
 let fixoPedido=somaFixos()/pedidos, mensalidadePedido=mensalidade/pedidos, juridicoPedido=provisaoJuridicaCustos().totalMes/pedidos, folhaPedido=provisaoFolhaCustos().totalMes/pedidos;
 const ocultosBase=custosEscondidosCustos(custoProduto,pedidos); let ocultosPedido=ocultosBase.porPedido, ocultosMensalPedido=ocultosBase.mensalFixoPedido;
 let participacaoReceita=0;
 if(modoCardapio){
  // Item de cardapio nao e um pedido inteiro: fixos, entrega, mensalidade,
  // promocao e marketing sao custos do mes/pedido e entram rateados pela
  // participacao do item na receita simulada. Somando qtd x rateio, o total
  // volta a ser o custo mensal uma unica vez, sem repetir em cada unidade.
  const precoDoItem=item=>(lado==='direta'||lado==='balcao')?item.balcao:item.app;
  const receitaCardapio=cardapio.reduce((t,item)=>t+precoDoItem(item)*Math.max(0,item.qtd),0);
  participacaoReceita=receitaCardapio?preco/receitaCardapio:0;
  fixoPedido=somaFixos()*participacaoReceita;
  juridicoPedido=provisaoJuridicaCustos().totalMes*participacaoReceita;
  folhaPedido=provisaoFolhaCustos().totalMes*participacaoReceita;
  ocultosMensalPedido=ocultosBase.mensalFixoMes*participacaoReceita; ocultosPedido=ocultosMensalPedido+ocultosBase.perdasPedido;
  mensalidadePedido=mensalidade*participacaoReceita;
  entrega=(lado==='direta'?num('diretaEntrega')*pedidos:(lado==='balcao'?0:pl.entrega*pedidos))*participacaoReceita;
  marketing=lado==='direta'?(num('diretaMarketing')+num('diretaFerramenta'))*participacaoReceita:0;
  promo=(lado==='direta'||lado==='balcao')?0:num('promo')*num('promoPct')/100*pedidos*participacaoReceita;
  outros=(lado==='direta'||lado==='balcao')?0:num('outrosPedido')*pedidos*participacaoReceita;
 }
 const custoPedido=comissao+pagamento+saque+entrega+custoProduto+embalagem+imposto+promo+outros+fixoPedido+mensalidadePedido+juridicoPedido+ocultosPedido+folhaPedido+marketing+desconto;
 const lucro=preco-custoPedido, lucroAntesFixo=lucro+fixoPedido+juridicoPedido+ocultosMensalPedido+folhaPedido, contribuicaoPedido=lucroAntesFixo+mensalidadePedido+marketing;
 return{lado,nome,preco,pedidos,receita:preco*pedidos,comissao,pagamento,saque,entrega,mensalidade,mensalidadePedido,marketing,desconto,produto:custoProduto,embalagem,imposto,impostoMes:imp.total,impostoInfo:imp,promo,outros,fixoPedido,juridicoPedido,juridicoMes:provisaoJuridicaCustos().totalMes,ocultosPedido,ocultosMes:ocultosBase.totalMes,ocultosMensalMes:ocultosBase.mensalFixoMes,ocultos:ocultosBase,folhaPedido,folhaMes:provisaoFolhaCustos().totalMes,folha:provisaoFolhaCustos(),custoPedido,lucro,lucroMes:lucro*pedidos,margem:preco?lucro/preco*100:0,lucroAntesFixo,margemAntesFixo:preco?lucroAntesFixo/preco*100:0,rateioCardapio:modoCardapio,participacaoReceita,contribuicaoPedido};
}
function contaDireta(pedidos){return contaCanal('direta',num('preco')*num('itens'),num('preco')*num('itens')*num('custoProduto')/100,num('embalagem'),pedidos)}
function equilibrioDireta(){for(let p=1;p<=20000;p++){if(contaDireta(p).lucroMes>=0)return p}return 0}
function precoIdealCanal(lado,item,pedidosForcados,metaFixa){
 const pedidos=Math.max(1,pedidosForcados||num('pedidos'));
 const pl=lado==='direta'?null:plano(lado);
 const percentual=(lado==='direta'?num('diretaPagamentoPct')/100+num('diretaDescontoPct')/100:pl.comissao+.032+(lado==='99'?num('saque99')/100:0))+taxaImpostoAtual();
 let fixo;
 if(item&&item.qtd!==undefined&&(item.app!==undefined||item.balcao!==undefined)){
  const precoAtual=lado==='direta'?item.balcao:item.app;
  const atual=contaCanal(lado,precoAtual,item.custo,item.embalagem,pedidos,{cardapio:true});
  // Mantem o rateio atual do mix: item barato nao carrega entrega e fixo de um pedido inteiro.
  fixo=item.custo+item.embalagem+atual.entrega+atual.promo+atual.outros+atual.fixoPedido+(atual.juridicoPedido||0)+(atual.ocultosPedido||0)+atual.mensalidadePedido+atual.marketing;
 }else{
  const mensalidade=lado==='direta'?0:pl.mensalidade;
  fixo=item.custo+item.embalagem+(lado==='direta'?num('diretaEntrega')+(num('diretaMarketing')+num('diretaFerramenta'))/pedidos:pl.entrega+num('promo')*num('promoPct')/100+num('outrosPedido'))+somaFixos()/pedidos+provisaoJuridicaCustos().totalMes/pedidos+custosEscondidosCustos(item.custo,pedidos).porPedido+provisaoFolhaCustos().totalMes/pedidos+mensalidade/pedidos;
 }
 const margem=metaFixa?metaFixa.margem:num('lucroDesejado')/100;
 // A meta em reais e por pedido, nao por unidade: no cardapio ela e rateada
 // pela participacao do item no pedido medio, para item barato nao precisar
 // lucrar o mesmo valor absoluto de um lanche inteiro.
 let reais=metaFixa?0:num('lucroDesejadoReais');
 if(item&&item.qtd!==undefined&&(item.app!==undefined||item.balcao!==undefined)){
  const precoAtual=lado==='direta'?item.balcao:item.app;
  const atual=contaCanal(lado,precoAtual,item.custo,item.embalagem,pedidos,{cardapio:true});
  reais*=Math.min(1,atual.participacaoReceita*pedidos);
 }
 const porMargem=(1-percentual-margem)>0?fixo/(1-percentual-margem):0;
 const porReais=(1-percentual)>0?(fixo+reais)/(1-percentual):0;
 return porMargem&&porReais?Math.max(porMargem,porReais):0;
}
function precoIdealPrincipal(lado,metaFixa){
 const produtoFixo=num('preco')*num('itens')*num('custoProduto')/100; const f=ticket=>{const r=conta(lado,{ticket,produtoFixo});return r.lucro-(metaFixa?metaFixa.margem*ticket:Math.max(num('lucroDesejado')/100*ticket,num('lucroDesejadoReais')))};
 let lo=0,hi=Math.max(1,num('preco')*num('itens'));
 if(f(hi)<0){let achou=false;for(let i=0;i<40;i++){lo=hi;hi*=2;if(f(hi)>=0){achou=true;break}}if(!achou)return 0}
 for(let i=0;i<60;i++){const mid=(lo+hi)/2;if(f(mid)>=0)hi=mid;else lo=mid}
 return num('itens')?hi/num('itens'):0;
}
function precoRecomendadoPrincipal(lado){return precoIdealPrincipal(lado,{margem:MARGEM_SAUDAVEL_RECOMENDADA})}
function precoRecomendadoCanal(lado,item,pedidosForcados){return precoIdealCanal(lado,item,pedidosForcados,{margem:MARGEM_SAUDAVEL_RECOMENDADA})}
function renderCardapio(){
 if(!editandoCardapio)$('listaCardapio').innerHTML=cardapio.map((item,i)=>{
  const balcao=contaCanal('balcao',item.balcao,item.custo,item.embalagem,num('pedidos'),{cardapio:true});
  const ifood=contaCanal('if',item.app,item.custo,item.embalagem,undefined,{cardapio:true});
  const food99=contaCanal('99',item.app,item.custo,item.embalagem,undefined,{cardapio:true});
  const direta=contaCanal('direta',item.balcao,item.custo,item.embalagem,num('pedidos'),{cardapio:true});
  const selo=r=>{const faixa=Math.max(.5,r.preco*.02);return r.lucro>faixa?['lucro','● Lucro']:(r.lucro<-faixa?['prejuizo','● Prejuízo']:['empata','● Empata'])};
   const celula=r=>{const sl=selo(r);return `<td class="${r.lucro>=0?'pos':'neg'}"><span class="selo ${sl[0]}">${sl[1]}</span><br><b>${fmt(r.lucro)}</b><br><small>${pctFmt(r.margem)} após fixos e jurídico</small><br><small>antes dos fixos, jurídico, escondidos e 13º/férias do mês: ${fmt(r.lucroAntesFixo)}</small></td>`};
  return `<article class="menu-item"><div class="menu-top"><input data-menu="${i}" data-campo="nome" type="text" value="${escapar(item.nome)}" aria-label="Nome do item"><button class="btn cinza pequeno nao-imprimir" type="button" data-remover-item="${i}">Remover</button></div>
  <div class="menu-grid">
  <label>Preço balcão/direto (R$)<input data-menu="${i}" data-campo="balcao" type="number" step="0.01" min="0" value="${item.balcao}"></label>
  <label>Preço no app (R$)<input data-menu="${i}" data-campo="app" type="number" step="0.01" min="0" value="${item.app}"></label>
  <label>Custo do produto (R$)<input data-menu="${i}" data-campo="custo" type="number" step="0.01" min="0" value="${item.custo}"></label>
  <label>Embalagem (R$)<input data-menu="${i}" data-campo="embalagem" type="number" step="0.01" min="0" value="${item.embalagem}"></label>
  <label>Quantidade/mês<input data-menu="${i}" data-campo="qtd" type="number" step="1" min="0" value="${item.qtd}"></label>
  <label>Diferença app x balcão<input type="text" value="${item.balcao?pctFmt((item.app/item.balcao-1)*100):'—'}" readonly></label>
  </div><div class="rolagem"><table><tr><th>Lucro por unidade</th><th>Balcão*</th><th>${ifood.nome}</th><th>${food99.nome}</th><th>Venda direta</th><th>Contribuição mensal no melhor app</th></tr>
  <tr><td><b>${escapar(item.nome)}</b></td>${celula(balcao)}${celula(ifood)}${celula(food99)}${celula(direta)}<td class="${Math.max(ifood.lucro,food99.lucro)>=0?'pos':'neg'}"><b>${fmt(Math.max(ifood.lucro,food99.lucro)*item.qtd)}</b><br><small>${item.qtd} un./mês</small></td></tr></table></div></article>`;
 }).join('')+'<p class="mini">* Rateio do cardápio: custo fixo, reserva jurídica, entrega, mensalidade, promoção e marketing são divididos pela participação de cada item na receita simulada. Item barato não carrega sozinho a entrega e o aluguel de um pedido inteiro. “Antes dos fixos e jurídico” é a contribuição do item; o lucro principal já desconta o rateio. Quantidades são simulação editável.</p>';
 const totalQtd=cardapio.reduce((t,x)=>t+x.qtd,0);
  const contagemSelos=lado=>{const c={lucro:0,empata:0,prejuizo:0};cardapio.forEach(item=>{const r=contaCanal(lado,item.app,item.custo,item.embalagem,undefined,{cardapio:true});const faixa=Math.max(.5,item.app*.02);c[r.lucro>faixa?'lucro':(r.lucro<-faixa?'prejuizo':'empata')]++});return c.lucro+' lucro · '+c.empata+' empata · '+c.prejuizo+' prejuízo'};
 const contrib=lado=>cardapio.reduce((t,x)=>t+contaCanal(lado,x.app,x.custo,x.embalagem,undefined,{cardapio:true}).lucro*x.qtd,0);
 $('resumoCardapio').innerHTML=`<div class="kpi"><span>Itens no cardápio</span><b>${cardapio.length}</b></div><div class="kpi"><span>Unidades simuladas/mês</span><b>${totalQtd}</b></div><div class="kpi"><span>Resultado do cardápio iFood após rateio</span><b class="${contrib('if')>=0?'pos':'neg'}">${fmt(contrib('if'))}</b></div><div class="kpi"><span>Resultado do cardápio 99Food após rateio</span><b class="${contrib('99')>=0?'pos':'neg'}">${fmt(contrib('99'))}</b></div><div class="kpi"><span>Selos no iFood</span><b>${contagemSelos('if')}</b></div><div class="kpi"><span>Selos na 99Food</span><b>${contagemSelos('99')}</b></div>`;
 $('tabelaPrecoIdeal').innerHTML='<tr><th>Item</th><th>Preço app atual</th><th>Ideal iFood</th><th>Ideal 99Food</th><th>Ideal venda direta</th><th>Leitura</th></tr>'+cardapio.map(item=>{
  const pi=precoIdealCanal('if',item),p9=precoIdealCanal('99',item),pd=precoIdealCanal('direta',item);
  const falta=Math.max(pi,p9)-item.app;
  return `<tr><td><b>${escapar(item.nome)}</b></td><td>${fmt(item.app)}</td><td><b>${pi?fmt(pi):'não fecha'}</b></td><td><b>${p9?fmt(p9):'não fecha'}</b></td><td><b>${pd?fmt(pd):'não fecha'}</b></td><td>${falta>0?'Faltam '+fmt(falta)+' no app para a meta nos dois canais.':'Preço atual já atinge a meta nos dois apps.'}</td></tr>`;
 }).join('');
}
function alertasConta(r){
 const lista=[],promoTotal=r.promo+r.outros;
 if(r.lucro<0)lista.push(['perigo',r.nome+' está no prejuízo','Faltam '+fmt(Math.abs(r.lucro))+' por pedido e '+fmt(Math.abs(r.lucroMes))+' no mês. Sobe preço, corta custo/promoção ou aumenta volume só se a contribuição por pedido ficar positiva.']);
 else if(r.margem<5)lista.push(['atencao',r.nome+' com margem apertada','Sobram '+fmt(r.lucro)+' por pedido ('+pctFmt(r.margem)+'). Um cupom, cancelamento ou aumento de custo pode virar prejuízo.']);
 if(promoTotal>0&&r.lucro+promoTotal>0&&promoTotal/(r.lucro+promoTotal)>=.5)lista.push(['perigo','Promoção comendo a margem no '+r.nome,'Promoção/outros somam '+fmt(promoTotal)+' por pedido, pelo menos metade do lucro que existiria sem esse desconto.']);
 if(r.mensalidadePedido>r.ticket*.05)lista.push(['atencao','Mensalidade pesando no '+r.nome,'São '+fmt(r.mensalidadePedido)+' por pedido neste volume. Confirma se a mensalidade do contrato é essa e recalcula com pedidos reais.']);
 if(r.equilibrio&&r.pedidos<r.equilibrio)lista.push(['atencao','Abaixo do ponto de equilíbrio no '+r.nome,'Precisa cerca de '+r.equilibrio+' pedidos/mês; a simulação usa '+r.pedidos+'.']);
 return lista;
}
function renderAlertas(a,b,direta){
 const lista=[...alertasConta(a),...alertasConta(b)];
 if(direta.lucro>Math.max(a.lucro,b.lucro))lista.push(['ok','Venda direta deixa mais neste cenário','Diferença de '+fmt(direta.lucro-Math.max(a.lucro,b.lucro))+' por pedido contra o melhor app, já com pagamento, entrega, marketing e cardápio digital/catálogo. O desafio é trazer o cliente para o canal direto.']);
 if(!lista.length)lista.push(['ok','Sem alerta grave nesta simulação','Margem, promoção, mensalidade e volume não acenderam os critérios de risco. Continua conferindo extrato e contrato.']);
 $('alertas').innerHTML='<h3 style="font-size:24px">Alertas de prejuízo</h3>'+lista.map(x=>`<div class="alerta ${x[0]}"><b>${x[1]}</b>${x[2]}</div>`).join('');
 const dl=alertasConta({...direta,equilibrio:equilibrioDireta()});
 if(direta.sozinha&&direta.sozinha.pedidos!==direta.pedidos)dl.push(['atencao','Canal único é outra conta','Na comparação principal a direta usa '+direta.pedidos+' pedidos, igual aos apps, e fica em '+fmt(direta.lucro)+'/pedido. Se ela carregar a loja sozinha com '+direta.sozinha.pedidos+' pedidos diretos, os fixos sobem para '+fmt(direta.sozinha.fixoPedido)+'/pedido e o resultado vira '+fmt(direta.sozinha.lucro)+'/pedido.']);
 $('alertasDireta').innerHTML=dl.map(x=>`<div class="alerta ${x[0]}"><b>${x[1]}</b>${x[2]}</div>`).join('');
}
function renderDireta(a,b){
 const d=contaDireta(a.pedidos); d.nome='Venda direta (mesmo volume)'; d.equilibrio=equilibrioDireta(); d.precoIdealMeta=precoIdealCanal('direta',{custo:num('preco')*num('itens')*num('custoProduto')/100,embalagem:num('embalagem')},a.pedidos); d.precoRecomendado=precoRecomendadoCanal('direta',{custo:num('preco')*num('itens')*num('custoProduto')/100,embalagem:num('embalagem')},a.pedidos);
 const sozinha=contaDireta(); sozinha.nome='Venda direta — canal único'; sozinha.equilibrio=d.equilibrio; d.sozinha=sozinha;
 const melhorApp=a.lucro>=b.lucro?a:b;
 const sinal=v=>(v<0?'− ':'')+fmt(Math.abs(v));
 const linhaCanal=r=>`<tr><td><b>${r.nome}</b></td><td>${r.pedidos}</td><td class="${r.lucroAntesFixo>=0?'pos':'neg'}">${sinal(r.lucroAntesFixo)}</td><td>− ${fmt(r.fixoPedido)}</td><td>− ${fmt(r.juridicoPedido||0)}</td><td>− ${fmt(r.ocultosPedido||0)}</td><td>− ${fmt(r.folhaPedido||0)}</td><td class="${r.lucro>=0?'pos':'neg'}"><b>${sinal(r.lucro)}</b></td><td class="${r.lucroMes>=0?'pos':'neg'}"><b>${sinal(r.lucroMes)}</b></td></tr>`;
 $('resultadoDireta').innerHTML=`<article class="card"><div class="marca">WHATSAPP / INSTAGRAM</div><h3>Venda direta — comparação justa</h3>
 <div class="lucro ${d.lucro>=0?'pos':'neg'}">${fmt(d.lucro)}<small style="font-size:16px;color:var(--mut)"> / pedido</small></div>
 <p>Margem de <b>${pctFmt(d.margem)}</b>. No mês: <b>${fmt(d.lucroMes)}</b> em <b>${d.pedidos} pedidos</b>, o mesmo volume usado nos apps.</p>
 <div class="resultado">
 <div class="linha">Pagamento Pix/cartão<b>${fmt(d.pagamento)}</b></div>
 <div class="linha">Entrega própria<b>${fmt(d.entrega)}</b></div>
 <div class="linha">Marketing + cardápio digital/catálogo rateados<b>${fmt(d.marketing)}</b></div>
 <div class="linha">Desconto médio<b>${fmt(d.desconto)}</b></div>
 <div class="linha">Produto + embalagem<b>${fmt(d.produto+d.embalagem)}</b></div>
 <div class="linha">Imposto — ${d.impostoInfo.rotulo}<b>${fmt(d.imposto)}</b></div>
 <div class="linha">Contribuição antes dos fixos, jurídico, escondidos e 13º/férias do mês<b>${fmt(d.lucroAntesFixo)}</b></div>
 <div class="linha">Custos fixos rateados — igual aos apps<b>− ${fmt(d.fixoPedido)}</b></div>
 <div class="linha">⚖️ Reserva advogado/processo<b>− ${fmt(d.juridicoPedido||0)}</b></div>
 <div class="linha">🕳️ Custos escondidos<b>− ${fmt(d.ocultosPedido||0)}</b></div>
 <div class="linha">🎄 Provisão 13º + férias/1/3 + encargos<b>− ${fmt(d.folhaPedido||0)}</b></div>
 <div class="linha">Custo total por pedido<b>${fmt(d.custoPedido)}</b></div></div>
 <p>Leitura: a direta contribui <b>${fmt(d.lucroAntesFixo)}/pedido antes dos fixos, jurídico, escondidos e 13º/férias do mês</b>. Com os mesmos ${d.pedidos} pedidos dos apps, cada pedido carrega <b>${fmt(d.fixoPedido)}</b> de fixos, <b>${fmt(d.juridicoPedido||0)}</b> de reserva advogado/processo, <b>${fmt(d.ocultosPedido||0)}</b> de custos escondidos e <b>${fmt(d.folhaPedido||0)}</b> de provisão 13º/férias, sobrando <b>${fmt(d.lucro)}/pedido</b>.</p></article>
 <article class="card"><h3>Direta x melhor app</h3><div class="grande ${d.lucro>=melhorApp.lucro?'pos':'neg'}">${fmt(d.lucro-melhorApp.lucro)}<small> / pedido</small></div>
 <p>Comparado com <b>${melhorApp.nome}</b> (${fmt(melhorApp.lucro)}/pedido), usando <b>o mesmo volume e o mesmo rateio de fixos</b>. ${d.lucro>=melhorApp.lucro?'A direta vence na margem, mas precisa gerar demanda sem a vitrine do marketplace.':'O app vence aqui porque entrega própria, marketing/catálogo ou desconto pesam mais que a comissão economizada.'}</p>
 <p>Preço direto ideal para a meta, neste mesmo volume: <b>${fmt(precoIdealCanal('direta',{custo:num('preco')*num('itens')*num('custoProduto')/100,embalagem:num('embalagem')},a.pedidos))}</b> por pedido.</p>
 <div class="aviso" style="margin:14px 0 0"><b>Cenário separado — canal único:</b> se a venda direta carregar a loja sozinha com ${sozinha.pedidos} pedidos diretos, os fixos, a reserva jurídica, os custos escondidos e a provisão 13º/férias viram <b>${fmt(sozinha.fixoPedido+(sozinha.juridicoPedido||0)+(sozinha.ocultosPedido||0)+(sozinha.folhaPedido||0))}/pedido</b> e o resultado é <b>${fmt(sozinha.lucro)}/pedido</b> (${fmt(sozinha.lucroMes)}/mês). Esse número não é a comparação com os apps; é o teste de viver só de WhatsApp/Instagram. Equilíbrio sozinha: <b>${sozinha.equilibrio?sozinha.equilibrio+' pedidos/mês':'não fecha nestas condições'}</b>.</div></article>
 <article class="card" style="grid-column:1/-1"><h3>Lado a lado, mesmo volume e mesmo rateio</h3>
 <p>Todos com <b>${a.pedidos} pedidos/mês</b> e <b>${fmt(a.fixoPedido)}/pedido</b> de custos fixos. A última linha é o cenário separado de canal único.</p>
 <div class="rolagem"><table><tr><th>Canal</th><th>Pedidos/mês</th><th>Contribuição antes dos fixos, jurídico, escondidos e 13º/férias do mês</th><th>Fixos rateados</th><th>⚖️ Advogado/processo</th><th>🕳️ Escondidos</th><th>🎄 13º/férias</th><th>Lucro/pedido</th><th>Lucro/mês</th></tr>
 ${linhaCanal(a)}${linhaCanal(b)}${linhaCanal(d)}${linhaCanal(sozinha)}</table></div></article>`;
 return d;
}
const ABERTURA=['aberturaLegal','aberturaEquipamentos','aberturaEstoque','aberturaFachada','aberturaMotoboy','aberturaGiro','aberturaReforma','aberturaTreinamento','aberturaOutros'];
function renderAbertura(a,b,direta){
 const total=ABERTURA.reduce((t,id)=>t+num(id),0), semGiro=total-num('aberturaGiro');
 const canais={if:a,'99':b,direta}; const escolhido=$('canalPayback').value;
 const canal=escolhido==='melhor'?[a,b,direta].sort((x,y)=>y.lucroMes-x.lucroMes)[0]:canais[escolhido];
 const meses=canal.lucroMes>0?total/canal.lucroMes:0;
 const contribuicaoAbertura=canal.contribuicaoPedido!==undefined?canal.contribuicaoPedido:canal.lucroAntesFixo;
 const fixosAbertura=somaFixos()+(canal.juridicoMes||0)+(canal.ocultosMensalMes||0)+(canal.folhaMes||0)+(canal.mensalidade||0)+(canal.lado==='direta'?num('diretaMarketing')+num('diretaFerramenta'):0);
 const pedidos12=contribuicaoAbertura>0?Math.ceil((total/12+fixosAbertura)/contribuicaoAbertura):0;
 $('resumoAbertura').innerHTML=`<div class="kpi"><span>Investimento total</span><b>${fmt(total)}</b></div><div class="kpi"><span>Sem capital de giro</span><b>${fmt(semGiro)}</b></div><div class="kpi"><span>Lucro mensal usado</span><b class="${canal.lucroMes>=0?'pos':'neg'}">${fmt(canal.lucroMes)}</b></div><div class="kpi"><span>Payback estimado</span><b>${meses?meses.toFixed(1).replace('.',',')+' meses':'não fecha'}</b></div><div class="kpi"><span>Pedidos/mês p/ recuperar em 12 meses</span><b>${pedidos12||'não fecha'}</b></div>`;
 $('notaAbertura').innerHTML=canal.lucroMes>0?`Payback calculado com <b>${canal.nome}</b> e o lucro mensal da simulação atual. Não inclui juros de empréstimo, retirada do dono, sazonalidade nem crescimento de vendas.`:`<b>Sem payback nestas condições:</b> ${canal.nome} não gera lucro mensal positivo. Ajusta preço, custo, volume ou investimento antes de abrir.`;
 return{total,semGiro,canal,meses,pedidos12};
}
function estadoAtual(){
 const campos={};
 document.querySelectorAll('input[id],select[id]').forEach(el=>{if(!['nomeCenario','busca'].includes(el.id))campos[el.id]=el.type==='checkbox'?el.checked:el.value});
 return{campos,cardapio:JSON.parse(JSON.stringify(cardapio))};
}
function resumoAtual(a,b,direta,abertura){
 const melhor=[a,b,direta].sort((x,y)=>y.lucroMes-x.lucroMes)[0];
 return{ticket:a.ticket,pedidos:a.pedidos,lucroIf:a.lucroMes,lucro99:b.lucroMes,lucroDireta:direta.lucroMes,lucroDiretaSozinha:direta.sozinha?direta.sozinha.lucroMes:direta.lucroMes,pedidosDiretaSozinha:direta.sozinha?direta.sozinha.pedidos:direta.pedidos,melhor:melhor.nome,juridicoMes:a.juridicoMes||0,folhaMes:a.folhaMes||0,impostoMes:a.impostoMes,regime:a.impostoInfo.rotulo,investimento:abertura.total,payback:abertura.meses};
}
let ultimoResumo=null;
function lerCenarios(){try{return JSON.parse(localStorage.getItem('custosDeliveryCenarios')||'[]')}catch(e){return[]}}
function gravarCenarios(lista){try{localStorage.setItem('custosDeliveryCenarios',JSON.stringify(lista));return true}catch(e){return false}}
function renderCenarios(){
 const lista=lerCenarios();
 $('listaCenarios').innerHTML=lista.length?lista.map((c,i)=>`<article class="cenario"><span class="tag">${escapar(c.data)}</span><h3>${escapar(c.nome)}</h3>
 <p>Ticket ${fmt(c.resumo.ticket)} · ${c.resumo.pedidos} pedidos/mês<br>Melhor canal: <b>${escapar(c.resumo.melhor)}</b></p>
 <div class="resultado"><div class="linha">iFood/mês<b>${fmt(c.resumo.lucroIf)}</b></div><div class="linha">99Food/mês<b>${fmt(c.resumo.lucro99)}</b></div><div class="linha">Direta/mês — mesmo volume<b>${fmt(c.resumo.lucroDireta)}</b></div></div>
 <div class="acoes"><button class="btn teal pequeno" type="button" data-carregar-cenario="${i}">Carregar</button><button class="btn cinza pequeno" type="button" data-duplicar-cenario="${i}">Duplicar</button><button class="btn vermelho pequeno" type="button" data-excluir-cenario="${i}">Excluir</button></div></article>`).join('')
 :'<div class="aviso">Nenhum cenário salvo ainda. Ajusta a calculadora e salva o primeiro neste aparelho.</div>';
 $('tabelaCenarios').innerHTML='<tr><th>Cenário</th><th>Ticket</th><th>Pedidos</th><th>iFood/mês</th><th>99Food/mês</th><th>Direta/mês — mesmo volume</th><th>Melhor canal</th><th>Imposto/mês</th><th>Payback</th></tr>'+
 (lista.length?lista.map(c=>`<tr><td><b>${escapar(c.nome)}</b></td><td>${fmt(c.resumo.ticket)}</td><td>${c.resumo.pedidos}</td><td class="${c.resumo.lucroIf>=0?'pos':'neg'}">${fmt(c.resumo.lucroIf)}</td><td class="${c.resumo.lucro99>=0?'pos':'neg'}">${fmt(c.resumo.lucro99)}</td><td class="${c.resumo.lucroDireta>=0?'pos':'neg'}">${fmt(c.resumo.lucroDireta)}</td><td>${escapar(c.resumo.melhor)}</td><td>${fmt(c.resumo.impostoMes)}</td><td>${c.resumo.payback?c.resumo.payback.toFixed(1).replace('.',',')+' meses':'não fecha'}</td></tr>`).join(''):'<tr><td colspan="9">Salva um cenário para comparar aqui.</td></tr>');
}

const NOMES_EXEMPLOS={acai:'Açaí',cachorro:'Cachorro-quente',xis:'Xis gaúcho'};

function rotuloEntrega(lado,p){
 if(lado==='if')return p==='basico'?'Motoboy próprio (iFood Básico)':p==='flex'?'Combinar Flex no iFood':'Delivery iFood';
 return p==='basico'?'Motoboy próprio (99Food Básico)':p==='flex'?'Combinar Flex na 99Food':'Delivery 99Food';
}
const PLANOS_ENTREGA=['basico','entrega','flex'];
function valorBotaoEntrega(b,lado){
 // data-entrega-99 NÃO vira dataset.entrega99: no HTML, o hífen antes de número fica na chave (dataset['entrega-99']).
 // Ler o atributo direto evita clique vazio nos botões da 99Food.
 return b.getAttribute(lado==='if'?'data-entrega-if':'data-entrega-99');
}
function planoEntregaValido(lado){
 const el=$(lado==='if'?'planoIf':'plano99');
 if(!PLANOS_ENTREGA.includes(el.value))el.value='entrega';
 return el.value;
}
function renderEscolhaEntrega(){
 const pi=planoEntregaValido('if'),p9=planoEntregaValido('99'),flex=Math.min(100,Math.max(0,num('flexLoja')));
 document.querySelectorAll('[data-entrega-if]').forEach(b=>{const ativo=valorBotaoEntrega(b,'if')===pi;b.classList.toggle('ativo',ativo);b.setAttribute('aria-pressed',ativo?'true':'false')});
 document.querySelectorAll('[data-entrega-99]').forEach(b=>{const ativo=valorBotaoEntrega(b,'99')===p9;b.classList.toggle('ativo',ativo);b.setAttribute('aria-pressed',ativo?'true':'false')});
 document.querySelectorAll('[data-flex-loja]').forEach(el=>{if(+el.value!==flex)el.value=flex;el.setAttribute('aria-valuetext',flex+'% entregues pela loja')});
 document.querySelectorAll('[data-flex-valor]').forEach(el=>el.textContent=flex+'% loja · '+(100-flex)+'% plataforma');
 document.querySelectorAll('[data-flex-atalho]').forEach(b=>{const ativo=+b.getAttribute('data-flex-atalho')===flex;b.classList.toggle('ativo',ativo);b.setAttribute('aria-pressed',ativo?'true':'false')});
 const mix=Math.min(100,Math.max(0,num('mixDireta')));
 document.querySelectorAll('[data-mix-direta]').forEach(el=>{if(+el.value!==mix)el.value=mix;el.setAttribute('aria-valuetext',mix+'% dos pedidos na venda direta')});
 document.querySelectorAll('[data-mix-valor]').forEach(el=>el.textContent=mix+'% direta · '+(100-mix)+'% plataformas');
 document.querySelectorAll('[data-mix-atalho]').forEach(b=>{const ativo=+b.getAttribute('data-mix-atalho')===mix;b.classList.toggle('ativo',ativo);b.setAttribute('aria-pressed',ativo?'true':'false')});
 document.querySelectorAll('[data-entrega-resumo]').forEach(el=>el.innerHTML='Escolha atual: <b>'+rotuloEntrega('if',pi)+'</b> · <b>'+rotuloEntrega('99',p9)+'</b> · venda direta com <b>motoboy próprio</b>.');
}
function escolhaEntrega(lado,p){
 if(!PLANOS_ENTREGA.includes(p))p='entrega';
 $(lado==='if'?'planoIf':'plano99').value=p;
 renderEscolhaEntrega(); calcular(); salvarEstadoCustos();
}
function contaTransicao(a,b,direta){
 const pctDireta=Math.min(100,Math.max(0,num('mixDireta')))/100;
 const pctPlataformas=1-pctDireta;
 const pedidos=a.pedidos;
 const lucroPedido=(a.lucro+b.lucro)/2*pctPlataformas+direta.lucro*pctDireta;
 return{pctDireta,pctPlataformas,pedidos,pedidosDireta:Math.round(pedidos*pctDireta),pedidosIf:Math.round(pedidos*pctPlataformas/2),pedidos99:Math.round(pedidos*pctPlataformas/2),lucro:lucroPedido,lucroMes:lucroPedido*pedidos};
}
function renderTransicao(a,b,direta){
 const t=contaTransicao(a,b,direta);
 document.querySelectorAll('[data-mix-resultado]').forEach(el=>{
  el.innerHTML=`<span>Transição atual</span><b class="${t.lucro>=0?'pos':'neg'}">${fmt(t.lucro)}/pedido · ${fmt(t.lucroMes)}/mês</b><small>${t.pedidosIf} pedidos no ${a.nome} · ${t.pedidos99} no ${b.nome} · ${t.pedidosDireta} na venda direta/off, de ${t.pedidos} no total. Mesmo rateio de fixos da comparação.</small>`;
 });
 return t;
}
function aplicarFlex(valor){
 const flex=Math.min(100,Math.max(0,Math.round((parseFloat(valor)||0)/5)*5));
 $('flexLoja').value=flex;
 // Arrastar a barra precisa mudar o lucro na hora: se nenhum app está no Flex, ativa nos dois.
 if(planoEntregaValido('if')!=='flex'&&planoEntregaValido('99')!=='flex'){$('planoIf').value='flex';$('plano99').value='flex';}
 renderEscolhaEntrega(); calcular(); salvarEstadoCustos();
}
function aplicarMixDireta(valor){
 const mix=Math.min(100,Math.max(0,Math.round((parseFloat(valor)||0)/5)*5));
 $('mixDireta').value=mix;
 renderEscolhaEntrega(); calcular(); salvarEstadoCustos();
}
function exemplosJuntosDados(){
 const ids=Object.keys(PADROES_CUSTOS);
 const antes={}; ids.forEach(id=>{const el=$(id);antes[id]=el.type==='checkbox'?el.checked:el.value});
 const base={promo:0,promoPct:0,outrosPedido:0,usarManual:false,diretaPedidos:300,diretaPagamentoPct:1.5,diretaEntrega:8,diretaMarketing:300,diretaFerramenta:49,diretaDescontoPct:0};
 try{
  return ['acai','cachorro','xis'].map(chave=>{
   const ex=exemplos[chave];
   Object.entries(base).forEach(([id,v])=>{const el=$(id);if(el.type==='checkbox')el.checked=!!v;else el.value=v});
   Object.entries(ex).forEach(([id,v])=>{if(id!=='nota')$(id).value=v});
   const a=conta('if'),b=conta('99');
   a.precoIdealMeta=precoIdealPrincipal('if'); b.precoIdealMeta=precoIdealPrincipal('99'); a.precoRecomendado=precoRecomendadoPrincipal('if'); b.precoRecomendado=precoRecomendadoPrincipal('99');
   const direta=contaDireta(a.pedidos); direta.nome='Venda direta (mesmo volume)';
   direta.precoIdealMeta=precoIdealCanal('direta',{custo:a.ticket*num('custoProduto')/100,embalagem:num('embalagem')},a.pedidos); direta.precoRecomendado=precoRecomendadoCanal('direta',{custo:a.ticket*num('custoProduto')/100,embalagem:num('embalagem')},a.pedidos);
   const sozinha=contaDireta(); sozinha.nome='Venda direta — canal único'; sozinha.precoIdealMeta=direta.precoIdealMeta; sozinha.precoRecomendado=direta.precoRecomendado;
   const canais=[a,b,direta];
   const melhor=[...canais].sort((x,y)=>y.lucroMes-x.lucroMes)[0];
   const comecar=['casa','enxuto','padrao'].map(cenario=>{
    const z=contaComecarZero(chave,cenario,a,b);
    const lucroMes=melhor.lucroMes-(z.mensalExtra||0);
    z.paybackMelhorCanal=lucroMes>0?z.totalMeio/lucroMes:0;
    z.lucroMesMelhorCanal=lucroMes;
    return z;
   });
   return{chave,nome:NOMES_EXEMPLOS[chave],ex,a,b,direta,sozinha,canais,melhor,meta:{pct:num('lucroDesejado'),reais:num('lucroDesejadoReais')},transicao:contaTransicao(a,b,direta),fixos:somaFixos(),juridico:a.juridico,juridicoMes:a.juridicoMes,ocultos:a.ocultos,ocultosMes:a.ocultosMes,folha:a.folha,folhaMes:a.folhaMes,imposto:a.impostoInfo,impostoMes:a.impostoMes,comecar};
  });
 }finally{
  ids.forEach(id=>{const el=$(id);if(el.type==='checkbox')el.checked=!!antes[id];else el.value=antes[id]});
 }
}
function recomendacaoExemplosJuntos(dados){
 const maiorLucro=[...dados].sort((x,y)=>y.melhor.lucroMes-x.melhor.lucroMes)[0];
 const menorCasa=[...dados].sort((x,y)=>x.comecar[0].totalMeio-y.comecar[0].totalMeio)[0];
 const melhorMargem=[...dados].sort((x,y)=>y.melhor.margem-x.melhor.margem)[0];
 return{maiorLucro,menorCasa,melhorMargem,
  texto:`<b>Leitura dos 3 juntos:</b> maior lucro mensal nesta simulação é <b>${maiorLucro.nome}</b> no canal <b>${maiorLucro.melhor.nome}</b> (${fmt(maiorLucro.melhor.lucroMes)}/mês). Menor custo para começar em casa é <b>${menorCasa.nome}</b> (${fmt(menorCasa.comecar[0].totalMeio)} no ponto médio). Melhor margem do canal vencedor é <b>${melhorMargem.nome}</b> (${pctFmt(melhorMargem.melhor.margem)}). Ticket, fixos e investimento são diferentes em cada exemplo, então isto compara cenários, não promete que um nicho sempre vence.`};
}

const CORES_PIZZA_CUSTOS=['#0f766e','#f59e0b','#dc2626','#2563eb','#7c3aed','#0891b2','#475569','#92400e','#0e7490','#db2777','#65a30d','#16a34a'];
function dadosPizzaCustos(r){
 const ticket=Number(r.ticket??r.preco)||0;
 const fatias=[
  ['Produto / reposição',r.produto||0],
  ['Embalagem',r.embalagem||0],
  ['Comissão da plataforma',r.comissao||0],
  ['Pagamento / saque',(r.pagamento||0)+(r.saque||0)],
  ['Entrega / logística',r.entrega||0],
  ['Imposto',r.imposto||0],
  ['Custos fixos rateados',r.fixoPedido||0],
  ['⚖️ Advogado/processo',r.juridicoPedido||0],
  ['🕳️ Custos escondidos',r.ocultosPedido||0],
  ['🎄 13º/férias/encargos',r.folhaPedido||0],
  ['Mensalidade rateada',r.mensalidadePedido||0],
  ['Promoção / marketing / desconto',(r.promo||0)+(r.outros||0)+(r.marketing||0)+(r.desconto||0)]
 ].filter(([,v])=>v>0.004).map(([nome,valor],i)=>({nome,valor,cor:CORES_PIZZA_CUSTOS[i%CORES_PIZZA_CUSTOS.length]}));
 const totalCustos=fatias.reduce((t,f)=>t+f.valor,0);
 const lucro=Number(r.lucro)||0;
 if(lucro>0.004)fatias.push({nome:'Lucro',valor:lucro,cor:'#16a34a'});
 const base=lucro>0.004?ticket:totalCustos;
 fatias.forEach(f=>{f.pct=base?f.valor/base*100:0;f.mes=f.valor*(r.pedidos||0)});
 return{fatias,totalCustos,base,lucro,ticket,pedidos:r.pedidos||0,somaPct:fatias.reduce((t,f)=>t+f.pct,0)};
}
function pizzaCustosHTML(r,modo){
 const d=dadosPizzaCustos(r), C=2*Math.PI*42; let acumulado=0;
 const sinal=v=>(v<0?'− ':'')+fmt(Math.abs(v));
 const circulos=d.fatias.map(f=>{
  const comprimento=C*f.pct/100, inicio=acumulado; acumulado+=comprimento;
  return `<circle cx="60" cy="60" r="42" fill="none" stroke="${f.cor}" stroke-width="22" stroke-dasharray="${Math.max(0,comprimento-1.2).toFixed(2)} ${(C-comprimento+1.2).toFixed(2)}" stroke-dashoffset="${(-inicio).toFixed(2)}" transform="rotate(-90 60 60)"><title>${f.nome}: ${pctFmt(f.pct)} · ${fmt(f.valor)}/pedido</title></circle>`;
 }).join('');
 const legenda=d.fatias.map(f=>`<li><i style="background:${f.cor}"></i><span><b>${f.nome}</b><small>${pctFmt(f.pct)} · ${fmt(f.valor)}/pedido · ${fmt(f.mes)}/mês</small></span></li>`).join('');
 const leitura=d.lucro>=0
  ?`Fatias somam <b>100% do ticket</b>: custos ${fmt(d.totalCustos)}/pedido + lucro ${fmt(d.lucro)}/pedido.`
  :`Fatias somam <b>100% do custo total</b> de ${fmt(d.totalCustos)}/pedido. O ticket é ${fmt(d.ticket)}, então faltam <b>${sinal(d.lucro)}/pedido</b>.`;
 return `<div class="pizza-custos ${modo==='print'?'pizza-print':''}">
  <div class="pizza-cabeca"><b>🍕 Custo total da operação — ${r.nome}</b><span>${leitura}</span></div>
  <div class="pizza-corpo">
   <svg class="pizza-svg" viewBox="0 0 120 120" role="img" aria-label="Gráfico de pizza dos custos de ${r.nome}">${circulos}<circle cx="60" cy="60" r="29" fill="var(--card,#fff)"/><text x="60" y="56" text-anchor="middle" class="pizza-centro-rotulo">CUSTO</text><text x="60" y="70" text-anchor="middle" class="pizza-centro-valor">${fmt(d.totalCustos)}</text><text x="60" y="81" text-anchor="middle" class="pizza-centro-rotulo">/ pedido</text></svg>
   <ul class="pizza-legenda">${legenda}</ul>
  </div>
 </div>`;
}

function renderExemplosJuntos(){
 const alvo=$('exemplosJuntos');
 if(!alvo||alvo.closest('[aria-hidden="true"]'))return null;
 const dados=exemplosJuntosDados(), rec=recomendacaoExemplosJuntos(dados);
 const sinal=v=>(v<0?'− ':'')+fmt(Math.abs(v));
 const canalLinha=(r,ticketAtual)=>`<tr><td><b>${r.nome}</b></td><td>${r.pedidos}</td><td class="${r.lucroAntesFixo>=0?'pos':'neg'}">${sinal(r.lucroAntesFixo)}</td><td>− ${fmt(r.fixoPedido)}</td><td>− ${fmt(r.juridicoPedido||0)}</td><td>− ${fmt(r.ocultosPedido||0)}</td><td>− ${fmt(r.folhaPedido||0)}</td><td class="${r.lucro>=0?'pos':'neg'}"><b>${sinal(r.lucro)}</b></td><td class="${r.lucroMes>=0?'pos':'neg'}"><b>${sinal(r.lucroMes)}</b></td><td>${pctFmt(r.margem)}</td><td><b>${r.precoRecomendado?fmt(r.precoRecomendado):'não fecha'}</b><br><small>${diferencaRecomendadoTexto(r.precoRecomendado,ticketAtual,r.precoIdealMeta)}</small></td><td><b>${r.precoIdealMeta?fmt(r.precoIdealMeta):'não fecha'}</b><br><small>${r.precoIdealMeta?diferencaPrecoTexto(r.precoIdealMeta,ticketAtual):'meta não fecha'}</small></td></tr>`;
 alvo.innerHTML=`<div class="aviso" style="margin:12px 0">${rec.texto}</div>
 <p class="mini">Base igual nos três: <b>600 pedidos/mês</b>, entrega escolhida acima — <b>${rotuloEntrega('if',$('planoIf').value)}</b> no iFood e <b>${rotuloEntrega('99',$('plano99').value)}</b> na 99Food${($('planoIf').value==='flex'||$('plano99').value==='flex')?' ('+num('flexLoja')+'% loja no Flex)':''} — e venda direta com motoboy próprio, mesmos 600 pedidos e mesmo rateio de fixos. Canal único de 300 pedidos aparece separado. Imposto e fixos são os de cada exemplo. <b>Preço recomendado</b> usa só custos e margem saudável padrão de <b>${margemRecomendadaTexto()}</b>, sem tua meta. <b>Preço ideal da meta</b> usa tua meta atual de <b>${metaLucroTexto()}</b> e muda junto quando tu edita os campos.</p>
 <div class="grid">${dados.map(d=>`<article class="card" style="grid-column:1/-1">
  <div class="marca">${d.nome.toUpperCase()} · EXEMPLO REAL</div><h3>${d.nome} — ticket ${fmt(d.a.ticket)}</h3>
  <p>Melhor canal: <b>${d.melhor.nome}</b>, <b class="${d.melhor.lucroMes>=0?'pos':'neg'}">${sinal(d.melhor.lucroMes)}/mês</b>. Imposto: <b>${fmt(d.impostoMes)}/mês</b> (${d.imposto.rotulo}, ${d.imposto.efetiva.toFixed(2).replace('.',',')}%). Custos fixos: <b>${fmt(d.fixos)}/mês</b> (${fmt(d.a.fixoPedido)}/pedido). Reserva advogado/processo: <b>${fmt(d.juridicoMes)}/mês</b> (${fmt(d.a.juridicoPedido)}/pedido). Custos escondidos: <b>${fmt(d.ocultosMes)}/mês</b> (${fmt(d.a.ocultosPedido)}/pedido). Provisão 13º/férias/encargos: <b>${fmt(d.folhaMes)}/mês</b> (${fmt(d.a.folhaPedido)}/pedido).</p>
  <div class="rolagem"><table><tr><th>Canal</th><th>Pedidos</th><th>Antes dos fixos, jurídico, escondidos e 13º/férias/pedido</th><th>Fixos rateados</th><th>⚖️ Advogado/processo</th><th>🕳️ Escondidos</th><th>🎄 13º/férias</th><th>Lucro/pedido</th><th>Lucro/mês</th><th>Margem</th><th>⭐ Preço recomendado</th><th>Preço ideal da meta</th></tr>
  ${canalLinha(d.a,d.a.ticket)}${canalLinha(d.b,d.a.ticket)}${canalLinha(d.direta,d.a.ticket)}${canalLinha(d.sozinha,d.a.ticket)}</table></div>
  ${pizzaCustosHTML(d.melhor,'tela')}
  <div class="resultado">
   <div class="linha">Transição plataformas → direta/off (${Math.round(d.transicao.pctDireta*100)}% direta)<b class="${d.transicao.lucro>=0?'pos':'neg'}">${sinal(d.transicao.lucro)}/pedido · ${sinal(d.transicao.lucroMes)}/mês</b></div>
   <div class="linha">Começar em casa — ponto médio<b>${fmt(d.comecar[0].totalMeio)} · faixa ${fmt(d.comecar[0].totalMin)} a ${fmt(d.comecar[0].totalMax)}</b></div>
   <div class="linha">Começar enxuto — ponto médio<b>${fmt(d.comecar[1].totalMeio)} · faixa ${fmt(d.comecar[1].totalMin)} a ${fmt(d.comecar[1].totalMax)}</b></div>
   <div class="linha">Comprar tudo novo — ponto médio<b>${fmt(d.comecar[2].totalMeio)} · faixa ${fmt(d.comecar[2].totalMin)} a ${fmt(d.comecar[2].totalMax)}</b></div>
   <div class="linha">Payback em casa pelo melhor canal<b>${d.comecar[0].paybackMelhorCanal?d.comecar[0].paybackMelhorCanal.toFixed(1).replace('.',',')+' meses':'não fecha nesta simulação'}</b></div>
  </div>
  <p class="mini">${d.ex.nota}</p>
 </article>`).join('')}</div>`;
 return dados;
}
function gerarRelatorio3Exemplos(){
 const dados=exemplosJuntosDados(), rec=recomendacaoExemplosJuntos(dados);
 const data=new Date().toLocaleString('pt-BR');
 const sinal=v=>(v<0?'− ':'')+fmt(Math.abs(v));
 const classe=v=>v>=0?'pos':'neg';
 const palavra=v=>v>=0?'LUCRO':'PREJUÍZO';
 const canalBox=(rotulo,r,destaque)=>`<div class="print-lucro-canal ${destaque?'melhor':''}">
   <span>${rotulo}${destaque?' ★ MELHOR':''}</span>
   <small>${palavra(r.lucro)} POR PEDIDO</small>
   <b class="${classe(r.lucro)}">${sinal(r.lucro)}</b>
   <strong class="${classe(r.lucroMes)}">${sinal(r.lucroMes)}/mês</strong>
   <em>Margem ${pctFmt(r.margem)} · antes dos fixos, jurídico, escondidos e 13º/férias do mês ${sinal(r.lucroAntesFixo)}/pedido</em>
   <em><b>⭐ Preço recomendado: ${r.precoRecomendado?fmt(r.precoRecomendado):'não fecha'}</b> · ${diferencaRecomendadoTexto(r.precoRecomendado,r.ticket,r.precoIdealMeta)}</em>
   <em><b>Preço ideal da meta: ${r.precoIdealMeta?fmt(r.precoIdealMeta):'não fecha'}</b>${r.precoIdealMeta?' · '+diferencaPrecoTexto(r.precoIdealMeta,r.ticket):''}</em>
  </div>`;
 $('relatorioImpressao').innerHTML=`<div class="print-doc print-3">
  <div class="print-top"><div><small>CUSTOS DO DELIVERY · IFOOD x 99FOOD x VENDA DIRETA</small><h1>Lucro dos 3 exemplos</h1></div><div class="data">Gerado em ${data}<br>Açaí · cachorro-quente · xis<br>600 pedidos/mês em cada canal</div></div>
  <div class="print-rec"><b>Resumo:</b> maior lucro mensal é <b>${rec.maiorLucro.nome}</b> no canal <b>${rec.maiorLucro.melhor.nome}</b>: <b>${sinal(rec.maiorLucro.melhor.lucro)}/pedido · ${sinal(rec.maiorLucro.melhor.lucroMes)}/mês</b>. Menor custo para começar em casa: <b>${rec.menorCasa.nome}</b> (${fmt(rec.menorCasa.comecar[0].totalMeio)}). Entrega escolhida: <b>${rotuloEntrega('if',$('planoIf').value)}</b> no iFood e <b>${rotuloEntrega('99',$('plano99').value)}</b> na 99Food${($('planoIf').value==='flex'||$('plano99').value==='flex')?' ('+num('flexLoja')+'% loja no Flex)':''}; venda direta com motoboy próprio. Transição para direta/off: <b>${Math.round(num('mixDireta'))}% dos pedidos</b>. Preço recomendado usa só custos e margem saudável padrão de <b>${margemRecomendadaTexto()}</b>, sem a meta editável. Meta de lucro usada no preço ideal: <b>${metaLucroTexto()}</b> (maior exigência).</div>
  ${dados.map(d=>`<section class="print-exemplo-lucro">
   <div class="print-exemplo-top"><h2>${d.nome}</h2><div>Ticket <b>${fmt(d.a.ticket)}</b> · Melhor: <b>${d.melhor.nome}</b> · <b class="${classe(d.melhor.lucroMes)}">${sinal(d.melhor.lucroMes)}/mês</b></div></div>
   <div class="print-lucros">
    ${canalBox(d.a.nome,d.a,d.melhor===d.a)}
    ${canalBox(d.b.nome,d.b,d.melhor===d.b)}
    ${canalBox('Venda direta · motoboy próprio',d.direta,d.melhor===d.direta)}
   </div>
   ${pizzaCustosHTML(d.melhor,'print')}
   <div class="print-exemplo-rodape">
    <span><b>Imposto:</b> ${fmt(d.impostoMes)}/mês (${d.imposto.rotulo})</span>
    <span><b>Fixos:</b> ${fmt(d.fixos)}/mês</span><span><b>⚖️ Advogado/processo:</b> ${fmt(d.juridicoMes)}/mês · ${fmt(d.a.juridicoPedido)}/pedido</span><span><b>🕳️ Escondidos:</b> ${fmt(d.ocultosMes)}/mês · ${fmt(d.a.ocultosPedido)}/pedido</span><span><b>🎄 13º/férias:</b> ${fmt(d.folhaMes)}/mês · ${fmt(d.a.folhaPedido)}/pedido</span>
    <span><b>Começar:</b> casa ${fmt(d.comecar[0].totalMeio)} · enxuto ${fmt(d.comecar[1].totalMeio)} · tudo novo ${fmt(d.comecar[2].totalMeio)}</span>
    <span><b>Payback em casa:</b> ${d.comecar[0].paybackMelhorCanal?d.comecar[0].paybackMelhorCanal.toFixed(1).replace('.',',')+' meses':'não fecha'}</span>
    <span><b>Transição ${Math.round(d.transicao.pctDireta*100)}% direta:</b> ${sinal(d.transicao.lucro)}/pedido · ${sinal(d.transicao.lucroMes)}/mês</span>
    <span><b>Direta sozinha, 300 pedidos:</b> ${sinal(d.sozinha.lucro)}/pedido</span>
   </div>
  </section>`).join('')}
  <p class="print-fontes"><b>Como ler:</b> lucro já desconta produto, embalagem, comissão, pagamento, entrega/logística, imposto, mensalidade, custos fixos, reserva de advogado/processo e os 5 custos escondidos rateados em 600 pedidos. “Antes dos fixos e jurídico” é a contribuição do pedido. <b>Fontes/limites:</b> tickets e faixas dos exemplos reais estão na página; pedidos/mês, logística da 99, parte dos fixos e investimento são simulação/faixa editável. Confirmar contrato/app, contador e licença sanitária/alvará em São Leopoldo.</p>
 </div>`;
 return dados;
}

function renderRelatorio(a,b,direta,abertura,motoboy,promocoes,comecarZero,metaPedidos){
 const melhorApp=a.lucro>=b.lucro?a:b;
 const piorApp=melhorApp===a?b:a;
 const data=new Date().toLocaleString('pt-BR');
 const classe=v=>v>=0?'pos':'neg';
 const sinal=v=>(v<0?'− ':'')+fmt(Math.abs(v));
 const itens=cardapio.slice(0,8);
 const linhasMenu=itens.map(item=>{
  const x=contaCanal('if',item.app,item.custo,item.embalagem,undefined,{cardapio:true});
  const y=contaCanal('99',item.app,item.custo,item.embalagem,undefined,{cardapio:true});
  return{item,x,y,idealIf:precoIdealCanal('if',item),ideal99:precoIdealCanal('99',item)};
 });
 const restoMenu=cardapio.length>itens.length?`<p class="mini">+ ${cardapio.length-itens.length} item(ns) fora desta folha para manter o relatório em 1 página; todos estão na tela e no CSV.</p>`:'';
 const sozinha=direta.sozinha||direta; const recomendacao=`<b>Recomendação da simulação:</b> entre os apps, <b>${melhorApp.nome}</b> deixa ${fmt(Math.abs(a.lucro-b.lucro))} a mais por pedido que ${piorApp.nome} neste cenário. Na comparação justa, com os mesmos ${direta.pedidos} pedidos e o mesmo rateio de fixos, a venda direta contribui <b>${sinal(direta.lucroAntesFixo)}/pedido antes dos fixos, jurídico, escondidos e 13º/férias do mês</b> e fica em <b>${sinal(direta.lucro)}/pedido</b>. No cenário separado de canal único, com ${sozinha.pedidos} pedidos carregando todos os fixos, a reserva jurídica, os custos escondidos e a provisão 13º/férias, fica em <b>${sinal(sozinha.lucro)}/pedido</b>.`;
 $('relatorioAtual').innerHTML=`<h3>Relatório da simulação atual</h3><p class="mini">Gerado em ${data} · estimativa editável. O PDF usa uma folha própria, sem a página em branco: título, recomendação, canais, impostos, fixos, abertura, cardápio e fontes.</p>
 <div class="aviso" style="margin:12px 0">${recomendacao}</div>
 <div class="resultado">
 <div class="linha">Ticket e volume da comparação<b>${fmt(a.ticket)} · ${a.pedidos} pedidos/mês em todos os canais</b></div>
 <div class="linha">${a.nome} — antes dos fixos, jurídico, escondidos e 13º/férias do mês / depois<b>${sinal(a.lucroAntesFixo)} → ${sinal(a.lucro)}/pedido · ${sinal(a.lucroMes)}/mês</b></div>
 <div class="linha">${b.nome} — antes dos fixos, jurídico, escondidos e 13º/férias do mês / depois<b>${sinal(b.lucroAntesFixo)} → ${sinal(b.lucro)}/pedido · ${sinal(b.lucroMes)}/mês</b></div>
 <div class="linha">Venda direta — mesmo volume, antes → depois dos fixos, jurídico, escondidos e 13º/férias<b>${sinal(direta.lucroAntesFixo)} → ${sinal(direta.lucro)}/pedido · ${sinal(direta.lucroMes)}/mês</b></div>
 <div class="linha">Venda direta — canal único separado<b>${sozinha.pedidos} pedidos · fixos ${fmt(sozinha.fixoPedido)}/pedido · ${sinal(sozinha.lucro)}/pedido · ${sinal(sozinha.lucroMes)}/mês</b></div>
 <div class="linha">⭐ Preço recomendado — sem tua meta<b>iFood ${a.precoRecomendado?fmt(a.precoRecomendado):'não fecha'} · 99Food ${b.precoRecomendado?fmt(b.precoRecomendado):'não fecha'} · direta ${direta.precoRecomendado?fmt(direta.precoRecomendado/Math.max(.1,num('itens'))):'não fecha'} por item · margem saudável padrão de ${margemRecomendadaTexto()} após todos os custos</b></div>
 <div class="linha">Meta de lucro e preço ideal<b>${metaLucroTexto()} · iFood ${a.precoNecessario?fmt(a.precoNecessario):'não fecha'} · 99Food ${b.precoNecessario?fmt(b.precoNecessario):'não fecha'} · direta ${direta.precoIdealMeta?fmt(direta.precoIdealMeta/Math.max(.1,num('itens'))):'não fecha'} por item (hoje ${fmt(num('preco'))})</b></div>
 <div class="linha">Imposto — ${a.impostoInfo.rotulo}<b>${fmt(a.impostoMes)}/mês · ${a.impostoInfo.efetiva.toFixed(2).replace('.',',')}%</b></div>
 <div class="linha">Custos fixos<b>${fmt(somaFixos())}/mês · ${fmt(a.fixoPedido)}/pedido na comparação</b></div>
 <div class="linha">⚖️ Reserva advogado/processo<b>${fmt(a.juridicoMes)}/mês · ${fmt(a.juridicoPedido)}/pedido · cenário ${a.juridico.cenarioNome}</b></div>
 <div class="linha">🕳️ Custos escondidos (dono, perdas, equipamento, alvará, uniforme)<b>${fmt(a.ocultosMes)}/mês · ${fmt(a.ocultosPedido)}/pedido</b></div>
 <div class="linha">🎄 Provisão 13º + férias/1/3 + encargos<b>${fmt(a.folhaMes)}/mês · ${fmt(a.folhaPedido)}/pedido · ${a.folha.funcionarios} funcionário(s)</b></div>
 <div class="linha">Abertura e payback<b>${fmt(abertura.total)} · ${abertura.meses?abertura.meses.toFixed(1).replace('.',',')+' meses':'não fecha'}</b></div></div>
 <div class="resultado">
 <div class="linha">Motoboy próprio normal / chuva+pico<b>${fmt(motoboy.cenarios[0].liquido)} → ${fmt(motoboy.cenarios[3].liquido)} líquido/entrega</b></div>
 <div class="linha">Promoção testada<b>${promocoes[0].promo.nome} · ${promocoes[0].selo} no iFood / ${promocoes[1].selo} na 99 · precisa +${promocoes[0].extras} pedidos iFood / +${promocoes[1].extras} na 99</b></div>
 <div class="linha">Meta de pedidos<b>${metaPedidos&&metaPedidos.melhor?metaPedidos.melhor.meta+' pedidos/mês em '+metaPedidos.melhor.nome+' para sobrar '+fmt(metaPedidos.sobraAlvo):'não fecha com preço/custos atuais'}</b></div>
 <div class="linha">Começar do zero — ${comecarZero.nome} · ${comecarZero.cenarioNome}<b>${fmt(comecarZero.totalMeio)} · faixa ${fmt(comecarZero.totalMin)} a ${fmt(comecarZero.totalMax)}</b></div>
 </div>
 <h4>Cardápio — lucro por unidade após rateio proporcional</h4>
 <div class="rolagem"><table><tr><th>Item</th><th>Preço app</th><th>iFood antes → depois dos fixos, jurídico, escondidos e 13º/férias</th><th>99Food antes → depois dos fixos, jurídico, escondidos e 13º/férias</th><th>Ideal iFood / 99</th></tr>
 ${linhasMenu.map(({item,x,y,idealIf,ideal99})=>`<tr><td><b>${escapar(item.nome)}</b></td><td>${fmt(item.app)}</td><td class="${classe(x.lucro)}">${sinal(x.lucroAntesFixo)} → <b>${sinal(x.lucro)}</b></td><td class="${classe(y.lucro)}">${sinal(y.lucroAntesFixo)} → <b>${sinal(y.lucro)}</b></td><td>${idealIf?fmt(idealIf):'—'} / ${ideal99?fmt(ideal99):'—'}</td></tr>`).join('')}
 </table></div>${restoMenu}
 <p class="mini">Rateio do cardápio pela participação na receita simulada: entrega, mensalidade, promoção, marketing e fixos não são cobrados inteiros em cada unidade.</p>`;
 const linhaCanal=r=>`<tr><td><b>${r.nome}</b></td><td>${r.pedidos}</td><td class="${classe(r.lucroAntesFixo)}">${sinal(r.lucroAntesFixo)}</td><td>− ${fmt(r.fixoPedido)}</td><td>− ${fmt(r.juridicoPedido||0)}</td><td>− ${fmt(r.ocultosPedido||0)}</td><td>− ${fmt(r.folhaPedido||0)}</td><td class="${classe(r.lucro)}"><b>${sinal(r.lucro)}</b></td><td class="${classe(r.lucroMes)}"><b>${sinal(r.lucroMes)}</b></td><td>${pctFmt(r.margem)}</td></tr>`;
 $('relatorioImpressao').innerHTML=`<div class="print-doc">
  <div class="print-top"><div><small>CUSTOS DO DELIVERY · IFOOD x 99FOOD</small><h1>Relatório da simulação</h1></div><div class="data">Gerado em ${data}<br>Estimativa editável<br>Confirmar contrato/app e contador</div></div>
  <div class="print-rec">${recomendacao}</div>
  <div class="print-kpis">
   <div class="print-kpi"><span>Ticket da comparação</span><b>${fmt(a.ticket)}</b>${a.pedidos} pedidos/mês em todos</div>
   <div class="print-kpi"><span>Melhor app</span><b>${melhorApp.nome}</b>${sinal(melhorApp.lucro)}/pedido</div>
   <div class="print-kpi"><span>Imposto no mês</span><b>${fmt(a.impostoMes)}</b>${a.impostoInfo.rotulo} · ${a.impostoInfo.efetiva.toFixed(2).replace('.',',')}%</div>
   <div class="print-kpi"><span>Custos fixos</span><b>${fmt(somaFixos())}/mês</b>${fmt(a.fixoPedido)}/pedido na comparação</div>
  </div>
  <h2>Canais no mesmo volume: contribuição antes e depois dos custos fixos</h2>
  <table><tr><th>Canal</th><th>Pedidos</th><th>Antes dos fixos, jurídico, escondidos e 13º/férias/pedido</th><th>Fixos rateados</th><th>⚖️ Advogado/processo</th><th>🕳️ Escondidos</th><th>🎄 13º/férias</th><th>Lucro/pedido</th><th>Lucro/mês</th><th>Margem</th></tr>
  ${linhaCanal(a)}${linhaCanal(b)}${linhaCanal(direta)}${linhaCanal(sozinha)}</table><p class="mini">A última linha é o cenário separado de canal único: volume direto informado carregando todos os fixos. As três primeiras usam o mesmo volume e o mesmo rateio.</p>
  <div class="print-grid">
   <div class="print-box"><b class="titulo">Impostos, fixos e equilíbrio</b>
   Regime: <b>${a.impostoInfo.rotulo}</b> · imposto ${fmt(a.imposto)}/pedido e ${fmt(a.impostoMes)}/mês.<br>
   Fixos: ${fmt(somaFixos())}/mês. Reserva advogado/processo: ${fmt(a.juridicoMes)}/mês (${fmt(a.juridicoPedido)}/pedido, cenário ${a.juridico.cenarioNome}; simulação, sem promessa jurídica). Custos escondidos: ${fmt(a.ocultosMes)}/mês (${fmt(a.ocultosPedido)}/pedido: pró-labore ${fmt(a.ocultos.prolaboreMes)}, 13º do dono ${fmt(a.ocultos.decimoDonoMes)}, perdas ${fmt(a.ocultos.perdasMes)}, equipamento ${fmt(a.ocultos.equipamentoMes)}, alvará ${fmt(a.ocultos.alvaraMes)}, uniforme/exame/treinamento ${fmt(a.ocultos.uniformeMes)}). Provisão 13º/férias/encargos: ${fmt(a.folhaMes)}/mês (${fmt(a.folhaPedido)}/pedido: 13º ${fmt(a.folha.decimoMes)}, férias+1/3 ${fmt(a.folha.feriasMes)}, encargos ${fmt(a.folha.encargosMes)}). Equilíbrio: ${a.nome} ${a.equilibrio?a.equilibrio+' pedidos':'não fecha'} · ${b.nome} ${b.equilibrio?b.equilibrio+' pedidos':'não fecha'} · direta sozinha ${sozinha.equilibrio?sozinha.equilibrio+' pedidos':'não fecha'}.<br>
   Preço recomendado por item, só por custos e margem saudável padrão de ${margemRecomendadaTexto()}: iFood ${a.precoRecomendado?fmt(a.precoRecomendado):'não fecha'} · 99Food ${b.precoRecomendado?fmt(b.precoRecomendado):'não fecha'} · venda direta ${direta.precoRecomendado?fmt(direta.precoRecomendado/Math.max(.1,num('itens'))):'não fecha'}. Meta de lucro: ${metaLucroTexto()} (maior exigência). Preço ideal por item: iFood ${a.precoNecessario?fmt(a.precoNecessario):'não fecha'} (${a.precoNecessario?diferencaPrecoTexto(a.precoNecessario,num('preco')):'meta não fecha'}) · 99Food ${b.precoNecessario?fmt(b.precoNecessario):'não fecha'} (${b.precoNecessario?diferencaPrecoTexto(b.precoNecessario,num('preco')):'meta não fecha'}) · venda direta ${direta.precoIdealMeta?fmt(direta.precoIdealMeta/Math.max(.1,num('itens'))):'não fecha'}. Preço atual: ${fmt(num('preco'))} por item.</div>
   <div class="print-box"><b class="titulo">Abertura e payback</b>
   Investimento: <b>${fmt(abertura.total)}</b> (${fmt(abertura.semGiro)} sem capital de giro).<br>
   Canal do payback: ${abertura.canal.nome}, lucro mensal usado ${sinal(abertura.canal.lucroMes)}.<br>
   Payback: <b>${abertura.meses?abertura.meses.toFixed(1).replace('.',',')+' meses':'não fecha neste cenário'}</b>${abertura.pedidos12?' · '+abertura.pedidos12+' pedidos/mês para recuperar em 12 meses':''}. Não inclui juros nem sazonalidade; retirada do dono já entra como pró-labore nos custos escondidos.</div>
  </div>
  <div class="print-grid">
   <div class="print-box"><b class="titulo">Motoboy e promoção</b>
   Entrega própria líquida: normal ${fmt(motoboy.cenarios[0].liquido)} · chuva ${fmt(motoboy.cenarios[1].liquido)} · pico ${fmt(motoboy.cenarios[2].liquido)} · chuva+pico ${fmt(motoboy.cenarios[3].liquido)} por entrega. Plataforma incremental: iFood ${fmt(motoboy.ifoodPlataforma)} · 99 ${fmt(motoboy.food99Plataforma)}.<br>
   Promoção ${promocoes[0].promo.nome}: selo ${promocoes[0].selo} no iFood e ${promocoes[1].selo} na 99; precisa +${promocoes[0].extras} pedidos/mês no iFood e +${promocoes[1].extras} na 99 para empatar a contribuição. Maior promoção sem cair abaixo da sobra mínima: iFood ${promocoes[0].maxBrutoSeguro>0?fmt(promocoes[0].maxBrutoSeguro):'nenhuma'} · 99 ${promocoes[1].maxBrutoSeguro>0?fmt(promocoes[1].maxBrutoSeguro):'nenhuma'}.<br>
   Meta de pedidos: ${metaPedidos&&metaPedidos.melhor?metaPedidos.melhor.meta+' pedidos/mês em '+metaPedidos.melhor.nome+' ('+metaPedidos.melhor.porDia.toFixed(1).replace('.',',')+'/dia) para pagar contas e sobrar '+fmt(metaPedidos.sobraAlvo):'não fecha com preço/custos atuais'}.</div>
   <div class="print-box"><b class="titulo">Começar do zero — ${comecarZero.nome}</b>
   ${comecarZero.cenarioNome}: <b>${fmt(comecarZero.totalMeio)}</b> (faixa ${fmt(comecarZero.totalMin)} a ${fmt(comecarZero.totalMax)}, com reserva). Equipamento: ${comecarZero.cenario==='sem'?fmt(0)+' de compra':fmt(comecarZero.itens.find(x=>x.chave==='equipamentos').min)+' a '+fmt(comecarZero.itens.find(x=>x.chave==='equipamentos').max)}.${comecarZero.mensalExtra?(comecarZero.cenario==='casa'?' Custo extra da casa: ':' Cozinha compartilhada/terceirização: ')+fmt(comecarZero.mensalExtra)+'/mês.':''}<br>
   Payback: ${comecarZero.payback?comecarZero.payback.toFixed(1).replace('.',',')+' meses':'não fecha'} · ${comecarZero.pedidos12?comecarZero.pedidos12+' pedidos/mês para recuperar em 12 meses':'sem pedidos suficientes na simulação'}.</div>
  </div>
  <h2>Cardápio — antes → depois dos fixos, jurídico, escondidos e 13º/férias, com rateio proporcional</h2>
  <table><tr><th>Item</th><th>Qtd/mês</th><th>Preço app</th><th>iFood/pedido</th><th>99Food/pedido</th><th>Preço ideal iFood</th><th>Preço ideal 99</th></tr>
  ${linhasMenu.map(({item,x,y,idealIf,ideal99})=>`<tr><td><b>${escapar(item.nome)}</b></td><td>${item.qtd}</td><td>${fmt(item.app)}</td><td class="${classe(x.lucro)}">${sinal(x.lucroAntesFixo)} → <b>${sinal(x.lucro)}</b></td><td class="${classe(y.lucro)}">${sinal(y.lucroAntesFixo)} → <b>${sinal(y.lucro)}</b></td><td>${idealIf?fmt(idealIf):'—'}</td><td>${ideal99?fmt(ideal99):'—'}</td></tr>`).join('')}
  </table>${restoMenu}
  <p class="print-fontes"><b>Como ler:</b> “antes dos fixos, jurídico, escondidos e 13º/férias do mês” é a contribuição do pedido/item. No cardápio, fixos, reserva jurídica, custos escondidos do mês, entrega, mensalidade, promoção e marketing são rateados pela participação de cada item na receita simulada, para item barato não carregar um pedido inteiro. <b>Fontes/limites:</b> iFood pelos planos/taxas oficiais conferidos em 20/12/2026; 99Food pelo guia oficial de cobranças e percentuais de cadastro/guias de mercado, a confirmar no contrato/app; custo logístico da 99, pedidos/mês e parte dos fixos/abertura são simulação editável. Imposto é estimativa por regime/CNAE e precisa de contador. Exemplos reais e fontes completas estão na página do site.</p>
 </div>`;
}
function baixarCsv(){
 const linhas=[['secao','nome','ticket','pedidos_mes','lucro_pedido','lucro_mes','observacao']];
 if(ultimoResumo){const r=ultimoResumo;linhas.push(['atual','iFood',r.ticket,r.pedidos,'',r.lucroIf,r.melhor],['atual','99Food',r.ticket,r.pedidos,'',r.lucro99,''],['atual','Venda direta — mesmo volume',r.ticket,r.pedidos,'',r.lucroDireta,'mesmo volume e rateio dos apps'],['atual','Venda direta — canal único',r.ticket,r.pedidosDiretaSozinha,'',r.lucroDiretaSozinha,'carrega todos os fixos sozinha'])}
 cardapio.forEach(item=>{const x=contaCanal('if',item.app,item.custo,item.embalagem,undefined,{cardapio:true}),y=contaCanal('99',item.app,item.custo,item.embalagem,undefined,{cardapio:true});linhas.push(['cardapio_ifood',item.nome,item.app,item.qtd,x.lucro,x.lucro*item.qtd,'antes_dos_fixos_e_juridico='+x.lucroAntesFixo.toFixed(2)+';fixo_rateado='+x.fixoPedido.toFixed(2)+';juridico_rateado='+(x.juridicoPedido||0).toFixed(2)+';ocultos_rateado='+(x.ocultosPedido||0).toFixed(2)+';folha_13_ferias_rateado='+(x.folhaPedido||0).toFixed(2)+';preco_ideal='+precoIdealCanal('if',item).toFixed(2)],['cardapio_99food',item.nome,item.app,item.qtd,y.lucro,y.lucro*item.qtd,'antes_dos_fixos_e_juridico='+y.lucroAntesFixo.toFixed(2)+';fixo_rateado='+y.fixoPedido.toFixed(2)+';juridico_rateado='+(y.juridicoPedido||0).toFixed(2)+';ocultos_rateado='+(y.ocultosPedido||0).toFixed(2)+';folha_13_ferias_rateado='+(y.folhaPedido||0).toFixed(2)+';preco_ideal='+precoIdealCanal('99',item).toFixed(2)])});
 try{const jurCsv=provisaoJuridicaCustos();const foCsv=provisaoFolhaCustos();linhas.push(['folha_13_ferias','Provisao 13o + ferias/1-3 + encargos',foCsv.totalMes,num('pedidos'),foCsv.porPedido,foCsv.totalMes,'funcionarios='+foCsv.funcionarios+';salario='+foCsv.salario.toFixed(2)+';meses='+foCsv.meses+';decimo_mes='+foCsv.decimoMes.toFixed(2)+';ferias_terco_mes='+foCsv.feriasMes.toFixed(2)+';encargos_pct='+foCsv.encargosPct+';encargos_mes='+foCsv.encargosMes.toFixed(2)]);const ocCsv=custosEscondidosCustos(num('preco')*num('itens')*num('custoProduto')/100,num('pedidos'));linhas.push(['ocultos','Custos escondidos — dono/perdas/equipamento/alvara/uniforme',ocCsv.totalMes,num('pedidos'),ocCsv.porPedido,ocCsv.totalMes,'prolabore_mes='+ocCsv.prolaboreMes.toFixed(2)+';decimo_dono_mes='+ocCsv.decimoDonoMes.toFixed(2)+';perdas_mes='+ocCsv.perdasMes.toFixed(2)+';equipamento_mes='+ocCsv.equipamentoMes.toFixed(2)+';alvara_mes='+ocCsv.alvaraMes.toFixed(2)+';uniforme_exame_treinamento_mes='+ocCsv.uniformeMes.toFixed(2)]);linhas.push(['juridico','Reserva advogado/processo — '+jurCsv.cenarioNome,jurCsv.totalMes,num('pedidos'),jurCsv.porPedido,jurCsv.totalMes,'advogado_e_consultas_mes='+(jurCsv.advogadoMes+jurCsv.consultaMes).toFixed(2)+';processo_diluido_mes='+jurCsv.processoMes.toFixed(2)+';exposto_se_der_processo='+jurCsv.processoExposto.toFixed(2)+';simulacao_sem_promessa_juridica']);
 const comp=comparativoMotoboy(conta('if'));comp.cenarios.forEach(r=>linhas.push(['motoboy',r.cenario,r.distancia,'',r.liquido,'','bruto='+r.bruto.toFixed(2)+';tempo_min='+r.tempoMin.toFixed(0)]));
 const pa=testePromocao(conta('if'),conta('if')),pb=testePromocao(conta('99'),conta('if'));
 linhas.push(['promocao_ifood',pa.promo.nome,pa.base,pa.pedidosNecessarios,pa.contribuicaoPromo,pa.lucroMesPromo,'selo='+pa.selo+';pedidos_extras='+pa.extras+';maior_promocao_segura='+pa.maxBrutoSeguro.toFixed(2)+';juridico_mes='+(pa.juridicoMes||0).toFixed(2)+';ocultos_mes='+(pa.ocultosMes||0).toFixed(2)+';folha_13_ferias_mes='+(pa.folhaMes||0).toFixed(2)],['promocao_99food',pb.promo.nome,pb.base,pb.pedidosNecessarios,pb.contribuicaoPromo,pb.lucroMesPromo,'selo='+pb.selo+';pedidos_extras='+pb.extras+';maior_promocao_segura='+pb.maxBrutoSeguro.toFixed(2)+';juridico_mes='+(pb.juridicoMes||0).toFixed(2)+';ocultos_mes='+(pb.ocultosMes||0).toFixed(2)+';folha_13_ferias_mes='+(pb.folhaMes||0).toFixed(2)]);
 const metaCsv=contaMetaPedidos(conta('if'),conta('99'),contaDireta(num('pedidos')));metaCsv.canais.forEach(c=>linhas.push(['meta_pedidos',c.nome,c.pedidosHoje,c.meta,'',metaCsv.sobraAlvo,'empatar='+(c.equilibrio||'nao_fecha')+';faltam='+c.faltam+';por_dia='+c.porDia.toFixed(1)+';juridico_mes='+(metaCsv.juridicoMes||0).toFixed(2)+';ocultos_mes='+(metaCsv.ocultosMes||0).toFixed(2)+';folha_13_ferias_mes='+(metaCsv.folhaMes||0).toFixed(2)]));
 ['casa','sem','enxuto','padrao'].forEach(c=>{const z=contaComecarZero(null,c,conta('if'),conta('99'));linhas.push(['comecar_do_zero',z.nome+' - '+z.cenarioNome,z.totalMin,z.pedidos12,'',z.totalMeio,'faixa='+z.totalMin.toFixed(2)+' a '+z.totalMax.toFixed(2)+';payback_meses='+(z.payback?z.payback.toFixed(1):'nao_fecha')+';juridico_mes='+(z.juridicoMes||0).toFixed(2)+';ocultos_mes='+(z.ocultosMes||0).toFixed(2)+';folha_13_ferias_mes='+(z.folhaMes||0).toFixed(2)])});
 }catch(e){}
 lerCenarios().forEach(c=>linhas.push(['cenario',c.nome,c.resumo.ticket,c.resumo.pedidos,'',Math.max(c.resumo.lucroIf,c.resumo.lucro99,c.resumo.lucroDireta),'melhor='+c.resumo.melhor]));
 const csv='\ufeff'+linhas.map(l=>l.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(';')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.download='custos-ifood-99food.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function seloItem(r){
 const faixa=Math.max(.5,(r.preco||r.ticket||0)*.02);
 return r.lucro>faixa?'lucro':(r.lucro<-faixa?'prejuizo':'empata');
}
function contaMotoboy(cenario){
 cenario=cenario||'normal';
 const distancia=Math.max(0,num('motoDistancia')), idaVolta=distancia*2;
 const velocidade=Math.max(1,num('motoVelocidade'));
 let tempoMin=idaVolta/velocidade*60+Math.max(0,num('motoEspera'));
 let adicional=0;
 if(cenario==='chuva'||cenario==='chuvaPico'){tempoMin*=1+num('motoChuvaTempo')/100;adicional+=num('motoChuvaAdicional')/100}
 if(cenario==='pico'||cenario==='chuvaPico'){tempoMin*=1+num('motoPicoTempo')/100;adicional+=num('motoPicoAdicional')/100}
 const pedidosSaida=Math.max(.5,num('motoPedidosSaida')); tempoMin=tempoMin/pedidosSaida;
 const custoTempo=num('motoHora')*(1+adicional)*tempoMin/60;
 const custoKm=idaVolta/pedidosSaida*((num('motoConsumo')?num('motoCombustivel')/num('motoConsumo'):0)+num('motoManutencaoKm'));
 const custoFixo=num('motoFixoMes')/Math.max(1,num('motoEntregasMes'));
 const bruto=custoTempo+custoKm+custoFixo;
 const taxaCliente=num('motoTaxaCliente');
 return{cenario,distancia,idaVolta,pedidosSaida,tempoMin,entregasHora:tempoMin?60/tempoMin:0,custoTempo,custoKm,custoFixo,bruto,taxaCliente,liquido:bruto-taxaCliente};
}
function comparativoMotoboy(a){
 const ticket=a?a.ticket:num('preco')*num('itens'), pedidos=Math.max(1,num('pedidos'));
 const ifoodPlataforma=ticket*(.23-.12)+Math.max(0,num('mensalIf')-110)/pedidos;
 const food99Plataforma=num('logistico99');
 return{ticket,pedidos,ifoodPlataforma,food99Plataforma,
  cenarios:['normal','chuva','pico','chuvaPico'].map(contaMotoboy)};
}
function renderMotoboy(a,b){
 const comp=comparativoMotoboy(a), nomes={normal:'Normal',chuva:'Chuva',pico:'Pico',chuvaPico:'Chuva + pico'};
 const normal=comp.cenarios[0];
 $('resumoMotoboy').innerHTML=`<div class="kpi"><span>Entrega própria normal</span><b>${fmt(normal.bruto)}</b><small>líquido ${fmt(normal.liquido)} após taxa do cliente</small></div>
 <div class="kpi"><span>Tempo por entrega</span><b>${normal.tempoMin.toFixed(0)} min</b><small>${normal.entregasHora.toFixed(1).replace('.',',')} entregas/hora</small></div>
 <div class="kpi"><span>iFood plataforma (incremental)</span><b>${fmt(comp.ifoodPlataforma)}</b><small>diferença Entrega x Básico no ticket</small></div>
 <div class="kpi"><span>99Food plataforma</span><b>${fmt(comp.food99Plataforma)}</b><small>custo logístico informado</small></div>`;
 $('tabelaMotoboy').innerHTML='<tr><th>Cenário</th><th>Tempo</th><th>Tempo/motoboy</th><th>Combustível + manutenção</th><th>Fixo rateado</th><th>Custo bruto</th><th>Taxa do cliente</th><th>Custo líquido da loja</th><th>Leitura</th></tr>'+
 comp.cenarios.map(r=>{
  const melhorPlataforma=Math.min(comp.ifoodPlataforma,comp.food99Plataforma);
  const leitura=r.liquido<=melhorPlataforma?'Própria vence a plataforma mais barata':'Plataforma vence neste cenário';
  return `<tr><td><b>${nomes[r.cenario]}</b><br><small>${r.distancia.toLocaleString('pt-BR')} km ida · ${r.idaVolta.toLocaleString('pt-BR')} km ida/volta</small></td><td>${r.tempoMin.toFixed(0)} min<br><small>${r.entregasHora.toFixed(1).replace('.',',')}/hora</small></td><td>${fmt(r.custoTempo)}</td><td>${fmt(r.custoKm)}</td><td>${fmt(r.custoFixo)}</td><td><b>${fmt(r.bruto)}</b></td><td>− ${fmt(r.taxaCliente)}</td><td class="${r.liquido<=melhorPlataforma?'pos':'neg'}"><b>${fmt(r.liquido)}</b></td><td>${leitura}</td></tr>`;
 }).join('');
 const chuvaPico=comp.cenarios[3];
 $('vereditoMotoboy').innerHTML=`<b>Leitura:</b> no normal, entrega própria custa <b>${fmt(normal.bruto)}</b> e fica <b>${fmt(normal.liquido)}</b> para a loja depois da taxa do cliente. Em chuva + pico sobe para <b>${fmt(chuvaPico.bruto)}</b> (${fmt(chuvaPico.liquido)} líquido). Para empatar com a plataforma mais barata neste ticket, a taxa do cliente no normal precisaria ser cerca de <b>${fmt(Math.max(0,normal.bruto-Math.min(comp.ifoodPlataforma,comp.food99Plataforma)))}</b>. Distância longa, espera e chuva punem entrega própria; ticket alto pune comissão percentual da plataforma.`;
 return comp;
}
function custoPromocaoPedido(a){
 const tipo=$('promoTipo').value, valor=num('promoValor'), parte=Math.min(100,Math.max(0,num('promoParteLoja')))/100;
 let bruto=0,nome='';
 if(tipo==='cupom5'){bruto=5;nome='Cupom de R$ 5'}
 else if(tipo==='cupom10'){bruto=10;nome='Cupom de R$ 10'}
 else if(tipo==='entrega'){bruto=num('promoEntregaValor');nome='Entrega grátis'}
 else{bruto=(a?a.ticket:num('preco')*num('itens'))*valor/100;nome='Desconto de '+valor.toLocaleString('pt-BR')+'%'}
 return{tipo,nome,bruto,parte,custoLoja:bruto*parte};
}
function testePromocao(r,a){
 const promo=custoPromocaoPedido(a);
 const base=Math.max(1,num('promoPedidosBase'));
 const cobertura=Math.min(100,Math.max(0,num('promoCobertura')))/100;
 const aumento=num('promoAumento')/100;
 const contribuicaoBase=r.contribuicaoPedido!==undefined?r.contribuicaoPedido:r.lucroAntesFixo+(r.mensalidadePedido||0);
 const fixosMes=somaFixos()+(r.juridicoMes||0)+(r.ocultosMensalMes||0)+(r.folhaMes||0)+(r.mensalidade||0);
 const custoMedio=promo.custoLoja*cobertura;
 const contribuicaoPromo=contribuicaoBase-custoMedio;
 const totalBase=contribuicaoBase*base;
 const pedidosNecessarios=contribuicaoPromo>0?Math.ceil(totalBase/contribuicaoPromo):0;
 const extras=pedidosNecessarios?Math.max(0,pedidosNecessarios-base):0;
 const upliftNecessario=pedidosNecessarios?extras/base*100:Infinity;
 const pedidosComAumento=Math.round(base*(1+aumento));
 const totalComAumento=contribuicaoPromo*pedidosComAumento;
 const lucroMesBase=totalBase-fixosMes;
 const lucroMesPromo=totalComAumento-fixosMes;
 const sobraMinima=Math.max(0,num('promoSobraMinima'));
 const diferencaMes=lucroMesPromo-lucroMesBase;
 const maxCustoMedioSeguro=pedidosComAumento?contribuicaoBase-(fixosMes+sobraMinima)/pedidosComAumento:0;
 const maxCustoLojaSeguro=cobertura?maxCustoMedioSeguro/cobertura:0;
 const maxBrutoSeguro=promo.parte?maxCustoLojaSeguro/promo.parte:0;
 const maxCustoMedioSemPiorar=pedidosComAumento?contribuicaoBase-totalBase/pedidosComAumento:0;
 const maxBrutoSemPiorar=(cobertura&&promo.parte)?maxCustoMedioSemPiorar/cobertura/promo.parte:0;
 const selo=lucroMesPromo<sobraMinima?'Prejuízo':(diferencaMes>=0?'Seguro':'Apertado');
 return{promo,base,cobertura,aumento,contribuicaoBase,fixosMes,juridicoMes:r.juridicoMes||0,ocultosMes:r.ocultosMes||0,ocultosMensalMes:r.ocultosMensalMes||0,folhaMes:r.folhaMes||0,custoMedio,contribuicaoPromo,totalBase,pedidosNecessarios,extras,upliftNecessario,pedidosComAumento,totalComAumento,lucroMesBase,lucroMesPromo,sobraMinima,diferencaMes,maxCustoMedioSeguro,maxCustoLojaSeguro,maxBrutoSeguro,maxBrutoSemPiorar,selo,compensa:contribuicaoPromo>0&&totalComAumento>=totalBase};
}
function renderPromocao(a,b){
 const testes=[testePromocao(a,a),testePromocao(b,a)];
 const nomes=[a.nome,b.nome];
 $('resultadoPromocao').innerHTML=testes.map((t,i)=>`<article class="card"><span class="tag">${t.selo==='Seguro'?'🟢':t.selo==='Apertado'?'🟡':'🔴'} ${t.selo}</span><h3>${nomes[i]}</h3>
 <div class="lucro ${t.selo==='Prejuízo'?'neg':'pos'}">${t.pedidosNecessarios?t.extras+' pedidos a mais':'Não compensa'}</div>
 <p>${t.promo.nome}: custo para a loja de <b>${fmt(t.promo.custoLoja)}</b> por pedido promocional; média de <b>${fmt(t.custoMedio)}</b> por pedido com cobertura de ${(t.cobertura*100).toFixed(0)}%.</p>
 <div class="resultado">
 <div class="linha">Contribuição antes dos fixos, jurídico, escondidos do mês e mensalidade, sem promoção (perdas já descontadas)<b>${fmt(t.contribuicaoBase)}/pedido</b></div>
 <div class="linha">Contribuição com promoção<b>${fmt(t.contribuicaoPromo)}/pedido</b></div>
 <div class="linha">Pedidos base<b>${t.base}/mês</b></div>
 <div class="linha">Pedidos para empatar a contribuição<b>${t.pedidosNecessarios?t.pedidosNecessarios+'/mês (+'+t.upliftNecessario.toFixed(1).replace('.',',')+'%)':'impossível: contribuição zerou/negativou'}</b></div>
 <div class="linha">Com aumento esperado de ${(t.aumento*100).toFixed(0)}%<b>${t.pedidosComAumento} pedidos</b></div>
 <div class="linha">Lucro do mês sem promoção<b>${fmt(t.lucroMesBase)}</b></div>
 <div class="linha">Lucro do mês com promoção<b>${fmt(t.lucroMesPromo)}</b></div>
 <div class="linha">Diferença contra não fazer promoção<b>${t.diferencaMes>=0?'+':'−'} ${fmt(Math.abs(t.diferencaMes))}/mês</b></div>
 <div class="linha">Maior promoção sem cair abaixo da sobra mínima<b>${t.maxBrutoSeguro>0?fmt(t.maxBrutoSeguro):'nenhuma neste cenário'}</b></div>
 <div class="linha">Maior promoção sem piorar o mês atual<b>${t.maxBrutoSemPiorar>0?fmt(t.maxBrutoSemPiorar):'nenhuma neste cenário'}</b></div>
 </div><p class="mini">${t.selo==='Seguro'?'No aumento esperado, sobra pelo menos o mínimo e o mês não piora.':t.selo==='Apertado'?'Não fica abaixo do mínimo, mas o mês piora: a promoção está comprando pedido caro.':'No aumento esperado, cai abaixo da sobra mínima. Reduz cupom, limita cobertura, divide com a plataforma ou exige ticket mínimo maior.'}</p></article>`).join('');
 const melhor=testes[0].upliftNecessario<=testes[1].upliftNecessario?0:1;
 $('vereditoPromocao').innerHTML=testes[melhor].pedidosNecessarios?
  `<b>Leitura:</b> a promoção pede menos aumento no <b>${nomes[melhor]}</b>: cerca de <b>${testes[melhor].extras} pedidos a mais/mês (+${testes[melhor].upliftNecessario.toFixed(1).replace('.',',')}%)</b> só para empatar a contribuição atual. Com o aumento esperado informado, ela <b>${testes[melhor].compensa?'compensa':'ainda não compensa'}</b> nesse canal. Promoção que só antecipa pedido de quem já compraria é desconto puro.`:
  `<b>Leitura:</b> nos dois canais a contribuição por pedido zera ou fica negativa com essa promoção. Aumentar volume não resolve; reduz cupom, divide com a plataforma, sobe ticket mínimo ou limita a cobertura.`;
 return testes;
}

function pedidosParaSobra(canal,sobraAlvo){
 const lucroEm=p=>canal==='direta'?contaDireta(p).lucroMes:conta(canal,{pedidos:p}).lucroMes;
 const maximo=50000;
 if(lucroEm(maximo)<sobraAlvo)return 0;
 let lo=1,hi=maximo;
 while(lo<hi){const mid=Math.floor((lo+hi)/2);if(lucroEm(mid)>=sobraAlvo)hi=mid;else lo=mid+1;}
 for(let p=Math.max(1,lo-120);p<=Math.min(maximo,lo+120);p++){if(lucroEm(p)>=sobraAlvo)return p;}
 return lo;
}
function contaMetaPedidos(a,b,direta){
 const sobraAlvo=Math.max(0,num('metaSobraMes'));
 const dias=Math.max(1,num('metaDiasMes')||26), horas=Math.max(1,num('metaHorasDia')||6);
 const canais=[
  {chave:'if',nome:a.nome,atual:a,equilibrio:a.equilibrio||pedidosParaSobra('if',0),meta:pedidosParaSobra('if',sobraAlvo)},
  {chave:'99',nome:b.nome,atual:b,equilibrio:b.equilibrio||pedidosParaSobra('99',0),meta:pedidosParaSobra('99',sobraAlvo)},
  {chave:'direta',nome:'Venda direta',atual:direta,equilibrio:equilibrioDireta(),meta:pedidosParaSobra('direta',sobraAlvo)}
 ].map(c=>{
  const pedidosHoje=c.atual.pedidos||0;
  const resultadoMeta=c.meta?(c.chave==='direta'?contaDireta(c.meta):conta(c.chave,{pedidos:c.meta})):null;
  return{...c,pedidosHoje,faltam:c.meta?Math.max(0,c.meta-pedidosHoje):0,porDia:c.meta?c.meta/dias:0,porHora:c.meta?c.meta/dias/horas:0,faturamentoMeta:resultadoMeta?resultadoMeta.receita:0,lucroMeta:resultadoMeta?resultadoMeta.lucroMes:0};
 });
 const viaveis=canais.filter(c=>c.meta).sort((x,y)=>x.meta-y.meta);
 return{sobraAlvo,dias,horas,canais,melhor:viaveis[0]||null,fixos:somaFixos(),juridicoMes:a.juridicoMes||0,ocultosMes:a.ocultosMes||0,folhaMes:a.folhaMes||0};
}
function renderMetaPedidos(a,b,direta){
 const m=contaMetaPedidos(a,b,direta);
 const alvo=$('resultadoMetas'),veredito=$('vereditoMetas');
 if(alvo)alvo.innerHTML=m.canais.map(c=>`<article class="card"><span class="tag">${m.melhor&&c.chave===m.melhor.chave?'★ Menos pedidos para a meta':c.nome}</span><h3>${c.nome}</h3>
 <div class="lucro ${c.meta?'pos':'neg'}">${c.meta?c.meta+' pedidos/mês':'Não fecha'}</div>
 <p>Para pagar as contas e sobrar <b>${fmt(m.sobraAlvo)}/mês</b>, com preço e custos atuais.</p>
 <div class="resultado">
 <div class="linha">Só para empatar<b>${c.equilibrio?c.equilibrio+' pedidos/mês':'não fecha'}</b></div>
 <div class="linha">Hoje na simulação<b>${c.pedidosHoje} pedidos/mês · ${fmt(c.atual.lucroMes)} de sobra</b></div>
 <div class="linha">Faltam para a meta<b>${c.meta?(c.faltam?c.faltam+' pedidos/mês':'meta já atingida'):'mudar preço ou custo'}</b></div>
 <div class="linha">Ritmo necessário<b>${c.meta?c.porDia.toFixed(1).replace('.',',')+' pedidos/dia · '+c.porHora.toFixed(1).replace('.',',')+'/hora':'—'}</b></div>
 <div class="linha">Faturamento na meta<b>${c.meta?fmt(c.faturamentoMeta)+'/mês':'—'}</b></div>
 <div class="linha">Sobra calculada na meta<b>${c.meta?fmt(c.lucroMeta)+'/mês':'—'}</b></div>
 </div></article>`).join('');
 if(veredito)veredito.innerHTML=m.melhor?`<b>Leitura:</b> o caminho com menos pedidos é <b>${m.melhor.nome}</b>: <b>${m.melhor.meta} pedidos/mês</b>, cerca de <b>${m.melhor.porDia.toFixed(1).replace('.',',')} por dia</b> em ${m.dias} dias. As contas fixas da simulação são <b>${fmt(m.fixos)}/mês</b> a reserva advogado/processo é <b>${fmt(m.juridicoMes)}/mês</b> e os custos escondidos são <b>${fmt(m.ocultosMes||0)}/mês</b> e a provisão 13º/férias é <b>${fmt(m.folhaMes||0)}/mês</b>, já dentro da meta. Se esse ritmo não cabe na cozinha ou na entrega, a saída não é só vender mais: sobe preço, reduz custo ou muda canal.`:`<b>Leitura:</b> nenhum canal fecha a meta de ${fmt(m.sobraAlvo)} com preço e custos atuais. Cada pedido precisa deixar mais antes das contas fixas.`;
 return m;
}
const ZERO_CATEGORIAS=[
 ['legal','CNPJ, alvará, licenças e taxas','obrigatório'],
 ['ponto','Ponto: depósito/caução + primeiro aluguel','conforme contrato'],
 ['reforma','Reforma/adequação sanitária e elétrica','conforme ponto'],
 ['equipamentos','Equipamentos do nicho','ver lista do cenário'],
 ['utensilios','Utensílios, bancadas e pequenos itens','obrigatório'],
 ['estoque','Estoque inicial de insumos','obrigatório'],
 ['embalagem','Embalagens iniciais','obrigatório'],
 ['fachada','Fachada, cardápio e identidade','opcional no delivery'],
 ['sistema','Sistema/PDV, impressora e maquininha','recomendado'],
 ['motoboy','Motoboy inicial: mochila/baú/celular','opcional se plataforma entrega'],
 ['marketing','Marketing inicial','opcional, mas ajuda a girar'],
 ['giro','Capital de giro + reserva inicial','1 a 3 meses']];
const ZERO_DADOS={
 acai:{nome:'Açaí',equipamentos:'freezer, liquidificador potente ou máquina de açaí, balcão/vitrine de acompanhamentos, balança',
  casa:{legal:[0,600],ponto:[0,0],reforma:[0,500],equipamentos:[0,800],utensilios:[150,600],estoque:[600,1500],embalagem:[250,700],fachada:[0,300],sistema:[0,400],motoboy:[0,300],marketing:[100,500],giro:[800,2500],mensalExtra:[100,400],limite:'Casa: liquidificador/freezer doméstico, cardápio curto e pré-preparo; pico e armazenamento travam primeiro.'},
  sem:{legal:[800,2500],ponto:[0,3000],reforma:[0,3000],equipamentos:[0,0],utensilios:[300,1200],estoque:[1500,3500],embalagem:[500,1200],fachada:[300,1200],sistema:[300,1200],motoboy:[500,1500],marketing:[300,1000],giro:[3000,8000],mensalExtra:[800,2500],limite:'Produção limitada por freezer/liquidificador de casa ou horário da cozinha compartilhada; cardápio curto e pré-preparo mandam.'},
  enxuto:{legal:[1500,4000],ponto:[3000,8000],reforma:[2000,8000],equipamentos:[8000,20000],utensilios:[800,2000],estoque:[2000,5000],embalagem:[800,1800],fachada:[1000,3000],sistema:[800,2500],motoboy:[800,2000],marketing:[500,1500],giro:[6000,12000],mensalExtra:[0,0],limite:'Quiosque/delivery enxuto: 1–2 pessoas, sem salão grande.'},
  padrao:{legal:[3000,8000],ponto:[6000,15000],reforma:[8000,25000],equipamentos:[20000,45000],utensilios:[1500,4000],estoque:[5000,12000],embalagem:[1500,3500],fachada:[3000,8000],sistema:[1500,4000],motoboy:[1000,2500],marketing:[1000,3000],giro:[12000,30000],mensalExtra:[0,0],limite:'Loja/cozinha completa nova, com vitrine, estoque e equipe mínima.'}},
 cachorro:{nome:'Cachorro-quente',equipamentos:'chapa/prensa, tacho/cozedor de salsicha, estufa, geladeira/freezer, bancada inox',
  casa:{legal:[0,600],ponto:[0,0],reforma:[0,400],equipamentos:[0,500],utensilios:[100,500],estoque:[500,1200],embalagem:[200,600],fachada:[0,250],sistema:[0,400],motoboy:[0,300],marketing:[100,400],giro:[700,2000],mensalExtra:[100,350],limite:'Casa: fogão e panela doméstica limitam prensagem/volume; molho e pré-preparo precisam de rotina fria segura.'},
  sem:{legal:[600,2000],ponto:[0,2500],reforma:[0,2500],equipamentos:[0,0],utensilios:[300,1000],estoque:[1000,2500],embalagem:[400,1000],fachada:[200,800],sistema:[300,1000],motoboy:[500,1500],marketing:[300,800],giro:[2500,7000],mensalExtra:[700,2200],limite:'Fogão/chapa doméstica limita volume e prensagem; terceirizar molhos/preparo pode virar custo por unidade.'},
  enxuto:{legal:[800,3000],ponto:[3000,6000],reforma:[3000,12000],equipamentos:[5000,14000],utensilios:[800,2500],estoque:[1500,4000],embalagem:[600,1500],fachada:[800,2500],sistema:[800,2500],motoboy:[800,2000],marketing:[500,1500],giro:[5000,12000],mensalExtra:[0,0],limite:'Carrinho, balcão ou cozinha pequena com equipamento usado/básico.'},
  padrao:{legal:[1500,4000],ponto:[6000,12000],reforma:[12000,30000],equipamentos:[14000,30000],utensilios:[2000,5000],estoque:[3000,8000],embalagem:[1000,3000],fachada:[2500,7000],sistema:[1500,4000],motoboy:[1000,2500],marketing:[1000,3000],giro:[12000,25000],mensalExtra:[0,0],limite:'Lanchonete/cozinha delivery completa nova, exaustão e refrigeração dimensionadas.'}},
 xis:{nome:'Xis gaúcho',equipamentos:'chapa grande/prensa de xis, fritadeira, fogão, geladeira/freezer, bancada de montagem, exaustão',
  casa:{legal:[0,600],ponto:[0,0],reforma:[0,500],equipamentos:[0,700],utensilios:[150,600],estoque:[600,1500],embalagem:[250,700],fachada:[0,300],sistema:[0,400],motoboy:[0,300],marketing:[100,500],giro:[800,2500],mensalExtra:[150,450],limite:'Casa: frigideira/chapa doméstica não aguenta pico de xis prensado; tempo, cheiro e refrigeração limitam.'},
  sem:{legal:[600,2000],ponto:[0,2500],reforma:[0,3000],equipamentos:[0,0],utensilios:[400,1200],estoque:[1200,3000],embalagem:[500,1200],fachada:[200,800],sistema:[300,1000],motoboy:[500,1500],marketing:[300,800],giro:[3000,8000],mensalExtra:[800,2500],limite:'Chapa doméstica não aguenta pico de xis prensado; qualidade e tempo de entrega sofrem primeiro.'},
  enxuto:{legal:[800,3000],ponto:[3000,7000],reforma:[4000,14000],equipamentos:[7000,18000],utensilios:[1000,3000],estoque:[2000,5000],embalagem:[700,1800],fachada:[800,3000],sistema:[800,2500],motoboy:[800,2000],marketing:[500,1500],giro:[6000,14000],mensalExtra:[0,0],limite:'Cozinha de bairro enxuta, equipamento usado/básico e cardápio curto.'},
  padrao:{legal:[1500,4500],ponto:[6000,14000],reforma:[14000,35000],equipamentos:[18000,38000],utensilios:[2000,6000],estoque:[3500,9000],embalagem:[1200,3500],fachada:[3000,9000],sistema:[1500,4500],motoboy:[1000,3000],marketing:[1000,3500],giro:[14000,30000],mensalExtra:[0,0],limite:'Comprar tudo novo: cozinha completa, exaustão, refrigeração e estrutura para pico.'}}
};
const ZERO_NOMES={casa:'Começando em casa / bem enxuto',sem:'Sem comprar equipamento — com ponto/cozinha compartilhada',enxuto:'Enxuto / usado-básico',padrao:'Comprar tudo novo / padrão completo'};
function contaComecarZero(nicho,cenario,a,b){
 nicho=nicho||$('zeroNicho').value; cenario=cenario||$('zeroCenario').value;
 const base=ZERO_DADOS[nicho], dados=base[cenario];
 const fatorPonto=Math.max(0,num('zeroAluguel'))/1800;
 const fatorGiro=Math.min(3,Math.max(1,num('zeroGiroMeses')))/2;
 const reservaPct=Math.max(0,num('zeroReservaPct'))/100;
 const itens=ZERO_CATEGORIAS.map(([chave,rotulo,nota])=>{
  let [min,max]=dados[chave];
  if(chave==='ponto'&&cenario!=='casa'){min*=fatorPonto;max*=fatorPonto}
  if(chave==='giro'){min*=fatorGiro;max*=fatorGiro}
  if(cenario==='casa'){const f=Math.max(.2,1+num('zeroCasaAjuste')/100);min*=f;max*=f}
  return{chave,rotulo,nota,min,max,meio:(min+max)/2};
 });
 const subtotalMin=itens.reduce((t,x)=>t+x.min,0), subtotalMax=itens.reduce((t,x)=>t+x.max,0), subtotalMeio=itens.reduce((t,x)=>t+x.meio,0);
 const totalMin=subtotalMin*(1+reservaPct), totalMax=subtotalMax*(1+reservaPct), totalMeio=subtotalMeio*(1+reservaPct);
 const mensalExtra=cenario==='sem'?num('zeroCozinhaMes'):cenario==='casa'?num('zeroCasaMes'):0;
 const melhorApp=a&&b?(a.lucro>=b.lucro?a:b):null;
 const lucroMes=melhorApp?melhorApp.lucroMes-mensalExtra:0;
 const payback=lucroMes>0?totalMeio/lucroMes:0;
 const contribuicao=melhorApp?(melhorApp.contribuicaoPedido!==undefined?melhorApp.contribuicaoPedido:melhorApp.lucroAntesFixo):0;
 const juridicoMes=melhorApp?(melhorApp.juridicoMes||0):0, ocultosMensalMes=melhorApp?(melhorApp.ocultosMensalMes||0):0, folhaMes=melhorApp?(melhorApp.folhaMes||0):0, mensalidadeMes=melhorApp?(melhorApp.mensalidade||0):0;
 const pedidos12=contribuicao>0?Math.ceil((totalMeio/12+somaFixos()+juridicoMes+ocultosMensalMes+folhaMes+mensalidadeMes+mensalExtra)/contribuicao):0;
 const pedidos24=contribuicao>0?Math.ceil((totalMeio/24+somaFixos()+juridicoMes+ocultosMensalMes+folhaMes+mensalidadeMes+mensalExtra)/contribuicao):0;
 return{nicho,nome:base.nome,equipamentos:base.equipamentos,cenario,cenarioNome:ZERO_NOMES[cenario],itens,subtotalMin,subtotalMax,subtotalMeio,totalMin,totalMax,totalMeio,reservaPct,mensalExtra,mensalExtraFaixa:dados.mensalExtra,limite:dados.limite,lucroMes,payback,pedidos12,pedidos24,melhorApp,juridicoMes,ocultosMes:melhorApp?(melhorApp.ocultosMes||0):0,ocultosMensalMes,folhaMes};
}
function renderComecarZero(a,b){
 const atual=contaComecarZero(null,null,a,b);
 const faixa=(min,max)=>fmt(min)+' a '+fmt(max);
 $('resumoZero').innerHTML=`<div class="kpi"><span>${atual.nome} · ${atual.cenarioNome}</span><b>${fmt(atual.totalMeio)}</b><small>faixa ${faixa(atual.totalMin,atual.totalMax)} com reserva</small></div>
 <div class="kpi"><span>Comprar equipamento</span><b>${atual.cenario==='sem'?fmt(0):faixa(atual.itens.find(x=>x.chave==='equipamentos').min,atual.itens.find(x=>x.chave==='equipamentos').max)}</b><small>${atual.equipamentos}</small></div>
 <div class="kpi"><span>Custo mensal extra</span><b>${atual.mensalExtra?fmt(atual.mensalExtra)+'/mês':'R$ 0'}</b><small>${atual.cenario==='sem'?'cozinha compartilhada/terceirização informada':atual.cenario==='casa'?'energia/gás/internet extra da casa informados':'sem aluguel de cozinha de terceiro neste cenário'}</small></div>
 <div class="kpi"><span>Payback na simulação atual</span><b>${atual.payback?atual.payback.toFixed(1).replace('.',',')+' meses':'não fecha'}</b><small>${atual.pedidos12?atual.pedidos12+' pedidos/mês p/ recuperar em 12 meses':'lucro atual não paga o investimento'}</small></div>`;
 $('tabelaZero').innerHTML='<tr><th>Item para começar</th><th>Faixa estimada</th><th>Ponto médio</th><th>Observação</th></tr>'+
 atual.itens.map(x=>`<tr><td><b>${x.rotulo}</b>${x.chave==='equipamentos'?'<br><small>'+atual.equipamentos+'</small>':''}</td><td>${x.min===0&&x.max===0?fmt(0)+' — não compra':faixa(x.min,x.max)}</td><td><b>${fmt(x.meio)}</b></td><td>${x.nota}</td></tr>`).join('')+
 `<tr><td><b>Subtotal</b></td><td>${faixa(atual.subtotalMin,atual.subtotalMax)}</td><td><b>${fmt(atual.subtotalMeio)}</b></td><td>antes da reserva</td></tr>
 <tr><td><b>Total com reserva de ${(atual.reservaPct*100).toFixed(0)}%</b></td><td><b>${faixa(atual.totalMin,atual.totalMax)}</b></td><td><b>${fmt(atual.totalMeio)}</b></td><td>faixa editável pelos campos acima</td></tr>`;
 const cenarios=['casa','sem','enxuto','padrao'].map(c=>contaComecarZero(atual.nicho,c,a,b));
 $('comparativoZero').innerHTML='<tr><th>Cenário</th><th>Equipamento</th><th>Total/faixa com reserva</th><th>Ponto médio</th><th>Mensal extra</th><th>Payback</th><th>Pedidos/mês p/ 12 meses</th><th>Limite principal</th></tr>'+
 cenarios.map(r=>`<tr><td><b>${r.cenarioNome}</b></td><td>${r.cenario==='sem'?fmt(0):faixa(r.itens.find(x=>x.chave==='equipamentos').min,r.itens.find(x=>x.chave==='equipamentos').max)}</td><td>${faixa(r.totalMin,r.totalMax)}</td><td><b>${fmt(r.totalMeio)}</b></td><td>${r.mensalExtra?fmt(r.mensalExtra)+'/mês':'—'}</td><td>${r.payback?r.payback.toFixed(1).replace('.',',')+' meses':'não fecha'}</td><td>${r.pedidos12||'—'}</td><td>${r.limite}</td></tr>`).join('');
 const todos=Object.keys(ZERO_DADOS).map(n=>contaComecarZero(n,atual.cenario,a,b));
 $('notaZero').innerHTML=`<b>Leitura em São Leopoldo:</b> no cenário <b>${atual.cenarioNome}</b>, ponto médio estimado — açaí ${fmt(todos[0].totalMeio)}, cachorro-quente ${fmt(todos[1].totalMeio)}, xis ${fmt(todos[2].totalMeio)}. ${atual.cenario==='casa'?'Em casa é o teste mais barato: sem ponto e com estoque pequeno, mas produção, licença no endereço, condomínio/vizinho e refrigeração colocam o teto.':atual.cenario==='sem'?'Sem comprar equipamento com ponto cobra em mensalidade de cozinha/terceirização, limite de produção e risco de licença; não é atalho sanitário.':atual.cenario==='enxuto'?'Enxuto/usado reduz a entrada, mas exige garimpar equipamento, testar refrigeração/chapa e guardar reserva para manutenção.':'Comprar tudo novo dá estrutura e garantia, mas o payback fica pesado se o volume não vier.'} Payback usa o lucro mensal do melhor app na simulação atual${atual.mensalExtra?', já descontando a cozinha compartilhada informada':''}; troca o exemplo da calculadora para o nicho escolhido antes de decidir.`;
 return atual;
}

// ===== Slides finais: custos operacionais e lucro por exemplo/canal =====
let slideOperacionalAtual=0;
let slidesOperacionaisAtuais=[];
let slidesOperacionaisPendentes=null;
let atualizandoSlidesPorEstado=false;
function atualizarSlidesDoEstadoSalvo(){
 if(atualizandoSlidesPorEstado||typeof calcular!=='function')return;
 if(!document.getElementById('slides-custos-operacionais'))return;
 atualizandoSlidesPorEstado=true;
 try{
  restaurarEstadoCustos();
  calcular();
  const status=document.querySelector('[data-slides-status]');
  if(status)status.textContent='Slides atualizados automaticamente com os dados editados e salvos neste aparelho.';
 }finally{atualizandoSlidesPorEstado=false;}
}
if(typeof window!=='undefined'&&window.addEventListener){
 window.addEventListener('resize',()=>{if(slidesOperacionaisAtuais.length)atualizarSlideOperacional(slideOperacionalAtual);});
 window.addEventListener('storage',e=>{
  if(!e.key||e.key==='custosDeliveryEstadoV1')atualizarSlidesDoEstadoSalvo();
 });
 window.addEventListener('focus',atualizarSlidesDoEstadoSalvo);
}
if(typeof document!=='undefined'&&document.addEventListener){
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden)atualizarSlidesDoEstadoSalvo();
 });
}
if(typeof document!=='undefined'){
 document.addEventListener('fullscreenchange',()=>{
  if(!document.fullscreenElement&&slidesOperacionaisPendentes){
   const pendente=slidesOperacionaisPendentes;
   slidesOperacionaisPendentes=null;
   renderSlidesOperacionais(pendente.dados,pendente.atual);
  }
 });
}
function partesDeCada100(r){
 const ticket=Number(r.ticket??r.preco)||0;
 const escala=ticket?100/ticket:0;
 const partes=[
  {rotulo:'Comida e caixa',icone:'🍔',valor:((r.produto||0)+(r.embalagem||0))*escala,cor:'#0f766e'},
  {rotulo:'App e pagamento',icone:'📱',valor:((r.comissao||0)+(r.pagamento||0)+(r.saque||0)+(r.mensalidadePedido||0))*escala,cor:'#dc2626'},
  {rotulo:'Entrega',icone:'🛵',valor:(r.entrega||0)*escala,cor:'#f59e0b'},
  {rotulo:'Imposto',icone:'🧾',valor:(r.imposto||0)*escala,cor:'#2563eb'},
  {rotulo:'Contas do mês',icone:'🏠',valor:(r.fixoPedido||0)*escala,cor:'#7c3aed'},
  {rotulo:'Advogado/processo',icone:'⚖️',valor:(r.juridicoPedido||0)*escala,cor:'#92400e'},
  {rotulo:'Custos escondidos',icone:'🕳️',valor:(r.ocultosPedido||0)*escala,cor:'#0e7490'},
  {rotulo:'13º/férias/encargos',icone:'🎄',valor:(r.folhaPedido||0)*escala,cor:'#be185d'},
  {rotulo:'Promoção e outros',icone:'🎟️',valor:((r.promo||0)+(r.outros||0)+(r.marketing||0)+(r.desconto||0))*escala,cor:'#db2777'}
 ].filter(p=>p.valor>0.004);
 const custos=partes.reduce((t,p)=>t+p.valor,0);
 const lucro=(Number(r.lucro)||0)*escala;
 if(lucro>0.004)partes.push({rotulo:'Sobrou',icone:'💰',valor:lucro,cor:'#16a34a'});
 return{partes,custos,lucro,totalBarra:Math.max(100,custos)};
}
function fraseDeCada100(r){
 const p=partesDeCada100(r);
 if(p.lucro>=0)return 'De cada R$ 100 vendidos, sobram '+fmt(p.lucro)+'.';
 return 'De cada R$ 100 vendidos, faltam '+fmt(Math.abs(p.lucro))+' para empatar.';
}
function montarSlidesOperacionais(dados,atual){
 const rec=recomendacaoExemplosJuntos(dados);
 const sinal=v=>(v<0?'− ':'')+fmt(Math.abs(v));
 const meses=v=>v?v.toFixed(1).replace('.',',')+' meses':'não fecha';
 const coresExemplos={acai:'#7c3aed',cachorro:'#d97706',xis:'#dc2626'};
 const iconesExemplos={acai:'🟣',cachorro:'🌭',xis:'🍔'};
 const canalSimples=(rotulo,r)=>({rotulo,valor:sinal(r.lucro)+'/pedido',nota:sinal(r.lucroMes)+'/mês · '+fraseDeCada100(r),classe:r.lucro>=0?'pos':'neg'});
 const fluxoMes=r=>{
  const faturamento=(Number(r.ticket??r.preco)||0)*(r.pedidos||0);
  const custos=(Number(r.custoPedido)||0)*(r.pedidos||0);
  return{tipo:'fluxo',itens:[
   {icone:'🧺',rotulo:'Entrou das vendas',valor:fmt(faturamento),nota:'faturamento do mês',classe:''},
   {icone:'🧾',rotulo:'Saiu para operar',valor:'− '+fmt(custos),nota:'todos os custos da conta',classe:'neg'},
   {icone:r.lucroMes>=0?'💰':'⚠️',rotulo:r.lucroMes>=0?'Sobrou':'Faltou',valor:sinal(r.lucroMes),nota:'resultado do mês',classe:r.lucroMes>=0?'pos':'neg'}
  ]};
 };
 const canaisAtual=atual&&atual.a&&atual.b&&atual.direta?[atual.a,atual.b,atual.direta]:null;
 const melhorAtual=canaisAtual?[...canaisAtual].sort((x,y)=>y.lucroMes-x.lucroMes)[0]:rec.maiorLucro.melhor;
 const nomeAtual=canaisAtual?'tua simulação editada':rec.maiorLucro.nome;
 const partesAtual=partesDeCada100(melhorAtual);
 const slides=[];

 slides.push({
  tipo:'capa',kicker:'PARA ENTENDER SEM SER CONTADOR',titulo:'Vendeu muito. Sobrou quanto?',
  subtitulo:'Faturamento é o dinheiro que entra. Lucro é o que fica depois de pagar comida, app, entrega, imposto e contas do mês.',
  grande:sinal(rec.maiorLucro.melhor.lucroMes)+'/mês',grandeNota:'maior sobra dos 3 exemplos · '+rec.maiorLucro.nome+' em '+rec.maiorLucro.melhor.nome,
  metricas:dados.map(d=>({rotulo:iconesExemplos[d.chave]+' '+d.nome,valor:sinal(d.melhor.lucroMes)+'/mês',nota:d.melhor.nome+' · '+fraseDeCada100(d.melhor),classe:d.melhor.lucroMes>=0?'pos':'neg'})),
  pontos:['A pergunta certa não é “quanto vendeu?”. É “quanto sobrou depois de tudo?”.'],
  acento:'#f5b301'
 });

 slides.push({
  tipo:'faturamento',kicker:'PRIMEIRA IDEIA',titulo:'💵 Faturamento não é lucro',
  subtitulo:'Imagina que entraram R$ 100 em vendas. Esse dinheiro ainda precisa pagar a operação inteira.',
  grande:'R$ 100 entram',grandeNota:fraseDeCada100(melhorAtual)+' Exemplo: '+nomeAtual+', em '+melhorAtual.nome+'.',
  visual:{tipo:'fluxo',itens:[
   {icone:'🧺',rotulo:'Entrou',valor:'R$ 100',nota:'vendas',classe:''},
   {icone:'🧾',rotulo:'Saiu',valor:'− '+fmt(partesAtual.custos),nota:'custos da operação',classe:'neg'},
   {icone:partesAtual.lucro>=0?'💰':'⚠️',rotulo:partesAtual.lucro>=0?'Sobrou':'Faltou',valor:sinal(partesAtual.lucro),nota:'lucro de verdade',classe:partesAtual.lucro>=0?'pos':'neg'}
  ]},
  metricas:[],pontos:['Vender R$ 10 mil não quer dizer ganhar R$ 10 mil.'],acento:'#0ea5e9'
 });

 slides.push({
  tipo:'cem',kicker:'A CONTA MAIS FÁCIL',titulo:'De cada R$ 100 vendidos...',
  subtitulo:'A barra mostra para onde o dinheiro vai em '+nomeAtual+', no canal '+melhorAtual.nome+'.',
  grande:partesAtual.lucro>=0?'Sobram '+fmt(partesAtual.lucro):'Faltam '+fmt(Math.abs(partesAtual.lucro)),
  grandeNota:partesAtual.lucro>=0?'Esse é o lucro de cada R$ 100 de venda.':'Os custos passam dos R$ 100 vendidos.',
  visual:{tipo:'barra',segmentos:partesAtual.partes,total:partesAtual.totalBarra,legenda:'Cada pedaço é dinheiro saindo. O pedaço verde é o que fica.'},
  metricas:[],pontos:['Se um pedaço cresce, outro precisa diminuir — ou o preço precisa subir.'],acento:'#0f766e'
 });

 slides.push({
  tipo:'operacao',kicker:'CUSTO OPERACIONAL, SEM MISTÉRIO',titulo:'⚙️ Custo operacional é tudo para funcionar',
  subtitulo:'Não é só o ingrediente. São três grupos de gasto.',
  grande:fmt(melhorAtual.custoPedido)+'/pedido',grandeNota:'custo completo de um pedido em '+nomeAtual+' · '+melhorAtual.nome,
  visual:{tipo:'passos',itens:[
   {icone:'🍔',rotulo:'A cada pedido',valor:'comida + caixa',nota:'ingrediente e embalagem'},
   {icone:'📱',rotulo:'Para vender e entregar',valor:'app + entrega',nota:'comissão, pagamento e motoboy'},
   {icone:'🏠',rotulo:'Todo mês',valor:'contas da loja',nota:'aluguel, equipe, energia, imposto, advogado, escondidos e 13º/férias'}
  ]},
  metricas:[],pontos:['Esquecer um grupo faz o lucro parecer maior do que ele é.'],acento:'#7c3aed'
 });

 const margemAtual=Number(melhorAtual.margem)||0;
 slides.push({
  tipo:'margem',kicker:'MARGEM DE LUCRO, DESENHADA',titulo:'📏 Margem é a fatia que fica',
  subtitulo:'Margem de '+pctFmt(margemAtual)+' quer dizer: '+fraseDeCada100(melhorAtual).toLowerCase(),
  grande:pctFmt(margemAtual),grandeNota:'margem de '+nomeAtual+' em '+melhorAtual.nome,
  visual:{tipo:'margem',custos:partesAtual.custos,lucro:partesAtual.lucro,total:partesAtual.totalBarra},
  metricas:dados.map(d=>({rotulo:d.nome,valor:pctFmt(d.melhor.margem),nota:fraseDeCada100(d.melhor),classe:d.melhor.margem>=0?'pos':'neg'})),
  pontos:['Margem pequena não é sempre ruim: vender muito pode compensar. Mas qualquer desconto pode apagar a sobra.'],acento:'#16a34a'
 });

 if(canaisAtual){
  slides.push({
   tipo:'editada',kicker:'TUA SIMULAÇÃO EDITADA · ATUALIZA SOZINHA',titulo:'✏️ Teus números em linguagem simples',
   subtitulo:atual.a.pedidos+' pedidos por mês · pedido médio de '+fmt(atual.a.ticket)+' · melhor canal: '+melhorAtual.nome+'.',
   grande:sinal(melhorAtual.lucroMes)+'/mês',grandeNota:melhorAtual.lucroMes>=0?'Isso é o que sobra depois de todos os custos da conta.':'Isso é o que falta depois de todos os custos da conta.',
   visual:fluxoMes(melhorAtual),
   metricas:[canalSimples(atual.a.nome,atual.a),canalSimples(atual.b.nome,atual.b),canalSimples('Venda direta',atual.direta)],
   pontos:[
    'Imposto: '+fmt(atual.a.impostoMes)+'/mês. Contas do mês: '+fmt(somaFixos())+'/mês. Advogado/processo: '+fmt(atual.a.juridicoMes||0)+'/mês. Custos escondidos: '+fmt(atual.a.ocultosMes||0)+'/mês ('+fmt(atual.a.ocultosPedido||0)+'/pedido). Provisão 13º/férias/encargos: '+fmt(atual.a.folhaMes||0)+'/mês ('+fmt(atual.a.folhaPedido||0)+'/pedido).',
    atual.comecarZero?'Para começar: '+atual.comecarZero.nome+' · '+fmt(atual.comecarZero.totalMeio)+' no cenário escolhido.':'Edita preço, custo, entrega ou contas na calculadora. Este slide muda junto.'
   ],
   acento:'#0284c7'
  });
 }

 const fonteMeta=canaisAtual?{nome:nomeAtual,ticket:atual.a.ticket,canais:[
   {nome:atual.a.nome,ideal:atual.a.precoNecessario,recomendado:atual.a.precoRecomendado},
   {nome:atual.b.nome,ideal:atual.b.precoNecessario,recomendado:atual.b.precoRecomendado},
   {nome:'Venda direta',ideal:atual.direta.precoIdealMeta,recomendado:atual.direta.precoRecomendado}
 ]}:{nome:rec.maiorLucro.nome,ticket:rec.maiorLucro.a.ticket,canais:[
   {nome:rec.maiorLucro.a.nome,ideal:rec.maiorLucro.a.precoIdealMeta,recomendado:rec.maiorLucro.a.precoRecomendado},
   {nome:rec.maiorLucro.b.nome,ideal:rec.maiorLucro.b.precoIdealMeta,recomendado:rec.maiorLucro.b.precoRecomendado},
   {nome:'Venda direta',ideal:rec.maiorLucro.direta.precoIdealMeta,recomendado:rec.maiorLucro.direta.precoRecomendado}
 ]};
 const recomendados=fonteMeta.canais.filter(c=>c.recomendado>0);
 const menorRecomendado=recomendados.length?[...recomendados].sort((x,y)=>x.recomendado-y.recomendado)[0]:null;
 slides.push({
  tipo:'recomendado',kicker:'PREÇO RECOMENDADO · NÃO USA TUA META',titulo:'⭐ Preço recomendado pelos custos',
  subtitulo:'Em '+fonteMeta.nome+', o preço atual é '+fmt(fonteMeta.ticket)+'. A recomendação paga produto, embalagem, canal, entrega, imposto, promoção e contas do mês, e ainda deixa margem saudável padrão de '+margemRecomendadaTexto()+'.',
  grande:menorRecomendado?'a partir de '+fmt(menorRecomendado.recomendado):'Não fecha nestes custos',
  grandeNota:menorRecomendado?'menor preço recomendado, em '+menorRecomendado.nome+' · '+diferencaRecomendadoTexto(menorRecomendado.recomendado,fonteMeta.ticket,menorRecomendado.ideal):'os custos passam do que a conta aguenta nestas condições',
  metricas:fonteMeta.canais.map(c=>({rotulo:c.nome,valor:c.recomendado?fmt(c.recomendado):'não fecha',nota:diferencaRecomendadoTexto(c.recomendado,fonteMeta.ticket,c.ideal),classe:c.recomendado&&c.recomendado<=fonteMeta.ticket?'pos':''})),
  pontos:['Mudar só a meta de lucro não muda este preço. Mudar custo, entrega, imposto ou contas do mês muda.'],
  acento:'#d97706'
 });
 const ideaisMeta=fonteMeta.canais.filter(c=>c.ideal>0);
 const menorIdeal=ideaisMeta.length?[...ideaisMeta].sort((x,y)=>x.ideal-y.ideal)[0]:null;
 slides.push({
  tipo:'meta',kicker:'TUA META DE LUCRO · MUDA JUNTO COM OS CAMPOS',titulo:'🎯 Preço para atingir tua meta',
  subtitulo:'Meta: '+metaLucroTexto()+' — vale a maior exigência. Em '+fonteMeta.nome+', o preço atual é '+fmt(fonteMeta.ticket)+'. Mudar a meta não muda o lucro de hoje: muda o preço necessário.',
  grande:menorIdeal?'a partir de '+fmt(menorIdeal.ideal):'Não fecha nesta meta',
  grandeNota:menorIdeal?'menor preço ideal, em '+menorIdeal.nome+' · '+diferencaPrecoTexto(menorIdeal.ideal,fonteMeta.ticket):'a meta passa do que a conta aguenta nestas condições',
  metricas:fonteMeta.canais.map(c=>({rotulo:c.nome,valor:c.ideal?fmt(c.ideal):'não fecha',nota:c.ideal?diferencaPrecoTexto(c.ideal,fonteMeta.ticket):'meta não fecha',classe:c.ideal&&c.ideal<=fonteMeta.ticket?'pos':''})),
  pontos:['Se o preço ideal fica muito acima do atual, a meta pede preço maior, custo menor ou outro canal — não é só vender mais.'],
  acento:'#0f766e'
 });

 dados.forEach(d=>{
  slides.push({
   tipo:'exemplo',kicker:'EXEMPLO REAL · PEDIDO MÉDIO DE '+fmt(d.a.ticket),titulo:iconesExemplos[d.chave]+' '+d.nome+': quanto sobra?',
   subtitulo:'600 pedidos por mês. Melhor canal nesta conta: '+d.melhor.nome+'.',
   grande:sinal(d.melhor.lucroMes)+'/mês',grandeNota:fraseDeCada100(d.melhor)+' Margem de '+pctFmt(d.melhor.margem)+'.',
   visual:fluxoMes(d.melhor),
   metricas:[canalSimples(d.a.nome,d.a),canalSimples(d.b.nome,d.b),canalSimples('Venda direta',d.direta)],
   pontos:['Começar em casa: '+fmt(d.comecar[0].totalMeio)+' · recuperar em '+meses(d.comecar[0].paybackMelhorCanal)+' se essa sobra se repetir.','Preço recomendado no melhor canal: '+(d.melhor.precoRecomendado?fmt(d.melhor.precoRecomendado)+' · '+diferencaRecomendadoTexto(d.melhor.precoRecomendado,d.a.ticket,d.melhor.precoIdealMeta):'não fecha')+'.','Preço ideal para tua meta ('+metaLucroTexto()+') no melhor canal: '+(d.melhor.precoIdealMeta?fmt(d.melhor.precoIdealMeta)+' · '+diferencaPrecoTexto(d.melhor.precoIdealMeta,d.a.ticket):'não fecha')+'.'],
   acento:coresExemplos[d.chave]
  });
 });

 const pizza=dadosPizzaCustos(rec.maiorLucro.melhor);
 slides.push({
  tipo:'pizza',kicker:'PIZZA DO CUSTO TOTAL · TOQUE NAS FATIAS',titulo:'🍕 Para onde vai o dinheiro?',
  subtitulo:rec.maiorLucro.nome+' em '+rec.maiorLucro.melhor.nome+'. Pedido médio de '+fmt(pizza.ticket)+'.',
  grande:fmt(pizza.totalCustos)+'/pedido',grandeNota:'sai para operar · '+(pizza.lucro>=0?'sobram ':'faltam ')+fmt(Math.abs(pizza.lucro))+' por pedido',
  visual:{tipo:'barra',segmentos:partesDeCada100(rec.maiorLucro.melhor).partes,total:partesDeCada100(rec.maiorLucro.melhor).totalBarra,legenda:'A mesma conta da pizza, em barra: fácil de comparar os pedaços.'},
  metricas:pizza.fatias.slice(0,3).map(f=>({rotulo:f.nome,valor:pctFmt(f.pct),nota:fmt(f.valor)+'/pedido',classe:f.nome==='Lucro'?'pos':''})),
  pontos:['Toca numa fatia da pizza para destacar. O maior pedaço é onde vale olhar primeiro.'],
  extraHTML:pizzaCustosHTML(rec.maiorLucro.melhor,'tela'),acento:'#0f766e'
 });

 slides.push({
  tipo:'tres-custos',kicker:'TRÊS CUSTOS QUE CONFUNDEM',titulo:'🧾 Imposto, entrega, contas, advogado, escondidos e 13º',
  subtitulo:'Em '+nomeAtual+', no canal '+melhorAtual.nome+', eles entram assim:',
  grande:fmt((melhorAtual.imposto||0)+(melhorAtual.entrega||0)+(melhorAtual.fixoPedido||0)+(melhorAtual.juridicoPedido||0)+(melhorAtual.ocultosPedido||0)+(melhorAtual.folhaPedido||0))+'/pedido',
  grandeNota:'somando imposto, entrega, contas do mês, advogado/processo, custos escondidos e provisão 13º/férias em cada pedido',
  visual:{tipo:'passos',itens:[
   {icone:'🧾',rotulo:'Imposto',valor:fmt(melhorAtual.imposto||0)+'/pedido',nota:'parte que vai para o governo'},
   {icone:'🛵',rotulo:'Entrega',valor:fmt(melhorAtual.entrega||0)+'/pedido',nota:'motoboy ou custo da plataforma'},
   {icone:'🏠',rotulo:'Contas do mês',valor:fmt(melhorAtual.fixoPedido||0)+'/pedido',nota:'aluguel, equipe, energia e outras'},
   {icone:'⚖️',rotulo:'Advogado/processo',valor:fmt(melhorAtual.juridicoPedido||0)+'/pedido',nota:'reserva mensal diluída nos pedidos'},
   {icone:'🕳️',rotulo:'Custos escondidos',valor:fmt(melhorAtual.ocultosPedido||0)+'/pedido',nota:'dono, perdas, equipamento, alvará e uniforme'},
   {icone:'🎄',rotulo:'13º/férias/encargos',valor:fmt(melhorAtual.folhaPedido||0)+'/pedido',nota:'provisão mensal da folha CLT'}
  ]},
  metricas:[],pontos:['Conta do mês dividida por poucos pedidos pesa muito. Com mais pedidos, ela pesa menos em cada um.'],acento:'#2563eb'
 });

 const pedidosHoje=melhorAtual.pedidos||0;
 let equilibrioAtual=Number(melhorAtual.equilibrio)||0;
 if(!equilibrioAtual&&canaisAtual&&melhorAtual===atual.direta&&typeof equilibrioDireta==='function'){
  try{equilibrioAtual=equilibrioDireta();}catch(e){equilibrioAtual=0;}
 }
 if(!equilibrioAtual&&melhorAtual.lucroAntesFixo>0){
  equilibrioAtual=Math.ceil(((melhorAtual.fixoPedido||0)*pedidosHoje+(melhorAtual.juridicoMes||0)+(melhorAtual.ocultosMensalMes||0)+(melhorAtual.folhaMes||0)+(melhorAtual.mensalidade||0))/(melhorAtual.contribuicaoPedido!==undefined?melhorAtual.contribuicaoPedido:melhorAtual.lucroAntesFixo));
 }
 const faltaPedidos=equilibrioAtual?Math.max(0,equilibrioAtual-pedidosHoje):0;
 slides.push({
  tipo:'equilibrio',kicker:'PONTO DE EQUILÍBRIO, SEM JARGÃO',titulo:'⚖️ Quantos pedidos para empatar?',
  subtitulo:'Empatar é vender o bastante para pagar tudo, sem sobrar e sem faltar.',
  grande:equilibrioAtual?equilibrioAtual+' pedidos/mês':'Não empata nesta conta',
  grandeNota:equilibrioAtual?(faltaPedidos?'Hoje são '+pedidosHoje+'. Faltam '+faltaPedidos+' pedidos por mês.':'Hoje são '+pedidosHoje+'. A conta já passa do empate.'):'Cada pedido perde antes mesmo das contas do mês. Precisa mudar preço ou custo.',
  visual:{tipo:'equilibrio',itens:[
   {rotulo:'Pedidos de hoje',atual:pedidosHoje,meta:equilibrioAtual||pedidosHoje,valor:pedidosHoje+' pedidos'},
   {rotulo:'Para empatar',atual:equilibrioAtual||0,meta:equilibrioAtual||pedidosHoje,valor:equilibrioAtual?equilibrioAtual+' pedidos':'não fecha'}
  ]},
  metricas:canaisAtual?[atual.a,atual.b].map(r=>({rotulo:r.nome+' empata com',valor:r.equilibrio?r.equilibrio+' pedidos':'não fecha',nota:'hoje: '+r.pedidos+' pedidos/mês',classe:r.equilibrio&&r.pedidos>=r.equilibrio?'pos':'neg'})):[{rotulo:'Pedidos do exemplo',valor:pedidosHoje+'/mês',nota:'mesma base nos 3 exemplos'}],
  pontos:['Depois do empate, cada pedido a mais começa a virar sobra — se o custo por pedido não subir junto.'],acento:'#d97706'
 });


 if(canaisAtual&&atual.promocoes){
  const testes=atual.promocoes, melhorPromo=[...testes].sort((x,y)=>(x.upliftNecessario||9999)-(y.upliftNecessario||9999))[0];
  const indicePromo=testes.indexOf(melhorPromo), nomePromo=indicePromo===0?atual.a.nome:atual.b.nome;
  slides.push({
   tipo:'promocao',kicker:'PROMOÇÃO SEM PREJUÍZO',titulo:'🎟️ Cupom só vale se trouxer pedido',
   subtitulo:melhorPromo.promo.nome+' em '+nomePromo+': selo '+melhorPromo.selo+'.',
   grande:melhorPromo.pedidosNecessarios?'+'+melhorPromo.extras+' pedidos/mês':'Não compensa',
   grandeNota:melhorPromo.pedidosNecessarios?'para empatar a contribuição atual · aumento de '+melhorPromo.upliftNecessario.toFixed(1).replace('.',',')+'%':'a contribuição por pedido zera ou fica negativa',
   visual:{tipo:'passos',itens:[
    {icone:melhorPromo.selo==='Seguro'?'🟢':melhorPromo.selo==='Apertado'?'🟡':'🔴',rotulo:'Selo da promoção',valor:melhorPromo.selo,nota:'no aumento esperado informado'},
    {icone:'🧾',rotulo:'Custo para a loja',valor:fmt(melhorPromo.promo.custoLoja),nota:'por pedido promocional'},
    {icone:'🛡️',rotulo:'Maior promoção segura',valor:melhorPromo.maxBrutoSeguro>0?fmt(melhorPromo.maxBrutoSeguro):'nenhuma',nota:'sem cair abaixo da sobra mínima'}
   ]},
   metricas:testes.map((t,i)=>({rotulo:i===0?atual.a.nome:atual.b.nome,valor:t.selo,nota:(t.pedidosNecessarios?'+'+t.extras+' pedidos/mês':'não compensa')+' · mês '+sinal(t.lucroMesPromo),classe:t.selo==='Prejuízo'?'neg':'pos'})),
   pontos:['Promoção que só dá desconto para quem já compraria não é crescimento. É sobra indo embora.'],acento:'#db2777'
  });
 }
 if(canaisAtual&&atual.metaPedidos){
  const m=atual.metaPedidos;
  slides.push({
   tipo:'meta-pedidos',kicker:'META DE PEDIDOS',titulo:'🎯 Quantos pedidos para sobrar '+fmt(m.sobraAlvo)+'?',
   subtitulo:'Depois de pagar produto, app, entrega, imposto, contas fixas de '+fmt(m.fixos)+'/mês, advogado/processo de '+fmt(m.juridicoMes||0)+'/mês, custos escondidos de '+fmt(m.ocultosMes||0)+'/mês e provisão 13º/férias de '+fmt(m.folhaMes||0)+'/mês.',
   grande:m.melhor?m.melhor.meta+' pedidos/mês':'Não fecha nesta conta',
   grandeNota:m.melhor?m.melhor.nome+' · '+m.melhor.porDia.toFixed(1).replace('.',',')+' pedidos por dia em '+m.dias+' dias':'preço ou custo por pedido precisa mudar',
   visual:{tipo:'equilibrio',itens:m.canais.map(c=>({rotulo:c.nome,atual:c.pedidosHoje,meta:c.meta||c.pedidosHoje,valor:c.meta?c.meta+' pedidos':'não fecha'}))},
   metricas:m.canais.map(c=>({rotulo:c.nome,valor:c.meta?c.meta+' pedidos':'não fecha',nota:'empatar: '+(c.equilibrio?c.equilibrio:'não fecha')+' · hoje: '+c.pedidosHoje,classe:c.meta?'pos':'neg'})),
   pontos:['Meta de pedidos mostra se o ritmo cabe na cozinha. Se não cabe, preço e custo precisam ajudar.'],acento:'#0284c7'
  });
 }

 const ranking=[...dados].sort((x,y)=>y.melhor.lucroMes-x.melhor.lucroMes);
 slides.push({
  tipo:'lucro',kicker:'COMPARANDO OS EXEMPLOS',titulo:'💰 Qual sobra mais por mês?',
  subtitulo:'Mesmos 600 pedidos. O que muda é preço, custo, imposto e contas de cada negócio.',
  grande:sinal(ranking[0].melhor.lucroMes)+'/mês',grandeNota:ranking[0].nome+' em '+ranking[0].melhor.nome,
  visual:{tipo:'ranking',itens:ranking.map(d=>({rotulo:iconesExemplos[d.chave]+' '+d.nome,valorNumerico:d.melhor.lucroMes,valor:sinal(d.melhor.lucroMes)+'/mês',nota:d.melhor.nome,classe:d.melhor.lucroMes>=0?'pos':'neg'}))},
  metricas:[],pontos:['Quem vende mais caro não é sempre quem sobra mais. O custo decide junto.'],acento:'#16a34a'
 });

 slides.push({
  tipo:'zero',kicker:'COMEÇAR PEQUENO',titulo:'🌱 Quanto custa testar em casa?',
  subtitulo:'Começar em casa pede menos dinheiro, mas tem limite de produção e precisa cuidar de licença e higiene.',
  grande:fmt(rec.menorCasa.comecar[0].totalMeio),grandeNota:'menor entrada em casa · '+rec.menorCasa.nome,
  metricas:dados.map(d=>({rotulo:d.nome+' em casa',valor:fmt(d.comecar[0].totalMeio),nota:'recuperar em '+meses(d.comecar[0].paybackMelhorCanal)+' se a sobra se repetir'})),
  pontos:['Recuperar o investimento é o tempo para a sobra pagar o dinheiro que entrou no começo.'],acento:'#0891b2'
 });

 const juridicoSlide=provisaoJuridicaCustos();
 slides.push({
  tipo:'juridico',kicker:'CUSTO QUE MUITA GENTE ESQUECE',titulo:'⚖️ E se der processo?',
  subtitulo:'Advogado e processo trabalhista não aparecem todo mês, mas quando aparecem podem comer a sobra de vários meses. Por isso a conta guarda uma reserva.',
  grande:fmt(juridicoSlide.totalMes)+'/mês',grandeNota:fmt(juridicoSlide.porPedido)+' por pedido · cenário '+juridicoSlide.cenarioNome,
  visual:{tipo:'passos',itens:[
   {icone:'👩‍⚖️',rotulo:'Advogado',valor:fmt(juridicoSlide.advogadoMes+juridicoSlide.consultaMes)+'/mês',nota:'plano mensal + consultas no ano'},
   {icone:'📄',rotulo:'Se der processo',valor:fmt(juridicoSlide.processoExposto),nota:'acordo, honorários, multa e FGTS/verbas expostos'},
   {icone:'🐷',rotulo:'Reserva diluída',valor:fmt(juridicoSlide.processoMes)+'/mês',nota:'chance de '+juridicoSlide.chanceAno+'% no ano, dividida por 12'}
  ]},
  metricas:[
   {rotulo:'Sem funcionário',valor:'risco menor',nota:'ainda existe cliente/fornecedor/aluguel'},
   {rotulo:'MEI/autônomo',valor:'risco médio',nota:'rotina e ordem direta podem virar discussão'},
   {rotulo:'CLT',valor:'risco maior',nota:'folha certa + reserva para imprevisto'}
  ],
  pontos:['Isto é simulação para não esquecer o custo. Não promete resultado jurídico: caso real pede advogado.'],acento:'#92400e'
 });

 const ocultosSlide=custosEscondidosCustos(num('preco')*num('itens')*num('custoProduto')/100,num('pedidos'));
 slides.push({
  tipo:'ocultos',kicker:'CUSTOS ESCONDIDOS · OS 5 QUE FALTAVAM',titulo:'🕳️ Lucro não é salário do dono',
  subtitulo:'Além do advogado, a conta agora guarda salário do dono, perdas, troca de equipamento, alvará/licenças e uniforme/exame/treinamento. Tudo editável na calculadora.',
  grande:fmt(ocultosSlide.totalMes)+'/mês',grandeNota:fmt(ocultosSlide.porPedido)+' por pedido em '+num('pedidos')+' pedidos/mês',
  visual:{tipo:'passos',itens:[
   {icone:'👤',rotulo:'Salário do dono',valor:fmt(ocultosSlide.prolaboreMes)+'/mês',nota:'pró-labore: lucro é depois de pagar o dono'},
   {icone:'🥀',rotulo:'Perdas e desperdício',valor:fmt(ocultosSlide.perdasPedido)+'/pedido',nota:ocultosSlide.perdasPct+'% do custo do produto'},
   {icone:'🧊',rotulo:'Troca de equipamento',valor:fmt(ocultosSlide.equipamentoMes)+'/mês',nota:fmt(ocultosSlide.equipamentoValor)+' guardados em '+ocultosSlide.equipamentoMeses+' meses'},
   {icone:'📋',rotulo:'Alvará e licenças',valor:fmt(ocultosSlide.alvaraMes)+'/mês',nota:'custo do ano dividido por 12'},
   {icone:'🦺',rotulo:'Uniforme, exame e treinamento',valor:fmt(ocultosSlide.uniformeMes)+'/mês',nota:ocultosSlide.pessoas+' pessoa(s) na simulação'}
  ]},
  metricas:[
   {rotulo:'Se zerar tudo',valor:'lucro sobe no papel',nota:'mas o custo continua existindo na vida real'},
   {rotulo:'Se já está nos fixos',valor:'zera um dos dois',nota:'para não contar duas vezes'}
  ],
  pontos:['Esquecer custo escondido não elimina o custo. Só faz o preço parecer certo até a conta chegar.'],acento:'#0e7490'
 });


 const folhaSlide=provisaoFolhaCustos();
 slides.push({
  tipo:'folha',kicker:'FOLHA CLT · NÃO É SÓ O SALÁRIO DO MÊS',titulo:'🎄 13º e férias chegam todo ano',
  subtitulo:'Quem tem funcionário guarda um pouco todo mês: 1/12 do 13º, 1/12 das férias com mais 1/3 e os encargos sobre essa reserva. Assim dezembro e as férias não quebram o caixa.',
  grande:fmt(folhaSlide.totalMes)+'/mês',grandeNota:fmt(folhaSlide.porPedido)+' por pedido · '+folhaSlide.funcionarios+' funcionário(s) × '+fmt(folhaSlide.salario),
  visual:{tipo:'passos',itens:[
   {icone:'🎄',rotulo:'13º',valor:fmt(folhaSlide.decimoMes)+'/mês',nota:'salário dividido por 12'},
   {icone:'🏖️',rotulo:'Férias + 1/3',valor:fmt(folhaSlide.feriasMes)+'/mês',nota:'salário × 4/3, dividido por 12'},
   {icone:'🧾',rotulo:'Encargos',valor:fmt(folhaSlide.encargosMes)+'/mês',nota:folhaSlide.encargosPct+'% sobre a provisão (padrão FGTS)'}
  ]},
  metricas:[
   {rotulo:'Sem duplicar',valor:'equipe sem 13º/férias',nota:'o campo Equipe fica só com salário + encargos do mês'},
   {rotulo:'Proporcional',valor:folhaSlide.meses+' meses',nota:'menos de 12 meses trabalhados guarda menos'}
  ],
  pontos:['Esquecer o 13º faz o lucro parecer maior até dezembro chegar.'],acento:'#be185d'
 });


 slides.push({
  tipo:'decisao',kicker:'DECISÃO FINAL',titulo:'✅ Antes de abrir, confere 3 coisas',
  subtitulo:'A conta ajuda a decidir, mas preço e custo reais mandam no resultado.',
  grande:rec.maiorLucro.nome,grandeNota:'maior sobra mensal nesta simulação · '+sinal(rec.maiorLucro.melhor.lucroMes)+'/mês em '+rec.maiorLucro.melhor.nome,
  visual:{tipo:'passos',itens:[
   {icone:'1️⃣',rotulo:'Olha a sobra',valor:'não só a venda',nota:'faturamento menos todos os custos'},
   {icone:'2️⃣',rotulo:'Confirma os custos',valor:'app, imposto, entrega, advogado, escondidos e 13º',nota:'contrato, contador, motoboy, reserva jurídica, os 5 escondidos e provisão da folha'},
   {icone:'3️⃣',rotulo:'Testa pequeno',valor:'mede pedidos reais',nota:'só cresce se sobrar depois das contas'}
  ]},
  metricas:[
   {rotulo:'Maior sobra',valor:sinal(rec.maiorLucro.melhor.lucroMes)+'/mês',nota:rec.maiorLucro.nome+' · '+rec.maiorLucro.melhor.nome,classe:'pos'},
   {rotulo:'Menor entrada',valor:fmt(rec.menorCasa.comecar[0].totalMeio),nota:rec.menorCasa.nome+' em casa'},
   {rotulo:'Melhor fatia',valor:pctFmt(rec.melhorMargem.melhor.margem),nota:rec.melhorMargem.nome+' · '+fraseDeCada100(rec.melhorMargem.melhor)}
  ],
  pontos:['Se a sobra some com um desconto pequeno, o preço ainda não está seguro.'],acento:'#b45309'
 });
 return slides;
}
function atualizarSlideOperacional(indice){
 const secao=document.getElementById('slides-custos-operacionais');
 if(!secao||!slidesOperacionaisAtuais.length)return;
 slideOperacionalAtual=Math.max(0,Math.min(slidesOperacionaisAtuais.length-1,indice));
 const trilha=secao.querySelector('[data-slides-trilha]');
 if(trilha){trilha.style.transition='';trilha.style.transform='translateX(-'+(slideOperacionalAtual*100)+'%)';}
 secao.querySelectorAll('[data-slide-operacional]').forEach((slide,i)=>{
  const ativo=i===slideOperacionalAtual;
  slide.classList.toggle('ativo',ativo);
  slide.setAttribute('aria-hidden',ativo?'false':'true');
  if('inert' in slide)slide.inert=!ativo;
  if(ativo){
   const pizza=slide.querySelector('.pizza-custos');
   if(pizza){
    pizza.classList.remove('animada');
    pizza.querySelectorAll('.pizza-svg circle[stroke]').forEach((circulo,j)=>{circulo.style.transitionDelay=(j*70)+'ms';});
    requestAnimationFrame(()=>requestAnimationFrame(()=>pizza.classList.add('animada')));
   }
  }
 });
 secao.querySelectorAll('[data-slide-ponto]').forEach((ponto,i)=>{
  ponto.classList.toggle('ativo',i===slideOperacionalAtual);
  ponto.setAttribute('aria-current',i===slideOperacionalAtual?'true':'false');
 });
 const contador=secao.querySelector('[data-slides-contador]');
 if(contador)contador.textContent=(slideOperacionalAtual+1)+' de '+slidesOperacionaisAtuais.length+' · '+slidesOperacionaisAtuais[slideOperacionalAtual].titulo;
 const progresso=secao.querySelector('[data-slides-progresso]');
 if(progresso)progresso.style.width=((slideOperacionalAtual+1)/slidesOperacionaisAtuais.length*100)+'%';
 const janelaAltura=secao.querySelector('[data-slides-janela]');
 const slideAtivo=secao.querySelectorAll('[data-slide-operacional]')[slideOperacionalAtual];
 if(janelaAltura&&slideAtivo&&slideAtivo.offsetHeight)janelaAltura.style.height=slideAtivo.offsetHeight+'px';
 const anterior=secao.querySelector('[data-slides-anterior]');
 const proximo=secao.querySelector('[data-slides-proximo]');
 if(anterior)anterior.disabled=slideOperacionalAtual===0;
 if(proximo)proximo.disabled=slideOperacionalAtual===slidesOperacionaisAtuais.length-1;
}
function visualSlideHTML(slide){
 const v=slide&&slide.visual;
 if(!v)return'';
 if(v.tipo==='fluxo'){
  return '<div class="slide-visual slide-fluxo" aria-label="Dinheiro que entra, sai e sobra">'+v.itens.map((item,i)=>
   (i?'<span class="slide-seta" aria-hidden="true">→</span>':'')+
   '<div class="slide-fluxo-card"><span class="slide-visual-icone" aria-hidden="true">'+escapar(item.icone)+'</span><small>'+escapar(item.rotulo)+'</small><b class="'+(item.classe||'')+'">'+escapar(item.valor)+'</b><em>'+escapar(item.nota)+'</em></div>'
  ).join('')+'</div>';
 }
 if(v.tipo==='barra'){
  const total=Math.max(1,v.total||100);
  return '<div class="slide-visual slide-barra-visual"><div class="slide-barra" role="img" aria-label="Barra de cada cem reais vendidos">'+
   v.segmentos.map(s=>'<i style="width:'+Math.max(0,s.valor/total*100)+'%;background:'+s.cor+'" title="'+escapar(s.rotulo)+': '+escapar(fmt(s.valor))+'"></i>').join('')+
   '</div><div class="slide-barra-legenda">'+v.segmentos.map(s=>'<span><i style="background:'+s.cor+'"></i><b>'+escapar(s.rotulo)+'</b> '+escapar(fmt(s.valor))+'</span>').join('')+
   '</div><p>'+escapar(v.legenda||'')+'</p></div>';
 }
 if(v.tipo==='margem'){
  const total=Math.max(1,v.total||100);
  const larguraCustos=Math.min(100,Math.max(0,v.custos/total*100));
  const larguraLucro=v.lucro>0?Math.min(100-larguraCustos,v.lucro/total*100):0;
  return '<div class="slide-visual slide-margem-visual"><div class="slide-margem-barra" role="img" aria-label="Barra mostrando custos e margem de lucro">'+
   '<i class="custos" style="width:'+larguraCustos+'%"></i>'+(larguraLucro?'<i class="sobra" style="width:'+larguraLucro+'%"></i>':'')+
   '</div><div class="slide-margem-rotulos"><span>🧾 Sai para operar<br><b>'+escapar(fmt(v.custos))+'</b></span><span class="'+(v.lucro>=0?'pos':'neg')+'">'+(v.lucro>=0?'💰 Sobrou':'⚠️ Faltou')+'<br><b>'+escapar(fmt(Math.abs(v.lucro)))+'</b></span></div>'+
   '<p>De cada R$ 100 vendidos, a parte verde é a margem.</p></div>';
 }
 if(v.tipo==='passos'){
  return '<div class="slide-visual slide-passos">'+v.itens.map(item=>
   '<div class="slide-passo"><span class="slide-visual-icone" aria-hidden="true">'+escapar(item.icone)+'</span><small>'+escapar(item.rotulo)+'</small><b>'+escapar(item.valor)+'</b><em>'+escapar(item.nota)+'</em></div>'
  ).join('')+'</div>';
 }
 if(v.tipo==='equilibrio'){
  return '<div class="slide-visual slide-equilibrio">'+v.itens.map(item=>{
   const pct=item.meta?Math.min(100,item.atual/item.meta*100):0;
   return '<div class="slide-equilibrio-linha"><span>'+escapar(item.rotulo)+'</span><div class="slide-equilibrio-trilho"><i style="width:'+pct+'%"></i></div><b>'+escapar(item.valor)+'</b></div>';
  }).join('')+'</div>';
 }
 if(v.tipo==='ranking'){
  const max=Math.max(1,...v.itens.map(item=>Math.abs(item.valorNumerico)));
  return '<div class="slide-visual slide-ranking">'+v.itens.map(item=>
   '<div class="slide-ranking-linha"><span>'+escapar(item.rotulo)+'<small>'+escapar(item.nota)+'</small></span><div class="slide-ranking-trilho"><i class="'+(item.classe||'')+'" style="width:'+Math.max(3,Math.abs(item.valorNumerico)/max*100)+'%"></i></div><b class="'+(item.classe||'')+'">'+escapar(item.valor)+'</b></div>'
  ).join('')+'</div>';
 }
 return'';
}
function renderSlidesOperacionais(dados,atual){
 const secao=document.getElementById('slides-custos-operacionais');
 if(!secao||secao.closest('[aria-hidden="true"]')||!dados)return null;
 if(document.fullscreenElement&&secao.contains(document.fullscreenElement)){
  slidesOperacionaisPendentes={dados,atual};
  return slidesOperacionaisAtuais;
 }
 slidesOperacionaisAtuais=montarSlidesOperacionais(dados,atual);
 const resumoEditado=document.querySelector('[data-resumo-slides-editados]');
 if(resumoEditado&&atual&&atual.a){
  const melhorAtual=[atual.a,atual.b,atual.direta].sort((x,y)=>y.lucroMes-x.lucroMes)[0];
  const sinalResumo=v=>(v<0?'− ':'')+fmt(Math.abs(v));
  const faturamentoEditado=melhorAtual.ticket*melhorAtual.pedidos;
  const custosEditados=melhorAtual.custoPedido*melhorAtual.pedidos;
  resumoEditado.innerHTML='<div class="kpi"><span>Entrou das vendas</span><b>'+fmt(faturamentoEditado)+'/mês</b><small>faturamento · '+atual.a.pedidos+' pedidos</small></div>'+
  '<div class="kpi"><span>Saiu para operar</span><b>− '+fmt(custosEditados)+'/mês</b><small>comida, app, entrega, imposto e contas</small></div>'+
  '<div class="kpi"><span>'+(melhorAtual.lucroMes>=0?'Sobrou':'Faltou')+'</span><b class="'+(melhorAtual.lucroMes>=0?'pos':'neg')+'">'+sinalResumo(melhorAtual.lucroMes)+'/mês</b><small>melhor canal: '+escapar(melhorAtual.nome)+'</small></div>'+
  '<div class="kpi"><span>De cada R$ 100 vendidos</span><b class="'+(melhorAtual.lucro>=0?'pos':'neg')+'">'+(melhorAtual.lucro>=0?'sobram ':'faltam ')+fmt(Math.abs(partesDeCada100(melhorAtual).lucro))+'</b><small>margem de '+pctFmt(melhorAtual.margem)+'</small></div>';
 }
 slideOperacionalAtual=Math.max(0,Math.min(slidesOperacionaisAtuais.length-1,slideOperacionalAtual));
 const metrica=m=>`<div class="slide-metrica"><span>${escapar(m.rotulo)}</span><b class="${m.classe||''}">${escapar(m.valor)}</b><small>${escapar(m.nota||'')}</small></div>`;
 secao.innerHTML=`<div class="slides-fechamento">
  <div class="slides-cabeca">
   <div><p class="slides-kicker">SLIDES PARA LEIGOS · UMA IDEIA POR TELA</p><h2>Vendeu muito. Sobrou quanto?</h2>
   <p>Faturamento, custo, margem e ponto de equilíbrio com desenho e dinheiro de verdade. Arraste no celular ou use as setas.</p></div>
   <div class="slides-acoes nao-imprimir">
    <a class="btn branco" href="custos-slides.html?v=20261221decimo1#slides-custos-operacionais" target="_blank" rel="noopener">↗ Abrir slides em nova aba</a>
    <button class="btn cinza" type="button" data-slides-tela-cheia>⛶ Tela cheia</button>
    <button class="btn amarelo" type="button" data-slides-pdf>⬇ Baixar PDF direto</button>
    <button class="btn teal" type="button" data-slides-png-atual>🖼 PNG deste slide</button>
    <button class="btn branco" type="button" data-slides-pngs>🖼 Ver ${slidesOperacionaisAtuais.length} imagens PNG</button>
    <button class="btn cinza" type="button" data-slides-imagens>ZIP (opcional)</button>
   </div>
  </div>
  <div class="slides-deck" data-slides-deck tabindex="0" role="region" aria-roledescription="carrossel" aria-label="Slides de custos operacionais e lucro">
   <div class="slides-janela" data-slides-janela><div class="slides-trilha" data-slides-trilha>
   ${slidesOperacionaisAtuais.map((slide,i)=>`<article class="slide-operacional slide-${slide.tipo}" data-slide-operacional style="--acento:${slide.acento}" aria-label="Slide ${i+1} de ${slidesOperacionaisAtuais.length}: ${escapar(slide.titulo)}">
    <div class="slide-conteudo">
     <p class="slide-kicker">${escapar(slide.kicker)}</p>
     <h3>${escapar(slide.titulo)}</h3>
     <p class="slide-subtitulo">${escapar(slide.subtitulo)}</p>
     <div class="slide-grande">${escapar(slide.grande)}<small>${escapar(slide.grandeNota)}</small></div>
     ${visualSlideHTML(slide)}
     ${slide.metricas&&slide.metricas.length?`<div class="slide-metricas">${slide.metricas.map(metrica).join('')}</div>`:''}
     ${slide.extraHTML||''}
     <ul class="slide-pontos">${slide.pontos.map(p=>`<li>${escapar(p)}</li>`).join('')}</ul>
    </div>
    <span class="slide-numero">${i+1}/${slidesOperacionaisAtuais.length}</span>
   </article>`).join('')}
   </div></div>
   <div class="slides-controles nao-imprimir">
    <button type="button" data-slides-anterior aria-label="Slide anterior">← Anterior</button>
    <div class="slides-meio"><div class="slides-progresso-fundo"><i data-slides-progresso></i></div><span data-slides-contador aria-live="polite"></span>
    <div class="slides-pontos">${slidesOperacionaisAtuais.map((slide,i)=>`<button type="button" data-slide-ponto="${i}" aria-label="Ir para o slide ${i+1}: ${escapar(slide.titulo)}"></button>`).join('')}</div></div>
    <button type="button" data-slides-proximo aria-label="Próximo slide">Próximo →</button>
   </div>
   <p class="slides-status nao-imprimir" data-slides-status aria-live="polite"></p>
   <div class="slides-downloads nao-imprimir" data-slides-downloads hidden></div>
  </div>
 </div>`;
 const status=secao.querySelector('[data-slides-status]');
 const deck=secao.querySelector('[data-slides-deck]');
 secao.querySelector('[data-slides-anterior]').onclick=()=>atualizarSlideOperacional(slideOperacionalAtual-1);
 secao.querySelector('[data-slides-proximo]').onclick=()=>atualizarSlideOperacional(slideOperacionalAtual+1);
 secao.querySelectorAll('[data-slide-ponto]').forEach(ponto=>{ponto.onclick=()=>atualizarSlideOperacional(+ponto.dataset.slidePonto);});
 deck.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'){e.preventDefault();atualizarSlideOperacional(slideOperacionalAtual-1);}
  if(e.key==='ArrowRight'){e.preventDefault();atualizarSlideOperacional(slideOperacionalAtual+1);}
  if(e.key==='Home'){e.preventDefault();atualizarSlideOperacional(0);}
  if(e.key==='End'){e.preventDefault();atualizarSlideOperacional(slidesOperacionaisAtuais.length-1);}
 });
 const janela=secao.querySelector('[data-slides-janela]');
 const trilha=secao.querySelector('[data-slides-trilha]');
 let arrasto=null;
 janela.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  arrasto={id:e.pointerId,x:e.clientX,y:e.clientY,tempo:Date.now(),dx:0};
  janela.setPointerCapture(e.pointerId);
  trilha.style.transition='none';
 });
 janela.addEventListener('pointermove',e=>{
  if(!arrasto||e.pointerId!==arrasto.id)return;
  arrasto.dx=e.clientX-arrasto.x;
  const dy=e.clientY-arrasto.y;
  if(Math.abs(arrasto.dx)>Math.abs(dy))e.preventDefault();
  trilha.style.transform='translateX(calc(-'+(slideOperacionalAtual*100)+'% + '+arrasto.dx+'px))';
 });
 const terminarArrasto=e=>{
  if(!arrasto||e.pointerId!==arrasto.id)return;
  const dx=arrasto.dx, tempo=Math.max(1,Date.now()-arrasto.tempo);
  arrasto=null;
  if(dx<-55||(dx<-25&&tempo<260))atualizarSlideOperacional(slideOperacionalAtual+1);
  else if(dx>55||(dx>25&&tempo<260))atualizarSlideOperacional(slideOperacionalAtual-1);
  else atualizarSlideOperacional(slideOperacionalAtual);
 };
 janela.addEventListener('pointerup',terminarArrasto);
 janela.addEventListener('pointercancel',terminarArrasto);
 secao.querySelectorAll('.pizza-custos').forEach(pizza=>{
  const circulos=[...pizza.querySelectorAll('.pizza-svg circle[stroke]')];
  const legendas=[...pizza.querySelectorAll('.pizza-legenda li')];
  const destacar=indice=>{
   const jaDestacado=pizza.dataset.fatiaDestacada===String(indice);
   pizza.dataset.fatiaDestacada=jaDestacado?'':String(indice);
   circulos.forEach((circulo,i)=>{
    circulo.classList.toggle('fatia-destacada',!jaDestacado&&i===indice);
    circulo.classList.toggle('fatia-apagada',!jaDestacado&&i!==indice);
   });
   legendas.forEach((legenda,i)=>{
    legenda.classList.toggle('fatia-destacada',!jaDestacado&&i===indice);
    legenda.classList.toggle('fatia-apagada',!jaDestacado&&i!==indice);
   });
  };
  circulos.forEach((circulo,i)=>{circulo.style.cursor='pointer';circulo.addEventListener('click',()=>destacar(i));});
  legendas.forEach((legenda,i)=>{legenda.style.cursor='pointer';legenda.title='Tocar para destacar esta fatia';legenda.addEventListener('click',()=>destacar(i));});
 });
 secao.querySelector('[data-slides-tela-cheia]').onclick=async()=>{
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else if(deck.requestFullscreen)await deck.requestFullscreen();
   else status.textContent='Tela cheia não está disponível neste navegador. Os slides continuam navegáveis aqui.';
  }catch(e){status.textContent='Não consegui abrir tela cheia neste aparelho. Os slides continuam navegáveis aqui.';}
 };
 secao.querySelector('[data-slides-pdf]').onclick=()=>baixarPdfSlidesOperacionais(status);
 secao.querySelector('[data-slides-png-atual]').onclick=()=>baixarPngSlideAtual(status);
 secao.querySelector('[data-slides-pngs]').onclick=()=>mostrarPngsSlidesOperacionais(status);
 secao.querySelector('[data-slides-imagens]').onclick=()=>baixarImagensSlidesOperacionais(status);
 atualizarSlideOperacional(slideOperacionalAtual);
 if(typeof requestAnimationFrame!=='undefined')requestAnimationFrame(()=>atualizarSlideOperacional(slideOperacionalAtual));
 return slidesOperacionaisAtuais;
}
function tamanhoArquivoSlides(bytes){
 if(bytes<1024)return bytes+' B';
 if(bytes<1024*1024)return Math.round(bytes/1024)+' KB';
 return (bytes/1024/1024).toFixed(1).replace('.',',')+' MB';
}
function nomeArquivoSlide(slide,indice,extensao){
 const slug=String(slide&&slide.titulo||'slide').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'slide';
 return 'slide-'+String(indice+1).padStart(2,'0')+'-'+slug+'.'+extensao;
}
let urlsDownloadsSlides=[];
function limparUrlsDownloadsSlides(){
 urlsDownloadsSlides.forEach(url=>{try{URL.revokeObjectURL(url);}catch(e){}});
 urlsDownloadsSlides=[];
}
function mostrarLinkReservaSlides(blob,nome,rotulo,descricao){
 const caixa=document.querySelector('[data-slides-downloads]');
 if(!caixa)return null;
 const url=URL.createObjectURL(blob);
 urlsDownloadsSlides.push(url);
 caixa.hidden=false;
 caixa.innerHTML='<div class="slides-download-pronto"><b>'+escapar(rotulo)+'</b><span>'+escapar(descricao||'Se o download não começar sozinho, toca no botão abaixo.')+'</span>'+
  '<div class="slides-download-acoes"><a class="btn amarelo" href="'+url+'" download="'+escapar(nome)+'">⬇ Baixar '+escapar(nome)+' ('+tamanhoArquivoSlides(blob.size)+')</a>'+
  '<a class="btn branco" href="'+url+'" target="_blank" rel="noopener">↗ Abrir em nova aba</a></div>'+
  '<small>No celular: depois de abrir, usa Baixar/Salvar do navegador. O link fica válido nesta aba.</small></div>';
 caixa.scrollIntoView({behavior:'smooth',block:'nearest'});
 return url;
}
function baixarBlobSlides(blob,nome,rotulo){
 const url=mostrarLinkReservaSlides(blob,nome,rotulo||'Arquivo pronto');
 const a=document.createElement('a');
 a.href=url||URL.createObjectURL(blob);
 a.download=nome;
 a.rel='noopener';
 document.body.appendChild(a);
 a.click();
 setTimeout(()=>a.remove(),4000);
 return url;
}
function canvasParaBlobSlides(canvas,tipo,qualidade){
 return new Promise((resolve,reject)=>{
  if(canvas.toBlob)canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('imagem não gerada')),tipo,qualidade);
  else{
   try{
    const partes=canvas.toDataURL(tipo,qualidade).split(',');
    const binario=atob(partes[1]);const bytes=new Uint8Array(binario.length);
    for(let i=0;i<binario.length;i++)bytes[i]=binario.charCodeAt(i);
    resolve(new Blob([bytes],{type:tipo}));
   }catch(e){reject(e);}
  }
 });
}
function criarPdfSlidesDeJpegs(imagens){
 const codificador=new TextEncoder();
 const partes=[];let tamanho=0;const deslocamentos=[];
 const adicionar=parte=>{
  const bytes=typeof parte==='string'?codificador.encode(parte):parte;
  partes.push(bytes);tamanho+=bytes.length;
 };
 const objeto=(numero,conteudo)=>{
  deslocamentos[numero]=tamanho;
  adicionar(numero+' 0 obj\n');
  if(Array.isArray(conteudo))conteudo.forEach(adicionar);else adicionar(conteudo);
  adicionar('\nendobj\n');
 };
 const totalObjetos=2+imagens.length*3;
 adicionar('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
 objeto(1,'<< /Type /Catalog /Pages 2 0 R >>');
 const paginas=imagens.map((_,i)=>(3+i*3)+' 0 R').join(' ');
 objeto(2,'<< /Type /Pages /Kids ['+paginas+'] /Count '+imagens.length+' >>');
 imagens.forEach((imagem,i)=>{
  const pagina=3+i*3,conteudo=pagina+1,objetoImagem=pagina+2;
  objeto(pagina,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 960 540] /Resources << /XObject << /Im'+i+' '+objetoImagem+' 0 R >> >> /Contents '+conteudo+' 0 R >>');
  const fluxo='q\n960 0 0 540 0 0 cm\n/Im'+i+' Do\nQ\n';
  objeto(conteudo,'<< /Length '+codificador.encode(fluxo).length+' >>\nstream\n'+fluxo+'endstream');
  objeto(objetoImagem,['<< /Type /XObject /Subtype /Image /Width '+imagem.largura+' /Height '+imagem.altura+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+imagem.bytes.length+' >>\nstream\n',imagem.bytes,'\nendstream']);
 });
 const inicioXref=tamanho;
 adicionar('xref\n0 '+(totalObjetos+1)+'\n0000000000 65535 f \n');
 for(let i=1;i<=totalObjetos;i++)adicionar(String(deslocamentos[i]).padStart(10,'0')+' 00000 n \n');
 adicionar('trailer\n<< /Size '+(totalObjetos+1)+' /Root 1 0 R >>\nstartxref\n'+inicioXref+'\n%%EOF\n');
 return new Blob(partes,{type:'application/pdf'});
}
async function gerarImagensSlides(tipo,qualidade,status,rotulo){
 const arquivos=[];
 for(let i=0;i<slidesOperacionaisAtuais.length;i++){
  if(status)status.textContent='Gerando '+rotulo+' '+(i+1)+' de '+slidesOperacionaisAtuais.length+'...';
  const slide=slidesOperacionaisAtuais[i];
  const canvas=desenharSlideOperacional(slide,i,slidesOperacionaisAtuais.length);
  const blob=await canvasParaBlobSlides(canvas,tipo,qualidade);
  arquivos.push({slide,indice:i,blob,bytes:new Uint8Array(await blob.arrayBuffer()),largura:canvas.width,altura:canvas.height});
  await new Promise(resolve=>setTimeout(resolve,0));
 }
 return arquivos;
}
async function baixarPdfSlidesOperacionais(status){
 if(!slidesOperacionaisAtuais.length)return;
 try{
  limparUrlsDownloadsSlides();
  if(status)status.textContent='Gerando PDF direto com '+slidesOperacionaisAtuais.length+' slides, sem ZIP...';
  const imagens=await gerarImagensSlides('image/jpeg',.88,status,'PDF, slide');
  const pdf=criarPdfSlidesDeJpegs(imagens);
  baixarBlobSlides(pdf,'slides-custos-operacionais.pdf','PDF pronto, sem ZIP');
  if(status)status.textContent='PDF direto gerado ('+tamanhoArquivoSlides(pdf.size)+'). Se não baixou sozinho, toca em Baixar abaixo.';
 }catch(e){
  if(status)status.textContent='Não consegui gerar o PDF neste navegador. Usa “Ver imagens PNG” e baixa uma por uma.';
 }
}
async function baixarPngSlideAtual(status){
 if(!slidesOperacionaisAtuais.length)return;
 try{
  limparUrlsDownloadsSlides();
  const indice=slideOperacionalAtual,slide=slidesOperacionaisAtuais[indice];
  if(status)status.textContent='Gerando PNG do slide '+(indice+1)+'...';
  const canvas=desenharSlideOperacional(slide,indice,slidesOperacionaisAtuais.length);
  const blob=await canvasParaBlobSlides(canvas,'image/png');
  baixarBlobSlides(blob,nomeArquivoSlide(slide,indice,'png'),'PNG deste slide pronto');
  if(status)status.textContent='PNG do slide '+(indice+1)+' gerado ('+tamanhoArquivoSlides(blob.size)+'), sem ZIP.';
 }catch(e){
  if(status)status.textContent='Não consegui gerar este PNG neste navegador. Tenta o PDF direto.';
 }
}
async function mostrarPngsSlidesOperacionais(status){
 if(!slidesOperacionaisAtuais.length)return;
 try{
  limparUrlsDownloadsSlides();
  if(status)status.textContent='Gerando as '+slidesOperacionaisAtuais.length+' imagens PNG, sem ZIP...';
  const arquivos=await gerarImagensSlides('image/png',undefined,status,'imagem');
  const caixa=document.querySelector('[data-slides-downloads]');
  if(!caixa)return;
  caixa.hidden=false;
  caixa.innerHTML='<div class="slides-download-pronto"><b>'+arquivos.length+' imagens PNG prontas, sem ZIP</b><span>Toca em cada imagem para baixar uma por uma. No Android, baixar várias de uma vez pode ser bloqueado.</span><div class="slides-png-lista">'+
   arquivos.map(arquivo=>{
    const url=URL.createObjectURL(arquivo.blob);urlsDownloadsSlides.push(url);
    const nome=nomeArquivoSlide(arquivo.slide,arquivo.indice,'png');
    return '<a class="slides-png-item" href="'+url+'" download="'+escapar(nome)+'"><img src="'+url+'" alt="Slide '+(arquivo.indice+1)+': '+escapar(arquivo.slide.titulo)+'"><b>⬇ '+(arquivo.indice+1)+'. '+escapar(arquivo.slide.titulo)+'</b><small>'+escapar(nome)+' · '+tamanhoArquivoSlides(arquivo.blob.size)+'</small></a>';
   }).join('')+'</div><small>Se tocar e só abrir a imagem, segura o dedo nela e escolhe Baixar/Salvar imagem.</small></div>';
  caixa.scrollIntoView({behavior:'smooth',block:'start'});
  if(status)status.textContent=arquivos.length+' PNGs prontos abaixo, sem ZIP. Toca em cada um para baixar.';
 }catch(e){
  if(status)status.textContent='Não consegui gerar as imagens neste navegador. Tenta o PDF direto.';
 }
}
function quebrarTextoSlide(ctx,texto,larguraMaxima){
 const palavras=String(texto||'').split(/\s+/).filter(Boolean);
 const linhas=[];
 let linha='';
 palavras.forEach(palavra=>{
  const teste=linha?linha+' '+palavra:palavra;
  if(ctx.measureText(teste).width>larguraMaxima&&linha){linhas.push(linha);linha=palavra;}
  else linha=teste;
 });
 if(linha)linhas.push(linha);
 return linhas;
}
function desenharTextoSlide(ctx,texto,x,y,larguraMaxima,alturaLinha,maxLinhas){
 const linhas=quebrarTextoSlide(ctx,texto,larguraMaxima).slice(0,maxLinhas||99);
 linhas.forEach((linha,i)=>ctx.fillText(linha,x,y+i*alturaLinha));
 return y+linhas.length*alturaLinha;
}
function retanguloArredondadoSlide(ctx,x,y,largura,altura,raio){
 ctx.beginPath();
 ctx.moveTo(x+raio,y);
 ctx.arcTo(x+largura,y,x+largura,y+altura,raio);
 ctx.arcTo(x+largura,y+altura,x,y+altura,raio);
 ctx.arcTo(x,y+altura,x,y,raio);
 ctx.arcTo(x,y,x+largura,y,raio);
 ctx.closePath();
}
function desenharTextoCentradoSlide(ctx,texto,centroX,y,larguraMaxima,tamanhoInicial,peso,maxLinhas){
 let tamanho=tamanhoInicial;
 const definir=()=>{ctx.font=peso+' '+tamanho+'px system-ui, sans-serif';};
 definir();
 let linhas=quebrarTextoSlide(ctx,texto,larguraMaxima);
 while((linhas.length>(maxLinhas||2)||linhas.some(l=>ctx.measureText(l).width>larguraMaxima))&&tamanho>15){
  tamanho-=2;definir();linhas=quebrarTextoSlide(ctx,texto,larguraMaxima);
 }
 ctx.textAlign='center';
 linhas.slice(0,maxLinhas||2).forEach((linha,i)=>ctx.fillText(linha,centroX,y+i*(tamanho+5)));
 ctx.textAlign='left';
 return y+Math.min(linhas.length,maxLinhas||2)*(tamanho+5);
}
function desenharVisualSlide(ctx,slide,x,y,largura,alturaAlvo){
 const v=slide&&slide.visual;
 if(!v)return 0;
 const cartao=(cx,cy,cw,ch)=>{
  ctx.fillStyle='rgba(255,255,255,.09)';
  retanguloArredondadoSlide(ctx,cx,cy,cw,ch,24);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=2;ctx.stroke();
 };
 if(v.tipo==='fluxo'||v.tipo==='passos'){
  const itens=v.itens.slice(0,3), seta=v.tipo==='fluxo'?54:22;
  const cw=(largura-seta*(itens.length-1))/itens.length, ch=alturaAlvo||224, compacto=ch<200;
  itens.forEach((item,i)=>{
   const cx=x+i*(cw+seta), centro=cx+cw/2;
   cartao(cx,y,cw,ch);
   ctx.textAlign='center';
   ctx.font=(compacto?'44px':'54px')+' system-ui, sans-serif';ctx.fillText(item.icone,centro,y+(compacto?50:62));
   ctx.textAlign='left';
   ctx.fillStyle='#cbd5e1';
   desenharTextoCentradoSlide(ctx,item.rotulo,centro,y+(compacto?86:102),cw-44,25,'800',1);
   ctx.fillStyle=item.classe==='neg'?'#fca5a5':(item.classe==='pos'?'#86efac':'#ffffff');
   desenharTextoCentradoSlide(ctx,item.valor,centro,y+(compacto?128:150),cw-44,compacto?36:42,'900',2);
   ctx.fillStyle='#cbd5e1';
   desenharTextoCentradoSlide(ctx,item.nota,centro,y+(compacto?162:196),cw-44,22,'400',2);
   if(v.tipo==='fluxo'&&i<itens.length-1){
    ctx.fillStyle=slide.acento;ctx.font='900 46px system-ui, sans-serif';ctx.textAlign='center';
    ctx.fillText('→',cx+cw+seta/2,y+ch/2+16);ctx.textAlign='left';
   }
  });
  return ch;
 }
 if(v.tipo==='barra'){
  const total=Math.max(1,v.total||100);let cx=x;
  ctx.save();
  retanguloArredondadoSlide(ctx,x,y,largura,66,33);ctx.clip();
  v.segmentos.forEach(s=>{
   const w=largura*Math.max(0,s.valor/total);
   ctx.fillStyle=s.cor;ctx.fillRect(cx,y,Math.max(0,w),66);cx+=w;
  });
  ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=2;
  retanguloArredondadoSlide(ctx,x,y,largura,66,33);ctx.stroke();
  const colunas=3,cw=largura/colunas;
  v.segmentos.slice(0,6).forEach((s,i)=>{
   const lx=x+(i%colunas)*cw,ly=y+104+Math.floor(i/colunas)*44;
   ctx.fillStyle=s.cor;ctx.beginPath();ctx.arc(lx+10,ly-7,9,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#e2e8f0';ctx.font='700 22px system-ui, sans-serif';
   desenharTextoSlide(ctx,s.rotulo+' '+fmt(s.valor),lx+28,ly,cw-40,25,2);
  });
  return 196;
 }
 if(v.tipo==='margem'){
  const total=Math.max(1,v.total||100);
  const larguraCustos=largura*Math.min(1,Math.max(0,v.custos/total));
  const larguraLucro=v.lucro>0?largura*Math.min(1-larguraCustos/largura,v.lucro/total):0;
  ctx.fillStyle='rgba(255,255,255,.14)';
  retanguloArredondadoSlide(ctx,x,y,largura,62,31);ctx.fill();
  ctx.save();retanguloArredondadoSlide(ctx,x,y,largura,62,31);ctx.clip();
  ctx.fillStyle='#64748b';ctx.fillRect(x,y,larguraCustos,62);
  if(larguraLucro){ctx.fillStyle='#16a34a';ctx.fillRect(x+larguraCustos,y,larguraLucro,62);}
  ctx.restore();
  ctx.fillStyle='#e2e8f0';ctx.font='800 23px system-ui, sans-serif';
  ctx.fillText('🧾 Sai para operar: '+fmt(v.custos),x,y+104);
  ctx.fillStyle=v.lucro>=0?'#86efac':'#fca5a5';ctx.font='900 25px system-ui, sans-serif';
  const texto=(v.lucro>=0?'💰 Sobrou: ':'⚠️ Faltou: ')+fmt(Math.abs(v.lucro));
  ctx.fillText(texto,x+largura-ctx.measureText(texto).width,y+104);
  ctx.fillStyle='#cbd5e1';ctx.font='400 20px system-ui, sans-serif';
  ctx.fillText('De cada R$ 100 vendidos, a parte verde é a margem.',x,y+140);
  return 150;
 }
 if(v.tipo==='equilibrio'||v.tipo==='ranking'){
  const itens=v.itens.slice(0,3);
  const max=v.tipo==='ranking'?Math.max(1,...itens.map(item=>Math.abs(item.valorNumerico))):0;
  itens.forEach((item,i)=>{
   const ly=y+i*66;
   ctx.fillStyle='#e2e8f0';ctx.font='800 21px system-ui, sans-serif';
   desenharTextoSlide(ctx,item.rotulo,x,ly+25,330,24,1);
   const trilhoX=x+350,trilhoW=largura-650;
   ctx.fillStyle='rgba(255,255,255,.14)';
   retanguloArredondadoSlide(ctx,trilhoX,ly,trilhoW,38,19);ctx.fill();
   const pct=v.tipo==='ranking'?Math.abs(item.valorNumerico)/max:(item.meta?Math.min(1,item.atual/item.meta):0);
   ctx.fillStyle=item.classe==='neg'?'#f87171':(item.classe==='pos'?'#22c55e':slide.acento);
   if(pct>0){retanguloArredondadoSlide(ctx,trilhoX,ly,Math.max(24,trilhoW*pct),38,19);ctx.fill();}
   ctx.fillStyle=item.classe==='neg'?'#fca5a5':(item.classe==='pos'?'#86efac':'#ffffff');
   ctx.font='900 23px system-ui, sans-serif';
   desenharTextoSlide(ctx,item.valor,trilhoX+trilhoW+24,ly+25,270,27,1);
  });
  return itens.length*66;
 }
 return 0;
}
function desenharSlideOperacional(slide,indice,total){
 const canvas=document.createElement('canvas');
 canvas.width=1600;canvas.height=900;
 const ctx=canvas.getContext('2d');
 const fundo=ctx.createLinearGradient(0,0,1600,900);
 fundo.addColorStop(0,'#111827');fundo.addColorStop(.58,'#17202e');fundo.addColorStop(1,'#0f172a');
 ctx.fillStyle=fundo;ctx.fillRect(0,0,1600,900);
 ctx.globalAlpha=.20;ctx.fillStyle=slide.acento;
 ctx.beginPath();ctx.arc(1450,70,330,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.arc(90,900,260,0,Math.PI*2);ctx.fill();
 ctx.globalAlpha=1;
 ctx.fillStyle=slide.acento;ctx.fillRect(0,0,1600,16);
 ctx.textBaseline='alphabetic';ctx.textAlign='left';
 ctx.fillStyle=slide.acento;ctx.font='800 24px system-ui, sans-serif';
 ctx.fillText(slide.kicker,84,68);
 const metricas=(slide.metricas||[]).slice(0,3);
 const denso=!!(slide.visual&&metricas.length);
 ctx.fillStyle='#ffffff';ctx.font='900 '+(denso?'56px':'66px')+' system-ui, sans-serif';
 let y=desenharTextoSlide(ctx,slide.titulo,84,denso?128:140,1400,denso?60:72,2);
 ctx.fillStyle='#cbd5e1';ctx.font='400 '+(denso?'26px':'30px')+' system-ui, sans-serif';
 y=desenharTextoSlide(ctx,slide.subtitulo,84,y+6,1400,denso?32:38,2);
 ctx.fillStyle='#ffffff';ctx.font='900 '+(denso?'60px':'76px')+' system-ui, sans-serif';
 ctx.fillText(slide.grande,84,y+(denso?58:76));
 ctx.fillStyle='#e2e8f0';ctx.font='700 '+(denso?'23px':'26px')+' system-ui, sans-serif';
 y=desenharTextoSlide(ctx,slide.grandeNota,84,y+(denso?92:118),1400,denso?28:32,2);
 y+=denso?10:18;
 const alturaVisual=desenharVisualSlide(ctx,slide,84,y,1432,denso?176:224);
 if(alturaVisual)y+=alturaVisual+(denso?14:24);
 if(metricas.length){
  const colunas=metricas.length;
  const larguraCard=(1432-(colunas-1)*22)/colunas;
  const alturaCard=denso?132:158;
  const inicioMetricas=y;
  metricas.forEach((m,i)=>{
   const cx=84+i*(larguraCard+22);
   ctx.fillStyle='rgba(255,255,255,.09)';
   retanguloArredondadoSlide(ctx,cx,inicioMetricas,larguraCard,alturaCard,24);ctx.fill();
   ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=2;ctx.stroke();
   ctx.fillStyle='#cbd5e1';ctx.font='800 22px system-ui, sans-serif';
   desenharTextoSlide(ctx,m.rotulo,cx+24,inicioMetricas+(denso?32:38),larguraCard-48,25,1);
   ctx.fillStyle=m.classe==='neg'?'#fca5a5':(m.classe==='pos'?'#86efac':'#ffffff');
   ctx.font='900 '+(larguraCard<430?'36px':'44px')+' system-ui, sans-serif';
   desenharTextoSlide(ctx,m.valor,cx+24,inicioMetricas+(denso?76:90),larguraCard-48,46,1);
   ctx.fillStyle='#cbd5e1';ctx.font='400 21px system-ui, sans-serif';
   desenharTextoSlide(ctx,m.nota,cx+24,inicioMetricas+(denso?106:124),larguraCard-48,24,2);
  });
  y=inicioMetricas+alturaCard+20;
 }
 const pontoFinal=(slide.pontos||[])[0];
 if(pontoFinal){
  const caixaY=Math.min(Math.max(y+6,716),724);
  ctx.fillStyle='rgba(255,255,255,.08)';
  retanguloArredondadoSlide(ctx,84,caixaY,1432,104,24);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle=slide.acento;ctx.beginPath();ctx.arc(124,caixaY+52,9,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#e2e8f0';ctx.font='600 26px system-ui, sans-serif';
  desenharTextoSlide(ctx,pontoFinal,156,caixaY+46,1310,33,2);
 }
 ctx.fillStyle='rgba(255,255,255,.72)';ctx.font='700 20px system-ui, sans-serif';
 ctx.fillText('Custos do Delivery · explicado para leigos',84,862);
 const numero=(indice+1)+'/'+total;
 ctx.fillText(numero,1516-ctx.measureText(numero).width,862);
 return canvas;
}
const TABELA_CRC32_SLIDES=(()=>{const tabela=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;tabela[n]=c>>>0;}return tabela;})();
function crc32Bytes(bytes){
 let crc=0xffffffff;
 for(let i=0;i<bytes.length;i++)crc=TABELA_CRC32_SLIDES[(crc^bytes[i])&0xff]^(crc>>>8);
 return (crc^0xffffffff)>>>0;
}
function criarZipStore(arquivos){
 const codificador=new TextEncoder();
 const partes=[],central=[];
 let deslocamento=0;
 arquivos.forEach(arquivo=>{
  const nome=codificador.encode(arquivo.nome);
  const dados=arquivo.bytes;
  const crc=crc32Bytes(dados);
  const cabecalho=new DataView(new ArrayBuffer(30));
  cabecalho.setUint32(0,0x04034b50,true);cabecalho.setUint16(4,20,true);cabecalho.setUint16(6,0x0800,true);
  cabecalho.setUint16(8,0,true);cabecalho.setUint16(10,0,true);cabecalho.setUint16(12,0x21,true);
  cabecalho.setUint32(14,crc,true);cabecalho.setUint32(18,dados.length,true);cabecalho.setUint32(22,dados.length,true);
  cabecalho.setUint16(26,nome.length,true);cabecalho.setUint16(28,0,true);
  partes.push(new Uint8Array(cabecalho.buffer),nome,dados);
  const diretorio=new DataView(new ArrayBuffer(46));
  diretorio.setUint32(0,0x02014b50,true);diretorio.setUint16(4,20,true);diretorio.setUint16(6,20,true);
  diretorio.setUint16(8,0x0800,true);diretorio.setUint16(10,0,true);diretorio.setUint16(12,0,true);diretorio.setUint16(14,0x21,true);
  diretorio.setUint32(16,crc,true);diretorio.setUint32(20,dados.length,true);diretorio.setUint32(24,dados.length,true);
  diretorio.setUint16(28,nome.length,true);diretorio.setUint32(42,deslocamento,true);
  central.push(new Uint8Array(diretorio.buffer),nome);
  deslocamento+=30+nome.length+dados.length;
 });
 const tamanhoCentral=central.reduce((t,parte)=>t+parte.length,0);
 const fim=new DataView(new ArrayBuffer(22));
 fim.setUint32(0,0x06054b50,true);fim.setUint16(8,arquivos.length,true);fim.setUint16(10,arquivos.length,true);
 fim.setUint32(12,tamanhoCentral,true);fim.setUint32(16,deslocamento,true);
 return new Blob([...partes,...central,new Uint8Array(fim.buffer)],{type:'application/zip'});
}
async function baixarImagensSlidesOperacionais(status){
 if(!slidesOperacionaisAtuais.length)return;
 try{
  limparUrlsDownloadsSlides();
  if(status)status.textContent='Gerando ZIP opcional com '+slidesOperacionaisAtuais.length+' imagens PNG...';
  const imagens=await gerarImagensSlides('image/png',undefined,status,'imagem');
  const arquivos=imagens.map(arquivo=>({nome:nomeArquivoSlide(arquivo.slide,arquivo.indice,'png'),bytes:arquivo.bytes}));
  const zip=criarZipStore(arquivos);
  baixarBlobSlides(zip,'slides-custos-operacionais-png.zip','ZIP opcional pronto');
  if(status)status.textContent='ZIP opcional gerado ('+tamanhoArquivoSlides(zip.size)+'). Se der problema, usa PDF direto ou PNG individual.';
 }catch(e){
  if(status)status.textContent='Não consegui gerar o ZIP. Usa o PDF direto ou as imagens PNG individuais.';
 }
}

function renderExtras(a,b){
 renderCardapio();
 const motoboy=renderMotoboy(a,b);
 const promocoes=renderPromocao(a,b);
 const comecarZero=renderComecarZero(a,b);
 const direta=renderDireta(a,b);
 renderTransicao(a,b,direta);
 const abertura=renderAbertura(a,b,direta);
 const dadosExemplosJuntos=renderExemplosJuntos()||exemplosJuntosDados();
 const metaPedidos=renderMetaPedidos(a,b,direta);
 renderSlidesOperacionais(dadosExemplosJuntos,{a,b,direta,abertura,comecarZero,promocoes,metaPedidos});
 ultimoResumo=resumoAtual(a,b,direta,abertura);
 renderAlertas(a,b,direta);
 renderRelatorio(a,b,direta,abertura,motoboy,promocoes,comecarZero,metaPedidos);
 renderCenarios();
}
function calcular(){
 renderEscolhaEntrega();
 const a=conta('if'),b=conta('99'); a.precoNecessario=precoIdealPrincipal('if'); b.precoNecessario=precoIdealPrincipal('99'); a.precoRecomendado=precoRecomendadoPrincipal('if'); b.precoRecomendado=precoRecomendadoPrincipal('99'); a.equilibrio=equilibrio('if'); b.equilibrio=equilibrio('99');
 const imp=a.impostoInfo;
 $('resumoImposto').innerHTML=`<b>${imp.rotulo}:</b> ${fmt(imp.total/a.pedidos)} por pedido · ${fmt(imp.total)} no mês · alíquota efetiva de <b>${imp.efetiva.toFixed(2).replace('.',',')}%</b> sobre receita de ${fmt(a.receita)}. `+Object.entries(imp.detalhe).map(([k,v])=>k+': '+fmt(v)).join(' · ')+(imp.aviso?' <b>'+imp.aviso+'</b>':'');
 $('comparativoRegimes').innerHTML=Object.keys(NOMES_REGIME).map(reg=>{const x=impostoMes(a.receita,reg);const ativo=$('regime').value===reg&&!$('usarManual').checked;return `<button class="regime ${ativo?'ativo':''}" type="button" data-regime="${reg}"><b>${NOMES_REGIME[reg]}</b><span class="valor">${fmt(x.total/a.pedidos)}<small> / pedido</small></span><span>${fmt(x.total)} no mês · ${x.efetiva.toFixed(2).replace('.',',')}% da receita</span><span>${ativo?'✓ Em uso na calculadora':'Tocar para usar este regime'}</span>${x.aviso?'<span><b>'+x.aviso+'</b></span>':''}</button>`}).join('');
 document.querySelectorAll('[data-regime]').forEach(btn=>btn.onclick=()=>{$('regime').value=btn.dataset.regime;$('usarManual').checked=false;calcular();ir('calculadora');});
 $('resumoFixos').innerHTML=`<b>Total fixo: ${fmt(somaFixos())}/mês</b> · ${fmt(somaFixos()/a.pedidos)} por pedido em ${a.pedidos} pedidos. Mensalidade da plataforma e imposto entram separados, nas contas abaixo.`;
 $('resultados').innerHTML=cartao(a)+cartao(b); renderPrecoIdealMeta(a,b); renderJuridicoCustos(); renderOcultosCustos(); renderFolhaCustos();
 renderDecisao(a);
 renderExtras(a,b);
 const max=Math.max(a.plataforma,b.plataforma,a.lucro,b.lucro,1);
 const barra=(rotulo,v,cor)=>`<div><b>${rotulo}: ${fmt(v)}</b></div><div class="barra"><i style="width:${Math.max(2,Math.abs(v)/max*100)}%;background:${cor}"></i></div>`;
 $('grafico').innerHTML=barra('Custo de plataforma por pedido — '+a.nome,a.plataforma,'#e4002b')+barra('Custo de plataforma por pedido — '+b.nome,b.plataforma,'#f5b301')+barra('Lucro por pedido — '+a.nome,a.lucro,'#12805c')+barra('Lucro por pedido — '+b.nome,b.lucro,'#0f766e');
 const melhor=a.lucro===b.lucro?null:(a.lucro>b.lucro?a:b), pior=melhor===a?b:a;
 $('veredito').innerHTML=melhor?`Neste cenário, <b>${melhor.nome}</b> deixa <b>${fmt(Math.abs(a.lucro-b.lucro))} a mais por pedido</b> que ${pior.nome} — ${fmt(Math.abs(a.lucro-b.lucro)*a.pedidos)} no mês. Isso muda se o custo logístico da 99, a tua entrega própria ou a promoção forem outros.`:'Neste cenário os dois empatam por pedido. Mexe no custo de entrega para ver onde vira.';
 return {a,b};
}
function renderDecisao(base){
 const planos=todosPlanos();
 const ifs=planos.filter(r=>r.lado==='if'),nns=planos.filter(r=>r.lado==='99');
 const melhorIf=[...ifs].sort((x,y)=>y.lucroMes-x.lucroMes)[0];
 const melhor99=[...nns].sort((x,y)=>y.lucroMes-x.lucroMes)[0];
 const melhor=[...planos].sort((x,y)=>y.lucroMes-x.lucroMes)[0];
 const segundo=[...planos].sort((x,y)=>y.lucroMes-x.lucroMes)[1];
 const rec=recomendacaoRegime(base.receita),mr=rec.melhor;
 const atual=impostoMes(base.receita);
 const quemEntrega=r=>r.chavePlano==='basico'?'entrega da loja':(r.chavePlano==='entrega'?'entrega da plataforma':'Flex misto');
 const cardPlano=(titulo,r,lista)=>{
   const outros=lista.filter(x=>x!==r).sort((x,y)=>y.lucroMes-x.lucroMes)[0];
   return `<article class="card"><div class="marca ${r.lado==='if'?'if':'nn'}">${titulo}</div><h3>${r.nome}</h3>
   <div class="lucro ${r.lucroMes>=0?'pos':'neg'}">${fmt(r.lucroMes)}<small style="font-size:16px;color:var(--mut)"> / mês</small></div>
   <p>${fmt(r.lucro)} por pedido · margem ${r.margem.toFixed(1).replace('.',',')}% · ${quemEntrega(r)} · equilíbrio em <b>${r.equilibrio?r.equilibrio+' pedidos/mês':'não fecha nestas condições'}</b>.</p>
   <p>Deixa <b>${fmt(r.lucroMes-outros.lucroMes)}/mês</b> a mais que a segunda opção do mesmo lado (${outros.nome}).</p></article>`;
 };
 $('recomendacao').innerHTML=
  cardPlano('MELHOR PLANO NO IFOOD',melhorIf,ifs)+cardPlano('MELHOR PLANO NA 99FOOD',melhor99,nns)+
  `<article class="card" style="border:2px solid var(--teal)"><div class="marca">MELHOR ENTRE OS DOIS</div><h3>${melhor.nome}</h3>
   <div class="lucro ${melhor.lucroMes>=0?'pos':'neg'}">${fmt(melhor.lucroMes)}<small style="font-size:16px;color:var(--mut)"> / mês</small></div>
   <p>${melhor.lucroMes<0?'<b>Nenhum plano fecha no positivo</b> com estes números: precisa ticket maior, custo menor ou mais volume — vê a sensibilidade abaixo.':'Vence o segundo melhor ('+segundo.nome+') por <b>'+fmt(melhor.lucroMes-segundo.lucroMes)+'/mês</b>.'}</p>
   <p class="mini">Motivos e limites: a conta usa tua entrega própria de ${fmt(num('entregaPropria'))}/pedido e custo logístico da 99 de ${fmt(num('logistico99'))}/pedido (valor não publicado — confirma no contrato/app; se for maior, plano com entrega da 99 piora rápido). Mensalidade da 99 está em ${fmt(num('mensal99'))} como anunciada; se o contrato cobrar, edita e a recomendação muda sozinha.</p></article>`+
  `<article class="card" style="border:2px solid var(--teal)"><div class="marca">REGIME TRIBUTÁRIO QUE MENOS PESA AQUI</div><h3>${NOMES_REGIME[mr.reg]}</h3>
   <div class="lucro pos">${fmt(mr.total)}<small style="font-size:16px;color:var(--mut)"> / mês de imposto</small></div>
   <p>${fmt(mr.total/base.pedidos)} por pedido · ${mr.efetiva.toFixed(2).replace('.',',')}% da receita de ${fmt(base.receita)}. ${mr.motivo}</p>
   <p>${$('usarManual').checked?'Tu está usando alíquota manual na calculadora; esta comparação usa o cálculo de cada regime.':(atual.regime===mr.reg?'É o regime já selecionado na calculadora.':'Hoje a calculadora está em <b>'+atual.rotulo+'</b> ('+fmt(atual.total)+'/mês): diferença de <b>'+fmt(atual.total-mr.total)+'/mês</b> nesta simulação.')}</p>
   <div class="resultado">${rec.opcoes.map(o=>`<div class="linha">${NOMES_REGIME[o.reg]}${o.cabe?'':' — não cabe nestes números'}<b>${fmt(o.total)}/mês</b></div>`).join('')}</div>
   <p class="mini"><b>Contador precisa confirmar antes de trocar:</b> CNAE exato e anexo, teto e funcionário do MEI, sublimite do Simples, ICMS/benefício da UF, substituição tributária, créditos reais de compra e folha. Receita anual estimada nesta simulação: ${fmt(rec.receitaAnual)}.</p></article>`;
 $('tabelaDecisao').innerHTML='<tr><th>Plano</th><th>Quem entrega</th><th>Comissão</th><th>Entrega/pedido</th><th>Mensalidade</th><th>Imposto/pedido</th><th>Fixo/pedido</th><th>Lucro/pedido</th><th>Lucro/mês</th><th>Equilíbrio</th></tr>'+
  planos.map(r=>`<tr${r===melhor?' style="outline:3px solid rgba(15,118,110,.35)"':''}><td><b>${r.nome}</b>${r===melhor?' ★ melhor':''}${r===melhorIf&&r!==melhor?' · melhor iFood':''}${r===melhor99&&r!==melhor?' · melhor 99Food':''}</td><td>${quemEntrega(r)}</td><td>${(r.comissao/r.ticket*100||0).toFixed(1).replace('.',',')}%</td><td>${fmt(r.entrega)}</td><td>${fmt(r.mensalidade)}</td><td>${fmt(r.imposto)}</td><td>${fmt(r.fixoPedido)}</td><td class="${r.lucro>=0?'pos':'neg'}"><b>${fmt(r.lucro)}</b></td><td class="${r.lucroMes>=0?'pos':'neg'}"><b>${fmt(r.lucroMes)}</b></td><td>${r.equilibrio?r.equilibrio+' pedidos':'não fecha'}</td></tr>`).join('');
 const fatoresP=[.5,.75,1,1.25,1.5],fatoresT=[.9,1,1.1];
 $('notaSensibilidade').innerHTML=`Lucro no mês do plano vencedor (<b>${melhor.nome}</b>) se pedidos e ticket mudarem, com o resto igual. Célula destacada é o cenário atual.`;
 $('sensibilidade').innerHTML='<tr><th>Pedidos/mês</th>'+fatoresT.map(f=>`<th>Ticket ${f===1?'atual':(f<1?'−10%':'+10%')} (${fmt(base.ticket*f)})</th>`).join('')+'</tr>'+
  fatoresP.map(fp=>{const ped=Math.max(1,Math.round(base.pedidos*fp));return '<tr><td><b>'+ped+'</b>'+(fp===1?' (atual)':'')+'</td>'+fatoresT.map(ft=>{const r=conta(melhor.lado,{plano:melhor.chavePlano,pedidos:ped,ticket:base.ticket*ft});const atualCel=fp===1&&ft===1;return `<td class="${r.lucroMes>=0?'pos':'neg'}"${atualCel?' style="outline:3px solid rgba(15,118,110,.45);font-weight:900"':''}>${fmt(r.lucroMes)}</td>`}).join('')+'</tr>'}).join('');
}

function normalizarNumero(el){
 if(!el||el.type==='checkbox'||el.type==='range'||el.tagName==='SELECT')return;
 const bruto=String(el.value||'').trim();
 if(!bruto)return;
 const limpo=bruto.replace(/\s/g,'').replace(',','.');
 if(/^-?\d*(\.\d*)?$/.test(limpo))el.value=limpo;
}
function prepararCamposAndroid(){
 document.querySelectorAll('input[type="number"]').forEach(el=>{
  if(el.closest('[aria-hidden="true"]'))return;
  el.type='text';el.inputMode='decimal';el.autocomplete='off';el.setAttribute('enterkeyhint','done');
 });
}
function aplicarMudancas(mostrarConfirmacao){
 document.querySelectorAll('input,select').forEach(normalizarNumero);
 const resultado=calcular();
 salvarEstadoCustos();
 const status=document.getElementById('aplicarStatus');
 if(mostrarConfirmacao&&status&&resultado){
  const hora=new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  status.innerHTML=`<b>✅ Aplicado às ${hora}.</b> Preço ${fmt(num('preco'))} · ${num('pedidos')} pedidos/mês · meta ${metaLucroTexto()}. Lucro atual: iFood <b>${fmt(resultado.a.lucro)}/pedido</b> · 99Food <b>${fmt(resultado.b.lucro)}/pedido</b>. Preço recomendado, sem tua meta: iFood <b>${resultado.a.precoRecomendado?fmt(resultado.a.precoRecomendado):'não fecha'}</b> · 99Food <b>${resultado.b.precoRecomendado?fmt(resultado.b.precoRecomendado):'não fecha'}</b>. Preço ideal da meta: iFood <b>${resultado.a.precoNecessario?fmt(resultado.a.precoNecessario):'não fecha'}</b> · 99Food <b>${resultado.b.precoNecessario?fmt(resultado.b.precoNecessario):'não fecha'}</b>. Reserva advogado/processo: <b>${fmt(resultado.a.juridicoMes)}/mês</b> (${fmt(resultado.a.juridicoPedido)}/pedido). Custos escondidos: <b>${fmt(resultado.a.ocultosMes)}/mês</b> (${fmt(resultado.a.ocultosPedido)}/pedido). Provisão 13º/férias/encargos: <b>${fmt(resultado.a.folhaMes)}/mês</b> (${fmt(resultado.a.folhaPedido)}/pedido). Exemplos, slides e PDF já usam estes valores.`;
  status.classList.remove('aplicado-ok');void status.offsetWidth;status.classList.add('aplicado-ok');
 }
 return resultado;
}
montarJuridicoCustos();
montarOcultosCustos();
montarFolhaCustos();
prepararCamposAndroid();
document.querySelectorAll('[data-aplicar-mudancas]').forEach(btn=>btn.addEventListener('click',()=>aplicarMudancas(true)));
document.querySelectorAll('input:not([data-flex-loja]):not([data-mix-direta]),select').forEach(el=>el.addEventListener('input',()=>{document.querySelectorAll('input,select').forEach(normalizarNumero);calcular();salvarEstadoCustos();}));
document.querySelectorAll('input:not([data-flex-loja]):not([data-mix-direta]),select').forEach(el=>{['change','keyup','blur','focusout'].forEach(ev=>el.addEventListener(ev,()=>{document.querySelectorAll('input,select').forEach(normalizarNumero);calcular();salvarEstadoCustos();}));});
$('listaCardapio').addEventListener('input',e=>{
 const i=+e.target.dataset.menu,campo=e.target.dataset.campo;
 if(!cardapio[i]||!campo)return;
 cardapio[i][campo]=campo==='nome'?e.target.value:(parseFloat(e.target.value)||0);
 editandoCardapio=true; calcular(); editandoCardapio=false;
});
$('listaCardapio').addEventListener('change',()=>calcular());
$('listaCardapio').addEventListener('click',e=>{
 const btn=e.target.closest('[data-remover-item]'); if(!btn)return;
 cardapio.splice(+btn.dataset.removerItem,1); calcular();
});
$('adicionarItem').onclick=()=>{cardapio.push({nome:'Novo item — simulação editável',balcao:25,app:27.90,custo:8,embalagem:1.80,qtd:100});calcular();ir('cardapio')};
$('restaurarCardapio').onclick=()=>{cardapio=JSON.parse(JSON.stringify(menuPadrao));calcular();ir('cardapio')};
$('salvarCenario').onclick=()=>{
 if(!ultimoResumo)calcular();
 const lista=lerCenarios(),nome=$('nomeCenario').value.trim()||('Cenário '+(lista.length+1)+' — '+ultimoResumo.melhor);
 lista.unshift({nome,data:new Date().toLocaleString('pt-BR'),estado:estadoAtual(),resumo:ultimoResumo});
 $('avisoCenario').textContent=gravarCenarios(lista)?'Cenário salvo neste aparelho: '+nome:'O navegador bloqueou o armazenamento local. Baixa o CSV para guardar a simulação.';
 $('nomeCenario').value=''; renderCenarios();
};
$('listaCenarios').addEventListener('click',e=>{
 const lista=lerCenarios();
 const carregar=e.target.closest('[data-carregar-cenario]'),duplicar=e.target.closest('[data-duplicar-cenario]'),excluir=e.target.closest('[data-excluir-cenario]');
 if(carregar){const c=lista[+carregar.dataset.carregarCenario];if(!c)return;
  Object.entries(c.estado.campos).forEach(([id,v])=>{const el=$(id);if(el)el.type==='checkbox'?el.checked=!!v:el.value=v});
  cardapio=JSON.parse(JSON.stringify(c.estado.cardapio||menuPadrao));calcular();ir('calculadora');
  $('avisoCenario').textContent='Cenário carregado: '+c.nome;return;}
 if(duplicar){const c=lista[+duplicar.dataset.duplicarCenario];if(!c)return;lista.unshift({...JSON.parse(JSON.stringify(c)),nome:c.nome+' (cópia)',data:new Date().toLocaleString('pt-BR')});gravarCenarios(lista);renderCenarios();return;}
 if(excluir){lista.splice(+excluir.dataset.excluirCenario,1);gravarCenarios(lista);renderCenarios();}
});
document.querySelectorAll('[data-entrega-if]').forEach(b=>b.onclick=()=>escolhaEntrega('if',valorBotaoEntrega(b,'if')));
document.querySelectorAll('[data-entrega-99]').forEach(b=>b.onclick=()=>escolhaEntrega('99',valorBotaoEntrega(b,'99')));
document.querySelectorAll('[data-flex-loja]').forEach(el=>{const aplicar=()=>aplicarFlex(el.value);el.addEventListener('input',aplicar);el.addEventListener('change',aplicar);});
document.querySelectorAll('[data-flex-atalho]').forEach(b=>b.onclick=()=>aplicarFlex(b.getAttribute('data-flex-atalho')));
document.querySelectorAll('[data-mix-direta]').forEach(el=>{const aplicar=()=>aplicarMixDireta(el.value);el.addEventListener('input',aplicar);el.addEventListener('change',aplicar);});
document.querySelectorAll('[data-mix-atalho]').forEach(b=>b.onclick=()=>aplicarMixDireta(b.getAttribute('data-mix-atalho')));
document.querySelectorAll('[data-baixar-csv]').forEach(b=>b.onclick=()=>{calcular();baixarCsv();});
document.querySelectorAll('[data-baixar-pdf]').forEach(b=>b.onclick=()=>{calcular();window.print();});
document.querySelectorAll('[data-baixar-pdf-3]').forEach(b=>b.onclick=()=>{calcular();gerarRelatorio3Exemplos();window.print();setTimeout(calcular,300);});
if(!document.querySelector('[data-baixar-csv]'))$('baixarCsv').onclick=baixarCsv;
if(!document.querySelector('[data-baixar-pdf]'))$('imprimirRelatorio').onclick=()=>{calcular();window.print()};

const custos=[
['Comissão','Percentual sobre o pedido. iFood 12% loja entrega, 23% plataforma entrega. 99Food 10,9% loja entrega, 8,9% plataforma entrega.','oficial/referência'],
['Pagamento online','3,2% quando o cliente paga pelo aplicativo. Pagou direto à loja, essa taxa não entra na regra descrita pelas plataformas.','oficial/referência'],
['Mensalidade','iFood R$ 110/R$ 150 só acima de R$ 1.800 no mês. 99Food anunciada zerada no cadastro recente, com R$ 150 de referência riscado — confirmar no contrato.','confirmar'],
['Custo logístico 99Food','Quando o entregador é da 99, entra custo por distância/pedido. Valor fechado não é público: confirmar no contrato/app e editar na calculadora.','confirmar'],
['Entrega própria','Motoboy, combustível, manutenção, mochila e ociosidade. Custo por entrega = custo mensal da entrega dividido pelas entregas do mês.','teu custo'],
['Promoção e cupom','Quem cria a promoção normalmente banca. Campanha da plataforma pode ser dela ou dividida. Coloca na calculadora só a tua parte.','depende da campanha'],
['Entrega grátis cliente novo','Na 99Food é cobrança prevista nos primeiros pedidos de cada cliente novo da loja. Número de pedidos elegíveis aparece no portal.','oficial, valor confirmar'],
['Cancelamento e estorno','Pedido cancelado pode sair do repasse ou voltar como ressarcimento, conforme culpa e regra da plataforma. Confere o extrato e contesta no prazo do app.','confirmar'],
['Chargeback','Contestação de cartão pode ser descontada do repasse quando a regra/contrato prevê. Guarda comprovante de entrega e conversa do pedido.','confirmar'],
['Antecipação de repasse','Receber antes do ciclo normal costuma ter taxa própria. Não é obrigatória: compara com o custo de esperar.','opcional, confirmar'],
['Taxa de serviço do cliente','No iFood, taxa de serviço é paga pelo cliente e não é custo normal da loja. Não soma na tua margem como se fosse comissão.','não é da loja'],
['Impostos','Comissão não inclui imposto da tua empresa. MEI, Simples, Presumido ou Real mudam a conta: escolhe o regime na calculadora, confere a alíquota efetiva e confirma com contador.','teu custo'],
['Embalagem','Caixa, sacola, lacre, guardanapo e talher. Parece pouco, mas em 600 pedidos vira dinheiro de verdade.','teu custo'],
['Custos escondidos: dono, perdas, equipamento, alvará e uniforme','Salário do dono/pró-labore, perdas e desperdício, reserva para trocar equipamento, alvará/licenças do ano e uniforme/exame/treinamento por pessoa. Editáveis na calculadora e já dentro de lucro, pizza, slides e PDF.','teu custo'],
['Advogado e processo trabalhista','Reserva mensal para advogado/consulta e processo futuro: acordo, honorários, multa e FGTS/verbas diluídos pela chance no ano. Simulação editável, sem promessa de resultado jurídico.','teu custo'],
['Equipe e ociosidade','Cozinha e entregador parados em horário fraco continuam custando. Volume baixo pede custo variável; volume alto dilui custo fixo.','teu custo'],
['Saque 99Food','Anunciado zerado no cadastro recente, com 1,59% de referência riscado. Se o teu contrato cobrar, coloca o percentual na calculadora.','confirmar'],
['Publicidade dentro do app','Destaque e campanha paga são opcionais e separados da comissão. Só entra se tu contratar — e precisa vender mais do que custa.','opcional']];
function mostrarCustos(q=''){
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 $('custos').innerHTML=custos.filter(c=>!q||norm(c.join(' ')).includes(norm(q)))
 .map(c=>`<article class="card"><span class="tag">${c[2]}</span><h3>${c[0]}</h3><p>${c[1]}</p></article>`).join('')||'<p>Nenhum custo com esse nome. Limpa a busca.</p>';
}
document.querySelectorAll('[data-distancia]').forEach(btn=>btn.onclick=()=>{$('motoDistancia').value=btn.dataset.distancia;calcular();ir('motoboy')});
document.querySelectorAll('[data-meta-sobra]').forEach(btn=>btn.onclick=()=>{$('metaSobraMes').value=btn.dataset.metaSobra;aplicarMudancas(true);ir('metas')});
document.querySelectorAll('[data-promo-tipo]').forEach(btn=>btn.onclick=()=>{const tipo=btn.dataset.promoTipo;$('promoTipo').value=tipo;if(tipo==='cupom5')$('promoValor').value=5;if(tipo==='cupom10')$('promoValor').value=10;if(tipo==='desconto'&&num('promoValor')>30)$('promoValor').value=10;calcular();ir('promocoes')});
$('busca').addEventListener('input',e=>mostrarCustos(e.target.value));
mostrarCustos();
document.addEventListener('input',()=>setTimeout(salvarEstadoCustos,0));
document.addEventListener('change',()=>setTimeout(salvarEstadoCustos,0));
document.addEventListener('click',()=>setTimeout(salvarEstadoCustos,50));
if(restaurarEstadoCustos()){calcular();}else{aplicarExemplo('xis');}
if(typeof module!=='undefined')module.exports={aliquotaSimples,faixaSimples,impostoMes,conta,precoNecessario,precoIdealPrincipal,precoIdealCanal,contaCanal,contaDireta,equilibrioDireta,contaMotoboy,comparativoMotoboy,custoPromocaoPedido,testePromocao,seloItem,contaComecarZero,ZERO_DADOS,alertasConta,rotuloEntrega,escolhaEntrega,renderEscolhaEntrega,valorBotaoEntrega,planoEntregaValido,aplicarFlex,aplicarMixDireta,contaTransicao,renderTransicao,exemplosJuntosDados,recomendacaoExemplosJuntos,gerarRelatorio3Exemplos,montarSlidesOperacionais,partesDeCada100,fraseDeCada100,visualSlideHTML,desenharSlideOperacional,renderSlidesOperacionais,atualizarSlideOperacional,atualizarSlidesDoEstadoSalvo,criarPdfSlidesDeJpegs,nomeArquivoSlide,tamanhoArquivoSlides,dadosPizzaCustos,renderPrecoIdealMeta,precoRecomendadoPrincipal,precoRecomendadoCanal,MARGEM_SAUDAVEL_RECOMENDADA,aplicarMudancas,normalizarNumero,metaLucroTexto,diferencaPrecoTexto,crc32Bytes,criarZipStore,somaFixos,provisaoJuridicaCustos,custosEscondidosCustos,provisaoFolhaCustos,contaMetaPedidos,baixarCsv,JURIDICO_CENARIOS,equilibrio,todosPlanos,recomendacaoRegime,exemplos,aplicarExemplo,getCardapio:()=>cardapio,setCardapio:v=>{cardapio=v}};
