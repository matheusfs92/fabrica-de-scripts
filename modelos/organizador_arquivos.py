# Organizador de arquivos — modelo da Fábrica de Scripts
# O que faz: mostra (sem mover!) como organizaria uma pasta por tipo.
# Só move de verdade com --mover. Comece sempre sem --mover.
# Como rodar:  python organizador_arquivos.py [pasta] [--mover]
import shutil, sys
from pathlib import Path

TIPOS = {".jpg": "imagens", ".png": "imagens", ".mp4": "videos",
         ".pdf": "documentos", ".txt": "documentos", ".zip": "compactados"}

def main():
    args = [a for a in sys.argv[1:] if a != "--mover"]
    mover = "--mover" in sys.argv
    pasta = Path(args[0]) if args else Path(__file__).parent
    for arq in sorted(pasta.iterdir()):
        if arq.is_file() and arq.suffix.lower() in TIPOS:
            destino = pasta / TIPOS[arq.suffix.lower()] / arq.name
            print(("MOVENDO " if mover else "moveria "), arq.name, "->", destino.parent.name)
            if mover:
                destino.parent.mkdir(exist_ok=True); shutil.move(arq, destino)
    if not mover:
        print("\nNada foi movido. Para mover de verdade, rode com --mover")

if __name__ == "__main__":
    main()
