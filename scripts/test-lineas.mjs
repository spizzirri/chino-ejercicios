// Tests (sin navegador) de: parser de hablantes, colores/contraste, segmentador de palabras tocables,
// render de comprension_lectora (líneas por hablante) y que NO se regalen glosas en ordenar_oracion antes de comprobar ni en exámenes.
// Uso: node scripts/test-lineas.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
const raiz = path.resolve(import.meta.dirname, ".."),
  web = path.join(raiz, "web/js");
let n = 0;
const ok = (c, m) => {
  assert.ok(c, m);
  n++;
};
const eq = (a, b, m) => {
  assert.deepEqual(a, b, m);
  n++;
};
const L = await import(path.join(web, "lineas.js")),
  P = await import(path.join(web, "palabras.js"));
const ej = JSON.parse(
  fs.readFileSync(path.join(raiz, "seed/ejercicios-libro.json"), "utf8"),
);
const teoria = JSON.parse(
  fs.readFileSync(path.join(raiz, "seed/teoria-unidades.json"), "utf8"),
);
const lecturas = ej.filter((e) => e.tipo === "comprension_lectora");

// ---- 1. Parser de hablantes
{
  const l = L.dividirHablantes(
    "陈天中正在找他的手机。他问妈妈：“我的手机在哪里？”妈妈说：“我不知道。”陈天中说：“不在那里。”妈妈说：“你看！”",
  );
  eq(
    l.map((x) => x.hablante),
    ["", "陈天中", "妈妈", "陈天中", "妈妈"],
    "narración + 4 turnos; 他 se resuelve al protagonista",
  );
  ok(
    l[1].hanzi === "他问妈妈：“我的手机在哪里？”" &&
      l[2].hanzi === "妈妈说：“我不知道。”",
    "cada turno en su línea, con su lead-in",
  );
  eq(
    L.dividirHablantes("王老师：“大家好！”学生们：“老师，您好！”").map(
      (x) => x.hablante,
    ),
    ["王老师", "学生们"],
    "formato «Nombre：“…”»",
  );
  eq(
    L.dividirHablantes("我叫李文。我是学生。"),
    [{ hablante: "", hanzi: "我叫李文。我是学生。" }],
    "sin diálogo: una sola línea de narración",
  );
  eq(
    L.dividirHablantes(
      "刘小雪给妈妈打电话：“妈妈，你好。”妈妈说：“好。”小雪说：“再见。”",
    ).map((x) => x.hablante),
    ["刘小雪", "妈妈", "刘小雪"],
    "小雪 = 刘小雪 (alias)",
  );
  eq(
    L.dividirHablantes(
      "杨同乐问他：“你会写哪些字？”儿子说：“我会写‘大’、‘小’！”",
    ).map((x) => x.hablante),
    ["杨同乐", "儿子"],
    "comillas internas ‘…’ no cortan el turno",
  );
  ok(
    L.dividirHablantes("“好！”他说。").length >= 1,
    "no revienta con cita sin lead-in",
  );
  eq(L.hablanteDe("她对服务员说："), "她", "hablanteDe");
  const es = L.dividirTraduccion(
    "Chen: «¡Hola, Annie!» Bai: «No soy Annie.» Chen: «¡Perdón!»",
    L.dividirHablantes(
      "陈天中：“你好，安妮！”白家月：“我不是安妮。”陈天中：“对不起！”",
    ),
  );
  eq(
    es,
    ["Chen: «¡Hola, Annie!»", "Bai: «No soy Annie.»", "Chen: «¡Perdón!»"],
    "traducción cortada igual que el chino",
  );
  ok(
    L.dividirTraduccion(
      "Todo en una frase.",
      L.dividirHablantes("王老师：“好。”"),
    ) === null,
    "si no coincide devuelve null (no inventa)",
  );
}
// ---- 2. Los 49 párrafos del seed
let conDialogo = 0;
for (const e of lecturas) {
  const o = e.opciones,
    ls = L.dividirHablantes(o.texto);
  ok(
    ls.map((x) => x.hanzi).join("") === o.texto,
    e.id + ": las líneas reconstruyen el texto",
  );
  const citas = (o.texto.match(/“[^”]*”/g) || []).length;
  ok(
    ls.filter((x) => x.hablante).length === citas,
    e.id + ": un turno por cada cita",
  );
  if (citas) {
    conDialogo++;
    ok(Array.isArray(o.lineas), e.id + ": el seed trae lineas");
    eq(
      o.lineas.map((x) => [x.hablante, x.hanzi]),
      ls.map((x) => [x.hablante, x.hanzi]),
      e.id + ": seed = parser de la app",
    );
    ok(
      o.lineas.every((x) => x.pinyin && x.es),
      e.id + ": pinyin y traducción por línea",
    );
    ok(
      !o.lineas.some(
        (x, i) => i && x.hablante && x.hablante === o.lineas[i - 1].hablante,
      ),
      e.id + ": nadie habla dos veces seguidas sin que lo separe otra línea",
    );
  } else ok(!o.lineas, e.id + ": párrafo corrido sin lineas");
  ok(L.lineasDe(o).length >= 1, e.id + ": lineasDe");
  // un hablante, un color; máx. 6 por párrafo en el seed (la paleta no se repite dentro de un párrafo)
  const hablantes = new Set(ls.map((x) => x.hablante).filter(Boolean));
  ok(hablantes.size <= L.PALETA.length, e.id + ": entran en la paleta");
}
ok(conDialogo === 18, "18 lecturas con diálogo (hay " + conDialogo + ")");
// ---- 3. Paleta: contraste >= 4.5:1 contra todos los fondos de la app, distintos entre sí y sin amarillos
{
  const lum = (hex) => {
    const c = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const contraste = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const hue = (hex) => {
    const [r, g, b] = [1, 3, 5].map(
      (i) => parseInt(hex.slice(i, i + 2), 16) / 255,
    );
    const mx = Math.max(r, g, b),
      mn = Math.min(r, g, b),
      d = mx - mn;
    if (!d) return 0;
    const h =
      mx === r
        ? ((g - b) / d) % 6
        : mx === g
          ? (b - r) / d + 2
          : (r - g) / d + 4;
    return (h * 60 + 360) % 360;
  };
  const fondos = ["#ffffff", "#fbf8f3", "#faf7f2", "#f6f2ea"];
  for (const p of L.PALETA) {
    for (const f of fondos)
      ok(
        contraste(p.color, f) >= 4.5,
        p.nombre +
          " " +
          p.color +
          " sobre " +
          f +
          " = " +
          contraste(p.color, f).toFixed(2),
      );
    ok(!(hue(p.color) > 40 && hue(p.color) < 75), p.nombre + " no es amarillo");
  }
  ok(
    new Set(L.PALETA.map((p) => p.color)).size === L.PALETA.length &&
      L.PALETA.length >= 4,
    "colores distintos (>= 4)",
  );
  const c = L.colorear(
    L.dividirHablantes(
      "王老师：“大家好！”学生们：“老师，您好！”王老师：“同学们好！”",
    ),
  );
  ok(
    c("王老师").color === L.PALETA[0].color &&
      c("学生们").color === L.PALETA[1].color &&
      c("王老师") === c("王老师"),
    "mismo hablante = mismo color; en orden de aparición",
  );
  ok(
    c("") === null && c("desconocido") === null,
    "la narración no tiene color",
  );
  console.log(
    "  contrastes mínimos:",
    L.PALETA.map(
      (p) =>
        p.nombre +
        " " +
        Math.min(...fondos.map((f) => contraste(p.color, f))).toFixed(1),
    ).join(", "),
  );
}
// ---- 4. Segmentador
const vocabHasta = (u) =>
  teoria.filter((t) => t.unidad <= u).flatMap((t) => t.vocabulario);
{
  eq(P.silabas("xuésheng"), ["xué", "sheng"], "sílabas");
  eq(P.silabas("tóngxuémen"), ["tóng", "xué", "men"]);
  eq(P.silabas("nǚ'ér"), ["nǚ", "ér"]);
  eq(P.silabas("nǐ hǎo"), ["nǐ", "hǎo"]);
  const dic = P.construirDic([
    { hanzi: "老师", pinyin: "lǎoshī", significado: "profesor/a" },
    { hanzi: "学生", pinyin: "xuésheng", significado: "alumno" },
    { hanzi: "好", pinyin: "hǎo", significado: "bien" },
    { hanzi: "不客气", pinyin: "bú kèqi", significado: "de nada" },
    { hanzi: "不", pinyin: "bù", significado: "no" },
    { hanzi: "客", pinyin: "kè", significado: "invitado" },
  ]);
  const seg = (t) => P.segmentar(t, dic).map((s) => s.t);
  eq(
    seg("老师，你好！"),
    ["老师", "，", "你", "好", "！"],
    "palabra + signos + caracteres sueltos",
  );
  eq(
    seg("不客气"),
    ["不客气"],
    "gana la coincidencia más larga (不客气 y no 不 + 客 + 气)",
  );
  const x = P.segmentar("学", dic)[0].entrada;
  ok(
    x.pinyin === "xué" &&
      x.parteDe.startsWith("学生") &&
      x.significado === null &&
      x.palabra === false,
    "carácter que solo está dentro de una palabra: pinyin por sílaba + «parte de»",
  );
  const y = P.segmentar("龙", dic)[0].entrada;
  ok(
    y.pinyin === null && y.significado === null,
    "carácter desconocido: sin datos (igual suena)",
  );
  ok(
    P.segmentar("老师", dic)[0].entrada.palabra === true,
    "palabra completa marcada",
  );
  eq(
    P.segmentar("a b", dic).map((s) => s.han),
    [false],
    "texto no chino queda intacto",
  );
  // con el vocabulario real: cobertura total de los 49 párrafos con el diccionario de su unidad
  let car = 0;
  for (const e of lecturas) {
    const dic2 = P.construirDic(vocabHasta(e.unidad)),
      segs = P.segmentar(e.opciones.texto, dic2);
    ok(
      segs.map((s) => s.t).join("") === e.opciones.texto,
      e.id + ": los segmentos reconstruyen el texto",
    );
    for (const s of segs)
      if (s.han) {
        car++;
        ok(s.entrada.pinyin, e.id + ": «" + s.t + "» tiene pinyin");
        ok(
          s.entrada.significado || s.entrada.parteDe,
          e.id + ": «" + s.t + "» tiene significado o «parte de»",
        );
      }
  }
  console.log("  segmentos con datos:", car);
  // el diccionario de la unidad N no trae palabras de unidades posteriores
  const d1 = P.construirDic(vocabHasta(1));
  ok(
    !d1.palabras.has("什么时候") && d1.palabras.has("你好"),
    "diccionario acumulado: U1 no conoce palabras de U11",
  );
}
// ---- 5. Render con DOM falso
const src = fs.readFileSync(
  path.join(raiz, "scripts/test-ordenar-teoria.mjs"),
  "utf8",
);
const claseNodo = src.slice(
  src.indexOf("class Nodo"),
  src.indexOf("globalThis.document"),
);
const Nodo = new Function(claseNodo + "; return Nodo;")();
globalThis.document = {
  createElement: (t) => new Nodo(t),
  createTextNode: (s) => new Nodo("#text", s),
};
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "chinito-ln-"));
const habladas = [];
globalThis.__h = habladas;
fs.writeFileSync(
  path.join(tmp, "tts.js"),
  "export const hablar = (t) => { globalThis.__h.push(t); return true; }; export const hayTTS = () => true;",
);
for (const f of ["ui.js", "lineas.js"])
  fs.writeFileSync(
    path.join(tmp, f),
    fs.readFileSync(path.join(web, f), "utf8"),
  );
const rw = (f, out) =>
  fs.writeFileSync(
    path.join(tmp, out),
    fs.readFileSync(path.join(web, f), "utf8").replaceAll('"/js/', '"./'),
  );
fs.mkdirSync(path.join(tmp, "nucleo"));
rw("nucleo/aciertos.js", "nucleo/aciertos.js");
rw("nucleo/orden-alternativo.js", "nucleo/orden-alternativo.js");
rw("tipos/comprension_lectora.js", "lectora.js");
rw("tipos/ordenar_oracion.js", "ordenar.js");
const lectora = await import(path.join(tmp, "lectora.js")),
  ordenar = await import(path.join(tmp, "ordenar.js"));
{
  const e = lecturas.find(
    (x) =>
      x.unidad === 11 &&
      x.opciones.lineas &&
      new Set(x.opciones.lineas.map((l) => l.hablante).filter(Boolean)).size >=
        2,
  );
  const llamadas = [];
  const tocable = (el, texto, unidad) => llamadas.push({ texto, unidad });
  const cont = new Nodo("div");
  let res = null;
  lectora.render(
    e,
    cont,
    (b) => {
      res = b;
    },
    { glosas: true, tocable },
  );
  const filas = cont.all().filter((x) => x.classList.contains("linea-lectura"));
  eq(filas.length, e.opciones.lineas.length, "una fila por línea");
  ok(
    filas.every((f, i) =>
      e.opciones.lineas[i].hablante
        ? f.attrs.style.startsWith("--hab:#") &&
          f.attrs["data-hablante"] === e.opciones.lineas[i].hablante
        : !f.attrs.style,
    ),
    "habla = color; narración sin color",
  );
  const colorDe = (h) =>
    filas.find((f) => f.attrs["data-hablante"] === h).attrs.style;
  const hs = [
    ...new Set(e.opciones.lineas.map((l) => l.hablante).filter(Boolean)),
  ];
  ok(
    hs.length >= 2 && new Set(hs.map(colorDe)).size === hs.length,
    "hablantes distintos = colores distintos",
  );
  eq(llamadas.length, filas.length, "en lecciones cada línea es tocable");
  ok(
    llamadas.every((c) => c.unidad === e.unidad),
    "con el diccionario de su unidad",
  );
  const es = cont.all().filter((x) => x.classList.contains("linea-es"));
  ok(
    es.length === filas.length && es.every((x) => x.hidden),
    "traducción por línea oculta antes de responder",
  );
  cont
    .all()
    .filter((x) => x.classList.contains("op"))
    .forEach(() => {});
  for (const preg of cont
    .all()
    .filter((x) => x.classList.contains("pregunta"))) {
    const idx = cont
      .all()
      .filter((x) => x.classList.contains("pregunta"))
      .indexOf(preg);
    const b = preg
      .all()
      .find(
        (x) => x.classList.contains("op") && x.textContent === e.respuesta[idx],
      );
    b.fire("click");
  }
  ok(
    res === true && es.every((x) => !x.hidden),
    "al terminar se muestra la traducción de cada línea",
  );
  // examen: sin glosas
  const c2 = [];
  lectora.render(e, new Nodo("div"), () => {}, {
    glosas: false,
    tocable: (...a) => c2.push(a),
  });
  ok(c2.length === 0, "en exámenes no hay palabras tocables");
  // ejercicio publicado sin lineas: parser de respaldo
  const sinLineas = structuredClone(e);
  delete sinLineas.opciones.lineas;
  const c3 = new Nodo("div");
  lectora.render(sinLineas, c3, () => {}, {});
  ok(
    c3.all().filter((x) => x.classList.contains("linea-lectura")).length ===
      e.opciones.lineas.length,
    "sin opciones.lineas: el parser de la app arma las mismas líneas",
  );
  const sinPy = structuredClone(sinLineas);
  sinPy.opciones.pinyin = "pin yin";
  const c4 = new Nodo("div");
  lectora.render(sinPy, c4, () => {}, {});
  ok(
    c4.all().some((x) => x.classList.contains("lectura-py")),
    "sin pinyin por línea usa el pinyin del párrafo",
  );
}
{
  // ordenar_oracion: nada de glosas antes de comprobar; después sí (la solución ya se mostró)
  const e = ej.find((x) => x.tipo === "ordenar_oracion" && x.unidad === 3);
  const llamadas = [];
  const cont = new Nodo("div");
  ordenar.render(e, cont, () => {}, {
    glosas: true,
    tocable: (el, t) => llamadas.push(t),
  });
  ok(
    llamadas.length === 0,
    "ordenar: sin palabras tocables antes de comprobar",
  );
  const banc = cont.all().find((x) => x.classList.contains("banco")),
    usados = new Set();
  for (const t of e.respuesta) {
    const b = banc.children.find((c) => c.textContent === t && !usados.has(c));
    usados.add(b);
    b.fire("click");
  }
  cont
    .all()
    .find((x) => x.tagName === "button" && x.textContent === "Comprobar")
    .fire("click");
  eq(
    llamadas,
    [e.respuesta.join("")],
    "ordenar: tocable recién después de comprobar",
  );
}
// ---- 6. Validación del Worker (opciones.lineas opcional y retrocompatible)
{
  const srcW = fs
    .readFileSync(path.join(raiz, "worker/src/index.js"), "utf8")
    .replace(/^import .*\n/gm, "");
  const { validar } = new Function(
    srcW.slice(0, srcW.indexOf("function fila")).replace(/^export /gm, "") +
      "; return { validar };",
  )();
  const base = structuredClone(lecturas.find((x) => x.opciones.lineas));
  eq(validar(base), [], "lectura con lineas válida");
  const sin = structuredClone(base);
  delete sin.opciones.lineas;
  eq(validar(sin), [], "retrocompatible: sin lineas sigue válida");
  const mal1 = structuredClone(base);
  mal1.opciones.lineas[0].hanzi = "otra cosa";
  ok(
    validar(mal1).some((m) => m.includes("reconstruir")),
    "lineas que no reconstruyen el texto se rechazan",
  );
  const mal2 = structuredClone(base);
  mal2.opciones.lineas = "x";
  ok(
    validar(mal2).some((m) => m.includes("lineas")),
    "lineas no-array se rechaza",
  );
  const mal3 = structuredClone(base);
  mal3.opciones.lineas[0].hablante = 5;
  ok(validar(mal3).length > 0, "hablante no-string se rechaza");
}
console.log("OK: " + n + " aserciones");
