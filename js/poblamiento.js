/* El poblamiento del continente: elección entre 1A y 1B, sus dos menús y lo propio de sus secciones.
   Va después de fichas.js y antes de secciones.js (que arma las pantallas de window.POBLAMIENTO). */
(function () {
  "use strict";

  var C = "assets/img/secciones/poblamiento/";
  var CREDITO = {"trampa": "© Leo Wehrli (CC BY-SA 4.0) · Wikimedia Commons", "manada": "© Charles R. Knight (Public domain) · Wikimedia Commons", "aldea": "© Véronique PAGNIER (CC BY-SA 3.0) · Wikimedia Commons", "cultivo": "© Thank You (22.5 Millions+) views (CC BY 2.0) · Wikimedia Commons", "llamas": "© Tobias Deml (CC BY-SA 4.0) · Wikimedia Commons", "excavacion": "© Junaid Ahmad (CC BY 3.0) · Wikimedia Commons", "piedras": "© Keith M. Prufer et al. (CC BY 4.0) · Wikimedia Commons", "rupestre": "© Hiroki Ogawa (CC BY 3.0) · Wikimedia Commons", "fosil": "© Shadowgate from Novara, ITALY (CC BY 2.0) · Wikimedia Commons"};
  var stage = document.getElementById("stage");

  /* ---------- foto enmarcada con sus puntos ---------- */
  function marco(caja, foto, alt, credito) {
    return '<figure class="marco" style="left:' + caja[0] + 'px;top:' + caja[1] + 'px;width:' + caja[2] + 'px;height:' + caja[3] + 'px">' +
      '<img src="' + C + foto + '.jpg" alt="' + alt + '">' + (credito ? '<small>' + credito + '</small>' : "") + '</figure>';
  }
  /* puntos dados como fracción de la foto */
  function sobre(caja, lista) {
    return lista.map(function (p) {
      return { n: p[0], t: p[1], x: Math.round(caja[0] + p[2] * caja[2]), y: Math.round(caja[1] + p[3] * caja[3]), lado: p[4] };
    });
  }

  /* cartel en un lugar elegido, con la línea hasta su punto */
  function con(p, cx, cy) {
    p.cx = cx; p.cy = cy;
    p.lx = cx + 300 < p.x ? cx + 300 : cx > p.x ? cx : cx + 150;
    p.ly = cy > p.y ? cy : cy + 90;
    return p;
  }
  /* cada ventana tiene su lugar: se pueden tener todas desplegadas sin taparse */
  function ubicar(puntos, lugares) {
    return puntos.map(function (p, i) { return con(p, lugares[i][0], lugares[i][1]); });
  }
  function campamentoPuntos() {
    return ubicar(sobre([0, 0, 1920, 1080], [
      ["Cueva", "También usaban las cuevas como refugio.", 0.88, 0.444],
      ["Toldo", "Armaban toldos con cueros, ramas y huesos.", 0.865, 0.704],
      ["Organización", "No había jefes poderosos: el cazador más hábil era el cacique y los ancianos aconsejaban en las decisiones importantes.", 0.65, 0.583],
      ["Vestimenta", "Se abrigaban con cueros que cosían con tendones de animales.", 0.672, 0.731],
      ["Tareas", "Las mujeres pescaban, recolectaban y tejían; los hombres cazaban.", 0.505, 0.69],
      ["Armas", "Cazaban con lanzas, arcos y flechas, boleadoras y arpones.", 0.449, 0.813],
      ["Herramientas", "Fabricaban herramientas con piedra tallada, madera y huesos.", 0.527, 0.838]
    ]), [[1431, 200], [1431, 840], [1016, 230], [1340, 600], [626, 320], [294, 720], [1100, 845]]);
  }

  /* ---------- mapa del recorrido: a pantalla completa, mismo estilo que los mapas interactivos ---------- */
  var W = 1920, H = 1080, ESCALA = 280, CENTRO = -135, ORIGEN = [911, 642];
  function xy(lon, lat) {
    var rel = ((lon - CENTRO + 540) % 360) - 180;
    return [ORIGEN[0] + ESCALA * rel * Math.PI / 180, ORIGEN[1] - ESCALA * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))];
  }
  /* la tarjeta con foto aparece al lado de su punto, sobre el mar */
  function puntoMapa(n, t, lon, lat, foto, cx, cy, lx, ly) {
    var q = xy(lon, lat);
    return { n: n, t: t, x: Math.round(q[0]), y: Math.round(q[1]), img: foto ? C + foto + ".jpg" : null, cx: cx, cy: cy, lx: lx, ly: ly };
  }

  /* punto y tarjeta de otro color (el de la zona del mapa que explican) */
  function conColor(color, p) { p.color = color; return p; }

  var RUTA = [[125, 62], [150, 65], [175, 66], [-169, 65], [-152, 63], [-134, 57], [-122, 47], [-108, 33], [-96, 19], [-84, 10],
              [-76, 3], [-77, -8], [-71, -17], [-70, -30], [-72, -43], [-68, -54]];
  var BERINGIA = [[178, 71], [-168, 72], [-156, 70], [-163, 63], [-158, 57], [-172, 55], [178, 61], [172, 66]];
  var HIELO = [[-141, 70], [-125, 74], [-95, 78], [-70, 74], [-55, 52], [-70, 47], [-88, 49], [-104, 52], [-122, 55], [-134, 59], [-141, 62]];
  var ROTULOS = [["NORESTE DE ASIA", 178, 55], ["BERINGIA", -176, 71.5], ["ALASKA", -141, 65], ["AMÉRICA DEL NORTE", -101, 43],
                 ["AMÉRICA DEL SUR", -57, -12], ["OCEANÍA", 168, -25], ["TIERRA DEL FUEGO", -94, -54],
                 ["Océano Pacífico", -136, 6, 1], ["Océano|Atlántico", -48, 24, 1]];

  function suave(p) {
    var d = "M" + p[0][0] + " " + p[0][1];
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || p[i + 1];
      d += "C" + (b[0] + (c[0] - a[0]) / 6) + " " + (b[1] + (c[1] - a[1]) / 6) + " " +
                 (c[0] - (e[0] - b[0]) / 6) + " " + (c[1] - (e[1] - b[1]) / 6) + " " + c[0] + " " + c[1];
    }
    return d;
  }
  function cerrado(lista) { return "M" + lista.map(function (q) { return xy(q[0], q[1]).join(" "); }).join("L") + "Z"; }

  function mapaHtml() {
    var rejilla = "", i;
    for (i = 9; i < W; i += 90) rejilla += "M" + i + " 0V" + H;
    for (i = 45; i < H; i += 90) rejilla += "M0 " + i + "H" + W;
    var ruta = RUTA.map(function (q) { return xy(q[0], q[1]); });
    var flechas = [6, 9, 12, 14].map(function (k) {
      var a = ruta[k - 1], b = ruta[k], g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI;
      return '<path class="ruta__punta" d="M9 0L-8 -8L-4 0L-8 8Z" transform="translate(' + b[0] + " " + b[1] + ') rotate(' + g + ')"/>';
    }).join("");
    var rotulos = ROTULOS.map(function (r) {
      var p = xy(r[1], r[2]);
      return '<text class="' + (r[3] ? "mar" : "") + '" text-anchor="middle">' + r[0].split("|").map(function (t, k) {
        return '<tspan x="' + p[0] + '" y="' + (p[1] + k * 20) + '">' + t + '</tspan>';
      }).join("") + '</text>';
    }).join("");
    return '<figure class="marco marco--mapa">' +
      '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Mapa del recorrido desde Asia hasta Tierra del Fuego">' +
      '<defs><pattern id="grano-pob" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#5a4029"/>' +
      '<g fill="#7a5a38"><circle cx="3" cy="3" r="1.3"/><circle cx="10" cy="6" r="1.3"/><circle cx="5" cy="11" r="1.3"/><circle cx="12" cy="12" r="1.3"/></g></pattern>' +
      '<pattern id="rayas" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
      '<rect width="8" height="8" fill="#6e4f2c"/><path d="M0 0V8" stroke="#e8b86a" stroke-width="3"/></pattern>' +
      /* oscurece la izquierda, donde van los textos */
      '<linearGradient id="sombra-pob" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + W + '" y2="0">' +
      /* los dos bordes del mundo (x = 31 y 1791) se funden con el fondo, sin cortes */
      '<stop offset="0" stop-color="#030303"/><stop offset=".025" stop-color="#030303"/>' +
      '<stop offset=".09" stop-color="#030303" stop-opacity=".94"/><stop offset=".24" stop-color="#030303" stop-opacity=".9"/>' +
      '<stop offset=".39" stop-color="#030303" stop-opacity="0"/>' +
      '<stop offset=".76" stop-color="#030303" stop-opacity="0"/><stop offset=".82" stop-color="#030303" stop-opacity=".22"/>' +
      '<stop offset=".87" stop-color="#030303" stop-opacity=".65"/><stop offset=".905" stop-color="#030303" stop-opacity=".92"/>' +
      '<stop offset=".93" stop-color="#030303"/></linearGradient>' +
      '<clipPath id="tierra-pob"><path id="tierra-pob-d" d=""/></clipPath></defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="#030303"/>' +
      '<path class="mapa__rejilla" d="' + rejilla + '"/>' +
      '<path class="mapa__tierra" d=""/>' +
      '<path class="mapa__fronteras" d=""/>' +
      '<path d="' + cerrado(HIELO) + '" fill="#e9ecee" fill-opacity=".92" clip-path="url(#tierra-pob)"/>' +
      '<path class="mapa__groenlandia" d="" fill="#e9ecee" fill-opacity=".92"/>' +
      '<path d="' + cerrado(BERINGIA) + '" fill="url(#rayas)" stroke="#e8b86a" stroke-width="1.2"/>' +
      '<path class="ruta" pathLength="1" d="' + suave(ruta) + '"/>' + flechas + rotulos +
      '<rect width="' + W + '" height="' + H + '" fill="url(#sombra-pob)"/></svg></figure>';
  }

  /* las costas se dibujan cuando ya cargaron las librerías del mapa */
  window.addEventListener("load", function () {
    if (!window.d3 || !window.topojson) return;
    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json").then(function (mundo) {
      var proj = d3.geoMercator().rotate([-CENTRO, 0]).scale(ESCALA).translate(ORIGEN).clipExtent([[0, 0], [W, H]]);
      var path = d3.geoPath(proj), paises = topojson.feature(mundo, mundo.objects.countries).features;
      var todo = paises.map(path).join("");
      var groenlandia = paises.filter(function (f) { return f.id === "304"; }).map(path).join("");
      Array.prototype.forEach.call(document.querySelectorAll(".marco--mapa"), function (m) {
        m.querySelector(".mapa__tierra").setAttribute("d", todo);
        m.querySelector("#tierra-pob-d").setAttribute("d", todo);
        m.querySelector(".mapa__fronteras").setAttribute("d", path(topojson.mesh(mundo, mundo.objects.countries, function (a, b) { return a !== b; })));
        m.querySelector(".mapa__groenlandia").setAttribute("d", groenlandia);
      });
    }).catch(function (e) { console.error(e); });
  });

  /* ---------- infografía: de más alimento a sociedades desiguales ---------- */
  var CADENA = [
    ["Más alimento", "Se produce más de lo necesario", "Con la agricultura y la ganadería, las aldeas empezaron a juntar más comida de la que necesitaban para el día."],
    ["Otras tareas", "División social del trabajo", "Como no todos tenían que buscar comida, algunas personas se dedicaron a otras tareas, como hacer cerámica o tejidos."],
    ["Jerarquías", "Aparecen jefes poderosos", "Algunas personas empezaron a mandar sobre las demás. Surgieron jefes poderosos y un grupo religioso con privilegios."],
    ["Desigualdad", "Ya no todos son iguales", "Las sociedades dejaron de ser igualitarias: unos pocos tenían más poder y más bienes que el resto."]
  ];
  var cadenaHtml = CADENA.map(function (c, i) {
    var x = 626 + i * 257;
    return '<div class="eslabon" style="left:' + x + 'px;top:' + (470 + i * 34) + 'px;--i:' + i + '"><b>' + (i + 1) + '</b><h4>' + c[0] + '</h4><p>' + c[1] + '</p></div>' +
      (i < 3 ? '<svg class="eslabon__flecha" style="left:' + (x + 229) + 'px;top:' + (570 + i * 34) + 'px;--i:' + i + '" viewBox="0 0 28 28"><path d="M3 14h20M15 6l8 8-8 8"/></svg>' : "");
  }).join("");
  var cadenaPuntos = CADENA.map(function (c, i) {
    var x = 741 + i * 257, y = 420 + i * 34;
    return { n: c[0], t: c[2], x: x, y: y, cx: x - 115, cy: 110 + i * 34, lx: x, ly: 210 + i * 34 };
  });

  var trampa = [626, 200, 1000, 720], aldea = [626, 240, 1000, 600];
  var cultivo = [626, 330, 482, 380], llamas = [1144, 330, 482, 380];

  window.POBLAMIENTO = {
    cazadores: {
      nombre: "Cazadores y recolectores", color: "#b08be0", nivel: "poblamiento", menu: "poblamiento", carpeta: C, fondo: C + "campamento2.jpg",
      lista: [
        { tema: "vida", titulo: "Quiénes eran y cómo vivían", imagen: "campamento2", candado: true, clase: "screen--campamento",
          texto: "Eran pueblos nómades: se trasladaban siguiendo a las manadas. Vivían en grupos pequeños de familias y tomaban lo que la naturaleza les ofrecía, sin producir su propio alimento. Tocá todos los puntos del campamento para seguir viaje.",
          puntos: campamentoPuntos() },
        { tema: "transporte", titulo: "¿De dónde vinieron?",
          texto: "Los primeros pobladores llegaron a América hace miles de años. Seguí el recorrido y tocá los puntos del mapa para descubrir cómo lo hicieron.",
          escena: mapaHtml(), clase: "screen--recorrido",
          puntos: [
            conColor("#f0c75e", puntoMapa("Puente terrestre de Beringia", "Durante la Edad de Hielo, el nivel del mar bajó y dejó al descubierto una franja de tierra. Por allí, algunos grupos humanos pudieron pasar de Asia a América.", -169, 65, "beringia", 646, 275, 745, 275)),
            conColor("#f4f4f4", puntoMapa("Capas de hielo de la última glaciación", "Durante la última glaciación, enormes capas de hielo cubrían gran parte del norte de América. La zona blanca del mapa muestra, de manera aproximada, hasta dónde llegaba el hielo.", -92, 58, null, 1391, 130, 1391, 230)),
            puntoMapa("Otra hipótesis", "Otra idea propone que algunos grupos llegaron navegando desde Oceanía, a través del océano Pacífico.", -150, -20, "pacifico", 294, 620, 634, 720),
            puntoMapa("Tierra del Fuego", "Caminando siempre hacia el sur, llegaron a Tierra del Fuego hace unos 8.000 a 12.000 años.", -68, -54, "fuego", 1391, 650, 1391, 760)
          ] },
        { tema: "caza", titulo: "¿Cómo cazaban un mamut?", clase: "screen--caza",
          texto: "Un mamut era enorme: para cazarlo había que trabajar en equipo. Tocá los puntos de la ilustración para descubrir cómo lo hacían.",
          escena: marco(trampa, "trampa", "Ilustración antigua de una cacería de mamuts", CREDITO.trampa),
          puntos: ubicar(sobre(trampa, [
            ["El grupo", "Varias personas rodeaban al animal y lo asustaban para llevarlo hacia la trampa.", 0.15, 0.3, "abajo"],
            ["La trampa", "Cavaban pozos y los tapaban con ramas. También aprovechaban zanjas naturales, de donde el mamut no podía escapar.", 0.74, 0.5, "izq"],
            ["El mamut", "Aprovechaban todo: la carne, los huesos, los colmillos, el cuero y la grasa para el fuego y las pinturas.", 0.53, 0.64, "der"]
          ]), [[294, 650], [1326, 240], [1326, 720]]) }
      ]
    },
    sedentarismo: {
      nombre: "Cambiando al sedentarismo", color: "#b08be0", nivel: "poblamiento", menu: "poblamiento", carpeta: C, fondo: C + "brotes.jpg",
      lista: [
        { tema: "cambio", icono: "aldeas", titulo: "De nómades a sedentarios", clase: "screen--sedent",
          texto: "Al principio, los pueblos eran nómades. Con el tiempo, algunos aprendieron a cultivar y a criar animales, y eso les cambió la vida: cada vez se quedaban más tiempo en un lugar. Compará cómo vivía cada grupo.",
          tabla: { cols: [["Nómades", "cazadores-recolectores"], ["Semisedentarios", "pequeños agricultores"], ["Sedentarios", "agricultores y ganaderos"]],
            filas: [
              ["¿Cómo se movían?", "Cambiaban de lugar cada vez que se acababan los recursos de la zona.", "Se quedaban en un lugar solo por algunos años y después se mudaban.", "Vivían todo el año en el mismo lugar."],
              ["¿De qué vivían?", "De la caza, la pesca y la recolección de frutos y raíces.", "De la caza, la recolección y la pesca, y de algunas técnicas de cultivo.", "De la agricultura y la ganadería. También guardaban alimentos."],
              ["¿Dónde vivían?", "En cuevas o en toldos livianos de cuero y pieles, fáciles de transportar.", "Cerca de las tierras que cultivaban, hasta que el suelo se agotaba.", "En aldeas de unas veinte casas, con tierras de cultivo alrededor."],
              ["¿Por qué ese modo de vida?", "Seguían a los animales y a los frutos: así conseguían su comida.", "Probaron cultivar para comer más variado, pero el cultivo agotaba el suelo.", "Cultivar y criar animales exigía quedarse: había que cuidarlos."]
            ] } },
        { tema: "domesticacion", icono: "riego", titulo: "Domesticar plantas y animales", clase: "screen--lamina screen--mapa screen--sedent",
          texto: "Algunos grupos recolectores notaron que, donde tiraban semillas, al año siguiente crecían plantas nuevas. Probaron hacerlo ellos mismos y descubrieron las primeras técnicas de cultivo.<br><br>Con los animales pasó algo parecido: capturaban animales vivos y los guardaban un tiempo para comerlos después. De a poco, empezaron a criarlos.<br><br>La teoría más aceptada dice que la agricultura surgió en la Cordillera de los Andes.",
          lamina: { src: "mapa-agricultura.jpg", n: "Primeras actividades agrícolas", t: "Los primeros cultivos aparecieron en Mesoamérica (naranja) y en la región andina (verde)." },
          credito: "Mapa: manual escolar" },
        { tema: "pasos", icono: "cria", titulo: "Paso a paso: el trabajo en la aldea", clase: "screen--sedent",
          texto: "Cultivar y criar animales eran trabajos con muchos pasos. Mirá la secuencia, desde preparar el suelo hasta la vida en la aldea.",
          galeria: [
            { n: "1. Preparar el suelo", archivo: "paso-roza", entera: true, credito: "Ilustración de un manual escolar", t: "Los guaraníes usaban la roza: cortaban los árboles de un sector, quemaban los troncos y la maleza y usaban las cenizas para fertilizar el suelo." },
            { n: "2. Sembrar", archivo: "paso-siembra", entera: true, credito: "Ilustración de un manual escolar", t: "Con el palo cavador abrían surcos en el suelo y ahí ponían las semillas." },
            { n: "3. Criar animales", archivo: "paso-ganado", entera: true, credito: "Ilustración de un manual escolar", t: "Criaban animales como ganado. Servían de transporte, con su lana hacían tejidos y su carne era alimento." },
            { n: "4. Moler y cocinar", archivo: "paso-cocina", entera: true, credito: "Ilustración de un manual escolar", t: "Molían los granos para hacer harina y cocinar tortillas de maíz. La harina dura mucho tiempo, y así guardaban comida para cuando escaseaba." },
            { n: "5. Fabricar herramientas", archivo: "paso-herramientas", entera: true, credito: "Ilustración de un manual escolar", t: "Con el trabajo del campo más tranquilo, fabricaban vasijas, vestidos y herramientas para la agricultura, la ganadería y la construcción." },
            { n: "6. La aldea", archivo: "paso-aldea", entera: true, credito: "Ilustración de un manual escolar", t: "Todo ocurría en aldeas cerca de ríos o arroyos y de bosques, con tierras de cultivo y de pastoreo alrededor de las casas." }
          ] }
      ]
    }
  };

  /* ---------- pantallas de menú ---------- */
  function insertar(html, id) {
    var s = document.createElement("section");
    s.className = "screen screen--ficha screen--pob";
    s.dataset.screen = id;
    s.dataset.group = "ficha";
    s.innerHTML = html;
    stage.insertBefore(s, document.getElementById("ui-skip"));
  }
  function volver(destino, texto) {
    return '<button type="button" class="fm__nav fm__volver pob__volver" data-fade="' + destino + '" aria-label="' + texto + '">' +
      '<svg viewBox="0 0 130 32" aria-hidden="true"><path class="fm__caja" d="M8.5 1.25H121.5L128.75 8.5V23.5L121.5 30.75H8.5L1.25 23.5V8.5Z"/>' +
      '<polyline class="fm__flecha" points="28,10 21,16 28,22"/><text x="75" y="22.5" text-anchor="middle">VOLVER</text></svg></button>';
  }

  function camino(destino, nombre, foto) {
    return '<button type="button" class="camino" data-fade="' + destino + '">' +
      '<span class="camino__foto" style="background-image:url(' + C + foto + '.jpg)"></span>' +
      '<span class="camino__nombre">' + nombre + '</span></button>';
  }
  insertar('<div class="fm">' + volver("menu", "Volver al menú principal") +
    '<h2 class="pob__titulo">El poblamiento del continente</h2>' +
    '<div class="caminos">' + camino("s-cazadores-vida", "Cazadores y<br>recolectores", "campamento2") +
    camino("s-sedentarismo-cambio", "Cambiando al<br>sedentarismo", "huerto") + '</div></div>', "poblamiento");
})();
