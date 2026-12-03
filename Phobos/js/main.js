/* ==========================================================================
   Interactividad principal — Phobos
   ========================================================================== */

(function () {
    "use strict";

    /* Gestión del formulario de boletín */
    const formulario = document.getElementById("formulario-boletin");
    const estado = document.getElementById("estado-boletin");

    if (formulario) {
        formulario.addEventListener("submit", function (evento) {
            evento.preventDefault();

            const campoCorreo = formulario.querySelector("input[type='email']");
            const boton = formulario.querySelector("button[type='submit']");
            const correo = campoCorreo ? campoCorreo.value.trim() : "";

            if (!correo || (campoCorreo && !campoCorreo.checkValidity())) {
                if (estado) {
                    estado.textContent = "Escribe una dirección de correo válida para recibir el aviso.";
                }
                if (campoCorreo) {
                    campoCorreo.focus();
                }
                return;
            }

            if (boton) {
                boton.textContent = "Suscrito";
                boton.disabled = true;
            }

            if (campoCorreo) {
                campoCorreo.value = "";
            }

            if (estado) {
                estado.textContent = "Correo registrado. Te avisaremos cuando salga la próxima colección.";
            }
        });
    }

    /* Indicador de sección activa en la navegación */
    const enlacesNav = Array.from(document.querySelectorAll(".navegacion a[href^='#']"));
    const secciones = enlacesNav
        .map(function (enlace) {
            const id = enlace.getAttribute("href").slice(1);
            return document.getElementById(id);
        })
        .filter(Boolean);

    if ("IntersectionObserver" in window && secciones.length > 0) {
        const observador = new IntersectionObserver(
            function (entradas) {
                entradas.forEach(function (entrada) {
                    if (!entrada.isIntersecting) return;
                    const idActivo = "#" + entrada.target.id;
                    enlacesNav.forEach(function (enlace) {
                        if (enlace.getAttribute("href") === idActivo) {
                            enlace.setAttribute("aria-current", "true");
                        } else {
                            enlace.removeAttribute("aria-current");
                        }
                    });
                });
            },
            { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
        );

        secciones.forEach(function (seccion) {
            observador.observe(seccion);
        });
    }
})();
