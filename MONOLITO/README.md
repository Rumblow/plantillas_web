# MONOLITO — Plantilla Brutalista

Plantilla web *one-page* de archivo único diseñada con estética **brutalista y arquitectónica**, orientada a estudios de arquitectura, ingeniería estructural, diseño industrial, escenografía o marcas creativas de carácter sobrio y contundente.

## Archivos de la carpeta

| Archivo | Descripción |
| :--- | :--- |
| [`MONOLITO — Plantilla brutalista.html`](./MONOLITO%20%E2%80%94%20Plantilla%20brutalista.html) | Documento HTML5 autocontenido con estilos CSS3 paramétricos e iluminación interactiva en JavaScript vanilla. |
| [`DESIGN.md`](./DESIGN.md) | Especificación del sistema de diseño brutalista, escala monocromática, geometría de recorte (`clip-path`) y coreografía teatral. |

---

## Cómo funciona el archivo (`MONOLITO — Plantilla brutalista.html`)

El archivo (~189 líneas) estructura una página de desplazamiento vertical fluido (`scroll-behavior: smooth`) sin imágenes externas ni librerías de terceros:

### 1. Capas atmosféricas y navegación
- **`.fondo` y `.foco`**: Capas fijas (`position: fixed`, `aria-hidden="true"`) detrás del contenido que proyectan un degradado difuminado negro-gris y dos haces de luz cenital mediante `conic-gradient`.
- **`<nav>`**: Barra superior fija con degradado protector negro hacia transparente, logotipo tipográfico (`MONOLITO`) y enlaces de ancla hacia `#manifiesto`, `#obra` y `#contacto`.

### 2. Escena principal (`<header class="heroe" id="escena">`)
Funciona como un escenario arquitectónico que se despliega automáticamente al cargar la página:
- **`.telon.izq` y `.telon.der`**: Dos cortinas poligonales oscuras que se abren lateralmente para descubrir la escena.
- **`.luz`**: Foco radial en modo de fusión `screen` cuyas coordenadas `--x` y `--y` responden al movimiento del puntero.
- **`.columnas` (`.col` × 7)**: Siete volúmenes verticales que emergen desde el borde inferior. Cada columna se parametriza directamente desde el atributo `style` en el HTML:
  - `--h`: Altura final de la columna (ej. `46%` a `92%`).
  - `--t`: Inclinación del corte superior en `clip-path` (alternando el sentido entre columnas impares y pares).
  - `--d`: Retardo de entrada escalonado (`0s` a `.9s`).
  - `--c1`, `--c2`: Tonos superior e inferior del degradado de hormigón.
- **`.lema` y `<h1>`**: Lema flotante con esquina biselada y titular monumental `Monolito` renderizado con `mix-blend-mode: difference` para invertir dinámicamente el contraste sobre las columnas.

### 3. Secciones de contenido
- **`#manifiesto`**: Bloque editorial de presentación del estudio con titular de alto impacto y párrafo descriptivo limitado a `62ch` para óptima legibilidad.
- **`#obra`**: Cuadrícula autoajustable (`repeat(auto-fit, minmax(260px, 1fr))`) con borde perimetral de `4px`. Cada proyecto es un `<article class="pieza">` con un plano oblicuo interior (`::before`) controlado por la variable inline `--alto` (ej. `35%`, `55%`, `25%`) que se eleva al `100%` en `:hover` o `:focus-within`.
- **`#contacto` y `<footer>`**: Cierre con titular masivo, botón de acción (`mailto:`) con sombra sólida desplazada (`box-shadow: 10px 10px 0`) y nota de pie de página.

### 4. Interactividad en JavaScript
Un único bloque IIFE de 10 líneas escucha el evento `pointermove` sobre `#escena`, calcula la posición relativa del cursor en porcentaje y actualiza las variables CSS `--x` y `--y` para mover el foco de luz en tiempo real. Si el usuario tiene activada la preferencia del sistema `prefers-reduced-motion: reduce`, el script se desactiva automáticamente.

---

## Uso y personalización

1. **Vista previa**: Abre [`MONOLITO — Plantilla brutalista.html`](./MONOLITO%20%E2%80%94%20Plantilla%20brutalista.html) en cualquier navegador moderno.
2. **Personalizar el skyline de columnas**: Ajusta las variables inline de cada `<div class="col">` en `#escena` (`--h`, `--t`, `--d`, `--c1`, `--c2`) o añade/elimina columnas (su ancho se reparte automáticamente con `flex: 1`).
3. **Editar el catálogo de proyectos**: Duplica o modifica los bloques `<article class="pieza" style="--alto:35%">` dentro de `#obra`, actualizando título, resumen, enlace y altura inicial del bloque diagonal (`--alto`).
4. **Cambiar paleta o tipografía**: Modifica los tokens en `:root` (`--bg`, `--g1`–`--g5`, `--ink`, `--display`, `--body`).
