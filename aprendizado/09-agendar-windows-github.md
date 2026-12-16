# 9. Agendar para rodar sozinho

**No Windows:** Agendador de Tarefas → Criar Tarefa Básica → escolha o horário → ação "Iniciar um programa" → programa `python`, argumentos o caminho do seu `.py`.

**No GitHub Actions (grátis, roda na nuvem):** crie `.github/workflows/vigia.yml` no seu repositório:

```yaml
name: vigia
on:
  schedule:
    - cron: "0 * * * *"   # de hora em hora (horário UTC)
  workflow_dispatch:       # botão para rodar na mão
jobs:
  rodar:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.12" }
      - run: python modelos/vigia_noticias.py
```

Atenção: horário do Actions é UTC. Brasília é UTC-3.
