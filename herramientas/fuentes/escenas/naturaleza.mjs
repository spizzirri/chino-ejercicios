// Naturaleza y números
import {
  rosa,
  oro,
  sol,
  azul,
  cielo,
  mar,
  jade,
  menta,
  hoja,
  piel,
  cafe,
  madera,
  miel,
  tinta,
  uva,
  nieve,
  nube,
  gris,
  coral,
  rojo,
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
  hojaEn,
  gota,
  nubeEn,
  astro,
  ojos,
  reloj,
  flor,
  flecha,
  linea,
  pajarito,
} from "./dibujo.mjs";
export function naturaleza({ escena, sumar }) {
  sumar(
    "气",
    "El aire empuja el barrilete. Las dos ráfagas de arriba inflan la tela y la más larga dobla la cola.",
    nubeEn(125, 111, 0.9) +
      l(
        "99 158Q204 28 154 69M150 115Q246 82 260 103M140 153Q190 134 232 137M104 198Q325 87 258 219Q247 348 314 306L321 249",
        nieve,
        19,
      ) +
      l("273 138Q257 240 291 294L317 253", oro, 10) +
      p("266 195L242 180L249 215L288 203L288 175", rojo) +
      l("232 154Q227 300 285 311", nieve, 17),
  );
  sumar(
    "手",
    "Abrí la mano. El pulgar atraviesa la palma, arriba se ven los dedos y la línea del medio baja hasta la muñeca.",
    l("82 208Q139 207 182 196M246 195L322 193", piel, 34) +
      l(
        "254 86L143 110M144 146L257 135M82 210L322 194M191 107Q214 299 158 289",
        "#EA986F",
        9,
      ) +
      r(132, 298, 132, 33, azul, 13) +
      o(230, 315, 9, oro),
  );
  sumar(
    "雪",
    "Una nube deja caer cuatro copos. Abajo se juntan en tres capas de nieve y asoma un muñeco.",
    e(201, 133, 115, 71, mar) +
      e(200, 101, 64, 43, mar) +
      l("106 188L117 134L271 131M193 103V212", cielo, 18) +
      [154, 236, 150, 233]
        .map((x, i) =>
          g(
            x,
            i > 1 ? 205 : 168,
            1,
            l("-20 0H20M-11 -16L11 16M-11 16L11 -16", nieve, 8),
          ),
        )
        .join("") +
      e(196, 308, 114, 28, nieve) +
      e(194, 272, 84, 25, nube) +
      e(192, 239, 72, 28, nieve) +
      o(261, 258, 40, nieve) +
      o(245, 251, 4, tinta) +
      o(270, 251, 4, tinta) +
      p("259 257L292 263L258 266", coral) +
      r(218, 282, 87, 17, rojo),
  );
  for (const [i, h] of [..."一二三"].entries()) {
    const cables = [
      [[84, 199, 321, 196]],
      [
        [135, 141, 266, 129],
        [85, 250, 320, 247],
      ],
      [
        [142, 121, 262, 110],
        [146, 194, 256, 187],
        [86, 270, 332, 264],
      ],
    ][i];
    escena(
      h,
      [
        "Un pájaro en un cable. Dibujá una sola línea.",
        "Dos pájaros, dos cables. El de arriba es más corto.",
        "Tres pájaros en tres cables. El de abajo es el más largo.",
      ][i],
      astro(337, 56, 0.65) +
        nubeEn(59, 75, 0.64) +
        p("0 352Q217 296 400 338V400H0", hoja) +
        cables
          .map(
            ([x, y, a, b], j) =>
              l(`${x} ${y}L${a} ${b}`, cafe, 13) +
              l(
                `${x} ${y - 13}V${y + 17}M${a} ${b - 13}V${b + 17}`,
                madera,
                14,
              ) +
              pajarito(
                201 + (j === 1 ? 22 : -9),
                (b + y) / 2 - 28,
                [rojo, azul, oro][j],
              ),
          )
          .join(""),
      "dia",
    );
  }
  escena(
    "七",
    "Siete llamas sobre una sola torta. Contalas en fila y seguí la curva de la última gota de glaseado.",
    p("76 210L312 176L319 294L92 323", miel) +
      p(
        "76 210L312 176L313 223Q279 272 254 226Q223 208 182 244Q152 262 129 239Q68 267 76 210",
        nieve,
      ) +
      l("157 99L168 259Q169 329 282 284", rosa, 24) +
      linea(81, 214, 217, coral) +
      serie(7, (i) =>
        g(
          85 + i * 36,
          205 - i * 5,
          1,
          r(-8, -51, 16, 71, i % 2 ? azul : rojo) + gota(0, -70, 0.49, 0, oro),
        ),
      ) +
      sombra(205, 337),
    "hielo",
  );
  escena(
    "八",
    "Ocho brazos de pulpo, cuatro por lado. Los dos brazos largos se abren como los trazos de 八.",
    sombra(201, 337) +
      serie(8, (i) => {
        const lado = i % 2 ? 1 : -1,
          k = Math.floor(i / 2);
        return l(
          `${190 + lado * 10} 147Q${201 + lado * (92 - k * 17)} ${249 - k * 10} ${202 + lado * (154 - k * 40)} ${222 + k * 33}`,
          k === 1 ? rojo : rosa,
          23,
        );
      }) +
      e(189, 129, 88, 75, rosa) +
      e(162, 106, 25, 11, "#FFFFFF77") +
      ojos(207, 134, 1.4) +
      serie(4, (i) => o(40 + i * 21, 188 - i * 34, 6 + i * 2, nieve)),
    "dia",
  );
  escena(
    "九",
    "Una cinta cruza la otra y baja en curva. En las dos cintas del collar contá nueve cuentas.",
    sombra(208, 339) +
      l(
        "167 74Q180 239 69 303M93 175Q255 121 240 180Q182 355 322 285L330 234",
        madera,
        17,
      ) +
      [
        [166, 79],
        [158, 159],
        [132, 232],
        [77, 297],
        [87, 177],
        [234, 159],
        [224, 235],
        [257, 301],
        [328, 244],
      ]
        .map(
          ([x, y], i) =>
            punto(x, y, 30, i % 2 ? jade : coral) + o(x, y, 7, "#904D3C77"),
        )
        .join("") +
      t(331, 109, 69, "9", uva),
    "papel",
  );
  sumar(
    "十",
    "Cruzá las dos varillas del barrilete. En cada lado hay cinco moños. Cinco más cinco son diez.",
    l("81 185L325 174M184 74L199 327", madera, 17) +
      serie(10, (i) =>
        g(
          i < 5 ? 40 : 357,
          102 + (i % 5) * 46,
          1,
          p("-18 -15L18 15V-15L-18 15", i < 5 ? rojo : jade) + o(0, 0, 5, sol),
        ),
      ) +
      l("37 99V292M359 101V291", madera, 3),
  );
  sumar(
    "百",
    "Cien puntos ganan la medalla. La barra de arriba sostiene la cinta que se dobla hasta el premio.",
    linea(89, 110, 227, coral) +
      l("179 111L159 172", rojo, 27) +
      g(
        196,
        224,
        1,
        r(-70, -67, 140, 139, "#F4A91C", 39) +
          r(-56, -53, 112, 112, sol, 31) +
          t(0, 21, 53, "100", cafe),
        -5,
      ),
  );
  sumar(
    "零",
    "Nube arriba y techo abajo. Las gotas se congelan cuando el termómetro llega a cero.",
    l(
      "150 78L248 73M117 103L100 163M126 116L267 113M186 87L196 163",
      gris,
      20,
    ) +
      [154, 238, 151, 238]
        .map((x, i) => gota(x, i < 2 ? 138 : 169, 0.5, -35, nieve))
        .join("") +
      l("196 178Q111 239 77 272M204 184L338 249", nieve, 22) +
      p("118 263L200 207L277 255V322H118", cielo) +
      r(130, 238, 106, 91, nieve, 25) +
      t(186, 308, 70, "0°", mar),
  );
  sumar(
    "年",
    "Primavera, verano, otoño e invierno en un mismo árbol. Recorré las cuatro ramas y bajá por el tronco para completar un año.",
    l(
      "159 63L111 148M162 109L267 97M149 164L266 157M133 161L154 216M72 229L324 222M195 117L206 337",
      madera,
      19,
    ) +
      flor(118, 105, 0.78) +
      flor(157, 69, 0.68) +
      hojaEn(224, 103, -9, 0.68) +
      hojaEn(252, 153, 17, 0.72) +
      hojaEn(126, 209, 160, 0.69, coral) +
      hojaEn(162, 225, 125, 0.57, oro) +
      l("243 222L319 218", nieve, 21) +
      brilla(262, 201, 0.8, nieve),
  );
  sumar(
    "号",
    "Sacá un número. El visor de arriba lo anuncia y la tira de papel de abajo se dobla al salir del mostrador.",
    r(130, 79, 137, 90, mar, 13) +
      r(140, 90, 115, 67, tinta) +
      t(195, 140, 51, "27", rojo) +
      linea(86, 191, 227, madera) +
      p("169 186L271 197L238 327L155 284", nieve) +
      t(219, 265, 44, "27", mar) +
      l("172 188L147 226L254 212L215 303L173 285", cielo, 10),
  );
  sumar(
    "今",
    "El techo protege la fecha de hoy. Mirá la hoja marcada en el calendario y seguí el péndulo de este instante.",
    g(
      199,
      181,
      1,
      r(-53, -51, 106, 102, nieve) +
        r(-53, -51, 106, 27, rojo) +
        t(0, 37, 50, "●", jade),
    ) +
      r(287, 242, 91, 75, nieve, 12) +
      r(287, 242, 91, 20, rojo) +
      t(333, 301, 29, "HOY", mar) +
      l("133 237L250 226L197 323", madera, 16) +
      o(196, 324, 18, oro),
  );
  escena(
    "昨",
    "A la izquierda está la hoja de ayer, que ya arranqué. A la derecha queda el calendario de hoy. Retrocedé un día.",
    sombra() +
      g(
        123,
        188,
        1,
        r(-53, -83, 106, 166, nieve) +
          r(-53, -83, 106, 46, rojo) +
          t(0, 25, 58, "13", mar) +
          r(-33, 48, 65, 12, rosa),
        -6,
      ) +
      r(176, 114, 151, 206, nieve, 16) +
      r(173, 102, 157, 58, azul) +
      l("215 70L166 181M225 145L233 323", mar, 17) +
      t(272, 219, 37, "14", tinta) +
      serie(3, (i) => r(246, 235 + i * 23, 60, 8, cielo)) +
      flecha(137, 66, 180, 0.92, rojo),
    "lila",
  );
  escena(
    "期",
    "En 星期, siete días forman una semana. A la izquierda tachá los siete casilleros. La hoja de la derecha se curva cuando termina el período.",
    sombra() +
      g(
        194,
        197,
        1,
        r(-130, -106, 261, 214, coral, 16) +
          r(-118, -78, 241, 174, nieve) +
          r(-122, -98, 242, 48, rojo) +
          l("-65 -124V-72M-13 -124V-72", tinta, 19) +
          serie(7, (i) =>
            g(
              -99 + (i % 3) * 40,
              -22 + Math.floor(i / 3) * 42,
              1,
              r(-16, -16, 34, 34, menta) + l("-10 -1L-2 8L12 -8", jade, 6),
            ),
          ) +
          p("34 -78H113V77L-25 116Q46 19 34 -78", sol) +
          t(73, 18, 64, "7", cafe) +
          l("54 35H97M50 54H87", madera, 9),
        -5,
      ),
    "hielo",
  );
  escena(
    "分",
    "Dividí la pizza por las líneas de corte. El minutero de la porción de abajo marca el tiempo para compartirla.",
    sombra(198, 362) +
      o(202, 201, 162, nieve) +
      o(202, 201, 143, madera) +
      o(202, 201, 130, sol) +
      serie(8, (i) =>
        g(
          202,
          201,
          1,
          o(12, -102, 17, rojo) + e(-13, -81, 9, 17, jade),
          45 * i,
        ),
      ) +
      l(
        "179 75Q222 171 339 184M149 109L74 204M125 203L258 191Q234 341 178 291M166 209L93 304",
        madera,
        20,
      ) +
      reloj(283, 288, 0.97, "0 -32V0H29"),
    "rosa",
  );
}
