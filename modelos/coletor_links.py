# Coletor de links/página — modelo da Fábrica de Scripts
# O que faz: baixa uma página pública e lista os links dela.
# Respeite o site: página pública, sem login, sem forçar.
# Como rodar:  python coletor_links.py https://example.com
# Teste:       python coletor_links.py --teste
import re, sys, urllib.request

def main():
    if "--teste" in sys.argv or len(sys.argv) < 2:
        html = '<a href="https://example.com/a">A</a> <a href="/b">B</a>'
        print("(teste com página de mentirinha)")
    else:
        url = sys.argv[1]
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
    links = sorted(set(re.findall(r'href="([^"]+)"', html)))
    print(f"{len(links)} links encontrados:")
    for link in links:
        print("-", link)

if __name__ == "__main__":
    main()
