// Acciones
import {
  oro,
  sol,
  azul,
  cielo,
  mar,
  jade,
  hoja,
  pino,
  piel,
  cafe,
  madera,
  miel,
  tinta,
  uva,
  nieve,
  gris,
  coral,
  rojo,
  r,
  e,
  o,
  p,
  l,
  g,
  serie,
  sombra,
  brilla,
  hojaEn,
  nubeEn,
  astro,
  cara,
  persona,
  burbuja,
  manzana,
  moneda,
  casa,
  libro,
  flecha,
  pie,
  arbol,
  linea,
} from "./dibujo.mjs";
export function acciones({ escena, sumar }) {
  escena(
    "有",
    "El árbol tiene manzanas. La rama cruza la copa y el canasto de abajo ya tiene tres filas llenas.",
    arbol(176, 309, 1.79) +
      sombra(195, 321) +
      l("95 133L310 119M187 64Q138 201 74 258", madera, 24) +
      manzana(103, 135, 0.89) +
      manzana(201, 75, 0.91) +
      manzana(286, 133, 0.92) +
      g(
        215,
        241,
        1,
        r(-67, -62, 126, 129, madera) +
          l("-53 71L-45 -66Q10 -151 51 -54L45 66", cafe, 19) +
          serie(3, (i) =>
            g(
              0,
              -42 + i * 41,
              1,
              manzana(-31, 0, 0.68) +
                manzana(21, 0, 0.68) +
                r(-60, 8, 107, 12, miel),
            ),
          ),
        -5,
      ) +
      persona(327, 192, 0.63, uva) +
      manzana(301, 243, 0.63),
    "jardin",
  );
  escena(
    "在",
    "Estoy en la plaza. Buscame en el columpio, entre el travesaño de arriba y el asiento de abajo.",
    p("0 300H400V400H0", hoja) +
      arbol(335, 305, 0.8) +
      l(
        "122 140L126 317M270 119L311 288M156 132L163 279M270 121L274 277",
        mar,
        8,
      ) +
      l(
        "121 140L270 118M188 65L63 270M125 188L132 316M173 222L276 208M214 161L220 274M158 287L311 282",
        madera,
        20,
      ) +
      persona(218, 186, 0.61, oro) +
      g(
        218,
        81,
        0.71,
        p("0 90Q-82 -15 0 -24Q82 -21 0 90", rojo) + o(0, 21, 18, nieve),
      ),
  );
  const prado =
    p("0 179H400V400H0", hoja) +
    p("12 400L178 178H222L388 400", miel) +
    nubeEn(76, 72, 0.73) +
    arbol(345, 198, 0.9);
  escena(
    "来",
    "¡Vení! La persona viene de frente con los brazos abiertos. Las dos diagonales de abajo se acercan a tus pies.",
    prado +
      sombra() +
      l("198 205L87 294M209 205L330 296", mar, 39) +
      pie(85, 298) +
      pie(328, 299) +
      l("94 205L306 197", piel, 35) +
      r(143, 113, 112, 119, rojo, 29) +
      l("138 124L263 114M138 152L166 177M243 133L220 172", oro, 22) +
      l("118 205L282 199", coral, 32) +
      cara(192, 88, 1.18) +
      flecha(194, 283, 90, 1.12, jade) +
      serie(3, (i) =>
        g(
          27 + i * 32,
          345 - i * 18,
          0.6,
          l("0 0V-72", pino, 7) + e(0, -76, 14, 40, oro),
        ),
      ),
    "dia",
  );
  escena(
    "去",
    "Voy hacia la casa. Veo la mochila de espaldas, los brazos cruzan el camino y los pies apuntan hacia allá.",
    prado +
      casa(315, 119, 0.64) +
      sombra() +
      l("184 215L135 286L242 279M232 248L269 315", mar, 34) +
      pie(139, 284) +
      pie(270, 318) +
      l("73 218L328 203", piel, 31) +
      r(139, 121, 125, 132, azul, 32) +
      o(190, 96, 54, cafe) +
      p("128 91Q182 -14 251 85L204 77L166 104", cafe) +
      r(148, 131, 106, 111, rojo, 23) +
      r(158, 183, 86, 49, coral) +
      linea(143, 149, 112, oro) +
      flecha(194, 173, -90, 0.98, nieve) +
      flecha(199, 351, -90, 0.65, jade),
    "dia",
  );
  escena(
    "看",
    "Poné una mano sobre el ojo para mirar a lo lejos. Arriba seguí los dedos, abajo el párpado, el iris y el borde del ojo.",
    o(203, 212, 150, piel) +
      p("128 256Q194 144 276 244Q203 371 128 256", nieve) +
      e(201, 251, 42, 54, mar) +
      o(201, 250, 28, tinta) +
      o(216, 234, 11, nieve) +
      l("143 233Q201 161 260 223M157 290Q214 320 251 286", cafe, 14) +
      p("47 281L103 144L172 85L276 102L317 180L165 192L94 315", miel) +
      l(
        "251 83L139 103M142 136L259 122M84 187L314 166M185 98Q135 223 70 298",
        piel,
        34,
      ) +
      r(41, 267, 73, 66, azul, 19) +
      astro(317, 54, 0.62),
    "dia",
  );
  escena(
    "说",
    "La persona habla en el atril. A la izquierda hay un micrófono y arriba salen dos ondas de voz. Las patas sostienen el atril.",
    sombra() +
      persona(221, 116, 0.95, azul) +
      l("132 121L131 160", gris, 13) +
      l("123 80L156 106M67 178L115 160L113 291L168 241", gris, 21) +
      g(136, 101, 1, r(-17, -38, 34, 76, mar, 17) + o(0, -24, 24, tinta), -50) +
      l("194 94L215 117M266 66L239 119", oro, 19) +
      r(179, 140, 105, 71, madera, 19) +
      r(203, 161, 70, 29, miel) +
      l("197 224L150 308M233 202L251 300L312 296L324 245", cafe, 18) +
      cara(221, 117, 0.75) +
      burbuja(316, 79, 0.82, "…"),
  );
  escena(
    "读",
    "Leé en voz alta. Los trazos de la izquierda siguen al lector y los de la derecha recorren las líneas del libro sobre el atril.",
    sombra() +
      persona(116, 109, 1.02, jade, false, "-28 70L-51 75M28 70L60 102") +
      l("123 84L161 114M69 178L121 160L116 277L163 240", jade, 21) +
      cara(125, 103, 0.79) +
      burbuja(68, 58, 0.76, "…") +
      l("225 179L159 309M250 260L298 311", madera, 27) +
      linea(169, 255, 136, cafe) +
      libro(240, 187, 0.83, rojo) +
      l("194 118L281 108M225 79L231 147", oro, 16) +
      l("174 164L279 157M192 189L208 202M185 215L201 229", cielo, 18) +
      l("224 183Q224 280 160 311", madera, 16),
    "hielo",
  );
  sumar(
    "写",
    "El gancho de arriba sujeta el papel. El lápiz baja en zigzag y la línea inferior subraya lo que acabo de escribir.",
    l("129 93L116 157M140 104L272 92L252 130", azul, 20) +
      linea(176, 167, 71, cielo) +
      l("164 127L143 214L262 189L213 289M98 262L234 252", mar, 11) +
      g(
        260,
        245,
        1,
        r(-12, -74, 24, 135, oro) +
          p("-12 61H12L0 89", madera) +
          r(-12, -77, 24, 21, rojo),
        30,
      ),
  );
  sumar(
    "学",
    "Tres destellos de una idea asoman sobre la gorra de graduación. Los libros apilados y la cinta que cuelga me recuerdan estudiar.",
    l("136 100L161 129M181 83L202 112M253 74L223 124", oro, 24) +
      l("110 147L99 198M121 155L283 140L266 177", tinta, 25) +
      l("147 189L242 178L199 218Q225 284 167 295", sol, 18) +
      linea(99, 241, 215, rojo) +
      brilla(89, 82, 0.69) +
      brilla(289, 64, 0.59),
  );
  sumar(
    "习",
    "El pichón practica el vuelo. El borde del ala hace un gancho y las dos plumas interiores apuntan en direcciones distintas.",
    l("126 106L261 90Q251 275 180 266", coral, 20) +
      l("142 139L172 162M112 232L206 182", sol, 19) +
      l("53 153Q16 115 57 84M53 84L27 85M57 84L48 109", nieve, 10),
  );
  escena(
    "做",
    "Hago un banquito. A la izquierda está el carpintero, en el centro el martillo y el asiento, y a la derecha se cruzan las patas.",
    sombra() +
      persona(107, 115, 0.99, azul, false, "-27 68L-44 95M27 68L72 49") +
      l("131 86L66 207M114 164V305", mar, 21) +
      cara(119, 111, 0.76) +
      l("140 166L214 153M172 88L166 209", madera, 22) +
      r(136, 78, 75, 33, gris) +
      r(133, 207, 83, 68, madera) +
      r(153, 223, 45, 32, miel) +
      l(
        "242 83L212 197M238 162L315 146M261 166L196 295M219 206L337 302",
        madera,
        26,
      ) +
      linea(208, 198, 118, cafe) +
      o(253, 241, 9, gris) +
      r(200, 75, 66, 27, cafe),
    "papel",
  );
  sumar(
    "买",
    "La manija se dobla sobre la canasta. Dos monedas pagan las compras y los pliegues de abajo sostienen lo que compré.",
    l("119 113L273 96L246 137", cafe, 24) +
      moneda(160, 145, 0.58) +
      moneda(140, 186, 0.65) +
      linea(101, 227, 196, madera) +
      l("192 126Q194 211 102 309M208 232L278 315", miel, 21) +
      manzana(220, 190, 0.95) +
      hojaEn(228, 203, -20, 0.98),
  );
}
