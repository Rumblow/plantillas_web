/* ==========================================================
   datos.js — TODO el contenido editable vive aquí
   ========================================================== */

window.Portafolio = window.Portafolio || {};

(function (P) {
  P.reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Paradas del recorrido (cada una es un "acto")
  P.paradas = [
    { acto: "I",   titulo: "Portafolio", subtitulo: "Desciende" },
    { acto: "II",  titulo: "Obras",      subtitulo: "Una selección de trabajos" },
    { acto: "III", titulo: "Sobre mí",   subtitulo: "" },   // su texto está en index.html
    { acto: "IV",  titulo: "Contacto",   subtitulo: "" }    // sus enlaces están en index.html
  ];

  // Obras. "imagen" y "enlace" son opcionales: si dejas "imagen" vacía se usa una vista provisional.
  // Ejemplo: imagen: "img/umbral.jpg", enlace: "https://..."
  P.obras = [
    {
      titulo: "Umbral", rol: "Dirección de arte", anio: "2026", imagen: "", enlace: "",
      descripcion: "Una puerta que nunca termina de abrirse. Explora la frontera entre la luz y la sombra a través de una serie de composiciones en rojo y negro.",
      herramientas: ["Photoshop", "Cinema 4D", "Fotografía"]
    },
    {
      titulo: "Vigilia", rol: "Fotografía", anio: "2025", imagen: "", enlace: "",
      descripcion: "Retratos nocturnos tomados con una sola fuente de luz. Cada imagen espera algo que no llega.",
      herramientas: ["Cámara análoga", "Lightroom"]
    },
    {
      titulo: "Cenizas", rol: "Identidad visual", anio: "2025", imagen: "", enlace: "",
      descripcion: "Identidad completa para una compañía de teatro: logotipo, tipografía, cartelería y programa de mano.",
      herramientas: ["Illustrator", "InDesign"]
    },
    {
      titulo: "Telón", rol: "Diseño editorial", anio: "2024", imagen: "", enlace: "",
      descripcion: "Libro de gran formato sobre escenografía contemporánea, impreso en tinta roja sobre papel negro.",
      herramientas: ["InDesign", "Serigrafía"]
    },
    {
      titulo: "Eclipse", rol: "Instalación", anio: "2024", imagen: "", enlace: "",
      descripcion: "Una sala a oscuras con un único disco de luz que cambia según el movimiento del público.",
      herramientas: ["TouchDesigner", "Proyección", "Sonido"]
    }
  ];

  // Aplica a un elemento la vista provisional (o la imagen real) de la obra i
  P.aplicarVista = function (el, i) {
    for (var k = 1; k <= 5; k++) el.classList.remove("vista-" + k);
    el.classList.add("vista-" + ((i % 5) + 1));
    var img = P.obras[i].imagen;
    el.style.backgroundImage = img ? 'url("' + img + '")' : "";
    el.style.backgroundSize = img ? "cover" : "";
    el.style.backgroundPosition = img ? "center" : "";
  };
})(window.Portafolio);