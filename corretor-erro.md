# 🩹 Corretor de erro

Colou um erro e não entendeu nada? Ache o nome dele aqui.
Regra de ouro: **leia a última linha** da mensagem — é ela que diz o que foi.

## ModuleNotFoundError
**O que é:** Falta instalar uma biblioteca, ou o nome está escrito errado.

**Como arrumar:** Confira a escrita; se for biblioteca de fora, instale com pip. Os modelos da Fábrica usam só biblioteca padrão, então esse erro costuma ser nome trocado.

## NameError
**O que é:** Você usou um nome que o Python não conhece (variável não criada ou escrita diferente).

**Como arrumar:** Confira se criou a variável antes e se escreveu igual, letra por letra.

## IndentationError
**O que é:** Espaço no começo da linha errado. Python é chato com isso.

**Como arrumar:** Use 4 espaços por nível e não misture tab com espaço.

## SyntaxError
**O que é:** Faltou fechar parêntese, aspas ou dois-pontos.

**Como arrumar:** Olhe a linha indicada e a de cima; conte parênteses e aspas.

## FileNotFoundError
**O que é:** O arquivo ou pasta não existe naquele caminho.

**Como arrumar:** Confira o nome e a pasta; rode o script de dentro da pasta certa.

## TypeError
**O que é:** Misturou tipos, tipo somar texto com número.

**Como arrumar:** Transforme com str() para texto ou int()/float() para número.

## KeyError
**O que é:** Pediu uma chave que não existe no dicionário.

**Como arrumar:** Confira as chaves ou use .get('chave') para não quebrar.

## PermissionError
**O que é:** Sem permissão para ler/escrever ali.

**Como arrumar:** Feche o arquivo aberto em outro programa e evite pasta do sistema.

## UnicodeDecodeError
**O que é:** Arquivo com acento lido na codificação errada.

**Como arrumar:** Abra com encoding='utf-8'.

## ZeroDivisionError
**O que é:** Dividiu por zero.

**Como arrumar:** Confira o divisor antes de dividir.

Página com busca: [corretor-erro.html](https://matheusfs92.github.io/fabrica-de-scripts/corretor-erro.html)
