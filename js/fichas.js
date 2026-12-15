/* Menús de cada pueblo del sur y de cada imperio: se arman a partir de estos datos.
   Se carga ANTES de app.js para que las pantallas ya existan cuando se arma la navegación. */
(function () {
  "use strict";

  /* Temas de los botones: clave: [icono de assets/icons/temas/, nombre que se lee].
     Para cambiar los botones de un pueblo, editar su lista de claves en "botones".
     El menú acomoda solo entre 2 y 7 botones sobre la grilla. */
  var TEMAS = {
    aldeas: ["aldeas", "Aldeas y viviendas"],
    ciudades: ["aldeas", "Ciudades y viviendas"],
    mantos: ["aldeas", "Mantos y refugios"],
    riego: ["riego", "Cultivos y riego"],
    cria: ["cria", "Cultivos y cría de animales"],
    pesca: ["pesca", "Cultivos y pesca"],
    caza: ["caza", "Caza y recolección"],
    organizacion: ["organizacion", "Organización"],
    creencias: ["creencias", "Creencias"],
    artesanias: ["artesanias", "Artesanías"],
    saberes: ["saberes", "Saberes y creaciones"],
    vida: ["vida", "Vida cotidiana"],
    vestimenta: ["vestimenta", "Vestimenta"],
    musica: ["musica", "Música"],
    transporte: ["transporte", "Transporte"],
    conquista: ["conquista", "La conquista"],
    hoy: ["hoy", "Su vida hoy"]
  };

  var DESDE_ANTES = "Desde antes de la conquista española hasta hoy";

  var PUEBLOS = [
    { id: "diaguitas", n: "Diaguitas", zona: "Noroeste argentino", territorio: "Valles y laderas de cerros",
      estilo: "Sedentario, con agricultura y pastoreo", periodo: DESDE_ANTES, botones: "aldeas riego organizacion creencias artesanias hoy" },
    { id: "huarpes", n: "Huarpes", zona: "Cuyo (Mendoza, San Juan y San Luis)", territorio: "Zonas áridas cercanas a ríos y lagunas",
      estilo: "Sedentario y agrícola", periodo: DESDE_ANTES,
      botones: "riego aldeas hoy" },
    { id: "comechingones", n: "Comechingones", zona: "Sierras de Córdoba y San Luis", territorio: "Sierras con aldeas y casas-pozo",
      estilo: "Sedentario, con agricultura y cría de llamas", periodo: DESDE_ANTES, botones: "aldeas cria vida hoy" },
    { id: "guaranies", n: "Guaraníes", zona: "Misiones, Corrientes y delta del Paraná", territorio: "Selvas y orillas de ríos",
      estilo: "Agrícola, con pesca, caza y recolección", periodo: DESDE_ANTES, botones: "pesca aldeas vestimenta musica hoy" },
    { id: "qom", n: "Qom (tobas)", zona: "Región chaqueña", territorio: "Bosques y orillas de ríos",
      estilo: "Caza, pesca y recolección", periodo: DESDE_ANTES, botones: "caza artesanias organizacion hoy" },
    { id: "wichis", n: "Wichís", zona: "Región chaqueña (Salta, Formosa y Chaco)", territorio: "Bosques y orillas de ríos",
      estilo: "Caza, pesca y recolección", periodo: DESDE_ANTES, botones: "caza artesanias organizacion hoy" },
    { id: "tehuelches", n: "Tehuelches", zona: "Patagonia, del río Negro al estrecho de Magallanes", territorio: "Meseta patagónica",
      estilo: "Nómade, con caza y recolección", periodo: DESDE_ANTES, botones: "caza organizacion hoy" },
    { id: "selknam", n: "Selk’nam", zona: "Isla Grande de Tierra del Fuego", territorio: "Interior de la isla",
      estilo: "Nómade, con caza de guanacos y zorros", periodo: DESDE_ANTES, botones: "caza mantos creencias hoy" },
    { id: "yamanas", n: "Yámanas", zona: "Tierra del Fuego y canal Beagle", territorio: "Costas e islas del extremo sur",
      estilo: "Desplazamientos en canoa, caza marina y recolección",
      periodo: "Presencia documentada antes de la llegada europea", botones: "vida transporte caza hoy" }
  ];

  var IMPERIOS = [
    { id: "mayas", n: "Mayas", zona: "Península de Yucatán y parte de Centroamérica",
      territorio: "Zonas selváticas con ciudades independientes", estilo: "Sedentario, con agricultura e intercambio",
      periodo: "Apogeo entre 200 y 900 d. C.", botones: "ciudades riego organizacion creencias saberes hoy" },
    { id: "aztecas", n: "Aztecas", zona: "Valle de México", territorio: "Lago Texcoco y su entorno",
      estilo: "Urbano y agrícola, con mercados y cultivos en chinampas", periodo: "Imperio del siglo XV a 1521 d. C.", botones: "ciudades riego organizacion creencias saberes hoy" },
    { id: "incas", n: "Incas", zona: "Andes, del actual Ecuador al norte de Argentina y Chile",
      territorio: "Montañas y valles andinos", estilo: "Agrícola y pastoril, con cultivos en terrazas",
      periodo: "Expansión y conquista del imperio entre los siglos XV y XVI", botones: "ciudades riego organizacion creencias saberes hoy" }
  ];

  /* medidas tomadas del diseño (1920 x 905) */
  var CY = 490, CURVA = 115, PASO = 0.35, INICIO = 0.5;
  /* círculos de 138 (1 columna + 2 medianiles). Límite: borde derecho de "Volver" (366) y
     borde izquierdo de "Siguiente" (1554); con 6 y 7 botones los de las puntas llegan justo ahí */
  var D = 138;
  var PITCH = { 2: 420, 3: 315, 4: 315, 5: 210, 6: 210, 7: 175 };

  function puntos(n) {
    var lista = [];
    for (var i = 0; i < n; i++) {
      var t = n > 1 ? (i / (n - 1)) * 2 - 1 : 0;                    /* de -1 a 1 */
      var y = n > 2 ? CY + CURVA * (1 - t * t) : CY + 80;
      lista.push({ x: 960 + (i - (n - 1) / 2) * (PITCH[n] || 210), y: Math.round(y) });
    }
    return lista;
  }

  function curva(p) {                                               /* línea suave que pasa por todos los centros */
    var d = "M" + p[0].x + " " + p[0].y;
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || p[i + 1];
      d += "C" + (b.x + (c.x - a.x) / 6) + " " + (b.y + (c.y - a.y) / 6) + " " +
                 (c.x - (e.x - b.x) / 6) + " " + (c.y - (e.y - b.y) / 6) + " " + c.x + " " + c.y;
    }
    return d;
  }

  function boton(clase, destino, etiqueta, ancho, texto, flecha, x) {
    var w = ancho;
    return '<button type="button" class="fm__nav ' + clase + '" data-fade="' + destino + '" aria-label="' + etiqueta + '">' +
      '<svg viewBox="0 0 ' + w + ' 32" aria-hidden="true">' +
      '<path class="fm__caja" d="M8.5 1.25H' + (w - 8.5) + 'L' + (w - 1.25) + ' 8.5V23.5L' + (w - 8.5) + ' 30.75H8.5L1.25 23.5V8.5Z"/>' +
      '<polyline class="fm__flecha" points="' + flecha + '"/>' +
      '<text x="' + x + '" y="22.5" text-anchor="middle">' + texto + '</text></svg></button>';
  }

  function fila(titulo, valor) { return '<div><dt>' + titulo + '</dt><dd>' + valor + '</dd></div>'; }

  function armar(lista, prefijo, volver) {
    lista.forEach(function (f, k) {
      var sig = lista[(k + 1) % lista.length];
      var ant = lista[(k + lista.length - 1) % lista.length];
      var botones = f.botones.split(" ").map(function (c) { return TEMAS[c]; }), p = puntos(botones.length);
      var s = document.createElement("section");
      s.className = "screen screen--ficha";
      s.dataset.screen = prefijo + f.id;
      s.dataset.group = "ficha";
      var html =
        '<div class="fm__fondo" data-fondo="assets/img/menus/' + f.id + '.jpg"></div>' +
        '<div class="fm__velo"></div>' +
        '<div class="fm">' +
        boton("fm__ant", prefijo + ant.id, "Anterior: " + ant.n, 156, "ANTERIOR", "28,10 21,16 28,22", 88) +
        boton("fm__volver", volver, "Volver al mapa", 210, "VOLVER AL MAPA", "28,10 21,16 28,22", 117) +
        boton("fm__sig", prefijo + sig.id, "Siguiente: " + sig.n, 156, "SIGUIENTE", "135,10 142,16 135,22", 68) +
        '<h2 class="fm__titulo">' + f.n + '</h2>' +
        '<div class="fm__ficha"><dl>' + fila("Zona", f.zona) + fila("Territorio", f.territorio) +
        fila("Estilo de vida", f.estilo) + fila("Período", f.periodo) + '</dl></div>';
      if (botones.length > 1) {
        html += '<svg class="fm__linea" viewBox="0 0 1920 905" aria-hidden="true"><path pathLength="1" d="' + curva(p) +
                '" style="animation-delay:' + (INICIO + PASO) + 's;animation-duration:' + (PASO * (p.length - 1)) + 's"/></svg>';
      }
      botones.forEach(function (b, i) {
        var espera = INICIO + i * PASO;
        html += '<div class="fm__nodo" style="left:' + (p[i].x - D / 2) + 'px;top:' + (p[i].y - D / 2) + 'px">' +
          '<button type="button" class="fm__circulo" style="animation-delay:' + espera + 's" aria-label="' + b[1] + '">' +
          '<span data-icono="' + b[0] + '" style="-webkit-mask-image:url(assets/icons/temas/' + b[0] + '.svg?v=3);mask-image:url(assets/icons/temas/' + b[0] + '.svg?v=3)"></span></button>' +
          '<p class="fm__nombre" style="animation-delay:' + (espera + 0.4) + 's">' + b[1] + '</p></div>';
      });
      s.innerHTML = html + '<p class="fm__aviso" role="status"></p></div>';
      document.getElementById("stage").insertBefore(s, document.getElementById("ui-skip"));
    });
  }

  armar(PUEBLOS, "p-", "sur");
  armar(IMPERIOS, "i-", "imperios");

  /* las pantallas de contenido de cada botón todavía no existen */
  var reloj;
  document.addEventListener("click", function (e) {
    var c = e.target.closest(".fm__circulo");
    if (!c || c.dataset.fade) return;                /* los que ya tienen sección navegan solos */
    var aviso = c.closest(".fm").querySelector(".fm__aviso");
    aviso.textContent = c.getAttribute("aria-label") + " · Próximamente";
    aviso.classList.add("on");
    clearTimeout(reloj);
    reloj = setTimeout(function () { aviso.classList.remove("on"); }, 2200);
  });
})();
