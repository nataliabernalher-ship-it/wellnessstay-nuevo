# Contenido del blog (Markdown)

Los artículos que lee el Social Media Generator viven en `articulos/`.

Frontmatter mínimo:

- `tipo: "articulo"`
- `titulo`
- `ruta` (ruta pública, p. ej. `/blog/mi-slug`)
- `categoria`: `nutricion` (Nutrición y bienestar), `spa` (Spa y balnearios), `estancias` (Estancias wellness) o `yoga` (Yoga y meditación)
- `descripcionSeo` (opcional)
- `imagenDestacada` (ruta bajo `/assets/...`; las imágenes nuevas de cada post van en `assets/blog/<slug>/`)

Los borradores del Post-Blog se guardan en `/borradores` (fuera de esta carpeta) para no publicarse solos.

## Flujo de publicación

1. Borrador en `borradores/` (md) → revisión.
2. Aprobado → `content/articulos/<slug>.md`, imágenes en `assets/blog/<slug>/`.
3. Publicación → se genera la página HTML con la plantilla de `articulo.html`.

`content/` y `borradores/` están en `.vercelignore`: viven en el repo pero no se publican en la web.
No crees nunca una carpeta `public/` en la raíz: Vercel pasaría a servir solo esa carpeta y la web daría 404.
