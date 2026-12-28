#!/usr/bin/env python3
"""Cópia MANUAL de encarte do Instagram para dentro do site.

Quando o Instagram bloqueia o robô do coletor diário (tela de login
no /embed/), a Muse copia à mão pela conta conectada do Matheus:

  python3 copiar_manual_instagram.py Maxireal

O que faz, para cada encarte de encartes-instagram.json cujo mercado
contém o texto dado:
1. instagram-cli post --url ...        -> id do post (conta conectada)
2. instagram-cli media-understanding   -> páginas do carrossel
3. hatch-zeitgeist em cada página      -> imagem da página
4. baixa com as MESMAS travas do coletor (HTTPS público, assinatura
   do arquivo, sha256, miniatura) para arquivos/<id-do-encarte>/
5. grava em arquivos.json (status "salvo neste site") e atualiza
   dados.json (capa local + páginas guardadas), sem duplicar:
   entrada antiga do mesmo mercado/título/fonte com id colidido sai.

Só roda no ambiente da Muse (usa a conta conectada); o coletor
diário no GitHub Actions continua vigiando e PRESERVA a cópia
manual (arquivos.json é mesclado, nunca apagado). Nada é postado,
curtido ou alterado no Instagram — só leitura.
"""
import json
import re
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import coletor  # noqa: E402  (slug, salvar_arquivo, id_encarte_post...)

INSTAGRAM_CLI = "/opt/hatch/bin/instagram-cli"
ZEITGEIST = "/opt/hatch/bin/hatch-zeitgeist"


def rodar(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    if r.returncode != 0:
        raise RuntimeError(f"{' '.join(cmd[:3])}... falhou "
                           f"(exit {r.returncode}): {r.stderr.strip()[:300]}")
    return json.loads(r.stdout)


def conta_id():
    contas = rodar([INSTAGRAM_CLI, "accounts"]).get("accounts", [])
    if not contas:
        raise RuntimeError("nenhuma conta de Instagram conectada")
    return contas[0]["user_fbid"]


def paginas_do_post(conta, url):
    """URLs das imagens de todas as páginas do carrossel, na ordem."""
    post = rodar([INSTAGRAM_CLI, "post", "--account-id", conta,
                  "--url", url])["posts"][0]
    info = rodar([INSTAGRAM_CLI, "media-understanding",
                  "--account-id", conta,
                  "--media-ids", post["post_id"]])["media"][0]
    filhos = (info.get("unified_media") or {}).get("children") or []
    if not filhos:                      # imagem única
        filhos = [{"media_id": post["post_id"]}]
        permalinks = {post["post_id"]: url}
    else:
        permalinks = {}
        ids = [f["media_id"] for f in filhos]
        for i in range(0, len(ids), 20):
            lote = rodar([INSTAGRAM_CLI, "media-understanding",
                          "--account-id", conta,
                          "--media-ids", ",".join(ids[i:i + 20])])
            for m in lote.get("media", []):
                permalinks[m["media_id"]] = \
                    (m.get("unified_media") or {}).get("permalink", "")
    imagens = []
    for f in filhos:
        link = permalinks.get(f["media_id"], "")
        if not link:
            raise RuntimeError(f"página {f['media_id']} sem permalink")
        dados = rodar([ZEITGEIST, "--post-url", link,
                       "--raw", "--no-save"])
        img = dados.get("thumbnail_url") or ""
        if not img:
            raise RuntimeError(f"página {link} sem imagem")
        imagens.append(img)
    return imagens


def main():
    filtro = sys.argv[1] if len(sys.argv) > 1 else ""
    # 2º argumento opcional: trecho do título ou da URL, para copiar
    # só o encarte novo sem reler todos os antigos do mercado.
    filtro2 = sys.argv[2].lower() if len(sys.argv) > 2 else ""
    if not filtro:
        print(__doc__)
        return 2
    config = json.loads((AQUI / "encartes-instagram.json").read_text("utf-8"))
    itens = [i for i in config.get("encartes", [])
             if filtro.lower() in i["mercado"].lower()
             and (not filtro2 or filtro2 in i["titulo"].lower()
                  or filtro2 in i["url"].lower())]
    if not itens:
        print(f"nenhum encarte com mercado contendo '{filtro}'")
        return 1
    conta = conta_id()
    indice = json.loads((AQUI / "arquivos.json").read_text("utf-8"))
    ja_salvos = {a["url_original"]: a
                 for e in indice.get("encartes", [])
                 for a in e.get("arquivos", [])}
    hoje = (datetime.now(timezone.utc) - timedelta(hours=3)).date()
    novos_ids, resumo = set(), []
    for item in itens:
        id_encarte = coletor.id_encarte_post(item["mercado"],
                                             item["titulo"], item["url"])
        novos_ids.add(id_encarte)
        try:
            imagens = paginas_do_post(conta, item["url"])
        except Exception as e:
            # Post antigo pode ter saído do ar: não derruba os novos
            # nem apaga a cópia já guardada; só avisa e segue.
            print(f"aviso: {item['titulo']} não deu para reler ({e}); "
                  "cópia anterior preservada")
            continue
        arquivos = []
        for n, url_img in enumerate(imagens, 1):
            rotulo = "capa" if n == 1 else f"pagina-{n:02d}"
            reg = coletor.salvar_arquivo(url_img, id_encarte, rotulo,
                                         ja_salvos)
            if not reg:
                raise RuntimeError(
                    f"{item['titulo']}: página {n} não baixou/conferiu")
            if all(reg["sha256"] != a["sha256"] for a in arquivos):
                arquivos.append(reg)
        vigente = False
        try:
            ini = datetime.strptime(item["inicio"], "%d/%m/%Y").date()
            fim = datetime.strptime(item["fim"], "%d/%m/%Y").date()
            vigente = ini <= hoje <= fim
        except Exception:
            pass
        entrada = {
            "tipo": "mercado", "nome": item["mercado"],
            "titulo": item["titulo"],
            "validade": f"{item['inicio']} a {item['fim']}",
            "vigente": vigente, "fonte_url": item["url"],
            "id": id_encarte,
            "arquivos": sorted(arquivos, key=lambda a: a["arquivo"]),
            "total_bytes": sum(a["bytes"] for a in arquivos),
            "conferido_em": datetime.now(timezone.utc).isoformat(),
            "status": "salvo neste site",
            "copiado_manual_em": datetime.now(timezone.utc).isoformat(),
        }
        indice["encartes"] = [
            e for e in indice.get("encartes", [])
            if not (e.get("nome") == item["mercado"] and (
                e.get("id") == id_encarte
                or e.get("fonte_url") == item["url"]
                or e.get("titulo") == item["titulo"]))]
        indice["encartes"].append(entrada)
        resumo.append((item["titulo"], len(arquivos), id_encarte))
        # Grava já: falha num post seguinte não perde este encarte.
        indice["atualizado_em"] = datetime.now(timezone.utc).isoformat()
        (AQUI / "arquivos.json").write_text(
            json.dumps(indice, ensure_ascii=False, indent=1), "utf-8")
        print(f"copiado: {item['titulo']} — {len(arquivos)} página(s) "
              f"-> arquivos/{id_encarte}/")
    indice["encartes"].sort(
        key=lambda e: (e["tipo"], not e.get("vigente"),
                       e["nome"], e["titulo"]))
    indice["atualizado_em"] = datetime.now(timezone.utc).isoformat()
    (AQUI / "arquivos.json").write_text(
        json.dumps(indice, ensure_ascii=False, indent=1), "utf-8")

    # dados.json: capa local, id novo e aviso honesto (não "bloqueou")
    dados = json.loads((AQUI / "dados.json").read_text("utf-8"))
    por_fonte = {e["fonte_url"]: e for e in indice["encartes"]
                 if e.get("arquivos")}
    for e in dados.get("encartes", []):
        guardado = por_fonte.get(e.get("link", ""))
        if guardado and e.get("mercado") in {i["mercado"] for i in itens}:
            e["id"] = guardado["id"]
            e["capa"] = guardado["arquivos"][0]["arquivo"]
            e["paginas_guardadas"] = len(guardado["arquivos"])
    dados["avisos"] = [
        a for a in dados.get("avisos", [])
        if not any(i["mercado"] in a and i["titulo"] in a
                   and "não deu para copiar" in a for i in itens)]
    for titulo, n, _ in resumo:
        mercado = itens[0]["mercado"]
        dados["avisos"].append(
            f"{mercado}: encarte '{titulo}' copiado manualmente "
            f"para dentro do site ({n} página(s) guardadas).")
    (AQUI / "dados.json").write_text(
        json.dumps(dados, ensure_ascii=False, indent=1), "utf-8")

    # historico.json: troca as entradas colididas pelos 9 encartes
    # certos (mesmo mercado), sem apagar preço nenhum.
    try:
        hist = json.loads((AQUI / "historico.json").read_text("utf-8"))
        mercados = {i["mercado"] for i in itens}
        hist["encartes"] = [e for e in hist.get("encartes", [])
                            if e.get("mercado") not in mercados]
        hist["encartes"] += [e for e in dados.get("encartes", [])
                             if e.get("mercado") in mercados]
        hist["atualizado_em"] = datetime.now(timezone.utc).isoformat()
        (AQUI / "historico.json").write_text(
            json.dumps(hist, ensure_ascii=False, indent=1), "utf-8")
    except Exception as e:
        print("aviso: historico.json não atualizado:", e)
    total = sum(len(e["arquivos"]) for e in indice["encartes"])
    print(f"índice: {len(indice['encartes'])} encartes, "
          f"{total} arquivos salvos no site")
    return 0


if __name__ == "__main__":
    sys.exit(main())
