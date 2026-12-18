/* Secciones de cada pueblo e imperio (lo que abre cada botón redondo de su menú).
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
        { tema: "artesanias", titulo: "Artesanías", foto: true,
          texto: "Con arcilla y barro, los diaguitas hacían vasijas. Con la lana de los animales que pastoreaban, tejían ropa para vestirse. También sabían trabajar los metales.",
          puntos: [
            { n: "Vasija", t: "Usaban arcilla y barro para fabricar vasijas de distintos tamaños.", x: 1035, y: 800 },
            { n: "Tejido", t: "Aprovechaban la lana de animales como la llama para tejer su ropa.", x: 1420, y: 335 }
          ] },
        { tema: "hoy", titulo: "Su vida hoy",
          texto: "Hoy hay comunidades diaguitas en provincias como Catamarca, Salta y Tucumán. Muchas mantienen tradiciones como tejer en telar, hacer vasijas y criar animales. En Amaicha del Valle, Tucumán, cada año se celebra la Fiesta de la Pachamama en honor a la Madre Tierra.",
          galeria: [
            { n: "Telar", archivo: "telar1", credito: "© Djalma Orellana S.", t: "El tejido en telar es una tradición que muchas comunidades diaguitas mantienen viva." },
            { n: "Vasija", archivo: "vasija1", t: "Algunas familias elaboran artesanías de arcilla y las venden a quienes visitan la región." },
            { n: "Fiesta", archivo: "fiesta1", t: "En Amaicha del Valle, la celebración de la Pachamama dura tres días." }
          ] }
      ]
    },
    huarpes: {
      nombre: "Huarpes", color: "#9a74c9",
      lista: [
        {"tema": "riego", "titulo": "Cultivos y riego", "clase": "screen--lamina screen--acequias", "imagen": "acequias-fondo", "texto": "En Cuyo llovía poco. Para cultivar en una región tan seca, los huarpes construían canales llamados acequias que llevaban el agua de los ríos y las lagunas hasta sus plantas.<br><br>Una acequia es un canal por el que corre el agua. Gracias a ellas regaban sus cultivos: maíz, zapallo y quinoa.", "lamina": {"src": "acequias-lamina.jpg", "n": "Regar con acequias", "t": "El agua corría por los canales hasta cada surco, y así los cultivos crecían en tierra seca."}},
        {"tema": "aldeas", "titulo": "Aldeas y viviendas", "clase": "screen--cajatexto", "imagen": "aldeas-fondo", "claro": true, "texto": "Los huarpes construían viviendas de piedra. También hacían casas-pozo: viviendas con parte de la construcción debajo del nivel del suelo. Mirá cómo eran por fuera y por dentro.", "galeria": [{"n": "Casa-pozo por fuera", "archivo": "casa-pozo-1", "t": "Tenía un techo de paja que llegaba casi hasta el suelo y una entrada baja."}, {"n": "Casa-pozo por dentro", "archivo": "casa-pozo-2", "t": "El piso quedaba más bajo que el suelo de afuera. Las paredes bajas eran de piedra y el techo se sostenía con troncos y ramas."}]},
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "Hoy, el pueblo huarpe sigue presente en la Argentina. Sus comunidades forman parte de los pueblos originarios del país, que tienen derecho a mantener sus costumbres, enseñar su lengua y vivir en las tierras que ocupan tradicionalmente.", "galeria": [{"n": "Lagunas del Rosario", "archivo": "h1", "credito": "© Ministerio de Cultura de la Nación (CC BY-SA 2.0) · Wikimedia Commons", "t": "En las Lagunas del Rosario, en Mendoza, la comunidad se reúne alrededor de su antigua capilla."}, {"n": "Balsas y cestos", "archivo": "h2", "credito": "© Museo moyano (CC BY-SA 4.0) · Wikimedia Commons", "t": "Las balsas de fibras vegetales y la cestería son saberes que se siguen mostrando y enseñando."}, {"n": "Vasijas", "archivo": "h3", "credito": "© Antonio Gritta (CC BY-SA 3.0) · Wikimedia Commons", "t": "La alfarería es parte de las artesanías que se relacionan con la cultura huarpe."}]}
      ]
    },
    comechingones: {
      nombre: "Comechingones", color: "#d98aa8",
      lista: [
        {"tema": "aldeas", "titulo": "Aldeas y viviendas", "texto": "Los comechingones vivían en aldeas en las sierras de lo que hoy son Córdoba y San Luis. Cada aldea tenía su propio jefe. Sus viviendas se llamaban casas-pozo porque una parte estaba excavada en la tierra.", "puntos": [{"n": "Piso de la casa", "t": "El piso quedaba por debajo del nivel del suelo.", "x": 820, "y": 700, "lado": "der"}, {"n": "Techo", "t": "Usaban grandes troncos cubiertos con paja y barro.", "x": 1060, "y": 470, "lado": "der"}, {"n": "Aldea", "t": "Cada aldea era independiente y tenía su propio jefe.", "x": 1640, "y": 545, "lado": "abajo"}]},
        {"tema": "cria", "titulo": "Cultivos y cría de animales", "texto": "En las sierras, los comechingones sembraban maíz, zapallo, maní y quinoa. También criaban llamas. En la aldea, algunas personas preparaban la tierra y otras cuidaban los rebaños.", "puntos": [{"n": "Sembrado", "t": "Preparaban la tierra para sembrar maíz, zapallo, maní y quinoa.", "x": 900, "y": 890, "lado": "der"}, {"n": "Llamas", "t": "Además de cultivar, criaban y cuidaban rebaños de llamas.", "x": 1440, "y": 640}], "foto": true, "credito": "Foto: McKay Savage from London, UK (CC BY 2.0), vía Wikimedia Commons"},
        {"tema": "vida", "titulo": "Vida cotidiana", "texto": "En las aldeas había mucho por hacer. Las mujeres recolectaban semillas, preparaban harinas y también se ocupaban de tejer y coser. ¿Qué tareas podés encontrar en las imágenes?", "puntos": [{"n": "Semillas y harina", "t": "Con algunas de las semillas que juntaban preparaban harina.", "x": 1030, "y": 730, "lado": "abajo"}, {"n": "Tejido", "t": "Las mujeres también se dedicaban a tejer y coser.", "x": 1470, "y": 730, "lado": "abajo"}], "foto": true, "credito": "Fotos: Gary Todd from Xinzheng, China (CC0) · Secretaría de Cultura (CC BY-SA 2.0), vía Wikimedia Commons"},
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "El pueblo comechingón sigue presente en la Argentina. Hoy hay personas que se reconocen como parte de este pueblo. Como otros pueblos originarios, tienen derecho a conservar sus costumbres y a recibir una educación que respete su cultura y su lengua.", "galeria": [{"n": "Cerro Colorado", "archivo": "h1", "credito": "© Ldeneira (CC BY-SA 4.0) · Wikimedia Commons", "t": "En los aleros de Cerro Colorado, en Córdoba, se conservan pinturas hechas por los antiguos habitantes de las sierras."}, {"n": "Las sierras", "archivo": "h2", "credito": "© Josefina Lucia Avendaño Isla (CC BY-SA 4.0) · Wikimedia Commons", "t": "Las Sierras de Córdoba son parte del territorio donde vivió y vive el pueblo comechingón."}]}
      ]
    },
    guaranies: {
      nombre: "Guaraníes", color: "#86bd3f",
      lista: [
        {"tema": "pesca", "titulo": "Cultivos y pesca", "clase": "screen--cajatexto", "texto": "Los guaraníes vivían entre selvas y ríos. Cultivaban alimentos como mandioca, maíz, batata, zapallo y porotos. También recorrían los ríos en canoas para pescar.", "galeria": [{"n": "Roza", "archivo": "roza", "entera": true, "credito": "Ilustración de un manual escolar", "t": "Para abrir un espacio donde sembrar, cortaban y quemaban parte de la vegetación. Esta técnica se llamaba roza. Después sembraban con un palo cavador."}, {"n": "Canoa", "archivo": "canoa", "credito": "Imagen aportada por la autora", "t": "Ahuecaban troncos para hacer canoas con las que navegaban y pescaban en los ríos."}]},
        {"tema": "aldeas", "titulo": "Aldeas y viviendas", "clase": "screen--cajatexto", "texto": "¿Te imaginás compartir tu casa con varias familias? Los guaraníes construían grandes viviendas llamadas malocas.<br><br>Usaban palos y barro para las paredes y cubrían el techo con paja. En una misma maloca vivían varias familias.", "galeria": [{"n": "Malocas guaraníes", "archivo": "malocas", "credito": "Fotografía histórica aportada por la autora", "t": "Grandes casas de paredes de palos y barro, con techo de paja."}, {"n": "Una casa de la aldea", "archivo": "aldea-casa", "credito": "Fotografía histórica aportada por la autora", "t": "Las casas se hacían con palos y paja. Alrededor de ellas se hacían las tareas del día, como tejer cestos."}]},
        {"tema": "vestimenta", "titulo": "Vestimenta", "texto": "Los guaraníes cultivaban algodón para hacer su ropa. Las mujeres hilaban sus fibras, es decir, las transformaban en hilos que podían usar para confeccionar prendas.", "puntos": [{"n": "La planta", "t": "El algodón es una planta que da copos de fibra suave.", "x": 902, "y": 730, "lado": "abajo", "ancho": 267}, {"n": "El hilo", "t": "Con un huso, las mujeres retorcían las fibras hasta convertirlas en hilo.", "x": 1192, "y": 730, "lado": "abajo", "ancho": 267}, {"n": "La prenda", "t": "Con esos hilos tejían las telas para confeccionar su ropa.", "x": 1482, "y": 730, "lado": "abajo", "ancho": 267}], "foto": true, "credito": "Fotos: Bubba73 (Jud McCranie) (CC BY-SA 4.0) · P1898 (CC BY 4.0) · Secretaría de Cultura (CC BY-SA 2.0), vía Wikimedia Commons"},
        {"tema": "musica", "titulo": "Música", "texto": "La música era parte de la vida de los guaraníes. Entre sus instrumentos estaban las flautas, los tambores y las maracas. Cada uno se toca de una manera distinta: soplando, golpeando o sacudiendo. Tocá los puntos para escucharlos.", "puntos": [{"n": "Flauta", "t": "Se toca soplando.", "x": 902, "y": 730, "lado": "abajo", "ancho": 267, "sonido": "flauta"}, {"n": "Tambor", "t": "Se toca golpeando.", "x": 1192, "y": 730, "lado": "abajo", "ancho": 267, "sonido": "tambor"}, {"n": "Maracas", "t": "Se tocan sacudiendo.", "x": 1482, "y": 730, "lado": "abajo", "ancho": 267, "sonido": "maracas"}], "foto": true, "credito": "Fotos: Unuaiga (CC BY-SA 4.0) · NANTUMBWEJ (CC BY-SA 4.0) · Serg Childed (CC BY-SA 4.0), vía Wikimedia Commons · Sonidos: MayankSingh33 (CC BY-SA 4.0) y dominio público"},
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "En la Argentina, muchas comunidades guaraníes viven en Misiones y Corrientes. Algunas elaboran cestos y otras artesanías con fibras vegetales. El guaraní se sigue hablando y, en algunos lugares, se usa junto con el español.", "galeria": [{"n": "Cesto tejido", "archivo": "h1", "credito": "© Ucriesidelplata (CC BY-SA 4.0) · Wikimedia Commons", "t": "Algunas familias hacen y venden artesanías, como cestos y sombreros tejidos con fibras de plantas."}, {"n": "Lengua guaraní", "archivo": "h2", "credito": "© Horacio Cambeiro (CC BY 3.0) · Wikimedia Commons", "t": "En algunas comunidades, como las mbya guaraní de Misiones, se habla guaraní y también español. A eso se le llama bilingüismo."}, {"n": "Tejiendo un cesto", "archivo": "h3", "credito": "Fotografía histórica aportada por la autora", "t": "Hacer cestos con fibras vegetales es un saber que pasa de generación en generación."}, {"n": "Niños y mayores", "archivo": "h4", "entera": true, "credito": "© Ianti Gerbase / Survival International", "t": "Niños y mayores comparten el día a día: así se transmiten las tradiciones."}, {"n": "Música y plumas", "archivo": "h5", "credito": "Imagen aportada por la autora", "t": "Con maracas y adornos de plumas, la música sigue siendo parte de la vida de la comunidad."}, {"n": "Coronas de flores", "archivo": "h6", "credito": "Imagen aportada por la autora", "t": "Mujeres con coronas de flores y collares de colores."}]}
      ]
    },
    qom: {
      nombre: "Qom", color: "#e8b84a",
      lista: [
        {"tema": "caza", "titulo": "Caza y recolección", "texto": "Los qom vivían en la región chaqueña. En los bosques cazaban animales como vizcachas y aves como las perdices. En los ríos, como el Pilcomayo y el Bermejo, pescaban con grandes redes.<br><br>También juntaban frutos del algarrobo y de la tuna para preparar harina.", "foto": true, "credito": "Fotografía histórica aportada por la autora", "clase": "screen--lamina screen--mapa screen--cajatexto", "lamina": {"src": "pescando.jpg", "n": "Cazador y pescador", "t": "Los qom eran expertos cazadores y pescadores: usaban arco y flecha para cazar y para pescar."}},
        {"tema": "artesanias", "titulo": "Artesanías", "texto": "¿Sabías que de una planta pueden salir los hilos para tejer un canasto? Los qom aprovechaban las fibras del chaguar para tejer telas y canastos. También hacían objetos de cerámica y adornos con plumas o cáscaras de huevo.", "puntos": [{"n": "Canasto", "t": "Lo tejían con fibras del chaguar, una planta de la región chaqueña.", "x": 902, "y": 730, "lado": "abajo", "ancho": 267}, {"n": "Pieza de cerámica", "t": "Modelaban objetos con arcilla.", "x": 1192, "y": 730, "lado": "abajo", "ancho": 267}, {"n": "Collar", "t": "Para hacer algunos adornos usaban trocitos de cáscara de huevo.", "x": 1482, "y": 730, "lado": "abajo", "ancho": 267}], "foto": true, "credito": "Fotos: Secretaría de Cultura (CC BY-SA 2.0) · Antonio Gritta (CC BY-SA 3.0) · Nkansah Rexford (CC BY 3.0), vía Wikimedia Commons"},
        {"tema": "organizacion", "titulo": "Organización", "clase": "screen--cajatexto", "foto": true, "texto": "Los qom (tobas) se organizaban en pequeñas bandas familiares nómadas guiadas por un cacique respetado por su sabiduría y generosidad, quien tomaba decisiones por consenso. Se repartían las tareas entre la caza y pesca (varones) y la recolección y artesanía (mujeres), con chamanes (pio'xonaq) como guías espirituales y curanderos.", "galeria": [{"n": "Un grupo qom", "archivo": "grupo", "credito": "Fotografía histórica aportada por la autora", "t": "Las personas del grupo vivían juntas y se organizaban entre todas, sin que nadie mandara demasiado sobre los demás."}, {"n": "Una familia y su vivienda", "archivo": "familia", "credito": "Fotografía histórica aportada por la autora", "t": "Las familias vivían en viviendas hechas con ramas y paja."}]},
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "El pueblo qom sigue presente en la Argentina. Sus comunidades forman parte de los pueblos originarios del país y tienen derecho a conservar sus costumbres y a recibir educación en su propia lengua.", "galeria": [{"n": "Artesanas qom", "archivo": "h4", "credito": "Imagen aportada por la autora", "t": "Artesanas qom de Fortín Lavalle, en el Chaco, tejen canastos con fibras de palma."}, {"n": "Coro Chelaalapí", "archivo": "h1", "credito": "© Ashazam (CC BY-SA 4.0) · Wikimedia Commons", "t": "El coro qom Chelaalapí, del Chaco, canta en su lengua y con sus ropas tradicionales."}, {"n": "Música", "archivo": "h2", "credito": "© Ashazam (CC BY-SA 4.0) · Wikimedia Commons", "t": "A través de la música, la lengua y las historias qom llegan a las nuevas generaciones."}, {"n": "Comunidad", "archivo": "h3", "credito": "© Administración Nacional de la Se… (CC BY-SA 2.0) · Wikimedia Commons", "t": "Encuentro en una comunidad qom de la provincia de Formosa."}]}
      ]
    },
    wichis: {
      nombre: "Wichís", color: "#4fb3a0",
      lista: [
        {"tema": "caza", "titulo": "Caza y recolección", "texto": "Los wichís vivían en los bosques y cerca de los ríos de la región chaqueña. Cazaban animales como vizcachas y perdices, y pescaban con grandes redes en ríos como el Pilcomayo y el Bermejo.<br><br>También recolectaban frutos del monte: con los del algarrobo y de la tuna preparaban harina.", "foto": true, "credito": "Fondo: Ruditaly (CC BY 4.0), vía Wikimedia Commons · Fotografía del pescador aportada por la autora", "clase": "screen--lamina screen--cajatexto", "lamina": {"src": "pescador.jpg", "n": "Pescando con red", "t": "Los wichís pescaban con redes en los ríos de la región chaqueña."}},
        {"tema": "artesanias", "titulo": "Artesanías", "texto": "Los wichís son famosos por sus artesanías hechas con materiales del monte chaqueño. ¿Cómo se convierte una planta en una bolsa? Extraen la fibra del chaguar, la hilan y la tiñen con tintes naturales para tejer yicas (bolsos tradicionales), redes, fajas y vestimenta.", "clase": "screen--cajatexto", "galeria": [{"n": "Tejido en chaguar", "archivo": "art-chaguar", "entera": true, "credito": "Imagen aportada por la autora", "t": "Su artesanía más emblemática: yicas tejidas con fibra de chaguar y teñidas con cortezas, raíces y frutos."}, {"n": "Talla en madera", "archivo": "art-talla", "entera": true, "credito": "Imagen aportada por la autora", "t": "Del palo santo tallan animales del monte, como yaguaretés, armadillos, pájaros o iguanas, además de máscaras y utensilios."}, {"n": "Cestería", "archivo": "art-cesteria", "entera": true, "credito": "Imagen aportada por la autora", "t": "Canastos y recipientes tejidos con fibras de palma, como el carandillo, y otras plantas locales."}, {"n": "Cerámica", "archivo": "art-ceramica", "credito": "Imagen aportada por la autora", "t": "Vasijas, cántaros y ollas moldeadas a mano con arcilla local y cocidas a fuego abierto, generalmente por mujeres."}]},
        {"tema": "organizacion", "titulo": "Organización", "texto": "Los wichís eran bandas familiares nómadas guiadas por un cacique que decidía por consenso. Se repartían las tareas entre la caza y pesca (varones) y la recolección y tejido en chaguar (mujeres), con chamanes como guías espirituales.", "foto": true, "credito": "Fondo: Secretaría de Cultura (CC BY-SA 2.0), vía Wikimedia Commons", "clase": "screen--cajatexto", "galeria": [{"n": "Una comunidad wichí", "archivo": "comunidad", "credito": "Fotografía histórica aportada por la autora", "t": "Las familias vivían y se organizaban en grupos."}, {"n": "Familias wichís", "archivo": "familias", "credito": "Fotografía histórica aportada por la autora", "t": "Las bandas estaban formadas por familias que compartían el trabajo y las decisiones."}]},
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "Hoy hay comunidades wichís en Salta, Formosa y Chaco. Algunas familias crían cabras, recolectan miel y frutos, cazan o pescan. También se mantiene el trabajo con fibras de chaguar y la elaboración de piezas de cerámica.", "galeria": [{"n": "Cabras", "archivo": "h1", "credito": "© Luisfff2812 (CC BY-SA 4.0) · Wikimedia Commons", "t": "Algunas familias wichís se dedican a la cría de cabras, como otras familias del norte argentino."}, {"n": "Miel", "archivo": "h2", "credito": "© Carly &amp; Art (CC BY-SA 2.0) · Wikimedia Commons", "t": "La miel y los frutos se recolectan en el monte."}, {"n": "Tejido de chaguar", "archivo": "h4", "credito": "© Secretaría de Cultura (CC BY-SA 2.0) · Wikimedia Commons", "t": "El chaguar se sigue usando para elaborar artesanías."}, {"n": "Comunidad", "archivo": "h3", "credito": "© Administración Nacional de la Se… (CC BY-SA 2.0) · Wikimedia Commons", "t": "Una comunidad wichí en la provincia de Salta."}]}
      ]
    },
    tehuelches: {
      nombre: "Tehuelches", color: "#6f9fd8",
      lista: [
        {"tema": "caza", "titulo": "Caza y recolección", "texto": "Los tehuelches recorrían grandes distancias por la meseta patagónica en busca de alimento. Cazaban guanacos y ñandúes, y también juntaban raíces comestibles.", "clase": "screen--cajatexto", "galeria": [{"n": "Cazando a caballo", "archivo": "cazando", "credito": "Imagen aportada por la autora", "t": "Con el caballo, los cazadores podían perseguir guanacos y ñandúes por la meseta y llegar más lejos."}, {"n": "La boleadora", "archivo": "boleadoras", "entera": true, "credito": "Imagen aportada por la autora", "t": "Las boleadoras tenían piedras atadas a cuerdas. Al lanzarlas, se enredaban en las patas del animal."}]},
        {"tema": "organizacion", "titulo": "Organización", "texto": "La palabra «tehuelche» viene del mapudungun, la lengua de los mapuches, y significa «gente brava». Los tehuelches se trasladaban de un lugar a otro en grupos guiados por un jefe. Recorrían la meseta para buscar animales y otros alimentos. Con el tiempo, incorporaron el caballo y pudieron viajar distancias todavía mayores.", "clase": "screen--cajatexto", "galeria": [{"n": "Un grupo tehuelche", "archivo": "grupo", "credito": "Imagen aportada por la autora", "t": "Los tehuelches se organizaban en grupos que recorrían juntos la meseta."}, {"n": "El cacique Chumjal(u)wun", "archivo": "cacique", "entera": true, "credito": "Imagen aportada por la autora", "t": "Cacique tehuelche, apodado «Mulato». Posó en un estudio fotográfico de Punta Arenas, Chile, en 1895."}, {"n": "El toldo", "archivo": "toldo", "credito": "Imagen aportada por la autora", "t": "Vivían en toldos hechos con cueros, que armaban y desarmaban al mudarse."}, {"n": "Una toldería", "archivo": "tolderia", "credito": "Imagen aportada por la autora", "t": "Varias familias se juntaban en la toldería."}, {"n": "Wtetinkone y Chamksuwun", "archivo": "hermanas", "entera": true, "credito": "Imagen aportada por la autora", "t": "Dos hermanas, hijas de madre tehuelche y padre irlandés. La foto es de entre 1896 y 1899."}, {"n": "Con el caballo", "archivo": "mujer-caballo", "credito": "Imagen aportada por la autora", "t": "El caballo llegó a ser parte de la vida de las familias tehuelches."}]},
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "Hoy hay personas y comunidades que se reconocen como parte del pueblo tehuelche. Como otros pueblos originarios de la Argentina, tienen derecho a mantener sus costumbres y a recibir una educación que respete su cultura y su lengua.", "galeria": [{"n": "Comunidad", "archivo": "h4", "credito": "Imagen aportada por la autora", "t": "Integrantes de comunidades que se reconocen como parte del pueblo tehuelche."}, {"n": "Una ceremonia", "archivo": "h5", "credito": "Imagen aportada por la autora", "t": "Las comunidades mantienen sus ceremonias y su memoria."}, {"n": "Puerto Madryn", "archivo": "h1", "credito": "© Alejandro Martín Lodes (CC BY-SA 4.0) · Wikimedia Commons", "t": "En Puerto Madryn, Chubut, un monumento recuerda al pueblo tehuelche."}, {"n": "Monumento", "archivo": "h2", "credito": "© Stefan Brending (2eight) (CC BY-SA 3.0 de) · Wikimedia Commons", "t": "La figura mira hacia el mar, desde lo alto de las rocas."}, {"n": "La meseta", "archivo": "h3", "credito": "© Natifuzz (CC BY-SA 4.0) · Wikimedia Commons", "t": "La meseta patagónica, en Santa Cruz, es parte del territorio tehuelche."}]}
      ]
    },
    selknam: {
      nombre: "Selk’nam", color: "#f08a5d",
      lista: [
        {"tema": "caza", "titulo": "Caza y recolección", "texto": "Los selk’nam vivían en el interior de la Isla Grande de Tierra del Fuego. Cazaban guanacos y zorros con arcos y flechas. El guanaco les daba alimento y su piel les servía para abrigarse.<br><br>También recolectaban frutos y hongos del bosque, que guardaban en canastas.", "clase": "screen--cajatexto", "galeria": [{"n": "Cazadores con arco", "archivo": "cazando", "credito": "Imagen aportada por la autora", "t": "Los cazadores se acercaban a los guanacos con sus arcos y flechas."}, {"n": "Arqueros", "archivo": "arqueros", "credito": "Imagen aportada por la autora", "t": "El arco y las flechas eran sus armas para cazar guanacos y zorros."}, {"n": "Cazando en la nieve", "archivo": "arqueros-nieve", "credito": "Imagen aportada por la autora", "t": "Cazaban en el frío del sur, abrigados con mantos de piel."}, {"n": "Un cazador", "archivo": "cazador-retrato", "entera": true, "credito": "Imagen aportada por la autora", "t": "Los arcos selk’nam eran altos y se usaban agachados o arrodillados."}, {"n": "Una canasta", "archivo": "canasta", "entera": true, "credito": "Imagen aportada por la autora", "t": "Las canastas se hacían para recolectar frutos y hongos del bosque."}]},
        {"tema": "aldeas", "titulo": "Mantos y refugios", "texto": "Los selk’nam se movían por la isla en grupos de varias familias. Para protegerse del frío, armaban toldos y refugios con pieles de guanaco. Con esas mismas pieles también hacían grandes mantos.", "clase": "screen--cajatexto", "galeria": [{"n": "Dentro del refugio", "archivo": "refugio", "credito": "Imagen aportada por la autora", "t": "Familias dentro de un refugio, cubierto con pieles para protegerse del frío."}, {"n": "Mantos de guanaco", "archivo": "grupo-mantos", "credito": "Imagen aportada por la autora", "t": "Con las pieles de guanaco hacían grandes mantos que se ponían sobre los hombros."}, {"n": "Mantos y canasto", "archivo": "mujeres-mantos", "entera": true, "credito": "Imagen aportada por la autora", "t": "Dos mujeres selk’nam abrigadas con mantos de piel, con un canasto."}]},
        {"tema": "creencias", "titulo": "Creencias: el Hain", "texto": "El Hain era una ceremonia selk’nam que marcaba el paso de los muchachos a la vida adulta. Algunos participantes usaban máscaras y se pintaban el cuerpo de rojo, blanco y negro para representar a espíritus, algunos vinculados con la naturaleza. Con sus apariciones, ponían a prueba la valentía de los jóvenes.", "galeria": [{"n": "Máscaras", "archivo": "hain1", "entera": true, "t": "Máscaras del Hain: cada diseño, con sus formas y sus colores, era distinto."}, {"n": "Cuerpos pintados", "archivo": "hain2b", "entera": true, "t": "Un grupo de hombres selk’nam con el cuerpo pintado para la ceremonia."}, {"n": "Los espíritus", "archivo": "hain3", "entera": true, "t": "Con pintura y máscaras, los participantes se transformaban en distintos espíritus."}, {"n": "Capucha y manto", "archivo": "hain4", "entera": true, "t": "Un participante de espaldas, con una capucha en punta y un manto pintado."}, {"n": "Espíritus del Kina", "archivo": "hain5", "entera": true, "credito": "Fotografía de Martin Gusinde, aportada por la autora", "t": "Espíritus del Kina dentro de la choza ceremonial. Foto de Martin Gusinde, 1922."}]},
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "El pueblo selk’nam sigue presente. Hoy hay personas que se reconocen como parte de este pueblo. Como otros pueblos originarios, tienen derecho a mantener sus costumbres y a recibir una educación que respete su cultura y su lengua.", "galeria": [{"n": "Museo", "archivo": "h1", "credito": "© MuseoFCR (CC0) · Wikimedia Commons", "t": "Los museos de Tierra del Fuego guardan objetos que ayudan a conocer la historia selk’nam."}, {"n": "Arco y flechas", "archivo": "h2", "credito": "© Francesco Bini (CC BY-SA 4.0) · Wikimedia Commons", "t": "Arco, flechas y un tocado de piel selk’nam, conservados en un museo."}, {"n": "Cesto", "archivo": "h3", "credito": "© Museo Municipal Virginia Choquin… (CC BY-SA 4.0) · Wikimedia Commons", "t": "La cestería es uno de los saberes que se quieren mantener vivos."}]}
      ]
    },
    yamanas: {
      nombre: "Yámanas", color: "#f4dfc8",
      lista: [
        {"tema": "vida", "titulo": "Vida cotidiana", "texto": "Los yámanas (o yaganes) vivían en pequeños grupos junto a las costas frías y ventosas del extremo sur de Tierra del Fuego, cerca del canal Beagle. El mar era parte de su vida diaria.<br><br>Al acampar levantaban chozas livianas de ramas cubiertas con pieles, cortezas o pasto, con un fuego en el centro. Casi no usaban ropa: se cubrían el cuerpo con grasa de lobo marino y una pequeña capa de piel sobre los hombros.", "clase": "screen--cajatexto", "galeria": [{"n": "Una choza yámana", "archivo": "museo", "credito": "Imagen aportada por la autora", "t": "Las chozas se hacían con ramas arqueadas cubiertas de pasto o pieles, siempre con un fuego adentro."}, {"n": "En la costa", "archivo": "choza", "entera": true, "credito": "Imagen aportada por la autora", "t": "Pequeñas familias pasaban la mayor parte del tiempo juntas, en la canoa o en la orilla."}, {"n": "Mujeres yámanas", "archivo": "mujeres", "credito": "Imagen aportada por la autora", "t": "Las mujeres eran grandes buceadoras: se sumergían en el agua helada para juntar mariscos."}]},
        {"tema": "transporte", "titulo": "Transporte", "texto": "¿Sabías que una canoa se podía hacer con corteza de árbol? Los yámanas las hacían con corteza de lenga o de guindo, cosida con fibras y reforzada con musgo y arcilla.<br><br>Dentro de cada canoa viajaba siempre una fogata, sobre una base de tierra y piedras. Las mujeres remaban mientras los hombres cazaban desde la embarcación.", "clase": "screen--cajatexto", "galeria": [{"n": "La canoa", "archivo": "canoa1", "credito": "Imagen aportada por la autora", "t": "La canoa era su casa flotante: con ella iban de una isla a otra."}, {"n": "Cazando desde la canoa", "archivo": "canoa2", "credito": "Imagen aportada por la autora", "t": "Los hombres cazaban con arpones y lanzas desde la embarcación."}]},
        {"tema": "caza", "titulo": "Caza y recolección", "texto": "Los yámanas cazaban lobos marinos y focas con arpones y lanzas. También pescaban y, en las costas, juntaban mariscos y huevos para comer.", "puntos": [{"n": "Lobo marino", "t": "Los lobos marinos y las focas eran algunos de los animales que cazaban.", "x": 1150, "y": 520, "lado": "der"}, {"n": "Arpón", "t": "Para cazar en el agua usaban arpones y lanzas.", "x": 880, "y": 700, "lado": "abajo"}, {"n": "Orilla", "t": "Cerca de la costa juntaban mariscos y huevos.", "x": 1660, "y": 880, "lado": "izq"}], "foto": true, "credito": "Foto: Hiroki Ogawa (CC BY 3.0), vía Wikimedia Commons"},
        {"tema": "creencias", "titulo": "Pintura y ceremonias", "clase": "screen--cajatexto", "texto": "Para los yámanas, pintarse el rostro y el cuerpo era como hablar sin palabras. Los puntos blancos en hileras expresaban duelo por un ser querido, y otros diseños marcaban ceremonias, como el Chiéjaus, en el que los jóvenes pasaban a la vida adulta.<br><br>Hacían las pinturas con arcillas, carbón y tierra mezclados con grasa animal, que además protegía del frío y del viento.", "galeria": [{"n": "Pintura de duelo", "archivo": "nina", "credito": "Fotografía de Martin Gusinde, aportada por la autora", "t": "Los puntos blancos sobre el rostro mostraban tristeza y respeto ante la muerte de un ser querido."}, {"n": "Una joven yámana", "archivo": "pintura", "credito": "Fotografía de Martin Gusinde, aportada por la autora", "t": "La pintura facial cambiaba según el momento de la vida o la situación."}, {"n": "El Chiéjaus", "archivo": "nino", "entera": true, "credito": "Fotografía de Martin Gusinde, aportada por la autora", "t": "Las ramitas en la boca y la nariz y las manchas de pintura eran parte de los preparativos de la ceremonia de iniciación."}, {"n": "Martin Gusinde", "archivo": "gusinde", "credito": "Imagen aportada por la autora", "t": "El antropólogo y sacerdote austríaco convivió con el pueblo yámana entre 1919 y 1924 y registró su vida."}]},
        {"tema": "hoy", "titulo": "Los pueblos originarios hoy", "texto": "Los pueblos originarios siguen presentes en el sur de América. Sus comunidades tienen derecho a cuidar sus culturas, mantener vivas sus tradiciones y transmitirlas a las nuevas generaciones.", "galeria": [{"n": "Cristina Calderón", "archivo": "h1", "credito": "© Víctor Alejandro Correa Rueda (CC BY 2.0) · Wikimedia Commons", "t": "Cristina Calderón, de Chile, fue la última persona que habló desde niña la lengua yagán o yámana, y ayudó a conservarla."}, {"n": "Cestería", "archivo": "h2", "credito": "© Jim Cadwell (CC BY-SA 3.0) · Wikimedia Commons", "t": "La cestería yagán se sigue tejiendo y enseñando."}, {"n": "Canal Beagle", "archivo": "h3", "credito": "© Ayi.funes (CC BY-SA 4.0) · Wikimedia Commons", "t": "Las costas del canal Beagle, donde vivieron los yámanas."}]}
      ]
    },
    mayas: {
      nombre: "Mayas", color: "#86bd3f", imperio: true,
      lista: [
        { tema: "aldeas", titulo: "Ciudades en la selva", foto: true, clase: "screen--dioses", claro: true,
          credito: "Foto de fondo: Charles J. Sharp (CC BY-SA 4.0), vía Wikimedia Commons",
          texto: "Los mayas vivieron en la península de Yucatán y sus alrededores, en ciudades gobernadas por reyes y sacerdotes, entre los años 300 y 1000.<br><br>En el centro estaban las pirámides, los templos y los palacios, donde vivían las familias más ricas y poderosas. Alrededor, miles de personas ocupaban casas más sencillas: la mayoría eran campesinos y otros eran artesanos.<br><br>Sus ciudades más importantes fueron Tikal, Copán y Palenque.",
          galeria: [
            { n: "Tikal", archivo: "ciudad-tikal", credito: "© chensiyuan (CC BY-SA 4.0) · Wikimedia Commons", t: "Fue una de las ciudades mayas más grandes. Está en la selva de Guatemala y sus templos se levantan en la cima de altas pirámides." },
            { n: "Copán", archivo: "ciudad-copan", credito: "© Nosferattus (CC0) · Wikimedia Commons", t: "Está en la actual Honduras. Es famosa por sus esculturas, sus inscripciones y su cancha para el juego de pelota, que ves en la foto." },
            { n: "Palenque", archivo: "ciudad-palenque", credito: "© Bernard DUPONT (CC BY-SA 2.0) · Wikimedia Commons", t: "Está en México y la llamaban “el gran reino del sudoeste donde se pone el sol”. Tuvo su mayor esplendor hacia el año 700. En la foto, su palacio." }
          ] },
        {"tema": "riego", "titulo": "Cultivos y riego", "texto": "El maíz era el cultivo principal de los mayas. También sembraban porotos, zapallo y cacao. Para preparar un terreno en la selva, cortaban y quemaban parte de la vegetación. Esta técnica se llamaba roza.", "puntos": [{"n": "Claro en la selva", "t": "Después de cultivar un terreno, lo dejaban descansar y sembraban en otro lugar.", "x": 1730, "y": 320}, {"n": "Maíz", "t": "Era uno de sus alimentos más importantes.", "x": 1600, "y": 880}, {"n": "Cenote", "t": "Los mayas aprovechaban los cenotes, depósitos naturales de agua, y también usaban canales y acequias.", "x": 900, "y": 690, "lado": "abajo"}], "foto": true, "credito": "Foto: Bernard DUPONT (CC BY-SA 2.0), vía Wikimedia Commons"},
        { tema: "organizacion", titulo: "Sociedad y economía", foto: true, clase: "screen--piramide",
          credito: "Foto: Murray Foubister (CC BY-SA 2.0), vía Wikimedia Commons",
          texto: "La sociedad maya estaba formada por grupos muy diferentes. Podemos imaginarla como una de sus pirámides: arriba estaban los que tenían más poder y abajo, los que tenían menos.<br><br>Cada grupo cumplía una tarea para que la ciudad funcionara: algunos gobernaban, otros fabricaban objetos, comerciaban o producían los alimentos.",
          piramide: [
            { n: "Nobleza", t: "Guerreros y sacerdotes que dirigían la ciudad." },
            { n: "Artesanos", t: "Producían los objetos que necesitaba toda la población." },
            { n: "Comerciantes", t: "Intercambiaban productos con otras ciudades y con pueblos lejanos por medio del trueque." },
            { n: "Campesinos", t: "Eran la mayoría de la población. Cultivaban maíz, calabazas, porotos, tomate, batata y cacao." },
            { n: "Esclavos", t: "Prisioneros de guerra que debían trabajar como sirvientes, en la construcción o llevando cargas." }
          ] },
        { tema: "creencias", titulo: "Un juego sagrado", foto: true, clase: "screen--lamina screen--pintura screen--verde",
          credito: "Foto: Jeff Hart (CC BY 2.0), vía Wikimedia Commons · Ilustración: Chase Stone",
          texto: "Descansar del trabajo diario es algo que la gente necesitó en todas las épocas. ¿Qué hacían los mayas?<br><br>Practicaban un juego sagrado, llamado pok ta pok. Tenían que pasar una pelota por un aro de piedra.<br><br>Podían tocarla con la espalda, la rodilla, los codos o la cadera, ¡pero no con la cabeza!",
          lamina: { src: "juego-pelota.webp", n: "El juego de pelota", t: "Los jugadores intentaban que la pelota pasara por el aro de piedra que sobresalía de la pared de la cancha." } },
        { tema: "saberes", titulo: "Saberes y creaciones", clase: "screen--dioses screen--liso", claro: true,
          credito: "Glifos y códice: a partir de un manual de Kapelusz editora",
          texto: "Los mayas sabían mucho de arquitectura y de astronomía. Construían observatorios, edificios desde donde miraban los astros para calcular el paso del tiempo.<br><br>Con esos conocimientos crearon calendarios, una escritura hecha de dibujos y su propio sistema de números.",
          galeria: [
            { n: "Dos calendarios", archivo: "saberes-calendario", entera: true, t: "Usaban uno para las ceremonias religiosas y otro para la vida cotidiana y los tiempos de siembra y cosecha. Estaban formados por signos como estos." },
            { n: "Escritura y códices", archivo: "saberes-codice", entera: true, t: "Su escritura era jeroglífica: dibujos que simbolizaban ideas y palabras. Los sacerdotes escribían en códices, tiras largas de papel de corteza de árbol dobladas en zigzag." },
            { n: "Sistema numérico", archivo: "saberes-numeros", entera: true, t: "Con tres signos (caracol = 0, punto = 1 y barra = 5) escribían los números. Contaban de a veinte, mientras que nosotros contamos de a diez." }
          ] },
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "Hoy hay comunidades mayas en México y Centroamérica. El pueblo maya sigue presente en una región donde se hablan distintas lenguas mayas.", "galeria": [{"n": "Mercado", "archivo": "h1", "credito": "© Toby Argüelles (CC BY-SA 2.0) · Wikimedia Commons", "t": "El mercado de Chichicastenango, en Guatemala, donde muchas familias mayas venden sus tejidos."}, {"n": "Flores", "archivo": "h2", "credito": "© Bruno Rijsman (CC BY-SA 2.0) · Wikimedia Commons", "t": "Una vendedora de flores y su hija en Chichicastenango."}, {"n": "Ceremonia", "archivo": "h3", "credito": "© Tom Fortunato (CC BY 2.0) · Wikimedia Commons", "t": "Ceremonia maya en Iximché, Guatemala, en 2012."}]}
      ]
    },
    aztecas: {
      nombre: "Aztecas", color: "#d4553a", imperio: true,
      lista: [
        {"tema": "aldeas", "titulo": "Ciudades y viviendas", "texto": "Los aztecas, también llamados mexicas, construyeron su capital, Tenochtitlán, en una isla del lago Texcoco. En la ciudad había grandes templos y mercados donde se intercambiaban alimentos y otros productos.", "puntos": [{"n": "La isla", "t": "Tenochtitlán se levantaba en una isla. Hoy, en ese lugar, se encuentra la Ciudad de México.", "x": 1150, "y": 330, "lado": "der"}, {"n": "El mercado", "t": "Los mercados se llamaban tianguis. Allí podían cambiar un producto por otro o usar semillas de cacao como forma de pago.", "x": 1430, "y": 870}], "foto": true, "credito": "Foto: Gary Todd from Xinzheng, China (CC0), vía Wikimedia Commons"},
        { tema: "riego", titulo: "Cultivos y riego", imagen: "riego", clase: "screen--lamina screen--pintura",
          credito: "Foto: LBM1948 (CC BY-SA 4.0), vía Wikimedia Commons · Ilustración: a partir de un manual escolar",
          texto: "Los aztecas fueron muy buenos agricultores. Como vivían en una zona de lagos, para tener más lugar donde sembrar construían chinampas: islas artificiales hechas con troncos y varas, que rellenaban con capas de tierra fértil.<br><br>Para sujetarlas al fondo del lago y proteger los cultivos, plantaban árboles de raíces largas.<br><br>Allí cultivaban tomates, maíz, calabazas, cacao y porotos, entre otras plantas.",
          lamina: { src: "chinampas.webp", n: "Construcción de una chinampa", t: "Los árboles que sujetaban las chinampas se llaman ahuejotes. Tienen raíces y hojas alargadas, y son de la familia de los sauces." } },
        {"tema": "organizacion", "titulo": "Organización", "texto": "El imperio azteca estaba gobernado por un emperador llamado tlatoani. Algunas personas cultivaban, otras fabricaban objetos y otras comerciaban. Los pueblos que el imperio dominaba debían entregar alimentos y otros productos: los tributos.", "puntos": [{"n": "Gobernante", "t": "El tlatoani gobernaba el imperio y dirigía el ejército.", "x": 890, "y": 390, "lado": "der"}, {"n": "Taller y mercado", "t": "Los artesanos fabricaban objetos y los comerciantes los intercambiaban en los mercados.", "x": 1150, "y": 870, "lado": "der"}, {"n": "Entrega de productos", "t": "Los pueblos dominados debían entregar alimentos, objetos y otros materiales como tributo.", "x": 1640, "y": 560}], "foto": true, "credito": "Foto: Wolfgang Sauber (CC BY-SA 3.0), vía Wikimedia Commons"},
        { tema: "creencias", titulo: "Creencias religiosas", imagen: "creencias", clase: "screen--dioses", claro: true,
          credito: "Foto: Secretaría de Cultura Ciudad de… (CC BY 2.0), vía Wikimedia Commons · Dibujos: a partir de un manual de Editorial Puerto de Palos",
          texto: "Los aztecas eran muy religiosos. Creían en dioses del cielo y de la tierra, vinculados con la guerra y con la naturaleza.<br><br>Pensaban que los dioses hacían llover o salir el sol, y que los protegían en las batallas. Para mantenerlos contentos hacían sacrificios humanos.<br><br>Sus creencias e historias se registraban con símbolos en libros llamados códices, que solo sabían leer los sacerdotes y algunos nobles.",
          galeria: [
            { n: "Huitzilopochtli", archivo: "huitzilopochtli", entera: true, t: "Dios de la guerra y protector de Tenochtitlán. Era el más importante, porque creían que los había guiado hasta el lugar donde fundaron la ciudad." },
            { n: "Quetzalcóatl", archivo: "quetzalcoatl", entera: true, t: "Su nombre significa “serpiente emplumada”. Era el dios de la vida, la luz, la sabiduría, la fertilidad, el conocimiento y los vientos." },
            { n: "La serpiente emplumada", archivo: "serpiente-emplumada", entera: true, t: "A Quetzalcóatl también se lo representaba como una serpiente cubierta de plumas. Los mayas la llamaban Kukulkán: a la derecha, su cabeza tallada en piedra en Chichén Itzá." },
            { n: "Chalchiuhtlicue", archivo: "chalchiuhtlicue", entera: true, t: "Diosa de los lagos y de las corrientes de agua. Protegía los nacimientos y tenía un papel importante en los bautismos aztecas." }
          ] },
        {"tema": "saberes", "titulo": "Saberes y creaciones", "texto": "Los aztecas observaban el cielo y usaban calendarios. También registraban información con dibujos y signos en documentos llamados códices, que podían hacerse con papel amate o con pieles.", "puntos": [{"n": "Códice", "t": "Los códices eran documentos con dibujos y signos que servían para registrar información.", "x": 1110, "y": 360, "lado": "abajo"}, {"n": "Calendario", "t": "Los calendarios les permitían llevar la cuenta de los días.", "x": 1530, "y": 360, "lado": "abajo"}, {"n": "Cielo", "t": "Los aztecas desarrollaron conocimientos de astronomía, que es el estudio de los astros.", "x": 1320, "y": 760, "lado": "abajo"}], "foto": true, "credito": "Foto: Autor desconocido (dominio público), vía Wikimedia Commons"},
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "En el lugar donde estaba Tenochtitlán se encuentra hoy la Ciudad de México. Al mirar el mismo lugar en dos épocas, podés descubrir cuánto cambió el paisaje desde los tiempos en que la ciudad estaba rodeada por el lago.", "galeria": [{"n": "El Zócalo", "archivo": "h1", "credito": "© ProtoplasmaKid (CC BY-SA 4.0) · Wikimedia Commons", "t": "La gran plaza de la Ciudad de México está sobre el antiguo centro de Tenochtitlán."}, {"n": "Xochimilco", "archivo": "h2", "credito": "© Beatriz Ariadna Bonilla Pérez (CC BY-SA 4.0) · Wikimedia Commons", "t": "En los canales de Xochimilco todavía se pueden recorrer las chinampas en barcas llamadas trajineras."}, {"n": "Ciudad de México", "archivo": "h3", "credito": "© ProtoplasmaKid (CC BY-SA 4.0) · Wikimedia Commons", "t": "La bandera mexicana lleva el águila sobre el nopal, la señal que según el relato guió a los mexicas."}]}
      ]
    },
    incas: {
      nombre: "Incas", color: "#e8b84a", imperio: true,
      musica: { archivo: "assets/audio/pueblos/incas.mp3", nombre: "Machu Picchu, música andina por Inkuyo", volumen: 0.18 },
      lista: [
        {"tema": "aldeas", "titulo": "Ciudades y viviendas", "texto": "Cuzco era la capital del Imperio inca. En los Andes, los incas construyeron viviendas, templos y fortalezas. Tallaban las piedras con tanta precisión que podían encajarlas sin usar mezcla para unirlas. En la imagen ves Machu Picchu.", "puntos": [{"n": "Muro de piedra", "t": "Los incas tallaban cada piedra para que encajara con las demás.", "x": 1390, "y": 900}, {"n": "Construcciones", "t": "Usaban la piedra para levantar viviendas, templos y fortalezas.", "x": 760, "y": 790, "lado": "arriba"}], "foto": true, "credito": "Foto: mark goble from Calgary, Canada (CC BY 2.0), vía Wikimedia Commons"},
        {"tema": "riego", "titulo": "Cultivos y riego", "texto": "¿Cómo cultivaban en montañas tan empinadas? Los incas construían andenes, grandes escalones que dejaban superficies planas para sembrar. También hacían canales para llevar agua hasta las plantas.", "puntos": [{"n": "Andén", "t": "Cada escalón daba un espacio plano para cultivar en la ladera.", "x": 1560, "y": 320}, {"n": "Canal", "t": "Los canales llevaban agua hasta los cultivos.", "x": 1650, "y": 760}, {"n": "Plantas", "t": "Cultivaban papa, maíz y quinoa, según la altura y el clima de cada lugar.", "x": 880, "y": 560, "lado": "der"}], "foto": true, "credito": "Foto: gertrudis2010 (CC BY-SA 3.0), vía Wikimedia Commons"},
        {"tema": "organizacion", "titulo": "Organización", "texto": "El Inca gobernaba el imperio desde Cuzco. En distintas zonas, los curacas eran jefes locales. Muchas familias vivían en grupos llamados ayllus y trabajaban la tierra en comunidad.", "puntos": [{"n": "El Inca", "t": "Era el gobernante del imperio. Su cargo pasaba de una generación a otra dentro de su familia.", "x": 1420, "y": 390, "lado": "der"}, {"n": "El curaca", "t": "Era un jefe local que supervisaba la producción y reunía los tributos.", "x": 960, "y": 640, "lado": "der"}, {"n": "El ayllu", "t": "Era un grupo de familias emparentadas que trabajaban la tierra en comunidad.", "x": 1530, "y": 830}]},
        {"tema": "creencias", "titulo": "Creencias", "texto": "Los incas adoraban a varios dioses y miraban con respeto el Sol y las montañas de los Andes.", "puntos": [{"n": "Inti", "t": "Era el dios Sol, y se creía que el Inca era su hijo.", "x": 1400, "y": 260}, {"n": "Viracocha", "t": "Lo consideraban el creador de los seres humanos.", "x": 900, "y": 570, "lado": "der"}], "foto": true, "credito": "Foto: Rosario Nieto Chadwick (CC BY 3.0), vía Wikimedia Commons"},
        { tema: "viracocha", icono: "creencias", titulo: "El dios Viracocha", imagen: "creencias", clase: "screen--lamina", credito: "Foto: Rosario Nieto Chadwick (CC BY 3.0), vía Wikimedia Commons",
          texto: "Además de Inti, el dios Sol, los incas creían en Viracocha (o Wiracocha), el dios creador.<br><br>Se lo reconoce en la figura tallada en el Portal del Sol, en Tiahuanaco, una ciudad de la actual Bolivia que es todavía más antigua que los incas.<br><br>El portal está hecho de un solo bloque de piedra volcánica. Pesa más de 13 toneladas, mide unos 4 metros de largo y 2,75 de alto: ¡casi como dos chicos parados uno sobre los hombros del otro!",
          lamina: { src: "viracocha.webp", n: "Viracocha", t: "El dios creador, como aparece tallado en el Portal del Sol de Tiahuanaco (Bolivia)." } },
        {"tema": "saberes", "titulo": "Saberes y creaciones", "texto": "Los incas usaban quipus, cuerdas con nudos que les permitían registrar información y hacer cuentas. También crearon una gran red de caminos por la que corrían los chasquis, mensajeros que llevaban noticias de un lugar a otro.", "puntos": [{"n": "Quipu", "t": "Con cuerdas de distintos colores y nudos, podían registrar información y hacer cuentas.", "x": 902, "y": 730, "lado": "abajo", "ancho": 267}, {"n": "Camino", "t": "La red de caminos conectaba distintas regiones del imperio.", "x": 1192, "y": 730, "lado": "abajo", "ancho": 267}, {"n": "Chasqui", "t": "Los chasquis recorrían esos caminos a pie para llevar mensajes.", "x": 1482, "y": 730, "lado": "abajo", "ancho": 267}], "foto": true, "credito": "Fotos: bobistraveling (CC BY 2.0) · Ordzonhyd Rudyard Tarco Palomino (CC BY-SA 4.0) · Felipe Guamán Poma de Ayala (1616) (CC BY-SA 4.0), vía Wikimedia Commons"},
        {"tema": "hoy", "titulo": "Su vida hoy", "texto": "En Perú se sigue celebrando el Inti Raymi, una fiesta en homenaje al Sol. Durante la celebración hay procesiones y ofrendas para agradecer la energía que el Sol da a los seres vivos.", "galeria": [{"n": "La procesión", "archivo": "h1", "credito": "© McKay Savage from London, UK (CC BY 2.0) · Wikimedia Commons", "t": "Una fila de participantes baja hacia la fiesta, en Cuzco."}, {"n": "Sacsayhuamán", "archivo": "h2", "credito": "© McKay Savage from London, UK (CC BY 2.0) · Wikimedia Commons", "t": "La celebración se hace junto a los grandes muros de piedra de Sacsayhuamán."}, {"n": "Una fiesta en honor al Sol", "archivo": "h3", "credito": "© Presidencia de la República del… (CC BY 3.0) · Wikimedia Commons", "t": "Cientos de personas representan la antigua ceremonia inca."}]}
      ]
    }
  };

  Object.assign(SECCIONES, window.POBLAMIENTO || {});   /* 1A y 1B del poblamiento (js/poblamiento.js) */

  var W = 1920, ALTO = 1080;

  function limitar(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function cartel(i, n, t, x, y, img, color, ancho) {
    return '<div class="sec__cartel' + (img ? " sec__cartel--foto" : "") + '" id="' + i + '" role="tooltip" style="left:' + x + 'px;top:' + y + 'px' + (ancho ? ";width:" + ancho + "px" : "") + (color ? ";--pc:" + color : "") + '">' +
      '<div><h4>' + n + '</h4><p>' + t + '</p>' + (img ? '<img src="' + img + '" alt="">' : "") + '</div></div>';
  }

  function punto(i, n, x, y, sonido, color) {
    return '<button type="button" class="sec__punto' + (color ? " sec__punto--claro" : "") + '"' + (sonido ? ' data-sonido="' + sonido + '"' : "") + ' style="left:' + x + 'px;top:' + y + 'px' + (color ? ";--pc:" + color : "") + '" aria-label="' + n +
      '" aria-describedby="' + i + '" aria-expanded="false"><span></span></button>';
  }

  /* puntos sobre la foto, con su cartel y la línea que los une */
  function interactiva(base, puntos) {
    var lineas = "", cosas = "";
    puntos.forEach(function (p, k) {
      var izq = p.lado ? p.lado === "izq" : p.x > 960, x = izq ? p.x - 470 : p.x + 170, y = limitar(p.y - 150, 130, 800);
      var x2 = izq ? x + 300 : x, y2 = y + 90, vertical = p.lado === "abajo" || p.lado === "arriba";
      if (vertical) {
        x = p.ancho ? p.x - p.ancho / 2 : limitar(p.x - 150, 750, 1430);   /* con "ancho", el cartel mide lo mismo que su foto */
        y = p.lado === "abajo" ? p.y + 45 : p.y - 250;
        x2 = p.x; y2 = p.lado === "abajo" ? y : y + 160;
      }
      if (p.cx !== undefined) { x = p.cx; y = p.cy; x2 = p.lx; y2 = p.ly; }   /* cartel en un lugar fijo */
      lineas += '<line data-k="' + k + '"' + (p.color ? ' style="--pc:' + p.color + '"' : "") + ' x1="' + p.x + '" y1="' + p.y + '" x2="' + x2 + '" y2="' + y2 + '"/>';
      cosas += punto(base + k, p.n, p.x, p.y, p.sonido, p.color) + cartel(base + k, p.n, p.t, x, y, p.img, p.color, p.ancho);
    });
    return '<svg class="sec__lineas" viewBox="0 0 ' + W + ' ' + ALTO + '" aria-hidden="true">' + lineas + '</svg>' + cosas;
  }

  /* "Su vida hoy": las fotos de a una, a la derecha, con flechas; debajo se despliega su texto */
  function galeria(carpeta, fotos) {
    var pasos = fotos.map(function (f, k) {
      return '<figure class="carro__paso' + (k ? "" : " visible") + '"><div class="carro__foto' + (f.entera ? " carro__foto--entera" : "") + '"><span>' + f.archivo + '</span>' +
        '<img src="' + carpeta + f.archivo + '.jpg" alt="' + f.n + '" onerror="this.remove()">' +
        (f.credito ? '<small>' + f.credito + '</small>' : "") + '</div>' +
        '<figcaption class="carro__texto"><div><h4>' + f.n + '</h4><p>' + f.t + '</p></div></figcaption></figure>';
    }).join("");
    function lado(clase, dir, nombre, puntos) {
      return '<button type="button" class="carro__flecha ' + clase + '" data-paso="' + dir + '" aria-label="' + nombre + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="' + puntos + '"/></svg></button>';
    }
    return '<div class="carro" aria-live="polite">' + pasos +
      lado("carro__flecha--ant", -1, "Foto anterior", "15,4 7,12 15,20") +
      lado("carro__flecha--sig", 1, "Foto siguiente", "9,4 17,12 9,20") +
      '<div class="carro__puntos" aria-hidden="true">' + fotos.map(function (f, k) { return '<i' + (k ? "" : ' class="on"') + '></i>'; }).join("") + '</div></div>';
  }

  /* cuadro comparativo: una columna por grupo y una fila por pregunta */
  function tablaHtml(t) {
    return '<table class="sec__tabla"><thead><tr><td></td>' + t.cols.map(function (c) { return '<th scope="col">' + c[0] + '<small>' + c[1] + '</small></th>'; }).join("") + '</tr></thead><tbody>' +
      t.filas.map(function (f, i) {
        return '<tr style="--i:' + i + '"><th scope="row">' + f[0] + '</th>' + f.slice(1).map(function (x) { return '<td>' + x + '</td>'; }).join("") + '</tr>';
      }).join("") + '</tbody></table>';
  }

  function flecha(clase, destino, etiqueta, d) {
    return '<button type="button" class="sec__flecha ' + clase + '" data-fade="' + destino + '" aria-label="' + etiqueta + '">' +
      '<svg viewBox="0 0 48 62" aria-hidden="true"><path d="' + d + '"/></svg></button>';
  }

  /* botón de "Su vida hoy" que lleva al menú del pueblo o imperio que sigue (después del último, el primero) */
  function otro(id) {
    var imperio = !!SECCIONES[id].imperio;
    var grupo = Object.keys(SECCIONES).filter(function (k) { return !!SECCIONES[k].imperio === imperio; });
    var sig = grupo[(grupo.indexOf(id) + 1) % grupo.length], texto = imperio ? "SIGUIENTE IMPERIO" : "SIGUIENTE PUEBLO";
    return '<button type="button" class="fm__nav sec__otro" data-fade="' + (imperio ? "i-" : "p-") + sig + '" aria-label="' +
      texto.charAt(0) + texto.slice(1).toLowerCase() + ': ' + SECCIONES[sig].nombre + '">' +
      '<svg viewBox="0 0 300 32" aria-hidden="true"><path class="fm__caja" d="M8.5 1.25H291.5L298.75 8.5V23.5L291.5 30.75H8.5L1.25 23.5V8.5Z"/>' +
      '<polyline class="fm__flecha" points="272,10 279,16 272,22"/><text x="138" y="22.5" text-anchor="middle">' + texto + '</text></svg></button>';
  }

  var stage = document.getElementById("stage");
  Object.keys(SECCIONES).forEach(function (id) {
    var p = SECCIONES[id], menu = p.menu || (p.imperio ? "i-" : "p-") + id, carpeta = p.carpeta || "assets/img/secciones/" + id + "/";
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
      s.className = "screen screen--seccion" + (sec.escena ? " screen--marco" : "") + (p.nivel ? " screen--poblamiento" : "") + (sec.clase ? " " + sec.clase : "");
      if (sec.candado) s.dataset.candado = "1";         /* la flecha se habilita al abrir todos los puntos */
      if (sec.uno) s.dataset.uno = "1";                /* un solo cartel abierto a la vez */
      s.dataset.screen = ids[k];
      s.dataset.group = "ficha";                       /* misma música que los menús */
      s.dataset.nivel = p.nivel || (p.imperio ? "imperios" : "sur");   /* para las monedas */
      s.style.setProperty("--pc", p.color);
      var icono = "url(assets/icons/temas/" + (sec.icono || sec.tema) + ".svg?v=3)";
      var nombres = (sec.puntos || []).length ? interactiva(base, sec.puntos) : "";
      s.innerHTML =
        '<div class="sec__escena"><div class="sec__fondo" data-fondo="' +
          (sec.imagen ? carpeta + sec.imagen + ".jpg" : sec.foto ? carpeta + sec.tema + ".jpg" : p.fondo || "assets/img/menus/" + id + ".jpg") + '"></div></div>' +
        '<div class="sec__velo' + (sec.galeria && !sec.claro ? " sec__velo--galeria" : "") + '"></div>' +
        (sec.escena ? '<div class="sec__escena">' + sec.escena + '</div>' : "") +
        '<div class="sec__escena sec__escena--puntos">' + nombres + '</div>' +
        '<div class="sec">' +
          '<h2 class="sec__pueblo">' + p.nombre + '</h2>' +
          '<span class="sec__icono" aria-hidden="true"><span style="-webkit-mask-image:' + icono + ';mask-image:' + icono + '"></span></span>' +
          '<div class="sec__bloque"><h3 class="sec__titulo">' + sec.titulo + '</h3>' +
          '<p class="sec__texto">' + sec.texto + '</p></div>' +
          (sec.galeria ? galeria(carpeta, sec.galeria) : "") +
          (sec.tabla ? tablaHtml(sec.tabla) : "") +
          (sec.piramide ? '<ol class="sec__piramide">' + sec.piramide.map(function (e, q) { return '<li style="--i:' + q + '"><h4>' + e.n + '</h4><p>' + e.t + '</p></li>'; }).join("") + '</ol>' : "") +
          (sec.lamina ? '<figure class="sec__lamina"><span class="sec__marco"><img src="' + carpeta + sec.lamina.src + '" alt="' + sec.lamina.n + '"></span><figcaption><h4>' + sec.lamina.n + '</h4><p>' + sec.lamina.t + '</p></figcaption></figure>' : "") +
          (sec.credito ? '<small class="sec__credito">' + sec.credito + '</small>' : "") +
          (sec.tema === "hoy" ? otro(id) : "") +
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

  /* ---------- carteles: se abren y se cierran solo con un clic (o toque, o Enter) ---------- */
  function abrir(b, si) {
    var escena = b.parentNode, i = b.getAttribute("aria-describedby");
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
    b.addEventListener("click", function () {
      var si = !b.classList.contains("fijo");
      var pantalla = b.closest(".screen");
      if (si && pantalla.dataset.uno) Array.prototype.forEach.call(pantalla.querySelectorAll(".sec__punto.fijo"), function (o) { fijar(o, false); });
      fijar(b, si);
      if (pantalla.dataset.candado) {
        b.dataset.leido = "1";
        var faltan = pantalla.querySelectorAll(".sec__punto:not([data-leido])").length;
        if (!faltan) pantalla.classList.add("abierta");
      }
      if (b.dataset.sonido) tocar(si ? b.dataset.sonido : null);
    });
  });

  /* ejemplos de instrumentos: suena uno a la vez y respeta el botón de silencio */
  var instrumento = null;
  function tocar(nombre) {
    if (instrumento) instrumento.pause();
    instrumento = null;
    var mudo = document.getElementById("ui-mute");
    if (!nombre || (mudo && mudo.getAttribute("aria-pressed") === "true")) return;
    instrumento = new Audio("assets/audio/sfx/" + nombre + ".mp3");
    instrumento.play().catch(function () {});
  }
  document.getElementById("ui-mute").addEventListener("click", function () { tocar(null); });

  /* carrusel de fotos */
  function mostrar(carro, n) {
    var pasos = carro.querySelectorAll(".carro__paso"), puntos = carro.querySelectorAll(".carro__puntos i");
    n = (n + pasos.length) % pasos.length;
    Array.prototype.forEach.call(pasos, function (p, k) { p.classList.toggle("visible", k === n); });
    Array.prototype.forEach.call(puntos, function (p, k) { p.classList.toggle("on", k === n); });
  }
  document.addEventListener("click", function (e) {
    var f = e.target.closest(".carro__flecha");
    if (!f) return;
    var carro = f.parentNode, pasos = Array.prototype.slice.call(carro.querySelectorAll(".carro__paso"));
    mostrar(carro, pasos.indexOf(carro.querySelector(".carro__paso.visible")) + Number(f.dataset.paso));
  });

  /* al salir de una sección, todo vuelve a quedar cerrado */
  Array.prototype.forEach.call(document.querySelectorAll(".screen--seccion"), function (s) {
    var estaba = false;
    new MutationObserver(function () {
      var esta = s.classList.contains("is-active");
      if (estaba && !esta) {
        Array.prototype.forEach.call(s.querySelectorAll(".sec__punto"), function (b) { fijar(b, false); });
        tocar(null);
      }
      if (estaba && !esta && s.querySelector(".carro")) mostrar(s.querySelector(".carro"), 0);   /* vuelve a la primera foto */
      estaba = esta;
    }).observe(s, { attributes: true, attributeFilter: ["class"] });
  });
})();
