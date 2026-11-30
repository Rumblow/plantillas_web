# Changelog — Portafolio

Todos los cambios notables implementados sobre el mockup original se documentan en este archivo.

## [1.1.0] — 2026-11-12

### Añadido (Added)
- **Navegación entre páginas**:
  - Enlace superior derecho **«Acceso»** (`#acceso-enlace`) en `index.html` y `css/actos.css` para ir a `acceso.html`.
  - Botón flotante **«← Volver a la sala»** (`.volver-sala`) y enlace en la marca `PORTAFOLIO` dentro de `acceso.html` para regresar a `index.html`.
- **Acto II (Obras)**:
  - Botón **«Ver las 5 obras →»** (`#explorar-obras`) debajo de las miniaturas dentro del disco (`index.html`, `css/disco.css`, `js/main.js`) para abrir la galería completa directamente.
- **Galería horizontal (`index.html`, `css/galeria.css`, `js/galeria.js`)**:
  - Etiqueta numerada (`01` a `05`, `.tarjeta__num`) en la esquina superior izquierda de cada tarjeta.
  - Barra de controles inferior (`.galeria__controles`) con botones `←` / `→` (`#gal-ant`, `#gal-sig`) y contador dinámico (`#gal-contador`, `01 / 05`) sincronizado con el desplazamiento de la pista.
  - Soporte para **arrastrar con el mouse (*drag-to-scroll*)** sobre `#pista`, con prevención automática de clics accidentales al soltar el arrastre.
- **Detalle de obra (`index.html`, `css/detalle.css`, `js/galeria.js`, `js/datos.js`)**:
  - Propiedad opcional `enlace` en cada obra de `js/datos.js` que habilita el enlace externo **«Ver proyecto ↗»** (`#det-enlace`) cuando está definida.
  - Soporte de **gestos táctiles (*swipe* horizontal)** en pantallas táctiles para pasar a la obra anterior o siguiente desde la vista de detalle.
- **Lógica e interactividad en Acceso (`js/acceso.js`, `acceso.html`, `css/acceso.css`)**:
  - Nuevo script `js/acceso.js` con conmutador por pestañas (`role="tablist"`) entre **«Entrar»** y **«Crear cuenta»**, más soporte para el hash `acceso.html#registro`.
  - Botones interactivos **«Mostrar / Ocultar»** (`.ver`) en todos los campos de contraseña.
  - Validación en tiempo real y al enviar para formato de correo, longitud mínima de contraseña, coincidencia de contraseñas en vivo y aceptación de términos, con mensajes accesibles (`role="alert"`, `aria-invalid`, `aria-describedby`).
  - Flujo simulado de recuperación de contraseña en **«¿Olvidaste tu contraseña?»** y mensajes de estado (`.estado-form`).
  - Integración del efecto de iluminación del cursor (`css/foco.css`, `js/foco.js`) y favicon en `acceso.html`.

### Cambiado (Changed)
- **Recorrido por Actos (`css/base.css`, `css/arco.css`, `js/main.js`)**:
  - Se activó `scroll-snap-type: y mandatory` en `html:not(.sin-entrar):not(.galeria-abierta)` y `scroll-snap-align: start; scroll-snap-stop: always` en `.parada` para que el desplazamiento encaje limpiamente en cada acto.
  - Los temporizadores de transición en `js/main.js` (`cambiarParada`) y `js/galeria.js` ahora respetan `prefers-reduced-motion` (`P.reducido`).
- **Formularios semánticos en `acceso.html`**:
  - Se reemplazaron los contenedores `<div class="formulario" role="group">` por etiquetas `<form>` nativas (`#form-entrar` y `#form-registro`) con atributos `autocomplete` estándar (`email`, `current-password`, `new-password`, `name`).
  - Se renombró el envoltorio de inputs de `.entrada` a `.campo__control` en `acceso.html` y `css/acceso.css` para evitar colisiones semánticas con la pantalla de bienvenida (`.entrada` en `css/entrada.css`).

### Corregido (Fixed)
- **Foco de teclado en elementos invisibles del disco (`css/disco.css`, `js/main.js`)**:
  - Se añadió `visibility: hidden` en CSS y gestión de la propiedad `inert` en JS para `#obras-panel` y `#panel-contacto` cuando el usuario no se encuentra en la parada correspondiente, evitando que la tecla `Tab` enfoque enlaces o miniaturas ocultas.
- **Solapamiento de botones de cierre en el detalle (`css/galeria.css`, `js/galeria.js`)**:
  - Al abrir el detalle de una obra se aplica `.detalle-abierto` a `#galeria`, ocultando visualmente el botón `#cerrar` y `#gal-controles` para que no se superpongan con `#det-cerrar` («Volver a las obras»).
- **Clic en el disco y subtítulo (`js/main.js`)**:
  - Se corrigió el listener de `#disco` (`!e.target.closest("a, button")`) para que hacer clic sobre el subtítulo o el contenedor de texto también avance al siguiente acto.
- **Tirones al usar la rueda del ratón en la galería (`js/galeria.js`)**:
  - Se desactiva temporalmente `scroll-snap-type` durante el evento `wheel` en `#pista` para que el desplazamiento horizontal con rueda sea continuo y sin saltos.
- **Redimensionado con la galería abierta (`js/galeria.js`)**:
  - Se guarda `scrollAlAbrir` y se recalculan `--s`, `--arriba` y el `scrollLeft` de la tarjeta activa al redimensionar la ventana mientras la galería o el detalle están abiertos.
- **Espaciado lateral de la galería en pantallas medianas/móviles (`css/galeria.css`)**:
  - En `@media (max-width: 1000px)` se ajustó `--pad: 1.5rem` en `.galeria__pista` para eliminar el hueco vacío excesivo a la izquierda de la primera tarjeta.
- **Texto solapado y error fijo en `acceso.html` (`css/acceso.css`)**:
  - Se eliminó la clase `.invalido` codificada de forma fija en el campo «Confirmar contraseña» y se añadió `padding-right: 4.5rem` a los inputs con botón «Mostrar/Ocultar».

