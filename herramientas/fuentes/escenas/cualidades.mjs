// Cantidades, cualidades y comida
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
  pino,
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
  cara,
  reloj,
  flor,
  pie,
  globo,
  linea,
} from "./dibujo.mjs";
export function cualidades({ escena, sumar }) {
  escena(
    "多",
    "Muchos globos en dos racimos. En cada uno seguí la curva de la cinta hasta el moño.",
    nubeEn(69, 228, 0.75) +
      nubeEn(336, 82, 0.75) +
      serie(2, (i) =>
        g(
          i ? -12 : 0,
          i * 116,
          1,
          l("122 210Q261 155 244 83M123 210L140 105M123 210L190 69", mar, 5) +
            globo(244, 93, i ? uva : rojo) +
            globo(141, 116, i ? jade : azul) +
            globo(193, 73, i ? coral : oro) +
            l("153 129L185 154", rosa, 16) +
            p("120 209L85 185L87 222L154 196L154 230", rojo),
          i ? -4 : 0,
        ),
      ) +
      l("140 316Q77 332 91 368", rojo, 8),
    "dia",
  );
  sumar(
    "少",
    "Queda muy poca arena entre los dos bordes del reloj. Un último hilo cae hacia el montoncito.",
    p("93 83H307L257 133L206 188H189L130 141", cielo + "77") +
      p("129 136H268L202 189", oro) +
      l("138 141L110 204M254 133L301 178M245 175Q252 260 101 323", madera, 17) +
      l("189 80L200 212", oro, 16) +
      p("100 82H292L259 133L129 136", cielo + "99") +
      o(199, 239, 8, oro) +
      o(198, 265, 6, oro),
  );
  sumar(
    "小",
    "Compará el brote con la vaquita de San Antonio. El tallo se dobla entre dos hojitas muy pequeñas.",
    l("104 226Q198 149 304 218", hoja, 6) +
      l("191 85Q203 100 196 162", hoja, 14) +
      hojaEn(197, 165, -60, 0.37) +
      hojaEn(197, 165, 0, 0.38) +
      l("70 343H321M70 333V353M321 333V353", miel, 4),
  );
  sumar(
    "好",
    "La mujer y el chico se dan la mano. Los brazos se juntan en el medio. ¡Qué bueno estar juntos!",
    amor(207, 59, 1.35) +
      amor(163, 79, 0.55) +
      amor(251, 79, 0.55) +
      l("64 181L84 176M302 190L335 191", piel, 13) +
      g(
        236,
        126,
        1,
        p("-45 0Q23 -74 56 6L32 14H-47", oro) + r(-53, 0, 115, 12, coral),
        -4,
      ) +
      l("152 235L174 276", rojo, 20),
  );
  sumar(
    "高",
    "De abajo hacia arriba, puerta, ventana, tejado y chimenea. ¡Qué alto es el edificio!",
    l("176 63L209 83V112", madera, 21) +
      r(99, 195, 24, 123, miel) +
      r(238, 199, 30, 118, miel) +
      linea(107, 211, 146, coral),
  );
  sumar(
    "兴",
    "Salto de alegría con los brazos abiertos. Los tres chorros de papelitos salen disparados hacia arriba.",
    l("109 126L152 163M164 97L197 136M250 94L210 187", oro, 18) +
      l("76 208Q194 187 330 204", coral, 13) +
      l("220 229L287 301", mar, 19) +
      pie(291, 301),
  );
  sumar(
    "漂",
    "En 漂亮, las tres gotas a la izquierda salpican el espejo. A la derecha se ve un vestido lindo, con corsé y falda.",
    e(213, 147, 88, 98, "#FFFFFF30") +
      gota(127, 104, 0.81, -52) +
      gota(103, 157, 0.76, -58) +
      gota(122, 248, 1.6, 21) +
      l("145 236L314 220M212 233L185 300", uva, 13) +
      brilla(331, 84, 1, nieve),
  );
  escena(
    "亮",
    "En 漂亮 brilla un farol. Arriba cuelga del gancho, en el medio tiene ventanas de luz y abajo se curvan las borlas.",
    brilla(56, 161) +
      brilla(337, 81, 1.1, nieve) +
      o(202, 179, 146, "#FFCF5B33") +
      l("183 65L216 87L195 112", oro, 19) +
      l("165 220Q176 270 121 324M186 225Q191 346 301 301L311 266", rojo, 24) +
      e(200, 168, 103, 86, rojo) +
      e(200, 167, 70, 81, oro) +
      e(200, 164, 44, 61, sol) +
      r(110, 99, 184, 32, madera) +
      r(94, 195, 200, 41, madera, 18) +
      r(94, 215, 24, 48, oro) +
      r(268, 214, 24, 39, oro) +
      r(149, 135, 108, 52, "#FFFAB6", 14),
    "noche",
  );
  sumar(
    "忙",
    "Una mano en el reloj y otra llena de papeles. El cuerpo junto al escritorio muestra lo ocupado que estoy.",
    l("84 217L96 158L123 134L175 154", azul, 16) +
      cara(123, 87, 0.65) +
      r(169, 179, 159, 85, madera) +
      r(188, 198, 121, 49, miel) +
      r(232, 214, 37, 11, cafe) +
      reloj(235, 100, 0.96) +
      l("128 167L131 302", mar, 12),
  );
  escena(
    "快",
    "¡Qué rápido! El corredor cruza la cinta de llegada. A la izquierda queda el poste con dos banderines.",
    sombra() +
      l("0 333H400", coral, 37) +
      l("120 82V322", mar, 25) +
      p("122 120L59 193L103 222L123 161L177 186L187 142", oro) +
      l("208 203Q200 264 144 310M215 211L322 309", mar, 33) +
      pie(144, 311) +
      pie(329, 310) +
      l("209 145L265 146L258 196M211 135L176 157", piel, 26) +
      r(181, 106, 57, 119, jade, 24) +
      cara(208, 74, 0.78) +
      l("124 215Q220 193 355 206", rojo, 26) +
      serie(3, (i) => r(12, 235 + i * 24, 52 + i * 14, 8, nieve)),
    "dia",
  );
  escena(
    "慢",
    "El caracol avanza despacio. Los ojos salen del cuello largo, la concha tiene franjas y la cola se arrastra por el suelo.",
    sombra() +
      l("68 324H354", hoja, 13) +
      p("75 144Q107 179 148 133L161 245Q315 273 356 315Q94 363 87 295", miel) +
      l("93 192L84 127M133 180L156 106", madera, 22) +
      o(85, 120, 23, nieve) +
      o(155, 101, 23, nieve) +
      o(77, 120, 10, tinta) +
      o(147, 101, 10, tinta) +
      l("77 207Q96 227 114 207", cafe, 7) +
      e(229, 160, 101, 109, coral) +
      e(226, 147, 75, 86, oro) +
      l("179 94Q306 46 262 153Q220 221 187 159Q173 118 231 117", madera, 19) +
      l("156 173L293 157M164 216L279 201", miel, 19) +
      l("187 231Q250 310 326 315M250 233L161 310", madera, 15) +
      e(122, 83, 11, 13, oro) +
      flor(124, 78, 0.66),
    "jardin",
  );
  escena(
    "新",
    "La caja todavía tiene el moño y los cordones cruzan una zapatilla recién estrenada. ¡Todo nuevo!",
    sombra() +
      r(72, 125, 131, 159, coral) +
      r(54, 107, 163, 45, rojo) +
      l(
        "142 120Q61 48 127 60Q172 55 147 120Q227 29 217 92Q217 120 142 120V274",
        sol,
        23,
      ) +
      linea(76, 188, 118, oro) +
      linea(86, 224, 121, oro) +
      l("146 211L100 277M152 213L196 257", sol, 19) +
      p(
        "222 108L301 90L285 202Q285 236 349 277Q370 301 337 321L180 326Q153 299 189 244",
        mar,
      ) +
      p("228 131L300 99L293 171L216 187", azul) +
      l(
        "222 125L278 92M211 178L321 166M230 212L296 194M218 241L301 228",
        nieve,
        14,
      ) +
      l("265 187L279 313", cielo, 20) +
      r(169, 304, 193, 34, nieve, 16) +
      brilla(335, 71) +
      brilla(64, 57, 0.7),
    "hielo",
  );
  escena(
    "错",
    "El lápiz de la izquierda se equivocó. En la hoja cuadriculada, la maestra marcó el error con una cruz roja.",
    sombra() +
      g(
        130,
        189,
        1,
        r(-39, -113, 78, 172, oro) +
          r(-38, -116, 76, 39, rosa) +
          r(-39, -80, 78, 20, gris) +
          p("-38 58H38L0 134", miel) +
          p("-12 110H12L0 134", tinta) +
          l("-36 -32H36M-36 15H36", coral, 12),
        17,
      ) +
      g(
        252,
        216,
        1,
        r(-78, -133, 165, 267, azul, 14) +
          r(-69, -123, 147, 241, nieve) +
          serie(5, (i) => r(-68, -66 + 42 * i, 145, 7, cielo)) +
          serie(3, (i) => r(-48 + i * 48, -133, 13, 45, mar)) +
          l("-38 28L44 101M44 28L-38 101", rojo, 20),
        -6,
      ) +
      t(353, 105, 68, "!", rojo) +
      g(147, 252, 1, r(-27, -44, 57, 84, rosa) + r(-27, 5, 57, 19, mar), -21),
    "papel",
  );
  escena(
    "真",
    "¿Es auténtico el certificado? Seguí el gancho, los renglones y las dos cintas del sello que confirma que es verdadero.",
    sombra(201, 363) +
      r(104, 96, 197, 173, madera) +
      r(120, 113, 164, 144, nieve) +
      l("195 66V139", tinta, 24) +
      linea(128, 109, 150, oro) +
      r(145, 142, 107, 105, cielo) +
      serie(3, (i) => linea(162, 177 + i * 27, 75, mar)) +
      linea(82, 261, 239, miel) +
      p(
        "179 247L86 330L128 322L130 352L202 280L263 354L270 324L307 328L227 240",
        rojo,
      ) +
      o(199, 262, 53, oro) +
      o(199, 262, 43, sol) +
      l("174 262L193 280L228 239", pino, 15) +
      brilla(324, 128) +
      brilla(65, 180, 0.7),
    "hielo",
  );
  sumar(
    "贵",
    "Sobre la balanza hay un lingote. Abajo cuelgan las cintas de su etiqueta. ¡Qué caro!",
    l("188 66V160", madera, 13) +
      linea(82, 180, 244, cafe) +
      r(143, 186, 114, 102, oro, 22) +
      r(158, 200, 85, 71, nieve) +
      t(211, 247, 32, "¥", rojo) +
      p(
        "183 259L105 330L134 321L139 342L201 271L258 350L265 329L284 322L219 265",
        coral,
      ),
  );
  escena(
    "白",
    "Un rodillo deja pintura blanca en la pared azul. La curva es el mango y las tres barras son pasadas de pintura.",
    sombra(202, 351) +
      p(
        "95 148L282 133L275 313L238 301L211 314L195 296L133 315L113 280",
        nieve,
      ) +
      l(
        "179 77L141 154L106 157L135 289M118 158L265 146L255 293M128 216L243 209M138 273L242 269",
        nieve,
        39,
      ) +
      l("185 54L147 114L281 97L283 150", gris, 14) +
      l("185 49L150 110", oro, 32) +
      g(
        188,
        152,
        1,
        r(-102, -32, 204, 70, nube, 16) +
          r(-102, -29, 192, 54, nieve, 13) +
          r(-100, 12, 198, 12, "#CADDE8"),
        -5,
      ) +
      l("145 282V328M235 277V312M199 280V298", nieve, 13) +
      gota(310, 262, 0.57, 0, nieve) +
      brilla(75, 72, 0.86, nieve),
    "noche",
  );
  escena(
    "红",
    "Seguí el hilo rojo que se enreda a la izquierda y se enrolla en el carrete de la derecha. Todo sale del mismo hilo.",
    sombra(207, 306) +
      l(
        "242 242Q181 232 81 293Q34 319 58 258Q82 202 165 217Q78 256 94 192L143 73Q178 39 171 136L79 222Q41 174 150 179",
        rojo,
        23,
      ) +
      r(211, 169, 92, 99, rojo) +
      serie(5, (i) => l("215 " + (186 + i * 17) + "l82 -10", "#B82742", 5)) +
      linea(196, 172, 118, madera) +
      linea(186, 268, 144, madera) +
      l("244 178V253", "#FF8383", 19) +
      l("93 174L176 127L118 205", rojo, 16),
    "papel",
  );
  escena(
    "色",
    "La curva es la paleta y arriba se apoya un pincel. Los pocitos del medio guardan distintos colores.",
    sombra(210, 338) +
      p(
        "118 143C57 172 70 330 181 332S363 271 312 222Q248 203 281 175C299 113 180 100 118 143",
        miel,
      ) +
      e(261, 265, 26, 31, temas.hielo[1]) +
      l("118 150L189 53", cafe, 25) +
      p("193 50Q199 22 231 21Q237 72 179 73", uva) +
      l("174 112L240 97L192 156", madera, 24) +
      [rojo, oro, azul, jade, uva]
        .map((c, i) =>
          punto(
            ...[
              [123, 176],
              [184, 181],
              [239, 178],
              [154, 244],
              [205, 284],
            ][i],
            25,
            c,
          ),
        )
        .join("") +
      l("123 232L251 211", coral, 16),
    "hielo",
  );

  escena(
    "饭",
    "A la izquierda van la cuchara y la servilleta. A la derecha, los palitos y las curvas del bol de arroz cocido.",
    g(
      105,
      144,
      1,
      r(-15, -49, 30, 139, madera) +
        e(0, -32, 36, 56, oro) +
        e(0, -36, 26, 38, miel),
      28,
    ) +
      p("91 211Q98 127 151 131L190 150L156 301H109", coral) +
      r(113, 184, 54, 77, sol) +
      e(248, 209, 108, 63, nieve) +
      p("139 207Q231 224 353 207Q339 309 246 316Q166 307 139 207", azul) +
      l(
        "293 104L203 129L150 296M216 195Q240 269 339 303M272 202L198 296",
        mar,
        15,
      ) +
      l("213 148L320 78M226 166L339 96", madera, 11) +
      serie(5, (i) => e(188 + i * 24, 163 - (i % 2) * 14, 9, 6, nieve)),
  );
  sumar(
    "米",
    "Ves los granos blancos de arroz en las puntas. La espiga se abre a ambos lados del tallo.",
    [
      [-1, 125, 118],
      [1, 255, 96],
      [-1, 92, 187],
      [1, 292, 171],
      [-1, 85, 289],
      [1, 329, 279],
      [0, 192, 60],
    ]
      .map(([d, x, y]) =>
        g(
          x,
          y,
          1,
          e(0, 0, 15, 30, "#F0B84A") + e(0, -2, 10, 23, nieve),
          d * 44,
        ),
      )
      .join(""),
  );
  sumar(
    "水",
    "El chorro central cae al agua y se abre en tres salpicaduras. Seguí con el dedo cada curva desde el centro.",
    p(
      "178 46H218L224 207Q240 240 344 252L342 278L241 278L159 290L83 295Q125 217 178 202",
      cielo,
    ) +
      l(
        "196 77L201 282L152 289M88 166Q184 120 132 225L82 284M267 111Q248 180 199 182M207 169Q252 256 343 261",
        azul,
        31,
      ) +
      gota(86, 151, 0.89, -40) +
      gota(275, 101, 0.86, 20) +
      gota(335, 244, 0.7, -60) +
      l("188 58V170M211 222L236 248", nieve, 8),
  );
  sumar(
    "菜",
    "Arriba crecen las hojas de la verdura. Abajo, las nervaduras se abren en abanico desde el tallo.",
    e(197, 212, 87, 96, menta) +
      hojaEn(201, 151, -112, 1.12) +
      hojaEn(202, 143, -33, 1.18) +
      l(
        "112 112L292 101M128 172L157 199M181 159L201 183M251 145L218 187",
        pino,
        15,
      ) +
      hojaEn(203, 211, 147, 1.46) +
      hojaEn(198, 211, 62, 1.52) +
      l("195 202L198 328M190 230L97 305M202 229L325 301", pino, 16),
  );
  sumar(
    "苹",
    "En 苹果, seguí las dos hojas de arriba y el corte que divide la manzana. Las dos rayitas inclinadas son las semillas.",
    hojaEn(190, 126, -121, 1) +
      hojaEn(203, 118, -15, 1) +
      l("106 110L292 98", pino, 14) +
      l("187 155L197 331M87 240L315 230", miel, 10) +
      l("131 182L161 210M262 161L226 201", cafe, 19),
  );
}
