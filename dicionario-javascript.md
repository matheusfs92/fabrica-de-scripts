# Dicionário de JavaScript — Fábrica de Scripts

Igual ao [dicionário de Python](dicionario.md), só que de JavaScript, a linguagem das páginas de site.
Procure pelo que quer fazer, copie o exemplo e troque os valores. Página com busca: `dicionario-javascript.html`.

São **119 comandos de uso comum**: Essencial 40, Intermediário 55, Avançado 24.
É a referência completa do uso comum, não cada função rara. Exemplos que rodam fora da página foram executados com Node no teste; os de página (DOM) mostram o que acontece no navegador.


## Começar

### `console.log()` — Essencial

Mostra texto ou valor no console. **Quando usar:** Ver resultado e conferir o script.

```javascript
console.log("Oi, Matheus!");
```

**Sai na tela/console:** `Oi, Matheus!`

### `// comentário` — Essencial

Linha ignorada, para explicar. **Quando usar:** Deixar recado no código.

```javascript
// recado
console.log("rodou");
```

**Sai na tela/console:** `rodou`

### `console.table()` — Intermediário

Mostra lista de fichas em tabela. **Quando usar:** Ver dados organizados.

```javascript
console.table([{ nome: "Ana" }, { nome: "Bia" }]);
```

**Sai na tela/console:** `tabela no console`


## Guardar

### `let` — Essencial

Guarda valor que pode mudar. **Quando usar:** Preço, contador, nome que muda.

```javascript
let preco = 10;
preco = 12;
console.log(preco);
```

**Sai na tela/console:** `12`

### `const` — Essencial

Guarda valor que não muda. **Quando usar:** Limite, endereço, nome fixo.

```javascript
const limite = 100;
console.log(limite);
```

**Sai na tela/console:** `100`

### `typeof` — Essencial

Diz o tipo do valor. **Quando usar:** Descobrir se é texto, número ou outro.

```javascript
console.log(typeof "oi");
console.log(typeof 42);
```

**Sai na tela/console:** `string
number`

### `boolean (true/false)` — Essencial

Verdadeiro ou falso. **Quando usar:** Sim ou não, ligado ou desligado.

```javascript
const ligado = true;
console.log(ligado);
```

**Sai na tela/console:** `true`

### `null` — Intermediário

Valor vazio de propósito. **Quando usar:** Ainda não tem valor.

```javascript
let foto = null;
console.log(foto);
```

**Sai na tela/console:** `null`

### `undefined` — Intermediário

Valor ainda não definido. **Quando usar:** Descobrir o que faltou preencher.

```javascript
let nome;
console.log(nome);
```

**Sai na tela/console:** `undefined`


## Texto

### `string (texto)` — Essencial

Texto entre aspas. **Quando usar:** Nome, mensagem, título.

```javascript
const nome = "Matheus";
console.log(nome);
```

**Sai na tela/console:** `Matheus`

### `template string `...${}`` — Essencial

Monta texto com valor dentro. **Quando usar:** Mensagem com nome ou preço.

```javascript
const nome = "Matheus";
console.log(`Oi, ${nome}!`);
```

**Sai na tela/console:** `Oi, Matheus!`

### `.toUpperCase()` — Essencial

Deixa o texto em MAIÚSCULAS. **Quando usar:** Título, destaque.

```javascript
console.log("matheus".toUpperCase());
```

**Sai na tela/console:** `MATHEUS`

### `.toLowerCase()` — Essencial

Deixa o texto em minúsculas. **Quando usar:** Comparar sem erro de caixa.

```javascript
console.log("MATHEUS".toLowerCase());
```

**Sai na tela/console:** `matheus`

### `.trim()` — Essencial

Tira espaço das pontas. **Quando usar:** Limpar o que foi digitado.

```javascript
console.log("  oi  ".trim());
```

**Sai na tela/console:** `oi`

### `.split()` — Essencial

Quebra o texto em lista. **Quando usar:** Separar palavras ou itens.

```javascript
console.log("Ana,Bia,Caio".split(","));
```

**Sai na tela/console:** `[ 'Ana', 'Bia', 'Caio' ]`

### `.replace()` — Intermediário

Troca um pedaço do texto. **Quando usar:** Corrigir palavra ou preço.

```javascript
console.log("preço: 10".replace("10", "12"));
```

**Sai na tela/console:** `preço: 12`

### `.replaceAll()` — Intermediário

Troca todas as ocorrências. **Quando usar:** Limpar todos os pontos.

```javascript
console.log("1.000.000".replaceAll(".", ""));
```

**Sai na tela/console:** `1000000`

### `.startsWith() / .endsWith()` — Intermediário

Começa ou termina com isso? **Quando usar:** Link, arquivo .pdf, nome.

```javascript
console.log("foto.jpg".endsWith(".jpg"));
console.log("https://site".startsWith("https"));
```

**Sai na tela/console:** `true
true`

### `.padStart()` — Avançado

Completa com zeros na frente. **Quando usar:** Hora 07, número 001.

```javascript
console.log("7".padStart(2, "0"));
```

**Sai na tela/console:** `07`

### `.repeat()` — Intermediário

Repete o texto. **Quando usar:** Linha de separação.

```javascript
console.log("-".repeat(5));
```

**Sai na tela/console:** `-----`

### `String()` — Intermediário

Transforma valor em texto. **Quando usar:** Número virar texto.

```javascript
console.log(String(42) + " reais");
```

**Sai na tela/console:** `42 reais`

### `expressão regular /.../` — Avançado

Acha padrão no texto. **Quando usar:** Só números, telefone, preço.

```javascript
console.log("preço 25 reais".match(/\d+/)[0]);
```

**Sai na tela/console:** `25`

### `.match() / .test()` — Avançado

Acha padrão ou diz se tem. **Quando usar:** Conferir formato.

```javascript
console.log(/\d/.test("abc1"));
```

**Sai na tela/console:** `true`


## Número

### `number (número)` — Essencial

Número, inteiro ou com decimal. **Quando usar:** Preço, idade, quantidade.

```javascript
const preco = 9.90;
console.log(preco);
```

**Sai na tela/console:** `9.9`

### `+ - * / %` — Essencial

Contas básicas e resto da divisão. **Quando usar:** Somar, tirar desconto, resto.

```javascript
console.log(10 + 5);
console.log(10 % 3);
```

**Sai na tela/console:** `15
1`

### `++ e --` — Essencial

Soma 1 ou tira 1. **Quando usar:** Contador.

```javascript
let n = 1;
n++;
console.log(n);
```

**Sai na tela/console:** `2`

### `+=` — Intermediário

Soma e guarda no mesmo lugar. **Quando usar:** Total acumulando.

```javascript
let total = 10;
total += 5;
console.log(total);
```

**Sai na tela/console:** `15`

### `Number()` — Essencial

Transforma texto em número. **Quando usar:** Preço digitado virar conta.

```javascript
console.log(Number("42") + 1);
```

**Sai na tela/console:** `43`

### `parseInt() / parseFloat()` — Intermediário

Lê número do começo do texto. **Quando usar:** Preço com texto junto.

```javascript
console.log(parseInt("42 reais"));
console.log(parseFloat("9.90"));
```

**Sai na tela/console:** `42
9.9`

### `.toFixed()` — Essencial

Arredonda casas decimais, como texto. **Quando usar:** Preço com 2 casas.

```javascript
console.log((9.9).toFixed(2));
```

**Sai na tela/console:** `9.90`

### `Number.isNaN()` — Avançado

Diz se a conta deu erro (NaN). **Quando usar:** Conferir conversão.

```javascript
console.log(Number.isNaN(Number("abc")));
```

**Sai na tela/console:** `true`

### `toLocaleString() moeda` — Intermediário

Formata preço em reais. **Quando usar:** Mostrar R$ bonito.

```javascript
console.log((1234.5).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));
```

**Sai na tela/console:** `R$ 1.234,50`


## Decidir

### `=== e !==` — Essencial

Compara se é igual ou diferente. **Quando usar:** Conferir valor certo.

```javascript
console.log(10 === 10);
console.log(10 !== 5);
```

**Sai na tela/console:** `true
true`

### `> < >= <=` — Essencial

Compara maior ou menor. **Quando usar:** Preço passou do limite?

```javascript
console.log(12 > 10);
console.log(5 <= 5);
```

**Sai na tela/console:** `true
true`

### `&& (e)` — Essencial

As duas condições precisam ser verdade. **Quando usar:** Preço baixo E tem estoque.

```javascript
console.log(true && false);
```

**Sai na tela/console:** `false`

### `|| (ou)` — Essencial

Basta uma condição ser verdade. **Quando usar:** Sábado OU domingo.

```javascript
console.log(true || false);
```

**Sai na tela/console:** `true`

### `! (não)` — Intermediário

Inverte verdadeiro e falso. **Quando usar:** Se NÃO estiver ligado.

```javascript
console.log(!true);
```

**Sai na tela/console:** `false`

### `if / else` — Essencial

Se for verdade faz uma coisa, senão outra. **Quando usar:** Avisar se passou do limite.

```javascript
const preco = 12;
if (preco > 10) {
  console.log("caro");
} else {
  console.log("ok");
}
```

**Sai na tela/console:** `caro`

### `else if` — Essencial

Testa outra condição no meio. **Quando usar:** Vários níveis de preço.

```javascript
const nota = 7;
if (nota >= 9) console.log("ótimo");
else if (nota >= 6) console.log("passou");
else console.log("reprovou");
```

**Sai na tela/console:** `passou`

### `operador ? :` — Intermediário

Decisão curta em uma linha. **Quando usar:** Escolher texto rápido.

```javascript
const idade = 20;
console.log(idade >= 18 ? "maior" : "menor");
```

**Sai na tela/console:** `maior`

### `switch` — Intermediário

Escolhe entre vários casos. **Quando usar:** Dia da semana, menu.

```javascript
const dia = 2;
switch (dia) {
  case 1: console.log("segunda"); break;
  case 2: console.log("terça"); break;
  default: console.log("outro");
}
```

**Sai na tela/console:** `terça`


## Repetir

### `for` — Essencial

Repete contando. **Quando usar:** Fazer 5 vezes, passar na lista.

```javascript
for (let i = 1; i <= 3; i++) {
  console.log(i);
}
```

**Sai na tela/console:** `1
2
3`

### `while` — Essencial

Repete enquanto for verdade. **Quando usar:** Até acabar ou chegar no limite.

```javascript
let n = 1;
while (n <= 3) {
  console.log(n);
  n++;
}
```

**Sai na tela/console:** `1
2
3`

### `for...of` — Essencial

Passa item por item da lista. **Quando usar:** Mostrar cada nome ou preço.

```javascript
const nomes = ["Ana", "Bia"];
for (const nome of nomes) console.log(nome);
```

**Sai na tela/console:** `Ana
Bia`

### `for...in` — Intermediário

Passa pelas chaves do objeto. **Quando usar:** Ver cada campo da ficha.

```javascript
const pessoa = { nome: "Matheus", cidade: "São Leopoldo" };
for (const chave in pessoa) console.log(chave);
```

**Sai na tela/console:** `nome
cidade`

### `break` — Intermediário

Para a repetição na hora. **Quando usar:** Achou o que queria, para.

```javascript
for (let i = 1; i <= 9; i++) {
  if (i === 3) break;
  console.log(i);
}
```

**Sai na tela/console:** `1
2`

### `continue` — Intermediário

Pula esta volta e segue. **Quando usar:** Ignorar um item.

```javascript
for (let i = 1; i <= 3; i++) {
  if (i === 2) continue;
  console.log(i);
}
```

**Sai na tela/console:** `1
3`


## Função

### `function` — Essencial

Bloco com nome que faz uma tarefa. **Quando usar:** Reaproveitar a mesma conta.

```javascript
function dobro(n) {
  return n * 2;
}
console.log(dobro(5));
```

**Sai na tela/console:** `10`

### `return` — Essencial

Devolve o resultado da função. **Quando usar:** Usar o valor calculado.

```javascript
function soma(a, b) {
  return a + b;
}
console.log(soma(2, 3));
```

**Sai na tela/console:** `5`

### `arrow function =>` — Intermediário

Função curta com seta. **Quando usar:** Conta rápida, lista transformada.

```javascript
const dobro = (n) => n * 2;
console.log(dobro(4));
```

**Sai na tela/console:** `8`

### `parâmetro padrão` — Intermediário

Valor usado se ninguém passar. **Quando usar:** Nome padrão na saudação.

```javascript
function oi(nome = "amigo") {
  return "Oi, " + nome;
}
console.log(oi());
```

**Sai na tela/console:** `Oi, amigo`


## Lista

### `array [ ] (lista)` — Essencial

Lista de valores em ordem. **Quando usar:** Nomes, preços, links.

```javascript
const precos = [10, 20, 30];
console.log(precos);
```

**Sai na tela/console:** `[ 10, 20, 30 ]`

### `lista[0]` — Essencial

Pega item pela posição, começando no 0. **Quando usar:** Primeiro item da lista.

```javascript
const nomes = ["Ana", "Bia"];
console.log(nomes[0]);
```

**Sai na tela/console:** `Ana`

### `.length` — Essencial

Quantos itens ou letras tem. **Quando usar:** Contar itens ou tamanho do texto.

```javascript
console.log(["a", "b", "c"].length);
console.log("Matheus".length);
```

**Sai na tela/console:** `3
7`

### `.push()` — Essencial

Coloca item no fim da lista. **Quando usar:** Adicionar nome ou preço.

```javascript
const nomes = ["Ana"];
nomes.push("Bia");
console.log(nomes);
```

**Sai na tela/console:** `[ 'Ana', 'Bia' ]`

### `.pop()` — Intermediário

Tira o último item. **Quando usar:** Remover o último.

```javascript
const nomes = ["Ana", "Bia"];
console.log(nomes.pop());
console.log(nomes);
```

**Sai na tela/console:** `Bia
[ 'Ana' ]`

### `.shift() / .unshift()` — Intermediário

Tira ou coloca no começo da lista. **Quando usar:** Fila de atendimento.

```javascript
const fila = ["Ana", "Bia"];
console.log(fila.shift());
fila.unshift("Caio");
console.log(fila);
```

**Sai na tela/console:** `Ana
[ 'Caio', 'Bia' ]`

### `.includes()` — Essencial

Diz se o item está na lista ou texto. **Quando usar:** Conferir se já tem.

```javascript
console.log(["Ana", "Bia"].includes("Bia"));
console.log("Matheus".includes("the"));
```

**Sai na tela/console:** `true
true`

### `.indexOf()` — Intermediário

Posição do item, ou -1 se não tem. **Quando usar:** Achar onde está.

```javascript
console.log(["Ana", "Bia"].indexOf("Bia"));
```

**Sai na tela/console:** `1`

### `.join()` — Essencial

Junta a lista virando texto. **Quando usar:** Lista de nomes numa frase.

```javascript
console.log(["Ana", "Bia"].join(", "));
```

**Sai na tela/console:** `Ana, Bia`

### `.slice()` — Intermediário

Copia um pedaço da lista ou texto. **Quando usar:** Primeiros itens, pedaço do texto.

```javascript
console.log([10, 20, 30].slice(0, 2));
console.log("Matheus".slice(0, 3));
```

**Sai na tela/console:** `[ 10, 20 ]
Mat`

### `.splice()` — Avançado

Tira ou troca itens no meio. **Quando usar:** Remover item da posição.

```javascript
const nomes = ["Ana", "Bia", "Caio"];
nomes.splice(1, 1);
console.log(nomes);
```

**Sai na tela/console:** `[ 'Ana', 'Caio' ]`

### `.map()` — Intermediário

Transforma cada item da lista. **Quando usar:** Dobrar preços, deixar maiúsculo.

```javascript
console.log([1, 2, 3].map((n) => n * 2));
```

**Sai na tela/console:** `[ 2, 4, 6 ]`

### `.filter()` — Intermediário

Fica só com quem passa no teste. **Quando usar:** Só preços abaixo do limite.

```javascript
console.log([5, 12, 8].filter((p) => p < 10));
```

**Sai na tela/console:** `[ 5, 8 ]`

### `.find()` — Intermediário

Acha o primeiro que passa no teste. **Quando usar:** Primeiro preço caro.

```javascript
console.log([5, 12, 8].find((p) => p > 10));
```

**Sai na tela/console:** `12`

### `.reduce()` — Avançado

Junta a lista num valor só. **Quando usar:** Somar todos os preços.

```javascript
console.log([10, 20, 30].reduce((s, p) => s + p, 0));
```

**Sai na tela/console:** `60`

### `.sort()` — Intermediário

Ordena a lista. **Quando usar:** Preços do menor pro maior.

```javascript
console.log([30, 10, 20].sort((a, b) => a - b));
```

**Sai na tela/console:** `[ 10, 20, 30 ]`

### `.reverse()` — Intermediário

Vira a lista de trás pra frente. **Quando usar:** Mais novo primeiro.

```javascript
console.log([1, 2, 3].reverse());
```

**Sai na tela/console:** `[ 3, 2, 1 ]`

### `.forEach()` — Intermediário

Faz algo com cada item. **Quando usar:** Mostrar cada nome.

```javascript
["Ana", "Bia"].forEach((nome) => console.log(nome));
```

**Sai na tela/console:** `Ana
Bia`

### `desestruturar lista` — Avançado

Pega itens direto em variáveis. **Quando usar:** Primeiro e segundo valor.

```javascript
const [a, b] = [10, 20];
console.log(a, b);
```

**Sai na tela/console:** `10 20`

### `... espalhar (spread)` — Avançado

Espalha itens para juntar ou copiar. **Quando usar:** Juntar duas listas.

```javascript
const tudo = [...[1, 2], ...[3]];
console.log(tudo);
```

**Sai na tela/console:** `[ 1, 2, 3 ]`

### `Set (sem repetir)` — Avançado

Coleção sem item repetido. **Quando usar:** Tirar duplicados.

```javascript
console.log([...new Set([1, 1, 2, 2, 3])]);
```

**Sai na tela/console:** `[ 1, 2, 3 ]`


## Objeto

### `objeto { }` — Essencial

Ficha com campos nomeados. **Quando usar:** Pessoa, produto, empresa.

```javascript
const pessoa = { nome: "Matheus", cidade: "São Leopoldo" };
console.log(pessoa.nome);
```

**Sai na tela/console:** `Matheus`

### `objeto.campo` — Essencial

Pega o valor do campo. **Quando usar:** Nome ou preço da ficha.

```javascript
const produto = { nome: "arroz", preco: 25 };
console.log(produto.preco);
```

**Sai na tela/console:** `25`

### `objeto["campo"]` — Intermediário

Pega campo pelo nome em texto. **Quando usar:** Campo que vem de variável.

```javascript
const produto = { preco: 25 };
const campo = "preco";
console.log(produto[campo]);
```

**Sai na tela/console:** `25`

### `Object.keys()` — Intermediário

Lista os nomes dos campos. **Quando usar:** Ver o que a ficha tem.

```javascript
console.log(Object.keys({ nome: "Ana", idade: 30 }));
```

**Sai na tela/console:** `[ 'nome', 'idade' ]`

### `Object.values()` — Intermediário

Lista os valores dos campos. **Quando usar:** Só os valores da ficha.

```javascript
console.log(Object.values({ nome: "Ana", idade: 30 }));
```

**Sai na tela/console:** `[ 'Ana', 30 ]`

### `Object.entries()` — Avançado

Lista campo e valor juntos. **Quando usar:** Passar por toda a ficha.

```javascript
console.log(Object.entries({ nome: "Ana" }));
```

**Sai na tela/console:** `[ [ 'nome', 'Ana' ] ]`

### `desestruturar objeto` — Avançado

Pega campos direto em variáveis. **Quando usar:** Nome e cidade da ficha.

```javascript
const { nome, cidade } = { nome: "Matheus", cidade: "São Leopoldo" };
console.log(nome, cidade);
```

**Sai na tela/console:** `Matheus São Leopoldo`

### `?. (se existir)` — Avançado

Acessa sem quebrar se estiver vazio. **Quando usar:** Campo que pode não vir.

```javascript
const pessoa = {};
console.log(pessoa.endereco?.cidade);
```

**Sai na tela/console:** `undefined`

### `?? (se for vazio)` — Avançado

Usa reserva se for null ou undefined. **Quando usar:** Nome padrão quando falta.

```javascript
const nome = null;
console.log(nome ?? "sem nome");
```

**Sai na tela/console:** `sem nome`

### `class` — Avançado

Molde para criar objetos iguais. **Quando usar:** Produto, pessoa, empresa.

```javascript
class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}
console.log(new Produto("arroz", 25).nome);
```

**Sai na tela/console:** `arroz`

### `Map (chave e valor)` — Avançado

Ficha com qualquer chave. **Quando usar:** Contar por nome.

```javascript
const m = new Map();
m.set("arroz", 25);
console.log(m.get("arroz"));
```

**Sai na tela/console:** `25`


## Matemática

### `Math.round()` — Intermediário

Arredonda para o inteiro perto. **Quando usar:** Nota, quantidade.

```javascript
console.log(Math.round(4.6));
```

**Sai na tela/console:** `5`

### `Math.floor() / Math.ceil()` — Intermediário

Arredonda para baixo ou para cima. **Quando usar:** Páginas, caixas.

```javascript
console.log(Math.floor(4.9));
console.log(Math.ceil(4.1));
```

**Sai na tela/console:** `4
5`

### `Math.max() / Math.min()` — Intermediário

Maior ou menor valor. **Quando usar:** Preço mais caro ou barato.

```javascript
console.log(Math.max(10, 25, 7));
console.log(Math.min(10, 25, 7));
```

**Sai na tela/console:** `25
7`

### `Math.random()` — Intermediário

Número sorteado entre 0 e 1. **Quando usar:** Sorteio, embaralhar.

```javascript
const n = Math.random();
console.log(n >= 0 && n < 1);
```

**Sai na tela/console:** `true`

### `sorteio inteiro` — Intermediário

Sorteia inteiro até o limite. **Quando usar:** Sortear nome ou número.

```javascript
const n = Math.floor(Math.random() * 10) + 1;
console.log(n >= 1 && n <= 10);
```

**Sai na tela/console:** `true`


## JSON

### `JSON.stringify()` — Intermediário

Objeto vira texto JSON. **Quando usar:** Salvar ou enviar dados.

```javascript
console.log(JSON.stringify({ nome: "Ana" }));
```

**Sai na tela/console:** `{"nome":"Ana"}`

### `JSON.parse()` — Intermediário

Texto JSON vira objeto. **Quando usar:** Ler dados recebidos.

```javascript
const dados = JSON.parse('{"nome":"Ana"}');
console.log(dados.nome);
```

**Sai na tela/console:** `Ana`


## Data e hora

### `new Date()` — Intermediário

Data e hora de agora. **Quando usar:** Carimbo de quando rodou.

```javascript
const agora = new Date("2026-12-16T12:00:00");
console.log(agora.getFullYear());
```

**Sai na tela/console:** `2026`

### `.getDate() .getMonth() .getFullYear()` — Intermediário

Dia, mês (começa no 0) e ano. **Quando usar:** Montar data brasileira.

```javascript
const d = new Date("2026-12-16T12:00:00");
console.log(d.getDate(), d.getMonth() + 1, d.getFullYear());
```

**Sai na tela/console:** `16 12 2026`

### `.toLocaleDateString()` — Intermediário

Data formatada em português. **Quando usar:** Mostrar 16/12/2026.

```javascript
console.log(new Date("2026-12-16T12:00:00").toLocaleDateString("pt-BR"));
```

**Sai na tela/console:** `16/12/2026`

### `Date.now()` — Avançado

Milissegundos desde 1970. **Quando usar:** Medir tempo, nome único.

```javascript
console.log(Date.now() > 0);
```

**Sai na tela/console:** `true`

### `setTimeout()` — Intermediário

Espera e depois faz. **Quando usar:** Aviso depois de 2 segundos.

```javascript
setTimeout(() => console.log("passou"), 10);
```

**Sai na tela/console:** `passou`

### `setInterval()` — Avançado

Repete de tempos em tempos. **Quando usar:** Relógio, vigia na página.

```javascript
let n = 0;
const id = setInterval(() => {
  n++;
  console.log(n);
  if (n === 2) clearInterval(id);
}, 10);
```

**Sai na tela/console:** `1
2`


## Erros

### `try / catch` — Intermediário

Tenta; se der erro, trata sem quebrar. **Quando usar:** Internet caiu, dado errado.

```javascript
try {
  JSON.parse("não é json");
} catch (erro) {
  console.log("deu erro");
}
```

**Sai na tela/console:** `deu erro`

### `throw new Error()` — Avançado

Cria um erro de propósito. **Quando usar:** Avisar valor inválido.

```javascript
try {
  throw new Error("preço vazio");
} catch (erro) {
  console.log(erro.message);
}
```

**Sai na tela/console:** `preço vazio`

### `finally` — Avançado

Roda no fim, dando erro ou não. **Quando usar:** Fechar, limpar, avisar fim.

```javascript
try {
  console.log("tentou");
} finally {
  console.log("fim");
}
```

**Sai na tela/console:** `tentou
fim`

### `console.error() / console.warn()` — Intermediário

Mostra erro ou aviso no console. **Quando usar:** Destacar problema.

```javascript
console.warn("atenção");
console.error("deu erro");
```

**Sai na tela/console:** `atenção
deu erro`


## Internet

### `fetch()` — Intermediário

Busca dados de um endereço. **Quando usar:** Preço, notícia, API pública.

```javascript
const resposta = await fetch("https://exemplo.com/dados.json");
const dados = await resposta.json();
console.log(dados);
```

**Sai na tela/console:** `dados recebidos (no navegador)`

### `async / await` — Intermediário

Espera a busca sem travar a página. **Quando usar:** Usar com fetch.

```javascript
async function buscar() {
  const r = await fetch("https://exemplo.com");
  console.log(r.ok);
}
buscar();
```

**Sai na tela/console:** `true se o site responder`

### `Promise` — Avançado

Promessa de resultado futuro. **Quando usar:** Entender fetch por dentro.

```javascript
const p = Promise.resolve("pronto");
p.then((valor) => console.log(valor));
```

**Sai na tela/console:** `pronto`

### `.then() / .catch()` — Avançado

Quando der certo / quando der erro. **Quando usar:** Tratar busca sem await.

```javascript
Promise.resolve(42)
  .then((n) => console.log(n))
  .catch(() => console.log("erro"));
```

**Sai na tela/console:** `42`

### `encodeURIComponent()` — Avançado

Prepara texto para ir no link. **Quando usar:** Busca com espaço e acento.

```javascript
console.log(encodeURIComponent("São Leopoldo"));
```

**Sai na tela/console:** `S%C3%A3o%20Leopoldo`

### `new URL()` — Avançado

Separa as partes do link. **Quando usar:** Pegar domínio e parâmetros.

```javascript
const u = new URL("https://exemplo.com/busca?q=arroz");
console.log(u.hostname, u.searchParams.get("q"));
```

**Sai na tela/console:** `exemplo.com arroz`


## Página (DOM)

### `document.querySelector()` — Essencial

Acha um elemento da página. **Quando usar:** Botão, título, campo.

```javascript
const titulo = document.querySelector("h1");
console.log(titulo.textContent);
```

**Sai na tela/console:** `texto do título (na página)`

### `document.querySelectorAll()` — Intermediário

Acha todos os elementos iguais. **Quando usar:** Todos os cards ou links.

```javascript
const cards = document.querySelectorAll(".card");
console.log(cards.length);
```

**Sai na tela/console:** `quantidade de cards (na página)`

### `.textContent` — Essencial

Lê ou troca o texto do elemento. **Quando usar:** Mudar título ou aviso.

```javascript
document.querySelector("h1").textContent = "Novo título";
```

**Sai na tela/console:** `título trocado na página`

### `.innerHTML` — Intermediário

Lê ou troca o HTML de dentro. **Quando usar:** Montar lista na página. Cuidado com texto de fora.

```javascript
document.querySelector("#lista").innerHTML = "<li>Ana</li>";
```

**Sai na tela/console:** `item aparece na página`

### `addEventListener()` — Essencial

Faz algo quando acontece um evento. **Quando usar:** Clique no botão.

```javascript
document.querySelector("button").addEventListener("click", () => {
  console.log("clicou");
});
```

**Sai na tela/console:** `clicou (ao clicar)`

### `input .value` — Essencial

Lê o que foi digitado no campo. **Quando usar:** Busca, nome, preço digitado.

```javascript
const texto = document.querySelector("#busca").value;
console.log(texto);
```

**Sai na tela/console:** `o que foi digitado (na página)`

### `classList.add/remove/toggle` — Intermediário

Liga ou desliga classe de estilo. **Quando usar:** Mostrar, esconder, destacar.

```javascript
document.querySelector(".card").classList.toggle("ativo");
```

**Sai na tela/console:** `card liga/desliga o destaque`

### `style.display` — Intermediário

Mostra ou esconde elemento. **Quando usar:** Esconder aviso ou card.

```javascript
document.querySelector("#aviso").style.display = "none";
```

**Sai na tela/console:** `aviso some da página`

### `createElement() / append()` — Intermediário

Cria elemento e coloca na página. **Quando usar:** Adicionar item na lista.

```javascript
const li = document.createElement("li");
li.textContent = "Ana";
document.querySelector("#lista").append(li);
```

**Sai na tela/console:** `Ana aparece na lista`

### `localStorage.setItem/getItem` — Intermediário

Guarda dado no navegador. **Quando usar:** Lembrar escolha ou progresso.

```javascript
localStorage.setItem("nome", "Matheus");
console.log(localStorage.getItem("nome"));
```

**Sai na tela/console:** `Matheus (no navegador)`

### `alert() / confirm()` — Intermediário

Caixinha de aviso ou pergunta. **Quando usar:** Avisar, confirmar apagar.

```javascript
alert("Salvou!");
const ok = confirm("Apagar mesmo?");
```

**Sai na tela/console:** `caixinha na tela`

### `window.location.href` — Intermediário

Endereço atual; trocar leva a outra página. **Quando usar:** Ir para outra página.

```javascript
console.log(window.location.href);
```

**Sai na tela/console:** `endereço da página atual`


## Módulos

### `import / export` — Avançado

Divide o código em arquivos. **Quando usar:** Organizar script grande.

```javascript
// arquivo conta.js
export function dobro(n) { return n * 2; }
// outro arquivo
import { dobro } from "./conta.js";
console.log(dobro(5));
```

**Sai na tela/console:** `10 (com os dois arquivos)`
