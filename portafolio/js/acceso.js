/* ==========================================================
   acceso.js — conmutación de vistas, mostrar clave y validación
   ========================================================== */

(function () {
  function $(id) { return document.getElementById(id); }

  var tabEntrar = $("tab-entrar"), tabRegistro = $("tab-registro");
  var vistaEntrar = $("vista-entrar"), vistaRegistro = $("vista-registro");
  var formEntrar = $("form-entrar"), formRegistro = $("form-registro");
  var estadoEntrar = $("estado-entrar"), estadoRegistro = $("estado-registro");

  // ---------- Conmutador Entrar / Crear cuenta ----------
  function activarModo(modo, enfocar) {
    var esRegistro = modo === "registro";
    tabEntrar.setAttribute("aria-selected", esRegistro ? "false" : "true");
    tabRegistro.setAttribute("aria-selected", esRegistro ? "true" : "false");
    vistaEntrar.hidden = esRegistro;
    vistaRegistro.hidden = !esRegistro;

    if (enfocar) {
      var primerInput = (esRegistro ? vistaRegistro : vistaEntrar).querySelector("input:not([type='radio'])");
      if (primerInput) primerInput.focus();
    }
  }

  tabEntrar.addEventListener("click", function () { activarModo("entrar", true); });
  tabRegistro.addEventListener("click", function () { activarModo("registro", true); });

  document.querySelectorAll("[data-ir]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activarModo(btn.getAttribute("data-ir"), true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  if (location.hash === "#registro") activarModo("registro", false);

  // ---------- Mostrar / Ocultar contraseña ----------
  document.querySelectorAll(".ver").forEach(function (boton) {
    var input = boton.parentElement.querySelector("input");
    if (!input) return;
    input.setAttribute("data-con-ver", "true");

    boton.addEventListener("click", function () {
      var visible = input.type === "text";
      input.type = visible ? "password" : "text";
      boton.textContent = visible ? "Mostrar" : "Ocultar";
      boton.setAttribute("aria-label", visible ? "Mostrar contraseña" : "Ocultar contraseña");
      input.focus();
    });
  });

  // ---------- Utilidades de validación ----------
  var regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function marcarError(input, msgId, texto) {
    var campo = input.closest(".campo");
    var msg = $(msgId);
    if (!campo || !msg) return false;
    if (texto) {
      campo.classList.add("invalido");
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", msgId);
      msg.textContent = texto;
      return false;
    } else {
      campo.classList.remove("invalido");
      input.removeAttribute("aria-invalid");
      msg.textContent = "";
      return true;
    }
  }

  // Limpiar error al escribir
  document.querySelectorAll(".campo input").forEach(function (inp) {
    inp.addEventListener("input", function () {
      var campo = inp.closest(".campo");
      if (campo && campo.classList.contains("invalido")) {
        var msg = campo.querySelector(".msg");
        if (msg) marcarError(inp, msg.id, "");
      }
      // Validación en vivo de confirmación de contraseña
      if (inp.id === "r-clave2" || inp.id === "r-clave") {
        var c1 = $("r-clave"), c2 = $("r-clave2");
        if (c2.value.length > 0 && c1.value !== c2.value) {
          marcarError(c2, "err-r-clave2", "Las contraseñas no coinciden.");
        } else if (c2.value.length > 0) {
          marcarError(c2, "err-r-clave2", "");
        }
      }
    });
  });

  // ---------- Recuperar contraseña ----------
  var olvido = $("olvido-enlace");
  if (olvido) {
    olvido.addEventListener("click", function (e) {
      e.preventDefault();
      var correo = $("e-correo");
      if (!correo.value.trim() || !regexCorreo.test(correo.value.trim())) {
        marcarError(correo, "err-e-correo", "Escribe tu correo arriba para enviarte el enlace de acceso.");
        correo.focus();
        return;
      }
      marcarError(correo, "err-e-correo", "");
      estadoEntrar.textContent = "Si " + correo.value.trim() + " está registrado, recibirás un enlace para restablecer tu clave.";
      estadoEntrar.className = "estado-form exito";
      estadoEntrar.hidden = false;
    });
  }

  // ---------- Envío: Iniciar sesión ----------
  formEntrar.addEventListener("submit", function (e) {
    e.preventDefault();
    estadoEntrar.hidden = true;

    var correo = $("e-correo"), clave = $("e-clave");
    var okCorreo = marcarError(
      correo,
      "err-e-correo",
      !correo.value.trim() ? "Ingresa tu correo electrónico." :
      (!regexCorreo.test(correo.value.trim()) ? "Ingresa un correo con formato válido." : "")
    );
    var okClave = marcarError(
      clave,
      "err-e-clave",
      !clave.value ? "Ingresa tu contraseña." : ""
    );

    if (!okCorreo || !okClave) {
      (!okCorreo ? correo : clave).focus();
      return;
    }

    estadoEntrar.textContent = "Acceso verificado. Entrando a la sala…";
    estadoEntrar.className = "estado-form exito";
    estadoEntrar.hidden = false;
    setTimeout(function () { window.location.href = "index.html"; }, 900);
  });

  // ---------- Envío: Crear cuenta ----------
  formRegistro.addEventListener("submit", function (e) {
    e.preventDefault();
    estadoRegistro.hidden = true;

    var nombre = $("r-nombre"), correo = $("r-correo"), clave = $("r-clave"), clave2 = $("r-clave2"), terminos = $("r-terminos");

    var okNombre = marcarError(nombre, "err-r-nombre", !nombre.value.trim() ? "Escribe tu nombre o seudónimo." : "");
    var okCorreo = marcarError(
      correo,
      "err-r-correo",
      !correo.value.trim() ? "Ingresa tu correo electrónico." :
      (!regexCorreo.test(correo.value.trim()) ? "Ingresa un correo con formato válido." : "")
    );
    var okClave = marcarError(
      clave,
      "err-r-clave",
      !clave.value ? "Crea una contraseña." :
      (clave.value.length < 6 ? "Usa al menos 6 caracteres." : "")
    );
    var okClave2 = marcarError(
      clave2,
      "err-r-clave2",
      !clave2.value ? "Confirma tu contraseña." :
      (clave.value !== clave2.value ? "Las contraseñas no coinciden." : "")
    );
    var okTerminos = marcarError(
      terminos,
      "err-r-terminos",
      !terminos.checked ? "Debes aceptar los términos para continuar." : ""
    );

    var primeroInvalido = [
      [!okNombre, nombre],
      [!okCorreo, correo],
      [!okClave, clave],
      [!okClave2, clave2],
      [!okTerminos, terminos]
    ].find(function (par) { return par[0]; });

    if (primeroInvalido) {
      primeroInvalido[1].focus();
      return;
    }

    var rolElegido = formRegistro.querySelector("input[name='rol']:checked");
    var etiquetaRol = rolElegido && rolElegido.value === "artista" ? "Artista" : "Coleccionista";
    estadoRegistro.textContent = "Cuenta de " + etiquetaRol + " creada para " + nombre.value.trim() + ". Abriendo la sala…";
    estadoRegistro.className = "estado-form exito";
    estadoRegistro.hidden = false;
    setTimeout(function () { window.location.href = "index.html"; }, 1100);
  });
})();

