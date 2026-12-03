# Kuroboshi · 黒星 — Plantilla Multipropósito

Plantilla web modular de estética **gótico-japonesa** concebida para adaptarse a estudios creativos, marcas de autor, portafolios curatoriales, proyectos editoriales o lanzamientos de producto. Su nombre, **黒星 (*Kuroboshi*)**, significa *«estrella negra»*, y articula la experiencia en **cuatro estancias horizontales** con salas interiores desplegables y un portal dedicado de contacto y acceso (**El Umbral**), unificados por un sistema propio de **cartelas lacadas con textura _seigaiha_ (青海波)**.

---

## Estructura de archivos

```text
kuroboshi/
├── index.html          # Escena principal en 4 estancias, velo ritual y salas desplegables
├── umbral.html         # Portal ceremonial de contacto/encargos y acceso privado
├── CHANGELOG.md        # Registro de evolución hacia la versión multipropósito (v2.0.0)
├── DESIGN.md           # Sistema de diseño, cartelas lacadas Seigaiha y dirección de arte
├── css/
│   ├── base.css        # Tokens cromáticos/tipográficos, cabecera fija y accesibilidad base
│   ├── patrones.css    # Textura Seigaiha, clase .lacado, tarjetas, linterna y sellos Hanko
│   ├── estrella.css    # Estrella grabada, anillo astrolábico, título central y velo inicial
│   ├── estancias.css   # Pista horizontal, banner con parallax y salas modales interiores
│   └── umbral.css      # Maquetación y estados de formulario para umbral.html
└── js/
    ├── datos.js        # Fuente única editable: estancias, manifiesto, obras, disciplinas y portal
    ├── linterna.js     # Revelado suave a contraluz del patrón Seigaiha bajo el ratón
    ├── main.js         # Navegación multi-entrada, giro scaleX(cos), hashes URL e inertness
    ├── estancias.js    # Controlador de salas desplegables y vista detallada de piezas
    └── umbral.js       # Pestañas Encargo/Acceso, visibilidad de clave y validación accesible
```

---

## Explicación detallada de cada archivo

### Páginas HTML
- **[`index.html`](./index.html)**: Escena principal sin scroll vertical nativo (`body.escena-fija`). Incluye el velo ceremonial de entrada (`#velo-entrada`, con degradación automática en `<noscript>` o al entrar mediante un hash directo), la linterna de fondo (`#linterna`), la cabecera con contador y enlace al Umbral, la pista `#track` de `400vw`, el anillo astrolábico `#orbit`, la estrella central `#star` con grabado interior `<pattern id="svg-seigaiha">`, el índice inferior `#banner` y el diálogo modal `#estancia-overlay` donde se despliega el contenido profundo de cada sala.
- **[`umbral.html`](./umbral.html)**: Página hermana dedicada a conversión e interacción directa. Enmarcada en una gran cartela `.lacado`, ofrece un conmutador accesible (`role="tablist"`) entre **Encargo / Mensaje** (con selector de propósito *Proyecto / Dirección / Alianza*) y **Acceso privado** (`umbral.html#acceso`), más retorno directo a `index.html#umbral`.

### Hojas de estilo (`css/`)
- **[`css/base.css`](./css/base.css)**: Declara la paleta (`--bg`, `--ink`, `--text`, `--dim`, `--red`, `--amber`, `--jade`), las pilas tipográficas (`UnifrakturCook`, `Cinzel`, `Shippori Mincho`), la escala maestra `--sz`, la cabecera fija `.site-header` y el soporte global de `prefers-reduced-motion`.
- **[`css/patrones.css`](./css/patrones.css)**: Define el lenguaje material reutilizable de la plantilla:
  - Variables `--seigaiha-ondas` y `--seigaiha-ondas-intensas` dibujadas con gradientes radiales puros.
  - Clase **`.lacado`** (fondo negro translúcido con ondas *seigaiha*, cantos laterales bermellón de `3px` y doble filete marfil superior e inferior) y su variante **`.tarjeta-lacada`**.
  - Capa **`.linterna`** que mantiene el fondo en `#000` absoluto pero revela a contraluz el grabado *seigaiha* en un radio de `300px` alrededor del cursor mediante `mask-image`.
  - Sellos interactivos **`.hanko`** y botones **`.btn-ceremonial`**.
- **[`css/estrella.css`](./css/estrella.css)**: Posiciona y estiliza el anillo exterior `.orbit` (que gira `90°` por estancia), el pentagrama `.star` con textura interior *seigaiha* y filete heráldico interno, el título `.ttl` centrado ópticamente y la cartela del velo de entrada.
- **[`css/estancias.css`](./css/estancias.css)**: Maqueta la pista `.track`, la alternancia en espejo `.panel.r` / `.panel.l`, el `.banner` inferior con desplazamiento parallax de ondas (`--seigaiha-pos`) y ancho protegido contra recortes de texto (`min-width: 0` + `clamp()`), además de las cuatro vistas del modal `#estancia-overlay` (*Manifiesto*, *Catálogo + Detalle de obra*, *Tablillas Tanzaku* y *Portal*).
- **[`css/umbral.css`](./css/umbral.css)**: Estiliza las pestañas, selectores de propósito con fondo *seigaiha* al activarse, campos con borde bermellón lateral y mensajes semánticos en ámbar (`--amber`) y verde jade (`--jade`).

### Módulos JavaScript (`js/`)
Todos los scripts operan bajo el espacio de nombres global `window.Kuroboshi` sin requerir bundlers ni servidores especiales:
- **[`js/datos.js`](./js/datos.js)**: Único archivo que necesitas editar para personalizar toda la plantilla. Contiene `K.estancias`, `K.manifiesto` (cita, introducción y 3 pilares), `K.obras` (catálogo con soporte de imágenes reales o 4 artes generativos CSS), `K.disciplinas` (4 tablillas interactivas) y `K.portal` (canales directos).
- **[`js/linterna.js`](./js/linterna.js)**: Interpola suavemente (`lerp 0.14`) la posición del ratón en `requestAnimationFrame` para desplazar la máscara de `.linterna`, deteniéndose automáticamente cuando el puntero reposa.
- **[`js/main.js`](./js/main.js)**: Renderiza `#track` e `#idx`, gestiona el velo inicial, sincroniza la URL con hashes (`#inicio`, `#noche`, `#sombra`, `#umbral`), coordina el abatimiento horizontal `scaleX(|cos(π·e)|)` de la estrella con la traslación de `1.5s`, rota `#orbit` y marca como `inert` las 3 estancias fuera de pantalla.
- **[`js/estancias.js`](./js/estancias.js)**: Abre y cierra el modal `#estancia-overlay` al pulsar el botón ceremonial o el sello `.hanko` de cualquier estancia, bloquea el fondo con `inert`, restaura el foco al cerrar, permite cambiar de estancia sin salir del modal y gestiona tanto la inspección detallada de obras (con navegación Anterior/Siguiente y teclado) como la selección de tablillas *tanzaku*.
- **[`js/umbral.js`](./js/umbral.js)**: Controla la conmutación de pestañas en `umbral.html` (incluyendo soporte para `#acceso`), el botón *Mostrar/Ocultar* en contraseñas, la recuperación simulada de llave y la validación en vivo y al enviar con atributos ARIA (`aria-invalid`, `aria-describedby`, `role="alert"`).

---

## Guía rápida de personalización

1. **Adaptar textos, obras y servicios a tu proyecto**:
   Edita [`js/datos.js`](./js/datos.js):
   - En `K.obras`, añade una ruta en `imagen` (ej. `"img/pieza-01.jpg"`) para usar fotografías propias o déjala vacía (`""`) para emplear las composiciones generativas `.obra-arte--1`…`4`. Si defines `enlace`, aparecerá automáticamente el botón **«Visitar proyecto ↗»**.
   - En `K.disciplinas`, define tus servicios, capítulos, miembros de equipo o fases de trabajo.
   - En `K.portal.canales`, actualiza tu correo, ubicación y disponibilidad.
2. **Reutilizar la textura _Seigaiha_ en nuevos bloques**:
   Añade la clase `lacado` a cualquier contenedor principal para dotarlo automáticamente del fondo de ondas *seigaiha*, cantos laterales bermellón de `3px` y doble filete marfil, o `tarjeta-lacada` para tarjetas secundarias.
3. **Conectar formularios reales**:
   En [`js/umbral.js`](./js/umbral.js), sustituye la confirmación local dentro de los eventos `submit` de `formEncargo` y `formAcceso` por tu llamada `fetch()` o endpoint de backend.
