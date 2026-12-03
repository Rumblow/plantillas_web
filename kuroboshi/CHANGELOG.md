# Changelog — Kuroboshi · 黒星

Todos los cambios notables implementados sobre la plantilla original de archivo único se documentan en este archivo.

## [2.0.0] — 2026-11-30

### Añadido (Added)
- **Arquitectura modular multipropósito**:
  - Separación del archivo monolítico original en `index.html`, `umbral.html`, 5 hojas de estilo en `css/` (`base.css`, `patrones.css`, `estrella.css`, `estancias.css`, `umbral.css`) y 5 módulos en `js/` (`datos.js`, `linterna.js`, `main.js`, `estancias.js`, `umbral.js`) bajo el espacio de nombres `window.Kuroboshi`.
  - Centralización de todo el contenido editable en `js/datos.js` (estancias, manifiesto con pilares, catálogo de obras, disciplinas y canales de contacto).
- **Sistema reutilizable de Cartelas Lacadas y textura _Seigaiha_ (`css/patrones.css`)**:
  - Extracción del motivo de ondas *seigaiha*, cantos bermellón de `3px` y doble filete marfil a las clases reutilizables `.lacado`, `.tarjeta-lacada`, `.franja-seigaiha` y `.btn-ceremonial`.
  - **Linterna a contraluz (`#linterna`, `js/linterna.js`)**: capa fija sobre el fondo negro que revela suavemente el grabado *seigaiha* alrededor del puntero mediante `mask-image`.
  - **Velo ritual de bienvenida (`#velo-entrada`)**: cartela inicial con sello *hanko* interactivo antes de revelar el santuario (se omite automáticamente al entrar con un hash directo o con `prefers-reduced-motion`).
- **Salas interiores desplegables para cada estancia (`#estancia-overlay`, `js/estancias.js`)**:
  - **Estancia I (`序 · Inicio`)**: vista de Manifiesto con cita destacada y cuadrícula de 3 pilares en tarjetas lacadas.
  - **Estancia II (`夜 · Noche`)**: catálogo de obras con 4 composiciones generativas CSS/Seigaiha (o imágenes propias), sellos numerados y sub-vista de detalle ampliado con etiquetas, enlace externo opcional y navegación Anterior/Siguiente.
  - **Estancia III (`影 · Sombra`)**: selector interactivo de disciplinas/servicios inspirado en tablillas japonesas (*tanzaku*) con patrón ARIA `tablist` / `tabpanel`.
  - **Estancia IV (`門 · Umbral`)**: resumen de canales directos y accesos rápidos hacia el portal completo.
- **Página hermana `umbral.html` (`css/umbral.css`, `js/umbral.js`)**:
  - Portal completo de **Encargo / Mensaje** (con selector de propósito *Proyecto / Dirección / Alianza*) y **Acceso privado** (`umbral.html#acceso`), con botón *Mostrar/Ocultar* contraseña, recuperación simulada y validación accesible en ámbar (`--amber`) y verde jade (`--jade`).
- **Evolución de la Estrella central (`index.html`, `css/estrella.css`)**:
  - Grabado interior `<pattern id="svg-seigaiha">` y filete heráldico dentro del SVG de la estrella.
  - Anillo astrolábico exterior (`#orbit`) con marcas cardinales que rota `90°` en cada cambio de estancia.
  - Favicon SVG embebido y sincronización de rutas por hash (`#inicio`, `#noche`, `#sombra`, `#umbral`).

### Corregido y Mejorado (Changed / Fixed)
- **Recorte lateral de etiquetas en el Banner inferior (`css/estancias.css`)**:
  - Se añadió `min-width: 0` en `.banner li` y `.banner button` junto con `gap`, `padding` y `letter-spacing` fluidos mediante `clamp()` para evitar que `UMBRAL` se corte en el extremo derecho, además de incorporar desplazamiento *parallax* del patrón *seigaiha* al cambiar de estancia.
- **Accesibilidad de teclado y movimiento (`js/main.js`, `js/estancias.js`, `css/base.css`)**:
  - Aplicación automática de `inert` a las 3 estancias fuera del *viewport* y al fondo completo cuando se abre una sala modal.
  - Soporte integral para `@media (prefers-reduced-motion: reduce)` y respaldo `<noscript>`.
