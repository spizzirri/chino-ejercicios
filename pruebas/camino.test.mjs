import assert from "node:assert/strict";
import test from "node:test";
import { armarNodos, dondeVaElPanda, esCoherente, estrellasPorAciertos } from "../web/js/funcionalidades/unidades/camino.js";
import { temaDe, temasDe } from "../web/js/funcionalidades/unidades/paradas.js";

const abiertaHasta = (max) => (u) => u <= max;
const nadaHecho = () => false;
const estrellasFijas = () => 3;

function unidades(...cuentas) {
  return cuentas.map((n, i) => ({
    unidad: i + 1,
    lecciones: Array.from({ length: n }, (_, k) => ({ numero: k + 1, titulo: "L" + (k + 1) })),
  }));
}

test("las estrellas salen del porcentaje de aciertos", () => {
  assert.equal(estrellasPorAciertos(9, 10), 3);
  assert.equal(estrellasPorAciertos(90, 100), 3);
  assert.equal(estrellasPorAciertos(89, 100), 2);
  assert.equal(estrellasPorAciertos(70, 100), 2);
  assert.equal(estrellasPorAciertos(69, 100), 1);
  assert.equal(estrellasPorAciertos(0, 5), 1);
  assert.equal(estrellasPorAciertos(0, 0), 1);
});

test("la primera lección pendiente de una unidad abierta es la actual, y no hay una bloqueada antes", () => {
  const nodos = armarNodos(unidades(2, 1), {
    abierta: abiertaHasta(1),
    completada: (u, lec) => u === 1 && lec.numero === 1,
    estrellas: estrellasFijas,
  });
  assert.deepEqual(nodos.map((n) => n.estado), ["completado", "actual", "bloqueado"]);
  assert.equal(nodos[0].estrellas, 3);
  assert.equal(nodos[1].estrellas, 0);
  assert.equal(nodos.filter((n) => n.estado === "actual").length, 1);
  assert.equal(esCoherente(nodos), true);
  assert.deepEqual(dondeVaElPanda(nodos), { tipo: "nodo", unidad: 1, leccion: 2, mensaje: "¡Dale, esta es la tuya!" });
});

test("en una unidad abierta las lecciones se abren de a una", () => {
  const nodos = armarNodos(unidades(3, 2), {
    abierta: abiertaHasta(1),
    completada: nadaHecho,
    estrellas: estrellasFijas,
  });
  assert.deepEqual(nodos.map((n) => n.estado), ["actual", "bloqueado", "bloqueado", "bloqueado", "bloqueado"]);
  assert.equal(nodos[1].motivo, "leccion");
  assert.equal(nodos[3].motivo, "unidad");
  assert.equal(esCoherente(nodos), true);
});

test("completar una lección abre solo la siguiente, y una hecha más adelante sigue jugable", () => {
  const nodos = armarNodos(unidades(4), {
    abierta: () => true,
    completada: (_u, lec) => lec.numero === 1 || lec.numero === 3,
    estrellas: () => 2,
  });
  assert.deepEqual(nodos.map((n) => n.estado), ["completado", "actual", "completado", "bloqueado"]);
  assert.equal(nodos[0].estrellas, 2);
  assert.equal(nodos[2].estrellas, 2);
  assert.equal(nodos[3].motivo, "leccion");
  assert.equal(esCoherente(nodos), true);
});

test("la primera lección de otra unidad abierta queda disponible, sin una bloqueada antes de la actual", () => {
  const nodos = armarNodos(unidades(2, 2), {
    abierta: () => true,
    completada: (u, lec) => u === 1 && lec.numero === 1,
    estrellas: estrellasFijas,
  });
  assert.deepEqual(nodos.map((n) => n.estado), ["completado", "actual", "disponible", "bloqueado"]);
  assert.equal(esCoherente(nodos), true);
});

test("si la unidad está hecha y la siguiente cerrada, el panda señala el examen", () => {
  const nodos = armarNodos(unidades(2, 2), {
    abierta: abiertaHasta(1),
    completada: (u) => u === 1,
    estrellas: () => 1,
  });
  assert.ok(nodos.filter((n) => n.unidad === 1).every((n) => n.estado === "completado" && n.estrellas === 1));
  assert.ok(nodos.filter((n) => n.unidad === 2).every((n) => n.estado === "bloqueado"));
  assert.equal(esCoherente(nodos), true);
  assert.equal(dondeVaElPanda(nodos).tipo, "examen");
  assert.equal(dondeVaElPanda(nodos).unidad, 1);
});

test("el camino termina sin un actual cuando no queda nada bloqueado", () => {
  const nodos = armarNodos(unidades(1, 1), {
    abierta: abiertaHasta(2),
    completada: () => true,
    estrellas: estrellasFijas,
  });
  assert.equal(nodos.some((n) => n.estado === "actual"), false);
  assert.equal(dondeVaElPanda(nodos).tipo, "fin");
  assert.equal(esCoherente(nodos), true);
});

test("un bloqueo delante de la lección en curso no es coherente", () => {
  assert.equal(esCoherente([{ estado: "bloqueado" }, { estado: "actual" }]), false);
  assert.equal(esCoherente([{ estado: "bloqueado" }, { estado: "disponible" }]), false);
  assert.equal(esCoherente([{ estado: "completado" }, { estado: "bloqueado" }]), true);
});

test("la cantidad de nodos es la de las lecciones que llegaron, no un número fijo", () => {
  assert.equal(armarNodos(unidades(1), { abierta: abiertaHasta(1), completada: nadaHecho, estrellas: estrellasFijas }).length, 1);
  const raras = [{ unidad: 4, lecciones: [{ numero: 2, titulo: "B" }, { numero: 1, titulo: "A" }] }];
  const nodos = armarNodos(raras, { abierta: () => true, completada: nadaHecho, estrellas: estrellasFijas });
  assert.deepEqual(nodos.map((n) => n.numero), [1, 2]);
  assert.equal(nodos[0].titulo, "A");
});

test("los lugares cubren las unidades conocidas y una unidad nueva usa el título de la API", () => {
  assert.equal(temaDe({ unidad: 1, titulo_es: "¡Hola!" }).lugar, "Beijing");
  assert.equal(temaDe({ unidad: 2, titulo_es: "Nombres" }).hito, "muralla");
  assert.equal(temaDe({ unidad: 14, titulo_es: "Cine" }).lugar, "Shanghái");
  assert.equal(temaDe({ unidad: 15, titulo_es: "Daxing" }).lugar, "Aeropuerto Daxing");
  const nueva = temaDe({ unidad: 16, titulo_es: "Unidad 16 · El mercado", lecciones: [{ numero: 1 }] });
  assert.equal(nueva.lugar, "El mercado");
  assert.equal(nueva.hito, "pagoda");
  assert.equal(nueva.lecciones.length, 1);
  const temas = temasDe([
    { unidad: 3, titulo_es: "C", lecciones: [] },
    { unidad: 1, titulo_es: "A", lecciones: [{ numero: 2 }, { numero: 1 }] },
  ]);
  assert.deepEqual(temas.map((t) => t.unidad), [1, 3]);
  assert.deepEqual(temas[0].lecciones.map((l) => l.numero), [1, 2]);
});
