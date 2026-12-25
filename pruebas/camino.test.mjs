import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  armarNodos,
  dondeVaElPanda,
  esCoherente,
  estrellasPorAciertos,
} from "../web/js/funcionalidades/unidades/camino.js";
import { temaDe, temasDe } from "../web/js/funcionalidades/unidades/paradas.js";

function lecciones(cantidad, tituloDe = (n) => "L" + n) {
  return Array.from({ length: cantidad }, (_, i) => ({
    numero: i + 1,
    titulo: tituloDe(i + 1),
  }));
}

function unidades(...cuentas) {
  return cuentas.map((n, i) => ({ unidad: i + 1, lecciones: lecciones(n) }));
}

function consultar({
  abierta = () => true,
  completada = () => false,
  estrellas = () => 3,
  leccionesLibres,
} = {}) {
  const estaAbierta =
    typeof abierta === "number" ? (u) => u <= abierta : abierta;
  const consulta = { abierta: estaAbierta, completada, estrellas };
  if (leccionesLibres) consulta.leccionesLibres = leccionesLibres;
  return consulta;
}

function nodo({ unidad, numero, titulo, estado, motivo = "", estrellas = 0 }) {
  return {
    unidad,
    numero,
    titulo: titulo || "L" + numero,
    estado,
    motivo,
    estrellas,
  };
}

const UMBRALES_ESTRELLAS = [
  { aciertos: 9, intentos: 10, estrellas: 3, detalle: "90 % justo" },
  {
    aciertos: 90,
    intentos: 100,
    estrellas: 3,
    detalle: "el mismo 90 % con otro total",
  },
  {
    aciertos: 89,
    intentos: 100,
    estrellas: 2,
    detalle: "justo debajo de 90 %",
  },
  { aciertos: 70, intentos: 100, estrellas: 2, detalle: "70 % justo" },
  {
    aciertos: 69,
    intentos: 100,
    estrellas: 1,
    detalle: "justo debajo de 70 %",
  },
  {
    aciertos: 0,
    intentos: 5,
    estrellas: 1,
    detalle: "sin aciertos, con intentos",
  },
  { aciertos: 0, intentos: 0, estrellas: 1, detalle: "sin intentos" },
];

describe("Dado el porcentaje de aciertos de una lección", () => {
  for (const caso of UMBRALES_ESTRELLAS) {
    test(`cuando hay ${caso.aciertos} de ${caso.intentos} (${caso.detalle}), entonces son ${caso.estrellas} estrellas`, () => {
      // Dado
      const { aciertos, intentos } = caso;

      // Cuando
      const estrellas = estrellasPorAciertos(aciertos, intentos);

      // Entonces
      assert.equal(estrellas, caso.estrellas);
    });
  }
});

describe("Dado la unidad 1 abierta, con la primera lección hecha, y la unidad 2 cerrada", () => {
  function camino() {
    return armarNodos(
      unidades(2, 1),
      consultar({
        abierta: 1,
        completada: (u, lec) => u === 1 && lec.numero === 1,
        estrellas: () => 3,
      }),
    );
  }

  test("cuando se arman los nodos, entonces la pendiente es la actual y la unidad cerrada queda bloqueada", () => {
    // Dado
    // Cuando
    const nodos = camino();

    // Entonces
    assert.deepEqual(nodos, [
      nodo({ unidad: 1, numero: 1, estado: "completado", estrellas: 3 }),
      nodo({ unidad: 1, numero: 2, estado: "actual" }),
      nodo({ unidad: 2, numero: 1, estado: "bloqueado", motivo: "unidad" }),
    ]);
  });

  test("cuando se revisa el orden, entonces no hay una bloqueada antes de la actual", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const coherente = esCoherente(nodos);

    // Entonces
    assert.equal(coherente, true);
  });

  test("cuando se ubica el panda, entonces se sienta en la lección actual", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const panda = dondeVaElPanda(nodos);

    // Entonces
    assert.deepEqual(panda, {
      tipo: "nodo",
      unidad: 1,
      leccion: 2,
      mensaje: "¡Dale, esta es la tuya!",
    });
  });
});

describe("Dado una unidad abierta en la que no se hizo ninguna lección", () => {
  function camino() {
    return armarNodos(
      unidades(3, 2),
      consultar({ abierta: 1, completada: () => false }),
    );
  }

  test("cuando se arman los nodos, entonces solo la primera está jugable y el resto espera", () => {
    // Dado
    // Cuando
    const nodos = camino();

    // Entonces
    assert.deepEqual(nodos, [
      nodo({ unidad: 1, numero: 1, estado: "actual" }),
      nodo({ unidad: 1, numero: 2, estado: "bloqueado", motivo: "leccion" }),
      nodo({ unidad: 1, numero: 3, estado: "bloqueado", motivo: "leccion" }),
      nodo({ unidad: 2, numero: 1, estado: "bloqueado", motivo: "unidad" }),
      nodo({ unidad: 2, numero: 2, estado: "bloqueado", motivo: "unidad" }),
    ]);
  });

  test("cuando se revisa el orden, entonces es coherente", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const coherente = esCoherente(nodos);

    // Entonces
    assert.equal(coherente, true);
  });
});

describe("Dado una unidad abierta con la lección 1 y la 3 hechas, y la 2 sin hacer", () => {
  function camino() {
    return armarNodos(
      unidades(4),
      consultar({
        abierta: () => true,
        completada: (_u, lec) => lec.numero === 1 || lec.numero === 3,
        estrellas: () => 2,
      }),
    );
  }

  test("cuando se arman los nodos, entonces se abre solo el hueco y la hecha de más adelante sigue jugable", () => {
    // Dado
    // Cuando
    const nodos = camino();

    // Entonces
    assert.deepEqual(nodos, [
      nodo({ unidad: 1, numero: 1, estado: "completado", estrellas: 2 }),
      nodo({ unidad: 1, numero: 2, estado: "actual" }),
      nodo({ unidad: 1, numero: 3, estado: "completado", estrellas: 2 }),
      nodo({ unidad: 1, numero: 4, estado: "bloqueado", motivo: "leccion" }),
    ]);
  });

  test("cuando se revisa el orden, entonces es coherente", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const coherente = esCoherente(nodos);

    // Entonces
    assert.equal(coherente, true);
  });
});

describe("Dado dos unidades abiertas y solo la primera lección de la primera hecha", () => {
  function camino() {
    return armarNodos(
      unidades(2, 2),
      consultar({
        abierta: () => true,
        completada: (u, lec) => u === 1 && lec.numero === 1,
      }),
    );
  }

  test("cuando se arman los nodos, entonces la primera de la unidad más avanzada es la actual", () => {
    // Dado
    // Cuando
    const nodos = camino();

    // Entonces
    assert.deepEqual(nodos, [
      nodo({ unidad: 1, numero: 1, estado: "completado", estrellas: 3 }),
      nodo({ unidad: 1, numero: 2, estado: "disponible" }),
      nodo({ unidad: 2, numero: 1, estado: "actual" }),
      nodo({ unidad: 2, numero: 2, estado: "bloqueado", motivo: "leccion" }),
    ]);
  });

  test("cuando se revisa el orden, entonces no hay una bloqueada antes de la actual", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const coherente = esCoherente(nodos);

    // Entonces
    assert.equal(coherente, true);
  });
});

describe("Dado la unidad 1 completa y la unidad 2 todavía cerrada", () => {
  function camino() {
    return armarNodos(
      unidades(2, 2),
      consultar({
        abierta: 1,
        completada: (u) => u === 1,
        estrellas: () => 1,
      }),
    );
  }

  test("cuando se arman los nodos, entonces la unidad hecha no tiene pendiente y la siguiente está bloqueada", () => {
    // Dado
    // Cuando
    const nodos = camino();

    // Entonces
    assert.deepEqual(nodos, [
      nodo({ unidad: 1, numero: 1, estado: "completado", estrellas: 1 }),
      nodo({ unidad: 1, numero: 2, estado: "completado", estrellas: 1 }),
      nodo({ unidad: 2, numero: 1, estado: "bloqueado", motivo: "unidad" }),
      nodo({ unidad: 2, numero: 2, estado: "bloqueado", motivo: "unidad" }),
    ]);
  });

  test("cuando se revisa el orden, entonces es coherente", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const coherente = esCoherente(nodos);

    // Entonces
    assert.equal(coherente, true);
  });

  test("cuando se ubica el panda, entonces señala el examen de la unidad recorrida", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const panda = dondeVaElPanda(nodos);

    // Entonces
    assert.deepEqual(panda, {
      tipo: "examen",
      unidad: 1,
      mensaje: "Aprobá el examen y seguimos.",
    });
  });
});

describe("Dado un camino en el que todas las lecciones están hechas", () => {
  function camino() {
    return armarNodos(
      unidades(1, 1),
      consultar({
        abierta: 2,
        completada: () => true,
      }),
    );
  }

  test("cuando se arman los nodos, entonces no queda una lección actual", () => {
    // Dado
    // Cuando
    const nodos = camino();

    // Entonces
    assert.deepEqual(nodos, [
      nodo({ unidad: 1, numero: 1, estado: "completado", estrellas: 3 }),
      nodo({ unidad: 2, numero: 1, estado: "completado", estrellas: 3 }),
    ]);
  });

  test("cuando se ubica el panda, entonces marca el final del camino", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const panda = dondeVaElPanda(nodos);

    // Entonces
    assert.deepEqual(panda, {
      tipo: "fin",
      mensaje: "¡Llegaste al final del camino!",
    });
  });

  test("cuando se revisa el orden, entonces es coherente", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const coherente = esCoherente(nodos);

    // Entonces
    assert.equal(coherente, true);
  });
});

const CAMINOS_INCOHERENTES = [
  {
    detalle: "hay una bloqueada antes de la actual",
    nodos: [{ estado: "bloqueado" }, { estado: "actual" }],
    coherente: false,
  },
  {
    detalle: "hay una bloqueada antes de una disponible",
    nodos: [{ estado: "bloqueado" }, { estado: "disponible" }],
    coherente: false,
  },
  {
    detalle: "hay dos lecciones actuales",
    nodos: [{ estado: "actual" }, { estado: "actual" }],
    coherente: false,
  },
  {
    detalle:
      "la bloqueada queda después de una completada y no hay nada jugable",
    nodos: [{ estado: "completado" }, { estado: "bloqueado" }],
    coherente: true,
  },
];

describe("Dado una lista de estados armada a mano", () => {
  for (const caso of CAMINOS_INCOHERENTES) {
    test(`cuando ${caso.detalle}, entonces coherente es ${caso.coherente}`, () => {
      // Dado
      const { nodos } = caso;

      // Cuando
      const coherente = esCoherente(nodos);

      // Entonces
      assert.equal(coherente, caso.coherente);
    });
  }
});

const CAMINOS_SIN_JUGABLE = [
  {
    detalle: "no hay nodos",
    nodos: [],
    panda: {
      tipo: "fin",
      mensaje: "Cuando se abra el camino, arrancamos por acá.",
    },
  },
  {
    detalle: "todos los nodos están bloqueados",
    nodos: [{ estado: "bloqueado", unidad: 2, numero: 1 }],
    panda: {
      tipo: "fin",
      mensaje: "Cuando se abra el camino, arrancamos por acá.",
    },
  },
];

describe("Dado un camino donde el panda no tiene lección ni examen para señalar", () => {
  for (const caso of CAMINOS_SIN_JUGABLE) {
    test(`cuando ${caso.detalle}, entonces espera a que el camino se abra`, () => {
      // Dado
      const { nodos } = caso;

      // Cuando
      const panda = dondeVaElPanda(nodos);

      // Entonces
      assert.deepEqual(panda, caso.panda);
    });
  }
});

const CANTIDADES = [
  { cuentas: [1], lecciones: 1 },
  { cuentas: [2, 3], lecciones: 5 },
];

describe("Dado las lecciones que llegaron de la API", () => {
  for (const caso of CANTIDADES) {
    test(`cuando hay ${caso.cuentas.join(" y ")} lecciones por unidad, entonces hay ${caso.lecciones} nodos`, () => {
      // Dado
      const lista = unidades(...caso.cuentas);

      // Cuando
      const nodos = armarNodos(lista, consultar({ abierta: 1 }));

      // Entonces
      assert.equal(nodos.length, caso.lecciones);
    });
  }

  test("cuando las lecciones llegan desordenadas, entonces salen por número con su título", () => {
    // Dado
    const lista = [
      {
        unidad: 4,
        lecciones: [
          { numero: 2, titulo: "B" },
          { numero: 1, titulo: "A" },
        ],
      },
    ];

    // Cuando
    const nodos = armarNodos(
      lista,
      consultar({ abierta: () => true, completada: () => false }),
    );

    // Entonces
    assert.deepEqual(nodos, [
      nodo({ unidad: 4, numero: 1, titulo: "A", estado: "actual" }),
      nodo({
        unidad: 4,
        numero: 2,
        titulo: "B",
        estado: "bloqueado",
        motivo: "leccion",
      }),
    ]);
  });
});

const TEMAS_CONOCIDOS = [
  {
    unidad: { unidad: 1, titulo_es: "¡Hola!" },
    tema: {
      unidad: 1,
      lugar: "Beijing",
      hito: "pagoda",
      zh: "北京",
      tituloLibro: "¡Hola!",
      lecciones: [],
    },
  },
  {
    unidad: { unidad: 2, titulo_es: "Nombres" },
    tema: {
      unidad: 2,
      lugar: "La Gran Muralla",
      hito: "muralla",
      zh: "长城",
      tituloLibro: "Nombres",
      lecciones: [],
    },
  },
  {
    unidad: { unidad: 14, titulo_es: "Cine" },
    tema: {
      unidad: 14,
      lugar: "Shanghái",
      hito: "ciudad",
      zh: "上海",
      tituloLibro: "Cine",
      lecciones: [],
    },
  },
  {
    unidad: { unidad: 15, titulo_es: "Daxing" },
    tema: {
      unidad: 15,
      lugar: "Aeropuerto Daxing",
      hito: "aeropuerto",
      zh: "大兴",
      tituloLibro: "Daxing",
      lecciones: [],
    },
  },
];

describe("Dado una unidad con lugar conocido", () => {
  for (const caso of TEMAS_CONOCIDOS) {
    test(`cuando la unidad es ${caso.unidad.unidad}, entonces el lugar y el hito son los del viaje`, () => {
      // Dado
      const unidad = caso.unidad;

      // Cuando
      const tema = temaDe(unidad);

      // Entonces
      assert.deepEqual(tema, caso.tema);
    });
  }
});

describe("Dado una unidad que la API todavía no tiene en el mapa", () => {
  test("cuando se arma el tema, entonces usa el título del libro y un hito genérico", () => {
    // Dado
    const unidad = {
      unidad: 16,
      titulo_es: "Unidad 16 · El mercado",
      lecciones: [{ numero: 1 }],
    };

    // Cuando
    const tema = temaDe(unidad);

    // Entonces
    assert.deepEqual(tema, {
      unidad: 16,
      lugar: "El mercado",
      hito: "pagoda",
      zh: "",
      tituloLibro: "El mercado",
      lecciones: [{ numero: 1 }],
    });
  });
});

describe("Dado un integrador que validó las unidades 1 y 2, y la 3 abierta", () => {
  function camino() {
    return armarNodos(
      unidades(3, 3, 3),
      consultar({
        abierta: 3,
        completada: () => false,
        leccionesLibres: (u) => u <= 2,
      }),
    );
  }

  test("cuando se arman los nodos, entonces las lecciones de 1 y 2 quedan jugables y la 3 abre de a una", () => {
    // Dado
    // Cuando
    const nodos = camino();

    // Entonces
    assert.deepEqual(nodos, [
      nodo({ unidad: 1, numero: 1, estado: "disponible" }),
      nodo({ unidad: 1, numero: 2, estado: "disponible" }),
      nodo({ unidad: 1, numero: 3, estado: "disponible" }),
      nodo({ unidad: 2, numero: 1, estado: "disponible" }),
      nodo({ unidad: 2, numero: 2, estado: "disponible" }),
      nodo({ unidad: 2, numero: 3, estado: "disponible" }),
      nodo({ unidad: 3, numero: 1, estado: "actual" }),
      nodo({ unidad: 3, numero: 2, estado: "bloqueado", motivo: "leccion" }),
      nodo({ unidad: 3, numero: 3, estado: "bloqueado", motivo: "leccion" }),
    ]);
  });

  test("cuando se revisa el orden, entonces es coherente", () => {
    // Dado
    const nodos = camino();

    // Cuando
    const coherente = esCoherente(nodos);

    // Entonces
    assert.equal(coherente, true);
  });
});

describe("Dado varias unidades en cualquier orden", () => {
  test("cuando se arman los temas, entonces quedan por número de unidad y las lecciones por número", () => {
    // Dado
    const lista = [
      { unidad: 3, titulo_es: "C", lecciones: [] },
      { unidad: 1, titulo_es: "A", lecciones: [{ numero: 2 }, { numero: 1 }] },
    ];

    // Cuando
    const temas = temasDe(lista);

    // Entonces
    assert.deepEqual(temas, [
      {
        unidad: 1,
        lugar: "Beijing",
        hito: "pagoda",
        zh: "北京",
        tituloLibro: "A",
        lecciones: [{ numero: 1 }, { numero: 2 }],
      },
      {
        unidad: 3,
        lugar: "Ciudad Prohibida",
        hito: "templo",
        zh: "故宫",
        tituloLibro: "C",
        lecciones: [],
      },
    ]);
  });
});

describe("Dado un mapa con lecciones de repaso y otras por desbloquear", () => {
  test("cuando avanzo después de un integrador, entonces el panda sigue la unidad nueva", () => {
    // Dado
    const datos = unidades(4, 4, 4, 4).reverse();
    const progreso = consultar({
      abierta: 3,
      leccionesLibres: (u) => u < 3,
      completada: (u, l) => u === 3 && l.numero === 1,
    });
    // Cuando
    const panda = dondeVaElPanda(armarNodos(datos, progreso));
    // Entonces
    assert.deepEqual(panda, {
      tipo: "nodo",
      unidad: 3,
      leccion: 2,
      mensaje: "¡Dale, esta es la tuya!",
    });
  });
  test("cuando una unidad anterior conserva bloqueos, entonces la siguiente abierta tiene prioridad", () => {
    // Dado
    const datos = unidades(4, 4, 4);
    const progreso = consultar({
      abierta: 2,
      completada: (u, l) => u === 2 && l.numero !== 3,
    });
    // Cuando
    const nodos = armarNodos(datos, progreso);
    // Entonces
    assert.deepEqual(
      nodos.filter((n) => n.estado === "actual"),
      [nodo({ unidad: 2, numero: 3, estado: "actual" })],
    );
    assert.equal(esCoherente(nodos), true);
  });
});
