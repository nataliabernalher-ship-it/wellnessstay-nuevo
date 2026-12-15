---
name: publicacion-articulos
description: >-
  Prepara y publica artículos del blog de Wellness Stay desde Markdown en
  content/borradores. Convierte a HTML, busca imágenes, aplica SEO y genera
  preview; no publica en producción sin aprobación. Usar cuando haya un nuevo
  borrador en content/borradores, al preparar un post, o cuando el usuario
  mencione publicación de artículos, Post-Blog o preview de un artículo.
---

# Publicación de artículos (Wellness Stay)

## Cuándo aplicar

Cada vez que se incorpore un **nuevo** archivo Markdown a `content/borradores/`.

Antes de empezar:

1. Confirma que el archivo es nuevo (no reproceses un borrador ya convertido).
2. Lee un artículo HTML publicado reciente (`*.html` en raíz o carpeta del slug) y `articulo.css` para copiar diseño, componentes y estructura.
3. Guarda assets en `assets/blog/<slug>/`.
4. Servidor local: `node server.js` → `http://localhost:4321/<slug>`.

## Procedimiento

### 1. Preparación del artículo

- Convierte el Markdown a HTML.
- Respeta el diseño, los componentes, la estructura y los patrones de los artículos existentes.
- Mantén el contenido original.

### 2. Imágenes de portada

Busca imágenes gratuitas, de calidad y acordes con la estética editorial de Wellness Stay en los siguientes bancos:

- Unsplash
- Pexels
- Pixabay
- StockSnap
- Burst
- Reshot
- Kaboompics
- Life of Pix
- Picjumbo
- Freepik (recursos gratuitos)
- Rawpixel (recursos gratuitos)
- Wikimedia Commons
- Openverse
- Vecteezy (recursos gratuitos)

Comprueba las licencias de uso comercial y registra las fuentes y atribuciones necesarias.

### 3. Imágenes de establecimientos

- Selecciona cuatro fotografías reales por establecimiento.
- Prioriza spa, piscinas, instalaciones wellness y entorno.
- Utiliza material oficial autorizado por los establecimientos o imágenes de Booking.com cuando exista permiso de reutilización.
- Incorpóralas al componente de galería existente.
- Optimiza las imágenes en WebP, con un peso inferior a 150 KB por imagen y atributos ALT descriptivos.

### 4. Optimización SEO

- Title y metadescription.
- Jerarquía de encabezados.
- Slug y canonical.
- Enlazado interno.
- Comprobación de enlaces.

### 5. Previsualización

- Comprueba la visualización en escritorio y móvil.
- Genera un enlace local o una Preview Deployment de Vercel desde una rama independiente.
- Infórmame de cualquier imagen pendiente o problema detectado.

### 6. Publicación

Espera siempre mi aprobación expresa antes de publicar en producción, actualizar el sitemap e incorporar el artículo al listado público del blog.

Evita procesar dos veces un mismo borrador.

## Anclas del repo

| Qué | Dónde |
|-----|--------|
| Borradores | `content/borradores/<slug>.md` (`borrador: true`) |
| HTML del artículo | `<slug>.html` o `<slug>/index.html` |
| Estilos artículo | `articulo.css`, `styles.css`, `tokens.css`, `blog.css` |
| Imágenes | `assets/blog/<slug>/` |
| Galería (ficha retiro) | `.gallery` en `retiro.css` / `retiro.html` |
| Home / feed | `index.html` |
| Sitemap | `sitemap.xml` |
| Guía de contenido | `content/README.md` |

Al publicar (solo con aprobación): quitar `borrador`, robots `max-image-preview:large`, añadir a `index.html` y `sitemap.xml`, commit/push a `main` si el usuario lo pide.
