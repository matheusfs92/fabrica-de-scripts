# Resumo/lembrete diário — modelo da Fábrica de Scripts
# O que faz: monta um textinho de resumo do dia e salva em arquivo.
# Agende no Windows (Agendador de Tarefas) ou no GitHub Actions.
# Como rodar:  python resumo_diario.py
from datetime import date
from pathlib import Path

# ===== AJUSTE AQUI =====
TAREFAS = ["Conferir vigias", "Olhar o resumo das 18:33"]  # suas tarefas
# =======================

def main():
    hoje = date.today().strftime("%d/%m/%Y")
    linhas = [f"Resumo de {hoje}", ""]
    linhas += [f"[ ] {t}" for t in TAREFAS]
    texto = "\n".join(linhas)
    print(texto)
    Path(__file__).with_name(f"resumo-{date.today().isoformat()}.txt").write_text(texto, encoding="utf-8")
    print("\nSalvo em arquivo ao lado do script.")

if __name__ == "__main__":
    main()
