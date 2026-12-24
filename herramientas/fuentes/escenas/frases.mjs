// En estos dos casos la escena necesita la frase modelo para fijar la función.
import {
  oro,
  azul,
  cielo,
  mar,
  piel,
  cafe,
  madera,
  tinta,
  nieve,
  gris,
  coral,
  rojo,
  r,
  e,
  o,
  p,
  l,
  sombra,
  nubeEn,
  cara,
  burbuja,
  libro,
  pie,
} from "./dibujo.mjs";
export function frases({ escena }) {
  escena(
    "是",
    "我是学生, soy estudiante. Mi cara está arriba. Abro los brazos y llevo un libro junto a la credencial. Así me presento.",
    sombra() +
      r(125, 142, 137, 131, rojo, 33) +
      l("143 221Q144 277 87 311M167 244Q232 296 313 306", mar, 38) +
      pie(84, 314) +
      pie(317, 308) +
      l("92 199L178 183L307 181", piel, 37) +
      r(139, 160, 104, 106, azul, 24) +
      l("117 197L160 188M222 184L280 181", azul, 39) +
      cara(195, 117, 1.4) +
      p("108 72L199 36L285 64L202 99", tinta) +
      l("268 66V101", oro, 8) +
      l("203 230L253 229", piel, 36) +
      libro(251, 232, 0.41) +
      l("162 166L194 212L222 159", oro, 8) +
      r(171, 209, 46, 56, nieve) +
      cara(193, 230, 0.3) +
      r(180, 249, 30, 6, cielo) +
      burbuja(63, 103, 0.9, "Yo"),
    "hielo",
  );
  escena(
    "么",
    "什么 significa «¿qué?». Seguí la caña, la curva del hilo y la cola del pez. ¿Qué habré pescado?",
    p("0 265Q69 238 134 270T267 266T400 266V400H0", azul) +
      nubeEn(79, 51, 0.54) +
      l("60 239Q162 170 195 88Q250 31 237 157", madera, 22) +
      l("80 224L123 184", cafe, 29) +
      o(124, 211, 26, gris) +
      o(124, 211, 15, mar) +
      l("237 152Q232 189 145 277Q180 302 264 265", mar, 11) +
      l("255 268Q223 264 228 241", gris, 13) +
      e(215, 264, 72, 45, oro) +
      p("235 262L291 207Q310 249 302 313", coral) +
      o(176, 253, 9, tinta) +
      p("225 268L197 281L209 257", coral) +
      l("39 323H136M209 353H341", cielo, 8) +
      burbuja(321, 85, 1.09, "?"),
    "dia",
  );
}
