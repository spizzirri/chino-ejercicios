import assert from "node:assert/strict";
import { describe, test } from "node:test";
import worker from "../worker/src/index.js";
import {
  MAX_IMAGEN,
  leerImagen,
  responderCuriosidades,
} from "../worker/src/curiosidades.mjs";
import {
  erroresDeCuriosidad,
  esFechaIso,
  esUrlHttp,
  filaPublica,
  interpretarCuerpo,
  nombreDeImagen,
  parsearFuentes,
  tipoDeclarado,
  tipoDeImagen,
} from "../worker/src/validar-curiosidad.mjs";

const ID_MSG =
  "id debe ser un string de hasta 80 (minúsculas, números y guiones)";

function pildora(extra = {}) {
  return {
    id: "2026-10-29-sai-weng",
    fecha: "2026-10-29",
    categoria: "historia",
    titulo: "El caballo",
    cuerpo: "Un párrafo.",
    ...extra,
  };
}

const COMPLETA = pildora({
  categoria: " proverbios/chengyu ",
  titulo: " 塞翁失马 ",
  emoji: " 🐎 ",
  cuerpo: " **Hola**\n\n- uno ",
  imagen: " 001.jpg ",
  fuentes: [
    "  https://ejemplo.test/a ",
    { titulo: " Libro ", url: " https://ejemplo.test/b " },
    { titulo: " Sin link " },
  ],
});

const NORMAL = {
  id: "2026-10-29-sai-weng",
  fecha: "2026-10-29",
  categoria: "proverbios/chengyu",
  titulo: "塞翁失马",
  emoji: "🐎",
  cuerpo: "**Hola**\n\n- uno",
  imagen: "001.jpg",
  fuentes: [
    "https://ejemplo.test/a",
    { titulo: "Libro", url: "https://ejemplo.test/b" },
    { titulo: "Sin link" },
  ],
};

const FECHAS = [
  { valor: "2026-10-29", valida: true },
  { valor: "2024-02-29", valida: true },
  { valor: "1900-02-29", valida: false },
  { valor: "2026-02-31", valida: false },
  { valor: "2026-13-01", valida: false },
  { valor: "2026-1-01", valida: false },
  { valor: "29-10-2026", valida: false },
  { valor: 20261029, valida: false },
];

const URLS = [
  { valor: "https://ejemplo.test/a", valida: true },
  { valor: " http://localhost/a ", valida: true },
  { valor: "javascript:alert(1)", valida: false },
  { valor: "ftp://ejemplo.test", valida: false },
  { valor: "no es url", valida: false },
  { valor: "", valida: false },
  { valor: "https://ejemplo.test/" + "a".repeat(2000), valida: false },
  { valor: 12, valida: false },
];

const NOMBRES = [
  { path: "/curiosidades/imagenes/001.jpg", nombre: "001.jpg" },
  { path: "/curiosidades/imagenes/001.JPG", nombre: "001.JPG" },
  { path: "/curiosidades/imagenes/foo.bar.png", nombre: "foo.bar.png" },
  { path: "/curiosidades/imagenes/foto.webp", nombre: "foto.webp" },
  { path: "/curiosidades/imagenes/../x.jpg", nombre: null },
  { path: "/curiosidades/imagenes/..%2Fx.jpg", nombre: null },
  { path: "/curiosidades/imagenes/%2e%2e%2fx.jpg", nombre: null },
  { path: "/curiosidades/imagenes/a%2F..%2Fb.jpg", nombre: null },
  { path: "/curiosidades/imagenes/foo/bar.jpg", nombre: null },
  { path: "/curiosidades/imagenes/a.jpg/extra", nombre: null },
  { path: "/curiosidades/imagenes/%", nombre: null },
  { path: "/curiosidades/imagenes/a%00.jpg", nombre: null },
  { path: "/curiosidades/imagenes/a.exe", nombre: null },
  { path: "/curiosidades/imagenes/.jpg", nombre: null },
  { path: "/curiosidades/imagenes/a..jpg", nombre: null },
  { path: "/videos/a.jpg", nombre: null },
  { path: "/curiosidades/imagenes/", nombre: null },
  { path: null, nombre: null },
];

const CASOS = [
  { rotulo: "mínima válida", item: pildora(), errores: [] },
  { rotulo: "completa válida", item: COMPLETA, errores: [] },
  {
    rotulo: "no es un objeto",
    item: null,
    errores: ["la curiosidad debe ser un objeto"],
  },
  {
    rotulo: "es un array",
    item: [],
    errores: ["la curiosidad debe ser un objeto"],
  },
  { rotulo: "id inválido", item: pildora({ id: "Abc-" }), errores: [ID_MSG] },
  {
    rotulo: "id demasiado largo",
    item: pildora({ id: "a".repeat(81) }),
    errores: [ID_MSG],
  },
  {
    rotulo: "fecha imposible",
    item: pildora({ fecha: "2026-02-31" }),
    errores: ["fecha debe ser AAAA-MM-DD"],
  },
  {
    rotulo: "categoría vacía",
    item: pildora({ categoria: "  " }),
    errores: ["categoria es obligatoria (máx. 80)"],
  },
  {
    rotulo: "categoría que empieza con barra",
    item: pildora({ categoria: "/historia" }),
    errores: ["categoria es obligatoria (máx. 80)"],
  },
  {
    rotulo: "título vacío",
    item: pildora({ titulo: " " }),
    errores: ["titulo es obligatorio (máx. 200)"],
  },
  {
    rotulo: "título largo",
    item: pildora({ titulo: "a".repeat(201) }),
    errores: ["titulo es obligatorio (máx. 200)"],
  },
  {
    rotulo: "emoji que no es texto",
    item: pildora({ emoji: 1 }),
    errores: ["emoji debe ser un texto de hasta 16 caracteres"],
  },
  {
    rotulo: "emoji largo",
    item: pildora({ emoji: "🐎".repeat(17) }),
    errores: ["emoji debe ser un texto de hasta 16 caracteres"],
  },
  {
    rotulo: "cuerpo vacío",
    item: pildora({ cuerpo: " " }),
    errores: ["cuerpo es obligatorio (máx. 8000)"],
  },
  {
    rotulo: "cuerpo largo",
    item: pildora({ cuerpo: "a".repeat(8001) }),
    errores: ["cuerpo es obligatorio (máx. 8000)"],
  },
  {
    rotulo: "imagen con carpeta",
    item: pildora({ imagen: "imagenes/a.jpg" }),
    errores: [
      "imagen debe ser un archivo jpg, jpeg, png o webp (sin carpetas)",
    ],
  },
  {
    rotulo: "imagen gif",
    item: pildora({ imagen: "a.gif" }),
    errores: [
      "imagen debe ser un archivo jpg, jpeg, png o webp (sin carpetas)",
    ],
  },
  {
    rotulo: "fuentes que no es un array",
    item: pildora({ fuentes: "libro" }),
    errores: ["fuentes debe ser un array de hasta 20 textos o { titulo, url }"],
  },
  {
    rotulo: "demasiadas fuentes",
    item: pildora({ fuentes: Array.from({ length: 21 }, () => "libro") }),
    errores: ["fuentes admite hasta 20 elementos"],
  },
  {
    rotulo: "fuente de texto vacía",
    item: pildora({ fuentes: [" "] }),
    errores: ["fuentes[0] debe ser un texto de hasta 500"],
  },
  {
    rotulo: "fuente sin título",
    item: pildora({ fuentes: [{ url: "https://ejemplo.test" }] }),
    errores: ["fuentes[0].titulo es obligatorio (máx. 300)"],
  },
  {
    rotulo: "fuente con javascript",
    item: pildora({
      fuentes: [{ titulo: "Mala", url: "javascript:alert(1)" }],
    }),
    errores: ["fuentes[0].url debe ser http o https"],
  },
  {
    rotulo: "fuente que no es texto ni objeto",
    item: pildora({ fuentes: [1] }),
    errores: ["fuentes[0] debe ser un texto o { titulo, url }"],
  },
];

describe("Dado una fecha de píldora", () => {
  for (const caso of FECHAS) {
    test(`cuando el valor es ${JSON.stringify(caso.valor)}, entonces esFechaIso es ${caso.valida}`, () => {
      // Dado
      const valor = caso.valor;

      // Cuando
      const valida = esFechaIso(valor);

      // Entonces
      assert.equal(valida, caso.valida);
    });
  }
});

describe("Dado una URL de fuente", () => {
  for (const caso of URLS) {
    test(`cuando el valor es ${JSON.stringify(caso.valor).slice(0, 40)}, entonces esUrlHttp es ${caso.valida}`, () => {
      // Dado
      const valor = caso.valor;

      // Cuando
      const valida = esUrlHttp(valor);

      // Entonces
      assert.equal(valida, caso.valida);
    });
  }
});

describe("Dado el nombre de una imagen de curiosidades", () => {
  for (const caso of NOMBRES) {
    test(`cuando el path es ${JSON.stringify(caso.path)}, entonces el archivo es ${JSON.stringify(caso.nombre)}`, () => {
      // Dado
      const path = caso.path;

      // Cuando
      const nombre = nombreDeImagen(path);

      // Entonces
      assert.equal(nombre, caso.nombre);
    });
  }
});

describe("Dado el tipo de una imagen", () => {
  const tipos = [
    { header: null, media: null },
    { header: "image/jpeg", media: "image/jpeg" },
    { header: " image/png ; charset=utf-8", media: "image/png" },
    { header: "image/webp", media: "image/webp" },
    { header: "image/gif", media: null },
    { header: "", media: null },
  ];
  for (const caso of tipos) {
    test(`cuando Content-Type es ${JSON.stringify(caso.header)}, entonces el tipo es ${JSON.stringify(caso.media)}`, () => {
      // Dado
      const header = caso.header;

      // Cuando
      const media = tipoDeclarado(header);

      // Entonces
      assert.equal(media, caso.media);
    });
  }

  const extensiones = [
    { nombre: "001.jpg", tipo: "image/jpeg" },
    { nombre: "a.JPEG", tipo: "image/jpeg" },
    { nombre: "a.png", tipo: "image/png" },
    { nombre: "a.webp", tipo: "image/webp" },
    { nombre: "a.txt", tipo: null },
    { nombre: "", tipo: null },
  ];
  for (const caso of extensiones) {
    test(`cuando el archivo es ${JSON.stringify(caso.nombre)}, entonces el tipo es ${JSON.stringify(caso.tipo)}`, () => {
      // Dado
      const nombre = caso.nombre;

      // Cuando
      const tipo = tipoDeImagen(nombre);

      // Entonces
      assert.equal(tipo, caso.tipo);
    });
  }
});

describe("Dado una fila de curiosidades", () => {
  test("cuando tiene imagen y fuentes, entonces la ficha pública arma la URL y el array", () => {
    // Dado
    const fila = {
      id: "2026-10-29-sai-weng",
      fecha: "2026-10-29",
      categoria: "historia",
      titulo: "El caballo",
      emoji: "🐎",
      cuerpo: "Texto",
      imagen: "001.jpg",
      fuentes: '[{"titulo":"Libro","url":"https://ejemplo.test"}]',
      creado_en: "2026-01-01 00:00:00",
    };

    // Cuando
    const publica = filaPublica(fila);

    // Entonces
    assert.deepEqual(publica, {
      id: "2026-10-29-sai-weng",
      fecha: "2026-10-29",
      categoria: "historia",
      titulo: "El caballo",
      emoji: "🐎",
      cuerpo: "Texto",
      imagen: "001.jpg",
      imagen_url: "/curiosidades/imagenes/001.jpg",
      fuentes: [{ titulo: "Libro", url: "https://ejemplo.test" }],
      creado_en: "2026-01-01 00:00:00",
    });
  });

  test("cuando la imagen tiene carpeta o las fuentes no parsean, entonces la URL es null y las fuentes quedan vacías", () => {
    // Dado
    const fila = {
      id: "x",
      fecha: "2026-01-01",
      categoria: "historia",
      titulo: "T",
      emoji: "",
      cuerpo: "c",
      imagen: "imagenes/a.jpg",
      fuentes: "no-json",
      creado_en: "2026-01-01",
    };

    // Cuando
    const publica = filaPublica(fila);

    // Entonces
    assert.deepEqual(
      {
        imagen: publica.imagen,
        imagen_url: publica.imagen_url,
        fuentes: publica.fuentes,
        emoji: publica.emoji,
      },
      { imagen: null, imagen_url: null, fuentes: [], emoji: null },
    );
  });

  const textos = [
    { texto: "[]", valor: [] },
    { texto: '{"titulo":"A"}', valor: [] },
    { texto: "", valor: [] },
    { texto: null, valor: [] },
  ];
  for (const caso of textos) {
    test(`cuando fuentes es ${JSON.stringify(caso.texto)}, entonces parsearFuentes devuelve ${JSON.stringify(caso.valor)}`, () => {
      // Dado
      const texto = caso.texto;

      // Cuando
      const valor = parsearFuentes(texto);

      // Entonces
      assert.deepEqual(valor, caso.valor);
    });
  }
});

describe("Dado el cuerpo de una curiosidad", () => {
  for (const caso of CASOS) {
    test(`cuando es ${caso.rotulo}, entonces los errores son los de esa fila`, () => {
      // Dado
      const item = caso.item;

      // Cuando
      const errores = erroresDeCuriosidad(item);

      // Entonces
      assert.deepEqual(errores, caso.errores);
    });
  }

  test("cuando faltan los campos, entonces cada uno aparece en los errores", () => {
    // Dado
    const item = {};

    // Cuando
    const errores = erroresDeCuriosidad(item);

    // Entonces
    assert.deepEqual(errores, [
      ID_MSG,
      "fecha debe ser AAAA-MM-DD",
      "categoria es obligatoria (máx. 80)",
      "titulo es obligatorio (máx. 200)",
      "cuerpo es obligatorio (máx. 8000)",
    ]);
  });

  test("cuando el lote trae la píldora completa, entonces normaliza textos, emoji, imagen y fuentes", () => {
    // Dado
    const body = { curiosidades: [COMPLETA] };

    // Cuando
    const lote = interpretarCuerpo(body);

    // Entonces
    assert.deepEqual(lote, { items: [NORMAL] });
  });

  test("cuando el cuerpo es un array o una píldora suelta, entonces también es un lote", () => {
    // Dado
    const suelta = pildora();

    // Cuando
    const desdeArray = interpretarCuerpo([suelta]);
    const desdeSuelta = interpretarCuerpo(suelta);

    // Entonces
    assert.deepEqual(desdeArray, desdeSuelta);
    assert.equal(desdeSuelta.items.length, 1);
    assert.equal(desdeSuelta.items[0].emoji, null);
    assert.deepEqual(desdeSuelta.items[0].fuentes, []);
  });

  test("cuando el id se repite, entonces el lote se rechaza y no se normaliza", () => {
    // Dado
    const body = [pildora(), pildora({ titulo: "Otra" })];

    // Cuando
    const lote = interpretarCuerpo(body);

    // Entonces
    assert.deepEqual(lote, {
      error: "Validación fallida",
      status: 400,
      detalles: [{ index: 1, errores: ["id repetido en el lote"] }],
    });
  });

  const lotes = [
    { rotulo: "array vacío", body: [], error: "No hay curiosidades" },
    {
      rotulo: "wrapper vacío",
      body: { curiosidades: [] },
      error: "No hay curiosidades",
    },
    {
      rotulo: "más de 100",
      body: Array.from({ length: 101 }, (_, i) => pildora({ id: "id-" + i })),
      error: "Máximo 100 curiosidades por request",
    },
    {
      rotulo: "curiosidades que no es array",
      body: { curiosidades: "no" },
      error: "curiosidades debe ser un array",
    },
    {
      rotulo: "null",
      body: null,
      error: "Validación fallida",
    },
  ];
  for (const caso of lotes) {
    test(`cuando el cuerpo es ${caso.rotulo}, entonces el error es «${caso.error}»`, () => {
      // Dado
      const body = caso.body;

      // Cuando
      const lote = interpretarCuerpo(body);

      // Entonces
      assert.equal(lote.error, caso.error);
      assert.equal(lote.status, 400);
    });
  }
});

function crearEntorno({ tabla = true, filas = [], objetos = {} } = {}) {
  const db = filas.map((fila) => ({ ...fila }));
  const bucket = new Map(Object.entries(objetos));
  const sqls = [];
  return {
    API_TOKEN: "token-prueba",
    sqls,
    db,
    bucket,
    VIDEOS: {
      async head(clave) {
        const obj = bucket.get(clave);
        if (!obj) return null;
        return {
          size: obj.bytes.length,
          httpEtag: obj.httpEtag,
          etag: obj.etag,
          httpMetadata: obj.httpMetadata,
        };
      },
      async get(clave) {
        const obj = bucket.get(clave);
        if (!obj || obj.sinCuerpo) return null;
        return {
          size: obj.bytes.length,
          httpEtag: obj.httpEtag,
          httpMetadata: obj.httpMetadata,
          body: obj.bytes,
        };
      },
      async put(clave, bytes, opciones) {
        bucket.set(clave, {
          bytes: new Uint8Array(bytes),
          httpEtag: '"nuevo"',
          httpMetadata: opciones?.httpMetadata || {},
        });
      },
    },
    DB: {
      prepare(sql) {
        sqls.push(sql);
        const stmt = {
          args: [],
          bind(...args) {
            stmt.args = args;
            return stmt;
          },
          async all() {
            if (!tabla) throw new Error("no such table: curiosidades");
            return { results: consultar(sql, stmt.args, db) };
          },
          async run() {
            if (!tabla) throw new Error("no such table: curiosidades");
            consultar(sql, stmt.args, db);
            return { success: true };
          },
        };
        return stmt;
      },
      batch(stmts) {
        return Promise.all(stmts.map((stmt) => stmt.run()));
      },
    },
  };
}

function consultar(sql, args, db) {
  if (sql.startsWith("INSERT INTO curiosidades")) {
    const [id, fecha, categoria, titulo, emoji, cuerpo, imagen, fuentes] = args;
    const previo = db.find((fila) => fila.id === id);
    const row = {
      id,
      fecha,
      categoria,
      titulo,
      emoji,
      cuerpo,
      imagen,
      fuentes,
      creado_en: previo ? previo.creado_en : "2026-01-01 00:00:00",
    };
    const i = db.findIndex((fila) => fila.id === id);
    if (i >= 0) db[i] = row;
    else db.push(row);
    return [];
  }
  if (sql.includes("WHERE id IN")) {
    const ids = new Set(args);
    return db
      .filter((fila) => ids.has(fila.id))
      .map((fila) => ({ id: fila.id }));
  }
  if (sql.includes("ORDER BY fecha DESC")) {
    return [...db].sort((a, b) => {
      if (a.fecha !== b.fecha) return a.fecha < b.fecha ? 1 : -1;
      if (a.id !== b.id) return a.id < b.id ? 1 : -1;
      return 0;
    });
  }
  throw new Error("SQL no simulada: " + sql);
}

function pedir(path, opciones = {}, env = crearEntorno()) {
  const request =
    opciones.request ||
    new Request("https://chinito.test" + path, {
      method: opciones.method || "GET",
      headers: opciones.headers,
      body: opciones.body,
    });
  return responderCuriosidades(request, env, path);
}

function token(extra = {}) {
  return { Authorization: "Bearer token-prueba", ...extra };
}

describe("Dado GET /curiosidades", () => {
  test("cuando hay filas, entonces vienen por fecha e id descendente, con imagen_url y fuentes", async () => {
    // Dado
    const env = crearEntorno({
      filas: [
        {
          id: "a",
          fecha: "2026-02-01",
          categoria: "historia",
          titulo: "Nueva",
          emoji: "🐎",
          cuerpo: "c",
          imagen: "001.jpg",
          fuentes: '[{"titulo":"Libro","url":"https://ejemplo.test"}]',
          creado_en: "2026-02-01",
        },
        {
          id: "b",
          fecha: "2026-01-01",
          categoria: "historia",
          titulo: "Vieja",
          emoji: null,
          cuerpo: "c",
          imagen: "imagenes/mala.jpg",
          fuentes: "no",
          creado_en: "2026-01-01",
        },
        {
          id: "c",
          fecha: "2026-02-01",
          categoria: "costumbres",
          titulo: "Otra",
          emoji: null,
          cuerpo: "c",
          imagen: null,
          fuentes: "[]",
          creado_en: "2026-02-02",
        },
      ],
    });

    // Cuando
    const respuesta = await pedir("/curiosidades", {}, env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(respuesta.headers.get("cache-control"), "public, max-age=300");
    assert.equal(
      env.sqls.some((sql) => sql.includes("ORDER BY fecha DESC, id DESC")),
      true,
    );
    assert.deepEqual(cuerpo, {
      curiosidades: [
        {
          id: "c",
          fecha: "2026-02-01",
          categoria: "costumbres",
          titulo: "Otra",
          emoji: null,
          cuerpo: "c",
          imagen: null,
          imagen_url: null,
          fuentes: [],
          creado_en: "2026-02-02",
        },
        {
          id: "a",
          fecha: "2026-02-01",
          categoria: "historia",
          titulo: "Nueva",
          emoji: "🐎",
          cuerpo: "c",
          imagen: "001.jpg",
          imagen_url: "/curiosidades/imagenes/001.jpg",
          fuentes: [{ titulo: "Libro", url: "https://ejemplo.test" }],
          creado_en: "2026-02-01",
        },
        {
          id: "b",
          fecha: "2026-01-01",
          categoria: "historia",
          titulo: "Vieja",
          emoji: null,
          cuerpo: "c",
          imagen: null,
          imagen_url: null,
          fuentes: [],
          creado_en: "2026-01-01",
        },
      ],
    });
  });

  test("cuando la tabla todavía no existe, entonces responde una lista vacía", async () => {
    // Dado
    const env = crearEntorno({ tabla: false });

    // Cuando
    const respuesta = await pedir("/curiosidades", {}, env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(cuerpo, { curiosidades: [] });
    assert.equal(respuesta.headers.get("cache-control"), "public, max-age=300");
  });

  test("cuando D1 falla por otra causa, entonces el Worker responde 500", async () => {
    // Dado
    const env = {
      DB: {
        prepare() {
          return {
            async all() {
              throw new Error("boom");
            },
          };
        },
      },
    };

    // Cuando
    const respuesta = await worker.fetch(
      new Request("https://chinito.test/curiosidades"),
      env,
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 500);
    assert.equal(cuerpo.error, "Error interno");
  });
});

describe("Dado POST /curiosidades", () => {
  test("cuando no hay token, el token no coincide o falta el secreto, entonces responde 401", async () => {
    // Dado
    const env = crearEntorno();
    const sinSecreto = crearEntorno();
    delete sinSecreto.API_TOKEN;
    const casos = [
      { headers: { "Content-Type": "application/json" }, entorno: env },
      {
        headers: {
          Authorization: "Bearer otro",
          "Content-Type": "application/json",
        },
        entorno: env,
      },
      {
        headers: token({ "Content-Type": "application/json" }),
        entorno: sinSecreto,
      },
    ];

    // Cuando
    const estados = [];
    for (const caso of casos) {
      const respuesta = await pedir(
        "/curiosidades",
        {
          method: "POST",
          headers: caso.headers,
          body: JSON.stringify(pildora()),
        },
        caso.entorno,
      );
      estados.push((await respuesta.json()).error);
    }

    // Entonces
    assert.deepEqual(estados, [
      "No autorizado",
      "No autorizado",
      "No autorizado",
    ]);
  });

  test("cuando el JSON no parsea, entonces responde 400", async () => {
    // Dado
    const env = crearEntorno();

    // Cuando
    const respuesta = await pedir(
      "/curiosidades",
      {
        method: "POST",
        headers: token({ "Content-Type": "application/json" }),
        body: "{",
      },
      env,
    );

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), { error: "JSON inválido" });
  });

  test("cuando el lote está vacío o no valida, entonces no escribe", async () => {
    // Dado
    const env = crearEntorno();

    // Cuando
    const vacio = await pedir(
      "/curiosidades",
      {
        method: "POST",
        headers: token({ "Content-Type": "application/json" }),
        body: JSON.stringify({ curiosidades: [] }),
      },
      env,
    );
    const invalida = await pedir(
      "/curiosidades",
      {
        method: "POST",
        headers: token({ "Content-Type": "application/json" }),
        body: JSON.stringify(pildora({ titulo: "" })),
      },
      env,
    );

    // Entonces
    assert.equal(vacio.status, 400);
    assert.deepEqual(await vacio.json(), { error: "No hay curiosidades" });
    assert.equal(invalida.status, 400);
    assert.deepEqual(await invalida.json(), {
      error: "Validación fallida",
      detalles: [{ index: 0, errores: ["titulo es obligatorio (máx. 200)"] }],
    });
    assert.equal(env.db.length, 0);
  });

  test("cuando se manda dos veces el mismo id, entonces actualiza y no duplica", async () => {
    // Dado
    const env = crearEntorno();
    const alta = await pedir(
      "/curiosidades",
      {
        method: "POST",
        headers: token({ "Content-Type": "application/json" }),
        body: JSON.stringify(COMPLETA),
      },
      env,
    );

    // Cuando
    const cambio = await pedir(
      "/curiosidades",
      {
        method: "POST",
        headers: token({ "Content-Type": "application/json" }),
        body: JSON.stringify([
          pildora({
            titulo: "Actualizada",
            emoji: "🏯",
            imagen: "002.png",
            fuentes: [{ titulo: "Otra", url: "https://ejemplo.test/c" }],
          }),
        ]),
      },
      env,
    );
    const lista = await pedir("/curiosidades", {}, env);

    // Entonces
    assert.equal(alta.status, 201);
    assert.deepEqual(await alta.json(), {
      guardadas: 1,
      ids: ["2026-10-29-sai-weng"],
    });
    assert.equal(cambio.status, 200);
    assert.deepEqual(await cambio.json(), {
      guardadas: 1,
      ids: ["2026-10-29-sai-weng"],
    });
    assert.equal(
      env.sqls.some((sql) => sql.includes("ON CONFLICT(id) DO UPDATE")),
      true,
    );
    assert.deepEqual(await lista.json(), {
      curiosidades: [
        {
          id: "2026-10-29-sai-weng",
          fecha: "2026-10-29",
          categoria: "historia",
          titulo: "Actualizada",
          emoji: "🏯",
          cuerpo: "Un párrafo.",
          imagen: "002.png",
          imagen_url: "/curiosidades/imagenes/002.png",
          fuentes: [{ titulo: "Otra", url: "https://ejemplo.test/c" }],
          creado_en: "2026-01-01 00:00:00",
        },
      ],
    });
  });

  test("cuando D1 falla al guardar por otra causa, entonces el Worker responde 500", async () => {
    // Dado
    const env = crearEntorno();
    env.DB.prepare = () => ({
      bind() {
        return this;
      },
      async all() {
        throw new Error("boom");
      },
    });

    // Cuando
    const respuesta = await worker.fetch(
      new Request("https://chinito.test/curiosidades", {
        method: "POST",
        headers: token({ "Content-Type": "application/json" }),
        body: JSON.stringify(pildora()),
      }),
      env,
    );

    // Entonces
    assert.equal(respuesta.status, 500);
    assert.equal((await respuesta.json()).error, "Error interno");
  });

  test("cuando la tabla no existe, entonces responde 500 y no guarda", async () => {
    // Dado
    const env = crearEntorno({ tabla: false });

    // Cuando
    const respuesta = await pedir(
      "/curiosidades",
      {
        method: "POST",
        headers: token({ "Content-Type": "application/json" }),
        body: JSON.stringify(pildora()),
      },
      env,
    );

    // Entonces
    assert.equal(respuesta.status, 500);
    assert.deepEqual(await respuesta.json(), {
      error: "Falta la tabla curiosidades",
    });
  });

  test("cuando el método no es GET ni POST, entonces responde 405", async () => {
    // Dado
    const env = crearEntorno();

    // Cuando
    const respuesta = await pedir("/curiosidades", { method: "DELETE" }, env);

    // Entonces
    assert.equal(respuesta.status, 405);
    assert.deepEqual(await respuesta.json(), { error: "Método no permitido" });
  });

  test("cuando llega OPTIONS, entonces responde 204", async () => {
    // Dado
    const env = crearEntorno();

    // Cuando
    const directa = await pedir("/curiosidades", { method: "OPTIONS" }, env);
    const porElWorker = await worker.fetch(
      new Request("https://chinito.test/curiosidades/", { method: "OPTIONS" }),
      env,
    );

    // Entonces
    assert.equal(directa.status, 204);
    assert.equal(porElWorker.status, 204);
  });
});

function jpg(bytes = [1, 2, 3, 4]) {
  return {
    bytes: Uint8Array.from(bytes),
    httpEtag: '"img"',
    httpMetadata: { contentType: "image/jpeg" },
  };
}

describe("Dado una imagen en R2 bajo curiosidades/", () => {
  const caminos = [
    { path: "/curiosidades/imagenes/001.jpg", status: 200 },
    { path: "/curiosidades/imagenes/no-esta.jpg", status: 404 },
    { path: "/curiosidades/imagenes/../x.jpg", status: 404 },
    { path: "/curiosidades/imagenes/%2e%2e%2fx.jpg", status: 404 },
    { path: "/curiosidades/imagenes/foo/bar.jpg", status: 404 },
    { path: "/curiosidades/imagenes/a.exe", status: 404 },
    { path: "/curiosidades/imagenes/%", status: 404 },
  ];
  for (const caso of caminos) {
    test(`cuando se pide ${caso.path}, entonces el estado es ${caso.status}`, async () => {
      // Dado
      const env = crearEntorno({
        objetos: { "curiosidades/001.jpg": jpg() },
      });

      // Cuando
      const respuesta = await pedir(caso.path, {}, env);

      // Entonces
      assert.equal(respuesta.status, caso.status);
    });
  }

  test("cuando el archivo existe, entonces responde los bytes, el tipo y el caché de un día", async () => {
    // Dado
    const env = crearEntorno({
      objetos: { "curiosidades/001.jpg": jpg([9, 8, 7]) },
    });

    // Cuando
    const respuesta = await worker.fetch(
      new Request("https://chinito.test/curiosidades/imagenes/001.jpg"),
      env,
    );
    const bytes = [...new Uint8Array(await respuesta.arrayBuffer())];

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(bytes, [9, 8, 7]);
    assert.equal(respuesta.headers.get("content-type"), "image/jpeg");
    assert.equal(respuesta.headers.get("etag"), '"img"');
    assert.equal(
      respuesta.headers.get("cache-control"),
      "public, max-age=86400",
    );
    assert.equal(respuesta.headers.get("content-length"), "3");
  });

  test("cuando If-None-Match coincide, entonces responde 304 sin cuerpo", async () => {
    // Dado
    const env = crearEntorno({
      objetos: { "curiosidades/001.jpg": jpg() },
    });

    // Cuando
    const respuesta = await pedir(
      "/curiosidades/imagenes/001.jpg",
      { headers: { "If-None-Match": 'W/"img"' } },
      env,
    );

    // Entonces
    assert.equal(respuesta.status, 304);
    assert.equal((await respuesta.arrayBuffer()).byteLength, 0);
    assert.equal(respuesta.headers.get("etag"), '"img"');
  });

  test("cuando If-None-Match no coincide, entonces responde 200", async () => {
    // Dado
    const env = crearEntorno({
      objetos: { "curiosidades/001.jpg": jpg([1]) },
    });

    // Cuando
    const respuesta = await pedir(
      "/curiosidades/imagenes/001.jpg",
      { headers: { "If-None-Match": '"otra"' } },
      env,
    );

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal((await respuesta.arrayBuffer()).byteLength, 1);
  });

  test("cuando el objeto no trae httpEtag, entonces arma el ETag con el etag crudo", async () => {
    // Dado
    const env = crearEntorno({
      objetos: {
        "curiosidades/001.jpg": {
          bytes: Uint8Array.from([1]),
          etag: "crudo",
          httpMetadata: { contentType: "image/jpeg" },
        },
      },
    });

    // Cuando
    const respuesta = await pedir("/curiosidades/imagenes/001.jpg", {}, env);

    // Entonces
    assert.equal(respuesta.headers.get("etag"), '"crudo"');
  });

  test("cuando no hay ETag, entonces la respuesta no manda ese encabezado", async () => {
    // Dado
    const env = crearEntorno({
      objetos: {
        "curiosidades/001.jpg": {
          bytes: Uint8Array.from([1]),
          httpMetadata: { contentType: "image/jpeg" },
        },
      },
    });

    // Cuando
    const respuesta = await pedir("/curiosidades/imagenes/001.jpg", {}, env);

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(respuesta.headers.get("etag"), null);
  });

  test("cuando falta el metadata, entonces el tipo sale de la extensión", async () => {
    // Dado
    const env = crearEntorno({
      objetos: {
        "curiosidades/foto.png": {
          bytes: Uint8Array.from([1, 2]),
          httpEtag: '"p"',
        },
      },
    });

    // Cuando
    const respuesta = await pedir("/curiosidades/imagenes/foto.png", {}, env);

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(respuesta.headers.get("content-type"), "image/png");
  });

  test("cuando es HEAD, entonces responde el largo y no el cuerpo", async () => {
    // Dado
    const env = crearEntorno({
      objetos: { "curiosidades/001.jpg": jpg([1, 2, 3, 4]) },
    });

    // Cuando
    const respuesta = await pedir(
      "/curiosidades/imagenes/001.jpg",
      { method: "HEAD" },
      env,
    );

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(respuesta.headers.get("content-length"), "4");
    assert.equal((await respuesta.arrayBuffer()).byteLength, 0);
  });

  test("cuando head encuentra el objeto y get no, entonces responde 404", async () => {
    // Dado
    const env = crearEntorno({
      objetos: {
        "curiosidades/001.jpg": { ...jpg(), sinCuerpo: true },
      },
    });

    // Cuando
    const respuesta = await pedir("/curiosidades/imagenes/001.jpg", {}, env);

    // Entonces
    assert.equal(respuesta.status, 404);
    assert.deepEqual(await respuesta.json(), { error: "No encontrado" });
  });

  test("cuando no hay binding VIDEOS, entonces GET responde 500", async () => {
    // Dado
    const env = crearEntorno();
    env.VIDEOS = undefined;

    // Cuando
    const respuesta = await pedir("/curiosidades/imagenes/001.jpg", {}, env);

    // Entonces
    assert.equal(respuesta.status, 500);
    assert.deepEqual(await respuesta.json(), {
      error: "Falta el binding VIDEOS",
    });
  });

  test("cuando el tamaño es cero, entonces Content-Length es 0", async () => {
    // Dado
    const env = crearEntorno({
      objetos: {
        "curiosidades/001.jpg": {
          bytes: new Uint8Array(),
          httpEtag: '"vacio"',
          httpMetadata: { contentType: "image/jpeg" },
        },
      },
    });

    // Cuando
    const respuesta = await pedir("/curiosidades/imagenes/001.jpg", {}, env);

    // Entonces
    assert.equal(respuesta.headers.get("content-length"), "0");
  });
});

describe("Dado PUT /curiosidades/imagenes/<archivo>", () => {
  test("cuando el binario es jpeg nuevo, entonces lo guarda en curiosidades/ y responde 201", async () => {
    // Dado
    const env = crearEntorno();
    const bytes = Uint8Array.from([1, 2, 3, 4]);

    // Cuando
    const respuesta = await pedir(
      "/curiosidades/imagenes/001.jpg",
      {
        method: "PUT",
        headers: token({ "Content-Type": "image/jpeg" }),
        body: bytes,
      },
      env,
    );
    const guardado = env.bucket.get("curiosidades/001.jpg");

    // Entonces
    assert.equal(respuesta.status, 201);
    assert.deepEqual(await respuesta.json(), {
      imagen: "001.jpg",
      clave: "curiosidades/001.jpg",
    });
    assert.deepEqual([...guardado.bytes], [1, 2, 3, 4]);
    assert.equal(guardado.httpMetadata.contentType, "image/jpeg");
  });

  test("cuando la imagen ya estaba, entonces responde 200 y pisa el objeto", async () => {
    // Dado
    const env = crearEntorno({
      objetos: { "curiosidades/001.jpg": jpg([9]) },
    });

    // Cuando
    const respuesta = await pedir(
      "/curiosidades/imagenes/001.jpg",
      {
        method: "PUT",
        headers: token({ "Content-Type": "image/jpeg; charset=binary" }),
        body: Uint8Array.from([4, 5]),
      },
      env,
    );

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual([...env.bucket.get("curiosidades/001.jpg").bytes], [4, 5]);
  });

  test("cuando no hay token o el tipo no coincide, entonces no guarda", async () => {
    // Dado
    const env = crearEntorno();

    // Cuando
    const sinToken = await pedir(
      "/curiosidades/imagenes/001.jpg",
      {
        method: "PUT",
        headers: { "Content-Type": "image/jpeg" },
        body: Uint8Array.from([1]),
      },
      env,
    );
    const gif = await pedir(
      "/curiosidades/imagenes/001.jpg",
      {
        method: "PUT",
        headers: token({ "Content-Type": "image/gif" }),
        body: Uint8Array.from([1]),
      },
      env,
    );
    const cruce = await pedir(
      "/curiosidades/imagenes/001.png",
      {
        method: "PUT",
        headers: token({ "Content-Type": "image/jpeg" }),
        body: Uint8Array.from([1]),
      },
      env,
    );

    // Entonces
    assert.equal(sinToken.status, 401);
    assert.deepEqual(await sinToken.json(), { error: "No autorizado" });
    assert.equal(gif.status, 400);
    assert.deepEqual(await gif.json(), { error: "Content-Type inválido" });
    assert.equal(cruce.status, 400);
    assert.deepEqual(await cruce.json(), {
      error: "La extensión no coincide con el Content-Type",
    });
    assert.equal(env.bucket.size, 0);
  });

  test("cuando el cuerpo está vacío, el largo no es un número o supera 5 MB, entonces responde 400", async () => {
    // Dado
    const env = crearEntorno();
    const base = {
      method: "PUT",
      headers: token({ "Content-Type": "image/jpeg" }),
    };

    // Cuando
    const vacio = await pedir(
      "/curiosidades/imagenes/001.jpg",
      { ...base, body: new Uint8Array() },
      env,
    );
    const invalido = await responderCuriosidades(
      {
        method: "PUT",
        headers: new Headers({
          ...token({ "Content-Type": "image/jpeg" }),
          "Content-Length": "no",
        }),
        body: null,
      },
      env,
      "/curiosidades/imagenes/001.jpg",
    );
    const grande = await responderCuriosidades(
      {
        method: "PUT",
        headers: new Headers({
          ...token({ "Content-Type": "image/jpeg" }),
          "Content-Length": String(MAX_IMAGEN + 1),
        }),
        body: {
          getReader() {
            throw new Error("no debía leer");
          },
        },
      },
      env,
      "/curiosidades/imagenes/001.jpg",
    );

    // Entonces
    assert.equal(vacio.status, 400);
    assert.deepEqual(await vacio.json(), { error: "El archivo está vacío" });
    assert.equal(invalido.status, 400);
    assert.deepEqual(await invalido.json(), {
      error: "Content-Length inválido",
    });
    assert.equal(grande.status, 400);
    assert.deepEqual(await grande.json(), { error: "La imagen supera 5 MB" });
  });

  test("cuando no hay binding, entonces PUT responde 500", async () => {
    // Dado
    const env = crearEntorno();
    env.VIDEOS = undefined;

    // Cuando
    const respuesta = await pedir(
      "/curiosidades/imagenes/001.jpg",
      {
        method: "PUT",
        headers: token({ "Content-Type": "image/jpeg" }),
        body: Uint8Array.from([1]),
      },
      env,
    );

    // Entonces
    assert.equal(respuesta.status, 500);
    assert.deepEqual(await respuesta.json(), {
      error: "Falta el binding VIDEOS",
    });
  });

  test("cuando el método es POST sobre la imagen, entonces responde 405", async () => {
    // Dado
    const env = crearEntorno();

    // Cuando
    const respuesta = await pedir(
      "/curiosidades/imagenes/001.jpg",
      { method: "POST" },
      env,
    );

    // Entonces
    assert.equal(respuesta.status, 405);
    assert.deepEqual(await respuesta.json(), { error: "Método no permitido" });
  });
});

function lectorDe(partes) {
  let i = 0;
  return {
    async read() {
      if (i >= partes.length) return { done: true };
      const value = partes[i];
      i += 1;
      return { done: false, value };
    },
    async cancel() {
      this.cancelado = true;
    },
  };
}

describe("Dado la lectura del cuerpo de una imagen", () => {
  test("cuando llegan dos tramos chicos, entonces se concatenan", async () => {
    // Dado
    const request = {
      headers: new Headers(),
      body: {
        getReader: () =>
          lectorDe([Uint8Array.from([1, 2]), Uint8Array.from([3])]),
      },
    };

    // Cuando
    const leido = await leerImagen(request, 10);

    // Entonces
    assert.deepEqual([...leido.bytes], [1, 2, 3]);
  });

  test("cuando un tramo pasa el tope, entonces corta y no devuelve bytes", async () => {
    // Dado
    const lector = lectorDe([Uint8Array.from([1]), Uint8Array.from([2, 3, 4])]);
    const request = {
      headers: new Headers(),
      body: { getReader: () => lector },
    };

    // Cuando
    const leido = await leerImagen(request, 2);

    // Entonces
    assert.deepEqual(leido, { error: "grande" });
    assert.equal(lector.cancelado, true);
  });

  test("cuando el stream cierra vacío o no hay body, entonces es vacío", async () => {
    // Dado
    const vacio = {
      headers: new Headers(),
      body: { getReader: () => lectorDe([]) },
    };
    const sinBody = {
      headers: new Headers({ "Content-Length": "" }),
      body: null,
    };
    const cero = {
      headers: new Headers({ "Content-Length": "0" }),
      body: {
        getReader() {
          throw new Error("no");
        },
      },
    };

    // Cuando
    const a = await leerImagen(vacio, 10);
    const b = await leerImagen(sinBody, 10);
    const c = await leerImagen(cero, 10);

    // Entonces
    assert.deepEqual(
      [a, b, c],
      [{ error: "vacio" }, { error: "vacio" }, { error: "vacio" }],
    );
  });
});
