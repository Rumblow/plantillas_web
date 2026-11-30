/* ==========================================================
   galeria.js — galería horizontal y detalle de obra
   ========================================================== */

(function (P) {
  var raiz = document.documentElement;
  function $(id) { return document.getElementById(id); }

  var principal = $("principal"), disco = $("disco"), actos = $("actos"), accesoEnlace = $("acceso-enlace");
  var galeria = $("galeria"), pista = $("pista"), cerrarBtn = $("cerrar");
  var galControles = $("gal-controles"), galAnt = $("gal-ant"), galSig = $("gal-sig"), galContador = $("gal-contador");
  var detalle = $("detalle"), dVista = $("det-vista"), dCuerpo = $("det-cuerpo");
  var dMeta = $("det-meta"), dTitulo = $("det-titulo"), dDesc = $("det-desc");
  var dHerr = $("det-herr"), dCta = $("det-cta"), dEnlace = $("det-enlace"), dContador = $("det-contador");

  var galeriaAbierta = false, enTransicion = false, origenFoco = null, scrollAlAbrir = 0;
  var detalleAbierto = false, detalleIdx = 0, temporizadorDetalle = null, temporizadorAbrir = null;
  var arrastrando = false, fueArrastre = false, inicioX = 0, scrollInicial = 0;

  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function offsetTarjeta(i) {
    if (!pista.children[i]) return 0;
    return pista.children[i].offsetLeft - pista.children[0].offsetLeft;
  }

  // ---------- Tarjetas ----------
  P.obras.forEach(function (obra, i) {
    var tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";
    tarjeta.tabIndex = 0;
    tarjeta.setAttribute("role", "button");
    tarjeta.setAttribute("aria-label", "Ver detalle de " + obra.titulo);

    var vista = document.createElement("div");
    vista.className = "tarjeta__vista";
    P.aplicarVista(vista, i);

    var num = document.createElement("span");
    num.className = "tarjeta__num";
    num.setAttribute("aria-hidden", "true");
    num.textContent = pad(i + 1);
    vista.appendChild(num);

    var pie = document.createElement("div");
    pie.className = "tarjeta__pie";
    var h3 = document.createElement("h3"); h3.textContent = obra.titulo;
    var p = document.createElement("p"); p.textContent = obra.rol + " · " + obra.anio;
    pie.appendChild(h3); pie.appendChild(p);

    tarjeta.appendChild(vista); tarjeta.appendChild(pie);
    tarjeta.addEventListener("click", function () {
      if (fueArrastre) return;
      abrirDetalle(i, tarjeta);
    });
    tarjeta.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirDetalle(i, tarjeta); }
    });
    pista.appendChild(tarjeta);
  });

  // ---------- Contador y desplazamiento de la pista ----------
  function indiceVisiblePista() {
    if (!pista.children.length) return 0;
    var mejor = 0, mejorDist = Infinity;
    var base = pista.children[0].offsetLeft;
    var actualScroll = pista.scrollLeft;
    for (var i = 0; i < pista.children.length; i++) {
      var d = Math.abs((pista.children[i].offsetLeft - base) - actualScroll);
      if (d < mejorDist) { mejorDist = d; mejor = i; }
    }
    return mejor;
  }

  function actualizarContadorGaleria() {
    if (!galContador) return;
    var idx = indiceVisiblePista();
    galContador.textContent = pad(idx + 1) + " / " + pad(P.obras.length);
  }

  function desplazarPistaPor(pasoTarjetas) {
    var actual = indiceVisiblePista();
    var destino = Math.max(0, Math.min(P.obras.length - 1, actual + pasoTarjetas));
    pista.scrollTo({ left: offsetTarjeta(destino), behavior: P.reducido ? "auto" : "smooth" });
  }

  pista.addEventListener("scroll", actualizarContadorGaleria, { passive: true });
  if (galAnt) galAnt.addEventListener("click", function () { desplazarPistaPor(-1); });
  if (galSig) galSig.addEventListener("click", function () { desplazarPistaPor(1); });

  // ---------- Galería: el arco gira ----------
  function calcularMedidas() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var W = Math.min(.96 * vw, 1.12 * vh, 1040);            // mismo cálculo que --W
    var refScroll = galeriaAbierta ? scrollAlAbrir : window.scrollY;
    raiz.style.setProperty("--s", Math.min(1.4, .9 * vh / W).toFixed(3));
    raiz.style.setProperty("--arriba", (.03 * vh - refScroll).toFixed(1) + "px");
  }

  function bloquearFondo(valor) {
    principal.inert = valor;
    disco.inert = valor;
    actos.inert = valor;
    if (accesoEnlace) accesoEnlace.inert = valor;
  }

  function abrirGaleria(indice, origen) {
    if (galeriaAbierta || enTransicion) return;
    galeriaAbierta = true; enTransicion = true; origenFoco = origen;
    scrollAlAbrir = window.scrollY;

    calcularMedidas();
    galeria.setAttribute("aria-hidden", "false");
    raiz.classList.add("galeria-abierta");
    bloquearFondo(true);
    galeria.classList.add("activa");

    pista.scrollLeft = offsetTarjeta(indice);   // aún invisible: sin animación
    actualizarContadorGaleria();

    void galeria.offsetWidth;
    requestAnimationFrame(function () { galeria.classList.add("abierta"); });
    clearTimeout(temporizadorAbrir);
    temporizadorAbrir = setTimeout(function () {
      enTransicion = false;
      cerrarBtn.focus();
    }, P.reducido ? 0 : 1850);
  }

  function cerrarGaleria() {
    if (!galeriaAbierta || detalleAbierto) return;
    clearTimeout(temporizadorAbrir);
    galeriaAbierta = false; enTransicion = true;
    galeria.classList.remove("abierta");

    setTimeout(function () {
      galeria.classList.remove("activa");
      galeria.setAttribute("aria-hidden", "true");
      raiz.classList.remove("galeria-abierta");
      bloquearFondo(false);
      enTransicion = false;
      if (origenFoco) origenFoco.focus();
    }, P.reducido ? 0 : 1650);
  }

  // ---------- Detalle de obra ----------
  function pintarDetalle(i) {
    var o = P.obras[i];
    detalleIdx = i;
    P.aplicarVista(dVista, i);
    dMeta.textContent = o.rol + " · " + o.anio;
    dTitulo.textContent = o.titulo;
    dDesc.textContent = o.descripcion;
    dHerr.textContent = "";
    o.herramientas.forEach(function (h) {
      var li = document.createElement("li"); li.textContent = h; dHerr.appendChild(li);
    });
    if (dCta && dEnlace) {
      if (o.enlace) {
        dEnlace.href = o.enlace;
        dCta.hidden = false;
      } else {
        dCta.hidden = true;
      }
    }
    dContador.textContent = pad(i + 1) + " / " + pad(P.obras.length);
  }

  function abrirDetalle(i) {
    if (!galeriaAbierta || enTransicion || detalleAbierto) return;
    detalleAbierto = true;
    pintarDetalle(i);
    galeria.classList.add("detalle-abierto");
    detalle.setAttribute("aria-hidden", "false");
    detalle.classList.add("activo");
    pista.inert = true;
    cerrarBtn.inert = true;
    if (galControles) galControles.inert = true;
    $("det-cerrar").focus();
  }

  function cerrarDetalle() {
    if (!detalleAbierto) return;
    detalleAbierto = false;
    pista.scrollLeft = offsetTarjeta(detalleIdx);   // la galería queda en la última obra vista
    actualizarContadorGaleria();
    galeria.classList.remove("detalle-abierto");
    detalle.classList.remove("activo");
    detalle.setAttribute("aria-hidden", "true");
    pista.inert = false;
    cerrarBtn.inert = false;
    if (galControles) galControles.inert = false;
    pista.children[detalleIdx].focus({ preventScroll: true });
  }

  function navegarDetalle(paso) {
    var n = P.obras.length, destino = (detalleIdx + paso + n) % n;
    dVista.classList.add("cambiando"); dCuerpo.classList.add("cambiando");
    clearTimeout(temporizadorDetalle);
    temporizadorDetalle = setTimeout(function () {
      pintarDetalle(destino);
      dVista.classList.remove("cambiando"); dCuerpo.classList.remove("cambiando");
    }, P.reducido ? 0 : 320);
  }

  // ---------- Eventos ----------
  cerrarBtn.addEventListener("click", cerrarGaleria);
  $("det-cerrar").addEventListener("click", cerrarDetalle);
  $("det-ant").addEventListener("click", function () { navegarDetalle(-1); });
  $("det-sig").addEventListener("click", function () { navegarDetalle(1); });

  document.addEventListener("keydown", function (e) {
    if (!galeriaAbierta) return;
    if (e.key === "Escape") { detalleAbierto ? cerrarDetalle() : cerrarGaleria(); return; }
    if (detalleAbierto) {
      if (e.key === "ArrowRight") navegarDetalle(1);
      if (e.key === "ArrowLeft") navegarDetalle(-1);
      return;
    }
    if (e.key === "ArrowRight") { e.preventDefault(); desplazarPistaPor(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); desplazarPistaPor(-1); }
  });

  // Rueda del mouse: desplazamiento horizontal fluido sin pelear con scroll-snap
  var ruedaTimer = null;
  pista.addEventListener("wheel", function (e) {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      pista.classList.add("arrastrando");
      pista.scrollLeft += e.deltaY;
      clearTimeout(ruedaTimer);
      ruedaTimer = setTimeout(function () {
        pista.classList.remove("arrastrando");
      }, 180);
    }
  }, { passive: false });

  // Arrastrar con el mouse (drag-to-scroll) en la pista
  pista.addEventListener("mousedown", function (e) {
    if (e.button !== 0) return;
    arrastrando = true;
    fueArrastre = false;
    inicioX = e.clientX;
    scrollInicial = pista.scrollLeft;
    pista.classList.add("arrastrando");
  });
  window.addEventListener("mousemove", function (e) {
    if (!arrastrando) return;
    var dx = e.clientX - inicioX;
    if (Math.abs(dx) > 6) fueArrastre = true;
    pista.scrollLeft = scrollInicial - dx;
  });
  window.addEventListener("mouseup", function () {
    if (!arrastrando) return;
    arrastrando = false;
    pista.classList.remove("arrastrando");
    setTimeout(function () { fueArrastre = false; }, 50);
  });

  // Gestos táctiles (swipe) en la vista de detalle
  var touchX = 0, touchY = 0;
  detalle.addEventListener("touchstart", function (e) {
    if (e.touches.length === 1) {
      touchX = e.touches[0].clientX;
      touchY = e.touches[0].clientY;
    }
  }, { passive: true });
  detalle.addEventListener("touchend", function (e) {
    if (!detalleAbierto || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      navegarDetalle(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  window.addEventListener("resize", function () {
    calcularMedidas();
    if (galeriaAbierta) {
      pista.scrollLeft = offsetTarjeta(detalleAbierto ? detalleIdx : indiceVisiblePista());
    }
  });
  calcularMedidas();

  P.abrirGaleria = abrirGaleria;
})(window.Portafolio);
