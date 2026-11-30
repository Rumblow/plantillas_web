# Plantillas Web (`plantillas_web`)

Colección de **tres plantillas web de autor** construidas exclusivamente con estándares nativos (**HTML5, CSS3 moderno y JavaScript Vanilla**), sin frameworks, empaquetadores ni dependencias de imágenes externas. Cada proyecto explora una dirección de arte radicalmente distinta —desde la caligrafía ceremonial gótico-japonesa hasta el brutalismo arquitectónico y la escenografía teatral interactiva— manteniendo código limpio, ligero y fácil de personalizar.

---

## Catálogo de plantillas

| Plantilla | Carpeta | Arquitectura | Dirección estética | Uso recomendado | Documentación |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Kuroboshi · 黒星** | [`kuroboshi/`](./kuroboshi/) | Archivo único (`1 HTML`) | Fusión gótico-japonesa en negro puro, marfil y lacado bermellón | Presentaciones conceptuales, narrativa visual, teasers de marca o proyectos editoriales | [README](./kuroboshi/README.md) · [DESIGN](./kuroboshi/DESIGN.md) |
| **MONOLITO** | [`MONOLITO/`](./MONOLITO/) | Archivo único (`1 HTML`) | Brutalismo arquitectónico monocromático con cortes poligonales | Estudios de arquitectura, diseño industrial, escenografía y agencias de identidad | [README](./MONOLITO/README.md) · [DESIGN](./MONOLITO/DESIGN.md) |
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
│   ├── Kuroboshi · 黒星.html                   # Plantilla interactiva horizontal de 4 paneles
│   ├── README.md                               # Explicación técnica y guía de edición
│   └── DESIGN.md                               # Sistema de diseño gótico-japonés
│
├── MONOLITO/
│   ├── MONOLITO — Plantilla brutalista.html    # Landing page brutalista con escena paramétrica
│   ├── README.md                               # Explicación técnica y guía de edición
│   └── DESIGN.md                               # Sistema de diseño brutalista y escala monocromática
│
└── portafolio/
    ├── index.html                              # Escena principal en 4 actos, galería y detalle
    ├── acceso.html                             # Portal de inicio de sesión y registro por roles
    ├── CHANGELOG.md                            # Historial de versiones (v1.1.0)
    ├── README.md                               # Arquitectura modular y explicación archivo por archivo
    ├── DESIGN.md                               # Sistema de diseño teatral y geometría del arco
    ├── css/                                    # 9 módulos CSS independientes por responsabilidad
    │   ├── base.css
    │   ├── entrada.css
    │   ├── arco.css
    │   ├── disco.css
    │   ├── actos.css
    │   ├── galeria.css
    │   ├── detalle.css
    │   ├── foco.css
    │   └── acceso.css
    └── js/                                     # 6 scripts bajo el namespace window.Portafolio
        ├── datos.js
        ├── entrada.js
        ├── main.js
        ├── galeria.js
        ├── foco.js
        └── acceso.js
```

---

## Resumen de cada proyecto

### 1. [Kuroboshi · 黒星](./kuroboshi/README.md)
Experiencia contemplativa sin scroll vertical dividida en cuatro capítulos (*Inicio*, *Noche*, *Sombra*, *Umbral*). Una estrella roja SVG permanece fija en el centro óptico de la pantalla y gira sobre su eje horizontal (`scaleX`) en sincronía con el desplazamiento lateral de los paneles (`400vw`). Soporta clic, índice inferior con patrón japonés *seigaiha*, teclado, rueda/trackpad y gestos táctiles.

### 2. [MONOLITO](./MONOLITO/README.md)
Página *one-page* de estética brutalista con apertura escénica de telones, siete columnas de hormigón configurables mediante variables CSS en línea (`--h`, `--t`, `--d`, `--c1`, `--c2`), foco radial interactivo al puntero, sección de manifiesto, cuadrícula de proyectos con planos oblicuos animados (`clip-path`) y llamada a la acción de alto contraste.

### 3. [Portafolio](./portafolio/README.md)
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
