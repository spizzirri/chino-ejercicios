// Test de la lógica de bloqueo progresivo y del examen por unidad (sin navegador).
// Uso: node scripts/test-bloqueo.mjs   (usa un localStorage falso y reescribe los imports absolutos a un tmp)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
const web = path.resolve(import.meta.dirname, "../web/js");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "chinito-"));
function copiar(rel) {
  const dest = path.join(tmp, rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  let src = fs.readFileSync(path.join(web, rel), "utf8");
  src = rel.startsWith("nucleo/")
    ? src.replaceAll('"/js/nucleo/', '"./')
    : src.replaceAll('"/js/', '"./');
  fs.writeFileSync(dest, src);
}
for (const f of [
  "storage.js",
  "examen.js",
  "ui.js",
  "nucleo/aviso-progreso.js",
  "nucleo/instantanea-progreso.js",
  "nucleo/fusion-progreso.js",
])
  copiar(f);
const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => mem.get(k) ?? null,
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
};
const S = await import(path.join(tmp, "storage.js"));
const E = await import(path.join(tmp, "examen.js"));
let n = 0;
const ok = (c, m) => {
  assert.ok(c, m);
  n++;
};

// --- Estado inicial
ok(S.unidadDesbloqueada(1) === true, "U1 siempre abierta");
ok(S.unidadDesbloqueada(2) === false, "U2 bloqueada al inicio");
ok(S.unidadDesbloqueada(7) === false, "U7 bloqueada al inicio");
ok(S.unidadAprobada(1) === false);
ok(S.primeraPendiente(7) === 1 && S.primeraPendiente(1) === null);
// --- Examen U1 reprobado (11/14 = 79%) no desbloquea
let r = S.registrarExamenUnidad(1, 11, 14);
ok(r.aprobado === false && r.pct === 79);
ok(!S.unidadAprobada(1) && !S.unidadDesbloqueada(2), "79% no alcanza");
// --- Examen U1 aprobado (12/14 = 86%)
r = S.registrarExamenUnidad(1, 12, 14);
ok(r.aprobado === true && r.pct === 86);
ok(S.unidadAprobada(1) && S.unidadDesbloqueada(2), "U2 abre tras aprobar U1");
ok(!S.unidadDesbloqueada(3), "U3 sigue cerrada");
let st = S.examenesUnidad()[1];
ok(
  st.mejor === 12 &&
    st.mejorPct === 86 &&
    st.total === 14 &&
    st.aprobado &&
    st.intentos === 2 &&
    st.ultimo > 0,
  "stats por unidad",
);
// reintento peor no pierde lo aprobado
S.registrarExamenUnidad(1, 5, 14);
st = S.examenesUnidad()[1];
ok(
  st.aprobado && st.mejor === 12 && st.intentos === 3,
  "aprobado es permanente, mejor se conserva",
);
// --- Saltos: aprobar U2 sola no abre U7
S.registrarExamenUnidad(2, 13, 14);
ok(S.unidadDesbloqueada(3) && !S.unidadDesbloqueada(7));
// --- Hueco: aprobar U5 sin U3/U4 no abre U6
S.registrarExamenUnidad(5, 14, 14);
ok(
  S.unidadAprobada(5) && !S.unidadDesbloqueada(6),
  "hueco en 3-4 mantiene U6 bloqueada",
);
ok(S.primeraPendiente(6) === 3);
// --- Integrador 1–6 (24/30 = 80%) valida 1..6 y abre U7
S.registrarExamen(6, 23, 30);
ok(!S.unidadDesbloqueada(7), "23/30=77% no abre U7");
S.registrarExamen(6, 24, 30);
for (let u = 1; u <= 6; u++)
  ok(S.unidadAprobada(u), "U" + u + " aprobada por integrador 1–6");
ok(S.unidadDesbloqueada(7), "U7 abierta tras integrador 1–6");
ok(
  !S.unidadAprobada(7) && !S.unidadDesbloqueada(8),
  "U8 cerrada hasta aprobar U7",
);
S.registrarExamenUnidad(7, 12, 14);
ok(S.unidadDesbloqueada(8));
// --- Aislamiento: un estado nuevo con integrador 1–2 directo
mem.clear();
S.registrarExamen(2, 16, 20);
ok(S.unidadDesbloqueada(3) && !S.unidadDesbloqueada(4));
// --- Final 1–15
mem.clear();
S.registrarExamen(15, 40, 50);
ok(S.unidadDesbloqueada(15) && S.unidadAprobada(15));
// --- resetear limpia todo
S.registrarExamenUnidad(1, 14, 14);
S.resetear();
ok(
  !mem.has("chinito.examenes_unidad.v1") &&
    S.unidadDesbloqueada(1) &&
    !S.unidadDesbloqueada(2),
  "resetear",
);

// --- armarExamenUnidad con el banco real (si hay seed) o sintético
const seedPath = path.resolve(
  import.meta.dirname,
  "../seed/ejercicios-libro.json",
);
let banco;
if (process.env.BANCO)
  banco = JSON.parse(fs.readFileSync(process.env.BANCO, "utf8")).ejercicios;
else if (fs.existsSync(seedPath)) {
  const s = JSON.parse(fs.readFileSync(seedPath, "utf8"));
  banco = Array.isArray(s) ? s : s.ejercicios;
}
const tipos = [
  "opcion_multiple",
  "unir_hanzi_pinyin",
  "ordenar_oracion",
  "escuchar_elegir",
  "comprension_lectora",
];
for (let u = 1; u <= 15; u++)
  for (let rep = 0; rep < 30; rep++) {
    const ronda = E.armarExamenUnidad(banco, u);
    ok(
      ronda.length >= 12 && ronda.length <= 14,
      "U" + u + " tamaño " + ronda.length,
    );
    ok(
      ronda.every((e) => e.unidad === u),
      "solo unidad " + u,
    );
    ok(new Set(ronda.map((e) => e.id)).size === ronda.length, "sin duplicados");
    for (const t of tipos)
      ok(
        ronda.some((e) => e.tipo === t),
        "U" + u + " incluye " + t,
      );
  }
// --- Vidas: 3 en lecciones, 2 en exámenes (1 solo fallo permitido)
let v = S.crearVidas("leccion");
ok(
  v.max === 3 && v.vidas === 3 && S.corazones(v) === "❤️❤️❤️",
  "lección arranca con 3 vidas",
);
v.fallar();
ok(
  v.vidas === 2 && S.corazones(v) === "❤️❤️🤍" && !v.sinVidas,
  "1 fallo en lección: ❤️❤️🤍",
);
v.fallar();
v.fallar();
ok(
  v.vidas === 0 && v.sinVidas && v.fallos === 3 && S.corazones(v) === "🤍🤍🤍",
  "3 fallos: sin vidas",
);
v.fallar();
ok(v.vidas === 0, "no baja de 0");
let x = S.crearVidas("examen");
ok(x.max === 2 && S.corazones(x) === "❤️❤️", "examen arranca con 2 vidas");
x.fallar();
ok(
  x.vidas === 1 && !x.sinVidas && S.corazones(x) === "❤️🤍",
  "1er fallo en examen: sigue con 1 vida",
);
x.fallar();
ok(x.sinVidas, "2do fallo en examen: termina");
ok(
  S.examenAprobado(14, 14, 0) && S.examenAprobado(14, 14, 1),
  "0 o 1 fallo aprueba",
);
ok(
  !S.examenAprobado(14, 14, 2) && !S.examenAprobado(9, 14, 2),
  "2 fallos no aprueba nunca",
);
ok(!S.examenAprobado(13, 14, 0), "hay que responder todo");
mem.clear();
r = S.registrarExamenUnidad(3, 13, 14, {
  aprobado: S.examenAprobado(14, 14, 1),
});
ok(
  r.aprobado && S.examenesUnidad()[3].aprobado,
  "examen de unidad con 1 fallo: aprobado",
);
r = S.registrarExamenUnidad(4, 12, 14, {
  aprobado: S.examenAprobado(14, 14, 2),
});
ok(!r.aprobado && r.pct === 86, "86% pero 2 fallos: NO aprobado");
r = S.registrarExamen(2, 18, 20, { aprobado: false });
ok(
  !r.aprobado && !S.unidadDesbloqueada(3),
  "integrador con 2 fallos no valida",
);
r = S.registrarExamen(2, 19, 20, { aprobado: true });
ok(r.aprobado && S.unidadDesbloqueada(3), "integrador con 1 fallo valida 1–2");
mem.clear();

// --- Muestreo aleatorio de lecciones (8 de 24+) y exámenes distintos cada vez
for (let u = 1; u <= 15; u++)
  for (let l = 1; l <= 3; l++) {
    const lista = banco.filter((e) => e.unidad === u && e.leccion === l);
    ok(
      lista.length >= 24,
      "U" + u + " L" + l + " tiene " + lista.length + " (>=24)",
    );
    const vistas = new Set();
    for (let rep = 0; rep < 20; rep++) {
      const m = S.muestrear(lista, 8);
      ok(
        m.length === 8 &&
          new Set(m.map((e) => e.id)).size === 8 &&
          m.every((e) => e.unidad === u && e.leccion === l),
        "muestra de 8 sin repetir",
      );
      m.forEach((e) => vistas.add(e.id));
    }
    ok(
      vistas.size >= 20,
      "U" +
        u +
        " L" +
        l +
        ": 20 partidas cubren " +
        vistas.size +
        " ejercicios distintos",
    );
  }
{
  // ponderación: los fallados salen más que los acertados
  const lista = banco.filter((e) => e.unidad === 1 && e.leccion === 1);
  const malo = lista[0],
    bueno = lista[1];
  mem.set(
    "chinito.progreso.v1",
    JSON.stringify({
      ejercicios: {
        [malo.id]: { ultimo: "mal" },
        [bueno.id]: { ultimo: "ok" },
      },
      racha: 0,
      mejorRacha: 0,
      temas: {},
    }),
  );
  let cm = 0,
    cb = 0;
  for (let rep = 0; rep < 2000; rep++) {
    const m = S.muestrear(lista, 8);
    if (m.includes(malo)) cm++;
    if (m.includes(bueno)) cb++;
  }
  ok(cm > cb * 1.8, "fallado sale más (" + cm + ") que acertado (" + cb + ")");
  mem.clear();
}
for (let u = 1; u <= 15; u++) {
  const a1 = E.armarExamenUnidad(banco, u)
      .map((e) => e.id)
      .sort()
      .join(),
    a2 = E.armarExamenUnidad(banco, u)
      .map((e) => e.id)
      .sort()
      .join();
  ok(a1 !== a2, "U" + u + ": dos exámenes seguidos son distintos");
}
// --- ordenar_oracion: distractores (2–3) de la misma unidad o anteriores, superset y pinyin
for (const e of banco.filter((e) => e.tipo === "ordenar_oracion")) {
  const resto = [...e.opciones];
  for (const t of e.respuesta) {
    const k = resto.indexOf(t);
    ok(k >= 0, e.id + " superset");
    resto.splice(k, 1);
  }
  ok(resto.length >= 2 && resto.length <= 3, e.id + " tiene 2–3 distractores");
  ok(typeof e.pinyin === "string" && e.pinyin.length > 0, e.id + " pinyin");
  ok(!/\p{Script=Han}/u.test(e.consigna), e.id + " sin spoiler");
}

// --- % realizado: incluye las lecturas con la misma regla del mapa
{
  mem.clear();
  const banco = [];
  for (let u = 1; u <= 15; u++)
    for (let l = 1; l <= 4; l++)
      for (let k = 0; k < (l === 4 ? 3 : 26); k++)
        banco.push({ id: "t" + u + "-" + l + "-" + k, unidad: u, leccion: l });
  let r = S.porcentajeRealizado(banco, 8);
  ok(
    r.total === 60 && r.hechas === 0 && r.pct === 0,
    "60 lecciones (15 x 4), incluidas las lecturas",
  );
  S.registrarLeccionCompletada(1, 1);
  S.registrarLeccionCompletada(1, 1);
  S.registrarLeccionCompletada(2, 3);
  r = S.porcentajeRealizado(banco, 8);
  ok(
    r.hechas === 2 && r.pct === 3,
    "repetir una lección no suma dos veces (2/60 ≈ 3 %)",
  );
  S.registrarLeccionCompletada(3, 4);
  ok(
    S.porcentajeRealizado(banco, 8).hechas === 2,
    "marcar L4 sin responder sus lecturas no suma",
  );
  const p = { ejercicios: {}, racha: 0, mejorRacha: 0, temas: {} };
  for (let k = 0; k < 7; k++)
    p.ejercicios["t5-2-" + k] = { ultimo: "ok", intentos: 1, aciertos: 1 };
  mem.set("chinito.progreso.v1", JSON.stringify(p));
  ok(
    S.porcentajeRealizado(banco, 8).hechas === 2,
    "7 aciertos sueltos no completan la lección",
  );
  p.ejercicios["t5-2-7"] = { ultimo: "ok", intentos: 1, aciertos: 1 };
  mem.set("chinito.progreso.v1", JSON.stringify(p));
  ok(
    S.porcentajeRealizado(banco, 8).hechas === 3 &&
      S.leccionCompletada(
        5,
        2,
        banco.filter((e) => e.unidad === 5 && e.leccion === 2),
        8,
      ),
    "retrocompatible: 8 ejercicios distintos acertados = completada",
  );
  ok(
    S.porcentajeRealizado(
      banco.filter((e) => e.unidad <= 2),
      8,
    ).total === 8,
    "el total sale de los datos",
  );
  for (let k = 0; k < 2; k++)
    p.ejercicios["t3-4-" + k] = { ultimo: "ok", intentos: 1, aciertos: 1 };
  mem.set("chinito.progreso.v1", JSON.stringify(p));
  ok(
    S.porcentajeRealizado(banco, 8).hechas === 3,
    "dos de tres lecturas no completan la lección",
  );
  p.ejercicios["t3-4-2"] = { ultimo: "ok", intentos: 1, aciertos: 1 };
  mem.set("chinito.progreso.v1", JSON.stringify(p));
  r = S.porcentajeRealizado(banco, 8);
  ok(r.hechas === 4 && r.pct === 7, "tres de tres lecturas suman una lección");
  for (const e of banco)
    p.ejercicios[e.id] = { ultimo: "ok", intentos: 1, aciertos: 1 };
  mem.set("chinito.progreso.v1", JSON.stringify(p));
  r = S.porcentajeRealizado(banco, 8);
  ok(r.hechas === 60 && r.pct === 100, "el curso completo llega al 100 %");
  S.resetear();
  ok(
    !mem.has("chinito.lecciones.v1") &&
      S.porcentajeRealizado(banco, 8).hechas === 0,
    "resetear borra las lecciones completadas",
  );
}
console.log("OK: " + n + " aserciones");
