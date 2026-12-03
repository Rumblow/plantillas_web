# Plantillas Web (`plantillas_web`)

Colección de **cuatro plantillas web de autor** construidas exclusivamente con estándares nativos (**HTML5, CSS3 moderno y JavaScript Vanilla**), sin frameworks ni empaquetadores. Cada proyecto explora una dirección de arte radicalmente distinta —desde el santuario multipropósito gótico-japonés con laca *seigaiha*, el brutalismo arquitectónico y el catálogo textil en grabado antiguo, hasta la escenografía teatral interactiva— manteniendo código limpio, ligero y fácil de personalizar.

---

## Catálogo de plantillas

| Plantilla | Carpeta | Arquitectura | Dirección estética | Uso recomendado | Documentación |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Kuroboshi · 黒星** | [`kuroboshi/`](./kuroboshi/) | Modular (`2 HTML`, `5 CSS`, `5 JS`) | Fusión gótico-japonesa con cartelas lacadas *Seigaiha*, negro puro, marfil y bermellón | Plantilla multipropósito: estudios creativos, marcas de autor, portafolios, dossieres editoriales y portal de clientes | [README](./kuroboshi/README.md) · [DESIGN](./kuroboshi/DESIGN.md) · [CHANGELOG](./kuroboshi/CHANGELOG.md) |
| **MONOLITO** | [`MONOLITO/`](./MONOLITO/) | Archivo único (`1 HTML`) | Brutalismo arquitectónico monocromático con cortes poligonales | Estudios de arquitectura, diseño industrial, escenografía y agencias de identidad | [README](./MONOLITO/README.md) · [DESIGN](./MONOLITO/DESIGN.md) |
| **Phobos** | [`Phobos/`](./Phobos/) | Modular (`1 HTML`, `3 CSS`, `1 JS`, `4 SVG`) | Impreso antiguo, aguada borgoña/sepia, pergamino e ilustraciones en grabado | Marcas de indumentaria de autor, talleres artesanales, colecciones cápsula y sellos editoriales | [README](./Phobos/README.md) · [DESIGN](./Phobos/DESIGN.md) |
| **Portafolio** | [`portafolio/`](./portafolio/) | Modular (`2 HTML`, `9 CSS`, `6 JS`) | Función de teatro en cuatro actos con arco giratorio e iluminación de sala | Portafolios de arte/diseño, galerías curatoriales y plataformas creativas con acceso de usuarios | [README](./portafolio/README.md) · [DESIGN](./portafolio/DESIGN.md) · [CHANGELOG](./portafolio/CHANGELOG.md) |

> Consulta también el [**Sistema de Diseño General (`DESIGN.md`)**](./DESIGN.md) de la raíz para una comparativa transversal de los principios visuales, tipográficos y técnicos compartidos por toda la colección.

---

## Estructura completa del repositorio

```text
plantillas_web/
├── README.md                                   # Guía general de la colección
├── DESIGN.md                                   # Visión comparativa y principios de diseño compartidos
│
├── kuroboshi/
│   ├── index.html                              # Escena principal en 4 estancias, velo ritual y salas modales
│   ├── umbral.html                             # Portal ceremonial de encargos/contacto y acceso privado
│   ├── CHANGELOG.md                            # Historial de cambios (v2.0.0)
│   ├── README.md                               # Arquitectura modular y explicación archivo por archivo
│   ├── DESIGN.md                               # Sistema de diseño gótico-japonés y cartelas Seigaiha
│   ├── css/                                    # base.css, patrones.css, estrella.css, estancias.css, umbral.css
│   └── js/                                     # datos.js, linterna.js, main.js, estancias.js, umbral.js
│
├── MONOLITO/
│   ├── MONOLITO — Plantilla brutalista.html    # Landing page brutalista con escena paramétrica
│   ├── README.md                               # Explicación técnica y guía de edición
│   └── DESIGN.md                               # Sistema de diseño brutalista y escala monocromática
│
├── Phobos/
│   ├── phobos.html                             # Catálogo editorial de indumentaria en 4 franjas
│   ├── SKILL.md                                # Guía de principios de dirección de arte frontend
│   ├── README.md                               # Arquitectura modular y guía de personalización
│   ├── DESIGN.md                               # Sistema de diseño de taller, pergamino y grabado
│   ├── assets/img/                             # 4 grabados vectoriales SVG (tunica, capa, camisa, abrigo)
│   ├── css/                                    # tokens.css, layout.css, components.css
│   └── js/                                     # main.js (boletín y seguimiento activo de secciones)
│
└── portafolio/
    ├── index.html                              # Escena principal en 4 actos, galería y detalle
    ├── acceso.html                             # Portal de inicio de sesión y registro por roles
    ├── CHANGELOG.md                            # Historial de versiones (v1.1.0)
    ├── README.md                               # Arquitectura modular y explicación archivo por archivo
    ├── DESIGN.md                               # Sistema de diseño teatral y geometría del arco
    ├── css/                                    # 9 módulos CSS independientes por responsabilidad
    └── js/                                     # 6 scripts bajo el namespace window.Portafolio
```

---

## Resumen de cada proyecto

### 1. [Kuroboshi · 黒星](./kuroboshi/README.md)
Plantilla multipropósito articulada en cuatro estancias horizontales (*Inicio*, *Noche*, *Sombra*, *Umbral*) con rutas hash y contenido centralizado en `js/datos.js`. Una estrella roja SVG grabada con ondas *seigaiha* y rodeada por un anillo astrolábico gira sobre su eje horizontal (`scaleX`) al cambiar de estancia, mientras el cursor revela a contraluz el mismo grabado en el fondo negro. Cada estancia despliega una sala interior enmarcada en **cartelas lacadas**, complementadas por `umbral.html` para encargos y acceso privado.

### 2. [MONOLITO](./MONOLITO/README.md)
Página *one-page* de estética brutalista con apertura escénica de telones, siete columnas de hormigón configurables mediante variables CSS en línea (`--h`, `--t`, `--d`, `--c1`, `--c2`), foco radial interactivo al puntero, sección de manifiesto, cuadrícula de proyectos con planos oblicuos animados (`clip-path`) y llamada a la acción de alto contraste.

### 3. [Phobos](./Phobos/README.md)
Catálogo editorial para una firma de ropa artesanal (*«Ropa para quienes velan de noche»*) maquetado como un pliego impreso histórico sobre fondo borgoña con aguadas sepia y grano de papel SVG. Incluye frontispicio atravesado por una lanza en CSS puro, rejilla de cuatro láminas en pergamino con trama calcográfica e ilustraciones SVG estilo grabado, manifiesto a dos columnas con capitular gótica y cédula interactiva de suscripción al boletín.

### 4. [Portafolio](./portafolio/README.md)
Aplicación web multi-página estructurada como una obra en cuatro actos con `scroll-snap` vertical. Al abrir el catálogo de trabajos, una réplica del arco central gira `-90°` para transformar sus rieles verticales en un carrusel horizontal con soporte de arrastre (*drag-to-scroll*), rueda, teclado, gestos *swipe* y vista detallada de cada pieza. Incluye además `acceso.html`, un portal completo de login y registro (roles *Coleccionista* / *Artista*) con validación accesible en tiempo real.

---

## Cómo ejecutar y editar las plantillas

1. **Sin pasos de compilación**: No se requiere Node.js, npm ni servidores especiales. Puedes abrir cualquiera de los archivos `.html` directamente en tu navegador haciendo doble clic.
2. **Servidor local opcional** *(recomendado durante el desarrollo para recarga cómoda)*:
   ```powershell
   # Con Python 3 desde la raíz plantillas_web
   python -m http.server 8080
   ```
   Luego visita `http://localhost:8080/` en el navegador.
3. **Requisitos de red**: El único recurso externo son las tipografías servidas desde **Google Fonts** (`fonts.googleapis.com`). Todas las plantillas incluyen pilas tipográficas de respaldo del sistema operativo en caso de abrirse sin conexión.
