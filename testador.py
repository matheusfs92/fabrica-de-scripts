#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
🧪 Testador de script — Fábrica de Scripts

Confere se um script Python está escrito certo ANTES de rodar.

O que ele faz:
  - lê o código e verifica a SINTAXE (a "gramática" do Python),
    usando compile()/ast da biblioteca padrão;
  - aponta a LINHA do erro e mostra o trecho;
  - explica em português simples e sugere como arrumar;
  - avisa de trechos perigosos (apagar arquivo, senha no código etc.).

O que ele NÃO faz (de propósito, por segurança):
  - NÃO executa o código testado. Nada roda, nada é apagado,
    nada é enviado para a internet. É só leitura e conferência.

Como usar:
  python testador.py meu_script.py     # testa um arquivo
  python testador.py --teste           # testa exemplos certos e errados
  cat meu_script.py | python testador.py -   # testa o que vier do teclado

Regra de ouro: sintaxe certa não quer dizer script certo.
Ele pode estar bem escrito e mesmo assim fazer a coisa errada.
Por isso: leia o código, rode primeiro em modo --teste/simulação
e nunca rode código de desconhecido sem entender o que ele faz.
"""

import ast
import sys

# ---------------------------------------------------------------------------
# Explicações em português simples para os erros mais comuns.
# A chave é um pedaço da mensagem original do Python.
# ---------------------------------------------------------------------------
EXPLICACOES = [
    ("expected ':'",
     "Faltou os dois-pontos (:) no fim da linha.",
     "Linhas com if, for, while, def, else, elif, try e except "
     "terminam com dois-pontos. Exemplo:  if idade >= 18:"),
    ("unterminated string",
     "Faltou fechar as aspas de um texto.",
     "Conte as aspas da linha: abriu com \" tem que fechar com \". "
     "Exemplo certo:  nome = \"Matheus\""),
    ("unexpected EOF",
     "O código acabou no meio de alguma coisa (parêntese ou bloco aberto).",
     "Confira se todo ( tem um ) e se não ficou um if/def sem nada dentro."),
    ("'(' was never closed",
     "Um parêntese foi aberto e nunca fechado.",
     "Conte os parênteses da linha indicada e das linhas de cima."),
    ("'[' was never closed",
     "Um colchete foi aberto e nunca fechado.",
     "Conte os colchetes: [ abre, ] fecha."),
    ("invalid syntax",
     "Alguma coisa está escrita de um jeito que o Python não entende.",
     "Olhe a linha indicada e a de cima. Causas comuns: faltou vírgula, "
     "usou = dentro do if (o certo é ==) ou esqueceu os dois-pontos."),
    ("expected an indented block",
     "Depois de if/for/def/while, o Python esperava linhas recuadas "
     "(com espaço na frente) e não achou.",
     "Recue as linhas de dentro do bloco com 4 espaços. Exemplo:\n"
     "    if idade >= 18:\n"
     "        print(\"maior de idade\")"),
    ("unindent does not match",
     "O recuo (espaços no começo da linha) está desalinhado.",
     "Use sempre 4 espaços por nível e não misture tab com espaço."),
    ("unexpected indent",
     "Tem espaço sobrando no começo da linha, sem motivo.",
     "Tire o recuo dessa linha ou alinhe com as linhas vizinhas."),
    ("inconsistent use of tabs and spaces",
     "Você misturou tab e espaço no recuo. O Python não aceita.",
     "Troque todos os tabs por 4 espaços (o editor costuma ter essa opção)."),
    ("invalid character",
     "Tem um caractere que o Python não reconhece ali "
     "(às vezes é aspa “curva” colada do Word/WhatsApp).",
     "Troque aspas curvas “ ” por aspas retas \" e apague símbolos estranhos."),
    ("cannot assign to",
     "Você tentou guardar um valor em algo que não é variável.",
     "Confira o lado esquerdo do =. O certo é:  nome = valor"),
    ("'return' outside function",
     "O return está fora de uma função (def).",
     "return só funciona dentro de def. Fora dele, use print()."),
    ("'break' outside loop",
     "O break está fora de um for/while.",
     "break só funciona dentro de repetição (for ou while)."),
]

# Trechos que merecem aviso de segurança (só aviso, nada é executado).
AVISOS_SEGURANCA = [
    ("os.remove", "Apaga arquivo. Confira o caminho antes de rodar."),
    ("os.unlink", "Apaga arquivo. Confira o caminho antes de rodar."),
    ("shutil.rmtree", "Apaga pasta inteira com tudo dentro. Muito cuidado."),
    ("os.system", "Roda comando do sistema. Só rode se entender o comando."),
    ("subprocess", "Roda programa de fora. Só rode se entender o que é."),
    ("eval(", "Executa texto como código. Perigoso com texto de desconhecido."),
    ("exec(", "Executa texto como código. Perigoso com texto de desconhecido."),
    ("input(", "O script vai parar esperando você digitar algo."),
    ("requests.", "Acessa a internet (biblioteca de fora). Confira o endereço."),
    ("urllib", "Acessa a internet. Confira o endereço antes de rodar."),
    ("senha", "Parece ter senha escrita no código. Senha fica fora do "
              "código: veja cofre-senhas.md."),
    ("token", "Parece ter token/chave escrita no código. Chave fica fora "
              "do código: veja cofre-senhas.md."),
    ("password", "Parece ter senha escrita no código. Senha fica fora do "
                 "código: veja cofre-senhas.md."),
]


def explicar(mensagem):
    """Traduz a mensagem do Python para português simples."""
    for trecho, o_que_e, como_arrumar in EXPLICACOES:
        if trecho in mensagem:
            return o_que_e, como_arrumar
    return ("O Python não entendeu como o código está escrito.",
            "Olhe a linha indicada e a de cima: parênteses, aspas, "
            "vírgulas e dois-pontos são as causas mais comuns.")


def testar(codigo, nome="código colado"):
    """
    Testa a sintaxe SEM executar. Devolve (ok, relatório em texto).
    ok=True quer dizer: sintaxe certa (ainda pode ter erro de lógica!).
    """
    linhas = codigo.splitlines()
    relatorio = []

    # 1) Sintaxe: compile() só lê e confere, não executa nada.
    try:
        compile(codigo, nome, "exec")
        arvore = ast.parse(codigo)
    except SyntaxError as erro:
        o_que_e, como_arrumar = explicar(erro.msg or "")
        relatorio.append(f"❌ Erro de sintaxe em {nome}, linha {erro.lineno}.")
        if erro.lineno and 1 <= erro.lineno <= len(linhas):
            relatorio.append(f"   Linha {erro.lineno}: {linhas[erro.lineno - 1]}")
            if erro.offset:
                relatorio.append("   " + " " * (len(f"Linha {erro.lineno}: ")
                                                + erro.offset - 1) + "^ aqui")
        relatorio.append(f"   Mensagem original: {erro.msg}")
        relatorio.append(f"   O que é: {o_que_e}")
        relatorio.append(f"   Como arrumar: {como_arrumar}")
        return False, "\n".join(relatorio)
    except ValueError as erro:  # ex.: byte nulo no meio do texto
        return False, f"❌ Não consegui ler {nome}: {erro}"

    # 2) Sintaxe certa: resumo rápido do que tem no script.
    funcoes = [n.name for n in ast.walk(arvore)
               if isinstance(n, ast.FunctionDef)]
    relatorio.append(f"✅ Sintaxe certa em {nome} "
                     f"({len(linhas)} linhas"
                     + (f", funções: {', '.join(funcoes)}" if funcoes else "")
                     + ").")
    relatorio.append("   Lembrete: sintaxe certa não garante lógica certa. "
                     "Rode em modo teste/simulação primeiro.")

    # 3) Avisos de segurança (só leitura, nada executado).
    avisos = []
    for numero, linha in enumerate(linhas, start=1):
        minuscula = linha.lower()
        for trecho, aviso in AVISOS_SEGURANCA:
            if trecho in minuscula and not linha.strip().startswith("#"):
                avisos.append(f"   ⚠️ Linha {numero}: {aviso}")
                break
    if avisos:
        relatorio.append("   Avisos para conferir antes de rodar:")
        relatorio.extend(avisos)
    else:
        relatorio.append("   Nenhum trecho perigoso conhecido encontrado.")
    return True, "\n".join(relatorio)


# ---------------------------------------------------------------------------
# Exemplos do modo --teste: um certo e vários errados de propósito.
# ---------------------------------------------------------------------------
EXEMPLOS = [
    ("exemplo certo", True,
     'nome = "Matheus"\nif nome:\n    print("Oi,", nome)\n'),
    ("faltou dois-pontos", False,
     'idade = 20\nif idade >= 18\n    print("maior")\n'),
    ("faltou fechar aspas", False,
     'nome = "Matheus\nprint(nome)\n'),
    ("faltou fechar parêntese", False,
     'print("oi"\n'),
    ("recuo errado", False,
     'if True:\nprint("sem recuo")\n'),
    ("igual dentro do if", False,
     'idade = 20\nif idade = 20:\n    print("vinte")\n'),
    ("return fora de função", False,
     'return 42\n'),
    ("certo, mas com aviso", True,
     'import os\nos.remove("arquivo.txt")\n'),
]


def rodar_teste():
    print("🧪 Testando o testador com exemplos certos e errados...\n")
    passaram = 0
    for nome, esperado_ok, codigo in EXEMPLOS:
        ok, relatorio = testar(codigo, nome)
        acertou = ok == esperado_ok
        passaram += acertou
        print(relatorio)
        print(f"   -> {'✔ resultado esperado' if acertou else '✘ RESULTADO DIFERENTE DO ESPERADO'}\n")
    print(f"Resumo: {passaram}/{len(EXEMPLOS)} exemplos com o resultado esperado.")
    return 0 if passaram == len(EXEMPLOS) else 1


def main(argv):
    if len(argv) != 2 or argv[1] in ("-h", "--ajuda"):
        print(__doc__)
        return 0
    if argv[1] == "--teste":
        return rodar_teste()
    if argv[1] == "-":
        codigo = sys.stdin.read()
        nome = "código colado"
    else:
        nome = argv[1]
        try:
            with open(nome, encoding="utf-8") as arquivo:
                codigo = arquivo.read()
        except FileNotFoundError:
            print(f"❌ Não achei o arquivo {nome}. Confira o nome e a pasta.")
            return 1
        except UnicodeDecodeError:
            print(f"❌ {nome} não parece texto em utf-8. "
                  "Salve o script como texto comum e tente de novo.")
            return 1
    ok, relatorio = testar(codigo, nome)
    print(relatorio)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
