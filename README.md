# WellnessStay · Web

Marketplace de retiros de bienestar en español. Web estática: HTML, CSS y un poco de JavaScript sin dependencias ni paso de compilación.

## Arrancar en local

```sh
node server.js
```

Abre <http://localhost:4321/>. El puerto se cambia con la variable `PORT`.

## Estructura

```
/
├── tokens.css        Tokens de diseño (fuente única de verdad)
├── styles.css        Base y componentes compartidos
├── <página>.css      Estilos propios de una página
├── nav.js            Navegación activa y menú móvil (todas las páginas)
├── main.js           Interacciones de la home
├── <página>.js       Interacciones propias de una página
├── *.html            Páginas
├── assets/           Logos, imágenes y vídeo
├── server.js         Servidor estático local
└── PRODUCT.md        Contexto de producto
```

### Páginas

| Página | CSS propio | JS propio |
| --- | --- | --- |
| `index.html` (home, `body.home`) | — | `main.js` |
| `resultados.html` (listado con filtros) | `resultados.css` | `resultados.js` |
| `retiro.html` (detalle de retiro) | `retiro.css` | `retiro.js` |
| `reserva.html` | `reserva.css` | `reserva.js` |
| `confirmacion.html` | `confirmacion.css` | `confirmacion.js` |
| `tarjeta.html` | `tarjeta.css` | `tarjeta.js` |
| `blog.html` | `blog.css` | `blog.js` |
| `articulo.html` | `articulo.css` | `articulo.js` |
| `quienes.html` | `quienes.css` | `quienes.js` |
| `publica.html` | `publica.css` | `publica.js` |
| `ayuda.html`, `cancelaciones.html`, `contacto.html`, `pagos.html` | `ayuda.css` | `ayuda.js` |

## Orden de carga

Todas las páginas cargan las hojas en este orden, y no debe cambiarse:

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="<página>.css"> <!-- si la tiene -->
```

y los scripts `nav.js` primero, luego el de la página.

## Arquitectura CSS

**Tres capas, de lo general a lo particular:**

1. **`tokens.css`**: solo variables en `:root`. No contiene selectores de componentes.
2. **`styles.css`**: reset, base tipográfica, layout (`--wrap`, `--gutter`) y los componentes compartidos: navegación, footer, botones, chips, tarjetas, buscador y newsletter.
3. **`<página>.css`**: solo lo que existe en esa página. Si un estilo se necesita en dos páginas, se sube a `styles.css`.

**Reglas:**

- **Siempre tokens.** Nada de hex, sombras, radios o tamaños de fuente sueltos; usa `var(--token)`. Si falta un valor, se añade a `tokens.css` y a Figma a la vez, con el mismo nombre.
- **Fondos por uso, no por color.** Las secciones usan `--bg-*` (`--bg-cool`, `--bg-warm`, `--bg-footer`…), que apuntan a la paleta del día (`--dawn` … `--night`). No uses las primitivas directamente para fondos.
- **Variantes de página por clase en `<body>`.** La home usa `body.home` para sobrescribir fondos de sección (`.home #tipos { … }`). No dupliques componentes para cambiar un color.
- **Breakpoints:** `max-width: 1080px` (tablet) y `max-width: 760px` (móvil). No añadas otros sin documentarlos aquí.
- **Movimiento:** duraciones con `--dur-*` y curva con `--ease`. Todo lo animado debe respetar `prefers-reduced-motion: reduce`.
- **Capas:** usa `--z-*`, nunca un número suelto.
- **Foco visible:** `outline: var(--focus-ring); outline-offset: var(--focus-offset);`.

## Tokens

Grupos en [`tokens.css`](tokens.css):

| Grupo | Prefijo | Ejemplo |
| --- | --- | --- |
| Paleta del día | `--dawn` … `--night` | `--morning` |
| Fondos | `--bg-page`, `--bg-warm`, `--bg-cool`, `--bg-sun`, `--bg-plain`, `--bg-deep`, `--bg-footer`, `--bg-subtle`, `--bg-media`, `--bg-accent`, `--bg-field`, `--bg-error` | `--bg-cool` |
| Color de interfaz | `--surface`, `--ink`, `--ink-2`, `--line`, `--error`, `--success` | `--ink-2` |
| Sombras | `--shadow-*` | `--shadow-lg` |
| Radios | `--radius-*` | `--radius-pill` |
| Espaciado | `--space-*`, `--space-fluid-*`, `--space-section-*` | `--space-section-md` |
| Tipografía | `--fs-*`, `--lh-*`, `--ls-*`, `--fw-*`, `--display`, `--text` | `--fs-h2` |
| Botones | `--btn-{primary,light,ghost,soft,icon,icon-line}-{bg,fg,border}` y su `-hover` | `--btn-primary-bg-hover` |
| Bordes y foco | `--border*`, `--focus-*` | `--border-strong` |
| Movimiento | `--ease`, `--dur-*` | `--dur-md` |
| Capas | `--z-*` | `--z-nav` |

Tipografías: **Gloock** (`--display`, titulares y cifras) y **Figtree** (`--text`, el resto).

## JavaScript

- **`nav.js`** marca el enlace actual con `aria-current="page"` y construye el menú móvil (`.mnav`). Una página puede forzar la sección activa con `window.markNav(tipo)`.
- Sin frameworks ni dependencias. Cada script es independiente y solo actúa sobre su página.

## Diseño en Figma

El sistema está documentado en el archivo de Figma **ws-nuevo**, con páginas de foundations (tipografía, spacing, radius, border, shadows), componentes (navegación, footer, cards, galería) y templates. Los nombres de los tokens coinciden con los de este repositorio.

## Antes de abrir una pull request

- [ ] Probado en escritorio y en móvil (≤ 760 px).
- [ ] Sin valores sueltos: todo con tokens.
- [ ] Foco visible y navegable con teclado.
- [ ] Sin imágenes ni enlaces rotos.
- [ ] Si cambia un token o un componente, actualizado también en Figma.
