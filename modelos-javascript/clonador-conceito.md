# Clonador de sites em JavaScript — conceito e limites

No navegador, JavaScript só lê páginas do mesmo site (regra CORS). Por isso
clonar site de outro endereço pelo navegador quase sempre é barrado — e isso
é proteção, não defeito.

Com Node dá para baixar páginas públicas do seu próprio site ou com permissão,
respeitando `robots.txt`, com pausa entre pedidos e sem login/paywall/captcha,
igual ao modelo Python. Para o seu site, o backup certo continua sendo o
repositório no GitHub.

Nunca clone site de outra pessoa sem permissão nem copie conteúdo protegido.
