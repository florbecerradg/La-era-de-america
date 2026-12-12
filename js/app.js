/* Navegación entre pantallas + escalado del escenario 1920x1080 */
(function () {
  "use strict";

  var W = 1920, H_MIN = 905, H_MAX = 1080;   /* 905 = proporción de la grilla */
  var stage = document.getElementById("stage");
  var screens = Array.prototype.slice.call(document.querySelectorAll(".screen"));
  var byId = {};
  screens.forEach(function (s) { byId[s.dataset.screen] = s; });

  var ui = {
    skip: document.getElementById("ui-skip"),
    prev: document.getElementById("ui-prev"),
    next: document.getElementById("ui-next"),
    dots: document.getElementById("ui-dots"),
    menu: document.getElementById("ui-menu")
  };

  var introIds = screens.filter(function (s) { return s.dataset.group === "intro"; })
                        .map(function (s) { return s.dataset.screen; });
  /* un punto por pantalla de la intro: al tocarlo se va directo a esa */
  introIds.forEach(function (id, i) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Ir a la pantalla " + (i + 1));
    dot.addEventListener("click", function () { go(id); });
    ui.dots.appendChild(dot);
  });

  var history = [];
  var current = null;

  /* ---------- audio ---------- */
  var muted = false;
  ui.mute = document.getElementById("ui-mute");

  /* música de fondo: intro, título, logeo y menú principal */
  var music = new Audio("assets/audio/musica.mp3");
  music.loop = true;
  music.volume = 0.6;

  /* efecto: whoosh cuando aparece el título */
  var whoosh = new Audio("assets/audio/sfx/whoosh-titulo.mp3");
  whoosh.preload = "auto";
  whoosh.volume = 0.9;

  /* sube o baja el volumen de a poco; al llegar a 0 pausa, así el corte no es abrupto */
  var FADE_OUT = 1200, FADE_IN = 500;
  function fade(audio, to, ms) {
    clearInterval(audio.fadeTimer);
    var from = audio.volume, start = Date.now();
    audio.fadeTimer = setInterval(function () {
      var t = Math.min(1, (Date.now() - start) / ms);
      audio.volume = from + (to - from) * t;
      if (t === 1) {
        clearInterval(audio.fadeTimer);
        if (to === 0) audio.pause();
      }
    }, 40);
  }

  function updateSfx(id) {
    if (id !== "titulo" || muted) {
      if (!whoosh.paused) fade(whoosh, 0, FADE_OUT);
      return;
    }
    clearInterval(whoosh.fadeTimer);
    whoosh.volume = 0.9;
    whoosh.currentTime = 0;
    var p = whoosh.play();
    if (p && p.catch) p.catch(function () {});
  }

  function updateMusic(id) {
    var withMusic = introIds.indexOf(id) !== -1 || id === "titulo" || id === "login" || id === "menu";
    if (!withMusic || muted) {
      if (!music.paused) fade(music, 0, FADE_OUT);   /* al volver al menú retoma donde estaba */
      return;
    }
    if (music.paused) {                              /* sigue sin cortarse entre pantallas */
      music.volume = 0;
      var p = music.play();
      if (p && p.catch) p.catch(function () {});
    }
    fade(music, 0.6, FADE_IN);                       /* también frena un fade out a medias */
  }

  /* ---------- escalado ---------- */
  function fit() {
    /* clientWidth/Height es más confiable que innerWidth/innerHeight (falla en algunos modos móviles/emulados) */
    var de = document.documentElement;
    var h = Math.round(Math.min(H_MAX, Math.max(H_MIN, W * de.clientHeight / de.clientWidth)));
    var k = Math.min(de.clientWidth / W, de.clientHeight / h);
    stage.style.height = h + "px";
    stage.style.setProperty("--off", (h - H_MIN) / 2 + "px");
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
    updateMusic(id);
    updateSfx(id);
    updateUI(id);
  }

  function updateUI(id) {
    var inIntro = introIds.indexOf(id) !== -1;
    ui.skip.hidden = !inIntro;
    ui.next.hidden = !inIntro;
    ui.prev.hidden = !inIntro || id === introIds[0];
    ui.dots.hidden = !inIntro;
    ui.mute.hidden = id === "inicio";
    ui.menu.hidden = inIntro || ["inicio", "titulo", "login"].indexOf(id) !== -1;   /* aparece al llegar al menú principal */
    /* si se llega al menú principal sin pasar por el logeo, entra como invitado */
    var jugador = document.getElementById("menu-player");
    if (id === "menu" && !jugador.textContent) { byId.menu.classList.add("is-guest"); jugador.textContent = "Modo invitado"; }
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

  /* flecha izquierda: siempre la pantalla anterior, aunque se haya llegado saltando con los puntos */
  function prevIntro() {
    var i = introIds.indexOf(current);
    if (i < 1) return;
    if (history[history.length - 1] === introIds[i - 1]) back();
    else go(introIds[i - 1], { back: true });
  }

  /* ---------- eventos ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-go]");
    if (t) { go(t.dataset.go); return; }
  });
  /* ---------- logeo: apodo o invitado ---------- */
  var nickInput = document.getElementById("nick");
  var player = document.getElementById("menu-player");
  var menu = byId.menu;
  try { nickInput.value = localStorage.getItem("era-nick") || ""; } catch (err) {}

  var stageFade = document.getElementById("fundido");
  var entering = false;
  function enter(nick) {                              /* nick vacío = invitado */
    if (entering) return;                             /* evita doble clic durante el fundido */
    entering = true;
    menu.classList.toggle("is-guest", !nick);
    player.textContent = nick ? "Jugador: " + nick : "Modo invitado";
    stageFade.classList.add("is-on");
    setTimeout(function () {
      stage.classList.add("en-fundido");
      go("menu");
      stageFade.classList.remove("is-on");
      setTimeout(function () { stage.classList.remove("en-fundido"); entering = false; }, 500);
    }, 500);
  }
  document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var nick = nickInput.value.trim();
    if (!nick) { nickInput.value = ""; nickInput.reportValidity(); return; }
    try { localStorage.setItem("era-nick", nick); } catch (err) {}
    enter(nick);
  });
  document.getElementById("login-guest").addEventListener("click", function () { enter(""); });

  document.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("input, form, .login__guest")) return;  /* dejar escribir */
    /* Enter o espacio sobre un control: lo activa el propio botón */
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest(".ui")) return;
    var t = e.target.closest && e.target.closest("[data-go]");
    if ((e.key === "Enter" || e.key === " ") && t) { e.preventDefault(); go(t.dataset.go); return; }
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft" || e.key === "Escape") back();
  });
  ui.next.addEventListener("click", next);
  ui.prev.addEventListener("click", prevIntro);
  ui.skip.addEventListener("click", function () { go("titulo"); });
  ui.mute.addEventListener("click", function (e) {
    e.stopPropagation();
    muted = !muted;
    ui.mute.classList.toggle("is-muted", muted);
    ui.mute.setAttribute("aria-pressed", muted);
    ui.mute.setAttribute("aria-label", muted ? "Activar sonido" : "Silenciar sonido");
    updateMusic(current);
    if (muted && !whoosh.paused) fade(whoosh, 0, FADE_OUT);
  });

  /* clic en la imagen de la intro también avanza */
  document.querySelectorAll(".screen--intro").forEach(function (s) { s.addEventListener("click", next); });

  go("inicio");
})();
