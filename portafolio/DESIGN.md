# Sistema de Diseño — Portafolio

## 1. Concepto y metáfora espacial: La sala en penumbra

**Portafolio** está concebido como una experiencia escenográfica continua. En lugar de páginas inconexas con cajas rectangulares convencionales, toda la interfaz habita un mismo objeto arquitectónico: **un arco incandescente recorrido por rieles y coronado por un vacío circular negro**.

Ese único elemento geométrico adopta **cuatro estados espaciales** según el momento narrativo:

1. **El Umbral (`entrada.css`)**: Oscuridad total (`#000`) con un único punto de luz de `10px` que respira lentamente (`4.5s`). Al tocarlo, la chispa se expande noventa veces (`scale(90)`) e inaugura la función.
2. **El Recorrido en Cuatro Actos (`arco.css` + `disco.css`)**: El arco se yergue verticalmente a lo largo de `400vh`. Su degradado permanece fijo respecto al *viewport* (`background-attachment: fixed`) —sombrío arriba, incandescente abajo— mientras el disco negro central acompaña al espectador como un escenario giratorio donde cambian los actos (`I` a `IV`).
3. **La Galería Horizontal (`galeria.css`)**: Al explorar las obras, una réplica exacta del arco emerge en la posición exacta del scroll actual y **gira `-90deg` sobre el centro de la pantalla**, reduciendo su escala (`--s`). Los rieles verticales pasan a ser carriles horizontales entre los cuales desfilan las obras.
4. **La Cámara de Acceso (`acceso.css`)**: En `acceso.html`, la cámara hace un *zoom* sobre el arco (`--W: min(96vw, 800px)` y recorte superior `--recorte: .34`), transformándolo en una columna monumental cuyos muros laterales envuelven una cápsula negra abovedada (`.vacio`) donde residen los formularios.

---

## 2. Paleta cromática y semántica de color

La paleta combina tonos cálidos de teatro clásico (terciopelo quemado, candilejas carmesí y papel marfil) con una **separación semántica estricta** en estados de interfaz:

| Token / Uso | Valor | Propósito de diseño |
| :--- | :--- | :--- |
| `--fondo` | `#0a0808` | Negro cálido con subtono caoba; evita la frialdad clínica del negro digital puro en la sala. |
| `--tinta` | `#ffffff` | Blanco puro con luminancia alta para titulares y enlaces destacados. |
| `--tinta-suave` | `rgba(242, 236, 227, 0.62)` | Marfil translúcido para subtítulos en cursiva, descripciones y etiquetas de campo. |
| `--riel` | `#e0472b` | Rojo bermellón incandescente para rieles, filetes activos, contadores y acentos interactivos. |
| `--carmesi` | `#932512` | Rojo profundo para superficies de botones primarios y pestañas activas en `acceso.html`. |
| Gradiente del arco | `#4d0d0a → #932512 → #d4421f` | Transición vertical fija de brasa oscura a rojo candente. |
| `--aviso` | `#e8b04a` | **Ámbar dorado exclusivo para errores de validación**. Nunca se usa rojo para errores porque el rojo es el color identitario de toda la escena. |
| `--exito` | `#8fd694` | Verde salvia luminoso para confirmaciones de acceso, registro y recuperación de clave. |

---

## 3. Sistema tipográfico

Tres familias tipográficas articulan una jerarquía editorial y cartelística:

1. **Titulares Escénicos (`--fuente-titulo`)**: `"Playfair Display", "Didot", "Bodoni MT", Georgia, serif` (`weight: 900`).
   - Alto contraste entre trazos finos y gruesos, acompañado de doble `text-shadow` (halo blanco cercano + resplandor rojo difuso) que simula letras iluminadas por candilejas.
2. **Voz Narrativa e Interfaz (`--fuente-texto`)**: `"Cormorant Garamond", Garamond, Georgia, serif` (`weight: 500, 600` + *italic*).
   - Utilizada en cuerpo de lectura, subtítulos líricos en cursiva, botones encapsulados (`border-radius: 999px`) e inputs de formulario, manteniendo calidez literaria incluso en controles funcionales.
3. **Señalética y Cartel (`--fuente-poster`)**: `"Anton", Impact, "Arial Narrow", sans-serif`.
   - Reservada para elementos de indexación contundentes en mayúsculas: numeración romana (`ACTO I`–`IV`), contadores (`01 / 05`), metadatos de obra (`ROL · AÑO`) y divisores.

---

## 4. Geometría paramétrica y acabado matérico

### Proporciones derivadas de `--W`
En lugar de puntos de ruptura arbitrarios, toda la anatomía de la escena se calcula mediante funciones CSS a partir de una sola variable maestra `--W`:
- **Ancho del arco (`--W`)**: `min(96vw, 112vh, 1040px)`
- **Diámetro del disco y del hueco (`--D`)**: `calc(var(--W) * .56)`
- **Centro vertical del disco (`--cy`)**: `calc(var(--margen-superior) + var(--W) * .54)`
- **Tarjetas en galería**: `--alto: calc(var(--D) * var(--s) * .84)` y `--ancho: calc(var(--D) * var(--s) * .66)`, garantizando matemáticamente que cada tarjeta encaje siempre con aire entre ambos rieles tras la rotación de `-90deg`.

### Texturas y atmósfera sin imágenes externas
- **Grano cinematográfico (`.grano`)**: SVG inline con `<feTurbulence type="fractalNoise" baseFrequency=".8">` en `mix-blend-mode: screen` (`opacity: .11`) sobre toda la ventana.
- **Textura de impresión en el arco (`::before`)**: Ruido fractal con matriz de alto contraste en `mix-blend-mode: multiply` (`opacity: .55`) que otorga al arco y a la columna el aspecto táctil de tinta serigráfica sobre cartulina rugosa.
- **Viñeta y luz reactiva**: `.vineta` oscurece el perímetro (`82%`) dirigiendo la mirada al centro, mientras `.luz__brillo` incrementa su opacidad conforme avanza `--p` (`calc(.7 + var(--p) * .3)`), haciendo que la sala arda con mayor intensidad al descender hacia el cuarto acto.
- **Vistas generativas (`.vista-1` a `.vista-5`)**: Cinco composiciones geométricas creadas con gradientes radiales, lineales y cónicos que sirven como obra gráfica autónoma mientras no se carguen fotografías externas.

---

## 5. Interacción, foco y accesibilidad

El dramatismo visual se respalda con ingeniería de accesibilidad rigurosa:
- **Aislamiento de capas con `inert`**:
  - Antes de pulsar el punto de luz inicial, el escenario principal permanece con `inert = true` y animaciones en pausa (`animation-play-state: paused`).
  - Dentro del disco, `#obras-panel` y `#panel-contacto` alternan `visibility: hidden` e `inert` según el acto activo para impedir que el tabulador caiga en controles invisibles.
  - Al abrir `#galeria` (`role="dialog"`, `aria-modal="true"`), todo el fondo pasa a `inert`; al abrir `#detalle`, la pista de tarjetas y los controles de galería también se marcan `inert` y se ocultan visualmente (`.detalle-abierto`), devolviendo el foco exacto al elemento de origen al cerrar cada nivel.
- **Formularios accesibles (`acceso.html`)**: Pestañas con patrón WAI-ARIA (`tablist` / `tab` / `tabpanel`), campos asociados semánticamente con `aria-invalid`, `aria-describedby` y mensajes en vivo (`role="alert"` y `role="status"`).
- **Respeto a `prefers-reduced-motion` y `<noscript>`**: Si el usuario prefiere reducir el movimiento, se omite la pantalla de entrada, las transiciones pasan a `0.01ms` / `0ms`, se desactiva el foco perseguidor del ratón y los desplazamientos usan comportamiento instantáneo (`auto`). Si no hay JavaScript, un bloque `<noscript>` retira el velo inicial y desbloquea el scroll nativo.
