# Sistema de Diseño — Kuroboshi · 黒星 (v2.0)

## 1. Concepto y dirección de arte

**Kuroboshi** construye un santuario digital multipropósito basado en el contraste entre la oscuridad absoluta y la artesanía de la laca japonesa (*urushi*), tendiendo un puente entre dos lenguajes formales:

- **Tradición gráfica japonesa**: Motivo geométrico de ondas **_seigaiha_ (青海波)** generado con gradientes radiales, caligrafía vertical (*tategaki* con `writing-mode: vertical-rl`), sellos de cinabrio (*hanko*), tablillas de oficio (*tanzaku*) y puertas corredizas interiores (*fusuma*).
- **Solemnidad gótica y astronómica europea**: Titulares en letra gótica (*blackletter*), versales epigráficas de amplio interletrado y un anillo astrolábico que enmarca el pentagrama central.

---

## 2. El sistema de «Cartelas Lacadas» y textura _Seigaiha_

El rasgo material distintivo de Kuroboshi —nacido en el banner de navegación y expandido a toda la arquitectura— es la **Cartela Lacada (`.lacado`)**, compuesta por cuatro capas simultáneas en CSS puro (`css/patrones.css`):

1. **Grabado _Seigaiha_ (`--seigaiha-ondas`)**: Repetición modular cada `34px × 17px` de dos anillos concéntricos (`39%–42%` y `61%–64%`) en tinta marfil translúcida (`rgba(241, 234, 219, .065)`) sobre fondo negro velado (`rgba(5, 4, 4, .88)` con `backdrop-filter: blur(8px)`).
2. **Cantos verticales bermellón**: Bordes laterales sólidos de `3px solid var(--red)` sin bordes superior ni inferior, evocando los remates lacados de un estuche o pergamino rígido.
3. **Doble filete horizontal marfil**: Dos líneas exteriores proyectadas con `box-shadow` (`0 -1px 0 var(--line)` y `0 1px 0 var(--line)`) acompañadas por dos filetes interiores gemelos (`::before` a `top: 4px` y `::after` a `bottom: 4px`).
4. **Aplicaciones coherentes en todo el sitio**:
   - **Velo ritual de bienvenida (`#velo-entrada`)** y **Portal completo (`umbral.html`)**.
   - **Banner inferior (`#banner`)**, donde las ondas se desplazan con *parallax* (`--seigaiha-pos: calc(var(--idx) * -28px) 0px`) al viajar entre estancias.
   - **Salas desplegables (`#estancia-overlay`)** y subcomponentes **`.tarjeta-lacada`** (pilares del manifiesto, tarjetas de obras, tablillas *tanzaku* y selectores de propósito).
   - **Linterna a contraluz (`.linterna`)**: El fondo general permanece en `#000000`, pero esconde un tapiz *seigaiha* a escala `48px × 24px` que solo se revela suavemente alrededor del puntero mediante `mask-image: radial-gradient(circle 300px ...)`.
   - **Grabado interior de la Estrella (`#svg-seigaiha`)**: El SVG del pentagrama superpone un `<pattern>` de arcos concéntricos sobre el relleno rojo `#c8101c`, otorgándole textura de lacre tallado.

---

## 3. Paleta cromática y semántica

El sistema fuerza esquema oscuro (`color-scheme: dark`) y separa estrictamente el rojo identitario de los estados de validación:

| Token | Valor | Rol en el sistema |
| :--- | :--- | :--- |
| `--bg` | `#000000` | Negro absoluto del lienzo principal; funde la escena con los márgenes de la pantalla. |
| `--ink` | `#f1eadb` | Marfil cálido (*washi*) para titulares, kanjis principales, sellos activos y foco de teclado. |
| `--text` | `#bfb8ab` | Tono piedra claro para lectura prolongada sin deslumbramiento sobre negro. |
| `--dim` | `#8a8378` | Gris cálido apagado para contadores, metadatos y pestañas en reposo. |
| `--red` | `#c8101c` | Bermellón *urushi* para la estrella, cantos lacados, sellos *hanko* y acentos activos. |
| `--line` / `--line-strong` | `rgba(241, 234, 219, .2 / .38)` | Filetes dobles, divisiones de celdas y contornos sutiles. |
| `--amber` | `#d99b38` | **Ámbar dorado reservado para avisos y errores** en `umbral.html` (evita confundir un error con el bermellón de marca). |
| `--jade` | `#78b892` | Verde jade sereno para mensajes de confirmación de envío y verificación de acceso. |

---

## 4. Sistema tipográfico

1. **Display Gótico (`--gothic`)**: `"UnifrakturCook", "Old English Text MT", Georgia, serif`
   - Reservado para el logotipo `Kuroboshi`, el título sobre la estrella, el velo inicial y los encabezados de cada sala modal.
2. **Serif Epigráfica (`--serif`)**: `"Cinzel", "Trajan Pro", Georgia, serif`
   - Articula toda la señalética en mayúsculas espaciadas (`.24em` a `.48em`): contadores, botones ceremoniales, pestañas, etiquetas de campo e índice inferior.
3. **Mincho Japonesa (`--jp`)**: `"Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif`
   - Empleada tanto para los kanjis verticales monumentales (`.kj`), sellos `.hanko` y numeración tradicional (`壱`, `弐`, `参`, `肆`) como para los párrafos editoriales y descripciones de obras (`line-height: 1.85–1.9`).

---

## 5. Geometría, movimiento y capas espaciales

- **Centro óptico exacto (`50% 54.3%`)**: En el `viewBox="0 -8.6 200 200"` del pentagrama, el circuncentro matemático `(100, 100)` cae al `54.3%` vertical. Tanto el eje de giro de `.star`, como el centro de `.orbit` y la altura de `.ttl` (`top + 0.043 * size`) se alinean a esa coordenada exacta.
- **Doble coreografía al cambiar de estancia (`1.5s cubic-bezier(.65, 0, .25, 1)`)**:
  1. La pista `.track` se traslada lateralmente `-idx * 100vw` y el `.banner` desliza sus ondas *seigaiha* en sentido opuesto.
  2. El anillo `.orbit` rota `90°` hasta colocar un diamante cardinal en el cenit, mientras la estrella y su título se abaten sobre el eje X (`scaleX(|cos(π · ease(t))|)`) cambiando el texto justo en `t = 0.5`.
- **Transición de profundidad al abrir una sala (`body.modal-abierto`)**: La estrella, el anillo y la pista lateral no desaparecen bruscamente, sino que reducen su opacidad (`0.12`–`0.16`) detrás del desenfoque de la cartela modal, manteniendo el sentido de lugar.

---

## 6. Responsividad y accesibilidad

- **Prevención de recortes en el Banner**: Cada celda `<li>` aplica `min-width: 0` con tipografía e interletrado fluidos (`clamp()`), garantizando que etiquetas largas como `UMBRAL` nunca se trunquen en pantallas intermedias; por debajo de `820px` el índice se compacta automáticamente a sus cuatro sellos kanji.
- **Gestión estricta de foco e `inert`**:
  - Las 3 estancias fuera del *viewport* permanecen con `inert = true` para evitar saltos invisibles al tabular.
  - Al abrir `#estancia-overlay`, la cabecera, la pista y el banner pasan a `inert = true`, el foco viaja al botón `Cerrar · 閉` y al salir regresa exactamente al botón o sello que abrió la sala.
- **Rutas enlazables y degradación limpia**: Cada estancia sincroniza su hash (`#inicio`, `#noche`, `#sombra`, `#umbral`), soporta `prefers-reduced-motion: reduce` (omitiendo el velo inicial y reduciendo transiciones a cambios instantáneos) e incluye respaldo `<noscript>`.
