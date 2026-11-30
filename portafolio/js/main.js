/* ==========================================================
   main.js — recorrido: títulos, actos y miniaturas
   ========================================================== */

(function (P) {
  var raiz = document.documentElement;
  var cuerpo = document.body;
  var disco = document.getElementById("disco");
  var texto = document.getElementById("texto");
  var titulo = document.getElementById("titulo");
  var subtitulo = document.getElementById("subtitulo");
  var miniaturas = document.getElementById("miniaturas");
  var obrasPanel = document.getElementById("obras-panel");
  var explorarBtn = document.getElementById("explorar-obras");
  var panelContacto = document.getElementById("panel-contacto");
  var actoNumero = document.getElementById("acto-numero");
  var contenedorMarcas = document.getElementById("marcas");

  var actual = 0, temporizador = null, pendiente = false, marcas = [];

  function limitar(v, min, max) { return Math.max(min, Math.min(max, v)); }
  function irA(i) { window.scrollTo({ top: i * window.innerHeight, behavior: P.reducido ? "auto" : "smooth" }); }
  function actualizarInertPaneles(idx) {
    if (obrasPanel) obrasPanel.inert = idx !== 1;
    if (panelContacto) panelContacto.inert = idx !== 3;
  }

  // ---------- Marcas de los actos ----------
  P.paradas.forEach(function (parada, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Ir al acto " + parada.acto + ": " + parada.titulo);
    b.addEventListener("click", function () { irA(i); });
    contenedorMarcas.appendChild(b);
    marcas.push(b);
  });
  function marcar() {
    marcas.forEach(function (b, i) { b.setAttribute("aria-current", i === actual ? "true" : "false"); });
  }

  // ---------- Miniaturas dentro del disco (parada "Obras") ----------
  P.obras.slice(0, 3).forEach(function (obra, i) {
    var mini = document.createElement("button");
    mini.type = "button";
    mini.className = "miniatura";
    P.aplicarVista(mini, i);
    mini.setAttribute("aria-label", "Ver obra: " + obra.titulo);
    mini.addEventListener("click", function (e) {
      e.stopPropagation();
      P.abrirGaleria(i, mini);
    });
    miniaturas.appendChild(mini);
  });

  if (explorarBtn) {
    explorarBtn.textContent = "Ver las " + P.obras.length + " obras →";
    explorarBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      P.abrirGaleria(0, explorarBtn);
    });
  }

  // ---------- Cambio de parada: fundido limpio ----------
  function cambiarParada(i) {
    if (i === actual) return;
    actual = i;
    cuerpo.dataset.parada = "";
    actualizarInertPaneles(-1);
    texto.classList.add("cambiando");
    actoNumero.classList.add("cambiando");
    marcar();
    clearTimeout(temporizador);
    temporizador = setTimeout(function () {
      titulo.textContent = P.paradas[actual].titulo;
      subtitulo.textContent = P.paradas[actual].subtitulo;
      actoNumero.textContent = P.paradas[actual].acto;
      texto.classList.remove("cambiando");
      actoNumero.classList.remove("cambiando");
      cuerpo.dataset.parada = String(actual);   // muestra el contenido de esta parada
      actualizarInertPaneles(actual);
    }, P.reducido ? 0 : 420);
  }

  function actualizar() {
    pendiente = false;
    var alto = window.innerHeight;
    var maximo = document.documentElement.scrollHeight - alto;
    var scroll = window.scrollY;
    raiz.style.setProperty("--p", maximo > 0 ? limitar(scroll / maximo, 0, 1).toFixed(3) : 0);
    cambiarParada(limitar(Math.round(scroll / alto), 0, P.paradas.length - 1));
  }
  function alScroll() {
    if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); }
  }

  window.addEventListener("scroll", alScroll, { passive: true });
  window.addEventListener("resize", alScroll);

  // Tocar el título, subtítulo o el disco vacío baja al siguiente acto
  titulo.addEventListener("click", function (e) {
    e.stopPropagation();
    irA((actual + 1) % P.paradas.length);
  });
  disco.addEventListener("click", function (e) {
    if (!e.target.closest("a, button")) {
      irA((actual + 1) % P.paradas.length);
    }
  });

  // ---------- Estado inicial ----------
  titulo.textContent = P.paradas[0].titulo;
  subtitulo.textContent = P.paradas[0].subtitulo;
  actoNumero.textContent = P.paradas[0].acto;
  cuerpo.dataset.parada = "0";
  actualizarInertPaneles(0);
  marcar();
  actualizar();
})(window.Portafolio);