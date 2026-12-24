// Habilidades, movimiento y estudio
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
  hojaEn,
  ojos,
  cara,
  persona,
  burbuja,
  reloj,
  flecha,
  pie,
  helado,
  linea,
} from "./dibujo.mjs";
export function habilidades({ escena, sumar }) {
  escena(
    "觉",
    "En 睡觉, tres destellos se apagan. La curva de arriba es la almohada y abajo la manta cae a ambos lados. Ya me dormí.",
    brilla(132, 96, 0.89, sol) +
      brilla(180, 82, 0.76, nieve) +
      brilla(237, 80, 1.03, sol) +
      o(328, 64, 39, sol) +
      o(343, 50, 34, "#384A83") +
      sombra(189, 349) +
      r(77, 116, 243, 226, madera, 39) +
      r(90, 132, 217, 181, nube, 18) +
      r(108, 142, 174, 112, lila, 34) +
      e(187, 205, 58, 55, cafe) +
      e(191, 209, 52, 46, piel) +
      l("156 202Q168 215 179 202M200 202Q212 215 223 202", cafe, 5) +
      e(193, 226, 8, 5, rojo) +
      p("110 322L147 233Q190 246 248 229L308 276V328", azul) +
      l("177 234L113 316M203 250Q235 327 308 268", cielo, 21) +
      t(300, 167, 38, "Z", nieve) +
      t(343, 133, 29, "z", nieve),
    "noche",
  );
  sumar(
    "要",
    "Quiero un helado. Arriba están los tres sabores bajo el toldo y abajo se cruzan los brazos para pedir uno.",
    linea(148, 86, 111, coral) +
      r(123, 121, 149, 69, nieve, 12) +
      serie(3, (i) => punto(147 + i * 49, 154, 25, [rosa, jade, oro][i])) +
      l("166 101L175 175M214 90L209 169", coral, 13) +
      linea(152, 182, 91, rojo) +
      l("174 187L132 255L269 321M222 202L116 306", piel, 24) +
      linea(84, 230, 236, madera) +
      helado(139, 223, 0.58, [rosa]),
  );
  escena(
    "会",
    "我会骑车, sé andar en bici. Arriba abro los brazos sin tocar el manubrio. Abajo se ven el asiento y el cuadro triangular.",
    sombra(200, 350) +
      [115, 295]
        .map(
          (x) =>
            o(x, 282, 57, tinta) + o(x, 282, 46, nube) + o(x, 282, 8, gris),
        )
        .join("") +
      l(
        "113 281L188 221L244 283H113M245 284L268 212L294 283M178 189L230 282M109 235L284 225",
        rojo,
        16,
      ) +
      linea(155, 192, 75, tinta) +
      l("187 94L80 223M200 109Q292 209 343 200", piel, 30) +
      r(165, 105, 75, 92, azul, 24) +
      cara(189, 68, 0.75) +
      l("189 182L234 227L254 283M180 184L136 223L195 255", mar, 24) +
      pie(263, 299) +
      brilla(328, 96),
    "dia",
  );
  escena(
    "能",
    "Puedo levantar dos pesas. Las rodillas y los brazos se doblan y las dos pesas de la derecha quedan una sobre la otra.",
    sombra() +
      l("106 186L104 310M130 190L165 183L171 305", mar, 32) +
      pie(109, 319) +
      pie(165, 317) +
      r(89, 122, 91, 96, rojo, 18) +
      l("120 223L156 220M121 260L166 253", oro, 15) +
      l("166 149L212 174L262 100M105 165L200 249L268 217", piel, 29) +
      cara(139, 105, 0.95) +
      [0, 1]
        .map((i) =>
          g(
            266 + i * 10,
            115 + i * 120,
            1,
            r(-51, -14, 110, 28, gris) +
              r(-66, -46, 32, 89, tinta) +
              r(30, -47, 34, 92, tinta) +
              l("-42 33Q-9 88 50 27", mar, 21),
            20,
          ),
        )
        .join("") +
      brilla(333, 60),
    "papel",
  );
  sumar(
    "喜",
    "¡Qué alegría! Los palillos golpean el tambor. Seguí las dos franjas de arriba, los golpes cortitos y la base de abajo.",
    linea(132, 100, 139, madera) +
      l("188 63L195 123", madera, 16) +
      linea(154, 134, 89, oro) +
      r(139, 150, 111, 50, rojo, 16) +
      l("143 208L165 230M231 190L217 232", sol, 19) +
      linea(78, 249, 250, oro) +
      r(141, 264, 123, 62, cafe) +
      r(157, 278, 91, 36, miel) +
      ojos(197, 171, 0.84) +
      brilla(78, 117, 0.8),
  );
  escena(
    "认",
    "Reconozco a mi amigo por cómo camina. A la izquierda lo llamo. A la derecha veo sus largas piernas abiertas.",
    sombra() +
      persona(125, 105, 1, jade) +
      l("60 182L116 162L107 273L170 249", jade, 23) +
      cara(133, 99, 0.73) +
      l("221 94Q244 234 145 311M228 201L334 314", mar, 32) +
      pie(141, 312) +
      pie(333, 316) +
      r(191, 116, 73, 109, coral, 18) +
      cara(221, 89, 0.97) +
      l("199 156L173 191L160 131M255 147L275 202", piel, 16) +
      burbuja(320, 62, 0.66, "¡Lin!"),
    "jardin",
  );
  escena(
    "识",
    "En 认识, al conocer a alguien le pregunto el nombre. La persona de la izquierda saluda y la otra muestra su credencial.",
    sombra() +
      persona(126, 102, 0.99, azul) +
      l("68 176L119 162L109 272L179 234", azul, 21) +
      cara(129, 94, 0.72) +
      l("231 213L162 301M263 205L310 293", mar, 30) +
      pie(158, 307) +
      pie(317, 295) +
      r(189, 107, 111, 124, jade, 28) +
      cara(239, 91, 0.96) +
      r(191, 136, 99, 77, nieve) +
      r(189, 132, 103, 23, oro) +
      t(243, 190, 35, "LIN", mar) +
      burbuja(58, 88, 0.62, "?"),
    "jardin",
  );
  sumar(
    "给",
    "Te doy un regalo. Seguí la cinta suelta hasta el moño de arriba. La caja de abajo ya está en tus manos.",
    l("127 84L86 179L133 172M157 127L82 222L159 208M81 276L169 238", uva, 21) +
      l("221 82L174 213M239 121L344 200", oro, 23) +
      p(
        "222 195Q103 117 175 94Q211 83 229 179Q294 69 315 127Q329 187 222 195",
        oro,
      ) +
      r(180, 211, 111, 93, rojo) +
      r(218, 196, 33, 102, sol) +
      linea(194, 206, 81, coral) +
      l("159 299L230 319L299 293", piel, 27),
  );
  escena(
    "找",
    "Busco la llave. A la izquierda, la mano agarra el mango. A la derecha sigo el borde de la lupa hasta encontrarla.",
    sombra() +
      l("88 163L175 148M131 80L115 281M70 249L171 188", piel, 35) +
      l("102 295L224 194", mar, 43) +
      o(241, 173, 103, azul) +
      o(241, 173, 83, nieve) +
      o(218, 153, 39, oro) +
      o(218, 153, 21, nieve) +
      l("240 172L307 246M278 218L263 237M295 233L276 253", oro, 22) +
      l("204 81Q171 221 316 247M269 178L174 272", cielo, 15) +
      brilla(267, 114, 1.05) +
      brilla(353, 88, 0.74, nieve) +
      l("208 76Q227 280 314 296L319 247", azul, 22) +
      brilla(333, 287, 0.8),
    "hielo",
  );
  escena(
    "等",
    "Espero sentado. Arriba se ven los dos brazos del reloj y las ramas. Abajo cruzan los listones del banco y cuelgan mis piernas.",
    sombra() +
      l("96 189V315M304 186V314", cafe, 15) +
      r(79, 177, 249, 67, miel) +
      persona(212, 143, 0.8, coral) +
      l(
        "141 69L104 139M148 99L199 92M152 111L166 128M225 60L202 114M232 89L290 80M231 109L256 129",
        pino,
        17,
      ) +
      hojaEn(218, 96, -5, 0.75) +
      hojaEn(222, 108, 52, 0.67) +
      reloj(132, 117, 0.94) +
      linea(155, 154, 93, madera) +
      l("189 121L195 181", madera, 16) +
      linea(83, 199, 232, cafe) +
      linea(112, 237, 171, madera) +
      l("212 192L218 297L187 305M152 250L174 277", mar, 19) +
      cara(211, 141, 0.71) +
      r(92, 221, 215, 13, miel) +
      r(157, 181, 109, 22, cafe, 9) +
      l("190 167L177 214L139 213M225 165L249 212L267 197", piel, 17) +
      cara(210, 140, 0.74) +
      cara(213, 129, 0.74),
  );
  escena(
    "进",
    "Entro por la puerta. La persona de la izquierda avanza sobre el camino curvo hacia las barras de la entrada.",
    sombra() +
      r(149, 80, 168, 207, madera) +
      r(170, 105, 125, 158, sol) +
      l(
        "174 150L281 138M163 202L306 194M194 111L166 248M237 80L249 273",
        miel,
        21,
      ) +
      p("75 276L242 248L325 296L165 327", coral) +
      persona(124, 120, 0.85, mar) +
      l("118 87L150 116M74 185L119 174L135 261", azul, 19) +
      cara(121, 110, 0.75) +
      flecha(236, 169, 0, 1.11, pino),
    "hielo",
  );
  sumar(
    "出",
    "Sale un brote de la tierra. El tallo sube entre las dos hojas y atraviesa las dos franjas de la maceta.",
    l("123 139L123 192L266 172M274 123L271 198M188 71L197 277", pino, 17) +
      hojaEn(195, 174, -119, 1.08) +
      hojaEn(199, 174, -6, 1.07) +
      l("124 234L134 282L276 275M273 230L291 317", madera, 22) +
      flecha(192, 76, -90, 0.65, pino),
  );
  sumar(
    "用",
    "Para usar el celular toco un ícono. Dos líneas cruzan la pantalla y la barra vertical separa los botones.",
    l("121 94L89 297M143 99L268 84L245 285L234 281", tinta, 20) +
      l("163 161L238 151M158 205L243 199M186 103L198 286", cielo, 16) +
      o(229, 220, 25, sol) +
      l("327 299L231 224", piel, 26),
  );
  sumar(
    "穿",
    "Para ponerme la camisa saco la percha del gancho. Arriba se dobla el cuello y abajo cruzo el cinturón.",
    l(
      "182 58Q222 49 213 80L193 108M125 98L109 151M137 109L275 100L270 125",
      madera,
      19,
    ) +
      l("169 122L138 162M220 115L255 141M166 178L251 168", nieve, 19) +
      l(
        "137 188L151 237L292 217M213 180L214 304L180 308M214 224L101 307",
        oro,
        18,
      ) +
      r(192, 211, 46, 34, cafe) +
      r(201, 219, 28, 17, sol),
  );
  escena(
    "知",
    "Sé la respuesta y levanto la mano. El recuadro de la derecha es mi boca que la dice. En 知道 significa saber.",
    sombra() +
      persona(146, 138, 0.89, azul, false, "-28 70L-54 37L-8 -62M28 70L63 36") +
      l(
        "134 81L92 177M127 153L207 140M76 221L209 202M148 159L85 306M171 238L203 280",
        azul,
        24,
      ) +
      cara(143, 142, 0.85) +
      o(135, 82, 19, piel) +
      burbuja(264, 217, 1.17, "") +
      l("222 218L248 247L302 186", jade, 16) +
      g(
        265,
        92,
        1,
        o(0, 0, 44, sol) +
          r(-19, 34, 39, 28, madera) +
          l("-12 6L0 29L14 3", nieve, 8),
      ),
    "dia",
  );
  sumar(
    "道",
    "El cartel tiene dos luces y tres renglones. A la izquierda dobla el camino. Cuando lo conozco, sé por dónde ir, 知道.",
    l(
      "194 84L213 104M261 67L240 107M167 136L306 122M217 134L209 161",
      madera,
      21,
    ) +
      o(196, 83, 19, oro) +
      o(262, 72, 19, oro) +
      r(181, 153, 95, 114, mar) +
      serie(3, (i) =>
        flecha(231, 182 + i * 31, i === 1 ? 180 : 0, 0.41, nieve),
      ) +
      l("112 93L141 121M83 178L132 167L105 221L133 259", gris, 24) +
      l("77 273Q179 262 317 299", gris, 38) +
      l("90 274L131 274M171 275L212 281M250 287L294 294", nieve, 6),
  );
  escena(
    "起",
    "Suena el despertador. Me levanto, dejo los pies en el piso y la frazada se curva sobre la cama.",
    sombra() +
      r(68, 177, 110, 138, madera) +
      r(77, 201, 92, 39, miel) +
      r(77, 249, 92, 39, miel) +
      o(118, 222, 6, cafe) +
      o(117, 269, 6, cafe) +
      r(150, 223, 210, 94, oro) +
      r(151, 207, 192, 50, nieve) +
      l("232 163L213 101M276 162L306 89", piel, 25) +
      r(205, 154, 93, 92, azul, 27) +
      cara(251, 136, 0.81) +
      l("126 240Q160 292 326 304", coral, 33) +
      reloj(144, 131, 1.12) +
      l("74 76L55 57M143 42V18M195 65L209 43", rojo, 9),
    "dia",
  );
  escena(
    "懂",
    "¡Ahora entiendo! A la izquierda se prende una lámpara. A la derecha las piezas se ordenan en la pizarra y todo encaja.",
    sombra() +
      r(139, 71, 195, 260, madera, 21) +
      l("89 154L84 207M138 136L161 153M114 85L123 323", oro, 17) +
      punto(114, 117, 38, sol) +
      r(97, 139, 34, 27, madera) +
      r(156, 91, 161, 225, pino) +
      r(74, 305, 88, 23, madera) +
      l(
        "167 109L305 100M196 81L215 129M256 67L250 122M272 138L196 151M155 176L319 161",
        menta,
        14,
      ) +
      r(175, 190, 109, 68, nieve) +
      l("191 220L216 242L267 197", jade, 16) +
      l("223 152L228 302M192 278L272 272", menta, 13) +
      linea(159, 315, 159, madera),
  );
}
