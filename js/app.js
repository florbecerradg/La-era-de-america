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

  /* música de los mapas interactivos, muy baja */
  var mapa = new Audio("assets/audio/mapa.mp3");
  mapa.loop = true;
  mapa.volume = 0;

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

  /* qué música le toca a cada pantalla (ninguna = null) */
  var propias = {};                                  /* música de cada pueblo, declarada en sus pantallas */
  function pista(id) {
    var d = byId[id] && byId[id].dataset;
    if (d && d.pista) {
      if (!propias[d.pista]) {
        var a = new Audio(d.pista);
        a.loop = d.loop !== "no";
        a.volume = 0;
        propias[d.pista] = { audio: a, volumen: +d.volumen };
      }
      return propias[d.pista].audio;
    }
    if (introIds.indexOf(id) !== -1 || id === "titulo" || id === "login" || id === "menu" || id === "moneda") return music;
    if (id === "sur" || id === "imperios" || (byId[id] && byId[id].dataset.group === "ficha")) return mapa;
    return null;
  }

  function updateMusic(id) {
    var toca = pista(id);
    var calla = muted && !(byId[id] && byId[id].dataset.siempre);   /* en el final suena aunque esté silenciado */
    var todas = [[recMusic.audio, recMusic.volumen], [recMapa.audio, recMapa.volumen]].concat(Object.keys(propias).map(function (k) {
      return [propias[k].audio, propias[k].volumen];
    }));
    todas.forEach(function (par) {
      var audio = par[0];
      if (audio !== toca || calla) {
        if (!audio.paused) fade(audio, 0, FADE_OUT);   /* al volver retoma donde estaba */
        return;
      }
      if (audio.ended) return;                         /* la del final suena una sola vez */
      if (audio.paused) {                              /* sigue sin cortarse entre pantallas */
        audio.volume = 0;
        var p = audio.play();
        if (p && p.catch) p.catch(function () {});
      }
      fade(audio, par[1], FADE_IN);                    /* también frena un fade out a medias */
    });
    iconoSonido(id);
  }

  /* el icono muestra "sin sonido" si se silenció o si la pantalla no tiene música */
  function iconoSonido(id) {
    var sinMusica = !pista(id);
    ui.mute.classList.toggle("is-muted", muted || sinMusica);
    ui.mute.classList.toggle("sin-musica", sinMusica);
    ui.mute.setAttribute("aria-disabled", sinMusica);
    ui.mute.setAttribute("aria-pressed", muted);
    ui.mute.setAttribute("aria-label", sinMusica ? "Esta pantalla no tiene música" : muted ? "Activar sonido" : "Silenciar sonido");
    nombreDelTema(id);
    if (!musicaPropia(id)) abrirVolumen(false);   /* el regulador aparece en toda pantalla con música */
  }

  /* ---------- regulador de volumen (en toda pantalla con música) ---------- */
  var volumen = document.getElementById("ui-volumen");
  var barra = document.getElementById("ui-volumen-barra");
  var relojVolumen;
  var recMusic = { audio: music, volumen: 0.6 }, recMapa = { audio: mapa, volumen: 0.12 };
  /* la pista que suena en esa pantalla, con su volumen (la general, la del mapa o la propia de un pueblo) */
  function musicaPropia(id) {
    var a = pista(id);
    if (!a) return null;
    if (a === music) return recMusic;
    if (a === mapa) return recMapa;
    return propias[byId[id].dataset.pista];
  }
  /* la barra va con curva: así se nota el cambio también cuando está bajito */
  function marcar(v) {
    barra.value = v;
    barra.style.setProperty("--v", v + "%");
    barra.setAttribute("aria-valuetext", v + " por ciento");
  }
  function abrirVolumen(si) {
    clearTimeout(relojVolumen);
    if (si && musicaPropia(current)) {
      marcar(Math.round(Math.sqrt(musicaPropia(current).volumen) * 100));
      volumen.classList.add("abierto");
    } else volumen.classList.remove("abierto");
  }
  function cerrarVolumenLuego() {
    clearTimeout(relojVolumen);
    relojVolumen = setTimeout(function () {
      if (document.activeElement === barra && barra.matches(":focus-visible, :active")) return;
      abrirVolumen(false);
    }, 450);
  }

  /* al lado del botón de sonido, el nombre de lo que suena pasa como en una lista de reproducción */
  var tema = document.getElementById("ui-tema");
  function nombreDelTema(id) {
    var cancion = !muted && byId[id] && byId[id].dataset.cancion;
    tema.hidden = !cancion;
    if (cancion) Array.prototype.forEach.call(tema.querySelectorAll("span"), function (s) { s.textContent = "♪ " + cancion; });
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
  function cargarFondo(id) {                          /* las fotos se piden recién al usarlas */
    var f = byId[id] && byId[id].querySelector("[data-fondo]");
    if (f && !f.style.backgroundImage) f.style.backgroundImage = "url(" + f.dataset.fondo + ")";
  }

  function go(id, opts) {
    if (!byId[id] || id === current) return;
    opts = opts || {};
    if (current && !opts.back) history.push(current);
    if (current) byId[current].classList.remove("is-active");
    current = id;
    cargarFondo(id);
    byId[id].classList.add("is-active");
    var d = byId[id].dataset;
    if (d.reiniciar && propias[d.pista]) propias[d.pista].audio.currentTime = 0;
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
    /* aparece al llegar al menú principal; en los mapas ese lugar es del botón Volver */
    ui.menu.hidden = inIntro || ["inicio", "titulo", "login"].indexOf(id) !== -1;   /* en el resto, la hamburguesa siempre está */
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
    var f = e.target.closest("[data-fade]");
    if (f) fadeTo(f.dataset.fade);
  });
  /* ---------- logeo: apodo o invitado ---------- */
  var nickInput = document.getElementById("nick");
  var player = document.getElementById("menu-player");
  var menu = byId.menu;
  try { localStorage.removeItem("era-nick"); } catch (err) {}   /* el apodo no se recuerda: el espacio arranca limpio */

  var stageFade = document.getElementById("fundido");
  var fundiendo = false;
  function fadeTo(id) {
    if (fundiendo || !byId[id] || id === current) return;   /* evita doble clic durante el fundido */
    fundiendo = true;
    cargarFondo(id);
    stageFade.classList.add("is-on");
    setTimeout(function () {
      stage.classList.add("en-fundido");
      go(id);
      stageFade.classList.remove("is-on");
      setTimeout(function () { stage.classList.remove("en-fundido"); fundiendo = false; }, 500);
    }, 500);
  }
  window.eraIr = fadeTo;                              /* lo usa el mapa de pueblos */
  function enter(nick) {                              /* nick vacío = invitado */
    if (fundiendo) return;
    menu.classList.toggle("is-guest", !nick);
    player.textContent = nick ? "Jugador: " + nick : "Modo invitado";
    fadeTo("menu");
  }
  document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var nick = nickInput.value.trim();
    if (!nick) { nickInput.value = ""; nickInput.reportValidity(); return; }
    enter(nick);
  });
  document.getElementById("login-guest").addEventListener("click", function () { enter(""); });

  document.addEventListener("keydown", function (e) {
    if (e.target.closest && e.target.closest("input, form, .login__guest")) return;  /* dejar escribir */
    /* Enter o espacio sobre un control: lo activa el propio botón */
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest(".ui")) return;
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("button:not([data-go])")) return;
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
    if (!pista(current)) return;
    muted = !muted;
    updateMusic(current);
    if (muted && !whoosh.paused) fade(whoosh, 0, FADE_OUT);
  });

  [ui.mute, volumen].forEach(function (el) {
    el.addEventListener("pointerenter", function () { abrirVolumen(true); });
    el.addEventListener("pointerleave", cerrarVolumenLuego);
    el.addEventListener("focusin", function () { if (!volumen.classList.contains("abierto")) abrirVolumen(true); });
    el.addEventListener("focusout", cerrarVolumenLuego);
  });
  barra.addEventListener("input", function () {
    var k = musicaPropia(current);
    if (!k) return;
    var v = +barra.value;
    marcar(v);
    k.volumen = v * v / 10000;
    if (muted) { muted = false; updateMusic(current); }
    clearInterval(k.audio.fadeTimer);
    k.audio.volume = k.volumen;
  });

  /* el final no tiene menú: terminados los créditos y unos segundos de oscuridad, vuelve solo al menú principal */
  var finalEstaba = false, finalReloj = null;
  new MutationObserver(function () {
    var esta = byId.final.classList.contains("is-active");
    if (esta === finalEstaba) return;
    finalEstaba = esta;
    clearTimeout(finalReloj);
    if (esta) finalReloj = setTimeout(function () { fadeTo("menu"); }, 72500);
  }).observe(byId.final, { attributes: true, attributeFilter: ["class"] });

  /* clic en la imagen de la intro también avanza */
  document.querySelectorAll(".screen--intro").forEach(function (s) { s.addEventListener("click", next); });

  go("inicio");
})();
