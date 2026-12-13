/* Pueblos del Sur: mapa interactivo (explorar) y juego de rascar el mapa.
   Necesita d3 y topojson. Las ubicaciones son aproximadas. */
(function () {
  "use strict";

  var pantalla = document.querySelector('[data-screen="sur"]');
  var ayuda = document.getElementById("sur-ayuda");
  if (!window.d3 || !window.topojson) {
    ayuda.textContent = "No se pudo cargar el mapa. Revisá la conexión a internet.";
    return;
  }

var Z = [
  { n:'Diaguitas', c:'#d4553a',
    r:[[[-66.3,-24.3],[-65.6,-25.2],[-65.5,-26.8],[-65.9,-28.4],[-66.2,-29.6],[-67.3,-30.7],[-68.8,-30.6],[-69.4,-29],[-68.6,-27.2],[-67.6,-25.5],[-66.8,-24.4]],[[-71.4,-27],[-69.6,-26.8],[-69.5,-28.5],[-69.9,-30],[-70.3,-31.9],[-71.7,-32.1],[-71.5,-29.5]]],
    m:[[-67.5,-27.8],[-70.8,-29.6]],
    donde:'Noroeste argentino (valles Calchaquíes, Catamarca, La Rioja, norte de San Juan) y Norte Chico de Chile, de Copiapó a Choapa.',
    dato:'Vivían a ambos lados de los Andes y compartían la lengua cacán.',
    texto:'Eran un pueblo originario del <strong>noroeste</strong> de lo que hoy es la Argentina. Vivían en aldeas entre cerros, cultivaban maíz y zapallo, y usaban lana de llama para tejer su ropa.' },
  { n:'Huarpes', c:'#9a74c9',
    r:[[[-69.6,-30.2],[-68.3,-30.2],[-67.5,-31.2],[-66.5,-32],[-65.4,-32.5],[-65.6,-33.6],[-67,-34.6],[-69.6,-34.8],[-70,-33.5],[-70,-31.5]]],
    m:[[-68.3,-32.8]],
    donde:'Cuyo: del río Jáchal al río Diamante, y de los Andes al valle de Conlara.',
    dato:'Su centro eran las lagunas de Guanacache. Hablaban allentiac y millcayac.',
    texto:'Eran un pueblo originario de <strong>Cuyo</strong>, una región donde llovía poco. Vivían en casas de piedra o excavadas en parte en la tierra, y llevaban agua de los ríos por canales para regar sus cultivos de maíz y zapallo.' },
  { n:'Comechingones', c:'#d98aa8',
    r:[[[-64.9,-29.7],[-64,-30.1],[-63.9,-31.4],[-64.1,-32.8],[-64.7,-33.4],[-65.5,-33],[-65.6,-32.2],[-65.4,-31],[-65.3,-30.2]]],
    m:[[-64.7,-31.6]],
    donde:'Sierras de Córdoba y norte de San Luis.',
    dato:'Se dividían en dos grupos: hênîa al norte y kâmîare al sur.',
    texto:'Eran un pueblo originario de las sierras de lo que hoy son <strong>Córdoba y San Luis</strong>. Vivían en aldeas, cultivaban maíz, zapallo y maní, y criaban llamas.' },
  { n:'Guaraníes', c:'#86bd3f',
    r:[[[-57.6,-20],[-55.5,-20.6],[-53,-22],[-51,-22.7],[-47.5,-23.4],[-46,-24],[-48.5,-26],[-48.8,-28.5],[-50.5,-30.5],[-52.3,-32.2],[-53.6,-32.6],[-55.5,-31.4],[-57.4,-30.4],[-58.5,-28.5],[-58.7,-27.3],[-57.9,-25.8],[-57.7,-24],[-57.9,-22]],[[-64.3,-18.3],[-63,-18.5],[-62.9,-20.5],[-63.3,-22],[-64.3,-22.2],[-64.7,-20]],[[-59.7,-32.9],[-58.4,-33],[-58.3,-34.3],[-58.9,-34.4],[-59.8,-33.7]]],
    m:[[-53,-26],[-63.8,-20.2],[-59,-33.7]],
    donde:'Paraguay, noreste argentino, sur de Brasil, norte de Uruguay, delta del Paraná y este de Bolivia (chiriguanos).',
    dato:'Habitaban las selvas junto a los ríos Paraná, Paraguay y Uruguay.',
    texto:'Eran un pueblo originario que vivía entre <strong>selvas y ríos</strong>, en zonas de lo que hoy son la Argentina y otros países vecinos. Cultivaban mandioca y maíz, pescaban desde canoas y hacían música con flautas, tambores y maracas.' },
  { n:'Qom (tobas)', c:'#e8b84a',
    r:[[[-64.2,-22.6],[-63,-22.5],[-61.5,-23.4],[-59.3,-23.6],[-57.8,-24.3],[-58,-25.3],[-58.4,-26.8],[-59.2,-28.5],[-60.2,-29.5],[-61.5,-28.5],[-62,-26.5],[-63,-25],[-64,-23.8]]],
    m:[[-60.5,-26.5]],
    donde:'Gran Chaco, a lo largo de los ríos Bermejo y Pilcomayo.',
    dato:'En el siglo XVII incorporaron el caballo.',
    texto:'Eran un pueblo originario de la <strong>región chaqueña</strong>. Pescaban con grandes redes en los ríos, cazaban animales como vizcachas y patos, y preparaban harina con frutos del algarrobo.' },
  { n:'Wichís', c:'#4fb3a0',
    r:[[[-64.6,-21.2],[-63.3,-21],[-62,-21.8],[-60.8,-23],[-61.3,-24.2],[-62.6,-24.8],[-64,-24.2],[-64.7,-23]]],
    m:[[-62.8,-22.7]],
    donde:'Oeste del Chaco, entre los ríos Pilcomayo y Bermejo, en Argentina y Bolivia.',
    dato:'En Bolivia se los conoce como weenhayek.',
    texto:'Eran un pueblo originario de los bosques y las orillas de los ríos del <strong>Chaco</strong>. Se alimentaban de lo que cazaban, pescaban y recolectaban, y tejían canastos y telas con las fibras de una planta llamada chaguar.' },
  { n:'Tehuelches', c:'#6f9fd8',
    r:[[[-71.4,-40],[-68.5,-38.9],[-66,-39.8],[-62.8,-40.5],[-63.5,-42.5],[-64.5,-44.5],[-65.5,-47],[-67,-49.5],[-68.3,-52.3],[-69.5,-52.6],[-70.8,-53.2],[-71.3,-53.7],[-72.5,-52.5],[-72.6,-50.5],[-72.3,-48],[-71.9,-46],[-71.7,-44],[-71.7,-42]]],
    m:[[-69,-46]],
    donde:'Patagonia, desde los ríos Negro y Limay hasta el estrecho de Magallanes, en Argentina y Chile.',
    dato:'Eran nómadas y cazaban guanacos. Las fuentes no coinciden en si llegaban a la región pampeana.',
    texto:'Eran un pueblo originario de la <strong>Patagonia</strong>. Se trasladaban en grupos por la meseta para cazar guanacos y ñandúes, y también recolectaban raíces para comer.' },
  { n:"Selk'nam", c:'#f08a5d',
    r:[[[-70.6,-52.6],[-68.4,-52.4],[-67.3,-53.9],[-66.6,-54.5],[-67.8,-54.6],[-69.5,-54.4],[-70.8,-54],[-70.6,-53.2]]],
    m:[[-68.9,-53.5]],
    donde:'Norte y centro de la Isla Grande de Tierra del Fuego, en Argentina y Chile.',
    dato:'Cazaban guanacos en grupo. También se los llamó onas.',
    texto:'Eran un pueblo originario del interior de la Isla Grande de <strong>Tierra del Fuego</strong>. Cazaban guanacos con arco y flecha y usaban sus pieles para hacer mantos y refugios que los protegían del frío.' },
  { n:'Yámanas', c:'#f4dfc8',
    r:[[[-71.9,-54.3],[-70,-54.7],[-68.5,-54.75],[-67,-54.85],[-66.2,-55],[-66.2,-55.7],[-67.2,-56],[-68.5,-56.1],[-70.5,-55.6],[-72.1,-54.9]]],
    m:[[-68.6,-55.35]],
    donde:'Canal Beagle e islas hasta el cabo de Hornos.',
    dato:'Eran canoeros: cazaban lobos marinos y aves, y recolectaban moluscos.',
    texto:'Eran un pueblo originario de las costas e islas del <strong>extremo sur</strong>. Se movían entre las islas en canoas hechas con corteza de árbol, cazaban lobos marinos y juntaban mariscos para comer.' }
];

  /* medidas sobre el lienzo de 1920 x 905 de la maqueta */
  var X0 = 480, X1 = 1225, ALTO = 905, SANGRE = 100, FICHA = { x: 1239, y: 165 };
  var PINCEL = 22, META = 0.85;
  var svg = d3.select("#sur-mapa");
  /* escala y posición tomadas de la maqueta: el mapa sale a corte por arriba */
  var proj = d3.geoMercator().scale(959.7).center([-69, -46]).translate([665, 584]);
  var path = d3.geoPath(proj);
  var curva = d3.line().curve(d3.curveCatmullRomClosed.alpha(0.5));
  Z.forEach(function (z) {
    z.d = z.r.map(function (r) { return curva(r.map(proj)); });
    z.centros = z.r.map(function (r) {
      var p = r.map(proj);
      return [d3.mean(p, function (q) { return q[0]; }), d3.mean(p, function (q) { return q[1]; })];
    });
  });

  var modo = "explorar", activo = null, juego = null, listo = false;
  var capaZonas, capaCubierta, capaMarcas, capaGuia, trazoMascara, tierraD;
  var ficha = d3.select("#sur-ficha");
  var lista = document.getElementById("sur-pueblos");
  var btnExplorar = document.getElementById("sur-explorar");
  var btnJugar = document.getElementById("sur-jugar");

  /* ---------- ficha fija y línea animada ---------- */
  function abrirFicha(html, color) {
    ficha.style("--c", color).html(html).classed("abierta", false);
    void ficha.node().offsetWidth;
    ficha.classed("abierta", true);
  }
  function borrarGuia() { capaGuia.selectAll("*").interrupt().remove(); }
  function trazarGuia(desde, color, alTerminar) {
    borrarGuia();
    var hasta = [FICHA.x, FICHA.y];
    var largo = Math.hypot(hasta[0] - desde[0], hasta[1] - desde[1]);
    var rapido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    capaGuia.append("circle").attr("cx", desde[0]).attr("cy", desde[1]).attr("r", 0).attr("fill", color)
      .transition().duration(rapido ? 0 : 200).attr("r", 7);
    capaGuia.append("circle").attr("cx", desde[0]).attr("cy", desde[1]).attr("r", 7).attr("fill", "none").attr("stroke", color).attr("stroke-width", 2)
      .transition().duration(rapido ? 0 : 700).attr("r", 24).attr("stroke-opacity", 0);
    capaGuia.append("line").attr("x1", desde[0]).attr("y1", desde[1]).attr("x2", hasta[0]).attr("y2", hasta[1])
      .attr("stroke", color).attr("stroke-width", 2.5).attr("stroke-dasharray", largo).attr("stroke-dashoffset", largo)
      .transition().duration(rapido ? 0 : 550).ease(d3.easeCubicInOut).attr("stroke-dashoffset", 0)
      .on("end", alTerminar);
  }

  /* acceso al menú de cada pueblo (las pantallas las arma fichas.js) */
  function menuDe(z) {
    return "p-" + z.n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(" ")[0].replace(/[^a-z]/g, "");
  }
  function mas(z) {                                      /* botón "+" de la placa: abre el menú del pueblo */
    var claro = z.c === "#f4dfc8" ? ' style="--signo:#0b0807;--encima:#fff"' : "";
    return '<button type="button" class="sur__mas" data-fade="' + menuDe(z) + '" aria-label="Ir al menú de ' + z.n.replace("'", "&#39;") + '"' + claro + '>' +
      '<svg viewBox="0 0 56 56" aria-hidden="true"><path d="M28 14v28M14 28h28"/></svg></button>';
  }

  /* explorando: clic en la zona o en el "+" abre el menú del pueblo.
     En pantalla táctil, el primer toque muestra la ficha y el segundo abre el menú. */
  var tocando = false, desde = 0;
  document.addEventListener("pointerdown", function (e) { tocando = e.pointerType === "touch"; }, true);
  var pendiente;
  function asomar(i, ancla) {
    clearTimeout(pendiente);
    if (modo === "explorar" && activo !== null && activo !== i && !tocando) {
      pendiente = setTimeout(function () { mostrar(i, ancla); }, 220);
    } else mostrar(i, ancla);
  }
  function quitar() { clearTimeout(pendiente); }
  function elegir(i, ancla) {
    if (modo !== "explorar") return;
    quitar();
    if (tocando) {
      if (activo !== i) { mostrar(i, ancla); return; }
      if (Date.now() - desde < 500) return;
      tocando = false;
    }
    if (window.eraIr) window.eraIr(menuDe(Z[i]));
  }

  /* ---------- explorar ---------- */
  /* foto al pie de la placa: assets/img/pueblos/<pueblo>1.jpg (si no existe, no se muestra) */
  function foto(z) {
    return '<img class="sur__foto" src="assets/img/pueblos/' + menuDe(z).slice(2) + '1.jpg" alt="' + z.n.replace("'", "&#39;") + '" onerror="this.remove()">';
  }
  function pintar(i) {
    capaMarcas.selectAll(".sur__marca").classed("mas", function () { return i !== null && +this.dataset.i === i; });
    capaZonas.selectAll(".sur__zona").attr("fill-opacity", function () {
      return i === null ? 0.62 : +this.dataset.i === i ? 0.95 : 0.2;
    });
  }
  function mostrar(i, ancla) {
    if (modo !== "explorar" || activo === i) return;
    activo = i;
    desde = Date.now();
    pintar(i);
    ficha.classed("abierta", false);
    var z = Z[i];
    trazarGuia(ancla, z.c, function () {
      abrirFicha("<h3>" + z.n + "</h3>" + '<div class="sur__texto"><p>' + z.texto + "</p></div>" + foto(z) + mas(z), z.c);
    });
  }
  function ocultar() {
    activo = null;
    pintar(null);
    borrarGuia();
    ficha.classed("abierta", false);
  }

  /* ---------- juego de rascar ---------- */
  function muestras(i) {
    var ctx = document.createElement("canvas").getContext("2d");
    var tierra = new Path2D(tierraD);
    return Z[i].d.map(function (d) {
      var zona = new Path2D(d), puntos = [];
      for (var x = X0; x < X1; x += 4)
        for (var y = 0; y < ALTO; y += 4)
          if (ctx.isPointInPath(zona, x, y) && ctx.isPointInPath(tierra, x, y)) puntos.push({ x: x, y: y, visto: false });
      return { puntos: puntos, lista: false };
    });
  }
  function vistos(parte) { return parte.puntos.filter(function (q) { return q.visto; }).length; }
  function empezar(i) {
    var z = Z[i];
    Array.prototype.forEach.call(lista.children, function (b, k) { b.setAttribute("aria-pressed", k === i); });
    juego = { i: i, partes: muestras(i), trazo: "", ultimo: null, ganado: false };
    borrarGuia();
    capaZonas.selectAll("*").remove();
    z.d.forEach(function (d) { capaZonas.append("path").attr("d", d).attr("fill", z.c).attr("fill-opacity", 0.95); });
    trazoMascara.attr("d", "");
    capaCubierta.interrupt().style("display", null).attr("opacity", 1);
    abrirFicha("<h3>" + z.n + "</h3><p>Mantené apretado y rascá el mapa hasta descubrir dónde vivían.</p>" +
      '<p id="sur-cuenta"></p><div class="sur__barra"><i id="sur-avance"></i></div>' +
      '<div><button type="button" class="sur__btn" id="sur-pista-btn">Pista</button><button type="button" class="sur__btn" id="sur-otra">Reiniciar</button>' +
      '<p id="sur-pista" hidden><em>' + z.donde + "</em></p></div>", z.c);
    document.getElementById("sur-pista-btn").onclick = function () { document.getElementById("sur-pista").hidden = false; };
    document.getElementById("sur-otra").onclick = function () { empezar(i); };
    actualizar();
  }
  function actualizar() {
    var listas = juego.partes.filter(function (p) { return p.lista; }).length;
    var avance = d3.mean(juego.partes, function (p) { return p.lista ? 1 : Math.min(1, vistos(p) / (p.puntos.length * META)); });
    document.getElementById("sur-cuenta").textContent = "Zonas descubiertas: " + listas + " de " + juego.partes.length;
    document.getElementById("sur-avance").style.width = Math.round(avance * 100) + "%";
  }
  function rascar(p) {
    if (!juego || juego.ganado) return;
    var a = juego.ultimo || p;
    juego.trazo += "M" + a[0] + "," + a[1] + "L" + p[0] + "," + (p[1] + 0.01);
    juego.ultimo = p;
    var dx = p[0] - a[0], dy = p[1] - a[1], l2 = dx * dx + dy * dy;
    juego.partes.forEach(function (parte, k) {
      if (parte.lista) return;
      parte.puntos.forEach(function (q) {
        if (q.visto) return;
        var t = l2 ? Math.max(0, Math.min(1, ((q.x - a[0]) * dx + (q.y - a[1]) * dy) / l2)) : 0;
        if (Math.hypot(q.x - a[0] - t * dx, q.y - a[1] - t * dy) <= PINCEL) q.visto = true;
      });
      if (vistos(parte) >= parte.puntos.length * META) {
        parte.lista = true;
        capaZonas.append("path").attr("d", Z[juego.i].d[k]).attr("fill", "none").attr("stroke", "#fff").attr("stroke-width", 3);
        parte.puntos.forEach(function (q) { juego.trazo += "M" + q.x + "," + q.y + "l0,0.01"; });
      }
    });
    trazoMascara.attr("d", juego.trazo);
    actualizar();
    if (juego.partes.every(function (parte) { return parte.lista; })) ganar();
  }
  function ganar() {
    juego.ganado = true;
    var i = juego.i, z = Z[i];
    capaCubierta.transition().duration(900).attr("opacity", 0).on("end", function () { capaCubierta.style("display", "none"); });
    ficha.classed("abierta", false);
    trazarGuia(z.centros[0], z.c, function () {
      abrirFicha('<div class="sur__logro"><p><strong>¡Lo lograste!</strong></p><p>encontraste a los</p></div>' +
        '<h3' + (z.n.length > 10 ? ' class="largo"' : '') + '>' + z.n + '</h3>' +
        '<div class="sur__texto"><p>' + z.texto + '</p></div>' +
        foto(z) + mas(z), z.c);
    });
  }

  /* ---------- cambio de modo ----------
     "inicio": el juego ya listo para rascar, sin ningún botón marcado (las zonas no se ven)
     "jugar" y "explorar": el que se haya elegido */
  function cambiarModo(nuevo) {
    var jugando = nuevo !== "explorar";
    modo = jugando ? "jugar" : "explorar"; juego = null; activo = null;
    btnExplorar.setAttribute("aria-pressed", nuevo === "explorar");
    btnJugar.setAttribute("aria-pressed", nuevo === "jugar");
    lista.hidden = !jugando;
    ayuda.textContent = jugando ? "Elegí un pueblo y pasá el cursor por el mapa para descubrir dónde habitaban:"
                                : "Pasá el cursor sobre el mapa y descubrí quiénes vivieron allí";
    svg.classed("jugando", jugando);
    borrarGuia();
    capaZonas.selectAll("*").remove();
    capaCubierta.interrupt().attr("opacity", 1).style("display", "none");
    capaMarcas.style("display", jugando ? "none" : null);
    capaMarcas.selectAll(".sur__marca").classed("mas", false);
    ficha.classed("abierta", false);
    if (jugando) { empezar(0); return; }
    Z.forEach(function (z, i) {
      z.d.forEach(function (d, k) {
        capaZonas.append("path").attr("class", "sur__zona").attr("data-i", i).attr("d", d).attr("fill", z.c).attr("fill-opacity", 0.62)
          .on("pointerenter", function () { asomar(i, z.centros[k]); })
          .on("pointerleave", quitar)
          .on("click", function () { elegir(i, z.centros[k]); });
      });
    });
  }

  /* ---------- armado del mapa ---------- */
  /* islas que no van en este mapa: Juan Fernández (frente a Chile) y Georgias del Sur */
  function limpiar(topo, obj) {
    function fuera(arcs) {
      var g = d3.geoCentroid(topojson.feature(topo, { type: "Polygon", arcs: arcs }));
      return (g[0] < -76.5 && g[1] > -40 && g[1] < -20) || (g[0] > -40 && g[0] < -25 && g[1] < -50);
    }
    obj.geometries.forEach(function (g) {
      if (g.type === "MultiPolygon") g.arcs = g.arcs.filter(function (a) { return !fuera(a); });
      else if (g.type === "Polygon" && fuera(g.arcs)) { g.type = "MultiPolygon"; g.arcs = []; }
    });
  }

  function armar(mundo, arg) {
    limpiar(mundo, mundo.objects.countries);
    limpiar(arg, arg.objects.arg);
    var paises = topojson.feature(mundo, mundo.objects.countries);
    tierraD = paises.features
      .filter(function (f) { return ["032", "068", "076", "152", "600", "858", "238", "604"].indexOf(f.id) !== -1; })
      .map(path).join("");

    var defs = svg.append("defs");
    defs.append("clipPath").attr("id", "sur-tierra").append("path").attr("d", tierraD);
    defs.append("clipPath").attr("id", "sur-marco").append("rect").attr("x", X0).attr("y", -SANGRE).attr("width", X1 - X0).attr("height", ALTO + 2 * SANGRE);
    var grano = defs.append("pattern").attr("id", "sur-grano").attr("width", 14).attr("height", 14).attr("patternUnits", "userSpaceOnUse");
    grano.append("rect").attr("width", 14).attr("height", 14).attr("fill", "#5a4029");
    [[3, 3], [10, 6], [5, 11], [12, 12]].forEach(function (c) {
      grano.append("circle").attr("cx", c[0]).attr("cy", c[1]).attr("r", 1.3).attr("fill", "#7a5a38");
    });
    var mascara = defs.append("mask").attr("id", "sur-rascado").attr("maskUnits", "userSpaceOnUse")
      .attr("x", X0).attr("y", -SANGRE).attr("width", X1 - X0).attr("height", ALTO + 2 * SANGRE);
    mascara.append("rect").attr("x", X0).attr("y", -SANGRE).attr("width", X1 - X0).attr("height", ALTO + 2 * SANGRE).attr("fill", "#fff");
    trazoMascara = mascara.append("path").attr("fill", "none").attr("stroke", "#000").attr("stroke-width", PINCEL * 2).attr("stroke-linecap", "round");

    var mapa = svg.append("g").attr("clip-path", "url(#sur-marco)");
    mapa.append("path").attr("d", path(paises)).attr("fill", "#17110c");
    capaZonas = mapa.append("g").attr("clip-path", "url(#sur-tierra)");
    capaCubierta = mapa.append("g").style("display", "none");
    capaCubierta.append("path").attr("d", tierraD).attr("fill", "url(#sur-grano)").attr("mask", "url(#sur-rascado)");

    var lineas = mapa.append("g").style("pointer-events", "none").attr("fill", "none");
    lineas.selectAll("path").data(topojson.feature(arg, arg.objects.arg).features).join("path")
      .attr("d", path).attr("stroke", "#f4dfc8").attr("stroke-opacity", 0.22).attr("stroke-width", 0.6);
    lineas.append("path").attr("d", path(topojson.mesh(mundo, mundo.objects.countries, function (a, b) { return a !== b; })))
      .attr("stroke", "#f4dfc8").attr("stroke-opacity", 0.75).attr("stroke-width", 1.1);
    lineas.append("path").attr("d", path(topojson.mesh(mundo, mundo.objects.countries, function (a, b) { return a === b; })))
      .attr("stroke", "#fad078").attr("stroke-opacity", 0.55).attr("stroke-width", 0.9);
    [["ARGENTINA", -66.5, -36.2], ["CHILE", -73.8, -35], ["BOLIVIA", -66.5, -18.2], ["PARAGUAY", -59.6, -21.6],
     ["BRASIL", -50.5, -19.8], ["URUGUAY", -55.7, -33], ["Islas Malvinas", -59.4, -53.6]].forEach(function (t) {
      var p = proj([t[1], t[2]]);
      lineas.append("text").attr("x", p[0]).attr("y", p[1]).attr("text-anchor", "middle").attr("font-family", "EB Garamond, Georgia, serif")
        .attr("font-size", 14).attr("letter-spacing", ".14em").attr("fill", "#bfa98f").text(t[0]);
    });

    capaGuia = svg.append("g").style("pointer-events", "none");
    capaMarcas = svg.append("g");
    Z.forEach(function (z, i) {
      z.m.forEach(function (pt) {
        var p = proj(pt);
        var ver = function () { asomar(i, p); };
        var g = capaMarcas.append("g").attr("class", "sur__marca").attr("tabindex", 0).attr("role", "button").attr("aria-label", z.n)
          .attr("data-i", i).style("--c", z.c)
          .on("pointerenter focus", ver)
          .on("pointerleave", quitar)
          .on("click", function () { elegir(i, p); });
        g.append("circle").attr("cx", p[0]).attr("cy", p[1]).attr("r", 12).attr("fill", "#030303").attr("stroke", z.c).attr("stroke-width", 2);
        g.append("text").attr("x", p[0]).attr("y", p[1] + 5).attr("text-anchor", "middle").attr("font-size", 15).attr("font-weight", 700).attr("fill", z.c).text(i + 1);
        g.append("path").attr("class", "sur__signo").attr("d", "M" + (p[0] - 7) + " " + p[1] + "h14M" + p[0] + " " + (p[1] - 7) + "v14");
      });
    });

    Z.forEach(function (z, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "sur__btn";
      b.style.setProperty("--c", z.c);
      b.textContent = z.n;
      b.addEventListener("click", function () { empezar(i); });
      lista.appendChild(b);
    });
    btnExplorar.addEventListener("click", function () { cambiarModo("explorar"); });
    btnJugar.addEventListener("click", function () { cambiarModo("jugar"); });

    /* la posición del mouse se traduce al sistema del mapa, aunque el escenario esté escalado */
    function punto(e) {
      var p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.node().getScreenCTM().inverse());
      return [Math.round(p.x), Math.round(p.y)];
    }
    var apretado = false;
    svg.on("pointerdown", function (e) {
      if (modo !== "jugar" || !juego) return;
      var p = punto(e);
      if (p[0] < X0 || p[0] > X1) return;
      e.preventDefault();
      apretado = true; juego.ultimo = null;
      svg.node().setPointerCapture(e.pointerId);
      rascar(p);
    });
    svg.on("pointermove", function (e) { if (apretado) rascar(punto(e)); });
    svg.on("pointerup pointercancel", function () { apretado = false; });
    d3.select(pantalla).select(".sur").on("pointerleave", function () { if (modo === "explorar") ocultar(); });

    listo = true;
    cambiarModo("inicio");
  }

  /* que Enter y espacio activen los botones de esta pantalla y no los tome la navegación general */
  pantalla.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.stopPropagation();
      if (e.target.classList.contains("sur__marca")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click")); }
    }
  });

  /* cada vez que se entra a la pantalla, el juego arranca de cero */
  var estaba = false;
  new MutationObserver(function () {
    var esta = pantalla.classList.contains("is-active");
    if (!estaba && esta && listo) cambiarModo("inicio");
    estaba = esta;
  }).observe(pantalla, { attributes: true, attributeFilter: ["class"] });

  Promise.all([
    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json"),
    d3.json("https://cdn.jsdelivr.net/npm/datamaps@0.5.10/src/js/data/arg.topo.json")
  ]).then(function (r) { armar(r[0], r[1]); }).catch(function (err) {
    console.error(err);
    ayuda.textContent = "No se pudo cargar el mapa. Revisá la conexión a internet.";
  });
})();
