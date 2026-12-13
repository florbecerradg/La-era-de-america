/* Menú hamburguesa: acceso a todas las partes del material.
   La navegación la hace app.js a través del atributo data-go. */
(function () {
  "use strict";

  var stage = document.getElementById("stage");
  var boton = document.getElementById("ui-menu");
  var panel = document.getElementById("nav-panel");
  var velo = document.getElementById("nav-velo");
  var items = Array.prototype.slice.call(panel.querySelectorAll(".nav-item"));
  items.forEach(function (item, i) { item.style.setProperty("--i", i); });

  function abierto() { return stage.classList.contains("nav-abierto"); }

  function marcarActual() {
    var pantalla = document.querySelector(".screen.is-active");
    var id = pantalla ? pantalla.dataset.screen : "";
    if (id.indexOf("intro-") === 0) id = "intro-1";
    items.forEach(function (item) {
      if (item.dataset.go === id) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
  }

  /* ---------- dibujo del botón: 4 rayas -> abanico (mouse encima) -> cruz (abierto) ----------
     Cada raya son dos mitades; cada mitad es [x punta, y punta, x centro, y centro]. */
  var RAYAS = [-61.5, -20.5, 20.5, 61.5].map(function (y) { return [[-103, y, 0, y], [103, y, 0, y]]; });
  var V = 89.5;                                          /* punto donde se juntan en el abanico */
  var ABANICO = [[0, -89.5], [74, -58.5], [118, -1.5], [118, -1.5]].map(function (p) {
    return [[-p[0], p[1], 0, V], [p[0], p[1], 0, V]];
  });
  var DIAG_A = [[-89.5, -90, 0, 0], [89.5, 90, 0, 0]], DIAG_B = [[-89.5, 90, 0, 0], [89.5, -90, 0, 0]];
  var CRUZ = [DIAG_A, DIAG_B, DIAG_A, DIAG_B];

  function plano(forma) { return [].concat.apply([], [].concat.apply([], forma)); }

  var svg = boton.querySelector("svg");
  var mitades = [];
  for (var n = 0; n < 8; n++) mitades.push(svg.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "path")));

  var actual = plano(RAYAS), reloj = 0, encima = false;
  var sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)");

  function pintar() {
    mitades.forEach(function (m, i) {
      var p = actual.slice(i * 4, i * 4 + 4);
      m.setAttribute("d", "M" + p[0] + " " + p[1] + "L" + p[2] + " " + p[3]);
    });
  }

  function dibujar() {
    var meta = plano(abierto() ? CRUZ : encima ? ABANICO : RAYAS);
    var desde = actual.slice(), inicio = Date.now(), dura = sinMovimiento.matches ? 1 : 420;
    clearInterval(reloj);
    reloj = setInterval(function () {
      var t = Math.min(1, (Date.now() - inicio) / dura);
      var k = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;    /* suave al salir y al llegar */
      actual = desde.map(function (v, i) { return v + (meta[i] - v) * k; });
      pintar();
      if (t === 1) clearInterval(reloj);
    }, 16);
  }
  pintar();

  boton.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") { encima = true; dibujar(); } });
  boton.addEventListener("pointerleave", function () { encima = false; dibujar(); });
  boton.addEventListener("focus", function () { if (boton.matches(":focus-visible")) { encima = true; dibujar(); } });
  boton.addEventListener("blur", function () { encima = false; dibujar(); });

  function poner(si) {
    if (si) marcarActual();
    stage.classList.toggle("nav-abierto", si);
    boton.setAttribute("aria-expanded", si);
    boton.setAttribute("aria-label", si ? "Cerrar menú" : "Abrir menú");
    dibujar();
  }

  boton.addEventListener("click", function () { poner(!abierto()); });
  velo.addEventListener("click", function () { poner(false); });
  items.forEach(function (item) {
    item.addEventListener("click", function () {
      if (item.dataset.go) poner(false);
    });
  });

  /* con el menú abierto, el teclado no mueve las pantallas de atrás */
  window.addEventListener("keydown", function (e) {
    if (!abierto()) return;
    e.stopPropagation();
    if (e.key === "Escape") { poner(false); boton.focus(); }
  }, true);
})();
