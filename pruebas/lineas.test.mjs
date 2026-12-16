import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { claveAudio } from "../web/js/audio-clave.js";
import {
  PALETA,
  colorear,
  dividirHablantes,
  dividirTraduccion,
  hablanteDe,
  lineasDe,
} from "../web/js/lineas.js";

const PARRAFO =
  "陈天中正在找他的手机。他问妈妈：“我的手机在哪里？”妈妈说：“我不知道。”陈天中说：“不在那里。”妈妈说：“你看！”";

describe("Dado un párrafo con narración y turnos", () => {
  test("cuando se parte, entonces 他 queda en el protagonista y cada cita es una línea", () => {
    // Dado
    const texto = PARRAFO;

    // Cuando
    const lineas = dividirHablantes(texto);

    // Entonces
    assert.deepEqual(
      lineas.map((l) => ({ hablante: l.hablante, hanzi: l.hanzi })),
      [
        { hablante: "", hanzi: "陈天中正在找他的手机。" },
        { hablante: "陈天中", hanzi: "他问妈妈：“我的手机在哪里？”" },
        { hablante: "妈妈", hanzi: "妈妈说：“我不知道。”" },
        { hablante: "陈天中", hanzi: "陈天中说：“不在那里。”" },
        { hablante: "妈妈", hanzi: "妈妈说：“你看！”" },
      ],
    );
  });

  test("cuando el nombre va pegado a la cita, entonces el hablante es ese nombre", () => {
    // Dado
    const texto = "王老师：“大家好！”学生们：“老师，您好！”";

    // Cuando
    const hablantes = dividirHablantes(texto).map((l) => l.hablante);

    // Entonces
    assert.deepEqual(hablantes, ["王老师", "学生们"]);
  });

  test("cuando no hay diálogo, entonces queda una sola narración", () => {
    // Dado
    const texto = "我叫李文。我是学生。";

    // Cuando
    const lineas = dividirHablantes(texto);

    // Entonces
    assert.deepEqual(lineas, [{ hablante: "", hanzi: "我叫李文。我是学生。" }]);
  });

  test("cuando el apodo es el final del nombre, entonces se unifica al más largo", () => {
    // Dado
    const texto =
      "刘小雪给妈妈打电话：“妈妈，你好。”妈妈说：“好。”小雪说：“再见。”";

    // Cuando
    const hablantes = dividirHablantes(texto).map((l) => l.hablante);

    // Entonces
    assert.deepEqual(hablantes, ["刘小雪", "妈妈", "刘小雪"]);
  });

  test("cuando la cita trae comillas simples adentro, entonces no corta el turno", () => {
    // Dado
    const texto = "杨同乐问他：“你会写哪些字？”儿子说：“我会写‘大’、‘小’！”";

    // Cuando
    const hablantes = dividirHablantes(texto).map((l) => l.hablante);

    // Entonces
    assert.deepEqual(hablantes, ["杨同乐", "儿子"]);
  });

  test("cuando la cita no tiene lead-in, entonces el hablante queda como incógnita", () => {
    // Dado
    const texto = "“好！”他说。";

    // Cuando
    const lineas = dividirHablantes(texto);

    // Entonces
    assert.deepEqual(lineas[0], { hablante: "?", hanzi: "“好！”" });
  });
});

describe("Dado el lead-in de un turno", () => {
  test("cuando hay un verbo de habla, entonces el hablante es lo que está antes", () => {
    // Dado
    const lead = "她对服务员说：";

    // Cuando
    const hablante = hablanteDe(lead);

    // Entonces
    assert.equal(hablante, "她");
  });

  test("cuando no hay verbo, entonces se queda el nombre sin los dos puntos", () => {
    // Dado
    const lead = "王老师：";

    // Cuando
    const hablante = hablanteDe(lead);

    // Entonces
    assert.equal(hablante, "王老师");
  });
});

describe("Dado la traducción en español de un diálogo", () => {
  const lineas = dividirHablantes(
    "陈天中：“你好，安妮！”白家月：“我不是安妮。”陈天中：“对不起！”",
  );

  test("cuando la estructura coincide, entonces cada línea recibe su traducción", () => {
    // Dado
    const es = "Chen: «¡Hola, Annie!» Bai: «No soy Annie.» Chen: «¡Perdón!»";

    // Cuando
    const partes = dividirTraduccion(es, lineas);

    // Entonces
    assert.deepEqual(partes, [
      "Chen: «¡Hola, Annie!»",
      "Bai: «No soy Annie.»",
      "Chen: «¡Perdón!»",
    ]);
  });

  test("cuando sobra un turno, entonces devuelve null para no cortar mal", () => {
    // Dado
    const es = "Chen: «¡Hola!»";

    // Cuando
    const partes = dividirTraduccion(es, lineas);

    // Entonces
    assert.equal(partes, null);
  });

  test("cuando arranca con Traducción:, entonces ese rótulo no entra en la primera línea", () => {
    // Dado
    const es =
      "Traducción: Chen: «¡Hola, Annie!» Bai: «No soy Annie.» Chen: «¡Perdón!»";

    // Cuando
    const partes = dividirTraduccion(es, lineas);

    // Entonces
    assert.equal(partes[0].startsWith("Traducción"), false);
    assert.equal(partes.length, 3);
  });
});

describe("Dado líneas ya armadas", () => {
  test("cuando se colorean, entonces la narración no tiene color y los hablantes rotan la paleta", () => {
    // Dado
    const lineas = [
      { hablante: "", hanzi: "narración" },
      { hablante: "李文", hanzi: "hola" },
      { hablante: "妈妈", hanzi: "sí" },
      { hablante: "李文", hanzi: "chau" },
    ];

    // Cuando
    const color = colorear(lineas);

    // Entonces
    assert.equal(color(""), null);
    assert.equal(color("nadie"), null);
    assert.deepEqual(color("李文"), PALETA[0]);
    assert.deepEqual(color("妈妈"), PALETA[1]);
  });

  test("cuando el ejercicio ya trae líneas, entonces no se vuelve a parsear el texto", () => {
    // Dado
    const guardadas = [{ hablante: "李文", hanzi: "你好" }];

    // Cuando
    const lineas = lineasDe({ texto: "otra cosa", lineas: guardadas });

    // Entonces
    assert.deepEqual(lineas, guardadas);
  });

  test("cuando el ejercicio no trae líneas, entonces se usa el parser", () => {
    // Dado
    const opciones = { texto: "我是学生。", lineas: [] };

    // Cuando
    const lineas = lineasDe(opciones);

    // Entonces
    assert.deepEqual(lineas, [{ hablante: "", hanzi: "我是学生。" }]);
  });
});

describe("Dado un texto para el audio", () => {
  const CLAVES = [
    { texto: "你", pinyin: "Nǐ ", clave: "你|nǐ" },
    { texto: "你 好", pinyin: "nǐ hǎo", clave: "你好" },
    { texto: "你。", pinyin: "nǐ", clave: "你。" },
    { texto: "", pinyin: "nǐ", clave: "" },
    { texto: "好", pinyin: "", clave: "好" },
  ];

  for (const caso of CLAVES) {
    test(`cuando el texto es «${caso.texto}» y el pinyin es «${caso.pinyin}», entonces la clave es «${caso.clave}»`, () => {
      // Dado
      const { texto, pinyin } = caso;

      // Cuando
      const clave = claveAudio(texto, pinyin);

      // Entonces
      assert.equal(clave, caso.clave);
    });
  }
});
