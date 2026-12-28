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

# Las imágenes de la portada ocupan alrededor de 1/6 del ancho en móvil.
tarjetas = ["generacion-diferente/post-1","generacion-diferente/post-2","generacion-diferente/post-3",
 "the-old-barber/post-1","the-old-barber/post-6","the-old-barber/post-4",
 "ink-house/apps-1","ink-house/promocion-8","ink-house/carrusel-dali-1",
 "blefaroplastia-pachuca/publicacion-1","blefaroplastia-pachuca/publicacion-3","blefaroplastia-pachuca/publicacion-5",
 "nutriologa-amparo-valdez/publicacion-1","nutriologa-amparo-valdez/publicacion-2","nutriologa-amparo-valdez/publicacion-4"]
for fuente in [Path('assets/proyectos')/(t+'.webp') for t in tarjetas]+list(Path('assets/portadas').glob('*.webp')):
    destino=Path('assets/previas')/fuente.relative_to('assets')
    destino.parent.mkdir(parents=True,exist_ok=True)
    with Image.open(fuente) as im:
        im.thumbnail((240,370),Image.Resampling.LANCZOS)
        im.save(destino,quality=81)
