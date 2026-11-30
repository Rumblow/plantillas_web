# Sistema de Diseño de la Colección (`plantillas_web`)

Aunque cada carpeta dentro de `plantillas_web` posee una identidad gráfica independiente, las tres plantillas comparten una **misma filosofía de ingeniería visual y dirección de arte**. Este documento sintetiza sus principios comunes y compara sus sistemas formales; para el detalle exhaustivo de cada proyecto, consulta su `DESIGN.md` respectivo:

- [**Kuroboshi · 黒星 — `DESIGN.md`**](./kuroboshi/DESIGN.md)
- [**MONOLITO — `DESIGN.md`**](./MONOLITO/DESIGN.md)
- [**Portafolio — `DESIGN.md`**](./portafolio/DESIGN.md)

---

## 1. Principios de diseño compartidos

1. **Atmósfera oscura inmersiva (*Dark-First Theatricality*)**:
   Las tres piezas parten de lienzos negros o casi negros (`#000000`, `#050505`, `#0a0808`) con declaración nativa `color-scheme: dark`. La oscuridad no funciona como un simple «modo oscuro», sino como una caja escénica donde la luz, las sombras internas y el contraste tipográfico construyen profundidad espacial.
2. **Artesanía gráfica procedural (Cero imágenes externas obligatorias)**:
   Todos los motivos visuales, texturas e ilustraciones iniciales están generados mediante código puro: polígonos `<svg>` inline, filtros fractales `<feTurbulence>` para grano de película y serigrafía, recortes `clip-path: polygon(...)` y composiciones multicapa con `radial-gradient`, `linear-gradient` y `conic-gradient`. Esto garantiza cargas instantáneas y nitidez infinita en cualquier densidad de píxeles.
3. **Geometría paramétrica gobernada por CSS Custom Properties**:
   Las proporciones clave dependen de variables CSS dinámicas (`--sz` en *Kuroboshi*, `--h`/`--t`/`--alto` en *MONOLITO*, `--W`/`--D`/`--s` en *Portafolio*) combinadas con `min()`, `max()` y `clamp()`, permitiendo que la maquetación escale armónicamente desde móviles hasta monitores panorámicos.
4. **Cuidado por dispositivos modernos y ergonomía**:
   Las tres plantillas contemplan pantallas completas con `viewport-fit=cover` respetando `env(safe-area-inset-top)` y `env(safe-area-inset-bottom)`, soportan múltiples métodos de entrada (ratón, teclado y gestos táctiles) e incorporan atención a accesibilidad (`aria-*`, `:focus-visible`, `prefers-reduced-motion`).

---

## 2. Matriz comparativa de sistemas visuales

| Dimensión | Kuroboshi · 黒星 | MONOLITO | Portafolio |
| :--- | :--- | :--- | :--- |
| **Metáfora central** | Talismán estelar / rollo japonés horizontal | Maqueta arquitectónica de hormigón bajo foco | Sala de teatro en cuatro actos con arco giratorio |
| **Eje espacial** | Horizontal fijo (`400vw` sin scroll nativo) | Vertical continuo (`smooth scroll`) | Híbrido: vertical con `scroll-snap` + modal horizontal girado `-90°` |
| **Fondo base** | `#000000` (negro absoluto) | `#050505` (asfalto) | `#0a0808` (negro cálido caoba) |
| **Acento cromático** | `#c8101c` (rojo lacado *urushi*) | Sin cromatismo (escala de 5 grises `#161616`–`#b9b9b9`) | `#e0472b` / `#932512` (bermellón y carmesí) + `#e8b04a` (ámbar de error) |
| **Tinta principal** | `#f1eadb` (papel *washi* marfil) | `#ececec` (blanco mineral) | `#ffffff` y `rgba(242, 236, 227, .62)` |
| **Fuente Display** | `UnifrakturCook` (gótica) | `Big Shoulders Display` (condensada industrial) | `Playfair Display` (serif dramática) + `Anton` (póster) |
| **Fuente de lectura** | `Shippori Mincho` + `Cinzel` | `Archivo` (sans técnica) | `Cormorant Garamond` (serif literaria e itálica) |
| **Geometría dominante** | Estrella de 5 puntas, filetes de 1px y cuadrados *hanko* | Polígonos oblicuos, chaflanes y bordes duros de 4px | Semicírculos, círculos concéntricos y píldoras (`999px`) |
| **Firma de animación** | Abatimiento `scaleX(cos)` sincronizado con traslación de `1.5s` | Apertura de telones + emergencia escalonada de columnas | Expansión de punto de luz (`scale(90)`) y rotación `-90deg` del arco |
| **Iluminación reactiva** | Estática de alto contraste | Foco radial ligado a `pointermove` + haces cónicos | Luz inferior ligada al scroll (`--p`) + foco suavizado (*lerp*) al cursor |

---

## 3. Guía para elegir o extender una plantilla

- **Elige *Kuroboshi*** cuando tengas un mensaje conciso estructurado en 3 a 6 momentos clave y busques impacto poético o simbólico inmediato en una sola pantalla fija.
- **Elige *MONOLITO*** cuando necesites una página de aterrizaje (*landing page*) directa, rápida de escanear verticalmente y con una personalidad gráfica rotunda, sobria e industrial.
- **Elige *Portafolio*** cuando requieras mostrar un catálogo detallado de proyectos con fichas individuales, descripciones extensas, enlaces externos y flujos secundarios de usuario como inicio de sesión o registro.
