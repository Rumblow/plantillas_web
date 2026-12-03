/* ==========================================================
   estancias.js — gestor de las salas interiores desplegables
   (Manifiesto, Catálogo de Obras + Detalle, Tanzaku y Portal)
   ========================================================== */

(function (K) {
  var overlay = document.getElementById("estancia-overlay");
  if (!overlay) return;

  var selloEl = document.getElementById("modal-sello");
  var kickerEl = document.getElementById("modal-kicker");
  var tituloEl = document.getElementById("modal-titulo");
  var cuerpoEl = document.getElementById("modal-cuerpo");
  var pieInfoEl = document.getElementById("modal-pie-info");
  var cerrarBtn = document.getElementById("modal-cerrar");
  var prevEstBtn = document.getElementById("modal-est-prev");
  var nextEstBtn = document.getElementById("modal-est-next");
  var headerEl = document.querySelector(".site-header");
  var bannerEl = document.getElementById("banner");

  var estanciaActiva = 0;
  var origenFoco = null;
  var disciplinaActiva = 0;
  var obraDetalleIdx = -1;

  function esc(str) {
    var d = document.createElement("div");
    d.textContent = str || "";
    return d.innerHTML;
  }

  function bloquearFondo(activo) {
    K.modalAbierto = activo;
    document.body.classList.toggle("modal-abierto", activo);
    if (headerEl) headerEl.inert = activo;
    if (bannerEl) bannerEl.inert = activo;
    if (K.sincronizarInert) K.sincronizarInert();
  }

  /* ---------- Renderizadores por tipo de estancia ---------- */
  function renderManifiesto() {
    var m = K.manifiesto;
    kickerEl.textContent = m.kicker;
    tituloEl.textContent = m.titulo;
    cuerpoEl.innerHTML =
      '<blockquote class="manifiesto-cita">' + esc(m.cita) + "</blockquote>" +
      '<p class="manifiesto-texto">' + esc(m.texto) + "</p>" +
      '<div class="pilares-grid">' +
        m.pilares.map(function (p) {
          return (
            '<article class="tarjeta-lacada pilar-card">' +
              '<span class="pilar-kj" aria-hidden="true">' + esc(p.kanji) + "</span>" +
              "<h3>" + esc(p.titulo) + "</h3>" +
              "<p>" + esc(p.texto) + "</p>" +
            "</article>"
          );
        }).join("") +
      "</div>";
  }

  function renderObras() {
    obraDetalleIdx = -1;
    kickerEl.textContent = "Estancia II · Archivo seleccionado";
    tituloEl.textContent = "Obras en la noche";

    cuerpoEl.innerHTML =
      '<div class="obras-grid">' +
        K.obras.map(function (o, i) {
          return (
            '<button type="button" class="tarjeta-lacada obra-card" data-obra="' + i + '">' +
              '<div class="obra-arte" data-arte="' + i + '">' +
                '<span class="obra-sello">' + esc(o.sello) + "</span>" +
              "</div>" +
              '<div class="obra-info">' +
                '<span class="obra-meta">' + esc(o.categoria) + " · " + esc(o.anio) + "</span>" +
                "<h3>" + esc(o.titulo) + "</h3>" +
                "<p>" + esc(o.resumen) + "</p>" +
                '<span class="obra-ver">Inspeccionar pieza →</span>' +
              "</div>" +
            "</button>"
          );
        }).join("") +
      "</div>";

    Array.prototype.forEach.call(cuerpoEl.querySelectorAll("[data-arte]"), function (el) {
      K.aplicarArteObra(el, Number(el.getAttribute("data-arte")));
    });
  }

  function renderDetalleObra(i) {
    var total = K.obras.length;
    obraDetalleIdx = (i + total) % total;
    var o = K.obras[obraDetalleIdx];

    kickerEl.textContent = o.sello + " · " + o.categoria + " (" + o.anio + ")";
    tituloEl.textContent = o.titulo;

    var ctaExterno = o.enlace
      ? '<a class="btn-ceremonial" href="' + esc(o.enlace) + '" target="_blank" rel="noopener"><span class="kj-mini">外</span><span>Visitar proyecto ↗</span></a>'
      : "";

    cuerpoEl.innerHTML =
      '<button type="button" class="obra-detalle-volver" id="volver-catalogo">← Volver al archivo de obras</button>' +
      '<div class="obra-detalle">' +
        '<div class="obra-detalle-vista" id="detalle-arte"><span class="obra-sello">' + esc(o.sello) + "</span></div>" +
        "<div>" +
          "<h3>" + esc(o.titulo) + "</h3>" +
          '<p class="obra-detalle-desc">' + esc(o.descripcion) + "</p>" +
          '<ul class="etiquetas-lista">' +
            o.etiquetas.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") +
          "</ul>" +
          '<div class="obra-detalle-acciones">' +
            ctaExterno +
            '<button type="button" class="btn-ceremonial" id="obra-ant"><span>← Anterior</span></button>' +
            '<button type="button" class="btn-ceremonial" id="obra-sig"><span>Siguiente →</span></button>' +
          "</div>" +
        "</div>" +
      "</div>";

    K.aplicarArteObra(document.getElementById("detalle-arte"), obraDetalleIdx);
    document.getElementById("volver-catalogo").addEventListener("click", function () {
      renderObras();
      var btnObra = cuerpoEl.querySelector('[data-obra="' + obraDetalleIdx + '"]');
      if (btnObra) btnObra.focus();
    });
    document.getElementById("obra-ant").addEventListener("click", function () { renderDetalleObra(obraDetalleIdx - 1); });
    document.getElementById("obra-sig").addEventListener("click", function () { renderDetalleObra(obraDetalleIdx + 1); });
  }

  function renderDisciplinas() {
    kickerEl.textContent = "Estancia III · Capacidades y método";
    tituloEl.textContent = "Tablillas de oficio";

    var d = K.disciplinas[disciplinaActiva] || K.disciplinas[0];
    cuerpoEl.innerHTML =
      '<div class="tanzaku-layout">' +
        '<div class="tanzaku-lista" role="tablist" aria-label="Disciplinas">' +
          K.disciplinas.map(function (item, idx) {
            var sel = idx === disciplinaActiva ? "true" : "false";
            return (
              '<button type="button" role="tab" class="tarjeta-lacada tanzaku-item" aria-selected="' + sel + '" data-disc="' + idx + '">' +
                '<span class="kj-sello" aria-hidden="true">' + esc(item.kanji) + "</span>" +
                "<span><strong>" + esc(item.titulo) + "</strong><small>" + esc(item.subtitulo) + "</small></span>" +
              "</button>"
            );
          }).join("") +
        "</div>" +
        '<div class="tarjeta-lacada tanzaku-panel" role="tabpanel">' +
          '<span class="kicker">Disciplina ' + String(disciplinaActiva + 1).padStart(2, "0") + "</span>" +
          "<h3>" + esc(d.titulo) + "</h3>" +
          "<p>" + esc(d.descripcion) + "</p>" +
          '<ul class="tanzaku-puntos">' +
            d.puntos.map(function (pt) { return "<li>" + esc(pt) + "</li>"; }).join("") +
          "</ul>" +
        "</div>" +
      "</div>";
  }

  function renderPortal() {
    var p = K.portal;
    kickerEl.textContent = p.kicker;
    tituloEl.textContent = p.titulo;

    cuerpoEl.innerHTML =
      '<div class="umbral-resumen">' +
        "<div>" +
          "<p>" + esc(p.texto) + "</p>" +
          '<div class="umbral-ctas">' +
            '<a class="btn-ceremonial" href="umbral.html"><span class="kj-mini">門</span><span>Iniciar encargo o mensaje</span></a>' +
            '<a class="btn-ceremonial" href="umbral.html#acceso"><span class="kj-mini">鍵</span><span>Acceso privado</span></a>' +
          "</div>" +
        "</div>" +
        '<ul class="tarjeta-lacada canales-lista">' +
          p.canales.map(function (c) {
            var contenido = c.href
              ? '<a href="' + esc(c.href) + '">' + esc(c.valor) + "</a>"
              : "<strong>" + esc(c.valor) + "</strong>";
            return "<li><span>" + esc(c.etiqueta) + "</span>" + contenido + "</li>";
          }).join("") +
        "</ul>" +
      "</div>";
  }

  function pintarEstancia(i) {
    estanciaActiva = (i + K.estancias.length) % K.estancias.length;
    var est = K.estancias[estanciaActiva];
    selloEl.textContent = est.b;
    pieInfoEl.textContent = String(estanciaActiva + 1).padStart(2, "0") + " / " + String(K.estancias.length).padStart(2, "0") + " · " + est.l + " (" + est.jp + ")";
    cuerpoEl.scrollTop = 0;

    if (est.tipo === "manifiesto") renderManifiesto();
    else if (est.tipo === "obras") renderObras();
    else if (est.tipo === "disciplinas") renderDisciplinas();
    else renderPortal();
  }

  /* ---------- Apertura y cierre ---------- */
  function abrirEstancia(i, disparador) {
    origenFoco = disparador || document.activeElement;
    pintarEstancia(i);
    overlay.setAttribute("aria-hidden", "false");
    overlay.classList.add("activo");
    bloquearFondo(true);
    cerrarBtn.focus();
  }

  function cerrarEstancia() {
    if (!K.modalAbierto) return;
    overlay.classList.remove("activo");
    overlay.setAttribute("aria-hidden", "true");
    bloquearFondo(false);
    obraDetalleIdx = -1;
    if (origenFoco && typeof origenFoco.focus === "function") {
      origenFoco.focus();
    }
  }

  function cambiarEstanciaDesdeModal(paso) {
    var destino = (estanciaActiva + paso + K.estancias.length) % K.estancias.length;
    if (K.irAEstancia) K.irAEstancia(destino, true);
    pintarEstancia(destino);
  }

  /* ---------- Delegación de eventos en el modal ---------- */
  cuerpoEl.addEventListener("click", function (e) {
    var btnObra = e.target.closest("[data-obra]");
    if (btnObra) {
      renderDetalleObra(Number(btnObra.getAttribute("data-obra")));
      return;
    }
    var btnDisc = e.target.closest("[data-disc]");
    if (btnDisc) {
      disciplinaActiva = Number(btnDisc.getAttribute("data-disc"));
      renderDisciplinas();
      var nuevoBtn = cuerpoEl.querySelector('[data-disc="' + disciplinaActiva + '"]');
      if (nuevoBtn) nuevoBtn.focus();
    }
  });

  cerrarBtn.addEventListener("click", cerrarEstancia);
  prevEstBtn.addEventListener("click", function () { cambiarEstanciaDesdeModal(-1); });
  nextEstBtn.addEventListener("click", function () { cambiarEstanciaDesdeModal(1); });

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) cerrarEstancia();
  });

  window.addEventListener("keydown", function (e) {
    if (!K.modalAbierto) return;
    if (e.key === "Escape") {
      if (obraDetalleIdx >= 0) {
        var idxPrevio = obraDetalleIdx;
        renderObras();
        var tarjeta = cuerpoEl.querySelector('[data-obra="' + idxPrevio + '"]');
        if (tarjeta) tarjeta.focus();
      } else {
        cerrarEstancia();
      }
    } else if (obraDetalleIdx >= 0 && e.key === "ArrowRight") {
      renderDetalleObra(obraDetalleIdx + 1);
    } else if (obraDetalleIdx >= 0 && e.key === "ArrowLeft") {
      renderDetalleObra(obraDetalleIdx - 1);
    }
  });

  K.abrirEstancia = abrirEstancia;
  K.cerrarEstancia = cerrarEstancia;
})(window.Kuroboshi);
