/* ==========================================================
   entrada.js — pantalla inicial con un punto de luz
   Mientras no se toque, la escena espera en pausa.
   ========================================================== */

(function (P) {
  var raiz = document.documentElement;
  var entrada = document.getElementById("entrada");
  var boton = document.getElementById("entrar");
  var fondo = [
    document.getElementById("principal"),
    document.getElementById("disco"),
    document.getElementById("actos"),
    document.getElementById("acceso-enlace")
  ];

  function bloquear(valor) { fondo.forEach(function (el) { if (el) el.inert = valor; }); }

  // Siempre empezar arriba, aunque el navegador recuerde otra posición
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.scrollTo(0, 0);

  // Con movimiento reducido no hay entrada: la escena se muestra directamente
  if (!entrada || P.reducido) {
    if (entrada) entrada.remove();
    raiz.classList.remove("sin-entrar");
    return;
  }

  bloquear(true);
  boton.focus();

  boton.addEventListener("click", function () {
    entrada.classList.add("abre");              // la luz se expande y se disuelve
    raiz.classList.remove("sin-entrar");        // la escena comienza a aparecer
    setTimeout(function () {
      entrada.remove();
      bloquear(false);
      document.getElementById("titulo").focus({ preventScroll: true });
    }, 2000);
  }, { once: true });
})(window.Portafolio);