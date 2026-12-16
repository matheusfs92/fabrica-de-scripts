# 📖 Dicionário de comandos
**164 comandos de uso comum** em três camadas — Essencial, Intermediário e Avançado — em português simples, com exemplo copiável, o que sai na tela e quando usar. É a referência completa do uso comum, não cada função rara de cada biblioteca. Todos os exemplos foram executados no teste.
Busca forte na [página](https://matheusfs92.github.io/fabrica-de-scripts/dicionario.html): procure pelo que quer fazer, sem acento mesmo.

## Essencial

### Começar

#### `print()`

Mostra texto ou valor na tela.

**Quando usar:** Ver resultado e conferir o script.

```python
print("Oi, Matheus!")
```

**Sai na tela:** `Oi, Matheus!`

#### `# comentário`

Linha ignorada pelo Python, para explicar.

**Quando usar:** Deixar recado no código.

```python
# recado
print("rodou")
```

**Sai na tela:** `rodou`

#### `input()`

Pergunta e guarda a resposta como texto.

**Quando usar:** Script precisa que você digite.

```python
nome = input("Seu nome? ")
print("Oi,", nome)
```

**Sai na tela:** `Seu nome? Oi, Matheus`

### Guardar

#### `variável =`

Guarda um valor com um nome.

**Quando usar:** Nome, preço, limite.

```python
nome = "Matheus"
print(nome)
```

**Sai na tela:** `Matheus`

#### `True / False / None`

Verdade, mentira e nada. Começam com maiúscula.

**Quando usar:** Interruptor ligado/desligado.

```python
ligado = True
print(ligado, None)
```

**Sai na tela:** `True None`

#### `bool()`

Diz se um valor conta como verdade. Zero, vazio e None são False.

**Quando usar:** Conferir se veio algo.

```python
print(bool("oi"), bool(""), bool(0))
```

**Sai na tela:** `True False False`

#### `type()`

Mostra o tipo do valor: texto, número, lista.

**Quando usar:** Descobrir por que deu erro.

```python
print(type("oi").__name__, type(3).__name__)
```

**Sai na tela:** `str int`

### Número

#### `int() / float()`

Transforma texto em número inteiro ou com ponto.

**Quando usar:** Depois do input, antes de conta.

```python
print(int("33") + 1, float("9.90"))
```

**Sai na tela:** `34 9.9`

#### `sum() / min() / max()`

Soma, menor e maior de números.

**Quando usar:** Total e menor preço.

```python
p = [8, 12, 5]
print(sum(p), min(p), max(p))
```

**Sai na tela:** `25 5 12`

#### `round() / abs()`

Arredonda; abs tira sinal negativo.

**Quando usar:** Preço com 2 casas, diferença.

```python
print(round(8.567, 2), abs(-3))
```

**Sai na tela:** `8.57 3`

#### `operadores + - * / // % **`

Conta: somar, tirar, vezes, dividir, divisão inteira, resto, potência.

**Quando usar:** Qualquer conta.

```python
print(7 + 2, 7 // 2, 7 % 2, 2 ** 3)
```

**Sai na tela:** `9 3 1 8`

#### `+= -= *= /=`

Atalho para mudar a própria variável.

**Quando usar:** Contador e total acumulado.

```python
total = 10
total += 5
print(total)
```

**Sai na tela:** `15`

### Texto

#### `str()`

Transforma número em texto.

**Quando usar:** Juntar número numa frase.

```python
print("Tenho " + str(33) + " anos")
```

**Sai na tela:** `Tenho 33 anos`

#### `f-string`

Monta frase com valores entre chaves.

**Quando usar:** Aviso com nome e preço.

```python
nome = "arroz"
print(f"O {nome} custa R$ {8.5:.2f}")
```

**Sai na tela:** `O arroz custa R$ 8.50`

#### `.lower() / .upper()`

Deixa texto minúsculo ou maiúsculo.

**Quando usar:** Comparar sem importar maiúscula.

```python
print("Notícia".lower(), "oi".upper())
```

**Sai na tela:** `notícia OI`

#### `.strip()`

Tira espaços e quebras das pontas.

**Quando usar:** Limpar texto de site/arquivo.

```python
print("  oi  ".strip())
```

**Sai na tela:** `oi`

#### `.replace()`

Troca um pedaço por outro.

**Quando usar:** Corrigir palavra ou formato.

```python
print("preço velho".replace("velho", "novo"))
```

**Sai na tela:** `preço novo`

#### `.split() / .join()`

split corta em pedaços; join junta com separador.

**Quando usar:** Separar palavras, montar lista.

```python
p = "arroz feijão".split()
print(p)
print(", ".join(p))
```

**Sai na tela:** `['arroz', 'feijão']
arroz, feijão`

### Decidir

#### `if / elif / else`

Se for verdade faz uma coisa; senão testa outra ou faz o resto.

**Quando usar:** Avisar só se preço baixar.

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

#### `== != < > <= >=`

Compara igual, diferente, menor, maior. Igual é ==; um = guarda.

**Quando usar:** Dentro do if.

```python
print(5 == 5, 5 != 3, 2 < 9, 9 >= 9)
```

**Sai na tela:** `True True True True`

#### `and / or / not`

Junta condições: e, ou, não.

**Quando usar:** Preço baixo E mercado perto.

```python
preco = 8
perto = True
print(preco < 10 and perto)
```

**Sai na tela:** `True`

#### `in / not in`

Pergunta se um pedaço ou item está dentro.

**Quando usar:** Achar palavra em manchete.

```python
print("fecha" in "fábrica fecha", "x" not in "abc")
```

**Sai na tela:** `True True`

### Repetir

#### `for`

Repete para cada item.

**Quando usar:** Passar por notícias e arquivos.

```python
for fruta in ["maçã", "banana"]:
    print(fruta)
```

**Sai na tela:** `maçã
banana`

#### `while`

Repete enquanto for verdade.

**Quando usar:** Contar até limite, com cuidado.

```python
n = 1
while n <= 3:
    print(n)
    n += 1
```

**Sai na tela:** `1
2
3`

#### `range()`

Cria sequência de números.

**Quando usar:** Repetir número certo de vezes.

```python
print(list(range(1, 4)))
```

**Sai na tela:** `[1, 2, 3]`

#### `break / continue`

break para; continue pula para a próxima volta.

**Quando usar:** Parar quando achou.

```python
for n in range(5):
    if n == 2:
        break
    print(n)
```

**Sai na tela:** `0
1`

### Lista

#### `lista [ ] e índice`

Guarda itens em ordem. Primeiro é [0], último [-1].

**Quando usar:** Manchetes, preços, arquivos.

```python
compras = ["arroz", "feijão"]
print(compras[0], compras[-1])
```

**Sai na tela:** `arroz feijão`

#### `.append()`

Coloca item no fim da lista.

**Quando usar:** Guardar notícia nova.

```python
c = ["arroz"]
c.append("feijão")
print(c)
```

**Sai na tela:** `['arroz', 'feijão']`

#### `len()`

Conta itens de lista/texto.

**Quando usar:** Quantas notícias vieram.

```python
print(len(["a", "b"]), len("oi"))
```

**Sai na tela:** `2 2`

#### `sorted()`

Devolve lista ordenada sem mexer na original.

**Quando usar:** Ordenar preços/nomes.

```python
print(sorted([9, 2, 5]))
```

**Sai na tela:** `[2, 5, 9]`

### Dicionário e conjunto

#### `dicionário { }`

Ficha de pares nome: valor.

**Quando usar:** Empresa: nome, cidade, vagas.

```python
empresa = {"nome": "Ditália", "cidade": "Monte Belo do Sul"}
print(empresa["nome"])
```

**Sai na tela:** `Ditália`

### Bibliotecas

#### `import`

Traz ferramenta pronta do Python.

**Quando usar:** Data, internet, arquivo.

```python
import math
print(math.sqrt(9))
```

**Sai na tela:** `3.0`

### Função

#### `def / return`

Cria comando seu e devolve resultado.

**Quando usar:** Reusar sem repetir código.

```python
def dobro(n):
    return n * 2
print(dobro(4))
```

**Sai na tela:** `8`

### Erros

#### `try / except`

Tenta; se der erro, faz plano B sem quebrar.

**Quando usar:** Site fora do ar, arquivo faltando.

```python
try:
    int("abc")
except ValueError:
    print("não é número")
```

**Sai na tela:** `não é número`

### Arquivo e pasta

#### `open() ler e salvar`

Abre arquivo. w escreve apagando, a acrescenta, r lê.

**Quando usar:** Salvar resumo e relatório.

```python
with open("resumo.txt", "w", encoding="utf-8") as f:
    f.write("oi arquivo")
print(open("resumo.txt", encoding="utf-8").read())
```

**Sai na tela:** `oi arquivo`

#### `with`

Abre e fecha sozinho no fim do bloco.

**Quando usar:** Arquivo e conexão sem esquecer fechar.

```python
with open("a.txt", "w", encoding="utf-8") as f:
    f.write("oi")
print("fechou sozinho")
```

**Sai na tela:** `fechou sozinho`

### JSON e CSV

#### `json.dumps() / loads()`

Transforma dados em texto JSON e volta.

**Quando usar:** Guardar o que vigia já viu.

```python
import json
t = json.dumps({"empresas": 61})
print(t, json.loads(t)["empresas"])
```

**Sai na tela:** `{"empresas": 61} 61`

### Data e hora

#### `date / datetime`

Data e hora; aqui data fixa de exemplo.

**Quando usar:** Carimbar resumo do dia.

```python
from datetime import date
print(date(2026, 12, 16).strftime("%d/%m/%Y"))
```

**Sai na tela:** `16/12/2026`

### Internet

#### `time.sleep()`

Espera segundos antes de continuar.

**Quando usar:** Pausa entre pedidos a site.

```python
import time
time.sleep(0.1)
print("continuou")
```

**Sai na tela:** `continuou`

### Palavras-chave

#### `pass`

Não faz nada; segura lugar vazio por enquanto.

**Quando usar:** Função que ainda vai escrever.

```python
def depois():
    pass
print("ok")
```

**Sai na tela:** `ok`

## Intermediário

### Número

#### `chr() / ord()`

Letra pelo código e código da letra.

**Quando usar:** Mexer com código de letra.

```python
print(chr(65), ord("A"))
```

**Sai na tela:** `A 65`

#### `hex() / bin()`

Número em hexadecimal / binário.

**Quando usar:** Cor, código técnico.

```python
print(hex(255), bin(5))
```

**Sai na tela:** `0xff 0b101`

#### `format() número`

Formata número: casas, milhar, porcentagem.

**Quando usar:** Preço e porcentagem.

```python
print(format(1234.5, ",.2f"), format(0.25, ".0%"))
```

**Sai na tela:** `1,234.50 25%`

#### `divmod()`

Devolve divisão inteira e resto juntos.

**Quando usar:** Horas e minutos.

```python
print(divmod(90, 60))
```

**Sai na tela:** `(1, 30)`

#### `pow()`

Potência, igual a **.

**Quando usar:** Conta de potência.

```python
print(pow(2, 3))
```

**Sai na tela:** `8`

### Texto

#### `.title() / .capitalize()`

Cada palavra com maiúscula / só a primeira.

**Quando usar:** Arrumar nome e título.

```python
print("são leopoldo".title(), "oi mundo".capitalize())
```

**Sai na tela:** `São Leopoldo Oi mundo`

#### `.startswith() / .endswith()`

Começa ou termina com aquele pedaço?

**Quando usar:** Arquivo .txt, link https.

```python
print("foto.jpg".endswith(".jpg"), "https://x".startswith("https"))
```

**Sai na tela:** `True True`

#### `.find() / .count()`

Posição do pedaço (-1 se não achou) e quantas vezes aparece.

**Quando usar:** Procurar palavra.

```python
t = "banana"
print(t.find("na"), t.count("a"))
```

**Sai na tela:** `2 3`

#### `.isdigit() / .isalpha()`

Só dígitos? Só letras?

**Quando usar:** Conferir antes de converter.

```python
print("123".isdigit(), "abc".isalpha())
```

**Sai na tela:** `True True`

#### `.removeprefix() / .removesuffix()`

Tira começo/fim exato se tiver.

**Quando usar:** Limpar prefixo de nome.

```python
print("Sr. Matheus".removeprefix("Sr. "))
```

**Sai na tela:** `Matheus`

#### `.partition()`

Corta em antes, separador e depois.

**Quando usar:** Separar nome e valor.

```python
print("preço=8".partition("="))
```

**Sai na tela:** `('preço', '=', '8')`

#### `.zfill() / .center()`

Completa com zeros / centraliza com espaços.

**Quando usar:** Número 001, título.

```python
print("7".zfill(3), "oi".center(6, "-"))
```

**Sai na tela:** `007 --oi--`

#### `.format()`

Monta frase com {} (jeito antigo da f-string).

**Quando usar:** Código antigo.

```python
print("Oi, {}!".format("Matheus"))
```

**Sai na tela:** `Oi, Matheus!`

#### `fatia texto [início:fim]`

Pega pedaço do texto/lista. Fim não entra.

**Quando usar:** Primeiras letras, resumo.

```python
t = "Matheus"
print(t[:3], t[-2:])
```

**Sai na tela:** `Mat us`

#### `texto * n e +`

Repete e junta textos.

**Quando usar:** Linha separadora.

```python
print("-" * 5, "oi" + " mundo")
```

**Sai na tela:** `----- oi mundo`

### Lista

#### `.extend()`

Junta vários itens de uma vez na lista.

**Quando usar:** Somar duas listas de notícias.

```python
a = [1]
a.extend([2, 3])
print(a)
```

**Sai na tela:** `[1, 2, 3]`

#### `.insert()`

Coloca item numa posição.

**Quando usar:** Item urgente no começo.

```python
a = ["b", "c"]
a.insert(0, "a")
print(a)
```

**Sai na tela:** `['a', 'b', 'c']`

#### `.remove() / .pop()`

remove tira pelo valor; pop tira pela posição e devolve.

**Quando usar:** Tirar item tratado.

```python
a = ["a", "b", "c"]
a.remove("b")
print(a, a.pop())
```

**Sai na tela:** `['a'] c`

#### `.index() / .count() lista`

Posição do item e quantas vezes aparece.

**Quando usar:** Achar item na lista.

```python
a = ["a", "b", "a"]
print(a.index("b"), a.count("a"))
```

**Sai na tela:** `1 2`

#### `.sort() / .reverse()`

Ordena/inverte a própria lista.

**Quando usar:** Ordenar no lugar.

```python
a = [3, 1, 2]
a.sort()
print(a)
```

**Sai na tela:** `[1, 2, 3]`

#### `.copy() lista`

Cópia separada da lista.

**Quando usar:** Mexer sem estragar original.

```python
a = [1, 2]
b = a.copy()
b.append(3)
print(a, b)
```

**Sai na tela:** `[1, 2] [1, 2, 3]`

#### `enumerate()`

Repete com número e item juntos.

**Quando usar:** Lista numerada.

```python
for i, nome in enumerate(["a", "b"], 1):
    print(i, nome)
```

**Sai na tela:** `1 a
2 b`

#### `zip()`

Anda em duas listas ao mesmo tempo.

**Quando usar:** Nome com preço.

```python
for nome, preco in zip(["arroz"], [8]):
    print(nome, preco)
```

**Sai na tela:** `arroz 8`

#### `reversed()`

Devolve itens de trás para frente.

**Quando usar:** Mais novo primeiro.

```python
print(list(reversed([1, 2, 3])))
```

**Sai na tela:** `[3, 2, 1]`

#### `compreensão de lista`

Monta lista nova numa linha, com filtro se quiser.

**Quando usar:** Só preços abaixo de 10.

```python
print([p for p in [5, 12, 8] if p < 10])
```

**Sai na tela:** `[5, 8]`

#### `any() / all()`

Algum é verdade? Todos são?

**Quando usar:** Algum alerta ligado?

```python
print(any([False, True]), all([True, True]))
```

**Sai na tela:** `True True`

#### `map() / filter()`

Aplica função em todos / filtra pelos verdadeiros.

**Quando usar:** Transformar e filtrar.

```python
print(list(map(str, [1, 2])), list(filter(lambda n: n > 1, [1, 2])))
```

**Sai na tela:** `['1', '2'] [2]`

#### `tupla ( )`

Lista que não muda.

**Quando usar:** Coordenada, data fixa.

```python
ponto = (10, 20)
print(ponto[0])
```

**Sai na tela:** `10`

#### `desempacotar`

Separa valores em variáveis de uma vez.

**Quando usar:** Nome e cidade.

```python
nome, cidade = "Matheus", "São Leopoldo"
print(nome, cidade)
```

**Sai na tela:** `Matheus São Leopoldo`

### Dicionário e conjunto

#### `.get() dicionário`

Pega valor; se faltar, devolve padrão sem erro.

**Quando usar:** Ficha que pode faltar campo.

```python
f = {"nome": "x"}
print(f.get("cidade", "sem cidade"))
```

**Sai na tela:** `sem cidade`

#### `.keys() / .values() / .items()`

Nomes, valores ou pares da ficha.

**Quando usar:** Passar por toda ficha.

```python
f = {"a": 1}
print(list(f.keys()), list(f.values()), list(f.items()))
```

**Sai na tela:** `['a'] [1] [('a', 1)]`

#### `.update() / .setdefault()`

Atualiza vários campos / só põe se faltar.

**Quando usar:** Completar ficha.

```python
f = {"a": 1}
f.update({"b": 2})
f.setdefault("a", 9)
print(f)
```

**Sai na tela:** `{'a': 1, 'b': 2}`

#### `.pop() dicionário`

Tira campo e devolve valor.

**Quando usar:** Remover campo tratado.

```python
f = {"a": 1, "b": 2}
print(f.pop("a"), f)
```

**Sai na tela:** `1 {'b': 2}`

#### `conjunto set { }`

Coleção sem repetido.

**Quando usar:** Tirar duplicado.

```python
print(sorted({1, 2, 2, 3}))
```

**Sai na tela:** `[1, 2, 3]`

#### `.add() / .remove() conjunto`

Adiciona ou tira do conjunto.

**Quando usar:** Marcar já visto.

```python
s = {"a"}
s.add("b")
s.remove("a")
print(s)
```

**Sai na tela:** `{'b'}`

#### `união / interseção / diferença`

Junta, só comuns, só de um lado.

**Quando usar:** Comparar duas listas.

```python
a, b = {1, 2}, {2, 3}
print(sorted(a | b), sorted(a & b), sorted(a - b))
```

**Sai na tela:** `[1, 2, 3] [2] [1]`

#### `compreensão de dicionário`

Monta ficha numa linha.

**Quando usar:** Preço por produto.

```python
print({n: len(n) for n in ["a", "bb"]})
```

**Sai na tela:** `{'a': 1, 'bb': 2}`

### Bibliotecas

#### `hashlib.sha256()`

Impressão digital do texto/arquivo.

**Quando usar:** Conferir se mudou.

```python
import hashlib
print(hashlib.sha256("oi".encode()).hexdigest()[:8])
```

**Sai na tela:** `87f63363`

#### `base64`

Codifica em texto seguro. Não é senha nem proteção.

**Quando usar:** Mandar binário em texto.

```python
import base64
print(base64.b64encode("oi".encode()).decode())
```

**Sai na tela:** `b2k=`

#### `uuid.uuid5()`

Código único a partir de um nome.

**Quando usar:** Identificador estável.

```python
import uuid
print(str(uuid.uuid5(uuid.NAMESPACE_DNS, "exemplo"))[:8])
```

**Sai na tela:** `aff69ef6`

#### `textwrap.shorten()`

Corta texto longo com reticências.

**Quando usar:** Resumo de manchete.

```python
import textwrap
print(textwrap.shorten("uma manchete bem longa aqui", 12))
```

**Sai na tela:** `uma [...]`

#### `pprint`

Mostra ficha/lista grande de forma legível.

**Quando usar:** Conferir dados.

```python
from pprint import pprint
pprint({"a": [1, 2]})
```

**Sai na tela:** `{'a': [1, 2]}`

#### `unicodedata (tirar acento)`

Tira acento para comparar e buscar.

**Quando usar:** Busca sem acento.

```python
import unicodedata
t = unicodedata.normalize("NFD", "São")
print("".join(c for c in t if not unicodedata.combining(c)))
```

**Sai na tela:** `Sao`

### Função

#### `*args / **kwargs`

Função recebe vários valores / vários nomeados.

**Quando usar:** Função flexível.

```python
def soma(*nums):
    return sum(nums)
print(soma(1, 2, 3))
```

**Sai na tela:** `6`

#### `valor padrão na função`

Parâmetro já vem com valor se não passar.

**Quando usar:** Limite padrão 10.

```python
def avisar(limite=10):
    return limite
print(avisar(), avisar(5))
```

**Sai na tela:** `10 5`

#### `lambda`

Função curtinha numa linha.

**Quando usar:** Ordenar por preço.

```python
itens = [("a", 9), ("b", 2)]
print(sorted(itens, key=lambda x: x[1]))
```

**Sai na tela:** `[('b', 2), ('a', 9)]`

#### `global`

Muda variável de fora dentro da função. Use pouco.

**Quando usar:** Contador geral.

```python
total = 0
def somar():
    global total
    total += 1
somar()
print(total)
```

**Sai na tela:** `1`

#### `isinstance()`

É daquele tipo?

**Quando usar:** Conferir texto/número.

```python
print(isinstance("oi", str), isinstance(3, int))
```

**Sai na tela:** `True True`

### Erros

#### `assert`

Se não for verdade, para com erro. Para testar.

**Quando usar:** Conferir conta no teste.

```python
assert 2 + 2 == 4
print("passou")
```

**Sai na tela:** `passou`

#### `raise`

Levanta um erro de propósito com recado.

**Quando usar:** Avisar entrada errada.

```python
try:
    raise ValueError("faltou nome")
except ValueError as erro:
    print(erro)
```

**Sai na tela:** `faltou nome`

#### `finally`

Roda sempre, com ou sem erro.

**Quando usar:** Fechar e avisar no fim.

```python
try:
    print("tentou")
finally:
    print("sempre")
```

**Sai na tela:** `tentou
sempre`

#### `except ... as erro`

Guarda a mensagem do erro.

**Quando usar:** Mostrar o que falhou.

```python
try:
    int("x")
except ValueError as erro:
    print("erro:", erro)
```

**Sai na tela:** `erro: invalid literal for int() with base 10: 'x'`

#### `erros comuns`

ValueError valor errado, KeyError chave faltando, IndexError posição fora, FileNotFoundError arquivo faltando, TypeError tipo errado.

**Quando usar:** Ler última linha do erro.

```python
try:
    {}["x"]
except KeyError:
    print("chave faltando")
```

**Sai na tela:** `chave faltando`

### Arquivo e pasta

#### `Path (pathlib)`

Jeito moderno de lidar com caminho de arquivo/pasta.

**Quando usar:** Montar caminho sem brigar com barra.

```python
from pathlib import Path
p = Path("pasta") / "arquivo.txt"
print(p.name, p.suffix)
```

**Sai na tela:** `arquivo.txt .txt`

#### `Path.exists() / mkdir()`

Existe? Cria pasta.

**Quando usar:** Preparar pasta de saída.

```python
from pathlib import Path
Path("saida").mkdir(exist_ok=True)
print(Path("saida").exists())
```

**Sai na tela:** `True`

#### `Path.glob() / iterdir()`

Acha arquivos por padrão / lista a pasta.

**Quando usar:** Todos .txt da pasta.

```python
from pathlib import Path
Path("a.txt").write_text("oi", encoding="utf-8")
print([p.name for p in Path(".").glob("*.txt")])
```

**Sai na tela:** `['a.txt']`

#### `read_text() / write_text()`

Lê/escreve arquivo inteiro numa linha.

**Quando usar:** Arquivo pequeno.

```python
from pathlib import Path
Path("a.txt").write_text("oi", encoding="utf-8")
print(Path("a.txt").read_text(encoding="utf-8"))
```

**Sai na tela:** `oi`

#### `os.listdir() / os.getcwd()`

Lista pasta / pasta atual.

**Quando usar:** Ver onde está rodando.

```python
import os
print(os.path.basename(os.getcwd()) != "")
```

**Sai na tela:** `True`

#### `os.path.join() / basename()`

Junta caminho / só nome do arquivo.

**Quando usar:** Caminho no Windows e Linux.

```python
import os
c = os.path.join("pasta", "a.txt")
print(os.path.basename(c))
```

**Sai na tela:** `a.txt`

#### `os.environ.get()`

Lê variável de ambiente, onde fica segredo.

**Quando usar:** Chave fora do código.

```python
import os
print(os.environ.get("NAO_EXISTE_X", "sem valor"))
```

**Sai na tela:** `sem valor`

#### `shutil.copy()`

Copia arquivo. Cuidado com mover/apagar.

**Quando usar:** Backup de arquivo.

```python
import shutil
open("a.txt", "w").write("oi")
shutil.copy("a.txt", "b.txt")
print(open("b.txt").read())
```

**Sai na tela:** `oi`

#### `.readlines() / for linha`

Lê linhas ou passa linha por linha.

**Quando usar:** Arquivo grande linha a linha.

```python
open("a.txt", "w", encoding="utf-8").write("um\ndois")
print([l.strip() for l in open("a.txt", encoding="utf-8")])
```

**Sai na tela:** `['um', 'dois']`

### JSON e CSV

#### `csv (planilha texto)`

Lê/escreve tabela separada por vírgula.

**Quando usar:** Exportar empresas e preços.

```python
import csv, io
s = io.StringIO()
csv.writer(s).writerow(["nome", "preco"])
print(s.getvalue().strip())
```

**Sai na tela:** `nome,preco`

#### `json.dump() / load() arquivo`

Salva e lê JSON direto no arquivo.

**Quando usar:** Estado do vigia.

```python
import json
json.dump({"a": 1}, open("d.json", "w"))
print(json.load(open("d.json")))
```

**Sai na tela:** `{'a': 1}`

### Data e hora

#### `timedelta`

Soma ou tira dias/horas de uma data.

**Quando usar:** Prazo daqui a 30 dias.

```python
from datetime import date, timedelta
print(date(2026, 12, 16) + timedelta(days=14))
```

**Sai na tela:** `2026-12-30`

#### `strptime()`

Transforma texto em data.

**Quando usar:** Data que veio de site.

```python
from datetime import datetime
print(datetime.strptime("16/12/2026", "%d/%m/%Y").date())
```

**Sai na tela:** `2026-12-16`

#### `strftime()`

Transforma data em texto no formato que quer.

**Quando usar:** Data brasileira.

```python
from datetime import date
print(date(2026, 12, 16).strftime("%d/%m/%Y"))
```

**Sai na tela:** `16/12/2026`

#### `calendar.monthrange()`

Quantos dias tem o mês.

**Quando usar:** Conta e prazo.

```python
import calendar
print(calendar.monthrange(2026, 12)[1])
```

**Sai na tela:** `31`

### Internet

#### `urllib.parse.quote()`

Prepara texto para endereço com espaço/acento.

**Quando usar:** Busca no Google News.

```python
from urllib.parse import quote
print(quote("São Leopoldo"))
```

**Sai na tela:** `S%C3%A3o%20Leopoldo`

#### `urlparse()`

Quebra endereço em partes.

**Quando usar:** Pegar domínio e caminho.

```python
from urllib.parse import urlparse
u = urlparse("https://exemplo.com/pagina?x=1")
print(u.netloc, u.path)
```

**Sai na tela:** `exemplo.com /pagina`

#### `urljoin()`

Completa link relativo com endereço base.

**Quando usar:** Link achado em página.

```python
from urllib.parse import urljoin
print(urljoin("https://exemplo.com/a/", "b.html"))
```

**Sai na tela:** `https://exemplo.com/a/b.html`

#### `urllib.request.urlopen()`

Abre página pública. Exemplo não abre site, só monta pedido.

**Quando usar:** Ler RSS e página pública.

```python
from urllib.request import Request
r = Request("https://exemplo.com", headers={"User-Agent": "Fabrica"})
print(r.full_url)
```

**Sai na tela:** `https://exemplo.com`

#### `html.escape() / unescape()`

Protege texto para HTML / desfaz.

**Quando usar:** Montar página sem quebrar.

```python
import html
print(html.escape("<oi>"), html.unescape("&lt;oi&gt;"))
```

**Sai na tela:** `&lt;oi&gt; <oi>`

#### `re.search() / findall()`

Acha padrão no texto, como preço ou número.

**Quando usar:** Extrair número de manchete.

```python
import re
print(re.findall(r"\d+", "preço 8 e 12"))
```

**Sai na tela:** `['8', '12']`

#### `re.sub()`

Troca tudo que casa com padrão.

**Quando usar:** Limpar texto.

```python
import re
print(re.sub(r"\s+", " ", "a   b"))
```

**Sai na tela:** `a b`

#### `xml.etree (RSS)`

Lê XML, formato de RSS de notícia.

**Quando usar:** Vigia de notícias.

```python
import xml.etree.ElementTree as ET
r = ET.fromstring("<rss><titulo>Oi</titulo></rss>")
print(r.find("titulo").text)
```

**Sai na tela:** `Oi`

### Palavras-chave

#### `is / is not`

É o mesmo objeto? Use com None.

**Quando usar:** Conferir se é None.

```python
x = None
print(x is None)
```

**Sai na tela:** `True`

#### `condição numa linha`

valor_se_sim if condição else valor_se_não.

**Quando usar:** Escolha curta.

```python
preco = 8
print("barato" if preco < 10 else "caro")
```

**Sai na tela:** `barato`

#### `del`

Apaga variável, item ou campo.

**Quando usar:** Limpar item.

```python
a = [1, 2, 3]
del a[0]
print(a)
```

**Sai na tela:** `[2, 3]`

### Matemática e sorteio

#### `math.sqrt() / ceil() / floor()`

Raiz, arredonda para cima/baixo.

**Quando usar:** Conta e página.

```python
import math
print(math.sqrt(16), math.ceil(1.2), math.floor(1.8))
```

**Sai na tela:** `4.0 2 1`

#### `random.choice() / randint()`

Sorteia item / número. seed fixa no exemplo.

**Quando usar:** Sortear capa, embaralhar.

```python
import random
random.seed(1)
print(random.choice(["a", "b"]), random.randint(1, 6))
```

**Sai na tela:** `a 5`

#### `random.shuffle()`

Embaralha lista no lugar.

**Quando usar:** Galeria embaralhada.

```python
import random
random.seed(1)
a = [1, 2, 3]
random.shuffle(a)
print(a)
```

**Sai na tela:** `[2, 3, 1]`

#### `statistics.mean() / median()`

Média e valor do meio.

**Quando usar:** Preço médio.

```python
import statistics
print(statistics.mean([8, 12]), statistics.median([8, 10, 12]))
```

**Sai na tela:** `10 10`

#### `Decimal`

Conta de dinheiro sem erro de ponto flutuante.

**Quando usar:** Preço exato.

```python
from decimal import Decimal
print(Decimal("0.1") + Decimal("0.2"))
```

**Sai na tela:** `0.3`

#### `collections.Counter`

Conta quantas vezes cada item aparece.

**Quando usar:** Palavra mais repetida.

```python
from collections import Counter
print(Counter(["a", "b", "a"])["a"])
```

**Sai na tela:** `2`

#### `collections.defaultdict`

Ficha que já cria lista vazia na chave nova.

**Quando usar:** Agrupar por cidade.

```python
from collections import defaultdict
g = defaultdict(list)
g["RS"].append("São Leopoldo")
print(dict(g))
```

**Sai na tela:** `{'RS': ['São Leopoldo']}`

#### `itertools.chain() / product()`

Junta sequências / combina tudo com tudo.

**Quando usar:** Combinar opções.

```python
import itertools
print(list(itertools.chain([1], [2])), list(itertools.product("ab", [1])))
```

**Sai na tela:** `[1, 2] [('a', 1), ('b', 1)]`

### Sistema

#### `sys.argv`

Palavras passadas ao rodar o script.

**Quando usar:** Opção --teste.

```python
import sys
print(len(sys.argv) >= 1)
```

**Sai na tela:** `True`

#### `sys.exit()`

Para o script com código de saída.

**Quando usar:** Parar se faltou algo.

```python
import sys
print("antes")
# sys.exit(1) pararia aqui
```

**Sai na tela:** `antes`

#### `platform.system()`

Diz o sistema: Windows, Linux, Darwin.

**Quando usar:** Caminho diferente por sistema.

```python
import platform
print(platform.system() != "")
```

**Sai na tela:** `True`

#### `subprocess.run()`

Roda outro programa e pega saída. Cuidado.

**Quando usar:** Chamar ferramenta pronta.

```python
import subprocess, sys
r = subprocess.run([sys.executable, "-c", "print(42)"], capture_output=True, text=True)
print(r.stdout.strip())
```

**Sai na tela:** `42`

#### `argparse`

Opções bonitas na linha de comando, com --help.

**Quando usar:** Script com --limite 5.

```python
import argparse
p = argparse.ArgumentParser()
p.add_argument("--limite", type=int, default=5)
print(p.parse_args([]).limite)
```

**Sai na tela:** `5`

#### `logging`

Recado organizado com nível: info, aviso, erro.

**Quando usar:** Script que roda sozinho.

```python
import logging
logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
logging.info("rodou")
```

**Sai na tela:** `INFO rodou`

## Avançado

### Guardar

#### `enum`

Lista fixa de opções nomeadas.

**Quando usar:** Status possíveis.

```python
from enum import Enum
class Status(Enum):
    ABERTO = 1
print(Status.ABERTO.name)
```

**Sai na tela:** `ABERTO`

### Número

#### `fractions.Fraction`

Fração exata.

**Quando usar:** Conta sem arredondar.

```python
from fractions import Fraction
print(Fraction(1, 3) + Fraction(1, 3))
```

**Sai na tela:** `2/3`

### Texto

#### `difflib.get_close_matches()`

Acha texto parecido.

**Quando usar:** Nome quase igual.

```python
import difflib
print(difflib.get_close_matches("matheus", ["mateus", "joao"]))
```

**Sai na tela:** `['mateus']`

### Lista

#### `bisect`

Acha posição em lista já ordenada.

**Quando usar:** Inserir mantendo ordem.

```python
import bisect
a = [1, 3, 5]
bisect.insort(a, 4)
print(a)
```

**Sai na tela:** `[1, 3, 4, 5]`

#### `heapq`

Menores itens de forma rápida.

**Quando usar:** Top 3 menores preços.

```python
import heapq
print(heapq.nsmallest(2, [9, 2, 5]))
```

**Sai na tela:** `[2, 5]`

### Bibliotecas

#### `secrets`

Sorteio seguro para código e senha temporária.

**Quando usar:** Token de verdade.

```python
import secrets
print(len(secrets.token_hex(4)))
```

**Sai na tela:** `8`

#### `hmac.compare_digest()`

Compara segredo sem vazar pelo tempo.

**Quando usar:** Conferir assinatura.

```python
import hmac
print(hmac.compare_digest("abc", "abc"))
```

**Sai na tela:** `True`

### Função

#### `class / __init__`

Cria molde de objeto com dados e ações.

**Quando usar:** Organizar script grande.

```python
class Vigia:
    def __init__(self, palavra):
        self.palavra = palavra
print(Vigia("fecha").palavra)
```

**Sai na tela:** `fecha`

#### `herança`

Classe filha reaproveita a mãe.

**Quando usar:** Tipos parecidos de vigia.

```python
class A:
    def oi(self): return "oi"
class B(A): pass
print(B().oi())
```

**Sai na tela:** `oi`

#### `@property`

Método que se usa como atributo.

**Quando usar:** Valor calculado.

```python
class C:
    @property
    def dobro(self): return 4
print(C().dobro)
```

**Sai na tela:** `4`

#### `gerador yield`

Entrega um item por vez, sem guardar tudo.

**Quando usar:** Arquivo ou lista enorme.

```python
def nums():
    yield 1
    yield 2
print(list(nums()))
```

**Sai na tela:** `[1, 2]`

#### `decorador`

Embrulha função para acrescentar comportamento.

**Quando usar:** Medir tempo, registrar.

```python
def marca(f):
    def dentro(): return "antes " + f()
    return dentro
@marca
def oi(): return "oi"
print(oi())
```

**Sai na tela:** `antes oi`

#### `nonlocal`

Muda variável da função de fora.

**Quando usar:** Contador interno.

```python
def fora():
    n = 0
    def dentro():
        nonlocal n
        n += 1
        return n
    return dentro()
print(fora())
```

**Sai na tela:** `1`

#### `type hints`

Anota tipo esperado; ajuda leitura, não obriga.

**Quando usar:** Script maior e claro.

```python
def dobro(n: int) -> int:
    return n * 2
print(dobro(3))
```

**Sai na tela:** `6`

#### `dataclass`

Ficha com campos sem escrever muito.

**Quando usar:** Registro organizado.

```python
from dataclasses import dataclass
@dataclass
class Empresa:
    nome: str
    vagas: int
print(Empresa("x", 10).vagas)
```

**Sai na tela:** `10`

#### `functools.lru_cache`

Guarda resultado para não recalcular.

**Quando usar:** Conta repetida pesada.

```python
from functools import lru_cache
@lru_cache
def dobro(n): return n * 2
print(dobro(4), dobro(4))
```

**Sai na tela:** `8 8`

#### `inspect.signature()`

Olha parâmetros de uma função.

**Quando usar:** Ferramenta para programador.

```python
import inspect
def oi(nome): pass
print(list(inspect.signature(oi).parameters))
```

**Sai na tela:** `['nome']`

#### `ast.parse()`

Lê código como estrutura, sem executar.

**Quando usar:** Testador de script.

```python
import ast
print(ast.parse("x = 1").body[0].targets[0].id)
```

**Sai na tela:** `x`

### Arquivo e pasta

#### `context manager próprio`

Classe com __enter__/__exit__ para usar no with.

**Quando usar:** Abrir e fechar recurso.

```python
class Bloco:
    def __enter__(self): return "aberto"
    def __exit__(self, *a): print("fechou")
with Bloco() as b:
    print(b)
```

**Sai na tela:** `aberto
fechou`

#### `zipfile / tarfile`

Abre e cria arquivo compactado .zip.

**Quando usar:** Backup compactado.

```python
import zipfile
with zipfile.ZipFile("a.zip", "w") as z:
    z.writestr("oi.txt", "oi")
print(zipfile.ZipFile("a.zip").namelist())
```

**Sai na tela:** `['oi.txt']`

#### `tempfile`

Arquivo/pasta temporária segura.

**Quando usar:** Teste sem sujar pasta.

```python
import tempfile, os
with tempfile.TemporaryDirectory() as d:
    print(os.path.isdir(d))
```

**Sai na tela:** `True`

### JSON e CSV

#### `sqlite3`

Banco de dados em arquivo, já vem no Python.

**Quando usar:** Guardar histórico consultável.

```python
import sqlite3
c = sqlite3.connect(":memory:")
c.execute("create table t (n text)")
c.execute("insert into t values (?)", ("oi",))
print(c.execute("select n from t").fetchone()[0])
```

**Sai na tela:** `oi`

#### `tomllib`

Lê arquivo de configuração .toml.

**Quando usar:** Ajuste fora do código.

```python
import tomllib
print(tomllib.loads("limite = 5")["limite"])
```

**Sai na tela:** `5`

### Internet

#### `urllib.robotparser`

Lê robots.txt e diz se pode buscar.

**Quando usar:** Clonador respeitando site.

```python
from urllib.robotparser import RobotFileParser
r = RobotFileParser()
r.parse(["User-agent: *", "Disallow: /privado"])
print(r.can_fetch("*", "https://exemplo.com/privado"))
```

**Sai na tela:** `False`

#### `http.server`

Servidor simples de arquivos da pasta.

**Quando usar:** Ver site local.

```python
from http.server import SimpleHTTPRequestHandler
print(SimpleHTTPRequestHandler.__name__)
```

**Sai na tela:** `SimpleHTTPRequestHandler`

#### `email.message`

Monta e-mail. Exemplo só monta, não envia.

**Quando usar:** Aviso por e-mail.

```python
from email.message import EmailMessage
m = EmailMessage()
m["Subject"] = "Aviso"
print(m["Subject"])
```

**Sai na tela:** `Aviso`

### Sistema

#### `threading`

Faz tarefas ao mesmo tempo. Cuidado com bagunça.

**Quando usar:** Esperar vários sites.

```python
import threading
t = threading.Thread(target=lambda: print("oi"))
t.start()
t.join()
```

**Sai na tela:** `oi`

#### `asyncio`

Espera muita coisa sem travar, com async/await.

**Quando usar:** Muitos pedidos de rede.

```python
import asyncio
async def oi(): return "oi"
print(asyncio.run(oi()))
```

**Sai na tela:** `oi`

#### `gc.isenabled()`

Coleta de lixo de memória. Raro.

**Quando usar:** Script gigante com memória.

```python
import gc
print(gc.isenabled())
```

**Sai na tela:** `True`

#### `shlex.split()`

Quebra comando respeitando aspas.

**Quando usar:** Comando digitado.

```python
import shlex
print(shlex.split('echo "oi mundo"'))
```

**Sai na tela:** `['echo', 'oi mundo']`

#### `atexit.register()`

Roda função ao sair do script.

**Quando usar:** Fechar direito no fim.

```python
import atexit
atexit.register(lambda: print("fim"))
print("rodando")
```

**Sai na tela:** `rodando
fim`
