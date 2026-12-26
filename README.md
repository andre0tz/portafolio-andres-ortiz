# Portafolio de Andres Ortiz

Sitio estático: HTML, CSS y JavaScript sin librerías. Las fuentes van incluidas en la carpeta, así que funciona sin internet.

## Cómo abrirlo

1. Descomprime el ZIP.
2. Doble clic en `index.html`. Se abre en el navegador y todo funciona.
3. Si prefieres un servidor local (recomendado para probar videos), abre una terminal en la carpeta y escribe:

```
python -m http.server 8000
```

Luego entra a http://localhost:8000

## Borradores

Cada proyecto tiene `publicado: true` o `publicado: false` en `assets/js/proyectos.js`. Los que están en `false` no aparecen para los visitantes. Para verlos, abre el sitio con `?borrador` al final de la dirección, por ejemplo `https://andre0tz.github.io/portafolio-andres-ortiz/?borrador`.

El proyecto conceptual de belleza que sustituye a Casiopea está como borrador. Cuando tenga nombre, escríbelo en `titulo` y cambia `publicado` a `true`.

## Cómo ver lo que falta

Abre `index.html?pendientes` (con el servidor: http://localhost:8000/?pendientes). Aparece una lista con todo lo que falta y cada caso muestra sus notas en amarillo. Sin `?pendientes` los visitantes no ven esas notas.

## Cómo agregar tus imágenes

Todo el contenido está en `assets/js/proyectos.js`.

1. Copia la imagen a la carpeta del proyecto. Ejemplo: `assets/proyectos/ink-house/promocion-9.webp`. Cada espacio vacío del sitio muestra la ruta exacta que espera.
2. En `proyectos.js`, busca esa pieza y escribe la ruta en `src`:

```js
{ src: "assets/proyectos/ink-house/promocion-9.webp", archivo: "promocion-9.webp", alt: "Promoción de Ink House", formato: "cuadrado" }
```

3. Para la portada de una tarjeta, llena `portada` con la ruta de la imagen.
4. Las dos fotos del perfil se eligen en el bloque .recortes de index.html. La composición usa fotografías de proyectos.

Formatos de pieza: `cuadrado` (1:1), `vertical` (4:5), `horizontal` (3:2), `ancho` (ocupa toda la fila) e `historia` (9:16, para videos y stories).

Para videos usa `tipo: "video"`, el MP4 en `src` y una imagen opcional en `poster`.

Recomendación de peso: exporta en WebP a 1600 px del lado mayor (portadas) y 1200 px (piezas). Los videos en MP4 H.264, de menos de 8 MB.

## Videos

"Videos" es un proyecto más de la galería. Al abrirlo, cada video es una tarjeta; al abrir la tarjeta aparecen dentro el video, su información y sus cuadros clave. Para agregar uno:

1. Copia el MP4 (H.264) y una imagen de póster a `assets/proyectos/<nombre-del-video>/`.
2. En `assets/js/videos.js`, copia un bloque `{ ... }` completo, pégalo al principio de la lista y cambia sus datos. El primero de la lista es el que se abre por defecto y su póster puede usarse como portada del proyecto (`portada` del proyecto "videos" en `proyectos.js`).
3. Usa `formato: "vertical"` para Reels e historias (9:16) y `formato: "horizontal"` para 16:9.
4. Sube el número de versión de `videos.js` en `index.html`.

Cada video tiene enlace directo: `index.html#caso/videos/slug`.

## Secciones por servicio

La galería se puede filtrar por marca o por tres disciplinas. Branding, Redes sociales y Video (lista `SERVICIOS` en `assets/js/proyectos.js`). Branding muestra una tarjeta por cada proyecto con `brandbook: { href, disciplina, portada, resumen }` y la abre directo como página propia. Redes sociales muestra los proyectos con `servicio: "redes"` y abre su caso con publicaciones e historias. La sección Video muestra cada video de `assets/js/videos.js` como una tarjeta propia.

## Paleta

La interfaz usa fondos sólidos blanco y negro, azul principal y violeta secundario, y recuerda la preferencia local. El selector y los paneles de perfil se controlan desde assets/js/main.js. Las variables de tema viven en assets/css/galeria.css.

## Tipos de presentación

Cada sección de un proyecto puede usar un `tipo` distinto (ver `assets/js/presentaciones.js`):

1. `feed`: publicaciones en marcos de Instagram, en un muro de tres columnas desfasadas que se mueven a distinta velocidad.
2. `abanico`: publicaciones superpuestas en abanico que se abren al pasar el cursor.
3. `escenario`: publicaciones en marcos de Instagram que pasan en un carrusel con profundidad. Admite `capitulos: [{ titulo, nota, piezas }]`.
4. `historias`: historias dentro de un teléfono que las reproduce, con vista de Instagram o de Facebook.
5. `carruseles`: carruseles de Instagram que se deslizan. Usa `carruseles: [{ titulo, piezas }]`.
6. `vitrina`: una publicación al frente que cambia con un corte diagonal y, a un lado, el índice numerado con `etiqueta`, título y descripción de cada pieza. Avanza sola.
7. Sin `tipo`: galería normal.

Cada sección puede tener `encabezado: { ante, linea1, linea2 }`.

Cada proyecto puede tener `paleta` ("ink", "blef", "barber", "intro" o "gdi", colores del caso en claro y oscuro), `portadaEstilo` ("columnas": publicaciones que suben y bajan en la portada del caso; "pantalla": el `video` enmarcado en la portada; "brandbook": una tarjeta que abre el brandbook del proyecto), `brandbook` (`href` y `texto` del botón que abre un brandbook propio), `tituloFirma` (parte final del título en letra manuscrita), `collage` (hasta 4 publicaciones junto a la portada), `cuenta` (nombre, iniciales y `foto` de perfil para los marcos), `acento` (color del proyecto), `estiloTitulos` ("contorno", "marcador" o "firma"), `aclaracion`, `vistazo` (hasta 3 imágenes que se asoman en la tarjeta) y `portadaPos` (qué parte de la portada se ve).

## Brandbook de Generación Diferente

Vive en `brandbook/generacion-diferente/` como página propia (`index.html`, `brandbook.css` y `brandbook.js`). Los trazos del logotipo están dentro del HTML como símbolos SVG. Las imágenes y los SVG del logotipo sin fondo están en `assets/proyectos/generacion-diferente/`.

## Brandbook de The Old Barber

Vive en `brandbook/the-old-barber/`. Reutiliza `brandbook.css` y `brandbook.js` de Generación Diferente y solo agrega su propio `brandbook.css` con los colores de la marca (negro, blanco #FFFEFF y amarillo #FFD500). Las imágenes y los SVG del logotipo están en `assets/proyectos/the-old-barber/`.

## Vistas al compartir

Los enlaces con `#` (por ejemplo `#caso/ink-house`) siempre muestran la vista general al pegarlos en WhatsApp, LinkedIn o Facebook, porque esas plataformas ignoran todo lo que va después de `#`. Por eso cada proyecto publicado con portada tiene una página para compartir en `p/<slug>/`, con su propio título, descripción e imagen, que lleva directo al caso:

`https://andre0tz.github.io/portafolio-andres-ortiz/p/ink-house/`

Cuando agregues o cambies un proyecto, vuelve a generar las páginas y las imágenes (1200 × 630) desde la raíz del repositorio:

```
node herramientas/compartir/paginas.js
node herramientas/compartir/imagenes.js
```

El segundo comando necesita Playwright (`npm i -D playwright`). La plantilla de la imagen está en `herramientas/compartir/tarjeta.html` y `tarjeta.css`.

## Imágenes ligeras

Las tarjetas de la portada usan versiones reducidas de sus imágenes. Después de cambiar una portada o un `vistazo`, ejecuta:

```
python3 herramientas/miniaturas.py
```

Crea las copias en `assets/miniaturas/` y actualiza `assets/js/miniaturas.js`. Si una imagen no tiene miniatura, el sitio usa la original.

## Estructura

```
index.html                 página principal
assets/css/estilos.css     estilos, temas claro y oscuro, responsive
assets/js/proyectos.js     perfil, experiencia, formación, herramientas, habilidades y proyectos
assets/js/presentaciones.js feed, abanico, escenario, historias, carruseles y collage
assets/js/main.js          secciones por servicio, casos, visor, tema, menú y animaciones
assets/js/videos.js        datos de la sección Videos
assets/js/videoteca.js     reproductor y lista de la sección Videos
assets/fonts/              Anton, Manrope, Caveat Brush, Great Vibes, JetBrains Mono (OFL)
assets/proyectos/<slug>/   imágenes y videos de cada proyecto
assets/perfil/             trazos y CV
```

Cada caso tiene un enlace directo, por ejemplo `index.html#caso/ink-house`, útil para mandar un proyecto específico a un reclutador.

## Publicarlo

Sube la carpeta completa a Netlify (arrastrar y soltar), GitHub Pages o Vercel. No necesita compilación.

## Al publicar cambios

En `index.html` los archivos de estilos y scripts llevan `?v=` con un número de versión. Cuando cambies `proyectos.js`, `main.js` o `estilos.css`, sube ese número (por ejemplo de `20261028b` a `20261028c`). Así los visitantes reciben la versión nueva en lugar de la que su navegador tenía guardada.

## Galería

La interfaz se define en assets/css/galeria.css. Los dos manuales son páginas independientes y conservan sus propios estilos y scripts. Sustituye assets/perfil/cv-andres-ortiz.pdf por el CV definitivo con el mismo nombre. Los datos proceden de assets/js/proyectos.js y assets/js/videos.js. Las imágenes auxiliares de las tarjetas se configuran en muestras en assets/js/main.js.
