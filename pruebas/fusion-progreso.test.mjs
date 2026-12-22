import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");
const { documentoEsVacio, documentoVacio, fusionar, normalizar, seccionVacia } =
  await import("../web/js/nucleo/fusion-progreso.js");
const workerFusion = await import("../worker/src/fusion-progreso.mjs");

function conUnidades(extra) {
  const d = documentoVacio();
  d.marcas.unidades = extra.marca ?? 10;
  d.unidades = { ...d.unidades, ...extra.unidades };
  if (extra.reset) d.resets.unidades = extra.reset;
  return d;
}

describe("Dado dos progresos de unidades con avances distintos", () => {
  test("cuando se fusionan, entonces une lecciones, validadas y deja el examen aprobado", () => {
    // Dado
    const local = conUnidades({
      unidades: {
        lecciones: { "1-1": { veces: 1, ultimo: 5 } },
        validadas: [1],
        examenes: {
          2: {
            mejor: 10,
            mejorPct: 50,
            aprobado: false,
            intentos: 1,
            total: 20,
            ultimo: 5,
          },
        },
        examenes_unidad: {},
        progreso: { ejercicios: {}, racha: 1, mejorRacha: 1, temas: {} },
      },
    });
    const remoto = conUnidades({
      marca: 20,
      unidades: {
        lecciones: { "1-2": { veces: 2, ultimo: 8 } },
        validadas: [1, 2],
        examenes: {
          2: {
            mejor: 18,
            mejorPct: 90,
            aprobado: true,
            intentos: 2,
            total: 20,
            ultimo: 9,
          },
        },
        examenes_unidad: {
          1: {
            mejor: 14,
            mejorPct: 100,
            aprobado: true,
            intentos: 1,
            total: 14,
            ultimo: 7,
          },
        },
        progreso: { ejercicios: {}, racha: 0, mejorRacha: 3, temas: {} },
      },
    });

    // Cuando
    const mezclado = fusionar(local, remoto);

    // Entonces
    assert.deepEqual(mezclado.unidades.validadas, [1, 2]);
    assert.deepEqual(Object.keys(mezclado.unidades.lecciones).sort(), [
      "1-1",
      "1-2",
    ]);
    assert.equal(mezclado.unidades.examenes[2].aprobado, true);
    assert.equal(mezclado.unidades.examenes[2].mejor, 18);
    assert.equal(mezclado.unidades.examenes[2].intentos, 2);
    assert.equal(mezclado.unidades.examenes_unidad[1].aprobado, true);
    assert.equal(mezclado.unidades.progreso.mejorRacha, 3);
  });

  test("cuando se fusiona dos veces con el mismo remoto, entonces el resultado no cambia", () => {
    // Dado
    const local = conUnidades({
      unidades: {
        progreso: {
          ejercicios: {
            a: { intentos: 2, aciertos: 1, ultimo: "ok", fecha: 4 },
          },
          racha: 1,
          mejorRacha: 1,
          temas: { t: { intentos: 2, aciertos: 1 } },
        },
        lecciones: {},
        examenes: {},
        validadas: [],
        examenes_unidad: {},
      },
    });
    const remoto = conUnidades({
      marca: 11,
      unidades: {
        progreso: {
          ejercicios: {
            a: { intentos: 3, aciertos: 2, ultimo: "mal", fecha: 9 },
          },
          racha: 0,
          mejorRacha: 2,
          temas: { t: { intentos: 3, aciertos: 2 } },
        },
        lecciones: {},
        examenes: {},
        validadas: [],
        examenes_unidad: {},
      },
    });

    // Cuando
    const una = fusionar(local, remoto);
    const dos = fusionar(una, remoto);

    // Entonces
    assert.deepEqual(dos, una);
    assert.equal(una.unidades.progreso.ejercicios.a.intentos, 3);
    assert.equal(una.unidades.progreso.ejercicios.a.ultimo, "mal");
  });
});

describe("Dado un progreso local con avances y un remoto vacío", () => {
  test("cuando se fusiona, entonces no pisa lo local", () => {
    // Dado
    const local = conUnidades({
      unidades: {
        lecciones: { "1-1": { veces: 1, ultimo: 1 } },
        validadas: [],
        examenes: {},
        examenes_unidad: {},
        progreso: { ejercicios: {}, racha: 0, mejorRacha: 0, temas: {} },
      },
    });

    // Cuando
    const mezclado = fusionar(local, documentoVacio());

    // Entonces
    assert.deepEqual(mezclado.unidades.lecciones, {
      "1-1": { veces: 1, ultimo: 1 },
    });
    assert.equal(seccionVacia(mezclado, "unidades"), false);
  });
});

describe("Dado un reset de unidades más nuevo que el progreso remoto", () => {
  test("cuando se fusiona, entonces las unidades quedan vacías y el reset se conserva", () => {
    // Dado
    const local = documentoVacio();
    local.resets.unidades = 50;
    const remoto = conUnidades({
      marca: 10,
      unidades: {
        lecciones: { "1-1": { veces: 1, ultimo: 1 } },
        validadas: [1],
        examenes: {},
        examenes_unidad: {},
        progreso: { ejercicios: {}, racha: 0, mejorRacha: 0, temas: {} },
      },
    });

    // Cuando
    const mezclado = fusionar(local, remoto);

    // Entonces
    assert.equal(mezclado.resets.unidades, 50);
    assert.equal(seccionVacia(mezclado, "unidades"), true);
    assert.deepEqual(mezclado.unidades.validadas, []);
  });

  test("cuando después del reset hay una marca más nueva, entonces ese avance se queda", () => {
    // Dado
    const local = documentoVacio();
    local.resets.unidades = 50;
    const remoto = conUnidades({
      marca: 80,
      unidades: {
        lecciones: { "2-1": { veces: 1, ultimo: 80 } },
        validadas: [],
        examenes: {},
        examenes_unidad: {},
        progreso: { ejercicios: {}, racha: 0, mejorRacha: 0, temas: {} },
      },
    });

    // Cuando
    const mezclado = fusionar(local, remoto);

    // Entonces
    assert.deepEqual(mezclado.unidades.lecciones, {
      "2-1": { veces: 1, ultimo: 80 },
    });
  });
});

describe("Dado progresos de caracteres y videos", () => {
  test("cuando se fusionan, entonces el nivel y el visto quedan con el máximo y la unión", () => {
    // Dado
    const local = documentoVacio();
    local.marcas.caracteres = 3;
    local.marcas.videos = 3;
    local.caracteres = {
      niveles: { 你: { base: 2, cuando: 10 } },
      racha: { actual: 2, record: 2 },
      dominados: { 你: 1 },
    };
    local.videos = {
      progreso: {
        v1: {
          visto: true,
          ejercicios: { e1: { intentos: 1, aciertos: 1, ultimo: "ok" } },
        },
      },
    };
    const remoto = documentoVacio();
    remoto.marcas.caracteres = 4;
    remoto.marcas.videos = 4;
    remoto.caracteres = {
      niveles: { 你: { base: 4, cuando: 20 }, 好: { base: 1, cuando: 20 } },
      racha: { actual: 1, record: 5 },
      dominados: { 好: 1 },
    };
    remoto.videos = {
      progreso: {
        v1: {
          visto: false,
          ejercicios: { e1: { intentos: 2, aciertos: 1, ultimo: "mal" } },
        },
        v2: { visto: true, ejercicios: {} },
      },
    };

    // Cuando
    const mezclado = fusionar(local, remoto);

    // Entonces
    assert.deepEqual(mezclado.caracteres.niveles, {
      你: { base: 4, cuando: 20 },
      好: { base: 1, cuando: 20 },
    });
    assert.deepEqual(mezclado.caracteres.dominados, { 你: 1, 好: 1 });
    assert.equal(mezclado.caracteres.racha.record, 5);
    assert.equal(mezclado.caracteres.racha.actual, 1);
    assert.equal(mezclado.videos.progreso.v1.visto, true);
    assert.equal(mezclado.videos.progreso.v1.ejercicios.e1.intentos, 2);
    assert.equal(mezclado.videos.progreso.v2.visto, true);
  });
});

describe("Dado un documento incompleto", () => {
  test("cuando se normaliza, entonces completa las secciones vacías", () => {
    // Dado
    const crudo = { unidades: { validadas: [3] } };

    // Cuando
    const doc = normalizar(crudo);

    // Entonces
    assert.deepEqual(doc.unidades.validadas, [3]);
    assert.deepEqual(doc.caracteres.niveles, {});
    assert.equal(documentoEsVacio(documentoVacio()), true);
    assert.equal(
      workerFusion.fusionar(documentoVacio(), doc).unidades.validadas[0],
      3,
    );
  });
});

describe("Dado la fusión del Worker", () => {
  test("cuando se unen dos lados, entonces el resultado coincide con el del cliente", () => {
    // Dado
    const local = documentoVacio();
    local.marcas.unidades = 4;
    local.marcas.caracteres = 4;
    local.marcas.videos = 4;
    local.unidades.progreso.ejercicios = {
      a: { intentos: 1, aciertos: 1, ultimo: "ok", fecha: 3 },
    };
    local.unidades.progreso.temas = { t: { intentos: 1, aciertos: 1 } };
    local.unidades.progreso.racha = 2;
    local.unidades.lecciones = { "1-1": { veces: 1, ultimo: 3 } };
    local.caracteres.niveles = { 你: { base: 2, cuando: 3 } };
    local.caracteres.racha = { actual: 2, record: 2 };
    local.videos.progreso = {
      v1: {
        visto: false,
        ejercicios: { e1: { intentos: 1, aciertos: 0, ultimo: "mal" } },
      },
    };
    const remoto = documentoVacio();
    remoto.marcas.unidades = 8;
    remoto.marcas.caracteres = 2;
    remoto.marcas.videos = 8;
    remoto.unidades.progreso.ejercicios = {
      a: { intentos: 2, aciertos: 1, ultimo: "mal", fecha: 8 },
      b: { intentos: 1, aciertos: 0, ultimo: "mal" },
    };
    remoto.unidades.examenes = {
      2: {
        mejor: 16,
        mejorPct: 80,
        aprobado: true,
        intentos: 1,
        total: 20,
        ultimo: 8,
      },
    };
    remoto.caracteres.niveles = { 你: { base: 1, cuando: 2 } };
    remoto.caracteres.dominados = { 好: 1 };
    remoto.videos.progreso = {
      v1: {
        visto: true,
        ejercicios: { e1: { intentos: 1, aciertos: 1, ultimo: "ok" } },
      },
    };

    // Cuando
    const cliente = fusionar(local, remoto);
    const worker = workerFusion.fusionar(local, remoto);

    // Entonces
    assert.deepEqual(worker, cliente);
    assert.equal(worker.unidades.progreso.ejercicios.a.ultimo, "mal");
    assert.equal(worker.unidades.progreso.racha, 0);
    assert.equal(worker.caracteres.racha.actual, 2);
    assert.equal(worker.videos.progreso.v1.ejercicios.e1.ultimo, "ok");
    assert.equal(
      workerFusion.documentoEsVacio(workerFusion.documentoVacio()),
      true,
    );
    assert.equal(workerFusion.seccionVacia(worker, "videos"), false);
  });

  test("cuando un lado no tiene marcas pero sí datos, entonces no se pierde", () => {
    // Dado
    const local = { unidades: { validadas: [1] } };
    const remoto = documentoVacio();

    // Cuando
    const mezclado = workerFusion.fusionar(local, remoto);

    // Entonces
    assert.deepEqual(mezclado.unidades.validadas, [1]);
    assert.equal(
      workerFusion.normalizar(null).videos.progreso !== undefined,
      true,
    );
  });

  test("cuando hay reset de caracteres y de videos, entonces esas secciones quedan vacías", () => {
    // Dado
    const local = documentoVacio();
    local.resets.caracteres = 20;
    local.resets.videos = 20;
    const remoto = documentoVacio();
    remoto.marcas.caracteres = 5;
    remoto.marcas.videos = 5;
    remoto.caracteres.niveles = { 你: { base: 3, cuando: 5 } };
    remoto.videos.progreso = { v1: { visto: true, ejercicios: {} } };

    // Cuando
    const mezclado = fusionar(local, remoto);

    // Entonces
    assert.deepEqual(mezclado.caracteres.niveles, {});
    assert.deepEqual(mezclado.videos.progreso, {});
    assert.equal(seccionVacia(mezclado, "caracteres"), true);
  });

  test("cuando la actividad local es más nueva, entonces se queda la racha local", () => {
    // Dado
    const local = documentoVacio();
    local.marcas.unidades = 9;
    local.marcas.caracteres = 9;
    local.unidades.progreso.ejercicios = {
      a: { intentos: 1, aciertos: 1, ultimo: "ok", fecha: 9 },
    };
    local.unidades.progreso.racha = 4;
    local.caracteres.niveles = { 你: { base: 2, cuando: 9 } };
    local.caracteres.racha = { actual: 3, record: 3 };
    const remoto = documentoVacio();
    remoto.marcas.unidades = 4;
    remoto.marcas.caracteres = 4;
    remoto.unidades.progreso.ejercicios = {
      a: { intentos: 1, aciertos: 0, ultimo: "mal", fecha: 4 },
    };
    remoto.unidades.progreso.racha = 1;
    remoto.caracteres.niveles = { 你: { base: 2, cuando: 4 } };
    remoto.caracteres.racha = { actual: 1, record: 1 };

    // Cuando
    const mezclado = fusionar(local, remoto);
    const igual = fusionar(
      {
        ...local,
        caracteres: {
          ...local.caracteres,
          niveles: { 你: { base: 2, cuando: 9 } },
          racha: { actual: 1, record: 3 },
        },
      },
      {
        ...remoto,
        marcas: { ...remoto.marcas, caracteres: 9 },
        caracteres: {
          niveles: { 好: { base: 1, cuando: 9 } },
          racha: { actual: 5, record: 5 },
          dominados: {},
        },
      },
    );

    // Entonces
    assert.equal(mezclado.unidades.progreso.racha, 4);
    assert.equal(mezclado.unidades.progreso.ejercicios.a.ultimo, "ok");
    assert.equal(mezclado.caracteres.racha.actual, 3);
    assert.equal(igual.caracteres.racha.actual, 5);
  });

  test("cuando cada lado trae solo una parte, entonces el Worker completa exámenes, lecciones y videos", () => {
    // Dado
    const local = {
      unidades: {
        examenes: {
          2: {
            mejor: 10,
            mejorPct: 50,
            total: 20,
            aprobado: false,
            intentos: 1,
            ultimo: 1,
          },
        },
        examenes_unidad: {
          1: {
            mejor: 12,
            mejorPct: 86,
            total: 14,
            aprobado: true,
            intentos: 1,
            ultimo: 1,
          },
        },
        lecciones: { "1-1": { veces: 1, ultimo: 1 } },
        progreso: {
          ejercicios: { soloLocal: { intentos: 1, aciertos: 1, ultimo: "ok" } },
          temas: { t: { intentos: "x", aciertos: 1 } },
          racha: 1,
          mejorRacha: 1,
        },
        validadas: [1, "no"],
      },
      caracteres: { niveles: { 你: { base: 2, cuando: 1 } } },
      videos: {
        progreso: {
          v1: {
            ejercicios: { e1: { intentos: 1, aciertos: 1, ultimo: "ok" } },
          },
        },
      },
      marcas: { unidades: 2, caracteres: 2, videos: 2 },
    };
    const remoto = {
      unidades: {
        examenes: {
          2: {
            mejor: 10,
            mejorPct: 50,
            total: 20,
            aprobado: true,
            intentos: 2,
            ultimo: 1,
          },
        },
        examenes_unidad: {
          1: {
            mejor: 14,
            mejorPct: 100,
            total: 14,
            aprobado: true,
            intentos: 2,
            ultimo: 2,
          },
        },
        lecciones: {
          "1-1": { veces: 3, ultimo: 4 },
          "1-2": { veces: 1, ultimo: 4 },
        },
        progreso: {
          ejercicios: {
            soloLocal: { intentos: 1, aciertos: 1, ultimo: 3 },
            soloRemoto: { intentos: 1, aciertos: 0, ultimo: "mal", fecha: 4 },
          },
          racha: 1,
          mejorRacha: 1,
        },
      },
      caracteres: {
        niveles: { 好: { base: 1, cuando: 1 } },
        racha: { actual: 1, record: 1 },
      },
      videos: {
        progreso: {
          v1: {
            visto: true,
            ejercicios: { e2: { intentos: 1, aciertos: 0, ultimo: "mal" } },
          },
        },
      },
      marcas: { unidades: 4, caracteres: 4, videos: 4 },
    };

    // Cuando
    const mezclado = workerFusion.fusionar(local, remoto);

    // Entonces
    assert.equal(mezclado.unidades.examenes[2].aprobado, true);
    assert.equal(mezclado.unidades.examenes_unidad[1].mejor, 14);
    assert.equal(mezclado.unidades.lecciones["1-1"].veces, 3);
    assert.equal(mezclado.unidades.progreso.ejercicios.soloLocal.ultimo, "ok");
    assert.equal(
      mezclado.unidades.progreso.ejercicios.soloRemoto.ultimo,
      "mal",
    );
    assert.deepEqual(mezclado.unidades.validadas, [1]);
    assert.equal(mezclado.videos.progreso.v1.visto, true);
    assert.equal(workerFusion.seccionVacia(mezclado, "unidades"), false);
    assert.equal(
      workerFusion.seccionVacia(documentoVacio(), "caracteres"),
      true,
    );
  });
});
