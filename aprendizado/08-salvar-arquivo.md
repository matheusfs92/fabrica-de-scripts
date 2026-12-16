# 8. Salvar em arquivo

```python
from pathlib import Path
Path("anotacao.txt").write_text("Funcionou!", encoding="utf-8")
print(Path("anotacao.txt").read_text(encoding="utf-8"))
```

Script bom guarda o que achou: resumo, lista de vistos, preço de ontem. Sem guardar, ele esquece tudo a cada rodada.

**Exercício:** salve seu nome e leia de volta.
