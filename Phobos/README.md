# Phobos — Catálogo Editorial de Indumentaria

Plantilla web modular para **marcas de ropa de autor, talleres textiles, colecciones cápsula o sellos artesanales**, estructurada como un impreso antiguo de taller y calcografía (*frontispicio*, *láminas de colección*, *pliego de manifiesto*, *cédula de suscripción* y *colofón*).

---

## Estructura de archivos

```text
Phobos/
├── phobos.html             # Documento principal con las 4 franjas editoriales y colofón
├── README.md               # Explicación técnica de archivos y guía de personalización
├── DESIGN.md               # Sistema de diseño: paleta borgoña/pergamino, tipografía e grabado
├── SKILL.md                # Guía de principios de dirección de arte y diseño frontend
├── assets/
│   └── img/
│       ├── tunica.svg      # Ilustración vectorial estilo grabado: Túnica Vigía
│       ├── capa.svg        # Ilustración vectorial estilo grabado: Capa Penumbra
│       ├── camisa.svg      # Ilustración vectorial estilo grabado: Camisa Ala
│       └── abrigo.svg      # Ilustración vectorial estilo grabado: Abrigo Lanza
├── css/
│   ├── tokens.css          # Variables de color, tipografía, espaciado y textura de papel SVG
│   ├── layout.css          # Contenedor, cabecera fija con doble filete, franjas y pie
│   └── components.css      # Portada con lanza CSS, botones de imprenta, láminas y boletín
└── js/
    └── main.js             # Validación del boletín e indicador activo de sección en el menú
```

---

## Explicación detallada de cada archivo

### Documento principal y recursos
- **[`phobos.html`](./phobos.html)**: Página *one-page* semántica dividida en cabecera fija (`.cabecera`), cuatro secciones principales dentro de `<main>` (`Presentación / Portada`, `#coleccion`, `#manifiesto` y `#boletin`), pie de página en tres columnas (`.pie-pagina`) y un `<svg>` inicial oculto a lectores de pantalla que aporta textura de papel envejecido mediante `<feTurbulence>` y `<feColorMatrix>`.
- **[`assets/img/*.svg`](./assets/img/)**: Cuatro ilustraciones vectoriales ultraligeras (`viewBox="0 0 100 120"`) trazadas en color tinta (`#160b09`) con líneas de pliegue, costuras y botones que emulan planchas de grabado sobre papel.
- **[`SKILL.md`](./SKILL.md)**: Documento de referencia con criterios de dirección de arte, jerarquía tipográfica, contención visual y redacción de interfaz empleados durante la concepción de la plantilla.

### Hojas de estilo (`css/`)
- **[`css/tokens.css`](./css/tokens.css)**: Centraliza los tokens de diseño en `:root` (gama de borgoñas, tierras, pergamino y tinta; grosores de filete; fuentes `IM Fell English` y `UnifrakturCook`; escala de espaciado `--espacio-*`), configura el desplazamiento suave compensando la altura de la cabecera (`scroll-padding-top`), construye el fondo pictórico fijo `.fondo` (aguadas sepia multicapa + grano SVG en `mix-blend-mode: multiply`) y gestiona `prefers-reduced-motion`.
- **[`css/layout.css`](./css/layout.css)**: Define la retícula general (`.contenedor` hasta `1200px`), la `.cabecera` `sticky` con desenfoque y filete doble, el ritmo vertical de las cuatro franjas (`.franja-portada`, `.franja-coleccion`, `.franja-manifiesto`, `.franja-boletin`), los encabezados editoriales (`.encabezado-seccion`) y la rejilla responsiva del colofón (`.pie-rejilla`).
- **[`css/components.css`](./css/components.css)**: Implementa las piezas singulares de la interfaz:
  - **`.portada`**: Frontispicio enmarcado atravesado verticalmente por un asta y punta de lanza dibujados con `::before` y `::after` en CSS puro.
  - **`.boton`**: Botón tipo sello de imprenta en pergamino con doble encuadre y sombra dura desplazada en color tinta.
  - **`.lamina`**: Tarjetas de prenda en color pergamino con filete exterior (`outline-offset: 5px`), fondo de trama calcográfica diagonal (`repeating-linear-gradient(135deg, ...)`), ficha de tejido, tipo de corte y precio.
  - **`.pliego-manifiesto`**: Maquetación a dos columnas con capitular gótica (`::first-letter` a `3.4em`).
  - **`.cedula-boletin`**: Recuadro de suscripción con doble contorno y estados de foco visibles.

### Interactividad (`js/`)
- **[`js/main.js`](./js/main.js)**: Script ligero en modo estricto (`defer`) con dos responsabilidades:
  1. **Formulario de boletín (`#formulario-boletin`)**: Valida el campo de correo con la API nativa (`checkValidity()`), dirige el foco al input con un mensaje claro si hay error y actualiza el estado accesible (`role="status"`, `aria-live="polite"`) y el botón (`Suscrito`) al completarse.
  2. **Seguimiento de lectura (`IntersectionObserver`)**: Observa `#coleccion`, `#manifiesto` y `#boletin` para marcar automáticamente con `aria-current="true"` el enlace activo en `.navegacion`.

---

## Uso y personalización

1. **Vista previa**: Abre [`phobos.html`](./phobos.html) en cualquier navegador moderno.
2. **Editar prendas del catálogo**: Modifica o duplica los bloques `<article class="lamina">` dentro de `#coleccion` en [`phobos.html`](./phobos.html), reemplazando el SVG o imagen en `.lamina-ilustracion`, nombre, tejido, corte y precio.
3. **Ajustar colores y tipografía**: Edita las variables de `:root` en [`css/tokens.css`](./css/tokens.css) (`--borgona`, `--granate`, `--pergamino`, `--tinta`, `--serif`, `--gotica`).
4. **Conectar suscripción real**: Sustituye la confirmación local dentro del evento `submit` en [`js/main.js`](./js/main.js) por una petición `fetch()` hacia tu servicio de correo o newsletter.
