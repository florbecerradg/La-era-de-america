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

  function poner(si) {
    if (si) marcarActual();
    stage.classList.toggle("nav-abierto", si);
    boton.setAttribute("aria-expanded", si);
    boton.setAttribute("aria-label", si ? "Cerrar menú" : "Abrir menú");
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
