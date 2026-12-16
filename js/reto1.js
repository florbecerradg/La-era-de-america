/* Retos 1 (cinco preguntas con imagen), 2 (sopa de letras) y 3 (verdadero o falso), uno atrás del otro y con el mismo cronómetro. Las imágenes van en assets/img/actividades/reto1/img1.jpg … img5.jpg */
(function () {
  "use strict";

  var PREGUNTAS = [
    { p: "¿Qué dos lugares conectaba el puente de tierra que ves en el mapa?",
      o: ["América del Norte y América del Sur", "El noreste de Asia y Alaska", "Europa y América del Norte"], bien: 1,
      e: "Durante la Edad de Hielo, el nivel del mar bajó y dejó al descubierto un paso entre Asia y América." },
    { p: "¿Quiénes construyeron esta pirámide de Chichén Itzá?",
      o: ["Los mayas", "Los aztecas", "Los incas"], bien: 0,
      e: "Chichén Itzá fue una de las ciudades construidas por los mayas." },
    { credito: "Reconstrucción 3D de Tenochtitlán: Thomas Kole (CC BY 4.0), recortada · Wikimedia Commons",
      p: "¿Cómo se llamaban los terrenos que los aztecas construían sobre el lago para cultivar?",
      o: ["Andenes", "Acequias", "Chinampas"], bien: 2,
      e: "En las chinampas cultivaban maíz, tomates, zapallos y otras plantas." },
    { p: "¿Qué pueblo usaba estas pinturas corporales en una de sus ceremonias?",
      o: ["Los tehuelches", "Los yámanas", "Los selk’nam"], bien: 2,
      e: "En el Hain, algunos participantes selk’nam se pintaban el cuerpo y usaban máscaras para representar a distintos espíritus." },
    { credito: "Familia yagán en canoa (dominio público) · Wikimedia Commons",
      p: "¿Qué pueblo del extremo sur recorría estos canales en canoas hechas con corteza de árbol?",
      o: ["Los yámanas", "Los diaguitas", "Los huarpes"], bien: 0,
      e: "Los yámanas usaban sus canoas para trasladarse entre las costas y las islas y buscar alimento." }
  ];
  var VF = ["Verdadero", "Falso"];
  var AFIRMACIONES = [
    { p: "En una casa guaraní podían vivir varias familias bajo el mismo techo.", o: VF, bien: 0,
      e: "Esas casas eran grandes y se llamaban <em>malocas</em>." },
    { p: "Los huarpes regaban sus cultivos solo con agua de lluvia.", o: VF, bien: 1,
      e: "Construían canales llamados <em>acequias</em> para llevar agua de los ríos y las lagunas hasta sus cultivos." },
    { p: "Los mayas usaban calendarios para planear sus cosechas y sus fiestas.", o: VF, bien: 0,
      e: "Observaban el cielo y usaban sus calendarios para organizar esas actividades." },
    { p: "Los tehuelches usaban boleadoras para cazar animales en la Patagonia.", o: VF, bien: 0,
      e: "Las boleadoras tenían piedras atadas a cuerdas que podían enredarse en las patas del animal." },
    { p: "Vivir de forma sedentaria significa mudarse de un lugar a otro para buscar comida.", o: VF, bien: 1,
      e: "Vivir de forma sedentaria significa quedarse en un mismo lugar. Algunos grupos formaron aldeas donde podían cultivar y criar animales." }
  ];
  var lista = PREGUNTAS, reto = 1, aciertos3 = 0;
  /* imágenes de referencia del reto 3: acompañan sin dar pista */
  var FOTOS3 = ["assets/img/menus/guaranies.jpg", "assets/img/menus/huarpes.jpg", "assets/img/menus/mayas.jpg",
                "assets/img/menus/tehuelches.jpg", "assets/img/secciones/poblamiento/rupestre.jpg"];
  var FOTOS = "assets/img/actividades/reto1/img";
  var RETOS = { 1: "Respondé las preguntas", 2: "Resolvé la sopa de letras", 3: "¿Verdadero o falso?" };
  var PORTADA_MS = 3600, LEER_MS = 6500;

  var pantalla = document.querySelector('[data-screen="reto-1"]');
  var caja = document.getElementById("r1"), portada = document.getElementById("r1-portada");
  var n = 0, aciertos = 0, esperas = [];
  function luego(ms, f) { esperas.push(setTimeout(f, ms)); }

  /* ---------- cronómetro: corre solo mientras se puede jugar (no en portadas, animaciones ni explicaciones) ---------- */
  var sumado = 0, desde = null;
  function texto() {
    var s = Math.floor((sumado + (desde === null ? 0 : Date.now() - desde)) / 1000);
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }
  function correr() { if (desde === null) desde = Date.now(); }
  function frenar() { if (desde !== null) sumado += Date.now() - desde; desde = null; }
  setInterval(function () {
    var r = document.getElementById("r1-reloj");
    if (r && desde !== null) r.textContent = texto();
  }, 250);

  /* ---------- portada: viene y se va sola ---------- */
  function armarPortada(reto, estilo) {
    portada.className = "portada portada--" + estilo;
    portada.innerHTML =
      '<img class="portada__piedra" src="assets/img/actividades/piedra-del-sol.webp" alt="">' +
      '<span class="portada__num" aria-hidden="true">' + reto + '</span>' +
      '<div class="portada__txt"><h2>RETO ' + reto + '</h2><i></i><p>' + RETOS[reto] + '</p></div>';
    portada.hidden = false;
  }
  window.eraPortada = armarPortada;                   /* para poder verlas sueltas */

  /* ---------- una pregunta ---------- */
  function mostrar() {
    var sigue = n > 0, ADELANTO = 1100;                /* entre pregunta y pregunta el encabezado se queda quieto */
    luego(sigue ? 3700 - ADELANTO : 3700, correr);     /* arranca cuando ya están las opciones */
    var q = lista[n], vf = reto === 3, foto = vf ? FOTOS3[n] : FOTOS + (n + 1) + ".jpg?v=2";
    caja.className = "r1" + (vf ? " r3" : "");
    var reloj = document.getElementById("r1-reloj");
    if (sigue) while (reloj.nextSibling) reloj.nextSibling.remove();   /* se cambia solo lo de abajo de la línea */
    else caja.innerHTML =
      '<h2 class="r1__titulo">RETO ' + reto + '</h2><p class="r1__sub">' + (vf ? 'Distinguí entre lo falso y lo verdadero' : 'Contestá correctamente:') + '</p><span class="r1__linea"></span>' +
      '<p class="r1__reloj" id="r1-reloj">' + texto() + '</p>';
    reloj = document.getElementById("r1-reloj");
    reloj.insertAdjacentHTML("afterend",
      '<div class="r1__marco"><div class="r1__dentro">' +
        '<img class="r1__difusa" src="' + foto + '" alt=""><img class="r1__foto" src="' + foto + '" alt="">' +
      '</div></div>' +
      (q.credito ? '<small class="r1__credito">' + q.credito + '</small>' : '') +
      (vf ? '<div class="r3__caja"><p class="r3__frase">' + q.p + '</p></div>' : '<h3 class="r1__pregunta">' + q.p + '</h3>') +
      '<div class="r1__opciones">' + q.o.map(function (t, i) {
        return '<button type="button" class="r1__op" data-i="' + i + '" style="--i:' + i + '"><span>' + (vf ? '' : '<b>' + "ABC"[i] + '.</b> ') + t + '</span></button>';
      }).join("") + '</div>' +
      '<p class="r1__explica"></p>' +
      '<p class="r1__n">' + (n + 1) + '/' + lista.length + '</p>');
    if (sigue && caja.getAnimations) caja.getAnimations({ subtree: true }).forEach(function (a) {
      var t = a.effect && a.effect.target;
      if (a.animationName && t && (reloj.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING)) a.currentTime = ADELANTO;
    });
  }

  function responder(b) {
    frenar();
    var q = lista[n], bien = Number(b.dataset.i) === q.bien;
    var correcta = caja.querySelector('.r1__op[data-i="' + q.bien + '"]');
    caja.classList.add("contestada");
    b.classList.add(bien ? "ok" : "mal");
    caja.classList.add(bien ? "acierto" : "error");
    if (bien) { if (reto === 3) aciertos3++; else aciertos++; }
    else luego(450, function () { correcta.classList.add("ok"); });
    if (reto === 3) {                                  /* bien: pasa a la siguiente; mal: la frase cambia por la explicación */
      if (!bien) luego(900, function () {
        var f = caja.querySelector(".r3__frase");
        f.classList.add("cambia");
        luego(350, function () { f.innerHTML = q.e; f.classList.add("explica"); f.classList.remove("cambia"); });
      });
      luego(bien ? 1900 : 1250 + LEER_MS, seguir);
      return;
    }
    luego(1900, function () {
      correcta.classList.add("sube");
      correcta.style.setProperty("--sube", -(q.bien * 80 + 22) + "px");
      caja.classList.add("resuelta");
      caja.querySelector(".r1__explica").innerHTML = (bien ? "¡Así es! " : "") + q.e;
    });
    luego(1900 + LEER_MS, seguir);
  }
  function seguir() {
    n++;
    if (n < lista.length) mostrar(); else if (reto === 1) conPortada(2, sopa); else final();
  }

  /* ---------- reto 2: sopa de letras ---------- */
  var LETRAS = ["MOTEARUCAP", "SERPIENTEO", "AUCENROSAL", "TDARCOPESL", "PEOLANTIRA",
                "RASBOCETUM", "NULTEROSPA", "OCACAORENT", "NOTALESIMO", "TACANASTOR"];
  var PISTAS = [
    { w: "SERPIENTE", t: "Los aztecas representaban a Quetzalcóatl como un animal con plumas. Lo llamaban la _____ Emplumada." },
    { w: "ADOBE", t: "Los diaguitas hacían las paredes de sus casas con _____, un material hecho con tierra." },
    { w: "LLAMA", t: "Los incas usaban la _____, un animal de cuello largo y lana espesa, para transportar cargas." },
    { w: "CACAO", t: "En los mercados aztecas se podía pagar con semillas de _____, la planta con la que se hace el chocolate." },
    { w: "CANASTO", t: "Con fibras de chaguar, los wichís podían tejer un _____ para guardar o llevar cosas." }
  ];
  var CW = 58.3, CH = 44.5;               /* tamaño de cada casillero */
  var halladas = 0, trazo = null;

  function sopa() {
    halladas = 0; trazo = null;
    luego(3200, correr);                               /* arranca cuando ya se ve la sopa */
    caja.className = "r1 r2";
    caja.innerHTML =
      '<h2 class="r1__titulo">RETO 2</h2><p class="r1__sub">Contestá correctamente:</p><span class="r1__linea"></span>' +
      '<p class="r1__reloj" id="r1-reloj">' + texto() + '</p>' +
      '<div class="r2__marco"></div>' +
      '<div class="r2__sopa">' +
        '<p class="r2__cuenta">' + PISTAS.map(function () { return '<i></i>'; }).join("") + '<span>0 de ' + PISTAS.length + ' palabras</span></p>' +
        '<div class="r2__grilla" id="r2-grilla">' + LETRAS.join("").split("").map(function (l) { return '<b>' + l + '</b>'; }).join("") +
        '<svg viewBox="0 0 ' + (CW * 10) + ' ' + (CH * 10) + '" aria-hidden="true"></svg></div>' +
        '<p class="r2__ayuda">Deslizá el cursor sobre la palabra encontrada para marcarla</p>' +
      '</div>' +
      '<h3 class="r2__pistas">PISTAS</h3><p class="r2__busca">Buscá las palabras que faltan:</p>' +
      '<ol class="r2__lista">' + PISTAS.map(function (p, i) {
        return '<li style="--i:' + i + '" data-w="' + p.w + '"><span class="r2__num">' + (i + 1) + '</span><span class="r2__txt">' + p.t + '</span></li>';
      }).join("") + '</ol>';
  }

  function casillero(e) {
    var r = document.getElementById("r2-grilla").getBoundingClientRect();
    function dentro(v) { return Math.max(0, Math.min(9, Math.floor(v * 10))); }
    return { f: dentro((e.clientY - r.top) / r.height), c: dentro((e.clientX - r.left) / r.width) };
  }
  /* la marca siempre queda en línea recta: horizontal, vertical o diagonal */
  function recta(a, b) {
    var df = b.f - a.f, dc = b.c - a.c, paso = Math.round(Math.atan2(df, dc) / (Math.PI / 4));
    var sf = Math.round(Math.sin(paso * Math.PI / 4)), sc = Math.round(Math.cos(paso * Math.PI / 4));
    var largo = Math.max(Math.abs(df), Math.abs(dc));
    while (largo > 0 && (a.f + sf * largo < 0 || a.f + sf * largo > 9 || a.c + sc * largo < 0 || a.c + sc * largo > 9)) largo--;
    var txt = "";
    for (var k = 0; k <= largo; k++) txt += LETRAS[a.f + sf * k][a.c + sc * k];
    return { fin: { f: a.f + sf * largo, c: a.c + sc * largo }, txt: txt };
  }
  function pintar(linea, a, b) {
    linea.setAttribute("x1", (a.c + .5) * CW); linea.setAttribute("y1", (a.f + .5) * CH);
    linea.setAttribute("x2", (b.c + .5) * CW + .01); linea.setAttribute("y2", (b.f + .5) * CH);
  }

  caja.addEventListener("pointerdown", function (e) {
    var g = e.target.closest("#r2-grilla");
    if (!g || desde === null || trazo || halladas === PISTAS.length) return;
    e.preventDefault();
    try { g.setPointerCapture(e.pointerId); } catch (x) {}
    var l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    g.querySelector("svg").appendChild(l);
    var a = casillero(e);
    trazo = { linea: l, a: a, r: recta(a, a) };
    pintar(l, a, a);
  });
  caja.addEventListener("pointermove", function (e) {
    if (!trazo) return;
    trazo.r = recta(trazo.a, casillero(e));
    pintar(trazo.linea, trazo.a, trazo.r.fin);
  });
  caja.addEventListener("pointercancel", function () {
    if (trazo) trazo.linea.remove();
    trazo = null;
  });
  caja.addEventListener("pointerup", function () {
    if (!trazo) return;
    var t = trazo.r.txt, alReves = t.split("").reverse().join(""), l = trazo.linea;
    trazo = null;
    var li = Array.prototype.filter.call(caja.querySelectorAll(".r2__lista li:not(.lista)"), function (x) {
      return x.dataset.w === t || x.dataset.w === alReves;
    })[0];
    if (!li) {
      if (t.length < 2) { l.remove(); return; }
      l.classList.add("mal");
      setTimeout(function () { l.remove(); }, 600);
      return;
    }
    l.classList.add("ok");
    li.classList.add("lista");
    li.querySelector(".r2__num").textContent = "✓";
    li.querySelector(".r2__txt").innerHTML = li.querySelector(".r2__txt").textContent.replace("_____", "<em>" + li.dataset.w.toLowerCase() + "</em>");
    caja.querySelectorAll(".r2__cuenta i")[halladas].classList.add("on");
    halladas++;
    caja.querySelector(".r2__cuenta span").textContent = halladas + " de " + PISTAS.length + " palabras";
    if (halladas === PISTAS.length) {
      frenar();
      caja.classList.add("completa");
      luego(3500, function () { conPortada(3, verdaderoFalso); });
    }
  });

  /* ---------- reto 3: verdadero o falso (mismo armado que el reto 1) ---------- */
  function verdaderoFalso() {
    reto = 3; lista = AFIRMACIONES; n = 0;
    mostrar();
  }

  /* terminó todo: pasa a la pantalla del tumi y los créditos */
  function final() {
    frenar();
    /* sin haber jugado (atajo ?reto=final) se muestran números de ejemplo */
    document.getElementById("fin-aciertos").textContent = sumado ? aciertos + aciertos3 : 8;
    document.getElementById("fin-tiempo").textContent = sumado ? texto() : "02:47";
    window.eraIr("final");
  }

  caja.addEventListener("click", function (e) {
    var b = e.target.closest(".r1__op");
    if (b && desde !== null && !caja.classList.contains("contestada")) responder(b);
  });

  /* portada del reto (sin cronómetro) y después el reto */
  function conPortada(reto, armar) {
    frenar();
    caja.innerHTML = "";
    armarPortada(reto, (location.search.match(/portada=([abc])/) || [0, "a"])[1]);
    luego(PORTADA_MS, function () {
      portada.hidden = true;
      armar();
    });
  }

  function empezar() {
    n = 0; reto = 1; lista = PREGUNTAS; aciertos = 0; aciertos3 = 0; sumado = 0; desde = null; trazo = null;
    portada.hidden = true;
    void portada.offsetWidth;
    if (/[?&]reto=2/.test(location.search)) conPortada(2, sopa);   /* atajo para probar el 2 solo */
    else if (/[?&]reto=final/.test(location.search)) luego(1500, final);   /* atajo para ver el final */
    else if (/[?&]reto=3/.test(location.search)) conPortada(3, verdaderoFalso);
    else conPortada(1, mostrar);
  }

  function salir() {
    esperas.forEach(clearTimeout);
    esperas = [];
    frenar();
  }

  var estaba = false;
  new MutationObserver(function () {
    var esta = pantalla.classList.contains("is-active");
    if (esta === estaba) return;
    estaba = esta;
    if (esta) empezar(); else salir();
  }).observe(pantalla, { attributes: true, attributeFilter: ["class"] });
})();
