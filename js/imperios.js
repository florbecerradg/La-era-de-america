/* Imperios americanos: zonas y textos del mapa interactivo (el motor está en mapa.js).
   Los límites son aproximados. "texto" viene de la nota de presentación; "donde" (la pista) de la maqueta. */
(function () {
  "use strict";

  var imperios = [
    { n: "Mayas", c: "#86bd3f",
      r: [[[-91.6, 18.9], [-90.4, 21], [-88, 21.6], [-86.8, 21.2], [-87.5, 19.6], [-87.9, 18], [-88.2, 16.6], [-88, 15.7], [-87.4, 14.9],
           [-88.4, 13.7], [-89.8, 13.6], [-91.4, 14.1], [-92.6, 15.4], [-92.9, 17], [-92.6, 18.3]]],
      m: [[-90, 16.1]],
      donde: "Península de Yucatán, Guatemala, Belice, sur de México y oeste de Honduras y El Salvador.",
      texto: "Eran un pueblo originario de lo que hoy es el <strong>sur de México y parte de Centroamérica</strong>. Vivían en ciudades con sus propios gobernantes, cultivaban maíz y cacao, y observaban el cielo para crear calendarios que los ayudaban a planear sus cosechas." },
    { n: "Aztecas", c: "#d4553a",
      r: [[[-105.4, 22.6], [-101.5, 22.8], [-98, 21.8], [-96.4, 19.6], [-94.6, 18.3], [-93.2, 17.4], [-93.4, 16.2], [-92.2, 14.8],
           [-92.7, 14.5], [-94.8, 16], [-97.6, 15.7], [-101, 17.2], [-103.8, 18.5], [-105.7, 20.4]]],
      m: [[-99.4, 18]],
      donde: "Centro y sur del actual México. Su capital estaba sobre el lago Texcoco.",
      texto: "Eran un pueblo originario del <strong>Valle de México</strong>. Su capital, Tenochtitlán, estaba en una isla, y en el lago construían terrenos llamados chinampas donde cultivaban maíz, tomates y calabazas." },
    { n: "Incas", c: "#e8b84a",
      r: [[[-79, 1.6], [-77.2, 0.6], [-77.6, -2.5], [-77.2, -6], [-75.4, -9.2], [-72.6, -12.4], [-68.8, -14.8], [-65.6, -17.6],
           [-64.2, -21], [-64.8, -25.5], [-66.6, -29], [-68.6, -32.4], [-70.4, -35.4], [-72.8, -35.6], [-72.4, -30], [-71.4, -23],
           [-71.6, -18.4], [-76.2, -14.6], [-79.6, -8.6], [-81.8, -5], [-81.2, -2], [-80.6, 0.6]]],
      m: [[-68.6, -21]],
      donde: "Los Andes: desde el sur de Colombia hasta el centro de Chile y el noroeste argentino.",
      texto: "Eran un pueblo originario de <strong>los Andes</strong> que formó un gran imperio. Cultivaban papas en las laderas de las montañas, criaban llamas para transportar cargas y enviaban noticias con mensajeros que recorrían sus caminos a pie." }
  ];

  window.mapaInteractivo({
    pantalla: "imperios",
    id: "imp",
    zonas: imperios,
    menu: "i-",
    fotos: "assets/img/imperios/",
    pincel: 14,                                          /* las zonas del norte son chicas */
    fronteras: 0.4,
    proyeccion: d3.geoMercator().scale(500).center([-76, 0]).translate([852, 298]),
    /* México, Centroamérica, el Caribe y Sudamérica */
    tierra: ["484", "320", "084", "340", "222", "558", "188", "591", "170", "862", "328", "740", "254", "218", "604", "076",
             "068", "600", "152", "032", "858", "192", "332", "214", "388", "630", "238"],
    paises: [["MÉXICO", -104, 25.6], ["CUBA", -76.4, 23.4], ["VENEZUELA", -65.5, 7], ["COLOMBIA", -72.5, 3.4], ["PERÚ", -73.6, -8],
             ["BOLIVIA", -63.6, -17], ["BRASIL", -52, -10], ["CHILE", -77.6, -30], ["ARGENTINA", -63.5, -37]],
    mares: [["Golfo de México", -91.5, 25], ["Océano Pacífico", -98, -12], ["Océano Atlántico", -46, -36]],
    sitios: [["Tenochtitlán", -99.13, 19.6, "izq"], ["Chichén Itzá", -88.57, 20.68], ["Tikal", -89.62, 17.22], ["Cuzco", -71.97, -13.52]],
    nota: "Límites aproximados",
    consigna: "Mantené apretado y rascá el mapa hasta descubrir dónde vivían.",
    ayudaJugar: "Elegí un imperio y pasá el cursor por el mapa para descubrir dónde se desarrolló:",
    ayudaExplorar: "Pasá el cursor sobre el mapa y descubrí quiénes vivieron allí"
  });
})();
