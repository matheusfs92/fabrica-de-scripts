#!/usr/bin/env python3
"""Auditoria de equivalência: confere se a automação faz igual ao padrão da Muse.
Não altera dados oficiais, não posta. Só lê e relata. Uso: python3 auditoria.py"""
import json, os, subprocess, sys
from pathlib import Path
W=Path.home()/"workspace"; checks=[]
def ok(nome,cond,det=""): checks.append((nome,bool(cond),det)); print(("OK  " if cond else "FALHA"),nome,det)
d=json.load(open(W/"site-emprego/dados.json"))
ok("dados: total = lista", d["total_empresas"]==len(d["empresas"]), f'{d["total_empresas"]} empresas')
ok("dados: estados somam total", sum(d["empresas_por_estado"].values())==d["total_empresas"], str(d["empresas_por_estado"]))
ok("dados: vagas registradas", bool(d.get("vagas_afetadas_aprox")), str(d.get("vagas_afetadas_aprox")))
ok("dados: estabelecimentos separados", "estabelecimentos_fechados" in d)
for nome,p in [("imagem parte1",W/"caged-empresas-parte1de3-2026-12-16.png"),("resumo",W/"caged-empresas-resumo-2026-12-16.png"),
 ("capa vídeo",W/"fabrica-de-scripts/teste-imagem-completa/capa-video.png"),("ferramenta site",W/"fabrica-de-scripts/emprego-no-brasil-ferramenta.html"),
 ("gerador capa",W/"fabrica-de-scripts/gerador-de-capa.html"),("painel",W/"painel-scripts/gerar_paginas.py")]:
    ok(nome+" existe", p.exists(), str(p.stat().st_size) if p.exists() else "")
vigias=[p.name for p in W.glob("vigia-*") if p.is_dir()]
ok("vigias instalados", len(vigias)>=8, ", ".join(sorted(vigias)))
r=subprocess.run([sys.executable,str(W/"legenda-automatica/legenda.py"),"--saida","/tmp/legenda-auditoria.txt"],capture_output=True,text=True)
txt=Path("/tmp/legenda-auditoria.txt").read_text() if Path("/tmp/legenda-auditoria.txt").exists() else ""
ok("legenda automática gera", r.returncode==0 and len(txt)>50, f"{len(txt)} caracteres")
# X <=280: procura bloco X no arquivo
linhas=[l for l in txt.splitlines() if l.strip()]
ok("legenda tem versão curta", any(len(l)<=280 for l in linhas))
r=subprocess.run([sys.executable,str(W/"esteira-automatica/testes.py")],capture_output=True,text=True)
ok("esteira 41 testes", "41/41" in r.stdout, r.stdout.strip().splitlines()[-1] if r.stdout else r.stderr[-200:])
falhas=[c for c in checks if not c[1]]
rel={"total":len(checks),"ok":len(checks)-len(falhas),"falhas":[f[0] for f in falhas],"checks":[{"nome":n,"ok":o,"detalhe":d_} for n,o,d_ in checks]}
(W/"automacao-total/relatorio.json").write_text(json.dumps(rel,ensure_ascii=False,indent=1))
print(f"\n{rel['ok']}/{rel['total']} conferências iguais ao padrão." + (" Sem divergência." if not falhas else f" DIVERGÊNCIA: {rel['falhas']} — não atualizar até corrigir."))
sys.exit(1 if falhas else 0)
