"""Baixar foto todo dia — receita pronta da Fábrica de Scripts.
Preencha o AJUSTE AQUI e rode: python baixar-foto-todo-dia.py --teste
Modo seguro: não apaga, não posta, não compra nada.
"""
URL="https://exemplo.com/foto.jpg"  # AJUSTE AQUI (endereco publico da foto)
print("Modo seguro: baixaria",URL,"e salvaria como foto-do-dia.jpg")
print("Para valer, use urllib.request.urlretrieve(URL,'foto-do-dia.jpg')")
