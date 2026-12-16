# 📖 Dicionário de comandos — Fábrica de Scripts

Você não precisa decorar código. Procure pelo que quer fazer, copie o exemplo
e troque os valores. Comandos essenciais de Python em português simples.
Todos os exemplos foram executados no teste de 16/12/2026.
Página com busca: https://matheusfs92.github.io/fabrica-de-scripts/dicionario.html

## Começar

### `print()`

Mostra um texto ou valor na tela.
**Quando usar:** Para ver o resultado e conferir se o script chegou até ali.

```python
print("Oi, Matheus!")
```

**Sai na tela:** `Oi, Matheus!`

### `# comentário`

Linha que o Python ignora. Serve para explicar.
**Quando usar:** Para deixar recado para você mesmo no código.

```python
# isto é um recado
print("rodou")
```

**Sai na tela:** `rodou`

### `input()`

Pergunta algo e guarda a resposta como texto.
**Quando usar:** Quando o script precisa que você digite algo.

```python
resposta = input("Seu nome? ")
print("Oi,", resposta)
```

**Sai na tela:** `Oi, Matheus`

### `import`

Traz uma ferramenta pronta do Python.
**Quando usar:** Data, internet, arquivo, sorteio.

```python
import math
print(math.sqrt(9))
```

**Sai na tela:** `3.0`

## Guardar informação

### `variável =`

Guarda um valor com um nome, para usar depois.
**Quando usar:** Nome, preço, palavra vigiada, limite.

```python
nome = "Matheus"
print(nome)
```

**Sai na tela:** `Matheus`

### `int() / float()`

Transforma texto em número inteiro / com vírgula.
**Quando usar:** Depois do input(), antes de fazer conta.

```python
idade = int("33")
preco = float("9.90")
print(idade + 1, preco)
```

**Sai na tela:** `34 9.9`

### `dicionário { }`

Guarda pares nome: valor, como uma ficha.
**Quando usar:** Ficha de empresa: nome, cidade, vagas.

```python
empresa = {"nome": "Ditália", "cidade": "Monte Belo do Sul"}
print(empresa["nome"])
```

**Sai na tela:** `Ditália`

## Texto

### `str()`

Transforma número em texto.
**Quando usar:** Para juntar número dentro de uma frase.

```python
print("Tenho " + str(33) + " anos")
```

**Sai na tela:** `Tenho 33 anos`

### `f-string f"...{ }"`

Monta frase colocando valores dentro das chaves.
**Quando usar:** Mensagem de aviso com nome e preço.

```python
nome = "arroz"
preco = 8.5
print(f"O {nome} custa R$ {preco}")
```

**Sai na tela:** `O arroz custa R$ 8.5`

### `.lower() / .upper()`

Deixa o texto todo minúsculo / maiúsculo.
**Quando usar:** Comparar palavra sem importar maiúscula.

```python
print("Notícia".lower())
```

**Sai na tela:** `notícia`

### `in (dentro do texto)`

Pergunta se um pedaço está dentro do texto.
**Quando usar:** Achar palavra-chave numa manchete.

```python
manchete = "Fábrica fecha em São Leopoldo"
print("fecha" in manchete.lower())
```

**Sai na tela:** `True`

### `.strip() / .replace()`

strip tira espaços das pontas; replace troca um pedaço por outro.
**Quando usar:** Limpar texto que veio de site ou arquivo.

```python
print("  oi  ".strip())
print("preço velho".replace("velho", "novo"))
```

**Sai na tela:** `oi
preço novo`

### `.split() / .join()`

split corta o texto em pedaços; join junta pedaços com separador.
**Quando usar:** Separar palavras ou montar lista de nomes.

```python
palavras = "arroz feijão carne".split()
print(palavras)
print(", ".join(palavras))
```

**Sai na tela:** `['arroz', 'feijão', 'carne']
arroz, feijão, carne`

## Decidir

### `if / else`

Se a condição for verdade, faz uma coisa; senão, outra.
**Quando usar:** Avisar só se o preço baixar, por exemplo.

```python
preco = 8
if preco < 10:
    print("barato")
else:
    print("caro")
```

**Sai na tela:** `barato`

### `elif`

Testa outra condição quando a primeira falhou.
**Quando usar:** Vários casos: barato, normal, caro.

```python
preco = 10
if preco < 10:
    print("barato")
elif preco == 10:
    print("normal")
else:
    print("caro")
```

**Sai na tela:** `normal`

### `==  !=  <  >`

Compara: igual, diferente, menor, maior. Repare: igual é ==, um só = guarda valor.
**Quando usar:** Dentro do if.

```python
print(5 == 5, 5 != 3, 2 < 9)
```

**Sai na tela:** `True True True`

### `and / or / not`

Junta condições: e / ou / não.
**Quando usar:** Preço baixo E mercado perto.

```python
preco = 8
perto = True
if preco < 10 and perto:
    print("vale ir")
```

**Sai na tela:** `vale ir`

### `True / False / None`

Verdade / mentira / nada. Começam com letra maiúscula.
**Quando usar:** Interruptor ligado/desligado no script.

```python
ligado = True
print(ligado, None)
```

**Sai na tela:** `True None`

## Repetir

### `for`

Repete para cada item de uma lista.
**Quando usar:** Passar por notícias, arquivos, preços.

```python
for fruta in ["maçã", "banana"]:
    print(fruta)
```

**Sai na tela:** `maçã
banana`

### `while`

Repete enquanto a condição for verdade.
**Quando usar:** Contar até um limite. Cuidado para não repetir para sempre.

```python
n = 1
while n <= 3:
    print(n)
    n = n + 1
```

**Sai na tela:** `1
2
3`

### `range()`

Cria uma sequência de números.
**Quando usar:** Repetir um número certo de vezes.

```python
for n in range(3):
    print(n)
```

**Sai na tela:** `0
1
2`

### `break / continue`

break para a repetição; continue pula para a próxima volta.
**Quando usar:** Parar quando achou o que procurava.

```python
for n in range(5):
    if n == 2:
        break
    print(n)
```

**Sai na tela:** `0
1`

## Lista

### `lista [ ]`

Guarda vários itens em ordem, entre colchetes.
**Quando usar:** Manchetes, preços, nomes de arquivo.

```python
compras = ["arroz", "feijão"]
print(compras[0])
```

**Sai na tela:** `arroz`

### `.append()`

Coloca um item novo no fim da lista.
**Quando usar:** Guardar cada notícia nova achada.

```python
compras = ["arroz"]
compras.append("feijão")
print(compras)
```

**Sai na tela:** `['arroz', 'feijão']`

### `len()`

Conta quantos itens tem (lista ou texto).
**Quando usar:** Saber quantas notícias novas vieram.

```python
print(len(["a", "b", "c"]))
```

**Sai na tela:** `3`

### `sorted()`

Devolve a lista ordenada.
**Quando usar:** Ordenar preços ou nomes.

```python
print(sorted([9, 2, 5]))
```

**Sai na tela:** `[2, 5, 9]`

## Número e data

### `sum() / min() / max()`

Soma / menor / maior de uma lista de números.
**Quando usar:** Total da compra, menor preço.

```python
precos = [8, 12, 5]
print(sum(precos), min(precos), max(precos))
```

**Sai na tela:** `25 5 12`

### `round()`

Arredonda número com vírgula.
**Quando usar:** Mostrar preço com 2 casas.

```python
print(round(8.567, 2))
```

**Sai na tela:** `8.57`

### `datetime (data de hoje)`

Pega a data e hora de agora.
**Quando usar:** Carimbar o resumo do dia.

```python
from datetime import date
print(date.today().year)
```

**Sai na tela:** `2026`

## Função e erro

### `def (função)`

Cria um comando seu, para reusar sem repetir código.
**Quando usar:** Avisar, limpar texto, montar legenda.

```python
def avisar(nome):
    print("Aviso:", nome)
avisar("preço baixou")
```

**Sai na tela:** `Aviso: preço baixou`

### `return`

Devolve um valor de dentro da função.
**Quando usar:** Função que calcula e entrega o resultado.

```python
def dobro(n):
    return n * 2
print(dobro(4))
```

**Sai na tela:** `8`

### `try / except`

Tenta; se der erro, faz o plano B sem quebrar o script.
**Quando usar:** Site fora do ar, arquivo que não existe.

```python
try:
    numero = int("abc")
except ValueError:
    print("não é número")
```

**Sai na tela:** `não é número`

## Arquivo

### `open() ler arquivo`

Abre um arquivo de texto para ler.
**Quando usar:** Ler sua lista de palavras vigiadas.

```python
with open("exemplo.txt", "w", encoding="utf-8") as f:
    f.write("oi arquivo")
with open("exemplo.txt", encoding="utf-8") as f:
    print(f.read())
```

**Sai na tela:** `oi arquivo`

### `open() salvar arquivo`

Salva texto num arquivo. "w" apaga e escreve; "a" acrescenta no fim.
**Quando usar:** Salvar resumo, relatório, lista.

```python
with open("resumo.txt", "w", encoding="utf-8") as f:
    f.write("resumo do dia")
print("salvo")
```

**Sai na tela:** `salvo`

### `os.path.exists()`

Pergunta se o arquivo ou pasta existe.
**Quando usar:** Conferir antes de abrir.

```python
import os
print(os.path.exists("."))  # "." é a pasta atual
```

**Sai na tela:** `True`

### `json`

Guarda dados organizados em arquivo .json e lê de volta.
**Quando usar:** Guardar o que o vigia já viu.

```python
import json
dados = {"empresas": 61}
print(json.dumps(dados))
```

**Sai na tela:** `{"empresas": 61}`

## Internet

### `urllib (internet)`

Ferramenta para abrir página pública e preparar endereço com espaço e acento. O exemplo prepara o endereço, sem abrir site.
**Quando usar:** Ler RSS de notícias, página pública.

```python
from urllib.parse import quote
print(quote("São Leopoldo"))
```

**Sai na tela:** `S%C3%A3o%20Leopoldo`

### `time.sleep()`

Espera alguns segundos antes de continuar.
**Quando usar:** Pausa entre pedidos a um site, para não sobrecarregar.

```python
import time
time.sleep(0.1)
print("esperou e continuou")
```

**Sai na tela:** `esperou e continuou`
