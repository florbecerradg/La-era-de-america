/* Monedas: cada nivel se completa viendo todo lo que tienen sus secciones (pantallas, puntos y fotos).
   Al completarlo aparece una flecha que lleva a la pantalla de la moneda; con las 3 se abren las actividades.
   Va después de secciones.js y app.js. */
(function () {
  "use strict";

  var NIVELES = {
    poblamiento: { nombre: "del Poblamiento del continente", moneda: "poblamiento-de-america" },
    imperios: { nombre: "de los Imperios americanos", moneda: "imperios-americanos" },
    sur: { nombre: "de los Pueblos del Sur", moneda: "pueblos-del-sur" }
  };
  var TOTAL = 3;
  var INVITADO_VE_ACTIVIDADES = true;                  /* para probarlas sin jugar todo; poner false al terminar */

  var menu = document.querySelector('[data-screen="menu"]');
  var pantallas = Array.prototype.slice.call(document.querySelectorAll(".screen"));
  var secciones = pantallas.filter(function (s) { return s.dataset.nivel; });
  var flecha = document.getElementById("ui-moneda");

  /* ---------- lo que ya se vio (se guarda mientras la pestaña está abierta) ---------- */
  var estado = { apodo: "", vistos: {}, monedas: [] };
  try { estado = JSON.parse(sessionStorage.getItem("era-progreso")) || estado; } catch (e) {}
  function guardar() { try { sessionStorage.setItem("era-progreso", JSON.stringify(estado)); } catch (e) {} }

  function invitado() { return menu.classList.contains("is-guest"); }
  function activa() { return document.querySelector(".screen.is-active"); }

  function claves(s) {                                 /* todo lo que hay para ver en una sección */
    var id = s.dataset.screen, lista = [id];
    Array.prototype.forEach.call(s.querySelectorAll(".sec__punto"), function (p, k) { lista.push(id + "#" + k); });
    Array.prototype.forEach.call(s.querySelectorAll(".carro__paso"), function (p, k) { lista.push(id + "@" + k); });
    return lista;
  }

  function completo(nivel) {
    var deEse = secciones.filter(function (s) { return s.dataset.nivel === nivel; });
    return deEse.length > 0 && deEse.every(function (s) {
      return claves(s).every(function (c) { return estado.vistos[c]; });
    });
  }

  /* a qué nivel pertenece la pantalla en la que se está */
  function nivelDe(s) {
    var id = s.dataset.screen;
    if (s.dataset.nivel) return s.dataset.nivel;
    if (id === "poblamiento" || id.indexOf("m-") === 0) return "poblamiento";
    if (id === "sur" || id.indexOf("p-") === 0) return "sur";
    if (id === "imperios" || id.indexOf("i-") === 0) return "imperios";
    return null;
  }

  function porCobrar() {
    var s = activa(), nivel = s && nivelDe(s);
    return nivel && !invitado() && estado.monedas.indexOf(nivel) === -1 && completo(nivel) ? nivel : null;
  }

  function revisar() { flecha.hidden = !porCobrar(); }

  function anotar() {
    var s = activa();
    if (!s || !s.classList.contains("screen--seccion")) return revisar();
    var id = s.dataset.screen;
    estado.vistos[id] = 1;
    Array.prototype.forEach.call(s.querySelectorAll(".sec__punto"), function (p, k) {
      if (p.classList.contains("fijo")) estado.vistos[id + "#" + k] = 1;
    });
    Array.prototype.forEach.call(s.querySelectorAll(".carro__paso"), function (p, k) {
      if (p.classList.contains("visible")) estado.vistos[id + "@" + k] = 1;
    });
    guardar();
    revisar();
  }

  /* ---------- pantalla "conseguiste la moneda" ---------- */
  flecha.addEventListener("click", function () {
    var nivel = porCobrar();
    if (!nivel) return;
    var n = NIVELES[nivel], ultima = estado.monedas.length === TOTAL - 1;
    document.getElementById("moneda-titulo").textContent = "¡Conseguiste la moneda " + n.nombre + "!";
    armarMoneda(n);
    document.getElementById("moneda-texto").textContent = ultima ? "Ya estás listo para demostrar lo que sabés." :
      "Continuá tu viaje de aprendizaje y demostrá lo que aprendiste.";
    estado.monedas.push(nivel);
    estado.nueva = nivel;
    guardar();
    window.eraIr("moneda");
  });

  /* moneda con volumen: dos caras iguales y, entre ellas, capas que forman el canto */
  var GROSOR = 26;
  function armarMoneda(n) {
    var caja = document.getElementById("moneda-img"), giro = caja.querySelector(".moneda__giro");
    if (!giro.firstChild) {
      for (var z = -GROSOR / 2; z <= GROSOR / 2; z += 1) {
        var canto = giro.appendChild(document.createElement("i"));
        canto.className = "moneda__canto";
        canto.style.transform = "translateZ(" + z + "px)";
      }
      ["moneda__cara", "moneda__cara moneda__cara--dorso"].forEach(function (c) {
        giro.appendChild(document.createElement("b")).className = c;
      });
    }
    Array.prototype.forEach.call(giro.querySelectorAll(".moneda__cara"), function (c) {
      c.style.backgroundImage = "url(assets/icons/moneda-" + n.moneda + ".svg)";
    });
    caja.setAttribute("aria-label", "Moneda " + n.nombre);
  }

  /* la moneda ganada cae desde adelante y se estampa en su caja */
  var caida = null, relojes = [];
  function limpiarCaida() {
    relojes.forEach(clearTimeout);
    relojes = [];
    if (caida) caida.remove();
    caida = null;
    Array.prototype.forEach.call(menu.querySelectorAll(".card"), function (c) { c.classList.remove("golpe"); });
  }

  function ocupar(hueco, nivel) {
    hueco.classList.add("tiene");
    hueco.style.backgroundImage = "url(assets/icons/moneda-" + NIVELES[nivel].moneda + ".svg)";
    hueco.setAttribute("aria-label", "Moneda conseguida");
  }

  function estampar(nivel) {
    var hueco = menu.querySelector(cajas[nivel] + " .card__coin");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return ocupar(hueco, nivel);
    var r = hueco.getBoundingClientRect(), m = menu.getBoundingClientRect(), k = m.width / menu.offsetWidth;
    caida = menu.appendChild(document.createElement("div"));
    caida.className = "caida";
    caida.setAttribute("aria-hidden", "true");
    caida.style.left = (r.left + r.width / 2 - m.left) / k + "px";
    caida.style.top = (r.top + r.height / 2 - m.top) / k + "px";
    var html = '<span class="caida__onda"></span>';
    for (var i = 0; i < 14; i++) html += '<i style="--a:' + (i * 360 / 14 + (i % 3) * 7) + 'deg;--d:' + (78 + (i * 37) % 52) + 'px"></i>';
    caida.innerHTML = html + '<span class="caida__moneda" style="background-image:url(assets/icons/moneda-' + NIVELES[nivel].moneda + '.svg)"></span>';
    relojes.push(setTimeout(function () { hueco.closest(".card").classList.add("golpe"); }, IMPACTO));
    relojes.push(setTimeout(function () { ocupar(hueco, nivel); limpiarCaida(); }, IMPACTO + 1100));
  }
  var IMPACTO = 1350;                                  /* momento del golpe (igual que en monedas.css) */

  /* ---------- menú principal: monedas en sus cajas y carga del ícono de actividades ---------- */
  var cajas = { poblamiento: ".card--1", imperios: ".card--2", sur: ".card--3" };
  var act = document.getElementById("menu-act"), navAct = document.getElementById("nav-actividades");
  var carga = document.getElementById("act-carga");

  function cargar(n) { carga.style.transform = "scaleY(" + n / TOTAL + ")"; }

  function pintarMenu() {
    var tiene = invitado() ? [] : estado.monedas, lleno = tiene.length === TOTAL;
    limpiarCaida();
    Object.keys(cajas).forEach(function (nivel) {
      var hueco = menu.querySelector(cajas[nivel] + " .card__coin");
      hueco.classList.remove("tiene");
      hueco.style.backgroundImage = "";
      hueco.setAttribute("aria-label", "Moneda sin conseguir");
      if (tiene.indexOf(nivel) === -1) return;
      if (estado.nueva === nivel) estampar(nivel);
      else ocupar(hueco, nivel);
    });

    clearTimeout(pintarMenu.reloj);
    act.classList.remove("lleno");
    function terminar() {
      cargar(tiene.length);
      pintarMenu.reloj = setTimeout(function () { act.classList.toggle("lleno", lleno); }, lleno ? 1300 : 0);
    }
    if (estado.nueva && !invitado()) {                 /* se ve cómo sube desde la carga anterior */
      carga.style.transition = "none";
      cargar(tiene.length - 1);
      carga.getBoundingClientRect();
      carga.style.transition = "";
      pintarMenu.reloj = setTimeout(terminar, IMPACTO + 700);   /* sube después del golpe */
    } else terminar();

    var abierto = lleno || (INVITADO_VE_ACTIVIDADES && invitado());
    act.setAttribute("aria-disabled", !abierto);
    if (abierto) { act.dataset.go = "actividades"; navAct.dataset.go = "actividades"; }
    else { delete act.dataset.go; delete navAct.dataset.go; }
    navAct.setAttribute("aria-disabled", !abierto);
    navAct.querySelector("small").textContent = abierto ? "¡Ya podés entrar!" : "Se abren con las 3 monedas";
    act.querySelector(".menu__act-nota").textContent = abierto ? "¡Ya podés entrar!" : "Se abren con las 3 monedas";
  }

  /* ---------- eventos ---------- */
  pantallas.forEach(function (s) {
    var estaba = false;
    new MutationObserver(function () {
      var esta = s.classList.contains("is-active");
      if (esta === estaba) return;
      estaba = esta;
      if (!esta) { if (s === menu && estado.nueva) { delete estado.nueva; guardar(); } return; }
      anotar();
      if (s === menu) pintarMenu();
    }).observe(s, { attributes: true, attributeFilter: ["class"] });
  });
  document.addEventListener("click", function (e) {
    if (e.target.closest(".sec__punto, .carro__flecha")) anotar();
  });

  /* si entra otra persona, empieza de cero */
  function quien(apodo) {
    if (estado.apodo === apodo) return;
    estado = { apodo: apodo, vistos: {}, monedas: [] };
    guardar();
  }
  document.getElementById("login-form").addEventListener("submit", function () {
    var apodo = document.getElementById("nick").value.trim();
    if (apodo) quien(apodo);
  });
})();
