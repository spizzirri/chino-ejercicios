// Detalles puntuales en escenas que ya transmitían el significado
import {
  rosa,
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
  lila,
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
  manzana,
  moneda,
  flecha,
  pie,
  arbol,
  linea,
  pajarito,
} from "./dibujo.mjs";
export function detalles({ escena, sumar }) {
  escena(
    "累",
    "La caja pesa tanto que me doblo. Seguí las sogas que bajan del paquete y las piernas que apenas me sostienen.",
    p("0 303H400V400H0", hoja) +
      sombra() +
      l("194 237L170 297M142 259L115 305M242 254L290 304", mar, 22) +
      l("146 256L232 214L240 258", azul, 38) +
      l("191 184L158 239L227 222L172 296", mar, 27) +
      pie(111, 310) +
      pie(289, 305) +
      cara(262, 190, 0.82) +
      l("183 149L161 206L246 225M228 163L174 237M238 204L266 237", piel, 23) +
      r(99, 63, 164, 99, madera) +
      r(104, 69, 150, 85, miel) +
      l("107 112H257M187 67V158", cafe, 12) +
      gota(304, 153, 0.5, 12),
    "dia",
  );
  sumar(
    "病",
    "El gancho del suero cuelga sobre la cama. Abajo, el enfermo se tapa con la manta.",
    l("171 195V64H198L232 98H170", gris, 14) +
      r(169, 93, 51, 51, nieve) +
      r(175, 110, 39, 27, cielo) +
      l("196 69L231 98", gris, 14),
  );
  sumar(
    "茶",
    "Arriba las hojas se unen en una ramita de té. Las dos diagonales se abren sobre la taza y abajo se ve el platito.",
    l("111 119L292 108M149 84L168 138M232 69L221 137", pino, 14) +
      hojaEn(165, 122, -98, 0.95) +
      hojaEn(223, 119, -18, 0.96) +
      hojaEn(197, 143, 168, 1.37) +
      hojaEn(197, 143, 48, 1.65) +
      l("189 186L164 293", miel, 9),
  );
  sumar(
    "果",
    "Arriba está la fruta dividida en gajos. El tronco se abre en cuatro ramas que sostienen más fruta.",
    l("94 206L297 196M185 205L85 294M203 204L333 289", madera, 22) +
      manzana(94, 203, 0.8) +
      manzana(288, 197, 0.85) +
      hojaEn(98, 282, 158, 0.65) +
      hojaEn(316, 279, 39, 0.73),
  );
  sumar(
    "奶",
    "Una mujer junto a un envase de leche. La curva de la derecha sigue el asa del envase.",
    l("253 154Q342 146 291 262L245 284", azul, 17) +
      l("258 120Q321 104 306 188", azul, 20) +
      l("246 143L165 296", cielo, 15),
  );
  sumar(
    "系",
    "Un hilo une a dos amigos. El moño de arriba se enreda y las puntas caen a ambos lados.",
    l(
      "253 81Q131 63 136 106Q147 154 210 160L238 124Q287 212 164 212L138 246L109 299M241 180L292 286",
      rosa,
      19,
    ) +
      amor(193, 199, 1.12) +
      l("192 217L165 290", rojo, 14) +
      l("185 98Q146 174 206 164", rosa, 20) +
      amor(181, 115, 0.87),
  );
  sumar(
    "家",
    "En casa, el techo cubre al chanchito y la cola se enrosca a la derecha.",
    r(183, 66, 34, 56, coral) +
      l("245 169Q232 242 336 282Q379 255 337 244", rosa, 18) +
      r(238, 96, 55, 38, rojo),
  );
  sumar(
    "下",
    "Bajá en paracaídas. Debajo de la tela, el arnés baja por el centro y se abre hacia la derecha.",
    l("193 113L199 316M212 159L270 205L195 273", mar, 13) +
      cara(198, 231, 0.45),
  );
  sumar(
    "校",
    "Las ramas del árbol y los dos senderos que se cruzan junto al edificio llevan a la escuela.",
    l("132 163L69 272M145 194L166 218", madera, 20) +
      hojaEn(85, 236, -124, 0.62) +
      l("242 189L162 292M195 215L330 305", miel, 17),
  );
  sumar(
    "店",
    "El letrero cuelga sobre el toldo de la tienda. El poste de la izquierda llega hasta la vereda.",
    l("190 64L228 89L224 120M128 110L71 314", madera, 19) +
      g(210, 81, 1, r(-44, -24, 88, 46, rojo) + t(0, 12, 37, "¥", nieve), 15),
  );
  sumar(
    "面",
    "Sobre el bol se ven los palitos y los fideos que cuelgan. En 面条 son fideos. Imaginate una cara en el frente del bol para recordar el otro sentido.",
    l("130 104L297 87M133 123L299 103", madera, 12) +
      l("184 113Q148 125 161 160L173 274M219 123L218 271", sol, 11) +
      ojos(195, 236, 1.36),
  );
  sumar(
    "间",
    "El sol queda entre las dos puertas. La línea de arriba es el marco que las une.",
    l("190 96L277 84L273 143", cafe, 18),
  );
  sumar(
    "牛",
    "Los cuernos de la vaca se abren a ambos lados. Bajá desde el mechón de la frente hasta el hocico y la campana.",
    p("155 142L192 63L204 98L237 74L222 168", madera) +
      l("187 76L200 158", cafe, 16),
  );
  sumar(
    "猫",
    "La cola se enrosca a la izquierda. Las dos orejas asoman sobre la línea de la frente y abajo aparecen los bigotes del gato.",
    l("147 84Q139 165 86 177M138 171Q122 234 69 266", coral, 22) +
      p("163 166L193 88L222 146L267 75L292 151", miel) +
      l("166 145L322 134", coral, 18) +
      p("185 143L195 113L211 155M245 139L264 98L269 145", rosa),
  );
  sumar(
    "几",
    "¿Cuántas frutas hay? Seguí las dos patas curvas que sostienen la mesa y contá lo que hay encima.",
    l(
      "146 106Q155 310 86 303M169 119L209 110Q209 339 307 268L329 234",
      madera,
      18,
    ) +
      r(107, 109, 136, 41, madera, 10) +
      r(107, 117, 128, 6, miel),
  );
  sumar(
    "两",
    "Dos ananás bajo el toldo. Contá las dos frutas siguiendo sus coronas hasta el mostrador.",
    l("156 122L132 241M211 115L180 260", pino, 15) +
      hojaEn(186, 216, -36, 0.83) +
      l("97 171L135 180", cafe, 16),
  );
  escena(
    "月",
    "La luna creciente tiene dos puntas. La gran curva sigue el disco y dos nubes finitas cruzan su cara.",
    o(197, 192, 141, "#FFFFFF25") +
      p("155 72Q345 72 229 306Q295 99 155 72", sol) +
      l("148 82Q161 230 88 314M169 87Q297 31 252 291L209 284", sol, 22) +
      p("101 307Q242 316 251 282Q109 264 152 72Q151 220 101 307", oro) +
      nubeEn(199, 154, 0.63) +
      nubeEn(197, 204, 0.58) +
      brilla(69, 102, 0.85, nieve) +
      brilla(320, 278, 0.75, nieve),
    "noche",
  );
  sumar(
    "天",
    "El cielo está arriba del caminante. Abre los brazos y estira las piernas bajo la franja de luz.",
    l("198 187Q253 288 329 305", mar, 18),
  );
  escena(
    "岁",
    "Las velas encendidas sobre la torta marcan los años. Contalas y seguí la curva del glaseado.",
    sombra() +
      r(92, 153, 210, 172, rosa, 28) +
      r(79, 161, 234, 58, nieve, 24) +
      l("165 150L97 247M169 188Q283 156 122 324M151 215L182 251", rojo, 19) +
      r(82, 309, 235, 25, cielo) +
      [129, 192, 263]
        .map(
          (x, i) =>
            r(x - 10, i === 1 ? 65 : 96, 20, i === 1 ? 98 : 67, coral) +
            gota(x, i === 1 ? 55 : 80, 0.48, 0, oro),
        )
        .join("") +
      linea(129, 144, 127, sol),
    "lila",
  );
  sumar(
    "字",
    "El techo protege al chico que aprende a escribir un carácter en su escritorio.",
    l("178 64L215 90L246 121", rojo, 20) + p("143 118L187 75L250 127", madera),
  );
  sumar(
    "床",
    "La cama está bajo una lámpara. Las barras de madera sujetan el respaldo y las patas.",
    l("185 61L218 88M129 114L64 317M204 135L211 330", madera, 20) +
      p("175 43L203 43L237 95L165 103", oro) +
      r(307, 238, 50, 68, azul, 19) +
      r(300, 247, 69, 13, cielo),
  );
  sumar(
    "钱",
    "Las monedas se apilan a la izquierda. A la derecha, el dinero entra por la ranura de la alcancía.",
    l("141 76L70 211M132 145L188 131M110 183L172 175", oro, 18) +
      moneda(139, 98, 0.84) +
      moneda(92, 179, 0.78) +
      l("141 75L108 158", oro, 15),
  );
  sumar(
    "飞",
    "El avión despega y dobla en el aire. Seguí su estela larga y las dos alas cortitas.",
    l("85 145Q284 62 250 141Q226 257 304 302L317 261", nieve, 23) +
      p("233 196L271 126L257 198L289 242", rojo) +
      l("223 140Q196 307 313 306", nieve, 26),
  );
  escena(
    "视",
    "En 电视, la persona a la izquierda mira el televisor de la derecha. Las dos patas del soporte sostienen la pantalla.",
    sombra() +
      r(176, 95, 137, 132, tinta, 18) +
      r(190, 111, 109, 101, cielo) +
      astro(258, 154, 0.57) +
      p("190 210L239 163L298 210", hoja) +
      l("213 204Q214 296 156 301M237 217Q219 322 311 304L327 249", cafe, 25) +
      r(173, 213, 154, 44, madera) +
      r(191, 227, 104, 16, miel) +
      l("78 158L132 151L68 262M129 208L134 312", jade, 26) +
      r(85, 137, 67, 79, jade, 19) +
      l("92 204L66 293M132 207V309", mar, 21) +
      pie(62, 304) +
      pie(129, 315) +
      l("139 173L170 211", piel, 18) +
      r(156, 194, 21, 42, tinta) +
      cara(138, 102, 0.86),
    "papel",
  );
  sumar(
    "影",
    "La pantalla queda a la izquierda. Los tres haces del proyector forman sombras en el cine.",
    l("280 81L236 157M288 143L233 225M294 205L201 327", "#F5E7A0", 17) +
      p("313 187L220 294L209 82", sol + "55"),
  );
  sumar(
    "桌",
    "Un florero sobre la mesa. La tabla larga descansa en el pie central y en dos patas inclinadas.",
    l("186 238L90 311M202 237L320 303M186 200L196 326", madera, 20),
  );
  sumar(
    "椅",
    "La silla tiene respaldo alto y apoyabrazos. Las dos patas se abren debajo del asiento y el travesaño las une.",
    l("126 159L64 264M140 175L160 197", madera, 21) +
      r(168, 98, 132, 72, coral, 27) +
      l("187 111L283 101M221 68L185 169M233 129L272 156", miel, 17) +
      r(174, 211, 66, 51, madera) +
      r(187, 221, 40, 25, miel) +
      l("258 180L232 304", cafe, 19) +
      linea(77, 157, 89, madera),
  );
  sumar(
    "吗",
    "A la izquierda está la boca que pregunta. A la derecha se balancea el caballito. ¿Sí o no?",
    l("181 123Q296 186 308 237L239 292M132 259L275 248", madera, 18) +
      burbuja(91, 175, 0.81, "?"),
  );
  sumar(
    "啊",
    "¡Ah! La boca de la izquierda se abre cuando salta la sorpresa de la caja. La tapa sube y el resorte se estira.",
    burbuja(99, 164, 0.83, "!") +
      l("157 105L190 98L160 177M138 100L145 299", uva, 22) +
      linea(209, 120, 119, coral) +
      l("274 119L249 271", oro, 19) +
      brilla(272, 84, 1.12) +
      p("211 156L291 145L258 193", sol) +
      punto(284, 166, 15, rojo),
  );
  sumar(
    "妈",
    "Mamá acuna al bebé al lado del caballito. La crin del caballo cuelga sobre el lomo curvo.",
    l("188 104L274 88L257 190M203 122L195 198L288 176", madera, 18) +
      l("186 137L261 124", rojo, 12) +
      g(273, 209, 0.89, e(0, 0, 48, 25, madera) + e(0, 0, 32, 14, miel)),
  );
  sumar(
    "儿",
    "El chico abre las piernas y con una empuja el monopatín. La curva termina en la punta levantada de la tabla.",
    l("206 97Q201 304 274 291L323 237", mar, 20) +
      l("208 97L225 149", azul, 24),
  );
  sumar(
    "女",
    "Una mujer baila con los brazos abiertos. Seguí el pliegue de la falda que se cruza al girar.",
    l("179 75L145 217L283 313", rosa, 20) +
      l("69 191L330 179", rojo, 12) +
      cara(204, 92, 0.68),
  );
  escena(
    "朋",
    "Dos amigos con la misma camiseta. Cada mitad repite el cuerpo y el brazo del compañero.",
    sombra() +
      persona(137, 95, 1.08, azul, false, "-32 82L-56 138M33 78L60 60") +
      persona(249, 95, 1.08, rojo, false, "-30 80L-60 60M30 80L45 143") +
      l(
        "111 95L78 298M160 92L167 256L139 262M216 94L186 298M271 95L277 281L249 280",
        mar,
        15,
      ) +
      r(107, 157, 58, 10, nieve) +
      r(107, 198, 58, 10, nieve) +
      r(217, 152, 57, 12, nieve) +
      r(217, 198, 57, 10, nieve) +
      cara(137, 99, 0.94) +
      cara(248, 98, 0.95) +
      amor(193, 58, 0.81) +
      l("270 118L293 151", rojo, 15),
    "jardin",
  );
  escena(
    "友",
    "Dos amigos se dan la mano para cruzar. Sus brazos y sus pasos se cruzan por el centro.",
    p("0 310H400V400H0", hoja) +
      sombra() +
      l(
        "185 69L159 201L72 289M168 197L216 192L173 302M167 212Q223 303 327 316",
        mar,
        26,
      ) +
      l("271 123L251 221L295 315", cafe, 22) +
      r(134, 100, 67, 121, azul, 23) +
      r(209, 117, 66, 116, coral, 25) +
      l("125 142L169 156L276 118M98 185L148 133M260 164L311 181", piel, 20) +
      cara(168, 84, 0.87) +
      cara(242, 100, 0.86) +
      amor(210, 44, 0.77) +
      pie(74, 291) +
      pie(169, 301) +
      pie(318, 315) +
      pie(170, 300) +
      l("210 205L177 290", mar, 21) +
      l("154 208L86 292", mar, 19),
    "dia",
  );
  sumar(
    "师",
    "El maestro señala la lección. Su brazo se curva junto al pizarrón que descansa sobre el atril.",
    l("149 97Q185 188 92 306", uva, 19),
  );
  sumar(
    "生",
    "Nace un brote. Seguí el tallo desde la tierra hasta las dos filas de hojas nuevas.",
    l("193 74L196 288M138 124L100 213", pino, 18) +
      hojaEn(194, 140, -116, 0.93) +
      hojaEn(197, 136, -15, 0.84),
  );
  escena(
    "同",
    "Dos compañeros de la misma clase, con la misma ropa, bajo el mismo marco.",
    sombra() +
      r(102, 78, 189, 235, madera, 13) +
      r(119, 98, 154, 208, nieve) +
      persona(159, 137, 0.84, rojo) +
      persona(234, 132, 0.86, rojo) +
      amor(159, 206, 0.52, sol) +
      amor(232, 204, 0.52, sol) +
      linea(143, 100, 108, miel),
    "dia",
  );
  escena(
    "先",
    "El primero que cruza la cinta recibe una medalla. Seguí la cinta y las piernas abiertas del ganador.",
    p("0 297H400V400H0", coral) +
      sombra() +
      l("42 356H361", nieve, 13) +
      l("166 209L87 310M209 198Q253 350 325 253", mar, 27) +
      pie(88, 316) +
      pie(327, 253, -56) +
      l("78 58L119 168L158 132M155 147L258 129L313 58", piel, 27) +
      r(142, 109, 96, 110, azul, 19) +
      cara(189, 76, 0.78) +
      p("154 107L188 172L226 105L210 106L189 146L171 107", rojo) +
      moneda(188, 172, 0.72, "1") +
      l("27 209L371 181", rojo, 16),
    "dia",
  );
  sumar(
    "客",
    "El invitado llega con un regalo. El techo y la guirnalda de bienvenida se abren sobre la puerta.",
    l("181 59L210 86M116 101L101 159M129 118L230 80L261 136", rojo, 21) +
      l("163 129L109 202M170 157L78 284M153 176Q243 264 340 251", oro, 18),
  );
  sumar(
    "您",
    "Al saludar con respeto, las dos personas se inclinan. El corazón de abajo acompaña la reverencia.",
    l(
      "147 76L82 181M197 73L166 146M125 249L104 305M271 231L309 263",
      rosa,
      17,
    ) + amor(207, 266, 2.08),
  );
  sumar(
    "哪",
    "¿Qué camino? La boca pregunta a la izquierda y el poste de la derecha tiene dos flechas para elegir.",
    l("161 109L116 269M240 99L252 327", madera, 18) +
      flecha(286, 125, 0, 0.95, oro) +
      flecha(291, 202, 0, 0.81, rosa),
  );
  sumar(
    "谁",
    "¿Quién está en la puerta? La pregunta sale a la izquierda y los listones de la puerta rodean la mirilla.",
    burbuja(135, 88, 0.74, "?") +
      l("119 164L124 267L163 241", rosa, 19) +
      l("141 202L162 178", piel, 15),
  );
  escena(
    "见",
    "Veo un pájaro. Las dos manos sostienen los binoculares y las piernas me acercan al árbol.",
    p("0 300H400V400H0", hoja) +
      sombra() +
      l("178 127Q199 255 91 318M203 204Q207 322 301 298L322 246", mar, 32) +
      pie(94, 317) +
      pie(319, 254, -59) +
      r(138, 123, 96, 107, oro, 21) +
      l("140 108L144 219M159 101L242 102L245 218", piel, 24) +
      cara(191, 97, 0.95) +
      g(
        190,
        91,
        1,
        r(-44, -10, 88, 21, gris) +
          [-26, 26]
            .map((x) => o(x, 0, 23, tinta) + punto(x, 0, 15, cielo))
            .join(""),
      ) +
      arbol(320, 241, 0.93) +
      pajarito(316, 106, rojo),
    "dia",
  );
  sumar(
    "听",
    "La radio de la izquierda suena. Las dos barras del auricular y el cable de la derecha llevan el sonido a mi oído.",
    l(
      "281 98L198 128M172 120L122 300M195 177L317 162M239 174L250 333",
      mar,
      21,
    ) +
      l("193 185Q182 59 264 81Q323 85 300 197", azul, 18) +
      r(176, 152, 37, 70, gris, 19) +
      r(273, 145, 37, 70, gris, 19) +
      l("173 124Q191 243 122 301", mar, 16),
  );
  sumar(
    "开",
    "Levantá la tranca de arriba y empujá la barra transversal para abrir la puerta.",
    l("141 113L263 101M76 202L324 193", madera, 14),
  );
  sumar(
    "睡",
    "A la izquierda se cierra el ojo. A la derecha, las persianas bajan sobre la cama para dormir.",
    r(165, 79, 133, 115, "#4A579B") +
      l(
        "270 91L182 118M181 151L278 136M219 113L223 285M156 205L327 191M175 177L196 233M271 156L263 223",
        lila,
        15,
      ) +
      o(263, 103, 23, sol) +
      o(272, 97, 19, "#4A579B"),
  );
  sumar(
    "爱",
    "La mano de arriba y los brazos que se cruzan envuelven a la otra persona en un abrazo de amor.",
    l("177 165L93 303", azul, 15) + amor(125, 255, 0.93),
  );
  sumar(
    "欢",
    "Dos personas abren los brazos y saltan de alegría al compás de la música.",
    l("97 154L162 136L73 262", oro, 16) +
      l("100 184L171 261", oro, 18) +
      l("197 117L173 180", piel, 18),
  );
  sumar(
    "请",
    "La persona a la izquierda invita a pasar con la mano abierta. A la derecha se abre la puerta. Pasá, por favor.",
    l("59 182L128 159L117 278L172 241", uva, 20) +
      burbuja(115, 92, 0.96, "Pasá"),
  );
  escena(
    "跑",
    "El pie se apoya a la izquierda. La otra pierna se dobla en el aire para seguir corriendo hacia la bandera.",
    p("0 276H400V400H0", coral) +
      l("11 306H389M9 343H391", nieve, 7) +
      sombra(208, 315) +
      l("103 184L101 269L76 278M117 266L169 240", mar, 31) +
      r(88, 110, 80, 70, rojo, 23) +
      l("129 169L134 246M148 206L175 197", azul, 23) +
      l(
        "200 153L268 131L255 209L203 200M203 194Q175 297 310 295L321 235",
        mar,
        33,
      ) +
      r(177, 95, 79, 92, rojo, 23) +
      l("197 132L153 155L131 123M231 128L286 139L311 100", piel, 22) +
      cara(221, 81, 0.83) +
      r(173, 54, 103, 20, rojo) +
      pie(324, 238, -62) +
      pie(94, 278) +
      bandera(360, 290, 0.93) +
      l("34 97H71M15 133H56M32 173H79", nieve, 10) +
      l("252 141Q298 154 278 208L250 215", mar, 32),
    "dia",
  );
  sumar(
    "到",
    "Llegué con la valija. El asa y la base del equipaje quedan frente al marco de la puerta.",
    l("87 275L203 246", tinta, 15) +
      r(117, 90, 84, 39, miel) +
      r(154, 124, 45, 99, miel) +
      r(145, 202, 61, 45, madera) +
      persona(154, 114, 0.87, jade),
  );
  sumar(
    "玩",
    "En la plaza, los postes de la izquierda sostienen el juego y la curva de la derecha baja por el tobogán.",
    l("231 170Q252 300 327 231", oro, 17) +
      l("232 172Q229 328 327 230", oro, 19),
  );
  sumar(
    "休",
    "La persona de la izquierda se apoya en el árbol para descansar. Seguí el brazo relajado hasta la sombra.",
    l("132 93L66 219", oro, 16) + cara(124, 125, 0.56),
  );
}
