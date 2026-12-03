/* ==========================================================
   datos.js — fuente única de contenido editable (Multipropósito)
   Personaliza aquí textos, estancias, obras, servicios y contacto
   ========================================================== */

window.Kuroboshi = window.Kuroboshi || {};

(function (K) {
  K.reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Las 4 Estancias principales ---------- */
  K.estancias = [
    {
      id: "inicio",
      b: "序",
      l: "Inicio",
      k: "黒星",
      t: "Kuroboshi",
      s: "La estrella negra",
      jp: "夜のはじまり",
      p: "Antes de la forma, el silencio. Una estrella roja arde en la oscuridad y marca el punto cardinal desde el cual todo proyecto, relato o marca cobra orden.",
      cta: "Leer manifiesto",
      tipo: "manifiesto"
    },
    {
      id: "noche",
      b: "夜",
      l: "Noche",
      k: "夜",
      t: "Noche",
      s: "Yoru · El archivo",
      jp: "静かなる夜",
      p: "La noche no oculta: concentra. Explora una selección curada de obras, sistemas digitales y piezas visuales donde cada línea responde a una decisión.",
      cta: "Explorar archivo",
      tipo: "obras"
    },
    {
      id: "sombra",
      b: "影",
      l: "Sombra",
      k: "影",
      t: "Sombra",
      s: "Kage · El oficio",
      jp: "影の美学",
      p: "Como en la madera lacada y la piedra de los templos, la estructura sostiene sin imponerse. Conoce las disciplinas, procesos y capacidades del estudio.",
      cta: "Ver disciplinas",
      tipo: "disciplinas"
    },
    {
      id: "umbral",
      b: "門",
      l: "Umbral",
      k: "門",
      t: "Umbral",
      s: "Mon · La puerta",
      jp: "扉をひらく",
      p: "Bajo el arco apuntado se abre una puerta. Inicia una conversación para nuevos encargos o cruza hacia el espacio privado de clientes y colaboradores.",
      cta: "Cruzar el umbral",
      tipo: "portal"
    }
  ];

  /* ---------- 2. Contenido de Estancia I: Manifiesto (序) ---------- */
  K.manifiesto = {
    kicker: "Estancia I · Prólogo y visión",
    titulo: "El orden dentro de la penumbra",
    cita: "«No diseñamos para llenar el vacío, sino para darle proporción, peso y memoria.»",
    texto: "Kuroboshi es una plantilla multipropósito concebida para estudios creativos, marcas de autor, portafolios curatoriales o proyectos editoriales. Reemplaza estos textos en js/datos.js para adaptar cada estancia a tu propia identidad.",
    pilares: [
      {
        kanji: "間",
        titulo: "Proporción (Ma)",
        texto: "El espacio en negro actúa como pausa activa: guía la mirada hacia lo esencial sin ruido superfluo."
      },
      {
        kanji: "漆",
        titulo: "Materia (Urushi)",
        texto: "Superficies de laca profunda, ondas Seigaiha y filetes bermellón que aportan carácter táctil sin depender de imágenes pesadas."
      },
      {
        kanji: "律",
        titulo: "Precisión (Ritsu)",
        texto: "Arquitectura modular ligera en HTML, CSS y JavaScript nativo lista para escalar a cualquier propósito."
      }
    ]
  };

  /* ---------- 3. Contenido de Estancia II: Obras / Proyectos (夜) ---------- */
  K.obras = [
    {
      sello: "壱 · 01",
      titulo: "Pabellón Urushi",
      categoria: "Identidad y Web",
      anio: "2026",
      imagen: "",
      enlace: "",
      resumen: "Sistema visual y experiencia interactiva para una exposición de artesanía contemporánea en Kioto.",
      descripcion: "Desarrollo integral de identidad gráfica, tipografía ceremonial y recorrido digital inmersivo inspirado en capas de laca japonesa y arquitectura de penumbra.",
      etiquetas: ["Dirección de arte", "Diseño web", "Tipografía", "SVG generativo"]
    },
    {
      sello: "弐 · 02",
      titulo: "Códice Nocturno",
      categoria: "Editorial Digital",
      anio: "2026",
      imagen: "",
      enlace: "",
      resumen: "Publicación seriada de ensayo visual y fotografía monocromática con lectura horizontal.",
      descripcion: "Edición digital coleccionable que combina composición vertical japonesa (tategaki) con retículas góticas europeas, optimizada para lectura silenciosa en cualquier pantalla.",
      etiquetas: ["Diseño editorial", "Narrativa interactiva", "CSS Grid"]
    },
    {
      sello: "参 · 03",
      titulo: "Casa Kage",
      categoria: "Marca de Autor",
      anio: "2025",
      imagen: "",
      enlace: "",
      resumen: "Dirección creativa, empaque y catálogo privado para un taller de objetos en cerámica negra y metal.",
      descripcion: "Construcción de universo verbal y visual, sellos heráldicos a medida y plataforma de reserva privada para coleccionistas internacionales.",
      etiquetas: ["Branding", "Packaging", "Estrategia", "Catálogo"]
    },
    {
      sello: "肆 · 04",
      titulo: "Observatorio Seigaiha",
      categoria: "Instalación Sonora",
      anio: "2025",
      imagen: "",
      enlace: "",
      resumen: "Visualización geométrica en tiempo real sincronizada con paisajes acústicos minimalistas.",
      descripcion: "Pieza audiovisual para sala oscura donde patrones concéntricos responden al pulso sonoro y a la presencia del visitante.",
      etiquetas: ["Arte generativo", "Audio reactivo", "Escenografía"]
    }
  ];

  /* ---------- 4. Contenido de Estancia III: Disciplinas / Servicios (影) ---------- */
  K.disciplinas = [
    {
      kanji: "形",
      titulo: "Identidad y Sistemas",
      subtitulo: "Marcas con carácter atemporal",
      descripcion: "Definimos lenguajes visuales completos capaces de sostenerse tanto en soportes impresos y físicos como en entornos digitales interactivos.",
      puntos: [
        "Concepto rector, naming y narrativa verbal",
        "Símbolos heráldicos, monogramas y sistemas tipográficos",
        "Manuales de estilo y guías de dirección de arte"
      ]
    },
    {
      kanji: "網",
      titulo: "Experiencias Web",
      subtitulo: "Arquitectura digital a medida",
      descripcion: "Diseñamos y programamos sitios de alto impacto visual con código limpio, carga instantánea, accesibilidad cuidada y microinteracciones precisas.",
      puntos: [
        "Sitios institucionales, portafolios y lanzamientos de producto",
        "Animación coreografiada en CSS y JavaScript sin dependencias",
        "Optimización responsiva y soporte completo de teclado y gestos"
      ]
    },
    {
      kanji: "書",
      titulo: "Edición y Narrativa",
      subtitulo: "Publicaciones físicas y digitales",
      descripcion: "Estructuramos contenido complejo —libros, dossieres, crónicas o archivos históricos— en recorridos claros y memorables.",
      puntos: [
        "Maquetación de catálogos, libros de arte y dossieres",
        "Sistemas de lectura interactiva por capítulos o estancias",
        "Curaduría visual e ilustración geométrica"
      ]
    },
    {
      kanji: "策",
      titulo: "Consultoría Creativa",
      subtitulo: "Acompañamiento estratégico",
      descripcion: "Trabajamos junto a fundadores, estudios e instituciones para afinar el posicionamiento y la coherencia estética de cada lanzamiento.",
      puntos: [
        "Auditoría de marca y experiencia de usuario",
        "Prototipado rápido de conceptos visuales",
        "Supervisión de producción técnica y artística"
      ]
    }
  ];

  /* ---------- 5. Contenido de Estancia IV: Portal / Contacto (門) ---------- */
  K.portal = {
    kicker: "Estancia IV · Contacto y Acceso",
    titulo: "Cruza la puerta del estudio",
    texto: "Disponible para nuevos proyectos, colaboraciones editoriales y dirección creativa. Utiliza el portal del Umbral para detallar tu encargo o acceder a tu espacio de seguimiento.",
    canales: [
      { etiqueta: "Correo directo", valor: "hola@tudominio.com", href: "mailto:hola@tudominio.com" },
      { etiqueta: "Ubicación y huso", valor: "Kioto · Madrid · Remoto internacional", href: "" },
      { etiqueta: "Disponibilidad", valor: "Agenda abierta · Próximo trimestre", href: "" }
    ]
  };

  /* Helper para aplicar imagen real o arte generativo CSS a una obra */
  K.aplicarArteObra = function (el, idx) {
    for (var n = 1; n <= 4; n++) el.classList.remove("obra-arte--" + n);
    el.classList.add("obra-arte--" + ((idx % 4) + 1));
    var img = K.obras[idx] && K.obras[idx].imagen;
    if (img) {
      el.style.backgroundImage = 'url("' + img + '")';
    } else {
      el.style.backgroundImage = "";
    }
  };
})(window.Kuroboshi);
