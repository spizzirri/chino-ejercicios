// Familia, personas y pronombres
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
  hojaEn,
  ojos,
  cara,
  persona,
  burbuja,
  manzana,
  flor,
  flecha,
  pie,
  arbol,
  linea,
} from "./dibujo.mjs";
export function personas({ escena, sumar }) {
  sumar(
    "哥",
    "Dos hermanos en una cucheta. El mayor duerme arriba. Cada almohada y el borde de cada cama repiten la misma forma.",
    linea(144, 90, 132, cafe) +
      linea(81, 192, 246, madera) +
      l("238 91L243 167M235 188L235 306L198 300", madera, 18) +
      cara(181, 139, 0.65) +
      cara(180, 239, 0.49) +
      g(112, 81, 0.82, p("-32 -17L-17 4L0 -24L14 5L32 -17L25 22H-26", oro)),
  );
  sumar(
    "姐",
    "La hermana mayor alcanza el estante más alto de la biblioteca para elegir un libro. Las tres líneas de la derecha son estantes.",
    l("133 78L107 213L173 280M162 164L95 298M66 192L163 174", lila, 19) +
      cara(134, 87, 0.63) +
      r(202, 124, 83, 159, cafe) +
      serie(3, (i) =>
        g(
          211,
          138 + 49 * i,
          1,
          r(0, 0, 15, 34, [rojo, azul, sol][i]) +
            r(19, -3, 22, 36, menta) +
            r(46, 5, 14, 30, coral) +
            r(-8, 36, 82, 10, miel),
        ),
      ) +
      linea(172, 296, 161, madera) +
      persona(335, 223, 0.4, jade),
  );
  escena(
    "弟",
    "Dos mechones asoman arriba del arco. Mi hermano menor patea con una pierna inclinada y se apoya en la otra.",
    p("0 313H400V400H0", hoja) +
      sombra() +
      r(103, 126, 190, 145, nieve) +
      serie(5, (i) => r(123 + i * 34, 128, 4, 145, cielo)) +
      serie(3, (i) => r(100, 139 + i * 42, 198, 4, cielo)) +
      persona(319, 119, 1.02, azul) +
      l("186 222L201 327M189 229L98 310", mar, 31) +
      pie(206, 326) +
      pie(92, 310) +
      l("130 177L245 169L244 251", piel, 23) +
      r(147, 139, 81, 97, coral, 21) +
      l("144 143L246 134M143 181L263 167", oro, 19) +
      cara(197, 110, 0.97) +
      l("148 81L178 105M236 61L210 97", cafe, 17) +
      o(59, 306, 34, nieve) +
      o(60, 304, 14, tinta) +
      o(45, 282, 7, tinta) +
      o(79, 327, 8, tinta),
    "dia",
  );
  escena(
    "妹",
    "La hermana menor se estira para alcanzar la manzana. Compará su altura con las dos ramas del árbol.",
    sombra() +
      persona(123, 104, 0.97, rosa, true, "-28 70L-58 95M28 70L63 40") +
      arbol(229, 321, 1.64) +
      l("123 90L92 231L164 284M155 161L79 296M63 191L152 177", rosa, 19) +
      cara(126, 105, 0.63) +
      l(
        "194 145L282 131M176 196L302 181M218 71L229 326M236 192L172 267M240 197L338 273",
        madera,
        16,
      ) +
      manzana(282, 139, 0.69) +
      manzana(186, 199, 0.65) +
      hojaEn(259, 215, 28, 0.74),
  );
  sumar(
    "孩",
    "El niño sostiene el hilo en la mano. A la derecha están las varillas cruzadas y los dos moños de la cola de su barrilete.",
    l("93 120L151 110L142 154M129 154L113 284M71 231L179 174", azul, 18) +
      cara(131, 129, 0.58) +
      p("240 67L315 130L241 216L175 137", oro) +
      l(
        "230 75L262 104M184 141L306 127M225 146L246 200M265 162L172 278M296 222L204 298M262 267L313 311",
        coral,
        14,
      ) +
      p("186 261L215 299L179 293L219 266", rojo) +
      p("266 262L314 307L315 271L274 302", uva),
  );
  escena(
    "老",
    "Un árbol viejo da sombra. La rama larga se inclina como el bastón del abuelo, que está sentado abajo.",
    p("0 304H400V400H0", hoja) +
      arbol(192, 287, 1.74) +
      l(
        "143 129L239 123M183 66L187 170M76 192L326 168M262 85Q202 197 86 288",
        madera,
        20,
      ) +
      hojaEn(104, 190, -96, 0.78) +
      hojaEn(245, 116, 12, 0.88) +
      r(152, 246, 162, 55, miel) +
      persona(213, 206, 0.62, uva) +
      cara(213, 198, 0.79, gris) +
      g(
        213,
        198,
        1,
        o(-14, 0, 14, mar) +
          o(14, 0, 14, mar) +
          o(-14, 0, 9, nube) +
          o(14, 0, 9, nube),
      ) +
      l("277 220Q312 190 314 234L291 322", cafe, 16) +
      l("170 238L194 268L278 222", piel, 16),
    "dia",
  );
  escena(
    "名",
    "Levanté la mano para decir mi nombre. Abajo está el cartel con mi nombre escrito en el pupitre.",
    sombra() +
      p("69 284L148 145L228 119L208 281", azul) +
      l("197 69L117 158M188 114L235 96Q205 201 63 294", piel, 27) +
      o(194, 69, 22, piel) +
      l("182 64L173 39M197 67L200 32M209 64L227 44", piel, 12) +
      cara(216, 137, 0.97) +
      r(44, 265, 312, 31, madera) +
      g(
        217,
        273,
        1,
        r(-78, -46, 156, 92, mar) +
          r(-66, -34, 132, 68, nieve) +
          t(0, 15, 45, "LIN", mar),
        -6,
      ) +
      burbuja(314, 81, 0.85, "Lin"),
    "papel",
  );
  escena(
    "我",
    "Me señalo el pecho. La mano se cruza con mi brazo y la curva de la derecha enmarca mi reflejo. ¡Soy yo!",
    sombra() +
      persona(125, 105, 1, oro) +
      l(
        "184 129L108 160M100 195L268 163M143 150L122 282M79 254L194 216",
        oro,
        20,
      ) +
      l(
        "193 77Q204 269 293 304L313 264M262 193L183 277M244 104L278 126",
        madera,
        19,
      ) +
      e(260, 178, 58, 93, cielo) +
      cara(260, 172, 0.85) +
      r(227, 210, 63, 38, oro, 18) +
      cara(125, 105, 0.79) +
      l("83 192L122 206L139 159", piel, 18) +
      flecha(161, 155, 150, 0.42, rojo),
  );
  escena(
    "你",
    "Extiendo mi brazo hacia vos. La otra persona, a la derecha, se pregunta si la estoy señalando.",
    sombra() +
      persona(117, 104, 1, mar, false, "-28 70L-54 109M28 70L82 52") +
      persona(237, 135, 0.89, jade) +
      l("143 76L68 207M129 152L125 302", mar, 23) +
      l(
        "213 69L170 186M200 157L270 179M222 178L194 292M182 221L166 270M268 218L310 270",
        jade,
        21,
      ) +
      cara(117, 104, 0.76) +
      cara(237, 135, 0.82) +
      flecha(163, 153, -4, 0.61, rojo) +
      burbuja(304, 75, 0.78, "?") +
      g(
        239,
        148,
        0.91,
        l("-63 0Q-43 -107 23 -58Q67 -49 62 21", uva, 13) +
          r(44, -4, 35, 61, uva, 17) +
          r(-67, -4, 35, 61, uva, 17),
      ),
  );
  for (const [h, ella] of [
    ["他", false],
    ["她", true],
  ]) {
    const x = ella ? 140 : 108;
    escena(
      h,
      ella
        ? "Ella cuida la flor. El tallo es la línea vertical y el borde de la maceta se curva como la base de 也."
        : "Él lleva un balde de pesca. La caña y la curva del balde dibujan la parte derecha, 也.",
      sombra() +
        persona(
          x,
          106,
          1,
          ella ? jade : azul,
          ella,
          "-28 70L-69 96M28 70L62 71",
        ) +
        (ella
          ? p("173 206L310 189L297 300H203", coral) + hojaEn(231, 162, 12, 0.79)
          : p("177 183L313 175L295 288H199", nieve)) +
        (ella
          ? l("124 87L92 207L166 283M151 172L87 302M64 199L148 180", jade, 18)
          : l("136 80L73 210M122 162L125 302", azul, 21)) +
        cara(x, 105, 0.73) +
        l(
          ella
            ? "170 210L278 167L251 226M232 80V247M191 162L201 275Q316 310 322 235"
            : "145 202L285 149L240 210M216 85L219 240M173 147V257Q316 314 323 218",
          ella ? madera : gris,
          19,
        ) +
        (ella
          ? flor(231, 82, 1.12, oro)
          : p(
              "223 225Q245 190 274 222L293 209V243L274 228Q247 260 223 225",
              azul,
            )) +
        flecha(62, 58, 28, 0.56, rojo),
      ella ? "jardin" : "dia",
    );
  }
  sumar(
    "它",
    "Es la casita del perro. Seguí la chimenea y el techo, y abajo la cola del animal. Para hablar de él se usa 它.",
    l("181 69L214 99M113 126L100 188M125 141L251 111L264 154", rojo, 24) +
      l("241 179L167 235M149 176L159 267Q260 335 282 248", madera, 17) +
      g(
        204,
        220,
        0.89,
        e(-31, -14, 15, 38, cafe) +
          e(31, -14, 15, 38, cafe) +
          o(0, 0, 37, miel) +
          ojos(0, -8, 0.83) +
          o(0, 0, 9, cafe),
      ) +
      flecha(336, 116, 115, 0.71, rojo),
  );
  escena(
    "这",
    "Este regalo está acá, al alcance de mi mano. La cinta se cruza sobre la caja y la línea larga es la mesa.",
    sombra(192, 306) +
      persona(113, 116, 0.86, azul) +
      r(169, 119, 136, 150, azul) +
      r(160, 108, 154, 40, cielo) +
      p("218 134L193 82L244 104L295 76L270 124", oro) +
      l(
        "213 78L245 102M182 145L303 129M248 146L177 250M191 180L285 262",
        oro,
        20,
      ) +
      l("121 84L154 116M82 172L127 162L137 256", azul, 21) +
      cara(119, 116, 0.63) +
      l("82 272Q185 295 324 294", madera, 24) +
      flecha(160, 152, 0, 0.61, rojo),
  );
  sumar(
    "那",
    "Aquel edificio está lejos. Las ventanas y la escalera quedan a la izquierda. A la derecha la bandera marca la distancia.",
    l(
      "102 101L169 97L134 236M92 148L161 141M77 191L162 180M122 111L78 275",
      madera,
      15,
    ) +
      l("241 105L305 111L257 224M217 93L228 326", cafe, 18) +
      flecha(195, 65, 164, 0.85, mar),
  );
  sumar(
    "什",
    "En 什么, ¿qué habrá dentro de la caja? La persona a la izquierda mira las dos cintas cruzadas del regalo.",
    l("147 75Q116 154 70 211M126 160L128 303", pino, 20) +
      cara(122, 104, 0.72) +
      l("162 187L324 171M225 72L240 331", rojo, 24) +
      burbuja(322, 83, 0.87, "?"),
  );
  sumar(
    "怎",
    "¿Cómo llego? Arriba están las tres flechas del poste y abajo el camino que da la vuelta. Busco la manera de llegar.",
    l(
      "165 67L115 159M163 118L276 101M186 127L196 224M205 156L253 149M206 189L259 182",
      madera,
      17,
    ) +
      flecha(234, 111, -6, 0.91, oro) +
      flecha(234, 154, -6, 0.69, oro) +
      flecha(231, 193, -5, 0.72, oro) +
      l(
        "115 238L96 295M147 239Q144 315 240 301L258 259M201 236L225 262M271 222L323 255",
        miel,
        21,
      ) +
      burbuja(314, 69, 0.73, "?"),
  );
  sumar(
    "样",
    "A la izquierda hay un árbol. Fijate en la forma de los cuernos de la oveja, las tres líneas de lana y la pata que baja.",
    l(
      "77 162L167 145M127 74L131 317M130 162L65 274M146 183L169 213",
      madera,
      18,
    ) +
      hojaEn(127, 146, -93, 0.87) +
      hojaEn(125, 120, -9, 0.82) +
      e(240, 200, 88, 72, nieve) +
      l("192 90L218 115M267 72L243 119M224 156L234 334", madera, 20) +
      l("194 149L284 135M191 196L280 186M165 242L322 230", miel, 17) +
      o(242, 134, 46, miel) +
      ojos(244, 133, 0.94),
  );
}
