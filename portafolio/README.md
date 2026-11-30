# Portafolio — Función en Cuatro Actos

Plantilla web modular de dos páginas que presenta una colección artística o creativa concebida como **una función de teatro en penumbra**. Integra un recorrido escénico vertical por actos, una galería modal horizontal con rotación geométrica del escenario, vista detallada de obras y un portal completo de acceso y registro para coleccionistas y artistas.

---

## Estructura de archivos

```text
portafolio/
├── index.html          # Escena principal en 4 actos, galería horizontal y detalle de obra
├── acceso.html         # Portal de inicio de sesión y registro por roles (Coleccionista / Artista)
├── CHANGELOG.md        # Registro detallado de cambios y mejoras (v1.1.0)
├── DESIGN.md           # Sistema de diseño, geometría paramétrica del arco y dirección de arte
├── css/
│   ├── base.css        # Variables globales, reset, ambiente lumínico, viñeta y grano SVG
│   ├── entrada.css     # Pantalla inicial interactiva ("Toca la luz para entrar")
│   ├── arco.css        # Arco rojo vertical de 400vh, hueco circular superior y rieles
│   ├── disco.css       # Disco negro fijo central, títulos dinámicos, miniaturas y paneles
│   ├── actos.css       # Indicador en números romanos (Acto I–IV) y enlace superior a Acceso
│   ├── galeria.css     # Arco réplica que gira -90°, pista horizontal y tarjetas de obras
│   ├── detalle.css     # Vista ampliada a dos columnas para cada obra
│   ├── foco.css        # Resplandor cálido que persigue suavemente al cursor en escritorio
│   └── acceso.css      # Estilos de la columna ampliada, cápsula negra y formularios de acceso
└── js/
    ├── datos.js        # Fuente única de datos editables (actos y catálogo de obras)
    ├── entrada.js      # Control de pausa inicial de la escena y expansión del punto de luz
    ├── main.js         # Sincronización de scroll, cambio de actos, miniaturas e inertness
    ├── galeria.js      # Apertura/rotación de galería, drag-to-scroll, rueda, teclado y detalle
    ├── foco.js         # Interpolación suave (lerp) del foco de luz con requestAnimationFrame
    └── acceso.js       # Pestañas Entrar/Crear cuenta, mostrar clave y validación accesible
```

---

## Explicación detallada de cada archivo

### Páginas HTML
- **[`index.html`](./index.html)**: Documento principal del portafolio. Arranca con la clase `html.sin-entrar` (con degradación elegante mediante `<noscript>` si JavaScript está desactivado). Contiene la pantalla de bienvenida (`#entrada`), las cuatro paradas de `100vh` (`#inicio`, `#obras`, `#sobre-mi`, `#contacto`) recorridas por el arco rojo (`.arco`), el disco central fijo (`#disco`) donde muta el contenido de cada acto, y el diálogo modal `#galeria` que alberga tanto el carrusel horizontal (`#pista`) como la ficha ampliada (`#detalle`).
- **[`acceso.html`](./acceso.html)**: Página secundaria dedicada a autenticación. Reinterpreta el arco rojo haciendo un acercamiento arquitectónico (`.columna`) con una cápsula oscura interior (`.vacio`). Ofrece navegación por pestañas accesibles (`role="tablist"`) entre **Entrar** (`#form-entrar`) y **Crear cuenta** (`#form-registro`), incluyendo selector de perfil (*Coleccionista* o *Artista*) y soporte directo mediante hash (`acceso.html#registro`).

### Módulos CSS (`css/`)
- **[`css/base.css`](./css/base.css)**: Define los tokens raíz (`--fondo`, `--tinta`, `--riel`, fuentes y métricas geométricas basadas en `--W`), activa `scroll-snap-type: y mandatory` durante el recorrido, genera el resplandor inferior reactivo al scroll (`--p`), aplica las capas fijas de viñeta (`.vineta`) y ruido fractal SVG (`.grano`), y gestiona `@media (prefers-reduced-motion: reduce)`.
- **[`css/entrada.css`](./css/entrada.css)**: Estiliza el velo negro inicial (`z-index: 50`) y el punto rojo pulsante (`@keyframes respirar`) que al activarse escala `scale(90)` para fundirse con la sala.
- **[`css/arco.css`](./css/arco.css)**: Dimensiona `.pagina` (`400vh`) y dibuja `.arco` con gradiente fijo (`background-attachment: fixed`), textura serigráfica SVG (`mix-blend-mode: multiply`), el vacío circular `.arco__hueco` y los dos `.riel` laterales iluminados.
- **[`css/disco.css`](./css/disco.css)**: Fija el círculo negro central (`.disco`) y controla la aparición contextual según `body[data-parada]`: miniaturas y botón *«Ver las 5 obras →»* en la parada `1` (*Obras*), frase autoral en la parada `2` (*Sobre mí*) y enlaces sociales en la parada `3` (*Contacto*).
- **[`css/actos.css`](./css/actos.css)**: Posiciona arriba a la izquierda el indicador `Acto I`–`IV` con marcas interactivas (`.actos__marcas`), y arriba a la derecha el botón flotante `Acceso` (`.acceso-enlace`).
- **[`css/galeria.css`](./css/galeria.css)**: Orquesta la transición estrella del sitio: `.galeria__arco` nace superpuesto al arco vertical real y rota `-90deg` escalándose por `--s`. Entre sus rieles —ahora horizontales— despliega `#pista` con tarjetas numeradas (`01`–`05`), controles inferiores y cinco composiciones gráficas provisionales en CSS puro (`.vista-1` a `.vista-5`).
- **[`css/detalle.css`](./css/detalle.css)**: Maqueta la vista individual de obra en una grilla de dos columnas (`1.15fr 1fr`, apilable en `< 800px`) con previsualización grande, metadatos, etiquetas de herramientas, enlace externo opcional y navegación circular Anterior/Siguiente.
- **[`css/foco.css`](./css/foco.css)**: Capa `radial-gradient` en modo `screen` que ilumina sutilmente el área del ratón y se oculta automáticamente en pantallas táctiles (`hover: none`, `pointer: coarse`).
- **[`css/acceso.css`](./css/acceso.css)**: Sobrescribe `--W` para crear el efecto de columna monumental, estiliza el conmutador de pestañas, las tarjetas de selección de rol, los campos subrayados minimalistas y los mensajes de validación en ámbar (`--aviso: #e8b04a`) y verde (`--exito: #8fd694`).

### Módulos JavaScript (`js/`)
Todos los scripts comparten el espacio de nombres `window.Portafolio` sin requerir empaquetadores ni módulos ES complejos, por lo que funcionan incluso abriendo el HTML directamente con `file://`:
- **[`js/datos.js`](./js/datos.js)**: Centraliza la detección de `prefers-reduced-motion` (`P.reducido`), la definición de los 4 actos (`P.paradas`), el arreglo `P.obras` y el helper `P.aplicarVista(el, i)` que asigna una imagen real o una de las 5 vistas CSS generativas.
- **[`js/main.js`](./js/main.js)**: Genera los indicadores de actos y las 3 miniaturas destacadas dentro del disco; calcula en `requestAnimationFrame` el progreso `--p` (`0` a `1`), ejecuta el fundido limpio entre paradas (`cambiarParada`) y aplica `inert` a los paneles ocultos para proteger la navegación con teclado (`Tab`).
- **[`js/galeria.js`](./js/galeria.js)**: Construye dinámicamente las tarjetas en `#pista`, calcula `--s` y `--arriba` según el scroll actual para que el giro del arco encaje al píxel, bloquea el fondo con `inert` al abrir el modal, restaura el foco al cerrar y habilita múltiples modos de desplazamiento: botones `←`/`→`, teclado (`Escape`, flechas), rueda vertical convertida en avance horizontal continuo, arrastre con ratón (*drag-to-scroll*) y *swipe* táctil en el detalle.
- **[`js/foco.js`](./js/foco.js)**: Suaviza las coordenadas `--mx` y `--my` del puntero con interpolación lineal (`0.12`) deteniendo el bucle `requestAnimationFrame` cuando el cursor reposa.
- **[`js/entrada.js`](./js/entrada.js)**: Fuerza el inicio en `scrollTo(0, 0)`, mantiene el escenario bloqueado (`inert`) hasta que el visitante pulsa el punto de luz (o salta directamente la introducción si `P.reducido` está activo) y transfiere el foco al título principal.
- **[`js/acceso.js`](./js/acceso.js)**: Controla `acceso.html`: alternancia accesible entre pestañas y enlaces `[data-ir]`, botones *Mostrar/Ocultar* contraseña, validación en tiempo real (coincidencia de claves) y al enviar (formato de correo, longitud mínima de 6 caracteres, términos), recuperación simulada de clave y redirección de vuelta a `index.html`.

---

## Personalización rápida

1. **Añadir o editar tus obras**: Abre [`js/datos.js`](./js/datos.js) y edita el arreglo `P.obras`:
   - Coloca la ruta relativa o URL en `imagen` (ej. `"img/proyecto-1.jpg"`). Si la dejas vacía (`""`), se mostrará automáticamente una de las composiciones abstractas `.vista-1`…`.vista-5`.
   - Define `enlace` (ej. `"https://..."`) para mostrar el botón **«Ver proyecto ↗»** en la vista de detalle; si queda vacío, el enlace se oculta automáticamente.
   - El contador de galería y el botón *«Ver las N obras →»* se actualizan solos según `P.obras.length`.
2. **Editar textos personales y redes**: En [`index.html`](./index.html), actualiza el párrafo `#panel-sobre` (línea 90) y los enlaces de `#panel-contacto` (líneas 93–97), además de las etiquetas Open Graph del `<head>`.
3. **Conectar autenticación real**: En [`js/acceso.js`](./js/acceso.js), reemplaza los `setTimeout` de simulación dentro de los *listeners* `submit` de `formEntrar` y `formRegistro` por tus llamadas `fetch()` al backend o servicio de autenticación.
