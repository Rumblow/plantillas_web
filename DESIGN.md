# Sistema de Diseño de la Colección (`plantillas_web`)

Aunque cada carpeta dentro de `plantillas_web` posee una identidad gráfica independiente, las cuatro plantillas comparten una **misma filosofía de ingeniería visual y dirección de arte**. Este documento sintetiza sus principios comunes y compara sus sistemas formales; para el detalle exhaustivo de cada proyecto, consulta su `DESIGN.md` respectivo:

- [**Kuroboshi · 黒星 — `DESIGN.md`**](./kuroboshi/DESIGN.md)
- [**MONOLITO — `DESIGN.md`**](./MONOLITO/DESIGN.md)
- [**Phobos — `DESIGN.md`**](./Phobos/DESIGN.md)
- [**Portafolio — `DESIGN.md`**](./portafolio/DESIGN.md)

---

## 1. Principios de diseño compartidos

1. **Atmósferas nocturnas y matéricas con punto de vista propio**:
   Las cuatro piezas huyen del lienzo blanco corporativo genérico y parten de atmósferas densas y evocadoras: negro lacado (`#000000` en *Kuroboshi*), hormigón en penumbra (`#050505` en *MONOLITO*), paño borgoña teñido con aguadas sepia (`#6b0f12` / `#260405` en *Phobos*) y terciopelo teatral quemado (`#0a0808` en *Portafolio*).
2. **Artesanía gráfica vectorial y procedural (Cero fotografías obligatorias)**:
   Todos los motivos visuales, texturas e ilustraciones están resueltos mediante código ligero y escalable: patrones *seigaiha* en CSS y `<pattern>` SVG, grabados textiles en SVG puro (`<1 KB` por pieza en *Phobos*), filtros fractales `<feTurbulence>` para grano de papel y película, recortes `clip-path: polygon(...)` y tramas calcográficas con gradientes repetitivos.
3. **Sistemas de tokens en CSS nativo**:
   Cada proyecto articula su escala tipográfica, cromática y geométrica desde `:root` usando `clamp()`, `min()` y `max()` para adaptarse sin rupturas bruscas desde móviles hasta monitores de escritorio.
4. **Ergonomía, semántica y respeto al usuario**:
   Todas las plantillas contemplan `viewport-fit=cover` con `env(safe-area-inset-*)`, estados `:focus-visible` nítidos y adaptados al contraste de cada superficie, atributos ARIA pertinentes (`aria-current`, `aria-live`, `inert`, `tablist`) y soporte explícito para `@media (prefers-reduced-motion: reduce)`.

---

## 2. Matriz comparativa de sistemas visuales

| Dimensión | Kuroboshi · 黒星 (v2.0) | MONOLITO | Phobos | Portafolio (v1.1) |
| :--- | :--- | :--- | :--- | :--- |
| **Metáfora central** | Santuario lacado japonés / talismán estelar y puertas *fusuma* | Maqueta arquitectónica de hormigón bajo foco | Pliego impreso antiguo y láminas de grabado textil | Sala de teatro en cuatro actos con arco giratorio |
| **Eje espacial** | Horizontal fijo (`400vw`) + salas modales lacadas + `umbral.html` | Vertical continuo (`smooth scroll`) | Vertical editorial por franjas con cabecera fija | Híbrido: vertical `scroll-snap` + modal horizontal girado `-90°` + `acceso.html` |
| **Fondo base** | `#000000` (negro con grabado *Seigaiha* oculto) | `#050505` (asfalto) | `#6b0f12` / `#260405` (borgoña y aguadas sepia) | `#0a0808` (negro cálido caoba) |
| **Acento / Papel** | `#c8101c` (bermellón *urushi*) + `#d99b38` (ámbar) | Escala acromática de 5 grises (`#161616`–`#b9b9b9`) | Láminas `#f0dcbf` (pergamino) impresas en `#160b09` (tinta) | `#e0472b` / `#932512` (bermellón/carmesí) + `#e8b04a` (ámbar) |
| **Tinta principal** | `#f1eadb` (*washi* marfil) | `#ececec` (blanco mineral) | `#f0dcbf` sobre oscuro / `#160b09` sobre lámina | `#ffffff` y `rgba(242, 236, 227, .62)` |
| **Fuente Display** | `UnifrakturCook` (gótica) | `Big Shoulders Display` (condensada industrial) | `UnifrakturCook` (gótica + capitular) | `Playfair Display` (serif dramática) + `Anton` (póster) |
| **Fuente de lectura** | `Shippori Mincho` + `Cinzel` | `Archivo` (sans técnica) | `IM Fell English` (romana e itálica del s. XVII) | `Cormorant Garamond` (serif literaria) |
| **Textura / Detalle** | Ondas *Seigaiha*, cantos rojos `3px`, doble filete y sellos *hanko* | Polígonos oblicuos, chaflanes y bordes duros de `4px` | Grano de papel SVG, rayado a buril `135deg`, lanza CSS y filetes dobles | Ruido serigráfico SVG, viñeta profunda y rieles luminosos |
| **Movimiento** | Giro `scaleX(cos)` + rotación `90°` de anillo + *parallax* | Apertura de telones + emergencia escalonada de columnas | Contención deliberada: solo micro-respuesta táctil en botones y láminas | Expansión de luz (`scale(90)`) y rotación `-90deg` del arco |

---

## 3. Guía para elegir una plantilla según el proyecto

- **Elige *Kuroboshi*** cuando busques una **plantilla multipropósito completa** (estudio creativo, marca de autor, dossier interactivo o portafolio con servicios y portal de encargos/clientes) con navegación horizontal ceremonial.
- **Elige *MONOLITO*** cuando necesites una *landing page* directa en un único archivo, rápida de escanear verticalmente y con una personalidad gráfica rotunda, sobria e industrial.
- **Elige *Phobos*** cuando presentes una **colección física o artesanal** (moda, objetos de taller, ediciones limitadas, libros o destilados) donde los materiales, el oficio y el catálogo de piezas con precios sean los protagonistas.
- **Elige *Portafolio*** cuando quieras mostrar una selección curatorial de obras guiada por scroll vertical escénico, carrusel horizontal inmersivo y flujos de acceso diferenciados entre artistas y coleccionistas.
