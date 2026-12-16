# 📱 Script no celular (Termux)

Dá para vigiar sem computador, no Android.

## Passo a passo
1. Instale o **Termux** (de preferência pela F-Droid, a versão da Play Store é antiga).
2. Abra o Termux e atualize: `pkg update`
3. Instale o Python: `pkg install python`
4. Confira: `python --version`
5. Crie seu script: `nano oi.py`, escreva `print("Oi do celular!")`, salve com Ctrl+O, Enter, Ctrl+X.
6. Rode: `python oi.py`
7. Para baixar um modelo da Fábrica: `pkg install git` e depois
   `git clone https://github.com/matheusfs92/fabrica-de-scripts`
8. Rode um modelo: `cd fabrica-de-scripts && python modelos/legenda_automatica.py`

## Avisos honestos
- O Android pode matar o Termux para economizar bateria: vigia 24h no celular é frágil.
  Para rodar sozinho de verdade, GitHub Actions é mais confiável.
- Não guarde senha em arquivo no celular; veja [cofre-senhas.md](cofre-senhas.md).
