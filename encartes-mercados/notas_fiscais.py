#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Leitor de notas fiscais (NF-e / NFC-e) do Matheus.
Uso:
  python3 notas_fiscais.py nota.xml outra.xml
  python3 notas_fiscais.py pasta_com_xmls/
  python3 notas_fiscais.py --foto foto-da-nota.jpg
O que faz:
  - Lê o XML da nota: loja, data, total e cada item (nome, quantidade,
    preço unitário). NÃO guarda CPF/CNPJ de comprador.
  - Da foto, tenta ler o QR code (se a biblioteca pyzbar estiver
    instalada) e extrai a chave de acesso de 44 dígitos. O QR sozinho
    não traz os itens: para os itens é preciso o XML da nota.
  - Guarda tudo em gastos.json ao lado do script (sem duplicar nota
    com a mesma chave), gera gastos.csv e mostra:
      * total gasto por mês
      * inflação pessoal: mesmo produto, preço unitário de um mês
        para o outro (só compara o que aparece em 2 meses ou mais)
Nada é enviado para a internet. Nunca inventa item nem preço.
"""
import argparse, csv, json, re, sys
import xml.etree.ElementTree as ET
from collections import defaultdict
from pathlib import Path

AQUI = Path(__file__).resolve().parent
ARQUIVO = AQUI / "gastos.json"


def texto(no, nome):
    """Acha uma tag pelo nome, ignorando o namespace do XML da NF-e."""
    for filho in no.iter():
        if filho.tag.rsplit("}", 1)[-1] == nome and filho.text:
            return filho.text.strip()
    return ""


def numero(s):
    try:
        return float(str(s).replace(",", "."))
    except Exception:
        return 0.0


def ler_xml(caminho):
    raiz = ET.parse(caminho).getroot()
    chave = ""
    for no in raiz.iter():
        if no.tag.rsplit("}", 1)[-1] == "infNFe":
            chave = re.sub(r"\D", "", no.get("Id", ""))
            break
    if not chave:
        chave = re.sub(r"\D", "", texto(raiz, "chNFe"))
    data = (texto(raiz, "dhEmi") or texto(raiz, "dEmi"))[:10]
    loja = ""
    for no in raiz.iter():
        if no.tag.rsplit("}", 1)[-1] == "emit":
            loja = texto(no, "xNome")
            break
    itens = []
    for det in raiz.iter():
        if det.tag.rsplit("}", 1)[-1] != "det":
            continue
        nome = texto(det, "xProd")
        if not nome:
            continue
        qtd = numero(texto(det, "qCom")) or 1
        unit = numero(texto(det, "vUnCom"))
        total_item = numero(texto(det, "vProd")) or round(qtd * unit, 2)
        itens.append({"produto": nome, "quantidade": qtd,
                      "preco_unitario": round(unit, 4) if unit else round(total_item / qtd, 4),
                      "total": round(total_item, 2)})
    total = numero(texto(raiz, "vNF")) or round(sum(i["total"] for i in itens), 2)
    if not data or not itens:
        raise ValueError("XML sem data ou sem itens — não parece NF-e/NFC-e")
    return {"chave": chave, "data": data, "loja": loja or "Loja não informada",
            "total": round(total, 2), "itens": itens, "origem": "xml"}


def chave_da_foto(caminho):
    """Tenta ler o QR code da foto. Precisa de: pip install pyzbar pillow
    (e a biblioteca zbar do sistema). Sem isso, avisa sem inventar."""
    try:
        from PIL import Image
        from pyzbar.pyzbar import decode
    except ImportError:
        return None, ("Para ler QR de foto instale: pip install pyzbar pillow "
                      "(no Windows/Android pode ser mais fácil usar a página "
                      "Encartes, que lê o QR pela câmera do celular).")
    for codigo in decode(Image.open(caminho)):
        conteudo = codigo.data.decode("utf-8", "ignore")
        m = re.search(r"\d{44}", re.sub(r"\D", "", conteudo)) or re.search(r"(\d{44})", conteudo)
        if m:
            return m.group(0), conteudo
        return None, f"QR lido, mas sem chave de 44 dígitos: {conteudo[:120]}"
    return None, "Nenhum QR code encontrado na foto. Tenta foto mais perto e sem reflexo."


def carregar():
    try:
        return json.loads(ARQUIVO.read_text("utf-8"))
    except Exception:
        return {"notas": []}


def relatorio(notas):
    por_mes = defaultdict(float)
    precos = defaultdict(dict)  # produto -> mes -> menor preço unitário
    for n in notas:
        mes = n["data"][:7]
        por_mes[mes] += n["total"]
        for i in n["itens"]:
            chave = i["produto"].strip().lower()
            atual = precos[chave].get(mes)
            if atual is None or i["preco_unitario"] < atual:
                precos[chave][mes] = i["preco_unitario"]
    print("\n💰 Gasto por mês")
    for mes in sorted(por_mes):
        print(f"  {mes}: R$ {por_mes[mes]:,.2f}".replace(",", "X").replace(".", ",").replace("X", "."))
    variacoes = []
    for produto, meses in precos.items():
        if len(meses) >= 2:
            ordenados = sorted(meses)
            primeiro, ultimo = ordenados[0], ordenados[-1]
            pct = (meses[ultimo] - meses[primeiro]) / meses[primeiro] * 100
            variacoes.append((pct, produto, primeiro, meses[primeiro], ultimo, meses[ultimo]))
    print("\n📈 Tua inflação pessoal (mesmo produto, mês contra mês)")
    if not variacoes:
        print("  Ainda nenhum produto aparece em 2 meses diferentes.")
        print("  Guarda as notas dos próximos meses que a comparação aparece sozinha.")
        return
    for pct, produto, m1, p1, m2, p2 in sorted(variacoes, reverse=True):
        seta = "🔺" if pct > 0.05 else "🔻" if pct < -0.05 else "➖"
        print(f"  {seta} {produto[:52]:52s} R$ {p1:.2f} ({m1}) → R$ {p2:.2f} ({m2})  {pct:+.1f}%")
    media = sum(v[0] for v in variacoes) / len(variacoes)
    print(f"\n  Média dos {len(variacoes)} produtos comparados: {media:+.1f}% no período.")


def main():
    ap = argparse.ArgumentParser(description="Lê notas fiscais XML/foto e guarda os gastos.")
    ap.add_argument("arquivos", nargs="*", help="arquivos .xml ou pasta com XMLs")
    ap.add_argument("--foto", help="foto da nota com QR code")
    args = ap.parse_args()
    dados = carregar()
    chaves = {n["chave"] for n in dados["notas"] if n.get("chave")}
    novas = 0
    caminhos = []
    for a in args.arquivos:
        p = Path(a)
        caminhos += sorted(p.glob("*.xml")) if p.is_dir() else [p]
    for caminho in caminhos:
        try:
            nota = ler_xml(caminho)
        except Exception as e:
            print(f"⚠️ {caminho.name}: não li ({e})")
            continue
        if nota["chave"] and nota["chave"] in chaves:
            print(f"↩️ {caminho.name}: nota já guardada, não dupliquei.")
            continue
        dados["notas"].append(nota)
        chaves.add(nota["chave"]); novas += 1
        print(f"✅ {nota['data']} · {nota['loja']} · R$ {nota['total']:.2f} · {len(nota['itens'])} itens")
    if args.foto:
        chave, info = chave_da_foto(args.foto)
        if chave:
            print(f"📷 QR lido. Chave de acesso: {chave}")
            print("   O QR não traz os itens. Baixa o XML da nota no portal da SEFAZ")
            print("   (ou pede o XML na loja) e roda este script com ele.")
            if chave in chaves:
                print("   Esta nota já está guardada.")
        else:
            print(f"📷 {info}")
    dados["notas"].sort(key=lambda n: n["data"])
    ARQUIVO.write_text(json.dumps(dados, ensure_ascii=False, indent=1), "utf-8")
    with open(AQUI / "gastos.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, delimiter=";")
        w.writerow(["data", "loja", "produto", "quantidade", "preco_unitario", "total_item", "total_nota"])
        for n in dados["notas"]:
            for i in n["itens"]:
                w.writerow([n["data"], n["loja"], i["produto"], i["quantidade"],
                            f"{i['preco_unitario']:.2f}", f"{i['total']:.2f}", f"{n['total']:.2f}"])
    print(f"\nGuardado em {ARQUIVO.name} (+ gastos.csv): {len(dados['notas'])} notas, {novas} novas.")
    if dados["notas"]:
        relatorio(dados["notas"])
    return 0


if __name__ == "__main__":
    sys.exit(main())
