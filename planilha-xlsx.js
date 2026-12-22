/* Gera .xlsx de verdade no navegador (sem biblioteca), pensado para o celular:
   aba principal enxuta (poucas colunas, título, lucro grande, moeda pt-BR
   com vírgula) e aba "Detalhes" com a conta completa. CSV com ";" abria tudo
   numa coluna só e a tabela de 26 colunas cortava os cabeçalhos no Android
   do Matheus (21/12/2026). */
(function(){
'use strict';
var CRC_TABELA=null;
function crc32(bytes){
  if(!CRC_TABELA){CRC_TABELA=[];for(var n=0;n<256;n++){var c=n;for(var k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CRC_TABELA[n]=c>>>0}}
  var crc=0xFFFFFFFF;
  for(var i=0;i<bytes.length;i++)crc=CRC_TABELA[(crc^bytes[i])&0xFF]^(crc>>>8);
  return (crc^0xFFFFFFFF)>>>0;
}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function letraColuna(n){var s='';n++;while(n>0){var m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s}
function ehNumero(v){
  if(typeof v==='number')return isFinite(v);
  return typeof v==='string'&&/^-?\d+(\.\d+)?$/.test(v.trim());
}
/* Índices de estilo (ver stylesXML):
   0 padrão · 1 cabeçalho · 2 moeda · 3 inteiro · 4 texto · 5 lucro+ grande
   6 lucro− grande · 7 título · 8 subtítulo · 9 % · 10 número
   11 moeda zebra · 12 texto zebra · 13 inteiro zebra · 14 % zebra
   15 número zebra · 16 texto negrito · 17 texto negrito zebra */
function estiloNumero(formato,zebra){
  if(formato==='moeda')return zebra?'11':'2';
  if(formato==='pct')return zebra?'14':'9';
  if(formato==='int')return zebra?'13':'3';
  return zebra?'15':'10';
}
function planilhaXML(linhas,opcoes){
  opcoes=opcoes||{};
  var nCols=0;
  linhas.forEach(function(l){nCols=Math.max(nCols,l.length)});
  var larguras=[];
  for(var i=0;i<nCols;i++){
    if(opcoes.larguras&&opcoes.larguras[i]){larguras[i]=opcoes.larguras[i];continue}
    var maior=11;
    linhas.forEach(function(l){var cel=l[i]&&typeof l[i]==='object'?l[i].v:l[i];var t=String(cel==null?'':cel).split('\n')[0].length;maior=Math.max(maior,Math.min(26,t+2))});
    larguras[i]=maior;
  }
  var cols=larguras.map(function(w,i){return '<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>'}).join('');
  var lucroCols=opcoes.colunasLucro||[];
  var formatos=opcoes.formatos||[];
  var titulo=opcoes.titulo||'',subtitulo=opcoes.subtitulo||'';
  var desloc=(titulo?1:0)+(subtitulo?1:0); /* linhas antes do cabeçalho */
  function alturaDados(l){
    var maxLinhas=1;
    l.forEach(function(v,i){
      if(v&&typeof v==='object')v=v.v;
      if(typeof v==='string'&&v.length>0){
        var porLinha=Math.max(8,(larguras[i]||12)-1),total=0;
        v.split('\n').forEach(function(parte){total+=Math.max(1,Math.ceil(parte.length/porLinha))});
        maxLinhas=Math.max(maxLinhas,total);
      }
    });
    return Math.min(72,Math.max(opcoes.alturaDados||28,maxLinhas*16+8));
  }
  var rows='';
  if(titulo)rows+='<row r="1" ht="32" customHeight="1"><c r="A1" s="7" t="inlineStr"><is><t xml:space="preserve">'+esc(titulo)+'</t></is></c></row>';
  if(subtitulo)rows+='<row r="'+(desloc)+'" ht="30" customHeight="1"><c r="A'+desloc+'" s="8" t="inlineStr"><is><t xml:space="preserve">'+esc(subtitulo)+'</t></is></c></row>';
  rows+=linhas.map(function(l,r){
    var linha=r+desloc+1,zebra=r>0&&r%2===0;
    var secao=r>0&&typeof l[0]==='string'&&l[0].indexOf('§ ')===0;
    var celulas=l.map(function(v,c){
      var ref=letraColuna(c)+linha;
      var formatoCelula=null;
      if(v&&typeof v==='object'){formatoCelula=v.f;v=v.v}
      if(secao&&c===0)v=String(v).slice(2);
      if(v===''||v==null)return '<c r="'+ref+'" s="'+(secao?'1':(zebra?'12':'4'))+'"/>';
      if(r>0&&ehNumero(v)){
        var num=Number(v),estilo;
        if(lucroCols.indexOf(c)>=0&&(!formatoCelula||formatoCelula==='moeda'))estilo=num>=0?'5':'6';
        else estilo=estiloNumero(formatoCelula||formatos[c]||(Number.isInteger(num)?'int':'num'),zebra);
        return '<c r="'+ref+'" s="'+estilo+'"><v>'+num+'</v></c>';
      }
      var est=(r===0||secao)?'1':(c===0?(zebra?'17':'16'):(zebra?'12':'4'));
      return '<c r="'+ref+'" s="'+est+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is></c>';
    }).join('');
    var ht=r===0?42:alturaDados(l);
    return '<row r="'+linha+'" ht="'+ht+'" customHeight="1">'+celulas+'</row>';
  }).join('');
  var ultimaCol=letraColuna(Math.max(0,nCols-1));
  var merges='';
  if(titulo||subtitulo){
    merges='<mergeCells count="'+desloc+'">';
    if(titulo)merges+='<mergeCell ref="A1:'+ultimaCol+'1"/>';
    if(subtitulo)merges+='<mergeCell ref="A'+desloc+':'+ultimaCol+desloc+'"/>';
    merges+='</mergeCells>';
  }
  var congelaCol=opcoes.congelarColunas||0;
  var linhaCab=desloc+1;
  var pane='<pane '+(congelaCol?'xSplit="'+congelaCol+'" ':'')+'ySplit="'+linhaCab+'" topLeftCell="'+letraColuna(congelaCol)+(linhaCab+1)+'" activePane="'+(congelaCol?'bottomRight':'bottomLeft')+'" state="frozen"/>';
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
  '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
  '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>'+
  '<sheetViews><sheetView workbookViewId="0" zoomScale="100" showGridLines="0">'+pane+'<selection activeCell="A'+(linhaCab+1)+'" sqref="A'+(linhaCab+1)+'"/></sheetView></sheetViews>'+
  '<sheetFormatPr defaultRowHeight="21"/><cols>'+cols+'</cols>'+
  '<sheetData>'+rows+'</sheetData>'+merges+
  '<autoFilter ref="A'+linhaCab+':'+ultimaCol+(linhas.length+desloc)+'"/>'+
  '<pageSetup orientation="'+(nCols>6?'landscape':'portrait')+'" paperSize="9" fitToWidth="'+(nCols>6?'0':'1')+'" fitToHeight="0"/>'+
  '<pageMargins left="0.25" right="0.25" top="0.4" bottom="0.4" header="0.2" footer="0.2"/>'+
  '<printOptions horizontalCentered="1"/></worksheet>';
}
function stylesXML(){
  /* Locale 416 = pt-BR: força R$ 1.165,26 mesmo em aparelho em inglês. */
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
  '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
  '<numFmts count="3">'+
  '<numFmt numFmtId="164" formatCode="[$-416]&quot;R$&quot; #,##0.00"/>'+
  '<numFmt numFmtId="165" formatCode="[$-416]0.0&quot;%&quot;"/>'+
  '<numFmt numFmtId="166" formatCode="[$-416]#,##0.00"/>'+
  '</numFmts>'+
  '<fonts count="7">'+
  '<font><sz val="12"/><name val="Calibri"/></font>'+
  '<font><b/><sz val="12"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>'+
  '<font><b/><sz val="14"/><color rgb="FF0B6B4F"/><name val="Calibri"/></font>'+
  '<font><b/><sz val="14"/><color rgb="FFC81E1E"/><name val="Calibri"/></font>'+
  '<font><b/><sz val="16"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font>'+
  '<font><i/><sz val="11"/><color rgb="FF33544C"/><name val="Calibri"/></font>'+
  '<font><b/><sz val="12"/><name val="Calibri"/></font>'+
  '</fonts>'+
  '<fills count="8"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>'+
  '<fill><patternFill patternType="solid"><fgColor rgb="FF0B7A6E"/><bgColor rgb="FF0B7A6E"/></patternFill></fill>'+
  '<fill><patternFill patternType="solid"><fgColor rgb="FFD9F2E4"/><bgColor rgb="FFD9F2E4"/></patternFill></fill>'+
  '<fill><patternFill patternType="solid"><fgColor rgb="FFFDE3E0"/><bgColor rgb="FFFDE3E0"/></patternFill></fill>'+
  '<fill><patternFill patternType="solid"><fgColor rgb="FF064E45"/><bgColor rgb="FF064E45"/></patternFill></fill>'+
  '<fill><patternFill patternType="solid"><fgColor rgb="FFF2F7F5"/><bgColor rgb="FFF2F7F5"/></patternFill></fill>'+
  '<fill><patternFill patternType="solid"><fgColor rgb="FFE9F8F1"/><bgColor rgb="FFE9F8F1"/></patternFill></fill>'+
  '</fills>'+
  '<borders count="2"><border/>'+
  '<border><left style="thin"><color rgb="FFD7E3DE"/></left><right style="thin"><color rgb="FFD7E3DE"/></right><top style="thin"><color rgb="FFD7E3DE"/></top><bottom style="thin"><color rgb="FFD7E3DE"/></bottom></border>'+
  '</borders>'+
  '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'+
  '<cellXfs count="18">'+
  '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'+
  '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center" horizontal="center"/></xf>'+
  '<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>'+
  '<xf numFmtId="1" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="center"/></xf>'+
  '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>'+
  '<xf numFmtId="164" fontId="2" fillId="3" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>'+
  '<xf numFmtId="164" fontId="3" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>'+
  '<xf numFmtId="0" fontId="4" fillId="5" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center"/></xf>'+
  '<xf numFmtId="0" fontId="5" fillId="7" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>'+
  '<xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>'+
  '<xf numFmtId="166" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>'+
  '<xf numFmtId="164" fontId="0" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>'+
  '<xf numFmtId="0" fontId="0" fillId="6" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>'+
  '<xf numFmtId="1" fontId="0" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="center"/></xf>'+
  '<xf numFmtId="165" fontId="0" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>'+
  '<xf numFmtId="166" fontId="0" fillId="6" borderId="1" xfId="0" applyNumberFormat="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf>'+
  '<xf numFmtId="0" fontId="6" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>'+
  '<xf numFmtId="0" fontId="6" fillId="6" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>'+
  '</cellXfs>'+
  '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
}
function zipStore(arquivos){
  var enc=new TextEncoder(),partes=[],central=[],offset=0;
  arquivos.forEach(function(a){
    var nome=enc.encode(a.nome),dados=enc.encode(a.conteudo),crc=crc32(dados);
    var local=new DataView(new ArrayBuffer(30));
    local.setUint32(0,0x04034b50,true);local.setUint16(4,20,true);local.setUint16(6,0x0800,true);
    local.setUint16(8,0,true);local.setUint16(10,0,true);local.setUint16(12,0x21,true);
    local.setUint32(14,crc,true);local.setUint32(18,dados.length,true);local.setUint32(22,dados.length,true);
    local.setUint16(26,nome.length,true);local.setUint16(28,0,true);
    partes.push(new Uint8Array(local.buffer),nome,dados);
    var cen=new DataView(new ArrayBuffer(46));
    cen.setUint32(0,0x02014b50,true);cen.setUint16(4,20,true);cen.setUint16(6,20,true);
    cen.setUint16(8,0x0800,true);cen.setUint16(10,0,true);cen.setUint16(12,0,true);cen.setUint16(14,0x21,true);
    cen.setUint32(16,crc,true);cen.setUint32(20,dados.length,true);cen.setUint32(24,dados.length,true);
    cen.setUint16(28,nome.length,true);cen.setUint32(42,offset,true);
    central.push(new Uint8Array(cen.buffer),nome);
    offset+=30+nome.length+dados.length;
  });
  var tamanhoCentral=central.reduce(function(s,p){return s+p.length},0);
  var fim=new DataView(new ArrayBuffer(22));
  fim.setUint32(0,0x06054b50,true);fim.setUint16(8,arquivos.length,true);fim.setUint16(10,arquivos.length,true);
  fim.setUint32(12,tamanhoCentral,true);fim.setUint32(16,offset,true);
  return new Blob(partes.concat(central,[new Uint8Array(fim.buffer)]),
    {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
function gerarXlsx(linhas,nomeAba,opcoes){
  opcoes=opcoes||{};
  var abas=[{nome:nomeAba,linhas:linhas,opcoes:opcoes}].concat(opcoes.abasExtras||[]);
  abas.forEach(function(a){a.nome=String(a.nome||'Planilha').replace(/[\\/?*[\]:]/g,' ').slice(0,31)||'Planilha'});
  var overrides=abas.map(function(a,i){return '<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'}).join('');
  var sheets=abas.map(function(a,i){return '<sheet name="'+esc(a.nome)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>'}).join('');
  var rels=abas.map(function(a,i){return '<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>'}).join('')+
    '<Relationship Id="rId'+(abas.length+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>';
  var arquivos=[
    {nome:'[Content_Types].xml',conteudo:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+overrides+'<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'},
    {nome:'_rels/.rels',conteudo:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'},
    {nome:'xl/workbook.xml',conteudo:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sheets+'</sheets></workbook>'},
    {nome:'xl/_rels/workbook.xml.rels',conteudo:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+rels+'</Relationships>'},
    {nome:'xl/styles.xml',conteudo:stylesXML()}
  ];
  abas.forEach(function(a,i){arquivos.push({nome:'xl/worksheets/sheet'+(i+1)+'.xml',conteudo:planilhaXML(a.linhas,a.opcoes||{})})});
  return zipStore(arquivos);
}
window.gerarPlanilhaXlsx=gerarXlsx;
window.baixarPlanilhaXlsx=function(linhas,nomeArquivo,nomeAba,opcoes){
  var a=document.createElement('a');
  a.href=URL.createObjectURL(gerarXlsx(linhas,nomeAba,opcoes));
  a.download=nomeArquivo;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
};
})();
