/* Actividades: la introducción (dos pasos en la misma pantalla). Va después de monedas.js. */
(function () {
  "use strict";

  var intro = document.querySelector('[data-screen="actividades"]');

  /* monedas con volumen: dos caras iguales y, entre ellas, capas que forman el canto */
  var GROSOR = 18;
  Array.prototype.forEach.call(intro.querySelectorAll(".acti__moneda"), function (m) {
    var cara = "url(assets/icons/moneda-" + m.dataset.moneda + ".svg)";
    var giro = m.appendChild(document.createElement("span"));
    giro.className = "acti__giro";
    for (var z = -GROSOR / 2; z <= GROSOR / 2; z++) {
      var canto = giro.appendChild(document.createElement("i"));
      canto.style.transform = "translateZ(" + z + "px)";
    }
    ["", "dorso"].forEach(function (c) {
      var b = giro.appendChild(document.createElement("b"));
      b.className = c;
      b.style.backgroundImage = cara;
    });
  });

  /* mientras la piedra cruza suena el mismo whoosh del título */
  var whoosh = new Audio("assets/audio/sfx/whoosh-titulo.mp3");
  whoosh.preload = "auto";
  whoosh.volume = 0.9;
  document.getElementById("acti-sigue").addEventListener("click", function () {
    if (intro.classList.contains("paso2")) return;
    intro.classList.add("paso2");
    if (document.getElementById("ui-mute").getAttribute("aria-pressed") === "true") return;
    whoosh.currentTime = 0;
    var p = whoosh.play();
    if (p && p.catch) p.catch(function () {});
  });

  document.getElementById("acti-acepto").addEventListener("click", function () { window.eraIr("reto-1"); });

  /* al salir, la introducción vuelve a empezar */
  new MutationObserver(function () {
    if (!intro.classList.contains("is-active") && intro.classList.contains("paso2")) { intro.classList.remove("paso2"); whoosh.pause(); }
  }).observe(intro, { attributes: true, attributeFilter: ["class"] });
})();
