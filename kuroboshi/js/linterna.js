/* ==========================================================
   linterna.js — revela suavemente el patrón Seigaiha del fondo
   alrededor del puntero (solo en dispositivos con ratón)
   ========================================================== */

(function (K) {
  var linterna = document.getElementById("linterna");
  if (!linterna || K.reducido || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var x = window.innerWidth / 2;
  var y = window.innerHeight / 2;
  var objX = x;
  var objY = y;
  var animando = false;

  function paso() {
    x += (objX - x) * 0.14;
    y += (objY - y) * 0.14;
    linterna.style.setProperty("--mx", x.toFixed(1) + "px");
    linterna.style.setProperty("--my", y.toFixed(1) + "px");
    if (Math.abs(objX - x) > 0.4 || Math.abs(objY - y) > 0.4) {
      requestAnimationFrame(paso);
    } else {
      animando = false;
    }
  }

  window.addEventListener("mousemove", function (e) {
    objX = e.clientX;
    objY = e.clientY;
    linterna.classList.add("activa");
    if (!animando) {
      animando = true;
      requestAnimationFrame(paso);
    }
  }, { passive: true });

  document.addEventListener("mouseleave", function () {
    linterna.classList.remove("activa");
  });
})(window.Kuroboshi);
