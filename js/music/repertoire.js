// Repertorio con partitura. Todo es de dominio público (melodías tradicionales o de autores
// fallecidos hace más de 80 años) o compuesto para esta app («Estilo actual», CC0).
// Las melodías están en notas reales (las que suenan). Para el saxofón alto, music/transpose.js elige
// un tono cómodo y la partitura se dibuja en notas escritas de saxo alto.
//
// Campos: id, title, origin, cat, level (1 fácil · 2 media · 3 reto), meter, unit, key, bpm,
//         bases (la primera es la recomendada), abc (cuerpo ABC con acordes entre comillas), note.

export const CATEGORIES = [
  { id: 'infantil', name: 'Infantiles', emoji: '🧸' },
  { id: 'actual', name: 'Estilo actual', emoji: '⚡' },
  { id: 'clasica', name: 'Clásica famosa', emoji: '🎩' },
  { id: 'mundo', name: 'Del mundo', emoji: '🌍' },
  { id: 'navidad', name: 'Navidad', emoji: '🎄' },
];

const B4 = ['tranquilo', 'pelicula', 'pop', 'acustica', 'latina'];
const B3 = ['vals', 'tranquilo', 'pelicula'];
const PD = 'Dominio público';
const OWN = 'Original de Mi Primera Canción · CC0';

export const PIECES = [
  // ------------------------------------------------------------------ infantiles
  {
    id: 'panecillos', title: 'Tres panecillos', origin: 'Tradicional inglesa (Hot Cross Buns)', cat: 'infantil', level: 1,
    meter: '4/4', unit: '1/4', key: 'D', bpm: 84, bases: B4, lic: PD,
    abc: '"D"F E D2 | F E D2 | D/D/D/D/ "A"E/E/E/E/ | "D"F E D2 |]',
  },
  {
    id: 'estrellita', title: 'Estrellita, ¿dónde estás?', origin: 'Tradicional francesa (Ah! vous dirai-je, maman)', cat: 'infantil', level: 1,
    meter: '4/4', unit: '1/4', key: 'D', bpm: 88, bases: B4, lic: PD,
    abc: '"D"D D A A | "G"B B "D"A2 | "G"G G "D"F F | "A"E E "D"D2 | "D"A A "G"G G | "D"F F "A"E2 | "D"A A "G"G G | "D"F F "A"E2 | "D"D D A A | "G"B B "D"A2 | "G"G G "D"F F | "A"E E "D"D2 |]',
  },
  {
    id: 'estrellita-ritmo', title: 'Estrellita con ritmo (ta-ta)', origin: 'Variación sobre la melodía tradicional', cat: 'infantil', level: 1,
    meter: '4/4', unit: '1/8', key: 'D', bpm: 80, bases: ['pop', 'acustica', 'tranquilo', 'latina', 'pelicula'], lic: PD,
    abc: '"D"DD DD AA AA | "G"BB BB "D"A4 | "G"GG GG "D"FF FF | "A"EE EE "D"D4 | "D"AA AA "G"GG GG | "D"FF FF "A"E4 | "D"AA AA "G"GG GG | "D"FF FF "A"E4 | "D"DD DD AA AA | "G"BB BB "D"A4 | "G"GG GG "D"FF FF | "A"EE EE "D"D4 |]',
    note: 'Cada nota se toca dos veces: ta-ta.',
  },
  {
    id: 'campanero', title: 'Campanero (Martinillo)', origin: 'Tradicional francesa (Frère Jacques)', cat: 'infantil', level: 1,
    meter: '4/4', unit: '1/8', key: 'D', bpm: 92, bases: B4, lic: PD,
    abc: '"D"D2 E2 F2 D2 | D2 E2 F2 D2 | F2 G2 A4 | F2 G2 A4 | ABAG F2 D2 | ABAG F2 D2 | D2 A,2 D4 | D2 A,2 D4 |]',
  },
  {
    id: 'corderito', title: 'María y su corderito', origin: 'Tradicional estadounidense (Mary Had a Little Lamb)', cat: 'infantil', level: 1,
    meter: '4/4', unit: '1/4', key: 'D', bpm: 96, bases: B4, lic: PD,
    abc: '"D"F E D E | F F F2 | "A"E E E2 | "D"F A A2 | F E D E | F F F F | "A"E E F E | "D"D4 |]',
  },
  {
    id: 'luna', title: 'A la luz de la luna', origin: 'Tradicional francesa (Au clair de la lune)', cat: 'infantil', level: 1,
    meter: '4/4', unit: '1/4', key: 'G', bpm: 92, bases: B4, lic: PD,
    abc: '"G"G G G A | B2 "D"A2 | "G"G B "D"A A | "G"G4 | G G G A | B2 "D"A2 | "G"G B "D"A A | "G"G4 | "D"A A A A | "A"E2 E2 | "D"A G F E | D4 | "G"G G G A | B2 "D"A2 | "G"G B "D"A A | "G"G4 |]',
  },
  {
    id: 'juanito', title: 'Juanito pequeño', origin: 'Tradicional alemana (Hänschen klein)', cat: 'infantil', level: 1,
    meter: '4/4', unit: '1/4', key: 'A', bpm: 96, bases: B4, lic: PD,
    abc: '"A"e c c2 | "E"d B B2 | "A"A B c d | e e e2 | e c c2 | "E"d B B2 | "A"A c e e | c4 | "E7"B B B B | B c d2 | "A"c c c c | c d e2 | e c c2 | "E"d B B2 | "A"A c e e | A4 |]',
  },
  {
    id: 'granja', title: 'En la granja de mi tío', origin: 'Tradicional (Old MacDonald Had a Farm)', cat: 'infantil', level: 1,
    meter: '4/4', unit: '1/4', key: 'G', bpm: 100, bases: ['pop', 'acustica', 'tranquilo', 'latina', 'pelicula'], lic: PD,
    abc: '"G"G G G D | "C"E E "G"D2 | "G"B B "D"A A | "G"G3 D | G G G D | "C"E E "G"D2 | "G"B B "D"A A | "G"G4 |]',
  },
  {
    id: 'puente', title: 'El puente de Londres', origin: 'Tradicional inglesa (London Bridge)', cat: 'infantil', level: 1,
    meter: '4/4', unit: '1/8', key: 'D', bpm: 100, bases: B4, lic: PD,
    abc: '"D"A3 B A2 G2 | F2 G2 A4 | "A7"E2 F2 G4 | "D"F2 G2 A4 | A3 B A2 G2 | F2 G2 A4 | "A"E4 A4 | "D"F4 D4 |]',
  },
  {
    id: 'rema', title: 'Rema, rema', origin: 'Tradicional inglesa (Row, Row, Row Your Boat)', cat: 'infantil', level: 1,
    meter: '3/4', unit: '1/4', key: 'D', bpm: 138, bases: B3, lic: PD,
    abc: '"D"D3 | D3 | D2 E | F3 | F2 E | F2 G | A3 | A3 | d d d | A A A | F F F | D D D | "A7"A2 G | "D"F2 E | D3 | D3 |]',
    note: 'Escrita en 3/4 para contar más fácil.',
  },
  {
    id: 'cumple', title: 'Cumpleaños feliz', origin: 'Mildred y Patty Hill (1893)', cat: 'infantil', level: 2,
    meter: '3/4', unit: '1/8', key: 'G', bpm: 100, bases: B3, lic: PD,
    abc: 'D>D | "G"E2 D2 G2 | "D"F4 D>D | "D"E2 D2 A2 | "G"G4 D>D | "G"d2 B2 G2 | "C"F2 E2 c>c | "G"B2 G2 "D"A2 | "G"G4 |]',
  },
  {
    id: 'yankee', title: 'Yankee Doodle', origin: 'Tradicional estadounidense', cat: 'mundo', level: 1,
    meter: '4/4', unit: '1/8', key: 'G', bpm: 104, bases: ['pop', 'acustica', 'latina', 'tranquilo', 'pelicula'], lic: PD,
    abc: '"G"GGAB GB "D"AD | "G"GGAB G2 "D"F2 | "G"GGAB "C"cB AG | "D"FDEF "G"G2 G2 |]',
  },

  // ------------------------------------------------------------------ estilo actual (originales)
  {
    id: 'luces', title: 'Luces de colores', origin: 'Pop · original', cat: 'actual', level: 1,
    meter: '4/4', unit: '1/8', key: 'D', bpm: 104, bases: ['pop', 'acustica', 'latina', 'tranquilo', 'pelicula'], lic: OWN,
    abc: '"D"F2 F2 A2 F2 | "A"E2 E2 C4 | "Bm"D2 D2 F2 D2 | "G"B,2 D2 G4 | "D"F2 F2 A2 d2 | "A"c2 B2 A4 | "Bm"B2 A2 F2 D2 | "A"E4- E2 z2 | "Bm"d2 d2 c2 B2 | "G"B2 A2 G4 | "D"A2 F2 A2 d2 | "A"c6 z2 | "Bm"d2 d2 c2 B2 | "G"B2 A2 G2 E2 | "A"F2 E2 C2 E2 | "D"D6 z2 |]',
  },
  {
    id: 'aventura', title: 'Aventura espacial', origin: 'Banda sonora · original', cat: 'actual', level: 1,
    meter: '4/4', unit: '1/8', key: 'D', bpm: 76, bases: ['pelicula', 'tranquilo', 'pop', 'acustica', 'latina'], lic: OWN,
    abc: '"D"A,2 D2 F2 A2 | "A/C#"A4 E4 | "Bm"F2 E2 D2 B,2 | "G"D8 | "Em7"E2 G2 B2 e2 | "D/F#"d4 A4 | "G"B2 A2 G2 B2 | "A"A8 | "D"d2 c2 d2 f2 | "A/C#"e4 c4 | "Bm"d2 c2 B2 F2 | "G"G4 B4 | "Em7"e2 d2 B2 G2 | "D/F#"F2 A2 d4 | "G"B4 "A"c4 | "D"d8 |]',
  },
  {
    id: 'equipo', title: 'Somos un equipo', origin: 'Himno pop · original', cat: 'actual', level: 1,
    meter: '4/4', unit: '1/8', key: 'D', bpm: 100, bases: ['pop', 'pelicula', 'acustica', 'tranquilo', 'latina'], lic: OWN,
    abc: '"Bm"F2 F2 F2 E2 | "G"D2 E2 D4 | "D"F2 F2 A2 F2 | "A"E6 z2 | "Bm"F2 F2 F2 E2 | "G"D2 E2 G4 | "D"F2 E2 D2 F2 | "A"E6 z2 | "Bm"B2 B2 B2 A2 | "G"B2 d2 B4 | "D"A2 A2 F2 A2 | "A"c6 z2 | "Bm"B2 B2 B2 A2 | "G"B2 d2 e2 d2 | "A"c2 B2 A2 c2 | "D"d6 z2 |]',
  },
  {
    id: 'cole', title: 'Camino al cole', origin: 'Acústica · original', cat: 'actual', level: 1,
    meter: '4/4', unit: '1/8', key: 'G', bpm: 96, bases: ['acustica', 'tranquilo', 'pop', 'latina', 'pelicula'], lic: OWN,
    abc: '"G"G2 A2 B2 G2 | "C"c2 B2 A2 G2 | "G"B2 B2 A2 G2 | "D"A6 z2 | "Em"B2 B2 e2 B2 | "C"c2 B2 A2 G2 | "D"A2 B2 A2 F2 | "G"G6 z2 | "C"E2 G2 c2 G2 | "G"D2 G2 B2 G2 | "C"E2 G2 c2 e2 | "D"d6 z2 | "Em"e2 d2 B2 G2 | "C"c2 B2 A2 E2 | "D"F2 A2 d2 F2 | "G"G6 z2 |]',
  },
  {
    id: 'estrellas', title: 'Noche de estrellas', origin: 'Nana en vals · original', cat: 'actual', level: 1,
    meter: '3/4', unit: '1/4', key: 'G', bpm: 120, bases: B3, lic: OWN,
    abc: '"G"B2 d | "Em"B2 G | "C"E2 G | "D"F3 | "G"G2 B | "Em"G2 E | "Am"C2 E | "D"D3 | "G"d2 g | "Em"e2 B | "C"c2 e | "D"d3 | "G"B2 d | "Am"c B A | "D"A2 F | "G"G3 |]',
  },
  {
    id: 'superpoder', title: 'Mi superpoder', origin: 'Pop con energía · original', cat: 'actual', level: 2,
    meter: '4/4', unit: '1/8', key: 'G', bpm: 112, bases: ['pop', 'latina', 'acustica', 'tranquilo', 'pelicula'], lic: OWN,
    abc: '"G"B2 B2 B2 A2 | "D"A2 F2 D4 | "Em"E2 G2 B2 A2 | "C"G2 E2 G4 | "G"B2 B2 d2 B2 | "D"A2 F2 A4 | "Em"G2 F2 E2 G2 | "C"E4 "D"F4 | "G"d2 d2 d2 B2 | "D"c2 B2 A4 | "Em"B2 B2 B2 G2 | "C"A2 G2 E4 | "G"d2 d2 d2 B2 | "D"c2 B2 A2 F2 | "C"G2 A2 B2 c2 | "D"A4 "G"G4 |]',
  },
  {
    id: 'volar', title: 'Volar alto', origin: 'Balada · original', cat: 'actual', level: 2,
    meter: '4/4', unit: '1/8', key: 'A', bpm: 76, bases: ['tranquilo', 'pelicula', 'acustica', 'pop', 'latina'], lic: OWN,
    abc: '"A"c3 B A2 E2 | "E"G3 F E4 | "F#m"F3 E C2 A,2 | "D"D6 E2 | "A"c3 B A2 c2 | "E"e3 d B4 | "F#m"c2 B2 A2 F2 | "E"E6 z2 | "D"F2 A2 d3 c | "A"c2 B2 A4 | "F#m"A2 c2 f3 e | "E"e4 B4 | "D"d3 c B2 A2 | "A/C#"c3 B A2 E2 | "Bm7"F2 A2 "E"G2 B2 | "A"A8 |]',
  },
  {
    id: 'dragones', title: 'Dragones en el cielo', origin: 'Épica · original', cat: 'actual', level: 2,
    meter: '4/4', unit: '1/8', key: 'Em', bpm: 84, bases: ['pelicula', 'acustica', 'pop', 'tranquilo', 'latina'], lic: OWN,
    abc: '"Em"E2 B,2 E2 F2 | "C"G4 E4 | "G"D2 G2 B2 A2 | "D"F4 D4 | "Em"E2 B,2 E2 F2 | "C"G4 c4 | "G"B2 A2 G2 F2 | "B7"F4 ^D4 | "Em"B4 e4 | "C"e2 d2 c2 B2 | "G"d4 B4 | "D"A2 G2 F2 E2 | "C"G2 F2 E2 G2 | "D"F2 E2 D2 F2 | "B7"^D2 F2 A2 B2 | "Em"e8 |]',
  },
  {
    id: 'robots', title: 'Baile de robots', origin: 'Pop electrónico · original', cat: 'actual', level: 2,
    meter: '4/4', unit: '1/8', key: 'Am', bpm: 116, bases: ['pop', 'latina', 'acustica', 'pelicula', 'tranquilo'], lic: OWN,
    abc: '"Am"A2 A2 c2 A2 | "F"F2 A2 c4 | "C"G2 G2 c2 G2 | "G"B2 d2 G4 | "Am"A2 A2 c2 e2 | "F"f2 e2 c4 | "C"e2 d2 c2 G2 | "G"B6 z2 | "Am"e2 e e- e2 d2 | "F"c2 c c- c2 A2 | "C"G2 G G- G2 c2 | "G"d6 z2 | "Am"e2 e e- e2 d2 | "F"c2 c c- c2 A2 | "G"B2 c2 d2 B2 | "Am"A8 |]',
  },
  {
    id: 'carrera', title: 'La carrera', origin: 'Pop rápido · original', cat: 'actual', level: 2,
    meter: '4/4', unit: '1/8', key: 'A', bpm: 126, bases: ['pop', 'latina', 'acustica', 'pelicula', 'tranquilo'], lic: OWN,
    abc: '"A"A2 c2 e2 c2 | "E"B2 G2 E4 | "F#m"F2 A2 c2 A2 | "D"F2 A2 d4 | "A"e2 c2 A2 c2 | "E"B2 G2 B2 e2 | "F#m"c2 A2 F2 A2 | "E"B6 z2 | "D"d2 d2 f2 d2 | "A"c2 c2 e2 c2 | "F#m"c2 c2 f2 e2 | "E"e2 d2 B4 | "D"d2 c2 B2 A2 | "E"G2 B2 e2 d2 | "A"c2 B2 A2 E2 | "A"A6 z2 |]',
  },
  {
    id: 'tesoro', title: 'El tesoro escondido', origin: 'Aventura · original', cat: 'actual', level: 2,
    meter: '4/4', unit: '1/8', key: 'Dm', bpm: 92, bases: ['pelicula', 'acustica', 'pop', 'tranquilo', 'latina'], lic: OWN,
    abc: '"Dm"D2 F2 A2 F2 | "Bb"B2 A2 F4 | "F"A2 c2 F2 A2 | "C"G4 E4 | "Dm"D2 F2 A2 d2 | "Bb"d2 c2 B2 A2 | "F"A2 G2 F2 A2 | "C"G6 z2 | "Dm"d2 d2 c2 A2 | "Bb"B2 B2 A2 F2 | "F"A2 A2 G2 F2 | "C"E2 G2 c4 | "Dm"d2 d2 c2 A2 | "Bb"B2 d2 f4 | "A"e2 d2 ^c2 e2 | "Dm"d8 |]',
  },
  {
    id: 'invierno', title: 'Sueño de invierno', origin: 'Vals · original', cat: 'actual', level: 2,
    meter: '3/4', unit: '1/4', key: 'Em', bpm: 126, bases: B3, lic: OWN,
    abc: '"Em"B2 e | B2 G | "Am"A2 c | E3 | "B7"F2 A | ^D2 F | "Em"G2 E | B,3 | "C"E2 G | c2 e | "D"d2 A | F3 | "G"G2 B | "Em"e2 g | "B7"f2 ^d | "Em"e3 |]',
  },
  {
    id: 'playa', title: 'Verano en la playa', origin: 'Latina · original', cat: 'actual', level: 3,
    meter: '4/4', unit: '1/8', key: 'A', bpm: 100, bases: ['latina', 'pop', 'acustica', 'tranquilo', 'pelicula'], lic: OWN,
    abc: '"A"c2 cB- BA3 | "F#m"F2 A2 c4 | "Bm7"d2 dc- cB3 | "E"B6 z2 | "A"c2 cB- BA3 | "F#m"F2 A2 c2 e2 | "D"d2 cB- BA3 | "E"G2 F2 E4 | "D"F2 A2 d2 A2 | "E"G2 B2 e4 | "A"c2 e2 a2 e2 | "F#m"f4 e4 | "D"d2 cB- BA3 | "E"B2 cd- de3 | "A"a2 e2 c2 e2 | a8 |]',
    note: 'Tiene notas a contratiempo: cuenta «1 y 2 y».',
  },

  // ------------------------------------------------------------------ clásica
  {
    id: 'oda', title: 'Himno de la alegría', origin: 'Ludwig van Beethoven (1824)', cat: 'clasica', level: 1,
    meter: '4/4', unit: '1/4', key: 'D', bpm: 100, bases: ['pelicula', 'tranquilo', 'pop', 'acustica', 'latina'], lic: PD,
    abc: '"D"F F G A | "A"A G F E | "D"D D E F | F>E "A"E2 | "D"F F G A | "A"A G F E | "D"D D E F | "A"E>D "D"D2 | "A"E E "D"F D | "A"E F/G/ "D"F D | "A"E F/G/ "D"F E | D E "A"A,2 | "D"F F G A | "A"A G F E | "D"D D E F | "A"E>D "D"D2 |]',
  },
  {
    id: 'nuevomundo', title: 'Sinfonía del Nuevo Mundo (Largo)', origin: 'Antonín Dvořák (1893)', cat: 'clasica', level: 2,
    meter: '4/4', unit: '1/4', key: 'D', bpm: 60, bases: ['tranquilo', 'pelicula', 'acustica', 'pop', 'latina'], lic: PD,
    abc: '"D"F>A A2 | F>E D2 | "A"E>F A>F | E4 | "D"F>A A2 | F>E D2 | "A"E>F "D"E>D | D4 |]',
  },
  {
    id: 'manana', title: 'La mañana (Peer Gynt)', origin: 'Edvard Grieg (1875)', cat: 'clasica', level: 2,
    meter: '3/4', unit: '1/4', key: 'G', bpm: 132, bases: ['tranquilo', 'vals', 'pelicula'], lic: PD,
    abc: '"G"d B A | G A B | d B A | G A B | d B d | "Em"e B e | "D"d B A | "G"G3 |]',
    note: 'Original en 6/8: aquí cada negra es una corchea del original.',
  },
  {
    id: 'gruta', title: 'En la gruta del rey de la montaña', origin: 'Edvard Grieg (1875)', cat: 'clasica', level: 2,
    meter: '4/4', unit: '1/8', key: 'Bm', bpm: 96, bases: ['pelicula', 'acustica', 'pop', 'tranquilo', 'latina'], lic: PD,
    abc: '"Bm"B,CDE FDF2 | "C#"^ECE2 "F#7"=ECE2 | "Bm"B,CDE FDFB | "D"AFDF A4 | "Bm"B,CDE FDF2 | "C#"^ECE2 "F#7"=ECE2 | "Bm"B,CDE FDFB | "D"AFDF A4 |]',
  },
  {
    id: 'serenata', title: 'Pequeña serenata nocturna (inicio)', origin: 'Wolfgang Amadeus Mozart (1787)', cat: 'clasica', level: 2,
    meter: '4/4', unit: '1/8', key: 'G', bpm: 100, bases: ['pelicula', 'pop', 'tranquilo', 'acustica', 'latina'], lic: PD,
    abc: '"G"G2 z D G2 z D | GDGB d4 | "D7"c2 z A c2 z A | cAFA D4 |]',
  },
  {
    id: 'canon', title: 'Canon de Pachelbel (tema)', origin: 'Johann Pachelbel (h. 1690)', cat: 'clasica', level: 3,
    meter: '4/4', unit: '1/4', key: 'D', bpm: 66, bases: ['pelicula', 'tranquilo', 'acustica', 'pop', 'latina'], lic: PD,
    abc: '"D"f2 "A"e2 | "Bm"d2 "F#m"c2 | "G"B2 "D"A2 | "G"B2 "A"c2 | "D"d2 "A"c2 | "Bm"B2 "F#m"A2 | "G"G2 "D"F2 | "G"G2 "A"E2 | "D"d/c/d/D/ "A"C/A,/E/F/ | "Bm"D/d/c/B/ "F#m"c/f/a/b/ | "G"g/f/e/g/ "D"f/e/d/c/ | "G"B/A/G/F/ "A"E/G/F/E/ | "D"D4 |]',
  },
  {
    id: 'minueto', title: 'Minueto en Sol', origin: 'Christian Petzold (1725), del cuaderno de Anna Magdalena Bach', cat: 'clasica', level: 3,
    meter: '3/4', unit: '1/8', key: 'G', bpm: 100, bases: ['vals', 'tranquilo', 'pelicula'], lic: PD,
    abc: '"G"d2 GABc | d2 G2 G2 | "C"e2 cdef | "G"g2 G2 G2 | "C"c2 dcBA | "G"B2 cBAG | "D"F2 GABG | A6 | "G"d2 GABc | d2 G2 G2 | "C"e2 cdef | "G"g2 G2 G2 | "C"c2 dcBA | "G"B2 cBAG | "D"A2 BAGF | "G"G6 |]',
  },
  {
    id: 'elisa', title: 'Para Elisa (inicio)', origin: 'Ludwig van Beethoven (1810)', cat: 'clasica', level: 3,
    meter: '3/8', unit: '1/16', key: 'Am', bpm: 108, bases: ['tranquilo', 'pelicula', 'vals'], lic: PD,
    abc: 'e^d | "Am"e^deB=dc | A2 zCEA | "E"B2 zE^GB | "Am"c2 zEe^d | e^deB=dc | A2 zCEA | "E"B2 zEcB | "Am"A4 |]',
  },

  // ------------------------------------------------------------------ del mundo
  {
    id: 'despedida', title: 'Canción de la despedida', origin: 'Tradicional escocesa (Auld Lang Syne)', cat: 'mundo', level: 2,
    meter: '4/4', unit: '1/4', key: 'G', bpm: 84, bases: ['tranquilo', 'pelicula', 'acustica', 'pop', 'latina'], lic: PD,
    abc: 'D | "G"G>G G B | "D"A>G A B | "G"G>G B d | "C"e3 e | "G"d>B B G | "D"A>G A B | "Em"G>E "C"E D | "G"G3 |]',
  },
  {
    id: 'gracia', title: 'Sublime gracia', origin: 'Melodía tradicional estadounidense (Amazing Grace, 1829)', cat: 'mundo', level: 2,
    meter: '3/4', unit: '1/4', key: 'G', bpm: 80, bases: ['tranquilo', 'vals', 'pelicula'], lic: PD,
    abc: 'D | "G"G2 B/G/ | B2 A | "C"G2 E | "G"D2 D | G2 B/G/ | B2 A/B/ | "D"d3- | d2 B/d/ | "G"d2 B/G/ | B2 A | "C"G2 E | "G"D2 D | G2 B/G/ | B2 "D"A | "G"G3- | G2 |]',
  },
  {
    id: 'greensleeves', title: 'Greensleeves', origin: 'Tradicional inglesa (s. XVI)', cat: 'mundo', level: 3,
    meter: '3/4', unit: '1/4', key: 'Am', bpm: 104, bases: ['vals', 'tranquilo', 'pelicula'], lic: PD,
    abc: 'A | "Am"c2 d | "C"e>f e | "G"d2 B | "Em"G>A B | "Am"c2 A | A>^G A | "E"B2 ^G | "Am"E2 A | c2 d | "C"e>f e | "G"d2 B | "Em"G>A B | "Am"c>B A | "E"^G>^F ^G | "Am"A2 |]',
  },

  // ------------------------------------------------------------------ navidad
  {
    id: 'cascabel', title: 'Navidad, Navidad (Jingle Bells)', origin: 'James Lord Pierpont (1857)', cat: 'navidad', level: 2,
    meter: '4/4', unit: '1/4', key: 'G', bpm: 112, bases: ['pop', 'acustica', 'latina', 'tranquilo', 'pelicula'], lic: PD,
    abc: '"G"B B B2 | B B B2 | B d G>A | B4 | "C"c c c>c | c "G"B B B/B/ | "A7"B A A B | "D7"A2 d2 | "G"B B B2 | B B B2 | B d G>A | B4 | "C"c c c>c | c "G"B B B/B/ | "D7"d d c A | "G"G4 |]',
  },
  {
    id: 'nochepaz', title: 'Noche de paz', origin: 'Franz Xaver Gruber (1818)', cat: 'navidad', level: 2,
    meter: '3/4', unit: '1/4', key: 'G', bpm: 88, bases: ['vals', 'tranquilo', 'pelicula'], lic: PD,
    abc: '"G"D>E D | B,3 | D>E D | B,3 | "D"A2 A | F3 | "G"G2 G | D3 | "C"E2 E | G>F E | "G"D>E D | B,3 | "C"E2 E | G>F E | "G"D>E D | B,3 | "D"A2 A | "D7"c>A F | "G"G3 | B3 | G>D B, | "D7"D>C A, | "G"G,3 | G,3 |]',
  },
  {
    id: 'feliznavidad', title: 'Os deseamos feliz Navidad', origin: 'Tradicional inglesa (We Wish You a Merry Christmas)', cat: 'navidad', level: 2,
    meter: '3/4', unit: '1/4', key: 'G', bpm: 120, bases: ['vals', 'tranquilo', 'pelicula'], lic: PD,
    abc: 'D | "G"G G/A/ G/F/ | "C"E E E | "A7"A A/B/ A/G/ | "D"F D D | "B7"B B/c/ B/A/ | "Em"G E D/D/ | "C"E "D"A F | "G"G2 |]',
  },
  {
    id: 'adornad', title: 'Adornad la casa', origin: 'Tradicional galesa (Deck the Halls)', cat: 'navidad', level: 2,
    meter: '4/4', unit: '1/4', key: 'G', bpm: 108, bases: ['pop', 'acustica', 'latina', 'tranquilo', 'pelicula'], lic: PD,
    abc: '"G"d>c B A | G A B G | "D7"A/B/ c/A/ "G"B>A | "D"G F "G"G2 | d>c B A | G A B G | "D7"A/B/ c/A/ "G"B>A | "D"G F "G"G2 |]',
  },
];

export const LEVELS = { 1: '⭐ Fácil', 2: '⭐⭐ Media', 3: '⭐⭐⭐ Reto' };
export const getPiece = (id) => PIECES.find((p) => p.id === id);
