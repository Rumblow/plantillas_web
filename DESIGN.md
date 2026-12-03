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
   Todos los motivos visuales, texturas e ilustraciones iniciales están generados mediante código puro: patrones tradicionales *seigaiha* en CSS y `<pattern>` SVG, polígonos vectoriales inline, filtros fractales `<feTurbulence>` para grano de película y serigrafía, recortes `clip-path: polygon(...)` y composiciones multicapa con gradientes. Esto garantiza cargas instantáneas y nitidez infinita en cualquier densidad de píxeles.
3. **Geometría paramétrica gobernada por CSS Custom Properties**:
   Las proporciones clave dependen de variables CSS dinámicas (`--sz` e `--idx` en *Kuroboshi*, `--h`/`--t`/`--alto` en *MONOLITO*, `--W`/`--D`/`--s` en *Portafolio*) combinadas con `min()`, `max()` y `clamp()`, permitiendo que la maquetación escale armónicamente desde móviles hasta monitores panorámicos.
4. **Separación cromática semántica y ergonomía accesible**:
   En las plantillas con formularios interactivos (*Kuroboshi* y *Portafolio*), donde el rojo es el color identitario principal, los estados de error se reservan deliberadamente al ámbar dorado (`#d99b38` / `#e8b04a`) y las confirmaciones al verde jade/salvia (`#78b892` / `#8fd694`). Todas contemplan `viewport-fit=cover` con `env(safe-area-inset-*)`, gestión de foco con `inert`, `:focus-visible` y respeto completo a `prefers-reduced-motion`.

---

## 2. Matriz comparativa de sistemas visuales

| Dimensión | Kuroboshi · 黒星 (v2.0) | MONOLITO | Portafolio (v1.1) |
| :--- | :--- | :--- | :--- |
| **Metáfora central** | Santuario lacado japonés / talismán estelar y puertas *fusuma* | Maqueta arquitectónica de hormigón bajo foco | Sala de teatro en cuatro actos con arco giratorio |
| **Eje espacial** | Horizontal fijo (`400vw`) + salas modales lacadas + `umbral.html` | Vertical continuo (`smooth scroll`) | Híbrido: vertical con `scroll-snap` + modal horizontal girado `-90°` + `acceso.html` |
| **Fondo base** | `#000000` (negro absoluto con grabado *Seigaiha* oculto) | `#050505` (asfalto) | `#0a0808` (negro cálido caoba) |
| **Acento cromático** | `#c8101c` (bermellón *urushi*) + `#d99b38` (ámbar) + `#78b892` (jade) | Sin cromatismo (escala de 5 grises `#161616`–`#b9b9b9`) | `#e0472b` / `#932512` (bermellón y carmesí) + `#e8b04a` (ámbar) |
| **Tinta principal** | `#f1eadb` (*washi* marfil) y `#bfb8ab` | `#ececec` (blanco mineral) | `#ffffff` y `rgba(242, 236, 227, .62)` |
| **Fuente Display** | `UnifrakturCook` (gótica) | `Big Shoulders Display` (condensada industrial) | `Playfair Display` (serif dramática) + `Anton` (póster) |
| **Fuente de lectura** | `Shippori Mincho` + `Cinzel` | `Archivo` (sans técnica) | `Cormorant Garamond` (serif literaria e itálica) |
| **Textura / Geometría** | Ondas *Seigaiha*, cantos rojos `3px`, doble filete marfil y sellos *hanko* | Polígonos oblicuos, chaflanes y bordes duros de `4px` | Semicírculos, ruido fractal serigráfico y píldoras (`999px`) |
| **Firma de animación** | Giro `scaleX(cos)` + rotación `90°` de anillo + *parallax* en ondas | Apertura de telones + emergencia escalonada de columnas | Expansión de punto de luz (`scale(90)`) y rotación `-90deg` del arco |
| **Iluminación reactiva** | Linterna `mask-image` que revela el grabado *Seigaiha* al cursor | Foco radial ligado a `pointermove` + haces cónicos | Luz inferior ligada al scroll (`--p`) + foco suavizado (*lerp*) al cursor |

---

## 3. Guía para elegir o extender una plantilla

- **Elige *Kuroboshi*** cuando busques una **plantilla multipropósito completa** (estudio, marca de autor, dossier interactivo o portafolio con servicios y portal de contacto/clientes) con atmósfera ceremonial y navegación horizontal por estancias.
- **Elige *MONOLITO*** cuando necesites una página de aterrizaje (*landing page*) directa en un único archivo, rápida de escanear verticalmente y con una personalidad gráfica rotunda, sobria e industrial.
- **Elige *Portafolio*** cuando quieras presentar un catálogo curatorial guiado por scroll vertical teatral, carrusel horizontal inmersivo y flujos de registro diferenciados entre artistas y coleccionistas.
