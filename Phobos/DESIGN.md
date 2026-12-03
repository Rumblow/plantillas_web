# Sistema de Diseño — Phobos

## 1. Concepto y dirección de arte

**Phobos** (*«Ropa para quienes velan de noche»*) se aleja deliberadamente de las plantillas minimalistas genéricas de comercio electrónico (fondos blancos neutros y tarjetas fotográficas sin marco) para adoptar el lenguaje material de un **catálogo impreso de sastrería histórica, pliegos de cordel y planchas de grabado al aguafuerte**.

Sus decisiones rectoras son:
- ** Vocabulario editorial del libro antiguo**: La página no se divide en «widgets», sino en partes de un impreso: *portada con frontispicio*, *láminas numerables de colección*, *pliego de manifiesto con letra capitular*, *cédula de boletín* y *colofón*.
- **Contraste táctil entre lienzo y papel**: El fondo general simula un muro o paño teñido en borgoña y aguadas sepia, sobre el cual las fichas de prenda descansan físicamente como **láminas de pergamino claro impresas en tinta ferrogálica**.
- **Ornamento estructural con propósito**: Un único gesto gráfico memorable abre la página —la lanza vertical que atraviesa el frontispicio de `.portada`—, mientras que el resto de la jerarquía descansa en filetes dobles de imprenta y tipografía histórica.

---

## 2. Paleta cromática: Taller y Grabado

Definida en `css/tokens.css` mediante tonos orgánicos de tinte natural, tierra, papel envejecido y carbón:

| Token | Valor | Función visual |
| :--- | :--- | :--- |
| `--borgona` | `#6b0f12` | Color base del documento y halo protector detrás del titular principal. |
| `--granate` | `#3f0709` | Sombra perimetral del fondo y relleno de campos de formulario. |
| `--granate-profundo` | `#260405` | Superficie de cabecera fija, franja del manifiesto, lema y pie de página. |
| `--sangre` | `#8c1a1a` | Acento de enfoque accesible (`:focus-visible`) sobre superficies claras de pergamino. |
| `--sepia` / `--tierra` | `#8a6648` / `#5a3f2c` | Aguadas radiales difusas que tiñen irregularmente el fondo pictórico `.fondo`. |
| `--pergamino` | `#f0dcbf` | Texto principal sobre fondos oscuros y papel base de las láminas y botones. |
| `--pergamino-sombra` | `#dfc39d` | Tono cálido secundario de soporte. |
| `--tinta` | `#160b09` | Negro sepia profundo para textos sobre pergamino, bordes de lámina y trazos SVG. |

Los elementos divisorios evitan grises neutros y utilizan transparencias del propio pergamino (`--filete-suave` `.22`, `--filete-medio` `.42`, `--filete-fuerte` `.72`) o de la tinta (`--filete-tinta` `.28`).

---

## 3. Tipografía

El carácter de la marca descansa en una pareja tipográfica de época con roles estrictamente diferenciados:

1. **Gótica de Xilografía (`--gotica`)**: `"UnifrakturCook", "Old English Text MT", Georgia, serif` (`weight: 700`).
   - *Usos*: Logotipo `.marca`, titular monumental del frontispicio (`clamp(4.4rem, 16vw, 11.5rem)` con sombra escalonada en tinta `3px` y `6px`), encabezados de sección (`h2`), nombres de cada prenda en `.lamina-cuerpo h3` y la **letra capitular** (`::first-letter` a `3.4em`) que abre la cita del manifiesto.
2. **Romana Histórica de Imprenta (`--serif`)**: `"IM Fell English", "Iowan Old Style", Georgia, serif` (redonda y cursiva).
   - *Usos*: Cuerpo general a `1.15rem` con interlineado amplio (`1.7`) y ancho de lectura controlado (`--ancho-lectura: 58ch`). Sus cursivas históricas llevan el peso expresivo en navegación, subtítulos, descripciones de tejidos (`Lino pesado, negro`) y notas al margen, evitando por completo las etiquetas en mayúsculas espaciadas propias de plantillas modernas genéricas.

---

## 4. Texturas procedurales e ilustración en grabado

- **Papel y aguada (`.fondo`)**: Cuatro `radial-gradient` elípticos asimétricos en tonos sepia y tierra se funden sobre la base borgoña, cubiertos por un `<svg>` a pantalla completa con filtro `<feTurbulence baseFrequency=".012 .02" numOctaves="4">` y `<feColorMatrix>` en modo `multiply` (`opacity: 0.52`), logrando la irregularidad orgánica de un pliego teñido a mano.
- **Trama calcográfica en láminas (`.lamina-ilustracion`)**: El recuadro interior (`aspect-ratio: 4 / 5`) combina una iluminación radial cálida (`#f7e8cf → #c9a77f`) con un rayado diagonal fino cada `5px` (`repeating-linear-gradient(135deg, rgba(22, 11, 9, 0.13) 0 1px, transparent 1px 5px)`) que imita el sombreado a buril (*cross-hatching*).
- **Grabados SVG de prendas (`assets/img/*.svg`)**: Cada prenda se representa con contornos redondeados gruesos (`stroke-width="2.2"`), veladuras sutiles de tinta (`fill-opacity=".07"` a `".18"`) y líneas interiores finas (`stroke-width="1"`) que sugieren caída de tela, solapas y botonaduras.
- **Eje de lanza en portada (`.portada::before` / `::after`)**: Un trazo vertical degradado de `2px` coronado por un triángulo isósceles agudo (`border-bottom: 28px solid var(--pergamino)`) divide simétricamente el frontispicio detrás del nombre `Phobos`.

---

## 5. Arquitectura de separación, interacción y accesibilidad

- **Separación por filetes dobles**: Siguiendo la tradición tipográfica clásica, la cabecera, los encabezados de sección, la franja del manifiesto, las láminas y la cédula del boletín combinan `border` con `box-shadow` u `outline-offset` para generar filetes paralelos sin añadir nodos HTML vacíos.
- **Movimiento contenido y con propósito**: No hay apariciones automáticas dispersas al hacer scroll; las transiciones (`0.15s`–`0.2s`) responden únicamente a la acción directa del usuario: ligera elevación de `-5px` en `.lamina:hover` y desplazamiento táctil de `-2px, -2px` en el sello `.boton:hover`.
- **Responsividad y accesibilidad**:
  - La rejilla de colección pasa progresivamente de `4` columnas (escritorio) a `2` (`≤ 1024px`) y a `1` (`≤ 540px`); el pliego del manifiesto y el pie de 3 columnas se apilan limpiamente en `< 760px`.
  - Etiquetas accesibles para lectores de pantalla (`.solo-lectores`), anuncios dinámicos en `aria-live="polite"`, indicador `aria-current="true"` sincronizado al scroll, anillos `:focus-visible` adaptados al contraste de cada fondo (pergamino sobre borgoña; rojo sangre sobre pergamino) y desactivación total de transiciones con `prefers-reduced-motion: reduce`.
