"""Genera alternativas para pantallas pequeñas sin tocar los originales."""
from pathlib import Path
import json
from PIL import Image
rutas = {}
for archivo in sorted(Path('assets/proyectos').glob('*/*.webp')):
    with Image.open(archivo) as im:
        if im.width <= 540 or archivo.stat().st_size < 35000:
            continue
        destino = Path('assets/ligeros') / archivo.parent.name / archivo.name
        destino.parent.mkdir(parents=True,exist_ok=True)
        im.resize((480, round(im.height*480/im.width)), Image.Resampling.LANCZOS).save(destino,quality=82)
        rutas[str(archivo)] = im.width
Path('assets/js/anchos.js').write_text('window.ANCHOS = '+json.dumps(rutas,indent=2)+';\n')
