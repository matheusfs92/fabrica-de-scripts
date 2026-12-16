#!/usr/bin/env python3
"""Vídeos educativos da Fábrica de Scripts — telas legíveis + narração pt-BR.
Uso: python3 make_video.py [principal|android|todos]
Requer: Pillow, ffmpeg, tts (voz avocado_v2:vdc_31875_pt_br)."""
import subprocess, sys, textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

BASE = Path(__file__).parent
VOICE = "avocado_v2:vdc_31875_pt_br"
BG, CARD, INK, MUT, ACC, CODEBG, CODEINK = (11,18,38),(24,36,66),(245,247,255),(180,192,220),(245,176,65),(8,12,26),(160,230,170)
FB = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
FR = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FM = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

PRINCIPAL = [
 ("FÁBRICA DE SCRIPTS", "Como fazer um script funcionar, do zero", [],
  "Bem-vindo à Fábrica de Scripts. Neste vídeo, você vai aprender, do zero, a fazer um script funcionar no seu computador. Sem pressa e sem palavra difícil."),
 ("1. O QUE É UM SCRIPT?", "Uma receita que o computador segue sozinho",
  ["• Você escreve as ordens uma vez", "• O computador repete quantas vezes quiser", "• Exemplo: vigiar notícia todo dia, sem você abrir o jornal"],
  "Script é uma receita. Você escreve as ordens uma vez, e o computador segue sozinho, quantas vezes você quiser. Por exemplo: vigiar notícia todo dia, sem você precisar abrir o jornal."),
 ("2. INSTALE O PYTHON", "É o programa que lê o script",
  ["1. Entre em python.org", "2. Baixe a versão para Windows", "3. Na instalação, marque: Add Python to PATH", "4. Clique em Install Now"],
  "Primeiro, instale o Python, que é o programa que lê o script. Entre em python ponto org, baixe a versão para Windows e, na instalação, marque a caixinha Add Python to PATH. Isso é importante."),
 ("3. BAIXE UM MODELO PRONTO", "Não precisa começar do zero",
  ["github.com/matheusfs92/fabrica-de-scripts", "• Pasta: modelos", "• Comece pelo vigia_noticias.py", "• Botão Download, ou copie o código"],
  "Você não precisa começar do zero. Na Fábrica de Scripts, no GitHub, tem modelo pronto. Comece pelo vigia de notícias: baixe o arquivo ou copie o código e salve com o nome vigia underline notícias ponto py."),
 ("4. AJUSTE AQUI", "Só mexa no bloco do topo",
  ["# ===== AJUSTE AQUI =====", 'PALAVRAS = ["empresa fecha fábrica",', '            "demissão em massa"]', "# ======================="],
  "Abra o arquivo e mexa só no bloco Ajuste Aqui, bem no topo. Troque as palavras pelas suas. O resto do código você não precisa entender agora. Ele já vem pronto e comentado."),
 ("5. RODE O SCRIPT", "Um comando só",
  ["Abra o terminal na pasta do arquivo", "Digite:", "python vigia_noticias.py", "Aperte Enter e espere"],
  "Para rodar, abra o terminal na pasta onde está o arquivo, digite python, espaço, vigia underline notícias ponto py, e aperte Enter. Espere alguns segundos."),
 ("6. LEIA A SAÍDA", "O script responde na tela",
  ["- Título da notícia nova", "  link da notícia", "", 'Se aparecer "Nada novo", também deu certo:', "só não tinha notícia nova."],
  "O script responde na tela: mostra o título e o link de cada notícia nova. Se aparecer nada novo, também deu certo. Só quer dizer que não tinha notícia nova desde a última vez."),
 ("7. DEU ERRO? CALMA", "A última linha diz o problema",
  ["NameError = nome escrito errado", "FileNotFoundError = arquivo não achado", "SyntaxError = faltou aspas ou parêntese", "Leia a última linha, corrija, rode de novo"],
  "Se der erro, calma. Todo mundo erra. Leia a última linha da mensagem: ela diz o problema. Nome errado, arquivo não achado, faltou aspas. Corrija e rode de novo. Errar faz parte."),
 ("8. RODE SOZINHO TODO DIA", "Windows ou GitHub, de graça",
  ["Windows: Agendador de Tarefas", "→ criar tarefa diária com o comando", "", "GitHub Actions: roda na nuvem, grátis,", "mesmo com o computador desligado"],
  "Para rodar sozinho todo dia, use o Agendador de Tarefas do Windows, ou o GitHub Actions, que roda na nuvem de graça, mesmo com o seu computador desligado. O passo a passo está na Fábrica."),
 ("10. CLONADOR DE SITES", "Cópia do seu site para abrir offline",
  ["modelos/clonador_sites.py", "# AJUSTE AQUI: SITE, PASTA_SAIDA,", "# LIMITE_PAGINAS = 30", "python modelos\\clonador_sites.py --teste"],
  "Módulo extra: o clonador de sites. Ele baixa uma cópia do seu site para abrir sem internet. Ajuste o endereço, a pasta e o limite de páginas no bloco Ajuste Aqui, e teste primeiro com limite pequeno."),
 ("11. ABRA A CÓPIA OFFLINE", "E respeite as regras",
  ["python modelos\\clonador_sites.py", "  https://SEU-SITE/", "Abra copia-do-site/index.html", "⚠️ Só site seu ou com permissão"],
  "Rode com o endereço do seu site e abra o arquivo index dentro da pasta da cópia. Atenção: só clone site seu ou com permissão. O script respeita o robots e não entra em login nem burla paywall."),
 ("12. ONDE PEDIR AJUDA", "Você não está sozinho",
  ["• Trilha do zero: 10 lições curtas", "• Corretor de erro na Fábrica", "• Peça um script novo para a Muse", "matheusfs92.github.io/fabrica-de-scripts"],
  "Se travar, tem ajuda: a trilha do zero, com dez lições curtas, o corretor de erro, e você pode pedir um script novo para a Muse. Comece pequeno. Um script funcionando vale mais que dez planos."),
]

ANDROID = [
 ("SCRIPT NO CELULAR", "Android com Termux, do zero", [],
  "Agora a versão para celular Android. Com o Termux, seu celular vira um computador pequeno e roda script igual ao PC."),
 ("1. INSTALE O TERMUX", "É o terminal do celular",
  ["• Baixe o Termux (F-Droid ou Play Store)", "• Abra o aplicativo", "• Tela preta com letras = deu certo"],
  "Primeiro, instale o Termux, que é o terminal do celular. Baixe, abra o aplicativo, e se aparecer uma tela preta com letras, deu certo."),
 ("2. INSTALE O PYTHON", "Dois comandos, uma vez só",
  ["pkg update", "pkg install python", "", "Espere baixar. Pode demorar um pouco."],
  "Agora instale o Python com dois comandos: pkg update, e depois pkg install python. Espere baixar. Isso você faz uma vez só."),
 ("3. BAIXE O MODELO", "Direto da Fábrica de Scripts",
  ["pkg install git", "git clone https://github.com/", "  matheusfs92/fabrica-de-scripts", "cd fabrica-de-scripts/modelos"],
  "Baixe os modelos da Fábrica: instale o git, clone o repositório da Fábrica de Scripts e entre na pasta modelos. Está tudo lá, pronto e comentado."),
 ("4. AJUSTE AQUI", "Edite só o topo do arquivo",
  ["nano vigia_noticias.py", "", "# ===== AJUSTE AQUI =====", 'PALAVRAS = ["suas palavras aqui"]'],
  "Para ajustar, abra o arquivo com o nano e mexa só no bloco Ajuste Aqui, no topo. Troque pelas suas palavras. Para salvar: Control O, Enter. Para sair: Control X."),
 ("5. RODE NO CELULAR", "O mesmo comando do PC",
  ["python vigia_noticias.py", "", "A notícia nova aparece na tela,", "igualzinho ao computador."],
  "Para rodar, o mesmo comando do computador: python vigia underline notícias ponto py. A notícia nova aparece na tela do celular."),
 ("6. ERRO NO CELULAR", "A última linha continua mandando",
  ["command not found = falta instalar", "  → pkg install python", "NameError = nome escrito errado", "Leia, corrija, rode de novo"],
  "Deu erro? A última linha diz o problema. Command not found quer dizer que falta instalar alguma coisa. Leia, corrija e rode de novo."),
 ("7. AGENDE NO CELULAR", "Para rodar sozinho",
  ["pkg install cronie", "crontab -e", "0 9 * * * python ~/fabrica-de-scripts/", "  modelos/vigia_noticias.py"],
  "Para rodar sozinho todo dia às nove da manhã, instale o cronie e agende no crontab. Atenção: o Android pode fechar o Termux para economizar bateria. Desative a otimização de bateria para ele."),
 ("8. CLONADOR NO CELULAR", "Cópia do seu site, offline",
  ["cd ~/fabrica-de-scripts", "nano modelos/clonador_sites.py", "# SITE, PASTA_SAIDA, LIMITE_PAGINAS", "python modelos/clonador_sites.py --teste"],
  "Módulo extra: o clonador de sites também roda no celular. Ajuste o endereço, a pasta e o limite no bloco Ajuste Aqui, usando o nano, e teste com limite pequeno primeiro."),
 ("9. ABRA A CÓPIA OFFLINE", "E respeite as regras",
  ["python modelos/clonador_sites.py", "  https://SEU-SITE/", "Abra copia-do-site/index.html", "⚠️ Só site seu ou com permissão"],
  "Rode com o endereço do seu site e abra o index da pasta da cópia no navegador do celular. Só clone site seu ou com permissão: o script respeita o robots e não burla login nem paywall."),
 ("PRONTO!", "Seu celular vigiando por você",
  ["• Comece pelo vigia de notícias", "• Trilha do zero na Fábrica", "matheusfs92.github.io/fabrica-de-scripts"],
  "Pronto. Seu celular vigiando notícia por você. Comece pequeno, um script de cada vez, e peça ajuda na Fábrica quando travar."),
]

def font(p, s): return ImageFont.truetype(p, s)

def slide(w, h, title, sub, lines, idx, total, out):
    img = Image.new("RGB", (w, h), BG); d = ImageDraw.Draw(img)
    m = int(w*0.07)
    d.rounded_rectangle([m, int(h*0.06), w-m, int(h*0.94)], radius=36, fill=CARD)
    x, y = m+int(w*0.045), int(h*0.11)
    ts = 64 if w > h else 58
    for ln in textwrap.wrap(title, width=22 if w < h else 34):
        d.text((x, y), ln, font=font(FB, ts), fill=ACC); y += int(ts*1.18)
    y += 14
    ss = 40 if w > h else 38
    for ln in textwrap.wrap(sub, width=38 if w < h else 52):
        d.text((x, y), ln, font=font(FB, ss), fill=INK); y += int(ss*1.25)
    y += 30
    code = any(l.startswith(("#", "python", "pkg", "git", "cd ", "nano", "crontab", "0 9", "PALAVRAS", "            ", "  matheus", "  modelos")) for l in lines)
    if lines:
        bh = int(h*0.94) - y - int(h*0.10)
        d.rounded_rectangle([x, y, w-m-int(w*0.045), y+bh], radius=24, fill=CODEBG)
        cy = y + 34; ls = 38 if w > h else 34
        for ln in lines:
            f = font(FM if code else FR, ls)
            col = CODEINK if code else INK
            for part in textwrap.wrap(ln, width=44 if w < h else 62) or [""]:
                d.text((x+36, cy), part, font=f, fill=col); cy += int(ls*1.45)
    d.text((x, int(h*0.94)-64), f"Fábrica de Scripts  •  {idx}/{total}", font=font(FR, 30), fill=MUT)
    img.save(out)

def dur(p):
    r = subprocess.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",str(p)],capture_output=True,text=True)
    return float(r.stdout.strip())

def build(name, slides, w, h, audio_name=None):
    d = BASE/name; d.mkdir(parents=True, exist_ok=True)
    ad = BASE/(audio_name or name); ad.mkdir(parents=True, exist_ok=True)
    segs = []
    for i,(t,s,lines,narr) in enumerate(slides,1):
        png, mp3, seg = d/f"{i:02d}.png", ad/f"{i:02d}.mp3", d/f"{i:02d}.mp4"
        slide(w,h,t,s,lines,i,len(slides),png)
        if not mp3.exists():
            subprocess.run(["tts","--language","pt_BR","--voice",VOICE,"--text",narr,"--output",str(mp3)],check=True)
        total = dur(mp3) + 0.7
        subprocess.run(["ffmpeg","-y","-loop","1","-i",str(png),"-i",str(mp3),
            "-filter_complex","[1:a]apad=pad_dur=0.7[a]","-map","0:v","-map","[a]",
            "-t",f"{total:.2f}","-r","30","-c:v","libx264","-crf","28","-preset","medium","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k",str(seg)],
            check=True,capture_output=True)
        segs.append(seg); print(name,i,t,f"{total:.1f}s")
    lst = d/"lista.txt"; lst.write_text("".join(f"file '{s.name}'\n" for s in segs))
    out = BASE/f"{name}.mp4"
    subprocess.run(["ffmpeg","-y","-f","concat","-safe","0","-i",str(lst),"-c","copy",str(out)],check=True,capture_output=True)
    print("OK",out,f"{dur(out):.1f}s",f"{out.stat().st_size/1e6:.1f}MB")
    return out

if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv)>1 else "todos"
    if what in ("principal","todos"): build("video-fabrica-scripts", PRINCIPAL, 1920, 1080)
    if what in ("vertical","todos"): build("video-fabrica-scripts-vertical", PRINCIPAL, 1080, 1920, audio_name="video-fabrica-scripts")
    if what in ("android","todos"): build("video-fabrica-scripts-android", ANDROID, 1080, 1920)
