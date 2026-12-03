/* ==========================================================
   umbral.js — pestañas accesibles, visibilidad de clave y
   validación de formularios en umbral.html
   ========================================================== */

(function () {
  var $ = function (id) { return document.getElementById(id); };

  var tabEncargo = $("tab-encargo");
  var tabAcceso = $("tab-acceso");
  var vistaEncargo = $("vista-encargo");
  var vistaAcceso = $("vista-acceso");
  var formEncargo = $("form-encargo");
  var formAcceso = $("form-acceso");
  var estadoEncargo = $("estado-encargo");
  var estadoAcceso = $("estado-acceso");

  if (!tabEncargo || !tabAcceso) return;

  function activarPestana(modo, enfocar) {
    var esAcceso = modo === "acceso";
    tabEncargo.setAttribute("aria-selected", esAcceso ? "false" : "true");
    tabAcceso.setAttribute("aria-selected", esAcceso ? "true" : "false");
    vistaEncargo.hidden = esAcceso;
    vistaAcceso.hidden = !esAcceso;

    if (history.replaceState) {
      history.replaceState(null, "", esAcceso ? "#acceso" : location.pathname);
    }

    if (enfocar) {
      var objetivo = (esAcceso ? vistaAcceso : vistaEncargo).querySelector("input:not([type='radio']), textarea");
      if (objetivo) objetivo.focus();
    }
  }

  tabEncargo.addEventListener("click", function () { activarPestana("encargo", true); });
  tabAcceso.addEventListener("click", function () { activarPestana("acceso", true); });

  if (location.hash === "#acceso") {
    activarPestana("acceso", false);
  }

  /* ---------- Mostrar / Ocultar contraseña ---------- */
  document.querySelectorAll(".btn-ver").forEach(function (btn) {
    var input = btn.parentElement.querySelector("input");
    if (!input) return;
    input.setAttribute("data-con-ver", "true");
    btn.addEventListener("click", function () {
      var visible = input.type === "text";
      input.type = visible ? "password" : "text";
      btn.textContent = visible ? "Mostrar" : "Ocultar";
      btn.setAttribute("aria-label", visible ? "Mostrar contraseña" : "Ocultar contraseña");
      input.focus();
    });
  });

  /* ---------- Validación accesible ---------- */
  var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function marcarCampo(input, errId, mensaje) {
    var campo = input.closest(".campo");
    var err = $(errId);
    if (!campo || !err) return true;
    if (mensaje) {
      campo.classList.add("invalido");
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", errId);
      err.textContent = "◆ " + mensaje;
      return false;
    }
    campo.classList.remove("invalido");
    input.removeAttribute("aria-invalid");
    err.textContent = "";
    return true;
  }

  document.querySelectorAll(".campo input, .campo textarea").forEach(function (el) {
    el.addEventListener("input", function () {
      var campo = el.closest(".campo");
      if (campo && campo.classList.contains("invalido")) {
        var err = campo.querySelector(".campo-error");
        if (err) marcarCampo(el, err.id, "");
      }
    });
  });

  /* Envío de Encargo / Mensaje */
  formEncargo.addEventListener("submit", function (e) {
    e.preventDefault();
    estadoEncargo.hidden = true;

    var nombre = $("c-nombre");
    var correo = $("c-correo");
    var mensaje = $("c-mensaje");

    var okNombre = marcarCampo(nombre, "err-c-nombre", !nombre.value.trim() ? "Indica tu nombre o entidad." : "");
    var okCorreo = marcarCampo(
      correo,
      "err-c-correo",
      !correo.value.trim() ? "Indica un correo de respuesta." : (!regexCorreo.test(correo.value.trim()) ? "El formato del correo no es válido." : "")
    );
    var okMensaje = marcarCampo(
      mensaje,
      "err-c-mensaje",
      mensaje.value.trim().length < 10 ? "Describe brevemente tu proyecto o consulta (mínimo 10 caracteres)." : ""
    );

    if (!okNombre || !okCorreo || !okMensaje) {
      (!okNombre ? nombre : (!okCorreo ? correo : mensaje)).focus();
      return;
    }

    var prop = formEncargo.querySelector("input[name='proposito']:checked");
    var etiqueta = prop ? prop.value : "Consulta";
    estadoEncargo.textContent = "Sello registrado (" + etiqueta + "). Gracias, " + nombre.value.trim() + ": responderemos pronto a tu mensaje.";
    estadoEncargo.hidden = false;
    formEncargo.reset();
  });

  /* Recuperación simulada de clave */
  var btnOlvido = $("olvido-clave");
  if (btnOlvido) {
    btnOlvido.addEventListener("click", function () {
      var correo = $("a-correo");
      if (!correo.value.trim() || !regexCorreo.test(correo.value.trim())) {
        marcarCampo(correo, "err-a-correo", "Escribe primero tu correo arriba para enviarte la llave de acceso.");
        correo.focus();
        return;
      }
      marcarCampo(correo, "err-a-correo", "");
      estadoAcceso.textContent = "Si " + correo.value.trim() + " figura en el registro, recibirás instrucciones de restablecimiento.";
      estadoAcceso.hidden = false;
    });
  }

  /* Envío de Acceso privado */
  formAcceso.addEventListener("submit", function (e) {
    e.preventDefault();
    estadoAcceso.hidden = true;

    var correo = $("a-correo");
    var clave = $("a-clave");

    var okCorreo = marcarCampo(
      correo,
      "err-a-correo",
      !correo.value.trim() ? "Ingresa tu correo registrado." : (!regexCorreo.test(correo.value.trim()) ? "Ingresa un correo con formato válido." : "")
    );
    var okClave = marcarCampo(
      clave,
      "err-a-clave",
      clave.value.length < 6 ? "Ingresa tu llave de acceso (mínimo 6 caracteres)." : ""
    );

    if (!okCorreo || !okClave) {
      (!okCorreo ? correo : clave).focus();
      return;
    }

    estadoAcceso.textContent = "Credenciales verificadas. Abriendo el santuario…";
    estadoAcceso.hidden = false;
    setTimeout(function () {
      window.location.href = "index.html#noche";
    }, 900);
  });
})();
