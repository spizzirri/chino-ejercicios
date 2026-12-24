// Clasificadores y lugares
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
  bandera,
  astro,
  cara,
  persona,
  flor,
  moneda,
  casa,
  libro,
  flecha,
  arbol,
  linea,
} from "./dibujo.mjs";
export function lugares({ escena, sumar }) {
  escena(
    "对",
    "Primero taché el error con dos líneas cruzadas. Después la profe marcó la respuesta correcta en verde.",
    sombra() +
      g(
        196,
        194,
        1,
        r(-137, -115, 275, 241, madera, 24) +
          r(-119, -101, 239, 210, nieve, 12) +
          r(-54, -123, 108, 34, gris) +
          l("-84 -54H-24M-84 -18H-24", cielo, 8) +
          l("-94 -35L-22 62M-22 -41L-110 68", rojo, 21) +
          l("3 10L38 51L115 -34", jade, 31) +
          l("64 -106V88H26", menta, 17) +
          linea(-2, -35, 131, menta),
        -4,
      ) +
      brilla(342, 99) +
      brilla(330, 270, 0.67),
    "hielo",
  );
  escena(
    "谢",
    "Una tarjeta de agradecimiento a la izquierda, un ramo atado en el centro y la mano que lo recibe a la derecha. ¡Gracias!",
    sombra(202, 351) +
      p("134 106L268 121L207 316L168 319", miel) +
      l("168 92L191 298M227 83L188 294M146 133L210 276", pino, 12) +
      hojaEn(192, 173, -102, 0.9) +
      flor(179, 85, 1.36, coral) +
      flor(226, 118, 1.2, rosa) +
      flor(158, 139, 1.1, rojo) +
      l("157 172L232 155M147 216L248 198M213 213L140 286", rojo, 19) +
      g(
        112,
        192,
        1,
        r(-48, -48, 96, 122, nieve) +
          amor(0, 0, 1.25) +
          r(-27, 38, 54, 8, miel),
        -13,
      ) +
      l("104 95L140 118L144 159", rojo, 16) +
      p("249 304L267 83L316 62L303 273L329 312", jade) +
      l("335 161L252 167L231 212Q248 255 281 212", piel, 34) +
      amor(82, 55),
    "rosa",
  );
  escena(
    "块",
    "一块钱, un yuan. La moneda de la izquierda alcanza para comprar un pedazo de chocolate. Las ranuras lo dividen en trozos.",
    sombra() +
      g(
        245,
        199,
        1,
        r(-82, -111, 179, 238, "#683A32", 16) +
          serie(6, (i) =>
            g(
              -70 + (i % 2) * 81,
              -99 + Math.floor(i / 2) * 74,
              1,
              r(0, 0, 71, 64, cafe) + p("1 3H69L58 14H11L1 60", madera),
            ),
          ),
        -6,
      ) +
      moneda(121, 172, 1.8, "1") +
      t(123, 213, 25, "¥", cafe) +
      linea(68, 253, 86, oro) +
      l(
        "214 82L221 206L149 309M176 161L265 148L260 197M171 219L320 209M228 217L331 311",
        "#613932",
        13,
      ) +
      g(
        318,
        314,
        1,
        r(-37, -32, 74, 64, cafe) + r(-28, -24, 56, 45, "#AC6B44"),
        14,
      ),
  );
  escena(
    "个",
    "一个人, una persona. Las dos pendientes forman el techo y el poste separa los lados. Contá a la única persona de la carpa.",
    nubeEn(75, 78, 0.73) +
      sombra() +
      p("49 221L192 65L358 209L330 311H76", oro) +
      p("85 303L196 167L323 303", cafe) +
      l("192 79L83 222M202 106L341 201", coral, 33) +
      l("191 172L201 321", miel, 26) +
      persona(253, 214, 0.48, azul) +
      bandera(190, 77, 0.65) +
      t(208, 44, 22, "1", nieve),
    "dia",
  );
  escena(
    "本",
    "Un libro abierto parece un árbol. El lomo es el tronco, las páginas son ramas y el señalador cruza la raíz. Contalo con 一本书.",
    sombra(207, 348) +
      libro(203, 199, 1.45, mar) +
      l("186 73L194 330", rojo, 24) +
      l("111 145L283 130M185 150L73 280M208 158L341 257", madera, 19) +
      hojaEn(136, 147, -105, 0.84) +
      hojaEn(252, 131, -12, 0.79) +
      hojaEn(102, 250, 152, 0.65) +
      hojaEn(284, 224, 60, 0.68) +
      linea(137, 262, 108, sol),
    "jardin",
  );
  sumar(
    "些",
    "Algunas hojas están en la planta y otras ya cayeron. Los dos estantes de abajo sostienen las macetas.",
    l(
      "147 90L158 202M112 140L124 210M218 74L220 196Q317 218 315 172",
      pino,
      18,
    ) +
      hojaEn(167, 153, 18, 0.7) +
      hojaEn(226, 157, -18, 0.91) +
      linea(88, 226, 117, coral) +
      linea(158, 251, 79, madera) +
      linea(108, 303, 196, cafe) +
      hojaEn(91, 298, -15, 0.48) +
      hojaEn(253, 294, 19, 0.45),
  );
  sumar(
    "再",
    "La barra de arriba lleva la garra, el cable baja en el centro y la bandeja cruza la máquina. ¡Quiero jugar otra vez!",
    linea(129, 97, 150, uva) +
      l("137 140L139 303M155 144L263 135L258 307L219 290", mar, 12) +
      l("191 95L196 217M166 186L231 179", gris, 15) +
      linea(79, 233, 247, uva) +
      g(
        322,
        79,
        0.83,
        o(0, 0, 58, nieve) +
          l("32 -22A36 36 0 1 0 31 22", jade, 12) +
          p("7 -13L44 -8L44 -44", jade),
      ),
  );
  sumar(
    "京",
    "En 北京, la bandera corona la puerta de la capital. Bajo el techo hay una ventana y abajo se abren tres caminos.",
    l("179 61L210 88L207 114", madera, 16) +
      bandera(184, 81, 0.69) +
      l("192 214L177 297M139 235L108 290M241 234L293 290", miel, 20) +
      r(263, 132, 14, 68, oro),
  );
  escena(
    "北",
    "Dos personas de espaldas se abrigan en el polo norte. A la izquierda está el brazo y a la derecha se curva el abrigo.",
    nubeEn(83, 67, 0.6) +
      p("0 286L157 232L400 282V400H0", cielo) +
      e(206, 304, 177, 43, nieve) +
      l("101 282L151 263M228 259L306 273", tinta, 29) +
      r(95, 103, 78, 158, azul, 32) +
      r(202, 87, 93, 175, coral, 39) +
      cara(127, 92, 0.82) +
      cara(252, 77, 0.86) +
      r(85, 56, 82, 34, mar, 17) +
      r(213, 38, 79, 32, rojo, 14) +
      l("146 111L159 284M98 192L155 180", mar, 22) +
      l("208 86L219 245Q311 302 314 228M282 143L226 197", rojo, 24) +
      r(91, 120, 80, 20, sol) +
      r(200, 106, 104, 21, menta) +
      flecha(342, 106, -90, 0.83, mar) +
      t(342, 45, 35, "N", mar),
    "dia",
  );
  sumar(
    "商",
    "Sobre el comercio cuelga el precio. Bajo el toldo, dos manos intercambian una moneda junto a la caja.",
    g(197, 78, 1, r(-33, -22, 66, 44, oro) + t(0, 13, 36, "¥", cafe), 18) +
      l("120 169V308M136 173L263 161V308H230", cafe, 18) +
      l("171 184L141 231M210 189L242 217", piel, 23) +
      moneda(186, 219, 0.54) +
      r(152, 236, 85, 53, mar) +
      r(164, 242, 61, 21, cielo) +
      g(
        208,
        112,
        1,
        r(-130, -12, 260, 33, rojo) +
          serie(6, (i) => r(-120 + i * 42, -12, 16, 34, nieve, 1)),
        -5,
      ),
  );
  escena(
    "院",
    "El mástil con la bandera marca la entrada del instituto. Del edificio salen dos senderos que rodean el patio.",
    p("0 224H400V400H0", hoja) +
      e(219, 281, 140, 59, menta) +
      l("195 211Q211 265 139 307M231 202Q234 340 324 246", miel, 34) +
      casa(226, 152, 0.94) +
      l(
        "209 75L241 99M174 119L166 165M186 136L282 123L275 150M192 173L253 165M163 213L282 201",
        coral,
        17,
      ) +
      l("93 102L100 307", cafe, 19) +
      p("93 107L156 95L132 148L153 183L96 189", rojo) +
      arbol(345, 219, 0.59) +
      persona(72, 272, 0.39, uva),
    "dia",
  );
  sumar(
    "里",
    "El gato está dentro de la caja. Las cintas cruzan el cartón y el poste termina en el estante que la sostiene.",
    l(
      "123 103L154 202M135 104L255 100L245 197M166 150L236 142M161 190L238 178M186 109L191 282",
      miel,
      17,
    ) +
      linea(144, 241, 108, madera) +
      linea(82, 296, 247, cafe),
  );
  escena(
    "前",
    "Mirá hacia adelante desde el auto. Arriba están las dos luces del semáforo y el borde del parabrisas. Adelante, la ruta sigue recta.",
    p("0 181H400V400H0", hoja) +
      p("124 169H280L341 400H58", gris) +
      l("125 168L118 297M262 146L242 293M219 172L226 255", nieve, 14) +
      flecha(162, 235, -90, 1.09, nieve) +
      linea(82, 136, 247, tinta) +
      r(127, 47, 145, 78, tinta, 25) +
      punto(161, 86, 25, rojo) +
      punto(234, 86, 25, menta) +
      p("0 346Q200 300 400 346V400H0", mar) +
      l("84 396Q164 287 243 394", tinta, 20),
    "dia",
  );
  sumar(
    "后",
    "Veo la nuca y la mochila porque voy detrás. La gorra cubre la cabeza y el bolsillo queda entre las correas.",
    p("108 126Q143 43 246 81L258 94L166 127", azul) +
      l("259 92L153 129L129 120Q113 240 67 296", mar, 18) +
      linea(146, 177, 162, azul) +
      r(142, 222, 140, 89, coral, 18) +
      r(158, 235, 106, 62, oro, 13) +
      l("165 256L259 249", rojo, 9),
  );
  sumar(
    "外",
    "Afuera de la puerta un chico juega a la pelota. La curva sigue la cola de su barrilete. La recta larga es el marco de la puerta.",
    p("74 195L147 78L192 161Z", jade) +
      l("143 95L89 190M140 144Q174 190 80 283M108 186L139 206", oro, 14) +
      l("128 197Q163 232 106 271", jade, 7) +
      l("220 69L231 331M245 158L319 201", cafe, 23) +
      o(73, 302, 29, rojo) +
      l("47 301Q77 285 94 320", nieve, 9) +
      p("132 141L190 160L153 210", jade),
  );
  for (const [h, dir, color] of [
    ["左", 180, mar],
    ["右", 0, jade],
  ]) {
    escena(
      h,
      h === "左"
        ? "La flecha señala a la izquierda. Debajo del cartel quedó la herramienta con forma de I."
        : "La flecha señala a la derecha. La caja abierta está debajo del cartel.",
      p("0 258H400V400H0", menta) +
        sombra(211, 323) +
        l("189 74Q165 194 65 306", madera, 31) +
        g(
          207,
          153,
          1,
          r(-145, -46, 290, 92, color, 24) + flecha(0, 0, dir, 1.75, nieve),
          -5,
        ) +
        (h === "左"
          ? l("170 221L270 211M207 218V296M132 301L310 296", tinta, 28) +
            r(165, 195, 102, 29, gris)
          : g(
              219,
              259,
              1,
              r(-65, -42, 132, 92, madera) +
                r(-51, -31, 102, 59, miel) +
                r(-75, -44, 152, 21, cafe),
              -5,
            )),
      "dia",
    );
  }
  sumar(
    "房",
    "Desde la chimenea bajá por el tejado. El alero cruza la casa y las dos diagonales enmarcan la puerta de la habitación.",
    l("193 61L225 81L217 120", cafe, 24) +
      l("141 107L62 296M164 121L244 115L239 135M153 160L260 147", rojo, 24) +
      l(
        "202 164L225 188M143 214L323 198M216 235L245 228L231 309L194 300M204 212L112 313",
        madera,
        20,
      ),
  );
  sumar(
    "路",
    "Las cuadras y la vereda forman el pie de la izquierda. Seguí las curvas del camino hasta el garaje de la derecha.",
    r(90, 100, 80, 61, miel) +
      r(103, 111, 56, 36, cielo) +
      l(
        "127 162L129 241M145 197L174 190M83 191L95 252M69 263L169 230",
        gris,
        21,
      ) +
      l(
        "211 71L176 172M215 123L282 117Q260 229 154 259M194 153Q249 219 342 235",
        gris,
        31,
      ) +
      l("195 157L219 183M250 204L271 213M300 223L332 232", nieve, 6) +
      casa(228, 275, 0.69),
  );
  escena(
    "汉",
    "En 汉语, las tres pinceladas de agua quedan junto a un junco chino. Las velas cruzadas se reflejan en el río.",
    p("0 268H400V400H0", azul) +
      astro(319, 67, 0.66) +
      gota(131, 101, 0.84, -48) +
      gota(102, 154, 0.82, -53) +
      gota(125, 249, 1.72, 18) +
      p("146 296Q257 203 159 137L275 118Q265 218 335 298", rojo) +
      l("157 139L277 117Q261 237 136 297M164 176Q241 268 333 298", madera, 19) +
      l("189 172L273 161M198 205L283 193M175 253L308 239", oro, 9) +
      p("69 283L349 290L305 344H132", cafe) +
      l("152 359H283M87 344H123", cielo, 9),
    "dia",
  );
  sumar(
    "冷",
    "Los dos carámbanos están a la izquierda del techo nevado. La bufanda se dobla en la puerta. ¡Qué frío!",
    gota(111, 124, 1, -43) +
      p("130 173L78 303L139 235", cielo) +
      l("201 75L131 212M216 108L345 185", nieve, 28) +
      o(208, 181, 34, nieve) +
      e(204, 261, 62, 68, nieve) +
      o(196, 175, 4, tinta) +
      o(219, 175, 4, tinta) +
      p("208 181L241 191L206 194", coral) +
      l("159 234L247 223L215 279M187 272L240 328", rojo, 24) +
      l("171 232L187 230M207 294L217 304", sol, 15),
  );
}
