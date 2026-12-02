/* Navegación entre pantallas + escalado del escenario 1920x1080 */
(function () {
  "use strict";

  var W = 1920, H = 1080;
  var stage = document.getElementById("stage");
  var screens = Array.prototype.slice.call(document.querySelectorAll(".screen"));
  var byId = {};
  screens.forEach(function (s) { byId[s.dataset.screen] = s; });

  var ui = {
    back: document.getElementById("ui-back"),
    skip: document.getElementById("ui-skip"),
    next: document.getElementById("ui-next"),
    dots: document.getElementById("ui-dots"),
    home: document.getElementById("ui-home")
  };

  var introIds = screens.filter(function (s) { return s.dataset.group === "intro"; })
                        .map(function (s) { return s.dataset.screen; });
  introIds.forEach(function () { ui.dots.appendChild(document.createElement("i")); });

  var history = [];
  var current = null;

  /* ---------- escalado ---------- */
  function fit() {
    /* clientWidth/Height es más confiable que innerWidth/innerHeight (falla en algunos modos móviles/emulados) */
    var de = document.documentElement;
    var k = Math.min(de.clientWidth / W, de.clientHeight / H);
    stage.style.transform = "translate(-50%, -50%) scale(" + k + ")";
  }
  window.addEventListener("resize", fit);
  fit();

  /* ---------- navegación ---------- */
  function go(id, opts) {
    if (!byId[id] || id === current) return;
    opts = opts || {};
    if (current && !opts.back) history.push(current);
    if (current) byId[current].classList.remove("is-active");
    current = id;
    byId[id].classList.add("is-active");
    updateUI(id);
  }

  function updateUI(id) {
    var inIntro = introIds.indexOf(id) !== -1;
    ui.skip.hidden = !inIntro;
    ui.next.hidden = !inIntro;
    ui.dots.hidden = !inIntro;
    ui.back.hidden = id === "inicio" || id === "intro-1" || id === "titulo";
    ui.home.hidden = ["inicio", "titulo", "menu"].indexOf(id) !== -1 || inIntro;
    if (inIntro) {
      var n = introIds.indexOf(id);
      Array.prototype.forEach.call(ui.dots.children, function (d, i) { d.classList.toggle("on", i === n); });
    }
  }

  function next() {
    var i = introIds.indexOf(current);
    if (i === -1) return;
    go(i < introIds.length - 1 ? introIds[i + 1] : "titulo");
  }

  function back() {
    var prev = history.pop();
    if (prev) go(prev, { back: true });
  }

  /* ---------- eventos ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-go]");
    if (t) { go(t.dataset.go); return; }
  });
  document.addEventListener("keydown", function (e) {
    var t = e.target.closest && e.target.closest("[data-go]");
    if ((e.key === "Enter" || e.key === " ") && t) { e.preventDefault(); go(t.dataset.go); return; }
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft" || e.key === "Escape") back();
  });
  ui.next.addEventListener("click", next);
  ui.back.addEventListener("click", back);
  ui.skip.addEventListener("click", function () { go("titulo"); });
  ui.home.addEventListener("click", function () { go("menu"); });

  /* clic en la imagen de la intro también avanza */
  document.querySelectorAll(".screen--intro").forEach(function (s) { s.addEventListener("click", next); });

  go("inicio");
})();
