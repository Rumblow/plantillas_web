/* ==========================================================
   main.js — motor de navegación entre estancias, giro de la
   estrella, anillo astrolábico, velo inicial y rutas hash
   ========================================================== */

(function (K) {
  var T = K.estancias;
  var L = T.length;
  var $ = function (id) { return document.getElementById(id); };

  var star = $("star");
  var orbit = $("orbit");
  var ttl = $("ttl");
  var track = $("track");
  var idxEl = $("idx");
  var banner = $("banner");
  var velo = $("velo-entrada");
  var btnVelo = $("entrar-santuario");

  var DUR = K.reducido ? 10 : 1500;
  var idx = 0;
  var busy = false;
  var lastEnd = 0;
  var size = 0;

  /* ---------- Renderizado dinámico de paneles e índice ---------- */
  track.innerHTML = T.map(function (o, i) {
    var num = String(i + 1).padStart(2, "0") + " / " + String(L).padStart(2, "0");
    return (
      '<section class="panel ' + (i % 2 ? "l" : "r") + '" data-panel="' + i + '" aria-label="' + o.l + '">' +
        '<div class="kj" aria-hidden="true">' + o.b + "<small>" + o.jp + "</small></div>" +
        '<div class="txt">' +
          '<div class="no">' + num + "</div>" +
          '<div class="rule"></div>' +
          "<p>" + o.p + "</p>" +
          '<div class="panel-acciones">' +
            '<button type="button" class="btn-ceremonial" data-abrir-estancia="' + i + '">' +
              '<span class="kj-mini">' + o.b + "</span>" +
              "<span>" + o.cta + "</span>" +
            "</button>" +
            '<button type="button" class="hanko" data-abrir-estancia="' + i + '" aria-label="Abrir sello de ' + o.l + '">' + o.b + "</button>" +
          "</div>" +
        "</div>" +
      "</section>"
    );
  }).join("");

  idxEl.innerHTML = T.map(function (o, i) {
    return (
      '<li><button type="button" data-i="' + i + '">' +
        '<span class="k">' + o.b + "</span>" +
        '<span class="l">' + o.l + "</span>" +
      "</button></li>"
    );
  }).join("");

  var paneles = Array.prototype.slice.call(track.querySelectorAll(".panel"));
  var botonesIdx = Array.prototype.slice.call(idxEl.querySelectorAll("button"));

  function actualizarInertPaneles() {
    paneles.forEach(function (panel, j) {
      panel.inert = (j !== idx) || Boolean(K.modalAbierto);
    });
  }

  function setTitle(i) {
    var o = T[i];
    $("k").textContent = o.k;
    $("t").textContent = o.t;
    $("s").textContent = o.s;
    $("cnt").textContent = String(i + 1).padStart(2, "0") + " / " + String(L).padStart(2, "0");
  }

  function mark() {
    botonesIdx.forEach(function (b, j) {
      b.classList.toggle("on", j === idx);
      if (j === idx) b.setAttribute("aria-current", "step");
      else b.removeAttribute("aria-current");
    });
    $("bar").style.width = ((idx + 1) / L * 100) + "%";
    if (banner) banner.style.setProperty("--idx", String(idx));
    if (orbit) orbit.style.transform = "rotate(" + (idx * 90) + "deg)";
    actualizarInertPaneles();
  }

  function applyScale(c) {
    star.style.transform = "scaleX(" + c + ")";
    ttl.style.transform = "translate(-50%, -50%) scaleX(" + c + ")";
  }

  function layout() {
    var W = window.innerWidth;
    var H = window.innerHeight;
    size = W <= 820 ? Math.min(H * 0.52, W * 0.86) : Math.min(H * 0.78, W * 0.54);
    var top = W <= 820 ? H * 0.37 : H / 2;
    star.style.top = top + "px";
    if (orbit) orbit.style.top = (top + 0.043 * size) + "px";
    ttl.style.top = (top + 0.043 * size) + "px";
  }

  function ease(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function actualizarHash(id) {
    var nuevoHash = "#" + id;
    if (location.hash !== nuevoHash && history.replaceState) {
      history.replaceState(null, "", nuevoHash);
    }
  }

  function go(i, opciones) {
    var opts = opciones || {};
    if (busy || i === idx || i < 0 || i >= L) return;
    if (K.modalAbierto && !opts.forzar) return;

    if (opts.instantaneo || K.reducido) {
      idx = i;
      track.style.transition = "none";
      track.style.transform = "translateX(" + (-idx * 100) + "vw)";
      void track.offsetWidth;
      track.style.transition = "";
      setTitle(idx);
      mark();
      applyScale(1);
      if (!opts.sinHash) actualizarHash(T[idx].id);
      return;
    }

    busy = true;
    idx = i;
    mark();
    if (!opts.sinHash) actualizarHash(T[idx].id);
    track.style.transform = "translateX(" + (-idx * 100) + "vw)";

    var t0 = performance.now();
    var swapped = false;
    (function step(now) {
      var t = Math.min(1, (now - t0) / DUR);
      var e = ease(t);
      applyScale(Math.max(0.002, Math.abs(Math.cos(Math.PI * e))));
      if (!swapped && t >= 0.5) {
        swapped = true;
        setTitle(idx);
      }
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        applyScale(1);
        busy = false;
        lastEnd = performance.now();
      }
    })(t0);
  }

  function next() { go(idx + 1 >= L ? 0 : idx + 1); }
  function prev() { go(idx - 1 < 0 ? L - 1 : idx - 1); }

  function indicePorHash() {
    var limpio = (location.hash || "").replace(/^#/, "").toLowerCase();
    if (!limpio) return -1;
    for (var i = 0; i < L; i++) {
      if (T[i].id === limpio) return i;
    }
    return -1;
  }

  /* ---------- Eventos de navegación ---------- */
  star.addEventListener("click", function () {
    if (!K.modalAbierto) next();
  });

  idxEl.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (b) go(Number(b.dataset.i));
  });

  track.addEventListener("click", function (e) {
    var disparador = e.target.closest("[data-abrir-estancia]");
    if (disparador && K.abrirEstancia) {
      K.abrirEstancia(Number(disparador.getAttribute("data-abrir-estancia")), disparador);
    }
  });

  window.addEventListener("keydown", function (e) {
    if (K.modalAbierto || (velo && !velo.classList.contains("abierto"))) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
    if (e.key === "Enter" && document.activeElement === star && K.abrirEstancia) {
      K.abrirEstancia(idx, star);
    }
  });

  window.addEventListener("wheel", function (e) {
    if (K.modalAbierto || (velo && !velo.classList.contains("abierto"))) return;
    if (busy || performance.now() - lastEnd < 450) return;
    var d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(d) < 20) return;
    if (d > 0) go(idx + 1);
    else go(idx - 1);
  }, { passive: true });

  var sx = 0, sy = 0;
  window.addEventListener("touchstart", function (e) {
    if (K.modalAbierto) return;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener("touchend", function (e) {
    if (K.modalAbierto || (velo && !velo.classList.contains("abierto"))) return;
    var dx = e.changedTouches[0].clientX - sx;
    var dy = e.changedTouches[0].clientY - sy;
    var d = Math.abs(dx) > Math.abs(dy) ? dx : dy;
    if (Math.abs(d) > 50) {
      if (d < 0) go(idx + 1);
      else go(idx - 1);
    }
  }, { passive: true });

  window.addEventListener("hashchange", function () {
    var destino = indicePorHash();
    if (destino >= 0 && destino !== idx) {
      go(destino, { sinHash: true });
    }
  });

  /* ---------- Velo ritual de entrada ---------- */
  function retirarVelo(inmediato) {
    if (!velo) return;
    velo.classList.add("abierto");
    setTimeout(function () {
      if (velo && velo.parentNode) velo.parentNode.removeChild(velo);
      velo = null;
    }, inmediato ? 0 : 1150);
  }

  var hashInicial = indicePorHash();
  layout();
  window.addEventListener("resize", layout);

  if (hashInicial > 0) {
    idx = hashInicial;
    track.style.transition = "none";
    track.style.transform = "translateX(" + (-idx * 100) + "vw)";
    void track.offsetWidth;
    track.style.transition = "";
  }

  setTitle(idx);
  mark();
  applyScale(1);

  /* Si entra con hash específico o movimiento reducido, saltar el velo */
  if (K.reducido || hashInicial >= 0) {
    retirarVelo(true);
  } else if (btnVelo) {
    btnVelo.focus();
    btnVelo.addEventListener("click", function () {
      retirarVelo(false);
    }, { once: true });
  }

  /* API pública para estancias.js */
  K.irAEstancia = function (i, forzar) {
    go(i, { forzar: Boolean(forzar) });
  };
  K.obtenerIndiceActual = function () { return idx; };
  K.sincronizarInert = actualizarInertPaneles;
})(window.Kuroboshi);
