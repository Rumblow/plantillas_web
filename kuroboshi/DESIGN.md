# Sistema de Diseño — Kuroboshi · 黒星

## 1. Concepto y dirección de arte

**Kuroboshi** construye una atmósfera ceremonial y silenciosa basada en el contraste absoluto entre la oscuridad total y el lacado bermellón japonés (*urushi*), cruzando dos tradiciones gráficas:

- **Estética tradicional japonesa**: Caligrafía vertical (*tategaki* mediante `writing-mode: vertical-rl`), sellos personales de cinabrio (*hanko* ligeramente inclinados a `-4deg`), proporción contemplativa del vacío (*ma*) y un motivo geométrico de ondas *seigaiha* dibujado íntegramente con gradientes radiales CSS en la barra inferior.
- **Solemnidad gótica y lapidaria europea**: Titulares en textura gótica (*blackletter*) combinados con mayúsculas romanas espaciadas de carácter epigráfico.

El resultado es una pieza editorial contemplativa donde una **estrella roja central** permanece anclada como punto cardinal mientras el mundo se desliza lateralmente detrás de ella.

---

## 2. Paleta de color

El esquema fuerza modo oscuro nativo (`color-scheme: dark`) con cinco tokens esenciales definidos en `:root`:

| Token | Valor | Rol visual |
| :--- | :--- | :--- |
| `--bg` | `#000000` | Negro absoluto de fondo; elimina bordes de contenedor y funde el lienzo con la pantalla. |
| `--ink` | `#f1eadb` | Marfil cálido / papel *washi* envejecido para titulares, kanjis principales y estados activos. |
| `--dim` | `#8a8378` | Gris piedra cálido para metadatos, numeración y pestañas inactivas. |
| `--red` | `#c8101c` | Rojo bermellón / lacado japonés para la estrella central, sellos *hanko*, filetes divisores y acentos activos. |
| `--line` | `rgba(241, 234, 219, 0.2)` | Trazos divisorios translúcidos de 1px en el índice y junto a la caligrafía vertical. |

*(Color complementario de lectura en párrafos `.txt p`: `#b9b2a6`, un tono intermedio entre `--ink` y `--dim` para reducir el deslumbramiento sobre negro puro).*

---

## 3. Tipografía

Se emplea una tríada tipográfica cargada desde Google Fonts con pilas de respaldo nativas:

1. **Display Gótico (`--gothic`)**: `"UnifrakturCook", "Old English Text MT", Georgia, serif`
   - *Uso*: Logotipo en cabecera (`.brand`) y título central superpuesto a la estrella (`.ttl .t`). Aporta dramatismo heráldico y contraste orgánico frente a la geometría aguda del pentagrama.
2. **Serif Epigráfica (`--serif`)**: `"Cinzel", "Trajan Pro", Georgia, serif`
   - *Uso*: Fuente base del documento, contadores (`01 / 04`), subtítulos en mayúsculas y etiquetas del índice inferior, siempre con `letter-spacing` amplio (`.32em` a `.5em`).
3. **Mincho Japonesa (`--jp`)**: `"Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif`
   - *Uso*: Kanjis monumentales verticales (`.kj`), sellos `.hanko`, glifos del índice y párrafos narrativos en español (`.txt p` con interlineado aireado de `1.9`).

---

## 4. Composición espacial y geometría

- **Escala paramétrica (`--sz`)**: Toda la composición central orbita en torno a `--sz: min(80vh, 56vw)` en escritorio (`min(56vh, 90vw)` en móvil). Tanto el tamaño del SVG como la escala tipográfica del título (`calc(var(--sz) * .078)`) derivan proporcionalmente de esta medida.
- **Centro óptico del pentagrama**: Una estrella de cinco puntas no tiene su peso visual en el centro geométrico del cuadrado (`50% 50%`), sino ligeramente más abajo. Por ello, `.star` define `transform-origin: 50% 54.3%` y el script desplaza `.ttl` exactamente `+0.043 * size` hacia abajo para clavar el título en el corazón óptico de la figura.
- **Equilibrio asimétrico alternante**:
  - En los paneles impares (`.panel.r`), el kanji gigante vertical ancla el flanco izquierdo (`left: 6vw`) y el bloque narrativo se alinea a la derecha (`right: 5vw`).
  - En los paneles pares (`.panel.l`), la composición se invierte en espejo (`right: 6vw` y `left: 5vw` con `text-align: right`), generando ritmo visual al recorrer la pista sin chocar nunca con la estrella central (`width: min(22rem, calc((100vw - var(--sz)) / 2 - 7vw))`).
- **Ornamentación procedural CSS**:
  - **Sello `.hanko`**: Cuadrado de `42×42px` con borde rojo de `2px` y rotación de `-4deg` que simula la impronta manual de un sello de lacre o madera.
  - **Banner *Seigaiha***: El fondo de `<nav class="banner">` superpone múltiples `radial-gradient` repetidos cada `34px × 17px` con opacidad `0.06` para evocar ondas tradicionales japonesas sin recurrir a imágenes externas, enmarcado por bordes laterales rojos de `3px` y filetes horizontales dobles (`::before` y `::after`).

---

## 5. Coreografía de movimiento e interacción

- **Curva cinemática única**: Tanto el traslado horizontal de `.track` como la barra de progreso `.bar` comparten una transición pausada y ceremonial de `1.5s cubic-bezier(.65, 0, .25, 1)`.
- **Giro de moneda / talismán en el eje X**: Al cambiar de capítulo, la estrella y su título realizan un abatimiento horizontal mediante `scaleX(|cos(π · ease(t))|)`. El texto cambia exactamente en el punto ciego (`t = 0.5`, cuando el ancho proyectado se reduce a `0.002`), logrando una metamorfosis limpia sin cortes abruptos.

---

## 6. Adaptabilidad y dispositivos móviles

En pantallas de `max-width: 820px` y dispositivos con *notch* (`viewport-fit=cover`):
- Se respetan las áreas seguras mediante `env(safe-area-inset-top)` y `env(safe-area-inset-bottom)` en cabecera, bloques de texto e índice inferior.
- La estrella sube al `40%` de la altura de la ventana para despejar la mitad inferior.
- Se ocultan los elementos ornamentales secundarios (`.kj` vertical, sello `.hanko` y etiquetas de texto `.banner .l` en el índice, dejando únicamente los cuatro kanjis interactivos) y el párrafo narrativo se centra sobre el banner inferior para mantener legibilidad limpia sin scroll vertical.
