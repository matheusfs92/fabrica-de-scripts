# 🧬 Clonador de sites — passo a passo (Windows e Android)

Baixa uma **cópia local de um site público** para abrir offline:
página inicial, páginas internas do mesmo domínio (até o limite que
você escolher) e os arquivos que a página usa — CSS, JavaScript,
imagens e fontes. Os links internos são reescritos para funcionar sem
internet, e no fim sai um `relatorio.txt` com o que baixou, o que
falhou e o que foi pulado.

Arquivo do script: [`modelos/clonador_sites.py`](modelos/clonador_sites.py)
Só usa a biblioteca padrão do Python: não precisa instalar mais nada.

## ⚠️ Regras — leia antes

- Use **só em site seu ou com permissão** de quem é dono do site.
  Serve para backup, estudo e migração do seu próprio site.
- Respeite **direitos autorais** e os **termos de uso** do site.
  Copiar para guardar é uma coisa; republicar o conteúdo de outra
  pessoa como se fosse seu é errado.
- O script respeita o **`robots.txt`** (a regra que o site publica
  para robôs), faz **pausa entre os pedidos** para não sobrecarregar,
  **não entra em login**, **não burla paywall nem captcha** e não usa
  senha nenhuma. Se o site disser "não", ele pula e anota no relatório.
- Comece sempre com **limites pequenos** (poucas páginas) e aumente
  só se precisar.

## O que ele faz e o que não faz

| Faz | Não faz |
|---|---|
| Página inicial + internas do mesmo domínio, até o limite | Baixar site inteiro sem limite |
| CSS, JS, imagens e fontes referenciados | Entrar em área de login/conta |
| Recursos de outro domínio, só os referenciados e com limite | Burlar paywall, captcha ou bloqueio |
| Reescrever links para abrir offline | Rodar o JavaScript do site (site que só monta na tela pode vir incompleto) |
| Relatório `relatorio.txt` + `relatorio.json` | Adivinhar página que não está linkada |

Detalhe esperto: ele só segue páginas **dentro da pasta inicial**.
Clonar `usuario.github.io/meu-site/` não baixa os outros sites da
mesma conta.

---

## 🪟 No Windows, passo a passo

1. Instale o Python: https://www.python.org/downloads/
   Na primeira tela, marque **"Add python.exe to PATH"**.
2. Baixe esta Fábrica: no GitHub, botão verde **Code → Download ZIP**,
   e descompacte a pasta.
3. Abra a pasta descompactada, clique na barra de endereço do
   Explorador, digite `cmd` e aperte Enter. Abre o Prompt de Comando
   já na pasta certa.
4. Teste sem internet (só confere as contas internas):

   ```
   python modelos\clonador_sites.py --teste
   ```

   Tem que aparecer: `Teste interno OK`.
5. Clone um site **seu** (troque pelo endereço do seu site):

   ```
   python modelos\clonador_sites.py https://matheusfs92.github.io/fabrica-de-scripts/
   ```

   Quer começar pequeno? Limite as páginas e os recursos:

   ```
   python modelos\clonador_sites.py https://SEU-SITE/ --limite-paginas 5 --limite-recursos 30
   ```
6. Quando terminar, abra a pasta `copia-do-site` e clique duas vezes
   em **`index.html`**. A cópia abre no navegador, sem internet.
7. Confira o **`relatorio.txt`** dentro da pasta: ali está o que
   baixou, o que falhou e o que foi pulado (limite, `robots.txt`,
   login). Falha isolada não estraga o resto da cópia.

### Ajustes que você pode fazer

No topo do arquivo `modelos\clonador_sites.py` tem o bloco
**AJUSTE AQUI**: site, pasta de saída, limite de páginas, limite de
recursos, pausa entre pedidos. Ou passe na linha de comando:

| Opção | Para quê |
|---|---|
| `--saida PASTA` | onde guardar a cópia |
| `--limite-paginas N` | máximo de páginas internas |
| `--limite-recursos N` | máximo de CSS/JS/imagens/fontes |
| `--limite-externos N` | máximo de recursos de outro domínio |
| `--pausa SEGUNDOS` | pausa entre pedidos (padrão 0,5) |

---

## 📱 No Android (Termux), passo a passo

1. Instale o **Termux** (de preferência pela F-Droid, que é a versão
   atualizada). Guia geral: [termux-celular.md](termux-celular.md).
2. Abra o Termux e instale o Python e o Git:

   ```
   pkg update && pkg install python git
   ```
3. Baixe a Fábrica e entre na pasta:

   ```
   git clone https://github.com/matheusfs92/fabrica-de-scripts.git
   cd fabrica-de-scripts
   ```
4. Teste sem internet:

   ```
   python modelos/clonador_sites.py --teste
   ```
5. Clone um site **seu**, começando pequeno (celular: cuide da
   bateria e dos dados móveis — prefira Wi-Fi):

   ```
   python modelos/clonador_sites.py https://SEU-SITE/ --limite-paginas 5 --limite-recursos 30
   ```
6. Para abrir a cópia no navegador do celular, libere o acesso aos
   arquivos uma vez e copie a pasta para Downloads:

   ```
   termux-setup-storage
   cp -r copia-do-site ~/storage/downloads/
   ```

   Depois abra o gerenciador de arquivos → Downloads →
   `copia-do-site` → `index.html`.
7. O relatório fica em `copia-do-site/relatorio.txt`:
   `cat copia-do-site/relatorio.txt` mostra no próprio Termux.

---

## Deu erro? Os mais comuns

- **`python` não é reconhecido (Windows):** o Python foi instalado sem
  marcar "Add python.exe to PATH". Reinstale marcando a caixinha, ou
  use `py` no lugar de `python`.
- **Página veio sem imagem/estilo:** pode ter batido no limite de
  recursos, ou o recurso é de outro domínio além do limite externo.
  Veja o `relatorio.txt` e aumente `--limite-recursos` se for seu site.
- **Muita coisa "pulada (robots.txt)":** o site pediu para robôs não
  entrarem naquelas páginas. É a regra dele: respeite. Se o site é
  seu, ajuste o `robots.txt` dele.
- **Site abre em branco offline:** site que monta tudo com JavaScript
  buscando dados na internet não funciona copiado assim. Nesse caso o
  backup certo é o código-fonte/repositório do site.
- **Erro 403/401 no relatório:** o site recusou. O script não força,
  e você também não deve forçar.

## 🎬 Vídeo-aulas

Roteiros prontos para gravar/produzir:

- [Vídeo-aula Windows](video/roteiro-clonador-windows.md)
- [Vídeo-aula Android/Termux](video/roteiro-clonador-android.md)
