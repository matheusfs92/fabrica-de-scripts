/* Gera .xlsx de verdade no navegador (sem biblioteca), para abrir em colunas
   separadas no Excel/Planilhas Google do Android. CSV com ";" abria tudo
   numa coluna só no celular do Matheus (21/12/2026). */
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
function planilhaXML(linhas,opcoes){
  opcoes=opcoes||{};
  var larguras=[];
  linhas.forEach(function(l){l.forEach(function(v,i){
    if(opcoes.larguras&&opcoes.larguras[i]){larguras[i]=opcoes.larguras[i];return}
    var t=String(v==null?'':v).length;
    // Celular: coluna estreita com quebra de texto, nunca larga/cortada.
    larguras[i]=Math.max(larguras[i]||11,Math.min(24,t+2));
  })});
  var cols=larguras.map(function(w,i){return '<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+w+'" customWidth="1"/>'}).join('');
  var lucroCols=opcoes.colunasLucro||[];
  function alturaLinha(l,r){
    if(r===0)return 36;
    var maxLinhas=1;
    l.forEach(function(v,i){
      if(typeof v==='string'&&v.length>0){
        var porLinha=Math.max(8,(larguras[i]||12)-1);
        maxLinhas=Math.max(maxLinhas,Math.ceil(v.length/porLinha));
      }
    });
    return Math.min(64,Math.max(21,maxLinhas*15+6));
  }
  var rows=linhas.map(function(l,r){
    var celulas=l.map(function(v,c){
      var ref=letraColuna(c)+(r+1);
      if(v===''||v==null)return '<c r="'+ref+'" s="4"/>';
      if(r>0&&ehNumero(v)){
        var num=Number(v),estilo;
        if(lucroCols.indexOf(c)>=0)estilo=num>=0?'5':'6';
        else estilo=Number.isInteger(num)?'3':'2';
        return '<c r="'+ref+'" s="'+estilo+'"><v>'+num+'</v></c>';
      }
      return '<c r="'+ref+'" s="'+(r===0?'1':'4')+'" t="inlineStr"><is><t xml:space="preserve">'+esc(v)+'</t></is></c>';
    }).join('');
    return '<row r="'+(r+1)+'" ht="'+alturaLinha(l,r)+'" customHeight="1">'+celulas+'</row>';
  }).join('');
  var ultima=letraColuna(Math.max(0,(linhas[0]||[]).length-1))+Math.max(1,linhas.length);
  var congelaCol=opcoes.congelarColunas||0;
  var pane='<pane '+(congelaCol?'xSplit="'+congelaCol+'" ':'')+'ySplit="1" topLeftCell="'+letraColuna(congelaCol)+'2" activePane="'+(congelaCol?'bottomRight':'bottomLeft')+'" state="frozen"/>';
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'+
  '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'+
  '<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>'+
  '<sheetViews><sheetView workbookViewId="0" zoomScale="95">'+pane+'<selection activeCell="A2" sqref="A2"/></sheetView></sheetViews>'+
  '<sheetFormatPr defaultRowHeight="21"/><cols>'+cols+'</cols>'+
  '<sheetData>'+rows+'</sheetData><autoFilter ref="A1:'+ultima+'"/>'+
  '<pageSetup orientation="landscape" paperSize="9" fitToWidth="1" fitToHeight="0"/>'+
  '<pageMargins left="0.25" right="0.25" top="0.4" bottom="0.4" header="0.2" footer="0.2"/>'+
  '<printOptions horizontalCentered="1"/></worksheet>';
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
  var aba=String(nomeAba||'Planilha').replace(/[\\/?*[\]:]/g,' ').slice(0,31)||'Planilha';
  return zipStore([
    {nome:'[Content_Types].xml',conteudo:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'},
    {nome:'_rels/.rels',conteudo:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'},
    {nome:'xl/workbook.xml',conteudo:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="'+esc(aba)+'" sheetId="1" r:id="rId1"/></sheets></workbook>'},
    {nome:'xl/_rels/workbook.xml.rels',conteudo:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'},
    {nome:'xl/styles.xml',conteudo:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="164" formatCode="#,##0.00"/></numFmts><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="12"/><color rgb="FF0B6B4F"/><name val="Calibri"/></font><font><b/><sz val="12"/><color rgb="FFC81E1E"/><name val="Calibri"/></font></fonts><fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0B7A6E"/><bgColor rgb="FF0B7A6E"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD9F2E4"/><bgColor rgb="FFD9F2E4"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFDE3E0"/><bgColor rgb="FFFDE3E0"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="7"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center" horizontal="center"/></xf><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf><xf numFmtId="1" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf><xf numFmtId="164" fontId="2" fillId="3" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf><xf numFmtId="164" fontId="3" fillId="4" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" horizontal="right"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'},
    {nome:'xl/worksheets/sheet1.xml',conteudo:planilhaXML(linhas,opcoes)}
  ]);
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
