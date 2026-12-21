# Pruebas de punta a punta (navegadores de escritorio con perfil de móvil)

Generado: 2026-12-21T12:37:05.546Z · `node tests/e2e/run.mjs`

**144 de 144 comprobaciones superadas.** Chromium emula un Pixel 7 (motor de Chrome para Android); WebKit emula un iPhone 13 (motor de Safari). No sustituyen a los móviles reales.

| Recorrido | Comprobación | Resultado | Detalle |
|---|---|---|---|
| Chromium · La profe | Las frases de la profe vienen con la app (índice y audio de cada una) | ✅ | {"n":169,"faltan":[],"v":"b75af729"} |
| Chromium · La profe | Sin nombre no habla aunque se toque; al escribirlo se presenta y explica la portada; hay botón 🗣️ para repetir | ✅ | ["hola_primera","guia_home"] |
| Chromium · La profe | Al poner otro nombre vuelve a presentarse; con el mismo nombre no | ✅ | {"same":0,"said":["hola_primera","hola_primera"]} |
| Chromium · La profe | Nunca suenan dos frases a la vez, aunque una tarde más en cargar (la importante corta a la otra) | ✅ | {"a":"fin_3","b":"fin_3","c":null,"d":"fin_3","maxAt":1,"said":["fin_3","fin_3","guia_home","fin_3"]} |
| Chromium · La profe | Se puede apagar (se guarda y desaparece el botón) y al encenderla saluda | ✅ | {"on":false,"meta":{"on":false},"fab":false,"btn":"🔇 Profe: no","back":true} |
| Chromium · La profe | «Te espero»: la profe prepara («coge el saxo»), dice qué nota buscar cuando se equivoca y, mientras habla, no se confunde con el saxo | ✅ | {"prep":true,"listening":true,"speaking":true,"pos":0,"cur":"mal_Mi","name":"Mi","said":["fin_3","voz_activada","prep_saxo","mal_Mi"]} |
| Chromium · La profe | Al acabar felicita según las estrellas, le da un consejo con lo medido (notas altas → no morder) y celebra su primera estrella | ✅ | {"n":51,"state":"done","stars":3,"said":["mal_Mi","mitad","fin_3b","nota_alta_saxo","hito_primera"]} |
| Chromium · La profe | Las frases con su nombre las da el ordenador de casa con la clave, se guardan en la tablet y solo se usan si el nombre coincide (Lucía = Lucia) | ✅ | {"r":{"ok":true,"nuevo":true,"n":2},"named":true,"ok":true,"src":"blob:hola_manana","other":false,"stored":true} |
| Chromium · La profe | Afinador: la profe dice el consejo (más alta, más baja, afinado) | ✅ | ["guia_afinador","afin_ok"] |
| Chromium · La profe | En todo el recorrido (presentación, atril, felicitación, afinador…) nunca sonaron dos frases a la vez | ✅ | máximo a la vez: 1 [] |
| Chromium · La profe | Sin errores de JavaScript | ✅ |  |
| Chromium · Corchi escucha | Carga el reconocedor dentro del navegador y escucha en la portada (con permiso de micrófono); no abre el micrófono antes de estar listo | ✅ | {"antes":{"st":"cargando","mic":false,"heard":"","screen":"home"},"ahora":{"st":"escucha","mic":true,"heard":"","screen":"home"},"cargaMs":628} |
| Chromium · Corchi escucha | Oye por el micrófono «Corchi, ¿cómo afino el saxo?», contesta cómo hacerlo y hace brillar el botón | ✅ | {"st":"atento","mic":true,"heard":"corcho cómo afina saxo","screen":"home","brilla":true,"boton":"atento"} |
| Chromium · Corchi escucha | Si después dice «vamos» (sin repetir su nombre), la lleva al afinador; allí suelta el micrófono para el saxo | ✅ | {"st":"off","mic":false,"heard":"vamos","screen":"afinador"} |
| Chromium · Corchi escucha | Al volver a un menú vuelve a escuchar | ✅ | {"st":"escucha","mic":true,"heard":"vamos","screen":"home"} |
| Chromium · Corchi escucha | No se activa si no la llaman; «gracias», «¿cómo lo he hecho?», «calla» (corta lo que dice) y «¿dónde están mis canciones?» | ✅ | {"mama":null,"gracias":"gracias","hice":"comolohice","vamosSinOferta":"llevame","calla":"callar","mias":"mias","brillaMias":true,"said":["corchi_gracias","corchi_nohice","corchi_no_entiendo","guia_home","corchi_vale","r_mias"]} |
| Chromium · Corchi escucha | «Para mayores» enseña lo que le dijeron a Corchi y qué entendió (marca lo que no; nunca lo que no iba para ella), se guarda en la tablet y se puede borrar | ✅ | {"summary":"Lo que le han dicho a Corchi: 8 veces, entendió 7","items":["«Corchi … papá …» → ❓ no lo entendió","«Corchi dónde están mis canciones» → sus canciones","«Corchi calla» → que se calle","«Corchi vamos» → «vamos» (ir allí)","«Corchi cómo lo he hecho» → cómo le ha salido","«Corchi gracias» → gracias","«vamos» → «vamos» (ir allí)","«Corchi cómo afina saxo» → afinar"],"no":1,"saved":8,"borrado":{"list":false,"saved":0,"mem":0}} |
| Chromium · Corchi escucha | Se puede apagar en «Para mayores»: suelta el micrófono y se guarda | ✅ | {"st":"off","mic":false,"heard":"","screen":"home","on":false,"meta":{"on":false},"fab":"off"} |
| Chromium · Corchi escucha | Sin errores de JavaScript | ✅ |  |
| Chromium · Sincronía | Cada golpe del intérprete perfecto cae en su pulso (desvío constante = latencia interna del bucle de prueba) | ✅ | 16 golpes, desvío medio 20.3 ms, dispersión 0.9 ms |
| Chromium · Sincronía | Sin errores de JavaScript | ✅ |  |
| Chromium · De película | Portada con Ensayar, Crear una canción y Mis canciones | ✅ |  |
| Chromium · De película | Canción de ejemplo editable creada al primer uso, con saxofón | ✅ | Canción de ejemplo 🎷, 53.5 s de saxo |
| Chromium · De película | Preescucha de la base con un toque | ✅ |  |
| Chromium · De película | Más lento baja el tempo sin cambiar el tono (secuenciado) | ✅ | Compases 1–4 · 🐢 Más lento |
| Chromium · De película | Ensaya 4 compases en bucle con cuenta de entrada | ✅ | {"playing":true,"bpm":57,"loop":{"start":0,"end":4},"countIn":true} |
| Chromium · De película | Cambio de velocidad en marcha aplicado en el compás siguiente | ✅ |  |
| Chromium · De película | Prueba de micro completada y procesado real consultado | ✅ | eco=false ruido=false ganancia=false sr=44100 |
| Chromium · De película | Sugiere auriculares y permite escuchar una prueba | ✅ |  |
| Chromium · De película | Escucharme graba una vuelta (cuenta de entrada fuera) | ✅ | {"startSec":-0.3,"dur":17.187479166666666,"bpm":57,"loop":{"start":0,"end":4},"sr":48000} |
| Chromium · De película | Se escucha la toma con la base | ✅ |  |
| Chromium · De película | Usar en mi canción conserva toma, base, velocidad y punto de inicio | ✅ | {"bpm":57,"style":"pelicula","tracks":1,"start":-0.3,"bars":8} |
| Chromium · De película | Añadir coros entra en el siguiente compás | ✅ | {"bar":2,"part":"coros","on":true} siguiente=2 |
| Chromium · De película | Otro ritmo entra en el siguiente compás | ✅ | {"bar":2,"rhythm":1} |
| Chromium · De película | Canta encima: pista de voz separada | ✅ |  |
| Chromium · De película | Probar otra versión conserva la toma anterior | ✅ | Versión 1 / Versión 2 |
| Chromium · De película | Deshacer vuelve a la versión anterior | ✅ |  |
| Chromium · De película | Rehacer | ✅ |  |
| Chromium · De película | Mejorar sonido: compara original/mejorado y conserva el original | ✅ | filtro de graves 100 Hz, reducción de ruido 100 % (contraste 42 dB) |
| Chromium · De película | Descarga un único WAV estéreo reproducible y sin saturar | ✅ | Mi primera prueba.wav, 41.6 s, pico -3.2 dBFS (antes de ajustar: -3.2) |
| Chromium · De película | Tras recargar, la canción sigue en Mis canciones | ✅ | Mi primera prueba / Canción de ejemplo 🎷 |
| Chromium · De película | Continúa el proyecto: pistas, versiones, tomas originales y capas | ✅ | {"tracks":2,"takes":2,"audio":824999,"coros":true} |
| Chromium · De película | Sin errores de JavaScript | ✅ |  |
| Chromium · Partituras | Repertorio grande con canciones de estilo actual | ✅ | 40 canciones, 13 de estilo actual |
| Chromium · Partituras | Partitura para saxo alto: todas las notas con su nombre, escritas 9 semitonos por encima de lo que suena, en tono fácil y en su registro | ✅ | {"drawn":49,"parsed":49,"names":49,"plus9":true,"key":"G","sounds":"Bb","lo":62,"hi":88,"keyTxt":"🎷 Escrita para saxofón alto · en tu saxo, Sol mayor"} |
| Chromium · Partituras | Digitaciones de saxofón de las notas de la canción | ✅ | Re · Fa♯ · Sol · La · Si · Do · Re agudo · Mi agudo · Fa♯ agudo · Sol agudo · La agudo · Si agudo · Do agudo · Re agudo · Mi agudo |
| Chromium · Partituras | Suena con base y melodía guía, y la nota que suena se marca en la partitura | ✅ | {"playing":true,"parts":["piano","chelo","cuerdas","ritmo","guia"],"bpm":66,"meter":4} |
| Chromium · Partituras | Más lento también en las partituras | ✅ |  |
| Chromium · Partituras | Tocar una línea la elige para repetirla | ✅ | {"start":2,"end":4} |
| Chromium · Partituras | Grabarse con la partitura a la vista | ✅ |  |
| Chromium · Partituras | Usar en mi canción conserva la canción, sus acordes y su melodía (apagada) | ✅ | {"title":"Canon de Pachelbel (tema)","piece":"canon","bars":13,"guia":false,"melody":true,"tracks":1} |
| Chromium · Partituras | Afinador del saxofón: dice la nota que oye, con notas de referencia y su digitación | ✅ | {"title":"🎯 Afinar el saxofón","note":"Do♯","refs":5,"fing":true} |
| Chromium · Partituras | Escribir mi melodía en notas de saxo: partitura al momento, acordes automáticos, se guarda sin cambiar de tono y se puede tocar | ✅ | {"edDrawn":7,"n":1,"title":"Mi canción del cole","notes":7,"for":"saxo","key":"Eb","shown":"C","screen":"pieza","chords":2} |
| Chromium · Partituras | Mis melodías siguen ahí tras cerrar y abrir | ✅ |  |
| Chromium · Partituras | Sin errores de JavaScript | ✅ |  |
| Chromium · Sacar la partitura | Explica cómo traer una canción de Spotify o YouTube Music y que nada sale del móvil | ✅ |  |
| Chromium · Sacar la partitura | Abre un archivo de audio y deja elegir el trozo | ✅ | {"step":"trim","len":12,"mode":"mix"} |
| Chromium · Sacar la partitura | Saca la melodía, la pasa a una tonalidad fácil y la abre en el editor con aviso de borrador | ✅ | 18 s · 14/14 notas iguales · 14 notas · C · 100 bpm · de Do mayor a Mi♭ mayor |
| Chromium · Sacar la partitura | Tocar una nota de la partitura la elige; el teclado y la duración la cambian | ✅ | elegida 2 · {"midi":79,"d":1} → {"midi":60,"d":2} |
| Chromium · Sacar la partitura | Borrar una nota y mover las rayas de compás | ✅ | 14 → 13 notas · primera: {"midi":null,"d":1} |
| Chromium · Sacar la partitura | Se guarda en Mis melodías con acordes y se puede tocar | ✅ | {"n":1,"title":"Estrellita sacada","origin":"Sacada de una canción · solo en este móvil","from":true,"chords":4} |
| Chromium · Sacar la partitura | Cantarla con el micro: graba, deja elegir el trozo y saca notas | ✅ | {"mode":"solo","len":9,"screen":"editor","notes":8} |
| Chromium · Sacar la partitura | Cantarla encima: suena el trozo, se graba la voz y se saca como voz sola | ✅ | {"kind":"encima","mode":"solo","len":13} |
| Chromium · Sacar la partitura | Sin errores de JavaScript | ✅ |  |
| Chromium · Compartir desde Spotify o YouTube Music | El manifiesto se ofrece para «Compartir» en Android (title, text y url) | ✅ | {"title":"st","text":"sx","url":"su"} |
| Chromium · Compartir desde Spotify o YouTube Music | Al compartir sin el ordenador conectado: nombre y artista, «Conectar y sacar la partitura» primero y, aparte, cantarla mientras suena | ✅ | {"screen":"sacar","search":"","name":"🎵FlowersMiley Cyrus","pair":"✔ Conectar y sacar la partitura","href":"https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba","target":"_blank","first":"🎤O cántala tú mientras suenaEscúchala en Spotify con auriculares y canta aquí.","pend":"https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba"} |
| Chromium · Compartir desde Spotify o YouTube Music | Se canta mientras suena y la partitura sale con el nombre de la canción | ✅ | {"screen":"editor","title":"Flowers","song":{"title":"Flowers","artist":"Miley Cyrus","url":"https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba","service":"spotify"},"left":null} |
| Chromium · Compartir desde Spotify o YouTube Music | Guardada en Mis melodías con «Escuchar la original en Spotify» | ✅ | {"title":"Flowers","a":"https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba","txt":"🎧 Escuchar la original en Spotify"} |
| Chromium · Compartir desde Spotify o YouTube Music | Pegar un enlace de YouTube Music lo reconoce y pide conectar el ordenador de casa para sacar su partitura | ✅ | {"sg":{"url":"https://music.youtube.com/watch?v=prueba123","service":"ytmusic","title":"","artist":""},"pair":true,"href":"https://music.youtube.com/watch?v=prueba123","btn":"▶ Abrirla en YouTube Music para cantarla encima"} |
| Chromium · Compartir desde Spotify o YouTube Music | Casilla para pegar a mano: avisa con enlaces que no valen y acepta uno de Spotify | ✅ | {"err":"Ese enlace no es de Spotify ni de YouTub","good":{"url":"https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba","service":"spotify","title":"Hijo de la luna","artist":"Mecano"},"bad":"No he reconocido esa canción. "} |
| Chromium · Compartir desde Spotify o YouTube Music | Sin errores de JavaScript | ✅ |  |
| Chromium · El ordenador de casa | El QR del ordenador empareja el móvil y la clave desaparece de la barra de direcciones | ✅ | {"hash":"","u":"http://127.0.0.1:41995"} |
| Chromium · El ordenador de casa | Al compartir, el ordenador de casa empieza solo (sin tocar nada ni abrir YouTube), coge el trozo donde más se canta y abre la partitura ya guardada | ✅ | {"start":40,"len":30,"saved":1,"toast":"✨ ¡Lista! He escrito «Flowers». ¡A tocarla!","sent":{"url":"https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba","titulo":"Flowers","artista":"Miley Cyrus"}} |
| Chromium · El ordenador de casa | Escribe la partitura con las notas del ordenador, el nombre y el enlace de la canción | ✅ | 14/14 notas · 100 bpm · Eb · desde 40 s |
| Chromium · El ordenador de casa | Si la clave no vale pide volver a conectar; si el ordenador está apagado lo dice y deja reintentar | ✅ | El ordenador de casa no reconoce este móvil. Vuelv / El ordenador de casa no responde. Puede que esté apagado o d |
| Chromium · El ordenador de casa | Desconectar y conectar pegando el código: sigue sola con la canción que esperaba | ✅ | {"gone":null,"badCode":"Ese código no vale. Cópialo ot","sent":"https://open.spotify.com/track/0yLdNVWF3Srea0uzk55zFn?si=prueba"} |
| Chromium · El ordenador de casa | Con un enlace de YouTube esperando, conectar con el QR saca su partitura sin más pasos (app recién abierta o ya abierta) | ✅ | {"screen":"pieza","hash":"","sentQr":"https://www.youtube.com/watch?v=AbCdEfGhIjK","qr2":true,"sent2":"https://youtu.be/ZyXwVuTsRqP"} |
| Chromium · El ordenador de casa | Sin errores de JavaScript | ✅ |  |
| Chromium · Buscador | La búsqueda de la portada abre Tocar canciones con el cursor en el buscador | ✅ |  |
| Chromium · Buscador | Busca mientras escribe, sin cerrar el teclado, y pone primero lo que empieza igual | ✅ | Estrellita, ¿dónde estás? / Estrellita con ritmo (ta-ta) |
| Chromium · Buscador | Encuentra sin tildes ni mayúsculas y por el nombre original | ✅ | Campanero (Martinillo) |
| Chromium · Buscador | Si no está, lo dice y ofrece buscarla en YouTube u otras formas de sacarle la partitura | ✅ | {"txt":"No tengo «cancion que no existe zzq» todavía.","sacar":true,"web":"🔎 Buscar «cancion que no existe zzq» en YouTube Music"} |
| Chromium · Buscador | Borrar la búsqueda vuelve a la lista completa | ✅ | {"n":40,"chips":true,"q":""} |
| Chromium · Buscador | Sin conectar, «Buscar en YouTube» pide conectar el ordenador y luego busca solo | ✅ | ✔ Conectar y buscarla |
| Chromium · Buscador | Con el ordenador de casa busca la canción en YouTube | ✅ | Mi canción favorita / Mi canción favorita · letra |
| Chromium · Buscador | Los resultados salen con portada y artista, como en YouTube Music | ✅ | {"src":"https://lh3.googleusercontent.com/prueba=w120-h120","ref":"no-referrer","artist":"Artista de prueba · 3:35"} |
| Chromium · Buscador | Al elegir una, espera con Corchi y la partitura sale sola: guardada en Mis canciones y abierta para tocar (sin elegir trozo ni pasar por el editor) | ✅ | {"sent":{"url":"https://www.youtube.com/watch?v=AbCdEfGhIjK","titulo":"Mi canción favorita","artista":"Artista de prueba"},"title":"Mi canción favorita","id":"mine-mmxx9bnpao5xlge","start":40,"artist":"Artista de prueba","retrim":true} |
| Chromium · Buscador | Guarda con la pieza el trozo de la grabación (la original y sin voz) en el tono de la partitura y con sus golpes reales | ✅ | {"beats":17,"audio":"yt_AbCdEfGhIjK","semis":0,"clip":{"start":37.6,"dur":13},"bpm":100,"mix":208044,"inst":286694,"reqs":[{"key":"yt_AbCdEfGhIjK","tipo":"mix","inicio":"37.6","dur":"13","semitonos":"0"},{"key":"yt_AbCdEfGhIjK","tipo":"inst","inicio":"37.6","dur":"13","semitonos":"0"}]} |
| Chromium · Buscador | En el atril elige qué suena; «Sin voz» en «Lento» suena la grabación sin voz al 75 % sin cambiar el tono y la partitura avanza con ella | ✅ | {"srcs":["mix*","inst","base"],"used":286694,"s1":{"t":2.499223,"idx":0,"rate":0.75,"pitch":true},"s2":{"t":4.389983,"idx":3},"adv":1.89} |
| Chromium · Buscador | «La canción» a velocidad normal: suena entera con la partitura y al acabar sale la fiesta | ✅ | {"state":"done","el":null,"prog":"100%"} |
| Chromium · Buscador | Al volver, la búsqueda sigue ahí y marca la que ya tiene | ✅ | {"have":"✓ Ya la tienes"} |
| Chromium · Buscador | Si ya la tiene, la abre al momento (no la vuelve a sacar ni la repite) | ✅ | {"id":"mine-mmxx9bnpao5xlge","n":1} |
| Chromium · Buscador | Una canción de antes (sin la grabación) ofrece «Con la canción de verdad» y se rehace en su sitio, sin repetirse | ✅ | {"id":"mine-mmxx9bnpao5xlge","n":1,"audio":true,"link":false} |
| Chromium · Buscador | Partitura «Completa» o «Más fácil»: la fácil quita las semicorcheas, dura lo mismo (sigue a la grabación) y se recuerda con la canción | ✅ | {"v0":{"btns":["completa*:38 notas","facil:26 notas"],"n":38,"total":15.75},"v1":{"easy":true,"n":26,"total":15.75,"short":0,"sel":"facil","saved":"facil","full":38,"id":"mine-mmxx9bnpao5xlge"}} |
| Chromium · Buscador | En el atril sale la versión elegida; con la canción llega al final con la fácil; y se puede volver a la completa | ✅ | {"av":["completa","facil*"],"endE":{"state":"done","prog":"100%","easy":true},"backV":{"easy":false,"n":38,"saved":"completa"}} |
| Chromium · Buscador | Con la guitarra, la canción va en un tono fácil de guitarra; si hay que moverla (±4 como mucho), pide al ordenador de casa la grabación movida y el atril suena con ella | ✅ | {"move":-3,"semis":0,"key":"C","txt":"🎸 Escrita para guitarra · en Do mayor · la canción suena 3 semitonos más grave para que sea fácil","gAsk":["inst:-3","mix:-3"],"gAt":{"semis":-3,"has":true}} |
| Chromium · Buscador | «Otro trozo» vuelve a la canción, deja elegir dónde empieza y cambia esa misma partitura | ✅ | {"st0":40,"id":"mine-mmxx9bnpao5xlge","n":1,"start":0} |
| Chromium · Buscador | Escribiendo, busca sola al dejar de escribir: una sola búsqueda y sin tocar ningún botón | ✅ | {"busquedas":1,"q":"Canción para luego"} |
| Chromium · Buscador | Si se va a tocar otra cosa mientras espera, la canción se guarda sola en Mis canciones y avisa | ✅ | {"screen":"home","toast":"✨ «Canción para luego» ya está en Mis canciones"} |
| Chromium · Buscador | Sin errores de JavaScript | ✅ |  |
| Chromium · Tablet y atril | Portada para ella: la saluda por su nombre (guardado), con Corchi, fondo de dibujos y tres tarjetas | ✅ | {"h1":"¡Hola, Lucía!","tiles":3,"bg":true,"mascot":true} |
| Chromium · Tablet y atril | Lista de canciones en dos columnas en la tablet, con la dificultad en palabras | ✅ | {"two":true,"words":"Fácil"} |
| Chromium · Tablet y atril | Atril: partitura entera, grande (2 compases por línea), con un color por nota; al lado, la primera nota y su digitación | ✅ | {"drawn":55,"parsed":55,"colored":52,"notes":52,"lines":8,"side":"Mi agudo","firstName":"Mi","fing":true,"staffH":68.95437622070312} |
| Chromium · Tablet y atril | Sin internet y sin sonidos guardados, «Con música» avisa con un mensaje claro y vuelve a la elección (no se queda parado) | ✅ | {"state":"ready","ov":true,"playing":false} |
| Chromium · Tablet y atril | «Con música»: tras la cuenta suena la canción, la burbuja avanza nota a nota y la línea siguiente sube sola (sin tocar la pantalla) | ✅ | {"i0":0,"idx":13,"bubble":true,"scroll":218,"side":"Fa agudo","ov":true,"playing":true} |
| Chromium · Tablet y atril | «Te espero»: con una nota equivocada no avanza y le dice cuál ha tocado y cuál busca; el aviso del micro habla de la tablet | ✅ | {"pos":0,"status":"Esa es Fa. Busca Mi 🎷","micTxt":"🎤Vamos a usar el micrófono\n        Así podrás escucharte. Lo que grabes se queda solo en "} |
| Chromium · Tablet y atril | «Te espero»: tocando cada nota (una octava más alta también vale) llega al final, celebra con estrellas y las guarda | ✅ | {"n":51,"sec":15.8,"state":"done","stars":3,"on":3,"saved":3,"done":51,"title":"¡Perfecta, Lucía!"} |
| Chromium · Tablet y atril | Las estrellas ganadas salen en la lista de canciones | ✅ | ★★★ |
| Chromium · Tablet y atril | App instalada o tablet: guarda todos los sonidos para tocar sin internet (y la segunda vez no descarga nada) | ✅ | {"total":227,"saved":396,"failed":0,"again":0,"sax":true,"perc":true} |
| Chromium · Tablet y atril | Sin errores de JavaScript | ✅ |  |
| Chromium · Flauta y guitarra | En la canción se elige también flauta dulce o guitarra | ✅ | saxo · flauta · guitarra · piano · teclado · voz |
| Chromium · Flauta y guitarra | Flauta: partitura escrita una octava por debajo de lo que suena, en tono fácil y dentro de la flauta (Do4–Re6) | ✅ | {"inst":"flauta","n":49,"same":true,"T":[-12],"key":"F","lo":60,"hi":86,"keyTxt":"🪈 Escrita para flauta dulce · en Fa mayor","tab":0,"drawn":49} |
| Chromium · Flauta y guitarra | Flauta: digitación de cada nota de la canción (agujeros tapados), y elegir flauta barroca o alemana (se recuerda) | ✅ | {"cards":["Do","Mi","Fa","Sol","La","Si♭","Do","Re agudo","Mi agudo","Fa agudo","Sol agudo","La agudo","Si♭ agudo","Do agudo","Re agudo"],"holes":75,"sys":["barroca*","alemana"],"ger":{"saved":"alemana","on":"alemana"}} |
| Chromium · Flauta y guitarra | Flauta: la melodía guía suena con sonido de flauta dulce | ✅ | {"guide":"recorder","voice":"recorder","parts":["piano","chelo","cuerdas","ritmo","guia"]} |
| Chromium · Flauta y guitarra | Flauta en el atril: al lado sale la digitación de flauta y, tocando las notas de la flauta (una octava más agudas que lo escrito), avanza | ✅ | {"rec":true,"note":"La agudo","posF":6} |
| Chromium · Flauta y guitarra | Afinador de la flauta: notas de referencia con su digitación de flauta y consejos de flauta | ✅ | {"title":"🎯 Afinar la flauta","refs":["Sol","La","Si","Do","Re agudo"],"fing":true,"tip":true} |
| Chromium · Flauta y guitarra | Guitarra: partitura escrita una octava por encima de lo que suena, en tono fácil, y debajo la tablatura con un número por nota | ✅ | {"inst":"guitarra","n":49,"same":true,"T":[12],"key":"C","lo":55,"hi":81,"keyTxt":"🎸 Escrita para guitarra · en Do mayor","tab":49,"drawn":49} |
| Chromium · Flauta y guitarra | Guitarra: los acordes de la canción con su dibujo (dónde van los dedos) y escritos encima de la partitura | ✅ | {"chip":"🎸 Tablatura y acordes","cards":["Do","Sol","La menor","Mi menor","Fa"],"dots":15,"names":25} |
| Chromium · Flauta y guitarra | Guitarra en el atril: acordes encima de la partitura y, al lado, en qué cuerda y traste va la nota y el acorde de ese compás; tocando sus notas, avanza | ✅ | {"onScore":25,"note":true,"chord":"Do","pos":"1ª cuerda (Mi) · al aire","posG":6} |
| Chromium · Flauta y guitarra | Afinador de la guitarra: las seis cuerdas al aire (6ª Mi … 1ª Mi), con la clavija como consejo | ✅ | {"title":"🎯 Afinar la guitarra","refs":["6ª Mi","5ª La","4ª Re","3ª Sol","2ª Si","1ª Mi"],"fing":true,"tip":true,"g1":"1ª cuerda · Mi"} |
| Chromium · Flauta y guitarra | Escribir mi melodía en notas de flauta: se guarda escrita para flauta y suena una octava más aguda | ✅ | {"edTxt":true,"for":"flauta","inst":"flauta","notes":7,"minus12":true} |
| Chromium · Flauta y guitarra | Crear una canción: se pueden grabar pistas de flauta dulce y de guitarra | ✅ | saxo · flauta · guitarra · violin · voz · piano · teclado |
| Chromium · Flauta y guitarra | Sin errores de JavaScript | ✅ |  |
| WebKit · iPhone (sin Web Audio en Windows) | El código de la app carga y pinta la portada en el motor de Safari | ✅ | Web Audio disponible en este WebKit: no |
| WebKit · iPhone (sin Web Audio en Windows) | Sin audio muestra un aviso claro en vez de fallar | ✅ | Aquí no puede sonar |
| WebKit · iPhone (sin Web Audio en Windows) | Guardado en IndexedDB y recuperación tras recargar | ✅ |  |
| WebKit · iPhone (sin Web Audio en Windows) | Sin errores de JavaScript (aparte de la falta de Web Audio) | ✅ |  |
| Chromium · Seis bases | pelicula suave: se mezcla sin saturar | ✅ | pico -1.5 dBFS, RMS -20.7 dBFS, 31.5 s |
| Chromium · Seis bases | pelicula con más energía: se mezcla sin saturar | ✅ | pico -1.7 dBFS, RMS -18.8 dBFS, 31.5 s |
| Chromium · Seis bases | tranquilo suave: se mezcla sin saturar | ✅ | pico -2.2 dBFS, RMS -21.1 dBFS, 33.2 s |
| Chromium · Seis bases | tranquilo con más energía: se mezcla sin saturar | ✅ | pico -2.0 dBFS, RMS -20.1 dBFS, 33.2 s |
| Chromium · Seis bases | pop suave: se mezcla sin saturar | ✅ | pico -2.2 dBFS, RMS -17.8 dBFS, 22.5 s |
| Chromium · Seis bases | pop con más energía: se mezcla sin saturar | ✅ | pico -1.7 dBFS, RMS -16.4 dBFS, 22.5 s |
| Chromium · Seis bases | vals suave: se mezcla sin saturar | ✅ | pico -3.6 dBFS, RMS -21.5 dBFS, 14.3 s |
| Chromium · Seis bases | vals con más energía: se mezcla sin saturar | ✅ | pico -3.3 dBFS, RMS -19.5 dBFS, 14.3 s |
| Chromium · Seis bases | acustica suave: se mezcla sin saturar | ✅ | pico -2.6 dBFS, RMS -19.2 dBFS, 26.2 s |
| Chromium · Seis bases | acustica con más energía: se mezcla sin saturar | ✅ | pico -1.8 dBFS, RMS -17.2 dBFS, 26.2 s |
| Chromium · Seis bases | latina suave: se mezcla sin saturar | ✅ | pico -2.6 dBFS, RMS -19.9 dBFS, 24.2 s |
| Chromium · Seis bases | latina con más energía: se mezcla sin saturar | ✅ | pico -1.6 dBFS, RMS -18.1 dBFS, 24.2 s |
| Chromium · Seis bases | Sin errores de JavaScript | ✅ |  |
| Chromium · Mezcla y ejemplo | El saxofón destaca sobre la base (auriculares) | ✅ | 4.7 dB por encima de la base |
| Chromium · Mezcla y ejemplo | El saxofón destaca sobre la base (altavoz de móvil simulado) | ✅ | 6.8 dB |
| Chromium · Mezcla y ejemplo | Canción de ejemplo exportada sin saturar | ✅ | entrega/Cancion_de_ejemplo.wav · 56.8 s · pico -2.9 dBFS (render -2.9) · RMS -17.7 dBFS |
| Chromium · Mezcla y ejemplo | Sin errores de JavaScript | ✅ |  |
