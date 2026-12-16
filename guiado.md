# 🧭 Meu primeiro script guiado

Não sabe por onde começar? O assistente pergunta **uma coisa por vez**,
em português simples, e monta o script pronto para você.
Você não escreve código.

## Jeito 1: na página (celular ou computador)

Abra https://matheusfs92.github.io/fabrica-de-scripts/guiado.html

1. Toque no que você quer: vigia de notícias, resumo do dia,
   lembrete de conta, coletor de links, legenda automática
   ou organizador de arquivos.
2. Responda uma pergunta (o assunto, a conta, a página...).
3. Toque em **Baixar arquivo .py** (ou **Copiar código**).

## Jeito 2: no terminal

```
python guiado.py
```

Ele faz as mesmas perguntas e cria o arquivo na pasta atual.
Se o arquivo já existir, ele pergunta antes de sobrescrever.

## Como rodar o script que ele criou

- **Windows:** instale o Python marcando `Add python.exe to PATH`,
  abra o Prompt de Comando na pasta do arquivo e rode
  `python meu_vigia_noticias.py` (troque pelo nome do seu arquivo).
- **Android (Termux):** `pkg install python`, baixe o arquivo
  e rode `python meu_vigia_noticias.py`.

Para mudar depois, abra o arquivo e ajuste o bloco **AJUSTE AQUI**.

## Testar o assistente

```
python guiado.py --teste
```

Gera os 6 tipos com exemplo e confere a escrita de cada um,
sem executar os scripts gerados.
