# Contenido del blog (Markdown)

Los artículos publicados que lee el Social Media Generator viven en `articulos/`.
Los borradores del Post-Blog viven en `borradores/` con `borrador: true`.

Frontmatter mínimo:

- `tipo: "articulo"`
- `titulo`
- `ruta` (URL pública real, p. ej. `/mejores-hoteles-wellness-de-espana`; Vercel cleanUrls sirve el HTML sin `.html` ni prefijo `/blog/`)
- `descripcionSeo` (opcional)
- `imagenDestacada` (ruta bajo `/assets/...`; las imágenes nuevas de cada post van en `assets/blog/<slug>/`)

## Longitud

Cada artículo debe tener **entre 800 y 1000 palabras** en el cuerpo (sin contar el frontmatter). Es el rango editorial para guías y listados: ni un resumen corto ni un texto innecesariamente largo.

## Establecimientos

Si el artículo menciona hoteles, balnearios, retiros u otros establecimientos concretos, **incluye el enlace de Booking.com de cada uno** junto a su sección (por ejemplo: «Consultar disponibilidad de … en Booking.com»). Usa la ficha oficial del alojamiento en Booking, no un buscador genérico.

## Flujo de publicación

1. Borrador en `content/borradores/<slug>.md` con `borrador: true` → revisión.
2. Aprobado → quitar `borrador`, mover a `content/articulos/<slug>.md` y colocar imágenes en `assets/blog/<slug>/`.
3. Publicación web → se genera la página HTML con la plantilla de `articulo.html` (ruta pública = `ruta` del frontmatter).

`content/` está en `.vercelignore`: vive en el repo pero no se despliega como estático crudo.
No crees nunca una carpeta `public/` en la raíz: Vercel pasaría a servir solo esa carpeta y la web daría 404.
