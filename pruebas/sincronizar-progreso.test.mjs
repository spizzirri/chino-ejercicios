import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");
const { documentoVacio } = await import("../web/js/nucleo/fusion-progreso.js");
const { aplicarInstantanea, CLAVE_PENDIENTE, leerInstantanea } =
  await import("../web/js/nucleo/instantanea-progreso.js");
const { crearSincronizador, iniciarSincronizacion } =
  await import("../web/js/nucleo/sincronizar-progreso.js");
const { alCambiarProgreso, avisarCambioProgreso } =
  await import("../web/js/nucleo/aviso-progreso.js");
const instantanea = await import("../web/js/nucleo/instantanea-progreso.js");
const { resetear } = await import("../web/js/storage.js");
const { crearProgreso } =
  await import("../web/js/funcionalidades/caracteres/progreso.js");
const sesionVideos = await import("../web/js/funcionalidades/videos/sesion.js");

const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
};
const oyentesVentana = new Map();
globalThis.addEventListener = (tipo, fn) => {
  if (!oyentesVentana.has(tipo)) oyentesVentana.set(tipo, []);
  oyentesVentana.get(tipo).push(fn);
};
function dispararVentana(tipo) {
  for (const fn of oyentesVentana.get(tipo) || []) fn();
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("Dado el cliente de sincronización sin red", () => {
  test("cuando el GET falla, entonces deja el progreso local y marca el envío pendiente", async () => {
    // Dado
    mem.clear();
    const local = documentoVacio();
    local.marcas.unidades = 5;
    local.unidades.validadas = [1];
    aplicarInstantanea(local);
    const sync = crearSincronizador({
      fetchFn: async () => {
        throw new Error("offline");
      },
      espera: 0,
      programar: (fn) => {
        fn();
        return 1;
      },
    });

    // Cuando
    await sync.ciclo();

    // Entonces
    assert.deepEqual(leerInstantanea().unidades.validadas, [1]);
    assert.equal(mem.get(CLAVE_PENDIENTE), "true");
  });
});

describe("Dado el cliente de sincronización con red", () => {
  test("cuando el remoto trae un integrador, entonces lo fusiona con lo local", async () => {
    // Dado
    mem.clear();
    const local = documentoVacio();
    local.marcas.unidades = 2;
    local.unidades.lecciones = { "1-1": { veces: 1, ultimo: 2 } };
    aplicarInstantanea(local);
    const remoto = documentoVacio();
    remoto.marcas.unidades = 8;
    remoto.unidades.validadas = [1, 2];
    const puestos = [];
    const sync = crearSincronizador({
      fetchFn: async (_url, init) => {
        if (!init || init.method === "GET" || !init.method)
          return json({ progreso: remoto, actualizado_en: "t" });
        puestos.push(JSON.parse(init.body));
        return json({ progreso: JSON.parse(init.body), actualizado_en: "t" });
      },
    });

    // Cuando
    await sync.ciclo();
    const ahora = leerInstantanea();

    // Entonces
    assert.deepEqual(ahora.unidades.validadas, [1, 2]);
    assert.deepEqual(ahora.unidades.lecciones, {
      "1-1": { veces: 1, ultimo: 2 },
    });
    assert.equal(puestos.length, 1);
    assert.equal(mem.has(CLAVE_PENDIENTE), false);
  });

  test("cuando vuelve la red después de un fallo, entonces reintenta y limpia el pendiente", async () => {
    // Dado
    mem.clear();
    let hayRed = false;
    const remoto = documentoVacio();
    remoto.marcas.videos = 4;
    remoto.videos.progreso = { v1: { visto: true, ejercicios: {} } };
    const sync = crearSincronizador({
      fetchFn: async (_url, init) => {
        if (!hayRed) throw new Error("offline");
        if (!init || init.method !== "PUT")
          return json({ progreso: remoto, actualizado_en: "t" });
        return json({ progreso: JSON.parse(init.body), actualizado_en: "t" });
      },
    });
    await sync.ciclo();
    const pendienteAntes = mem.get(CLAVE_PENDIENTE);

    // Cuando
    hayRed = true;
    await sync.ciclo();

    // Entonces
    assert.equal(pendienteAntes, "true");
    assert.equal(leerInstantanea().videos.progreso.v1.visto, true);
    assert.equal(mem.has(CLAVE_PENDIENTE), false);
  });
});

describe("Dado un reset local de cada sección", () => {
  test("cuando se reinicia unidades, entonces la marca de reset queda para sincronizar", () => {
    // Dado
    mem.clear();
    localStorage.setItem("chinito.validadas.v1", JSON.stringify([1, 2]));

    // Cuando
    resetear();
    const doc = leerInstantanea();

    // Entonces
    assert.equal(doc.resets.unidades > 0, true);
    assert.deepEqual(doc.unidades.validadas, []);
    assert.equal(mem.has("chinito.validadas.v1"), false);
  });

  test("cuando se reinicia caracteres, entonces borra niveles y deja el reset", () => {
    // Dado
    mem.clear();
    const progreso = crearProgreso(() => 10);
    progreso.registrar("你", true);

    // Cuando
    progreso.resetear();
    const doc = leerInstantanea();

    // Entonces
    assert.equal(doc.resets.caracteres > 0, true);
    assert.deepEqual(doc.caracteres.niveles, {});
  });

  test("cuando se reinicia videos, entonces borra el progreso y deja el reset", () => {
    // Dado
    mem.clear();
    sesionVideos.visto("unidades-01-07");

    // Cuando
    sesionVideos.resetear();
    const doc = leerInstantanea();

    // Entonces
    assert.equal(doc.resets.videos > 0, true);
    assert.deepEqual(doc.videos.progreso, {});
  });
});

describe("Dado el arranque de la sincronización y los avisos", () => {
  test("cuando se inicia, se encola un cambio y el documento remoto viene envuelto, entonces sube y aplica", async () => {
    // Dado
    mem.clear();
    const remoto = documentoVacio();
    remoto.marcas.unidades = 6;
    remoto.unidades.validadas = [1];
    let gets = 0;
    const sync = iniciarSincronizacion({
      fetchFn: async (_url, init) => {
        if (!init || init.method !== "PUT") {
          gets += 1;
          return json({ progreso: remoto, actualizado_en: "t" });
        }
        return json({
          progreso: { ...JSON.parse(init.body), extra: true },
          actualizado_en: "t",
        });
      },
      espera: 0,
      programar: (fn) => {
        fn();
        return 1;
      },
      cancelar: () => {},
    });
    await sync.disparar();

    // Cuando
    const otra = iniciarSincronizacion();
    sync.encolar();
    await sync.disparar();
    const visto = [];
    const soltar = alCambiarProgreso((s) => visto.push(s));
    avisarCambioProgreso("unidades");
    await sync.disparar();
    soltar();
    avisarCambioProgreso("seccion-rara");
    instantanea.marcarEscritura("no-existe");
    instantanea.marcarReset("no-existe");
    instantanea.leerResets();
    instantanea.leerMarcas();
    instantanea.hayPendiente();
    instantanea.fusionarConLocal(remoto);

    // Entonces
    assert.equal(otra, sync);
    assert.equal(gets >= 1, true);
    assert.deepEqual(leerInstantanea().unidades.validadas, [1]);
    assert.deepEqual(visto, ["unidades"]);
    assert.equal(instantanea.estaAplicando(), false);
    assert.equal(typeof sync.instantanea().unidades, "object");
    assert.equal(typeof sync.ahora(), "number");
  });

  test("cuando GET responde 500, entonces queda pendiente", async () => {
    // Dado
    mem.clear();
    const sync = crearSincronizador({
      fetchFn: async () => json({ error: "x" }, 500),
    });

    // Cuando
    await sync.ciclo();

    // Entonces
    assert.equal(mem.get(CLAVE_PENDIENTE), "true");
  });

  test("cuando el JSON local está roto o localStorage tira, entonces no se cae", () => {
    // Dado
    mem.clear();
    mem.set("chinito.progreso.v1", "{");
    mem.set("chinito.sync.resets.v1", "[]");
    const previo = globalThis.localStorage;
    globalThis.localStorage = {
      getItem() {
        throw new Error("privado");
      },
      setItem() {
        throw new Error("privado");
      },
      removeItem() {
        throw new Error("privado");
      },
    };

    // Cuando
    const leido = instantanea.leerInstantanea();
    instantanea.aplicarInstantanea(documentoVacio());
    instantanea.marcarPendiente(true);
    instantanea.marcarPendiente(false);
    globalThis.localStorage = previo;

    // Entonces
    assert.deepEqual(leido.unidades.validadas, []);
  });

  test("cuando GET no trae progreso y PUT tampoco, entonces usa lo local y no rompe", async () => {
    // Dado
    mem.clear();
    const local = documentoVacio();
    local.marcas.unidades = 2;
    local.unidades.validadas = [1];
    aplicarInstantanea(local);
    const sync = crearSincronizador({
      fetchFn: async (_url, init) => {
        if (!init || init.method !== "PUT")
          return json({ actualizado_en: null });
        return json({ actualizado_en: "t" });
      },
    });

    // Cuando
    await sync.ciclo();

    // Entonces
    assert.deepEqual(leerInstantanea().unidades.validadas, [1]);
  });

  test("cuando la pestaña está oculta, entonces no dispara de nuevo; al volver, sí", async () => {
    // Dado
    mem.clear();
    let pedidos = 0;
    const sync = crearSincronizador({
      fetchFn: async () => {
        pedidos += 1;
        return json({ progreso: documentoVacio(), actualizado_en: null });
      },
    });
    sync.iniciar();
    await sync.disparar();
    const despuesDeInicio = pedidos;
    globalThis.document = { visibilityState: "hidden" };

    // Cuando
    dispararVentana("visibilitychange");
    const oculto = pedidos;
    globalThis.document = { visibilityState: "visible" };
    await sync.disparar();

    // Entonces
    assert.equal(despuesDeInicio >= 2, true);
    assert.equal(oculto, despuesDeInicio);
    assert.equal(pedidos > oculto, true);
  });
});
