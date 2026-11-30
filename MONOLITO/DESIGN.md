# Sistema de Diseño — MONOLITO

## 1. Filosofía visual y dirección de arte

**MONOLITO** traduce los principios del **brutalismo arquitectónico** al medio web bajo la premisa expresada en su propio lema: *«Hormigón, sombra y ángulos que no piden perdón»*.

Sus pilares formales son:
- **Honestidad estructural y peso tectónico**: Bloques densos, divisiones explícitas con filetes sólidos de `4px` y ausencia absoluta de curvas (`border-radius: 0` en toda la interfaz), sombras difusas en tarjetas o degradados decorativos multicolores.
- **Geometría oblicua**: Todos los acentos formales se resuelven mediante cortes poligonales (`clip-path: polygon(...)`) que evocan losas de hormigón biseladas, fachadas en ángulo y perspectivas forzadas.
- **Iluminación escenográfica**: El espacio negro no es plano; recibe haces cenitales y un foco puntual que modela los volúmenes de gris como maquetas arquitectónicas bajo luz de sala.

---

## 2. Escala monocromática

El diseño prescinde por completo del color cromático y trabaja exclusivamente sobre una **escala acromática de siete niveles** inspirada en el carbón, el acero y el hormigón visto:

| Token | Valor | Función en la interfaz |
| :--- | :--- | :--- |
| `--bg` | `#050505` | Negro asfalto base del documento y separaciones profundas. |
| `--g1` | `#161616` | Sombra estructural inferior en las tarjetas de obra (`.pieza`). |
| `--g2` | `#2b2b2b` | Masa base superior en los degradados de `.pieza`. |
| `--g3` | `#4a4a4a` | Plano oblicuo interactivo (`::before`) en tarjetas y sombra sólida del botón de contacto. |
| `--g4` | `#7d7d7d` | Texto secundario técnico y nota legal del `<footer>`. |
| `--g5` | `#b9b9b9` | Hormigón claro para párrafos de lectura, borde lateral del lema y anillo `:focus-visible`. |
| `--ink` | `#ececec` | Blanco mineral para titulares, bordes estructurales de `4px` y superficies de botones primarios. |

*(Adicionalmente, el titular `<h1>` usa `#ffffff` puro con `mix-blend-mode: difference` para recortarse en negativo contra las columnas grises).*

---

## 3. Tipografía

Contraste radical entre una fuente *display* ultra-condensada de escala monumental y una grotesca racional para lectura:

1. **Titulares (`--display`)**: `"Big Shoulders Display", "Impact", "Arial Narrow", sans-serif` (pesos `800` y `900`).
   - *Héroe (`h1`)*: `clamp(4.5rem, 22vw, 20rem)`, interlineado comprimido `.82`, `letter-spacing: -.01em` y caja alta (`uppercase`), convirtiendo la palabra en un bloque arquitectónico más.
   - *Manifiesto (`h2`)*: `clamp(2.6rem, 8vw, 6.5rem)` con altura de línea `.9`.
   - *Contacto (`h2`)*: `clamp(3rem, 12vw, 10rem)` con altura de línea `.85`.
2. **Cuerpo e interfaz (`--body`)**: `"Archivo", "Helvetica Neue", Arial, sans-serif` (pesos `400` y `600`).
   - Interlineado generoso de `1.55` y ancho de columna controlado (`30ch` en el lema, `62ch` en el manifiesto) para equilibrar la dureza de los titulares.

---

## 4. Geometría de recortes (`clip-path`) y componentes

El carácter distintivo de MONOLITO proviene del uso sistemático de cortes angulares:
- **Columnas del héroe (`.col`)**: Alternan la pendiente superior entre impares `polygon(0 var(--t), 100% 0, 100% 100%, 0 100%)` y pares `polygon(0 0, 100% var(--t), 100% 100%, 0 100%)`, creando una silueta quebrada asimétrica separada por juntas negras de `2px`.
- **Telones escénicos (`.telon.izq` / `.telon.der`)**: Cortados en trapecio (`88%` y `12%` en la base) para que la apertura inicial tenga tensión diagonal.
- **Lema flotante (`.lema`)**: Caja negra con barra izquierda de `6px solid var(--g5)` y chaflán de `14px` en la esquina inferior derecha.
- **Botones y navegación**: Los enlaces del menú y de `.pieza a` recortan `8px`–`10px` en su borde inferior derecho; el CTA principal `.contacto a.boton` utiliza una sombra brutalista desplazada (`10px 10px 0 var(--g3)`) que se hunde físicamente (`translate(10px, 10px)` y sombra `0`) al pasar el cursor.

---

## 5. Coreografía de apertura y movimiento

La carga de la escena sigue una secuencia temporal precisa con curvas de aceleración tensas (`cubic-bezier(.7, 0, .15, 1)`):

1. **`0.0s – 0.9s`**: Las 7 columnas emergen desde abajo (`translateY(105%) → 0`) de izquierda a derecha con intervalos de `0.15s`.
2. **`0.6s`**: Los dos telones negros laterales se abren hacia los extremos (`1.5s`).
3. **`1.6s`**: Se enciende el foco radial interactivo (`.luz`, `1.2s`).
4. **`1.9s`**: El titular `MONOLITO` se revela de abajo arriba mediante máscara `clip-path: inset(100% 0 0 0) → inset(0)` (`1.0s`).

---

## 6. Responsividad y accesibilidad

- **Móvil (`@media (max-width: 640px)`)**: Simplifica la barra de navegación dejando visible el acceso directo a *Contacto*, reubica el lema a `16vh` y apila las tarjetas de `.obra` cambiando los bordes divisorios derechos por bordes inferiores de `4px`. Soporta pantallas completas modernas con `100svh` y `env(safe-area-inset-*)`.
- **Accesibilidad visual y motriz**:
  - Indicador de foco de alto contraste (`:focus-visible` con `outline: 3px solid var(--g5)` y `outline-offset: 3px`).
  - Las tarjetas `.pieza` despliegan su estado activo tanto con ratón (`:hover`) como al navegar con teclado (`:focus-within`).
  - Soporte completo para `@media (prefers-reduced-motion: reduce)`: anula animaciones de columnas y titular, oculta los telones, deja fija la iluminación y desactiva el seguimiento del puntero y el scroll suave.
