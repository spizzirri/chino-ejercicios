import assert from "node:assert/strict";
import test from "node:test";
import { DIA, nivelEfectivo, aplicarRespuesta, elegirPonderado, pasoRacha } from "../web/js/funcionalidades/caracteres/niveles.js";

const T0 = 1.8e12;

test("la racha sube, el error la corta y el récord no baja", () => {
  let racha = { actual: 0, record: 0 };
  for (let i = 0; i < 5; i++) racha = pasoRacha(racha, true);
  assert.deepEqual({ actual: racha.actual, record: racha.record }, { actual: 5, record: 5 });
  let r = pasoRacha(racha, false);
  assert.deepEqual([r.actual, r.record, r.nuevoRecord], [0, 5, false]);
  racha = { actual: r.actual, record: r.record };
  for (let i = 0; i < 3; i++) racha = pasoRacha(racha, true);
  assert.equal(racha.record, 5);
  r = pasoRacha({ actual: 5, record: 5 }, true);
  assert.equal(r.nuevoRecord, true);
  assert.equal(pasoRacha({ actual: 0, record: 0 }, true).nuevoRecord, false);
});

test("el nivel sube hasta 5, baja hasta 1 y decae por semanas", () => {
  let reg;
  let ahora = T0;
  assert.equal(nivelEfectivo(reg, ahora), 1);
  const seq = [];
  for (let i = 0; i < 6; i++) { reg = aplicarRespuesta(reg, true, ahora); seq.push(reg.base); ahora += 1000; }
  assert.deepEqual(seq, [2, 3, 4, 5, 5, 5]);
  reg = aplicarRespuesta(reg, false, ahora);
  assert.equal(reg.base, 4);
  for (let i = 0; i < 6; i++) reg = aplicarRespuesta(reg, false, ahora);
  assert.equal(reg.base, 1);
  const base = { base: 5, cuando: T0 };
  assert.deepEqual(
    [7, 14, 28].map((d) => nivelEfectivo(base, T0 + d * DIA)),
    [4, 3, 1],
  );
  const despues = aplicarRespuesta(base, true, T0 + 14 * DIA);
  assert.deepEqual(despues, { base: 4, cuando: T0 + 14 * DIA });
  assert.equal(aplicarRespuesta(base, false, T0 + 14 * DIA).base, 2);
});

test("prioriza los niveles bajos y no repite el anterior si hay otro", () => {
  const items = [{ id: "a", n: 1 }, { id: "b", n: 2 }, { id: "c", n: 3 }, { id: "d", n: 4 }, { id: "e", n: 5 }];
  const cnt = { a: 0, b: 0, c: 0, d: 0, e: 0 };
  let seed = 12345;
  const rng = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  let ultimo = null;
  let repetidos = 0;
  for (let i = 0; i < 20000; i++) {
    const x = elegirPonderado(items, (o) => o.n, ultimo, rng);
    cnt[x.id]++;
    if (x === ultimo) repetidos++;
    ultimo = x;
  }
  assert.equal(repetidos, 0);
  assert.ok(cnt.a > cnt.b && cnt.b > cnt.c && cnt.c > cnt.d);
  assert.equal(elegirPonderado([items[0]], (o) => o.n, items[0], rng), items[0]);
});
