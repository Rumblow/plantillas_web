# Kuroboshi · 黒星

Plantilla web interactiva de archivo único (*single-file*) que presenta una narrativa visual en cuatro paneles horizontales bajo una estética de fusión **japonesa tradicional y gótica europea**. Su nombre, **黒星 (*Kuroboshi*)**, significa literalmente *«estrella negra»*.

## Archivos de la carpeta

| Archivo | Descripción |
| :--- | :--- |
| [`Kuroboshi · 黒星.html`](./Kuroboshi%20%C2%B7%20%E9%BB%92%E6%98%9F.html) | Documento HTML autocontenido con estructura semántica, hojas de estilo CSS3 y motor de navegación en JavaScript vanilla. |
| [`DESIGN.md`](./DESIGN.md) | Especificación del sistema de diseño, dirección de arte, tipografía, color y coreografía de movimiento. |

---

## Cómo funciona el archivo (`Kuroboshi · 黒星.html`)

Todo el proyecto reside en un único archivo de ~123 líneas sin dependencias externas de JavaScript ni imágenes rasterizadas:

### 1. Estructura DOM
- **`<header>`**: Barra fija superior con la identidad de marca (`Kuroboshi 黒星`) a la izquierda y el contador de sección (`01 / 04`) a la derecha.
- **`.track` (`#track`)**: Pista horizontal fija de `400vw` (`4 × 100vw`) que contiene las cuatro secciones `<section class="panel">` generadas dinámicamente. Alterna las clases `.r` (texto a la derecha, kanji a la izquierda) y `.l` (texto a la izquierda, kanji a la derecha).
- **`.star` (`#star`)**: Estrella roja de cinco puntas en `<svg>` posicionada de forma fija en el centro de la pantalla. Actúa como eje visual y botón para avanzar de sección.
- **`.ttl` (`#ttl`)**: Capa tipográfica superpuesta sobre la estrella central que muestra el kanji principal (`#k`), el título gótico (`#t`) y el subtítulo en versales (`#s`).
- **`<nav class="banner">`**: Índice fijo inferior inspirado en cartelería japonesa, con botones numerados por kanji (`#idx`) y una barra de progreso animada (`#bar`).

### 2. Modelo de datos (`const T`)
Las cuatro escenas se definen en un arreglo de objetos en JavaScript (líneas 80–85), desde el cual se renderizan automáticamente tanto los paneles como la barra de navegación:

| Índice | Kanji (`b`) | Etiqueta (`l`) | Título (`t`) | Subtítulo (`s`) | Frase vertical (`jp`) |
| :---: | :---: | :--- | :--- | :--- | :--- |
| `0` | 序 | Inicio | Kuroboshi | La estrella negra | 夜のはじまり |
| `1` | 夜 | Noche | Noche | Yoru · El silencio | 静かなる夜 |
| `2` | 影 | Sombra | Sombra | Kage · Lo oculto | 影の美学 |
| `3` | 門 | Umbral | Umbral | Mon · La puerta | 扉をひらく |

### 3. Lógica de navegación y animación
- **Función `go(i)`**: Bloquea entradas concurrentes mediante la bandera `busy` durante `DUR = 1500ms`. Desplaza `.track` con `translateX(-idx * 100vw)` mientras ejecuta un bucle `requestAnimationFrame` con interpolación cúbica (`ease`) que aplica `scaleX(|cos(π · e)|)` sobre la estrella y el título. Justo a mitad del giro (`t >= 0.5`, cuando la estrella está de canto), actualiza los textos con `setTitle(idx)`.
- **Métodos de entrada soportados**:
  - **Clic en la estrella central**: Avanza en bucle continuo (`0 → 1 → 2 → 3 → 0`).
  - **Índice inferior (`#idx`)**: Salto directo a cualquier capítulo, actualizando `aria-current`.
  - **Teclado**: `ArrowRight` / `ArrowDown` para avanzar; `ArrowLeft` / `ArrowUp` para retroceder.
  - **Rueda o trackpad (`wheel`)**: Detecta el eje dominante (`deltaX` o `deltaY`) con umbral mínimo de `20` y enfriamiento (*cooldown*) de `450ms` tras cada transición para evitar saltos múltiples.
  - **Pantallas táctiles (`touchstart` / `touchend`)**: Deslizamiento horizontal o vertical con umbral de `50px`.
- **Cálculo responsivo (`layout()`)**: Ajusta dinámicamente la posición vertical de la estrella (`50%` en escritorio, `40%` en pantallas `≤ 820px`) y alinea el título al centro óptico del polígono (`top + 0.043 * size`).

---

## Uso y personalización

1. **Vista previa**: Abre [`Kuroboshi · 黒星.html`](./Kuroboshi%20%C2%B7%20%E9%BB%92%E6%98%9F.html) directamente en cualquier navegador moderno (requiere conexión a internet únicamente para cargar *Google Fonts*; cuenta con fuentes de respaldo locales).
2. **Editar textos y capítulos**: Modifica los objetos del arreglo `const T` al final del archivo:
   - `b`: Carácter corto para el índice, el kanji lateral y el sello *hanko*.
   - `l`: Nombre de la pestaña en la barra inferior.
   - `k`, `t`, `s`: Kanji, título principal y subtítulo mostrados sobre la estrella.
   - `jp`: Subtítulo japonés en escritura vertical.
   - `p`: Párrafo descriptivo del panel.
3. **Añadir o quitar secciones**: Si cambias la cantidad de elementos en `T` (por ejemplo, a 5 paneles), actualiza el ancho de `.track` en el CSS de `width: 400vw` a `500vw` (`N * 100vw`).
4. **Ajustar colores y fuentes**: Edita las variables CSS en `:root` (`--bg`, `--ink`, `--dim`, `--red`, `--gothic`, `--serif`, `--jp`).
