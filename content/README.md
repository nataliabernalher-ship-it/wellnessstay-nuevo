# Contenido del blog (Markdown)

Los artículos viven en `articulos/`. Las imágenes referenciadas como `/media/...` están en `media/` (mismo árbol `content/`, sin carpeta `public`).

Frontmatter mínimo:

- `tipo: "articulo"`
- `titulo`
- `ruta` (ruta pública, p. ej. `/blog/mi-slug`)
- `descripcionSeo` (opcional)
- `imagenDestacada` (p. ej. `/media/card-1.jpg` → `content/media/card-1.jpg`)

Los borradores del Post-Blog se guardan también en `articulos/` con `borrador: true` y el generador no los lista como publicados.
