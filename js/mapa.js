/* Mapa interactivo (explorar) y juego de rascar. Lo usan Pueblos del Sur y los Imperios:
   cada uno le pasa sus zonas, textos y encuadre. Necesita d3 y topojson. */
window.mapaInteractivo = function (cfg) {
  "use strict";

  var P = cfg.id;                                        /* prefijo de los id de la pantalla */
  function el(sufijo) { return document.getElementById(P + "-" + sufijo); }
  var pantalla = document.querySelector('[data-screen="' + cfg.pantalla + '"]');
  var ayuda = el("ayuda");
  if (!window.d3 || !window.topojson) {
    ayuda.textContent = "No se pudo cargar el mapa. Revisá la conexión a internet.";
    return;
  }

  var Z = cfg.zonas;
  /* medidas sobre el lienzo de 1920 x 905 de la maqueta */
  var X0 = 480, X1 = 1225, ALTO = 905, SANGRE = 100, FICHA = { x: 1239, y: 165 };
  var PINCEL = cfg.pincel || 22, META = 0.85;
  var svg = d3.select("#" + P + "-mapa");
  var proj = cfg.proyeccion;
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
  var capaZonas, capaCubierta, capaMarcas, capaGuia, capaSitios, trazoMascara, tierraD;
  var ficha = d3.select("#" + P + "-ficha");
  var lista = el("lista");
  var btnExplorar = el("explorar");
  var btnJugar = el("jugar");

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

  /* acceso al menú de cada uno (las pantallas las arma fichas.js) */
  function slug(z) {
    return z.n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().split(" ")[0].replace(/[^a-z]/g, "");
  }
  function menuDe(z) { return cfg.menu + slug(z); }
  function nombre(z) { return z.n.replace("'", "&#39;"); }
  function mas(z) {                                      /* botón "+" de la placa */
    var claro = z.c === "#f4dfc8" ? ' style="--signo:#0b0807;--encima:#fff"' : "";
    return '<button type="button" class="sur__mas" data-fade="' + menuDe(z) + '" aria-label="Ir al menú de ' + nombre(z) + '"' + claro + '>' +
      '<svg viewBox="0 0 56 56" aria-hidden="true"><path d="M28 14v28M14 28h28"/></svg></button>';
  }
  /* foto al pie de la placa: <carpeta>/<nombre>1.jpg (si no existe, no se muestra) */
  function foto(z) {
    return '<img class="sur__foto" src="' + cfg.fotos + slug(z) + '1.jpg" alt="' + nombre(z) + '" onerror="this.remove()">' +
      (z.credito ? '<p class="sur__credito">' + z.credito + '</p>' : "");
  }

  /* explorando: clic en la zona o en el "+" abre el menú.
     En pantalla táctil, el primer toque muestra la ficha y el segundo abre el menú. */
  var tocando = false, desde = 0;
  document.addEventListener("pointerdown", function (e) { tocando = e.pointerType === "touch"; }, true);
  var pendiente;
  function asomar(i, ancla) {                            /* de camino a la placa no se cambia enseguida */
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
    svg.classed("jugando", true);
    borrarGuia();
    capaZonas.selectAll("*").remove();
    z.d.forEach(function (d) { capaZonas.append("path").attr("d", d).attr("fill", z.c).attr("fill-opacity", 0.95); });
    trazoMascara.attr("d", "");
    capaCubierta.interrupt().style("display", null).attr("opacity", 1);
    abrirFicha("<h3>" + z.n + "</h3><p>" + cfg.consigna + "</p>" +
      '<p id="' + P + '-cuenta"></p><div class="sur__barra"><i id="' + P + '-avance"></i></div>' +
      '<div><button type="button" class="sur__btn" id="' + P + '-pista-btn">Pista</button><button type="button" class="sur__btn" id="' + P + '-otra">Reiniciar</button>' +
      '<p id="' + P + '-pista" hidden><em>' + z.donde + "</em></p></div>", z.c);
    el("pista-btn").onclick = function () { el("pista").hidden = false; };
    el("otra").onclick = function () { empezar(i); };
    actualizar();
  }
  function actualizar() {
    var listas = juego.partes.filter(function (p) { return p.lista; }).length;
    var avance = d3.mean(juego.partes, function (p) { return p.lista ? 1 : Math.min(1, vistos(p) / (p.puntos.length * META)); });
    el("cuenta").textContent = "Zonas descubiertas: " + listas + " de " + juego.partes.length;
    el("avance").style.width = Math.round(avance * 100) + "%";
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
     "jugar": mapa cubierto y lista a la vista, sin nadie elegido hasta que se toque un nombre (así arranca)
     "explorar": las zonas a la vista */
  function cambiarModo(nuevo) {
    var jugando = nuevo === "jugar";
    modo = jugando ? "jugar" : "explorar"; juego = null; activo = null;
    btnExplorar.setAttribute("aria-pressed", nuevo === "explorar");
    btnJugar.setAttribute("aria-pressed", jugando);
    lista.hidden = !jugando;
    ayuda.textContent = jugando ? cfg.ayudaJugar : cfg.ayudaExplorar;
    svg.classed("jugando", false);                      /* la cruz aparece recién al elegir */
    Array.prototype.forEach.call(lista.children, function (b) { b.setAttribute("aria-pressed", false); });
    borrarGuia();
    capaZonas.selectAll("*").remove();
    capaCubierta.interrupt().attr("opacity", 1).style("display", "none");
    capaMarcas.style("display", jugando ? "none" : null);
    capaMarcas.selectAll(".sur__marca").classed("mas", false);
    capaSitios.style("display", jugando ? "none" : null);    /* las ciudades delatarían la zona */
    ficha.classed("abierta", false);
    if (jugando) { capaCubierta.style("display", null); trazoMascara.attr("d", ""); return; }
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
  /* islas que no van en el mapa: Juan Fernández (frente a Chile) y Georgias del Sur */
  function limpiar(topo, obj) {
    function fuera(arcs) {
      var g = d3.geoCentroid(topojson.feature(topo, { type: "Polygon", arcs: arcs }));
      return (g[0] < -76.5 && g[0] > -83 && g[1] > -40 && g[1] < -20) || (g[0] > -40 && g[0] < -25 && g[1] < -50);
    }
    obj.geometries.forEach(function (g) {
      if (g.type === "MultiPolygon") g.arcs = g.arcs.filter(function (a) { return !fuera(a); });
      else if (g.type === "Polygon" && fuera(g.arcs)) { g.type = "MultiPolygon"; g.arcs = []; }
    });
  }

  function rotulo(capa, texto, lonlat, atributos) {
    var p = proj(lonlat);
    var t = capa.append("text").attr("x", p[0]).attr("y", p[1]).attr("text-anchor", "middle")
      .attr("font-family", "EB Garamond, Georgia, serif").attr("font-size", 14).attr("fill", "#bfa98f").text(texto);
    Object.keys(atributos).forEach(function (k) { t.attr(k, atributos[k]); });
  }

  /* cuadrícula de carta geográfica detrás del continente; se esfuma donde hay textos */
  function cuadricula(defs) {
    var LADO = 90, ARRIBA = -SANGRE, BAJO = ALTO + SANGRE, d = "", x, y;
    for (x = 189 % LADO; x < 1920; x += LADO) d += "M" + x + " " + ARRIBA + "V" + BAJO;
    for (y = -LADO; y < BAJO; y += LADO) d += "M0 " + y + "H1920";
    var borroso = defs.append("filter").attr("id", P + "-borroso").attr("filterUnits", "userSpaceOnUse")
      .attr("x", -60).attr("y", ARRIBA - 60).attr("width", 2040).attr("height", BAJO - ARRIBA + 120);
    borroso.append("feGaussianBlur").attr("stdDeviation", 10);
    var sinTexto = defs.append("mask").attr("id", P + "-sin-texto").attr("maskUnits", "userSpaceOnUse")
      .attr("x", 0).attr("y", ARRIBA).attr("width", 1920).attr("height", BAJO - ARRIBA);
    sinTexto.append("rect").attr("x", 0).attr("y", ARRIBA).attr("width", 1920).attr("height", BAJO - ARRIBA).attr("fill", "#fff");
    var huecos = sinTexto.append("g").attr("filter", "url(#" + P + "-borroso)").attr("fill", "#000");
    function hueco(x, y, ancho, alto) {
      huecos.append("rect").attr("x", x - 14).attr("y", y - 12).attr("width", ancho + 28).attr("height", alto + 24).attr("rx", 16);
    }
    /* columna de la izquierda: volver, título, consigna y botones, sonido */
    hueco(189, 29, 130, 32);
    hueco(189, 165, 282, 85);
    hueco(189, 300, 282, 400);
    hueco(189, 805, 34, 30);
    /* rótulos del mapa (ancho aproximado según la cantidad de letras) */
    function rotulado(texto, lonlat, letra) {
      var p = proj(lonlat), ancho = texto.length * letra;
      hueco(p[0] - ancho / 2, p[1] - 14, ancho, 18);
    }
    cfg.paises.forEach(function (t) { rotulado(t[0], [t[1], t[2]], 10.5); });
    (cfg.mares || []).forEach(function (t) { rotulado(t[0], [t[1], t[2]], 6.6); });
    if (cfg.nota) hueco(X1 - 6 - cfg.nota.length * 6.4, ALTO - 36, cfg.nota.length * 6.4, 18);
    svg.append("g").style("pointer-events", "none").attr("mask", "url(#" + P + "-sin-texto)")
      .append("path").attr("d", d).attr("fill", "none").attr("stroke", "#fad078").attr("stroke-opacity", 0.3).attr("stroke-width", 0.7);
  }

  function armar(mundo, provincias) {
    limpiar(mundo, mundo.objects.countries);
    if (provincias) limpiar(provincias, provincias.objects.arg);
    var paises = topojson.feature(mundo, mundo.objects.countries);
    tierraD = paises.features
      .filter(function (f) { return cfg.tierra.indexOf(f.id) !== -1; })
      .map(path).join("");

    function url(n) { return "url(#" + P + "-" + n + ")"; }
    var defs = svg.append("defs");
    defs.append("clipPath").attr("id", P + "-tierra").append("path").attr("d", tierraD);
    defs.append("clipPath").attr("id", P + "-marco").append("rect").attr("x", X0).attr("y", -SANGRE).attr("width", X1 - X0).attr("height", ALTO + 2 * SANGRE);
    var grano = defs.append("pattern").attr("id", P + "-grano").attr("width", 14).attr("height", 14).attr("patternUnits", "userSpaceOnUse");
    grano.append("rect").attr("width", 14).attr("height", 14).attr("fill", "#5a4029");
    [[3, 3], [10, 6], [5, 11], [12, 12]].forEach(function (c) {
      grano.append("circle").attr("cx", c[0]).attr("cy", c[1]).attr("r", 1.3).attr("fill", "#7a5a38");
    });
    var mascara = defs.append("mask").attr("id", P + "-rascado").attr("maskUnits", "userSpaceOnUse")
      .attr("x", X0).attr("y", -SANGRE).attr("width", X1 - X0).attr("height", ALTO + 2 * SANGRE);
    mascara.append("rect").attr("x", X0).attr("y", -SANGRE).attr("width", X1 - X0).attr("height", ALTO + 2 * SANGRE).attr("fill", "#fff");
    trazoMascara = mascara.append("path").attr("fill", "none").attr("stroke", "#000").attr("stroke-width", PINCEL * 2).attr("stroke-linecap", "round");

    cuadricula(defs);
    var mapa = svg.append("g").attr("clip-path", url("marco"));
    mapa.append("path").attr("d", path(paises)).attr("fill", "#17110c");
    capaZonas = mapa.append("g").attr("clip-path", url("tierra"));
    capaCubierta = mapa.append("g").style("display", "none");
    capaCubierta.append("path").attr("d", tierraD).attr("fill", url("grano")).attr("mask", url("rascado"));

    var lineas = mapa.append("g").style("pointer-events", "none").attr("fill", "none");
    if (provincias) {
      lineas.selectAll("path").data(topojson.feature(provincias, provincias.objects.arg).features).join("path")
        .attr("d", path).attr("stroke", "#f4dfc8").attr("stroke-opacity", 0.22).attr("stroke-width", 0.6);
    }
    lineas.append("path").attr("d", path(topojson.mesh(mundo, mundo.objects.countries, function (a, b) { return a !== b; })))
      .attr("stroke", "#f4dfc8").attr("stroke-opacity", cfg.fronteras || 0.75).attr("stroke-width", cfg.fronteras ? 0.7 : 1.1);
    lineas.append("path").attr("d", path(topojson.mesh(mundo, mundo.objects.countries, function (a, b) { return a === b; })))
      .attr("stroke", "#fad078").attr("stroke-opacity", 0.55).attr("stroke-width", 0.9);
    cfg.paises.forEach(function (t) { rotulo(lineas, t[0], [t[1], t[2]], { "letter-spacing": ".14em" }); });
    (cfg.mares || []).forEach(function (t) { rotulo(lineas, t[0], [t[1], t[2]], { "font-style": "italic", fill: "#8d7b66" }); });
    if (cfg.nota) {
      lineas.append("text").attr("x", X1 - 6).attr("y", ALTO - 22).attr("text-anchor", "end").attr("font-family", "EB Garamond, Georgia, serif")
        .attr("font-size", 14).attr("font-style", "italic").attr("fill", "#8d7b66").text(cfg.nota);
    }

    /* ciudades de referencia: [nombre, lon, lat, "izq" si el rótulo va a la izquierda] */
    capaSitios = svg.append("g").style("pointer-events", "none");
    (cfg.sitios || []).forEach(function (s) {
      var p = proj([s[1], s[2]]), izq = s[3] === "izq";
      capaSitios.append("circle").attr("cx", p[0]).attr("cy", p[1]).attr("r", 4).attr("fill", "#f4dfc8").attr("stroke", "#030303").attr("stroke-width", 1.5);
      capaSitios.append("text").attr("x", p[0] + (izq ? -9 : 9)).attr("y", p[1] + 5).attr("text-anchor", izq ? "end" : "start")
        .attr("font-family", "EB Garamond, Georgia, serif").attr("font-size", 15).attr("font-weight", 700).attr("fill", "#f4dfc8")
        .attr("stroke", "#030303").attr("stroke-width", 3).attr("paint-order", "stroke").text(s[0]);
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
    cambiarModo("jugar");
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
    if (!estaba && esta && listo) cambiarModo("jugar");
    estaba = esta;
  }).observe(pantalla, { attributes: true, attributeFilter: ["class"] });

  var pedidos = [d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json")];
  if (cfg.provincias) pedidos.push(d3.json(cfg.provincias));
  Promise.all(pedidos).then(function (r) { armar(r[0], r[1]); }).catch(function (err) {
    console.error(err);
    ayuda.textContent = "No se pudo cargar el mapa. Revisá la conexión a internet.";
  });
};
