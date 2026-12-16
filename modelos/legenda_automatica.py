# Legenda automática — modelo da Fábrica de Scripts
# O que faz: monta legenda de post (Facebook completa + X até 280 letras).
# Como rodar:  python legenda_automatica.py
# ===== AJUSTE AQUI =====
TITULO = "🚨 Título do post"
CORPO = "Explique aqui o que aconteceu, com fonte."
PERGUNTA = "Na sua cidade também aconteceu? Conta aqui 👇"
LINK = "matheusfs92.github.io/emprego-no-brasil"
# =======================

def main():
    facebook = f"{TITULO}\n\n{CORPO}\n\n{PERGUNTA}\n\nDados completos e fontes: {LINK}"
    x = f"{TITULO} {CORPO} {PERGUNTA} {LINK}"
    if len(x) > 280:  # corta o corpo, nunca o link
        sobra = len(x) - 280
        x = f"{TITULO} {CORPO[:len(CORPO)-sobra-1]}… {PERGUNTA} {LINK}"
    print("=== FACEBOOK ===\n" + facebook)
    print(f"\n=== X ({len(x)}/280) ===\n" + x)

if __name__ == "__main__":
    main()
