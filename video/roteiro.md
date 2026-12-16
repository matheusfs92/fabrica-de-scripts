# Roteiro — Vídeo educativo da Fábrica de Scripts

Narração em português simples, voz avocado_v2:vdc_31875_pt_br, telas próprias legíveis (letra grande, margens). Gerador: `make_video.py` nesta pasta.

## Vídeo principal (Windows) — landscape 1920x1080 + vertical 1080x1920
1. Abertura — Fábrica de Scripts, do zero
2. O que é um script (receita que o computador segue)
3. Instalar o Python (python.org, marcar Add Python to PATH)
4. Baixar modelo pronto (vigia_noticias.py)
5. Ajustar só o bloco AJUSTE AQUI
6. Rodar: `python vigia_noticias.py`
7. Ler a saída ("Nada novo" também é sucesso)
8. Erro comum: ler a última linha
9. Rodar sozinho: Agendador de Tarefas / GitHub Actions
10. Onde pedir ajuda

## Vídeo Android/Termux — vertical 1080x1920
1. Abertura — script no celular
2. Instalar o Termux
3. `pkg update` + `pkg install python`
4. Baixar a Fábrica com git clone
5. Ajustar com nano (Ctrl+O salva, Ctrl+X sai)
6. Rodar igual ao PC
7. Erro comum (command not found)
8. Agendar com cronie/crontab + otimização de bateria
9. Fechamento

## Arquivos
- `video-fabrica-scripts.mp4` — principal landscape (YouTube/site)
- `video-fabrica-scripts-vertical.mp4` — principal vertical (celular/Reels/Shorts)
- `video-fabrica-scripts-android.mp4` — Android/Termux vertical
- `legenda.txt` — legenda pronta para postar (não postado sem autorização do Matheus)

## Módulo clonador de sites (nos dois vídeos)
Script real do repo: `modelos/clonador_sites.py`, guia `clonador-de-sites.md`.
- Windows: ajustar SITE/PASTA_SAIDA/LIMITE_PAGINAS, `python modelos\clonador_sites.py --teste`, rodar com o endereço, abrir `copia-do-site/index.html`.
- Android/Termux: mesmo ajuste com nano, `python modelos/clonador_sites.py`, abrir a cópia no navegador.
- Avisos: só site seu ou com permissão, respeita robots.txt, não entra em login, não burla paywall/captcha, começar com limite pequeno.
