import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");
const { crearAlmacen } = await import("../web/js/nucleo/almacenamiento.js");
const { enMenu, listar, registrar, resolver } =
  await import("../web/js/nucleo/registro.js");

const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => mem.set(k, String(v)),
  removeItem: (k) => mem.delete(k),
};

const storage = await import("../web/js/storage.js");

describe("Dado el almacén con prefijo", () => {
  test("cuando se guarda y se lee, entonces la clave lleva el prefijo y la versión", () => {
    // Dado
    mem.clear();
    const almacen = crearAlmacen("chinito.videos.");

    // Cuando
    const guardo = almacen.guardar("progreso.v1", { visto: true });
    const leido = almacen.leer("progreso.v1", {});

    // Entonces
    assert.equal(guardo, true);
    assert.deepEqual(leido, { visto: true });
    assert.equal(mem.has("chinito.videos.progreso.v1"), true);
  });

  test("cuando el JSON está roto, entonces devuelve el defecto", () => {
    // Dado
    mem.set("chinito.videos.progreso.v1", "{");
    const almacen = crearAlmacen("chinito.videos.");

    // Cuando
    const leido = almacen.leer("progreso.v1", { vacio: true });

    // Entonces
    assert.deepEqual(leido, { vacio: true });
  });
});

describe("Dado el registro de funcionalidades", () => {
  test("cuando se registran dos y una no va al menú, entonces el menú solo lista la visible", () => {
    // Dado
    const menu = {
      id: "menu-prueba-" + Date.now(),
      titulo: "Inicio",
      enMenu: false,
      coincidir: (p) => (p === "/" ? { vista: "inicio" } : null),
    };
    const videos = {
      id: "videos-prueba-" + Date.now(),
      titulo: "Videos",
      enMenu: true,
      coincidir: (p) => (p === "/videos" ? { vista: "lista" } : null),
    };

    // Cuando
    registrar(menu);
    registrar(videos);
    const enElMenu = enMenu().filter(
      (f) => f.id === menu.id || f.id === videos.id,
    );
    const hallado = resolver("/videos");

    // Entonces
    assert.deepEqual(
      enElMenu.map((f) => f.id),
      [videos.id],
    );
    assert.equal(hallado.funcionalidad.id, videos.id);
    assert.equal(
      listar().some((f) => f.id === menu.id),
      true,
    );
  });
});

describe("Dado el progreso de unidades en localStorage", () => {
  test("cuando se acierta y después se erra, entonces la racha corta y el mejor se queda", () => {
    // Dado
    mem.clear();

    // Cuando
    storage.registrar({ id: "a", tema: "saludos" }, true);
    storage.registrar({ id: "a", tema: "saludos" }, true);
    const despues = storage.registrar({ id: "b", tema: "saludos" }, false);

    // Entonces
    assert.equal(despues.racha, 0);
    assert.equal(despues.mejorRacha, 2);
    assert.deepEqual(
      {
        ultimo: despues.ejercicios.a.ultimo,
        intentos: despues.ejercicios.a.intentos,
        aciertos: despues.ejercicios.a.aciertos,
      },
      { ultimo: "ok", intentos: 2, aciertos: 2 },
    );
  });

  test("cuando una lección suma 8 aciertos distintos, entonces cuenta como hecha y entra en el porcentaje", () => {
    // Dado
    mem.clear();
    const banco = [];
    for (let i = 0; i < 8; i++) {
      const ej = { id: "t1-" + i, unidad: 1, leccion: 1, tema: "t" };
      banco.push(ej);
      storage.registrar(ej, true);
    }
    banco.push({ id: "t2-0", unidad: 1, leccion: 2, tema: "t" });

    // Cuando
    const pct = storage.porcentajeRealizado(banco, 8);

    // Entonces
    assert.equal(
      storage.leccionCompletada(
        1,
        1,
        banco.filter((e) => e.leccion === 1),
        8,
      ),
      true,
    );
    assert.deepEqual(pct, { hechas: 1, total: 2, pct: 50 });
  });

  test("cuando el examen de la unidad 1 llega al 80 %, entonces la unidad 2 se abre y la 3 no", () => {
    // Dado
    mem.clear();

    // Cuando
    const bajo = storage.registrarExamenUnidad(1, 11, 14);
    const alto = storage.registrarExamenUnidad(1, 12, 14);

    // Entonces
    assert.deepEqual(
      {
        bajo: bajo.aprobado,
        alto: alto.aprobado,
        u2: storage.unidadDesbloqueada(2),
        u3: storage.unidadDesbloqueada(3),
      },
      {
        bajo: false,
        alto: true,
        u2: true,
        u3: false,
      },
    );
  });

  test("cuando el integrador 1–6 se aprueba, entonces valida esas unidades y abre la 7", () => {
    // Dado
    mem.clear();

    // Cuando
    const resultado = storage.registrarExamen(6, 24, 30);
    const aprobadas = [1, 2, 3, 4, 5, 6].map((u) => storage.unidadAprobada(u));

    // Entonces
    assert.equal(resultado.aprobado, true);
    assert.deepEqual(aprobadas, [true, true, true, true, true, true]);
    assert.equal(storage.unidadDesbloqueada(7), true);
    assert.equal(storage.primeraPendiente(8), 7);
    assert.equal(storage.leccionesLibres(6), true);
    assert.equal(storage.leccionesLibres(7), false);
  });

  test("cuando solo se aprueba el examen de la unidad 1, entonces esa unidad no deja las lecciones libres", () => {
    // Dado
    mem.clear();

    // Cuando
    storage.registrarExamenUnidad(1, 14, 14);

    // Entonces
    assert.equal(storage.unidadAprobada(1), true);
    assert.equal(storage.leccionesLibres(1), false);
    assert.equal(storage.unidadDesbloqueada(2), true);
  });

  test("cuando se resetea, entonces las claves de unidades quedan vacías y la 1 sigue abierta", () => {
    // Dado
    storage.registrarExamenUnidad(1, 14, 14);
    storage.registrarLeccionCompletada(1, 1);

    // Cuando
    storage.resetear();

    // Entonces
    assert.equal(mem.has("chinito.progreso.v1"), false);
    assert.equal(mem.has("chinito.examenes_unidad.v1"), false);
    assert.equal(mem.has("chinito.lecciones.v1"), false);
    assert.equal(storage.unidadDesbloqueada(1), true);
    assert.equal(storage.unidadDesbloqueada(2), false);
  });
});

describe("Dado las vidas de una partida", () => {
  test("cuando es una lección, entonces arranca con 3 y a la tercera se queda sin vidas", () => {
    // Dado
    const vidas = storage.crearVidas("leccion");

    // Cuando
    vidas.fallar();
    vidas.fallar();
    vidas.fallar();
    vidas.fallar();

    // Entonces
    assert.deepEqual(
      {
        max: vidas.max,
        vidas: vidas.vidas,
        fallos: vidas.fallos,
        sinVidas: vidas.sinVidas,
        corazones: storage.corazones(vidas),
      },
      { max: 3, vidas: 0, fallos: 4, sinVidas: true, corazones: "🤍🤍🤍" },
    );
  });

  test("cuando es un examen, entonces el segundo fallo lo termina y un solo fallo todavía aprueba", () => {
    // Dado
    const vidas = storage.crearVidas("examen");

    // Cuando
    vidas.fallar();
    const sigue = vidas.sinVidas;
    vidas.fallar();

    // Entonces
    assert.equal(sigue, false);
    assert.equal(vidas.sinVidas, true);
    assert.equal(storage.examenAprobado(14, 14, 1), true);
    assert.equal(storage.examenAprobado(14, 14, 2), false);
    assert.equal(storage.examenAprobado(13, 14, 0), false);
  });
});

describe("Dado un progreso guardado con JSON roto", () => {
  test("cuando se lee, entonces vuelve el progreso vacío", () => {
    // Dado
    mem.set("chinito.progreso.v1", "{");

    // Cuando
    const progreso = storage.cargar();

    // Entonces
    assert.deepEqual(progreso, {
      ejercicios: {},
      racha: 0,
      mejorRacha: 0,
      temas: {},
    });
  });
});

describe("Dado ejercicios ya respondidos y otros nuevos", () => {
  test("cuando se prioriza, entonces van primero los nuevos, después los fallados y al final los bien", () => {
    // Dado
    mem.clear();
    storage.registrar({ id: "bien", tema: "t" }, true);
    storage.registrar({ id: "mal", tema: "t" }, false);
    const lista = [{ id: "bien" }, { id: "nuevo" }, { id: "mal" }];

    // Cuando
    const orden = storage.priorizar(lista).map((e) => e.id);

    // Entonces
    assert.deepEqual(orden, ["nuevo", "mal", "bien"]);
  });

  test("cuando se muestrean 2 con azar 0, entonces salen el fallado y el nuevo", () => {
    // Dado
    mem.clear();
    storage.registrar({ id: "bien", tema: "t" }, true);
    storage.registrar({ id: "mal", tema: "t" }, false);
    const lista = [{ id: "bien" }, { id: "nuevo" }, { id: "mal" }];

    // Cuando
    const muestra = storage.muestrear(lista, 2, () => 0.99).map((e) => e.id);

    // Entonces
    assert.deepEqual(muestra, ["mal", "nuevo"]);
  });

  test("cuando el JSON de un examen está roto, entonces se lee como si no hubiera", () => {
    // Dado
    mem.set("chinito.examenes.v1", "{");

    // Cuando
    const ex = storage.examenes();
    storage.resetearExamenes();

    // Entonces
    assert.deepEqual(ex, {});
    assert.equal(mem.has("chinito.examenes.v1"), false);
    assert.equal(storage.primeraPendiente(1), null);
  });
});
