// Los objetos se dibujan a escala 400. La tinta sigue perteneciendo exclusivamente
// al renderizador original. No se calcan curvas en la vista de adivinanza.
const rojo = "#EE4951",
  rosa = "#FF829B",
  oro = "#FFBA30",
  sol = "#FFDE68",
  azul = "#338AD0",
  cielo = "#88D3F4",
  mar = "#27619A",
  jade = "#149978",
  menta = "#75D7AC",
  hoja = "#72BC50",
  pino = "#33865A",
  piel = "#FFC18B",
  cafe = "#864F3D",
  madera = "#C78750",
  miel = "#F1B467",
  tinta = "#32435D",
  uva = "#8055B8",
  lila = "#BC99E9",
  nieve = "#FFFFFF",
  nube = "#E9F4FF",
  gris = "#A3B4C4",
  coral = "#FC783A";
const temas = {
  dia: ["#DCF4FF", "#A4D8FF"],
  papel: ["#FFF8E3", "#FFE3B9"],
  jardin: ["#F6FFDE", "#C7EAB8"],
  rosa: ["#FFF0F2", "#FFD0D8"],
  hielo: ["#DBF8F8", "#ACE4E3"],
  noche: ["#293B72", "#686BB8"],
  lila: ["#F3EDFF", "#DACCF4"],
};
const r = (x, y, w, h, c, s = 8) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${s}" fill="${c}"/>`;
const e = (x, y, a, b, c) =>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
const o = (x, y, a, c) => e(x, y, a, a, c);
const p = (d, c) => `<path d="M${d}" fill="${c}"/>`;
const l = (d, c, w = 7) =>
  `<path d="M${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const g = (x, y, s, art, deg = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})">${art}</g>`;
const t = (x, y, s, txt, c = tinta) =>
  `<text x="${x}" y="${y}" font-family="sans-serif" font-size="${s}" text-anchor="middle" font-weight="bold" fill="${c}">${txt}</text>`;
const serie = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const sombra = (x = 200, y = 333, a = 138) => e(x, y, a, 12, "#23305624");
const brilla = (x, y, s = 1, c = oro) =>
  g(x, y, s, p("0 -28Q3 -3 22 0Q3 3 0 28Q-3 3 -22 0Q-3 -3 0 -28", c));
const punto = (x, y, a, c) =>
  o(x, y, a, c) + e(x - a * 0.3, y - a * 0.37, a * 0.27, a * 0.18, "#FFFFFF99");
const amor = (x, y, s = 1, c = rojo) =>
  g(x, y, s, p("0 17C-53 -16 -9 -34 0 -13C13 -34 52 -16 0 17", c));
const hojaEn = (x, y, deg = 0, s = 1, c = hoja) =>
  g(
    x,
    y,
    s,
    p("0 0Q17 -58 85 -34Q61 16 0 0", c) + l("0 0L58 -26", pino, 4),
    deg,
  );
const gota = (x, y, s = 1, deg = 0, c = azul) =>
  g(
    x,
    y,
    s,
    p("0 -39Q-47 28 0 30Q43 23 0 -39", c) + l("-11 5Q-13 14 -6 17", nieve, 5),
    deg,
  );
const nubeEn = (x, y, s = 1) =>
  g(
    x,
    y,
    s,
    r(-60, -10, 120, 29, nieve, 14) +
      o(-17, -11, 28, nieve) +
      o(17, -5, 21, nieve),
  );
const bandera = (x, y, s = 1, c = rojo) =>
  g(x, y, s, l("0 0V-92", tinta, 6) + p("2 -92L62 -73L2 -51", c));
const astro = (x, y, s = 1) =>
  g(
    x,
    y,
    s,
    serie(10, (i) => g(0, 0, 1, l("0 -45V-58", oro, 6), i * 36)) +
      punto(0, 0, 35, oro),
  );
const ojos = (x, y, s = 1) =>
  g(
    x,
    y,
    s,
    o(-16, 0, 5, tinta) +
      o(16, 0, 5, tinta) +
      l("-8 10Q0 20 8 10", tinta, 4) +
      e(-27, 10, 7, 4, rosa) +
      e(27, 10, 7, 4, rosa),
  );
const cara = (x, y, s = 1, pelo = cafe) =>
  g(
    x,
    y,
    s,
    o(0, -6, 44, pelo) +
      o(-39, 6, 10, piel) +
      o(39, 6, 10, piel) +
      o(0, 1, 39, piel) +
      p("-39 -6Q-38 -52 0 -45Q44 -41 41 0L20 -24Q-1 -9 -39 -6", pelo) +
      ojos(0, 3),
  );
const persona = (
  x,
  y,
  s = 1,
  c = azul,
  vestido = false,
  brazos = "-28 70L-55 108M28 70L55 108",
) =>
  g(
    x,
    y,
    s,
    l("-17 119L-21 191H-35M17 119L21 191H35", tinta, 18) +
      l(brazos, piel, 17) +
      r(-35, 44, 70, 87, c, 22) +
      (vestido ? p("-27 86L-58 155H58L27 86", c) : "") +
      cara(0, 0),
  );
const burbuja = (x, y, s, txt, c = nieve) =>
  g(
    x,
    y,
    s,
    p("-24 21L-32 52L9 22", c) +
      r(-54, -38, 108, 76, c, 30) +
      t(0, 17, txt.length > 2 ? 32 : 50, txt, mar),
  );
const reloj = (x, y, s = 1, hora = "0 -29V0L21 10") =>
  g(
    x,
    y,
    s,
    o(0, 0, 59, rojo) +
      o(0, 0, 49, nieve) +
      serie(12, (i) => g(0, 0, 1, o(0, -41, 3, gris), 30 * i)) +
      l(hora, tinta, 7) +
      o(0, 0, 6, oro),
  );
const manzana = (x, y, s = 1, c = rojo) =>
  g(
    x,
    y,
    s,
    l("0 0L-4 -34", cafe, 5) +
      hojaEn(0, -23, 0, 0.32) +
      p("0 -18C-52 -43 -31 41 0 27C30 42 55 -43 0 -18", c) +
      e(-14, -8, 5, 8, "#FFFFFF99"),
  );
const flor = (x, y, s = 1, c = rosa) =>
  g(
    x,
    y,
    s,
    serie(5, (i) => g(0, 0, 1, e(0, -15, 11, 15, c), 72 * i)) +
      o(0, 0, 10, oro),
  );
const moneda = (x, y, s = 1, txt = "¥") =>
  g(
    x,
    y,
    s,
    o(0, 0, 39, "#DA881F") +
      o(0, -4, 37, sol) +
      o(0, -4, 30, oro) +
      t(0, 10, txt.length > 1 ? 28 : 41, txt, cafe),
  );
const casa = (x, y, s = 1, c = rojo) =>
  g(
    x,
    y,
    s,
    r(-66, -38, 132, 112, "#FFF5D6") +
      p("-92 -33L0 -105L92 -33", c) +
      r(-22, 6, 44, 68, cafe) +
      o(10, 41, 4, sol) +
      r(-51, -17, 22, 26, cielo) +
      r(30, -17, 22, 26, cielo),
  );
const libro = (x, y, s = 1, c = rojo) =>
  g(
    x,
    y,
    s,
    p("-113 -56Q-40 -75 0 -50Q40 -75 113 -56V66Q45 51 0 76Q-45 51 -113 66", c) +
      p(
        "-104 -68Q-39 -82 0 -60Q44 -84 104 -68V52Q36 39 0 63Q-39 39 -104 52",
        nieve,
      ) +
      l("0 -59V58", gris, 5) +
      serie(3, (i) =>
        g(
          0,
          i * 28,
          1,
          l("-83 -39Q-42 -43 -20 -34M20 -34Q53 -46 85 -39", cielo, 7),
        ),
      ),
  );
const flecha = (x, y, deg = 0, s = 1, c = jade) =>
  g(x, y, s, p("-57 -13H5V-37L62 0L5 37V13H-57", c), deg);
const pie = (x, y, deg = 0, c = mar) =>
  g(x, y, 1, r(-20, -13, 47, 24, c, 12) + r(-20, 6, 47, 7, nieve, 3), deg);
const arbol = (x, y, s = 1) =>
  g(
    x,
    y,
    s,
    r(-10, -95, 20, 99, cafe) +
      o(0, -106, 57, hoja) +
      o(-36, -82, 32, pino) +
      o(38, -92, 31, jade),
  );
const globo = (x, y, c) =>
  e(x, y, 34, 42, c) +
  p(`${x} ${y + 38}l-9 13h18`, c) +
  e(x - 13, y - 16, 7, 11, "#FFFFFFAA");
const helado = (x, y, s, bolas) =>
  g(
    x,
    y,
    s,
    p("-45 0H45L0 127", miel) +
      l("-33 19L14 74M33 19L-14 74", madera, 5) +
      bolas.map((c, i) => punto(0, -21 - i * 38, 45, c)).join(""),
  );
const linea = (x, y, w, c = madera) => l(`${x} ${y}l${w} -10`, c, 26);
const pajarito = (x, y, c, deg = 0) =>
  g(
    x,
    y,
    1,
    p("-19 -12L-44 -18L-31 3L-14 8", c) +
      e(0, 0, 28, 22, c) +
      o(19, -16, 17, c) +
      p("34 -19L49 -12L33 -8", oro) +
      o(24, -20, 4, tinta) +
      e(-5, 2, 15, 9, "#FFFFFF80") +
      l("-5 21V28M9 21V28", cafe, 4),
    deg,
  );

export {
  rosa,
  oro,
  sol,
  azul,
  cielo,
  mar,
  jade,
  menta,
  hoja,
  pino,
  piel,
  cafe,
  madera,
  miel,
  tinta,
  uva,
  lila,
  nieve,
  nube,
  gris,
  coral,
  rojo,
  temas,
  r,
  e,
  o,
  p,
  l,
  g,
  t,
  serie,
  sombra,
  brilla,
  punto,
  amor,
  hojaEn,
  gota,
  nubeEn,
  bandera,
  astro,
  ojos,
  cara,
  persona,
  burbuja,
  reloj,
  manzana,
  flor,
  moneda,
  casa,
  libro,
  flecha,
  pie,
  arbol,
  globo,
  helado,
  linea,
  pajarito,
};
