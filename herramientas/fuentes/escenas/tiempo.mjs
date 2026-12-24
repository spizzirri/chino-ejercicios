// Tiempo, objetos y lenguaje
import {
  rosa,
  oro,
  sol,
  azul,
  cielo,
  mar,
  jade,
  menta,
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
  cara,
  persona,
  burbuja,
  reloj,
  manzana,
  libro,
  flecha,
  helado,
  linea,
  pajarito,
} from "./dibujo.mjs";
export function tiempo({ escena, sumar }) {
  sumar(
    "钟",
    "A la izquierda cuelga la pesa con su cadena. A la derecha, la caja del reloj sostiene el péndulo largo.",
    r(82, 124, 105, 92, miel) +
      l(
        "138 73L65 203M132 133L185 120M110 174L175 159M94 221L182 203M127 180L130 282L179 251",
        madera,
        14,
      ) +
      g(
        131,
        245,
        1,
        r(-34, -29, 67, 77, oro, 17) + r(-23, -18, 46, 53, sol, 13),
        -9,
      ) +
      reloj(251, 171, 1.05) +
      l("236 80L250 321", miel, 14) +
      o(250, 311, 31, oro),
  );
  sumar(
    "候",
    "La persona de la izquierda hace una pausa. Al lado del cartel mira el reloj y espera el momento de salir.",
    l("132 81Q79 171 66 215M120 160V304M156 155L161 251", mar, 17) +
      r(174, 135, 142, 102, nieve) +
      reloj(244, 183, 0.89) +
      linea(181, 145, 128, oro) +
      linea(175, 238, 137, madera) +
      l("225 197L160 305M236 236L333 305", cafe, 18) +
      r(178, 269, 46, 38, miel, 11) +
      l("189 268V257H207V267", cafe, 6),
  );
  sumar(
    "午",
    "El sol de mediodía toca el cartel de las doce. La barra cruza el poste y abajo queda una sombra corta.",
    l("162 74L118 162", oro, 24) +
      r(134, 102, 155, 64, nieve, 13) +
      linea(81, 208, 246, madera) +
      l("195 133L206 327", cafe, 20) +
      t(220, 148, 36, "12:00", rojo) +
      sombra(215, 341, 54),
  );
  sumar(
    "现",
    "现在, ahora mismo. La claqueta está junto a la cámara y las patas del trípode se abren. La luz roja indica que ya estamos en vivo.",
    linea(87, 126, 72, gris) +
      linea(87, 187, 71, gris) +
      l(
        "116 132L119 241M72 263L164 228M211 128L139 307M228 210L267 297L321 249",
        tinta,
        19,
      ) +
      r(230, 301, 144, 53, rojo, 14) +
      punto(250, 328, 10, nieve) +
      t(311, 337, 25, "VIVO", nieve) +
      punto(245, 81, 19, rojo) +
      r(308, 241, 26, 54, tinta),
  );
  sumar(
    "话",
    "Mis palabras salen a la izquierda y llegan al micrófono. A la derecha, las líneas del altavoz devuelven mi voz.",
    l("126 79L167 113M69 180L128 158L115 280L174 236", jade, 18) +
      cara(128, 98, 0.61) +
      r(200, 96, 64, 82, gris, 29) +
      l("280 105L188 142M167 189L324 173M226 132V230", tinta, 17) +
      r(182, 226, 117, 84, mar) +
      e(242, 265, 38, 36, cielo) +
      o(242, 265, 22, azul) +
      burbuja(323, 101, 0.87, "…"),
  );
  sumar(
    "机",
    "El robot es una máquina. A la izquierda sostiene un celular en su soporte, a la derecha camina con patas articuladas.",
    r(84, 66, 87, 101, mar, 17) +
      r(96, 79, 62, 68, cielo, 9) +
      o(128, 156, 5, nieve) +
      l(
        "74 167L170 153M127 166L133 319M131 171L68 272M150 193L172 212M192 147L155 302M210 151L258 147L273 276L327 266V237",
        gris,
        20,
      ) +
      [
        [127, 167],
        [191, 146],
        [156, 302],
        [275, 274],
        [67, 272],
      ]
        .map(([x, y]) => punto(x, y, 17, mar))
        .join("") +
      r(182, 89, 94, 58, jade, 17) +
      o(207, 118, 8, nieve) +
      o(251, 118, 8, nieve),
  );
  sumar(
    "书",
    "Abrí el libro. La línea larga es el lomo, las dos curvas siguen los renglones y la rayita de arriba es el señalador.",
    l("138 149L255 140L237 190M97 211L287 201Q300 306 237 265", cielo, 15) +
      l("187 78L196 329", rojo, 14) +
      p("254 70L299 70L291 134L272 111L254 122", jade),
  );
  for (const [h, este] of [
    ["东", true],
    ["西", false],
  ]) {
    escena(
      h,
      este
        ? "Al este sale el sol. El rayo vertical baja hasta el agua y se abre en dos reflejos. En 东西, los dos puntos cardinales juntos significan «cosas»."
        : "Al oeste el sol se esconde detrás del muelle. La baranda y los dos cabos caen sobre el reflejo. En 东西, este y oeste juntos significan «cosas».",
      p("0 213H400V400H0", este ? azul : uva) +
        o(196, este ? 148 : 207, 96, oro) +
        e(191, este ? 124 : 193, 65, 44, sol) +
        r(0, 215, 400, 180, este ? azul : uva, 0) +
        nubeEn(57, 99, 0.61) +
        nubeEn(335, 125, 0.62) +
        (este
          ? l(
              "106 144L289 125M187 68L137 219L268 209M194 168L201 298L157 288M141 250L107 304M247 244L298 298",
              miel,
              27,
            ) + flecha(328, 64, -90, 0.56, rojo)
          : l(
              "121 110L270 94M94 169L125 290M113 174L294 158L250 277M132 281L252 267",
              madera,
              31,
            ) +
            l("158 119L144 236M205 112Q191 240 263 216", sol, 15) +
            flecha(330, 169, 90, 0.55, mar)) +
        serie(4, (i) => r(124 + i * 13, 235 + i * 32, 154 - 24 * i, 9, sol)) +
        t(52, 64, 45, este ? "E" : "O", mar),
      este ? "dia" : "rosa",
    );
  }
  sumar(
    "服",
    "La ropa está en dos perchas. Dos dobleces cruzan el pantalón y dos cintas se cruzan en el vestido.",
    l(
      "102 98L66 298M121 101L168 96L142 278L125 268M121 161L140 156M116 208L142 201",
      uva,
      15,
    ) +
      l(
        "212 96L272 80L225 139M191 91L197 303M209 188L271 178L206 281M210 207L339 289",
        rojo,
        15,
      ) +
      g(226, 89, 1, l("-19 -14Q0 -30 2 -5L-50 13H56L2 -5", madera, 7)) +
      g(120, 90, 1, l("-19 -14Q0 -30 2 -5L-50 13H56L2 -5", madera, 7)),
  );
  sumar(
    "票",
    "La ventanilla tiene tres paneles. Debajo del mostrador, una mano te alcanza el boleto para el cine.",
    linea(144, 82, 114, oro) +
      r(116, 114, 158, 69, cielo) +
      serie(2, (i) => r(162 + i * 46, 98, 16, 78, madera)) +
      linea(152, 200, 94, madera) +
      linea(91, 238, 227, cafe) +
      l("144 261L118 304M247 258L287 303", gris, 21) +
      g(
        198,
        276,
        1,
        r(-65, -24, 130, 53, oro) +
          serie(4, (i) => o(32, i * 12 - 20, 4, cafe)) +
          brilla(-17, 0, 0.69, nieve),
        -15,
      ) +
      l("195 236L187 300", piel, 21),
  );
  sumar(
    "语",
    "Una persona habla junto al pizarrón. Las líneas de la derecha agrupan saludos en varios idiomas y el libro queda abajo.",
    l("120 86L152 112M62 183L112 170L108 274L167 246", jade, 22) +
      cara(131, 91, 0.65) +
      r(167, 94, 145, 110, pino) +
      l("192 105L290 96M220 115L211 197M189 155L257 145V192", menta, 12) +
      linea(156, 211, 167, madera) +
      libro(233, 270, 0.55) +
      burbuja(70, 76, 0.66, "Hi") +
      burbuja(312, 61, 0.79, "Hola"),
  );
  sumar(
    "课",
    "En clase la maestra sostiene un libro y explica la lección. Los cuadros del pizarrón y las patas del atril forman la derecha.",
    l("118 88L149 116M68 185L118 172L109 278L169 240", rosa, 18) +
      cara(129, 93, 0.65) +
      r(176, 101, 103, 74, jade) +
      l("204 137L257 128M199 172L256 155", menta, 12) +
      l("221 104L228 326M220 211L142 288M235 211L335 281", madera, 17) +
      linea(165, 211, 151, madera) +
      libro(66, 187, 0.36) +
      t(268, 83, 36, "1+2", mar),
  );
  sumar(
    "文",
    "Una gota de tinta sobre el papel y dos pinceladas cruzadas. Así empieza la escritura.",
    gota(183, 83, 0.87, -52, tinta) +
      g(
        192,
        142,
        1,
        r(-103, -15, 183, 30, madera) +
          r(51, -15, 23, 30, oro) +
          p("74 -17L120 0L74 17", tinta),
        -7,
      ) +
      l("196 148Q173 223 85 291M129 189Q227 286 333 301", mar, 21),
  );
  escena(
    "的",
    "我的书包, mi mochila. La etiqueta de la izquierda indica de quién es. A la derecha, la correa se curva sobre el bolsillo.",
    sombra() +
      l("230 66L192 183M235 69Q118 45 101 167", mar, 24) +
      r(143, 102, 166, 209, azul, 46) +
      r(169, 156, 125, 128, cielo, 18) +
      r(172, 177, 116, 17, mar) +
      l("225 153Q306 132 262 286L228 282", mar, 19) +
      amor(218, 221, 1.03) +
      g(
        124,
        209,
        1,
        r(-47, -67, 94, 134, nieve, 12) +
          o(0, -45, 11, oro) +
          r(-33, -20, 66, 9, gris) +
          t(0, 23, 33, "LIN", mar) +
          r(-30, 37, 60, 8, menta),
        -8,
      ),
    "hielo",
  );
  escena(
    "呢",
    "Yo ya respondí. ¿Y vos? La pregunta sale del globito a la izquierda, recorre la bufanda y vuelve a la otra persona.",
    sombra() +
      persona(201, 85, 1.13, uva, true, "-28 70L-78 179M28 70L81 103") +
      persona(306, 185, 0.68, jade) +
      burbuja(112, 171, 0.99, "¿Y?") +
      r(174, 116, 109, 45, oro, 20) +
      l(
        "180 99Q192 195 101 302M274 181L218 242M203 191Q170 335 322 246",
        rosa,
        24,
      ) +
      cara(201, 83, 0.79) +
      burbuja(308, 89, 0.68, "?"),
    "lila",
  );
  escena(
    "了",
    "¡Listo, terminé! Una cinta se dobla desde la bandera y termina en el gancho de la medalla al cruzar la meta.",
    sombra() +
      l("110 69V328M306 68V328", cafe, 13) +
      p("110 83H307V142H110", rojo) +
      serie(6, (i) => r(111 + i * 32, 83 + (i % 2) * 29, 32, 30, nieve, 0)) +
      l("116 106L254 91L202 149Q279 280 158 275", oro, 30) +
      o(180, 274, 71, oro) +
      o(180, 274, 60, jade) +
      l("141 270L169 296L222 247", nieve, 17) +
      brilla(51, 153) +
      brilla(332, 211),
    "papel",
  );
  sumar(
    "吧",
    "El globo dice «¿Vamos?». El bolsillo y el cierre curvo de la mochila acompañan la sugerencia de salir.",
    burbuja(111, 178, 1.04, "¿Vamos?") +
      r(172, 122, 117, 76, coral, 14) +
      l("218 132L217 178M184 194L281 181", madera, 14) +
      l("168 126Q153 291 222 289Q336 310 330 221", madera, 20) +
      r(206, 160, 25, 24, oro),
  );
  sumar(
    "不",
    "La barrera cruza el camino. El cartel rojo con la diagonal dice que no se puede pasar.",
    linea(103, 117, 206, rojo) +
      l("218 114L82 267M183 151L196 321M236 192L310 256", gris, 20) +
      l("94 89L304 305", rojo, 27),
  );
  escena(
    "很",
    "El cono de la izquierda es chico. A la derecha apilá bochas de helado hasta que sea muy alto, 很高.",
    sombra(207, 344) +
      helado(122, 205, 0.89, [jade]) +
      helado(226, 183, 1.37, [rosa, lila, oro]) +
      l(
        "135 75L85 154M139 144L68 252M282 164L246 215M201 173L336 274",
        coral,
        17,
      ) +
      gota(322, 254, 0.96, -43, rosa) +
      punto(233, 41, 21, rojo) +
      brilla(320, 91) +
      l("182 183L198 304L239 264", miel, 19),
    "papel",
  );
  escena(
    "也",
    "El pato grande nada. El patito también. La curva larga es su lomo y el cuello baja hasta el ala.",
    p("0 242Q180 186 400 239V400H0", azul) +
      p(
        "80 219Q168 161 260 156L249 215Q265 299 314 226Q343 340 203 329Q117 329 80 219",
        oro,
      ) +
      l("178 81L185 247", oro, 65) +
      o(185, 99, 53, sol) +
      o(205, 83, 8, tinta) +
      p("225 95L274 113L228 124", coral) +
      p("118 153Q182 216 258 203Q173 325 118 153", sol) +
      g(
        66,
        286,
        0.55,
        e(0, 0, 74, 42, sol) +
          o(46, -39, 35, oro) +
          o(55, -48, 7, tinta) +
          p("73 -45L110 -29L73 -19", coral),
      ) +
      l("44 329H114M170 346H314", nube, 10),
    "dia",
  );
  sumar(
    "都",
    "Todos los pájaros volvieron. Revisá las ramas, las dos ventanas del nido y el poste de la bandera. Ya no falta ninguno.",
    linea(116, 119, 77, cafe) +
      l(
        "144 68L149 158M76 172L221 154M225 101Q174 196 64 269M232 115L244 336",
        madera,
        14,
      ) +
      r(119, 188, 91, 116, miel) +
      r(132, 198, 65, 89, cafe) +
      r(129, 236, 74, 10, miel) +
      pajarito(149, 222, oro) +
      g(167, 267, 0.62, pajarito(0, 0, rojo)) +
      g(166, 92, 0.65, pajarito(0, 0, azul)) +
      g(102, 167, 0.58, pajarito(0, 0, rojo)) +
      p("236 115L317 122L269 180L299 233L238 217", azul),
  );
  sumar(
    "和",
    "Un chico y una chica comparten la merienda. A la izquierda se abren las ramas y a la derecha está el canasto que los une.",
    l(
      "201 86L95 120M70 172L202 151M142 111L149 322M145 169L68 273M161 201L196 224",
      madera,
      19,
    ) +
      hojaEn(113, 115, -133, 0.72) +
      hojaEn(156, 99, 7, 0.81) +
      g(
        260,
        211,
        1,
        r(-56, -41, 112, 86, madera, 14) +
          l("-42 -22Q0 -115 42 -22", cafe, 11) +
          r(-54, -34, 110, 16, oro) +
          manzana(-13, -37, 0.68) +
          manzana(21, -39, 0.61, jade),
        -5,
      ),
  );
  escena(
    "还",
    "Miro el reloj y todavía sigo en la parada. El cartel se apoya en el poste y abajo se curva el cordón de la vereda.",
    sombra() +
      persona(116, 112, 0.94, uva) +
      r(160, 101, 155, 53, mar) +
      t(232, 129, 25, "BUS", nieve) +
      linea(171, 145, 124, mar) +
      l("226 131L155 239M214 158L223 272M251 187L298 230", gris, 20) +
      r(184, 140, 109, 92, nieve) +
      reloj(239, 182, 0.82) +
      l("119 90L142 114M80 182L120 176L132 260", uva, 18) +
      cara(116, 115, 0.65) +
      l("78 277Q170 323 326 300", gris, 19) +
      l("213 154L222 297", gris, 16) +
      reloj(239, 182, 0.82) +
      l("94 279Q155 259 225 301", gris, 18),
  );
}
