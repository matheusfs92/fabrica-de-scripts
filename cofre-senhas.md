# 🔐 Cofre de senhas explicado

Regra número 1: **senha e token nunca vão dentro do código**, nem em print, nem em chat.
Se vazar, qualquer pessoa usa sua conta.

## Jeito certo no seu computador: variável de ambiente
```python
import os
chave = os.environ.get("MINHA_CHAVE")
if not chave:
    print("Falta definir MINHA_CHAVE")
```
No Windows (Prompt de Comando, só naquela janela):
```
set MINHA_CHAVE=valor-secreto
python meu_script.py
```

## Jeito certo no GitHub Actions: Secrets
1. No repositório: **Settings → Secrets and variables → Actions → New repository secret**.
2. Nome: `MINHA_CHAVE`. Valor: o segredo. Salve.
3. No workflow, passe para o script sem mostrar:
```yaml
env:
  MINHA_CHAVE: ${{ secrets.MINHA_CHAVE }}
```
4. O script lê com `os.environ.get("MINHA_CHAVE")`, igual ao exemplo acima.

## Se vazar
Troque a senha/token na hora, no site do serviço. Apagar o arquivo depois não resolve:
quem copiou, copiou.
