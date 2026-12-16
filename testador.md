# 🧪 Testador de script

Confere se um script Python está **escrito certo** antes de rodar — sem
executar o código. Nada roda, nada é apagado, nada vai para a internet.

- **Página (conferência rápida):**
  https://matheusfs92.github.io/fabrica-de-scripts/testador.html
  Cole o código, aperte **Testar**. Ela aponta a linha e explica em
  português simples: faltou dois-pontos, aspas sem fechar, parêntese
  aberto, `=` dentro do `if` (o certo é `==`), `print` sem parênteses,
  recuo misturando tab e espaço, aspa curva colada do WhatsApp/Word.
- **Script local (teste completo de sintaxe):** [`testador.py`](testador.py)
  usa o próprio Python (`compile`/`ast`, só biblioteca padrão) para ler e
  conferir, apontar a linha com setinha e sugerir a correção. Também avisa
  de trechos perigosos: apagar arquivo/pasta, rodar comando do sistema,
  senha ou token escritos no código.

## Como usar

Windows, Android (Termux) ou qualquer lugar com Python:

```
python testador.py meu_script.py
python testador.py --teste
```

O `--teste` roda exemplos certos e errados de propósito, para você ver
como ele responde. Código de saída: `0` = sintaxe certa, `1` = problema.

## Limites honestos

- A **página** faz conferência rápida por regras dos erros mais comuns.
  Quem faz o teste completo de sintaxe é o `testador.py`, com o Python
  de verdade.
- **Sintaxe certa não quer dizer script certo.** O código pode estar bem
  escrito e mesmo assim fazer a coisa errada (erro de lógica). Rode
  primeiro em modo `--teste`/simulação.
- O testador **não executa** o código testado, de propósito. Executar
  código desconhecido “para testar” é justamente o perigo.
- Nunca rode código de desconhecido sem entender o que ele faz. Se tiver
  aviso de apagar arquivo, comando do sistema ou senha no código, pare
  e confira antes.

Erro já aconteceu e você quer entender a mensagem? Veja o
[corretor de erro](corretor-erro.md). Senha fora do código:
[cofre de senhas](cofre-senhas.md).
