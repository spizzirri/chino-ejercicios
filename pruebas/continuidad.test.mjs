import { register } from "node:module";
import { describe, test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { fusionar as servidor } from "../worker/src/fusion-progreso.mjs";
register("./cargar-web.mjs", import.meta.url);

const dom = new JSDOM("<main></main>", { url: "https://chinito.test/" });
globalThis.window = dom.window;
globalThis.location = window.location;
globalThis.HashChangeEvent = window.HashChangeEvent;
globalThis.localStorage = window.localStorage;
const { fusionar: cliente } = await import("/js/nucleo/fusion-progreso.js");
const { crearProgreso } =
  await import("/js/funcionalidades/caracteres/progreso.js");
const { SEMANA } = await import("/js/funcionalidades/caracteres/niveles.js");
const { leerInstantanea } = await import("/js/nucleo/instantanea-progreso.js");
const { crearSincronizador } =
  await import("/js/nucleo/sincronizar-progreso.js");
const { refrescarTrasSincronizar } = await import("/js/nucleo/router.js");
beforeEach(() => localStorage.clear());

function documento(base, cuando, dominados = {}) {
  return {
    caracteres: { niveles: { 山: { base, cuando } }, dominados },
    marcas: { caracteres: cuando },
  };
}

for (const [lado, fusionar] of [
  ["cliente", cliente],
  ["Worker", servidor],
]) {
  describe("Dado el progreso de caracteres en el " + lado, () => {
    for (const [motivo, tiempo, acierto, base] of [
      ["un fallo", 200, false, 4],
      ["tres semanas sin practicar", 100 + 3 * SEMANA, true, 3],
    ]) {
      test(
        "cuando después de " +
          motivo +
          " llega una copia anterior, entonces se conserva el nivel " +
          base,
        () => {
          // Dado
          const viejo = documento(5, 100);
          localStorage.setItem(
            "chinito.caracteres.niveles.v1",
            JSON.stringify(viejo.caracteres.niveles),
          );
          // Cuando
          crearProgreso(() => tiempo).registrar("山", acierto);
          const nuevo = leerInstantanea();
          const ida = fusionar(viejo, nuevo);
          const vuelta = fusionar(nuevo, viejo);
          // Entonces
          assert.deepEqual(ida.caracteres.niveles, {
            山: { base, cuando: tiempo },
          });
          assert.deepEqual(vuelta.caracteres.niveles, ida.caracteres.niveles);
        },
      );
    }
    test("cuando reinicio el mazo y practico, entonces una copia vieja no devuelve la estrella", () => {
      // Dado
      let t = 100;
      const progreso = crearProgreso(() => t);
      progreso.marcarDominado("山", true);
      progreso.registrar("山", true);
      progreso.marcarDominado("水", true);
      const viejo = leerInstantanea();
      // Cuando
      t = 200;
      progreso.cambiarDominio(["山"], false);
      const nuevo = leerInstantanea();
      t = 300;
      progreso.registrar("山", true);
      const mezcla = fusionar(viejo, leerInstantanea());
      // Entonces
      assert.deepEqual(nuevo.caracteres.niveles.山, {
        base: 2,
        cuando: 100,
        dominioEn: 200,
      });
      assert.deepEqual(fusionar(nuevo, viejo).caracteres.dominados, { 水: 1 });
      assert.deepEqual(mezcla.caracteres.dominados, { 水: 1 });
      assert.deepEqual(mezcla.caracteres.niveles.山, {
        base: 3,
        cuando: 300,
        dominioEn: 200,
      });
      assert.deepEqual(fusionar(mezcla, viejo).caracteres, mezcla.caracteres);
    });
    test("cuando marco otra vez en el mismo milisegundo, entonces se respeta la última decisión", () => {
      // Dado
      const progreso = crearProgreso(() => 100);
      progreso.marcarDominado("山", false);
      const viejo = leerInstantanea();
      // Cuando
      progreso.marcarDominado("山", true);
      const mezcla = fusionar(leerInstantanea(), viejo);
      // Entonces
      assert.deepEqual(mezcla.caracteres.dominados, { 山: 1 });
    });
    test("cuando se mezclan documentos antiguos sin marcas de dominio, entonces no se pierden estrellas", () => {
      // Dado
      const a = documento(5, 100, { 山: 1 }),
        b = documento(3, 200, { 口: 1 });
      // Cuando
      const mezcla = fusionar(a, b);
      // Entonces
      assert.deepEqual(mezcla.caracteres.dominados, { 山: 1, 口: 1 });
    });
  });
}

describe("Dado un envío lento", () => {
  test("cuando se contestan dos preguntas durante el PUT, entonces un segundo envío incluye ambas", async () => {
    // Dado
    const bloqueo = Promise.withResolvers(),
      inicio = Promise.withResolvers();
    const envios = [];
    let tarea;
    const sync = crearSincronizador({
      programar: (fn) => {
        tarea = fn;
        return 1;
      },
      cancelar: () => {},
      fetchFn: async (_, init) => {
        if (init.method === "GET") return Response.json({ progreso: {} });
        const progreso = JSON.parse(init.body);
        envios.push(progreso.caracteres.niveles);
        inicio.resolve();
        await bloqueo.promise;
        return Response.json({ progreso });
      },
    });
    // Cuando
    const ciclo = sync.disparar();
    await inicio.promise;
    const progreso = crearProgreso(() => 200);
    progreso.registrar("山", true);
    sync.encolar();
    progreso.registrar("人", false);
    sync.encolar();
    tarea();
    bloqueo.resolve();
    await ciclo;
    // Entonces
    assert.deepEqual(envios, [
      {},
      { 山: { base: 2, cuando: 200 }, 人: { base: 1, cuando: 200 } },
    ]);
    assert.equal(sync.pendiente(), false);
  });
  test("cuando falla la red, entonces el cambio queda pendiente sin reintentos infinitos", async () => {
    // Dado
    let pedidos = 0;
    const sync = crearSincronizador({
      fetchFn: async () => {
        pedidos++;
        throw Error("sin red");
      },
    });
    // Cuando
    await sync.disparar();
    // Entonces
    assert.equal(pedidos, 1);
    assert.equal(sync.pendiente(), true);
  });
});

describe("Dado un cambio remoto del progreso", () => {
  for (const [ruta, n] of [
    ["/", 1],
    ["/unidades", 1],
    ["/unidades/5", 1],
    ["/caracteres", 1],
    ["/videos", 1],
    ["/unidades/3/leccion/1", 0],
    ["/unidades/1/practicar", 0],
    ["/unidades/examen/2", 0],
    ["/unidades/2/examen", 0],
    ["/caracteres/aprender?cat=p", 0],
    ["/videos/clase", 0],
    ["/videos/clase/ejercicios", 0],
  ]) {
    test(
      "cuando estoy en " +
        ruta +
        ", entonces hay " +
        n +
        " recargas de la vista",
      (t) => {
        // Dado
        window.history.replaceState(null, "", "#" + ruta);
        let veces = 0;
        const contar = () => veces++;
        window.addEventListener("hashchange", contar);
        t.after(() => window.removeEventListener("hashchange", contar));
        // Cuando
        refrescarTrasSincronizar();
        // Entonces
        assert.equal(veces, n);
      },
    );
  }
});
