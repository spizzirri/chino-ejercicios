import { register } from "node:module";
import assert from "node:assert/strict";
import { describe, test } from "node:test";

register("./cargar-web.mjs", import.meta.url);

const { alternativasDeTiempo, juzgarOrden, mismasFichas } =
  await import("/js/nucleo/orden-alternativo.js");

describe("Dado el ejercicio Este año cumple doce", () => {
  const ej = {
    respuesta: ["她", "今年", "十", "二", "岁"],
    pinyin: "Tā jīnnián shí'èr suì.",
  };

  test("cuando el alumno arma 今年她十二岁, entonces se acepta como alternativa", () => {
    // Dado
    const fichas = ["今年", "她", "十", "二", "岁"];

    // Cuando
    const juicio = juzgarOrden(ej, fichas);

    // Entonces
    assert.deepEqual(juicio, { ok: true, porAlternativa: true });
  });

  test("cuando 今年 queda después del predicado, entonces no se acepta", () => {
    // Dado
    const fichas = ["她", "十", "二", "岁", "今年"];

    // Cuando
    const juicio = juzgarOrden(ej, fichas);

    // Entonces
    assert.deepEqual(juicio, { ok: false, porAlternativa: false });
  });

  test("cuando el orden es el de la respuesta, entonces es correcto y no es alternativa", () => {
    // Dado
    const fichas = ["她", "今年", "十", "二", "岁"];

    // Cuando
    const juicio = juzgarOrden(ej, fichas);

    // Entonces
    assert.deepEqual(juicio, { ok: true, porAlternativa: false });
    assert.deepEqual(alternativasDeTiempo(ej.respuesta), [
      ["今年", "她", "十", "二", "岁"],
    ]);
  });
});

describe("Dado un ordenar con alternativas guardadas", () => {
  const ej = {
    respuesta: ["我", "是", "学生"],
    alternativas: [["学生", "我", "是"]],
    pinyin: "Wǒ shì xuéshēng",
  };

  test("cuando el alumno usa un orden de alternativas, entonces se acepta", () => {
    // Dado
    const fichas = ["学生", "我", "是"];

    // Cuando
    const juicio = juzgarOrden(ej, fichas);

    // Entonces
    assert.deepEqual(juicio, { ok: true, porAlternativa: true });
  });

  test("cuando alternativas trae basura y un orden distinto, entonces solo vale el orden listado", () => {
    // Dado
    const sucio = {
      respuesta: ["我", "是", "学生"],
      alternativas: ["no", ["学生", "我", "是"]],
    };

    // Cuando
    const otro = juzgarOrden(sucio, ["是", "我", "学生"]);
    const listado = juzgarOrden(sucio, ["学生", "我", "是"]);
    const distinto = mismasFichas(["我"], ["我", "是"]);

    // Entonces
    assert.deepEqual(otro, { ok: false, porAlternativa: false });
    assert.deepEqual(listado, { ok: true, porAlternativa: true });
    assert.equal(distinto, false);
  });
});

describe("Dado un sujeto que no es pronombre ni nombre claro", () => {
  test("cuando 今年 va después de 女儿, entonces no se inventa la alternativa", () => {
    // Dado
    const respuesta = ["我", "女儿", "今年", "十二", "岁"];

    // Cuando
    const alts = alternativasDeTiempo(respuesta);
    const juicio = juzgarOrden({ respuesta }, [
      "今年",
      "我",
      "女儿",
      "十二",
      "岁",
    ]);

    // Entonces
    assert.deepEqual(alts, []);
    assert.deepEqual(juicio, { ok: false, porAlternativa: false });
  });
});

describe("Dado un nombre claro como sujeto", () => {
  test("cuando 今天 va después de 李文, entonces también vale 今天李文", () => {
    // Dado
    const respuesta = ["李文", "今天", "休息"];

    // Cuando
    const alts = alternativasDeTiempo(respuesta);
    const juicio = juzgarOrden({ respuesta }, ["今天", "李文", "休息"]);

    // Entonces
    assert.deepEqual(alts, [["今天", "李文", "休息"]]);
    assert.deepEqual(juicio, { ok: true, porAlternativa: true });
  });
});

describe("Dado una respuesta demasiado corta o sin sujeto", () => {
  test("cuando no hay predicado después del sujeto y el tiempo, entonces no arma alternativa", () => {
    // Dado
    const corta = ["我", "今天"];
    const sinSujeto = ["今天", "星期", "几"];

    // Cuando
    const altsCorta = alternativasDeTiempo(corta);
    const altsSinSujeto = alternativasDeTiempo(sinSujeto);
    const juicio = juzgarOrden({}, ["我"]);

    // Entonces
    assert.deepEqual(altsCorta, []);
    assert.deepEqual(altsSinSujeto, []);
    assert.deepEqual(juicio, { ok: false, porAlternativa: false });
  });
});

describe("Dado un sujeto partido 你 + 们", () => {
  test("cuando 今年 va antes de 你们, entonces también vale 你们今年", () => {
    // Dado
    const respuesta = ["今年", "你", "们", "想", "去", "哪儿"];

    // Cuando
    const alts = alternativasDeTiempo(respuesta);
    const juicio = juzgarOrden({ respuesta }, [
      "你",
      "们",
      "今年",
      "想",
      "去",
      "哪儿",
    ]);

    // Entonces
    assert.deepEqual(alts, [["你", "们", "今年", "想", "去", "哪儿"]]);
    assert.deepEqual(juicio, { ok: true, porAlternativa: true });
  });

  test("cuando el sujeto partido va antes de 今年, entonces también vale 今年你们", () => {
    // Dado
    const respuesta = ["你", "们", "今年", "好"];

    // Cuando
    const alts = alternativasDeTiempo(respuesta);

    // Entonces
    assert.deepEqual(alts, [["今年", "你", "们", "好"]]);
  });
});

describe("Dado 们 después de una palabra que no es pronombre", () => {
  test("cuando 老师们 va antes de 今天, entonces no se toma como sujeto", () => {
    // Dado
    const respuesta = ["老师", "们", "今天", "休息"];

    // Cuando
    const alts = alternativasDeTiempo(respuesta);

    // Entonces
    assert.deepEqual(alts, []);
  });
});
