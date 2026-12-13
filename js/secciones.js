/* Secciones de cada pueblo (lo que abre cada botón redondo de su menú).
   Para sumar un pueblo: agregar su entrada en SECCIONES. Se carga después de fichas.js y antes de app.js. */
(function () {
  "use strict";

  /* puntos: x, y en píxeles sobre la foto llevada a 1920 x 1080 */
  var SECCIONES = {
    diaguitas: {
      nombre: "Diaguitas",
      musica: { archivo: "assets/audio/pueblos/diaguitas.mp3", nombre: "Canto diaguita calchaquí, por Paula Suárez", volumen: 0.35 },
      color: "#d4553a",
      lista: [
        { tema: "aldeas", titulo: "Aldeas y viviendas", foto: true,
          texto: "Los diaguitas vivían en aldeas entre los cerros. Allí construían sus casas con paredes de adobe y techos de paja. Si levantás la vista hacia lo alto del cerro, podés encontrar otra construcción: el pucará.",
          puntos: [
            { n: "Pared", t: "Las paredes eran de adobe, un material hecho con tierra.", x: 1205, y: 735, lado: "der" },
            { n: "Techo", t: "Para cubrir sus casas, usaban paja.", x: 1175, y: 572, lado: "der" },
            { n: "Fortaleza", t: "Los pucarás eran fortalezas de piedra que ayudaban a defenderse.", x: 1320, y: 335, lado: "izq" }
          ] },
        { tema: "riego", titulo: "Cultivos y riego", foto: true,
          texto: "¿Cómo sembrás en la ladera de un cerro? Los diaguitas construían grandes escalones de piedra y los rellenaban con tierra para cultivar. También hacían canales para llevar agua hasta sus plantas.",
          puntos: [
            { n: "Escalón de piedra", t: "Cada escalón dejaba una superficie más plana para sembrar. Se llamaba terraza de cultivo.", x: 1200, y: 515, lado: "der" },
            { n: "Canal", t: "Por los canales llegaba el agua para regar las plantas.", x: 575, y: 855 },
            { n: "Cultivos", t: "Sembraban maíz, porotos, zapallo y quinoa.", x: 1500, y: 700 }
          ] },
        { tema: "organizacion", titulo: "Organización",
          texto: "Cada aldea tenía un jefe llamado cacique. Él repartía las tierras y organizaba las tareas de cultivo y las ceremonias. El cargo era hereditario, es decir, pasaba de una generación a otra dentro de la familia." },
        { tema: "creencias", titulo: "Creencias",
          texto: "Los diaguitas realizaban ceremonias en honor a Inti, el dios Sol, y a la Pachamama, la Madre Tierra. El Sol y la tierra eran parte de su vida diaria y también de sus creencias." },
        { tema: "artesanias", titulo: "Artesanías",
          texto: "Con arcilla y barro, los diaguitas hacían vasijas. Con la lana de los animales que pastoreaban, tejían ropa para vestirse. También sabían trabajar los metales.",
          puntos: [
            { n: "Vasija", t: "Usaban arcilla y barro para fabricar vasijas de distintos tamaños.", x: 1050, y: 720 },
            { n: "Tejido", t: "Aprovechaban la lana de animales como la llama para tejer su ropa.", x: 1500, y: 600 }
          ] },
        { tema: "hoy", titulo: "Su vida hoy",
          texto: "Hoy hay comunidades diaguitas en provincias como Catamarca, Salta y Tucumán. Muchas mantienen tradiciones como tejer en telar, hacer vasijas y criar animales. En Amaicha del Valle, Tucumán, cada año se celebra la Fiesta de la Pachamama en honor a la Madre Tierra.",
          galeria: [
            { n: "Telar", archivo: "telar1", credito: "© Djalma Orellana S.", t: "El tejido en telar es una tradición que muchas comunidades diaguitas mantienen viva." },
            { n: "Vasija", archivo: "vasija1", t: "Algunas familias elaboran artesanías de arcilla y las venden a quienes visitan la región." },
            { n: "Fiesta", archivo: "fiesta1", t: "En Amaicha del Valle, la celebración de la Pachamama dura tres días." }
          ] }
      ]
    }
  };

  var W = 1920, ALTO = 1080;

  function limitar(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function cartel(i, n, t, x, y) {
    return '<div class="sec__cartel" id="' + i + '" role="tooltip" style="left:' + x + 'px;top:' + y + 'px">' +
      '<div><h4>' + n + '</h4><p>' + t + '</p></div></div>';
  }

  function punto(i, n, x, y) {
    return '<button type="button" class="sec__punto" style="left:' + x + 'px;top:' + y + 'px" aria-label="' + n +
      '" aria-describedby="' + i + '" aria-expanded="false"><span></span></button>';
  }

  /* puntos sobre la foto, con su cartel y la línea que los une */
  function interactiva(base, puntos) {
    var lineas = "", cosas = "";
    puntos.forEach(function (p, k) {
      var izq = p.lado ? p.lado === "izq" : p.x > 960, x = izq ? p.x - 470 : p.x + 170, y = limitar(p.y - 150, 130, 800);
      lineas += '<line data-k="' + k + '" x1="' + p.x + '" y1="' + p.y + '" x2="' + (izq ? x + 300 : x) + '" y2="' + (y + 90) + '"/>';
      cosas += punto(base + k, p.n, p.x, p.y) + cartel(base + k, p.n, p.t, x, y);
    });
    return '<svg class="sec__lineas" viewBox="0 0 ' + W + ' ' + ALTO + '" aria-hidden="true">' + lineas + '</svg>' + cosas;
  }

  /* tres fotos en fila; mientras falte un archivo se ve su nombre en el hueco */
  function galeria(base, carpeta, fotos) {
    var cosas = "";
    fotos.forEach(function (f, k) {
      var x = 285 + k * 480;                            /* tres columnas anchas debajo del texto */
      cosas += '<figure class="sec__foto" style="left:' + x + 'px;top:600px"><span>' + f.archivo + '</span>' +
        '<img src="' + carpeta + f.archivo + '.jpg" alt="' + f.n + '" onerror="this.remove()">' + (f.credito ? '<figcaption>' + f.credito + '</figcaption>' : "") + '</figure>' +
        punto(base + k, f.n, x + 225, 885) + cartel(base + k, f.n, f.t, x + 75, 705);
    });
    return cosas;
  }

  function flecha(clase, destino, etiqueta, d) {
    return '<button type="button" class="sec__flecha ' + clase + '" data-fade="' + destino + '" aria-label="' + etiqueta + '">' +
      '<svg viewBox="0 0 48 62" aria-hidden="true"><path d="' + d + '"/></svg></button>';
  }

  var stage = document.getElementById("stage");
  Object.keys(SECCIONES).forEach(function (id) {
    var p = SECCIONES[id], menu = "p-" + id, carpeta = "assets/img/secciones/" + id + "/";
    var ids = p.lista.map(function (s) { return "s-" + id + "-" + s.tema; });
    /* la música suena en el menú del pueblo y en todas sus secciones */
    function conMusica(el) {
      if (!el || !p.musica) return;
      el.dataset.pista = p.musica.archivo;
      el.dataset.cancion = p.musica.nombre;
      el.dataset.volumen = p.musica.volumen;
    }
    conMusica(document.querySelector('[data-screen="' + menu + '"]'));

    p.lista.forEach(function (sec, k) {
      var s = document.createElement("section"), base = ids[k] + "-c";
      s.className = "screen screen--seccion";
      s.dataset.screen = ids[k];
      s.dataset.group = "ficha";                       /* misma música que los menús */
      s.style.setProperty("--pc", p.color);
      var icono = "url(assets/icons/temas/" + sec.tema + ".svg?v=3)";
      var nombres = sec.galeria ? "" : (sec.puntos || []).length ? interactiva(base, sec.puntos) : "";
      s.innerHTML =
        '<div class="sec__escena"><div class="sec__fondo" data-fondo="' +
          (sec.foto ? carpeta + sec.tema + ".jpg" : "assets/img/menus/" + id + ".jpg") + '"></div></div>' +
        '<div class="sec__velo' + (sec.galeria ? " sec__velo--galeria" : "") + '"></div>' +
        '<div class="sec__escena sec__escena--puntos">' + (sec.galeria ? galeria(base, carpeta, sec.galeria) : nombres) + '</div>' +
        '<div class="sec">' +
          '<h2 class="sec__pueblo">' + p.nombre + '</h2>' +
          '<span class="sec__icono" aria-hidden="true"><span style="-webkit-mask-image:' + icono + ';mask-image:' + icono + '"></span></span>' +
          '<h3 class="sec__titulo">' + sec.titulo + '</h3>' +
          '<p class="sec__texto">' + sec.texto + '</p>' +
          '<button type="button" class="fm__nav sec__volver" data-fade="' + menu + '" aria-label="Volver al menú de ' + p.nombre + '">' +
            '<svg viewBox="0 0 210 32" aria-hidden="true"><path class="fm__caja" d="M8.5 1.25H201.5L208.75 8.5V23.5L201.5 30.75H8.5L1.25 23.5V8.5Z"/>' +
            '<polyline class="fm__flecha" points="28,10 21,16 28,22"/><text x="117" y="22.5" text-anchor="middle">VOLVER AL MENÚ</text></svg></button>' +
          (k > 0 ? flecha("sec__flecha--ant", ids[k - 1], "Sección anterior: " + p.lista[k - 1].titulo, "M44 3L19 31L44 59H30L5 31L30 3Z") : "") +
          (k < ids.length - 1 ? flecha("sec__flecha--sig", ids[k + 1], "Sección siguiente: " + p.lista[k + 1].titulo, "M4 3L29 31L4 59H18L43 31L18 3Z") : "") +
        '</div>';
      conMusica(s);
      stage.insertBefore(s, document.getElementById("ui-skip"));

      /* el botón redondo del menú pasa a abrir su sección */
      var boton = document.querySelector('[data-screen="' + menu + '"] .fm__circulo span[data-icono="' + sec.tema + '"]');
      if (boton) boton.parentNode.dataset.fade = ids[k];
    });
  });

  /* ---------- carteles: se abren al posarse, al tocar o con el teclado ---------- */
  function abrir(b, si) {
    var escena = b.parentNode, i = b.getAttribute("aria-describedby");
    if (si) Array.prototype.forEach.call(escena.querySelectorAll('.sec__punto[aria-expanded="true"]:not(.fijo)'), function (o) { if (o !== b) abrir(o, false); });
    clearTimeout(b.reloj);
    b.setAttribute("aria-expanded", si);
    escena.querySelector("#" + i).classList.toggle("abierto", si);
    var l = escena.querySelector('line[data-k="' + i.slice(i.lastIndexOf("-c") + 2) + '"]');
    if (l) l.classList.toggle("abierto", si);
  }

  function fijar(b, si) {                              /* con un clic el cartel queda desplegado */
    b.classList.toggle("fijo", si);
    b.setAttribute("aria-pressed", si);
    abrir(b, si);
  }

  Array.prototype.forEach.call(document.querySelectorAll(".sec__punto"), function (b) {
    var carta = b.parentNode.querySelector("#" + b.getAttribute("aria-describedby"));
    function entrar(e) { if (e.pointerType !== "touch") abrir(b, true); }
    function salir(e) {                                 /* da tiempo a pasar del punto al cartel */
      if (e.pointerType === "touch" || b.classList.contains("fijo")) return;
      clearTimeout(b.reloj);
      b.reloj = setTimeout(function () { abrir(b, false); }, 350);
    }
    b.addEventListener("pointerenter", entrar);
    b.addEventListener("pointerleave", salir);
    carta.addEventListener("pointerenter", function () { clearTimeout(b.reloj); });
    carta.addEventListener("pointerleave", salir);
    b.addEventListener("click", function () { fijar(b, !b.classList.contains("fijo")); });
    b.addEventListener("focus", function () { if (b.matches(":focus-visible")) abrir(b, true); });
    b.addEventListener("blur", function () { if (!b.classList.contains("fijo")) abrir(b, false); });
  });

  /* un clic afuera cierra lo que se abrió al pasar; los fijados se quedan */
  document.addEventListener("click", function (e) {
    if (e.target.closest(".sec__punto, .sec__cartel")) return;
    Array.prototype.forEach.call(document.querySelectorAll('.sec__punto[aria-expanded="true"]:not(.fijo)'), function (b) { abrir(b, false); });
  });

  /* al salir de una sección, todo vuelve a quedar cerrado */
  Array.prototype.forEach.call(document.querySelectorAll(".screen--seccion"), function (s) {
    var estaba = false;
    new MutationObserver(function () {
      var esta = s.classList.contains("is-active");
      if (estaba && !esta) Array.prototype.forEach.call(s.querySelectorAll(".sec__punto"), function (b) { fijar(b, false); });
      estaba = esta;
    }).observe(s, { attributes: true, attributeFilter: ["class"] });
  });
})();
