/* ==========================================================
   foco.js — resplandor que sigue al cursor (solo con mouse)
   Sigue al cursor con un retardo suave, sin rebotes.
   ========================================================== */

(function (P) {
  var foco = document.getElementById("foco");
  if (!foco || P.reducido || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var x = window.innerWidth / 2, y = window.innerHeight / 2, objetivoX = x, objetivoY = y, activo = false;

  function paso() {
    x += (objetivoX - x) * .12;
    y += (objetivoY - y) * .12;
    foco.style.setProperty("--mx", x.toFixed(1) + "px");
    foco.style.setProperty("--my", y.toFixed(1) + "px");
    if (Math.abs(objetivoX - x) > .3 || Math.abs(objetivoY - y) > .3) requestAnimationFrame(paso);
    else activo = false;
  }

  window.addEventListener("mousemove", function (e) {
    objetivoX = e.clientX; objetivoY = e.clientY;
    foco.classList.add("visible");
    if (!activo) { activo = true; requestAnimationFrame(paso); }
  }, { passive: true });

  document.addEventListener("mouseleave", function () { foco.classList.remove("visible"); });
})(window.Portafolio);