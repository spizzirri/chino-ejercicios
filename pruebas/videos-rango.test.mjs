import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  etagCoincide,
  parsearRango,
  tipoPorClave,
} from "../worker/src/rango.mjs";
import {
  claveDeArchivo,
  fichaPublica,
  responderVideos,
} from "../worker/src/videos.mjs";

const RANGOS = [
  {
    header: "bytes=0-4",
    tamanio: 10,
    rango: { tipo: "parcial", inicio: 0, fin: 4 },
  },
  {
    header: "bytes=8-",
    tamanio: 10,
    rango: { tipo: "parcial", inicio: 8, fin: 9 },
  },
  {
    header: "bytes=-3",
    tamanio: 10,
    rango: { tipo: "parcial", inicio: 7, fin: 9 },
  },
  {
    header: "bytes=0-99",
    tamanio: 10,
    rango: { tipo: "parcial", inicio: 0, fin: 9 },
  },
  {
    header: "bytes=-500",
    tamanio: 10,
    rango: { tipo: "parcial", inicio: 0, fin: 9 },
  },
  { header: "bytes=10-20", tamanio: 10, rango: { tipo: "invalido" } },
  { header: "bytes=5-3", tamanio: 10, rango: { tipo: "invalido" } },
  { header: "bytes=-0", tamanio: 10, rango: { tipo: "invalido" } },
  { header: "bytes=-", tamanio: 10, rango: { tipo: "invalido" } },
  { header: "bytes=0-0", tamanio: 0, rango: { tipo: "invalido" } },
  { header: "bytes=0-1,2-3", tamanio: 10, rango: { tipo: "multiple" } },
  { header: "items=0-1", tamanio: 10, rango: { tipo: "completo" } },
  { header: null, tamanio: 10, rango: { tipo: "completo" } },
];

describe("Dado el tamaño de un mp4", () => {
  for (const caso of RANGOS) {
    test(`cuando el header es ${caso.header ?? "vacío"} sobre ${caso.tamanio} bytes, entonces el tramo es ${caso.rango.tipo}`, () => {
      // Dado
      const { header, tamanio } = caso;

      // Cuando
      const rango = parsearRango(header, tamanio);

      // Entonces
      assert.deepEqual(rango, caso.rango);
    });
  }
});

const ETAGS = [
  { pedido: '"abc"', etag: '"abc"', coincide: true },
  { pedido: 'W/"abc"', etag: '"abc"', coincide: true },
  { pedido: '"zzz", "abc"', etag: '"abc"', coincide: true },
  { pedido: "*", etag: '"abc"', coincide: true },
  { pedido: '"otro"', etag: '"abc"', coincide: false },
  { pedido: "", etag: '"abc"', coincide: false },
];

describe("Dado un If-None-Match", () => {
  for (const caso of ETAGS) {
    test(`cuando el pedido es ${caso.pedido || "vacío"} y el objeto es ${caso.etag}, entonces coincide es ${caso.coincide}`, () => {
      // Dado
      // Cuando
      const coincide = etagCoincide(caso.pedido, caso.etag);

      // Entonces
      assert.equal(coincide, caso.coincide);
    });
  }
});

const TIPOS = [
  { clave: "videos/unidades-01-07.mp4", tipo: "video/mp4" },
  {
    clave: "videos/unidades-01-07.json",
    tipo: "application/json; charset=utf-8",
  },
  { clave: "videos/unidades-01-07.jpg", tipo: "image/jpeg" },
  { clave: "videos/unidades-01-07.webp", tipo: "image/webp" },
  { clave: "videos/unidades-01-07.bin", tipo: "application/octet-stream" },
];

describe("Dado el nombre de un objeto sin httpMetadata", () => {
  for (const caso of TIPOS) {
    test(`cuando la clave es ${caso.clave}, entonces el tipo es ${caso.tipo}`, () => {
      // Dado
      // Cuando
      const tipo = tipoPorClave(caso.clave);

      // Entonces
      assert.equal(tipo, caso.tipo);
    });
  }
});

const CLAVES = [
  { path: "/videos/unidades-01-07.mp4", clave: "videos/unidades-01-07.mp4" },
  {
    path: "/videos/2026-12-16_unidades-01-07.mp4",
    clave: "videos/2026-12-16_unidades-01-07.mp4",
  },
  { path: "/videos/../secreto.mp4", clave: null },
  { path: "/videos/%2e%2e%2fsecreto.mp4", clave: null },
  { path: "/videos/otros/archivo.mp4", clave: null },
  { path: "/videos/unidades-01-07", clave: null },
  { path: "/videos/%2e%2e.mp4", clave: null },
];

describe("Dado un path de archivo", () => {
  for (const caso of CLAVES) {
    test(`cuando el path es ${caso.path}, entonces la clave R2 es ${caso.clave ?? "ninguna"}`, () => {
      // Dado
      // Cuando
      const clave = claveDeArchivo(caso.path);

      // Entonces
      assert.equal(clave, caso.clave);
    });
  }
});

describe("Dado un JSON de video", () => {
  test("cuando se publica, entonces las URLs quedan adentro de /videos aunque el JSON apunte afuera", () => {
    // Dado
    const doc = {
      id: "unidades-01-07",
      titulo: "Unidades 1–7",
      unidades: [1, 7],
      duracion_s: 165.6,
      video: "../secreto.mp4",
      poster: "https://ejemplo.invalid/x.jpg",
    };

    // Cuando
    const ficha = fichaPublica(doc);

    // Entonces
    assert.deepEqual(ficha, {
      id: "unidades-01-07",
      titulo: "Unidades 1–7",
      unidades: [1, 7],
      duracion_s: 165.6,
      poster: "/videos/unidades-01-07.jpg",
      video: "/videos/unidades-01-07.mp4",
    });
  });

  test("cuando el id no es un slug, entonces no se publica", () => {
    // Dado
    const doc = { id: "../secreto", titulo: "X" };

    // Cuando
    const ficha = fichaPublica(doc);

    // Entonces
    assert.equal(ficha, null);
  });

  test("cuando trae fecha y el id semanal, entonces la ficha publica ese día y las URLs de ese id", () => {
    // Dado
    const doc = {
      id: "2026-12-16_unidades-01-07",
      titulo: "Semana",
      unidades: [1, 7],
      duracion_s: 10,
      fecha: "2026-12-16",
    };

    // Cuando
    const ficha = fichaPublica(doc);

    // Entonces
    assert.deepEqual(ficha, {
      id: "2026-12-16_unidades-01-07",
      titulo: "Semana",
      unidades: [1, 7],
      duracion_s: 10,
      poster: "/videos/2026-12-16_unidades-01-07.jpg",
      video: "/videos/2026-12-16_unidades-01-07.mp4",
      fecha: "2026-12-16",
    });
  });

  test("cuando la fecha no es un día real, entonces la ficha no la publica", () => {
    // Dado
    const doc = {
      id: "unidades-01-07",
      titulo: "Unidades 1–7",
      unidades: [1, 7],
      duracion_s: 10,
      fecha: "2026-02-31",
    };

    // Cuando
    const ficha = fichaPublica(doc);

    // Entonces
    assert.deepEqual(ficha, {
      id: "unidades-01-07",
      titulo: "Unidades 1–7",
      unidades: [1, 7],
      duracion_s: 10,
      poster: "/videos/unidades-01-07.jpg",
      video: "/videos/unidades-01-07.mp4",
    });
  });
});

function bucketFalso(objetos) {
  return {
    async head(clave) {
      const obj = objetos[clave];
      return obj
        ? {
            size: obj.bytes.length,
            httpEtag: obj.httpEtag,
            httpMetadata: obj.httpMetadata,
            etag: obj.etag,
          }
        : null;
    },
    async get(clave, opts) {
      const obj = objetos[clave];
      if (!obj) return null;
      let bytes = obj.bytes;
      if (opts?.range) {
        const offset = opts.range.offset || 0;
        const fin =
          opts.range.length == null ? bytes.length : offset + opts.range.length;
        bytes = bytes.subarray(offset, fin);
      }
      return {
        size: bytes.length,
        httpEtag: obj.httpEtag,
        httpMetadata: obj.httpMetadata,
        body: bytes,
        async json() {
          return JSON.parse(new TextDecoder().decode(obj.bytes));
        },
      };
    },
    async list(opciones) {
      const prefijo = opciones?.prefix || "";
      return {
        objects: Object.keys(objetos)
          .filter((clave) => clave.startsWith(prefijo))
          .map((key) => ({ key })),
        truncated: false,
      };
    },
  };
}

const mp4 = new TextEncoder().encode("0123456789abcdef");
const guion = new TextEncoder().encode(
  JSON.stringify({
    id: "unidades-01-07",
    titulo: "Unidades 1–7",
    unidades: [1, 7],
    duracion_s: 165.6,
  }),
);

const FILA = {
  id: "vid-1",
  video: "unidades-01-07",
  orden: 1,
  tipo: "opcion_multiple",
  consigna: "¿Hola?",
  opciones: JSON.stringify(["hola", "chao"]),
  respuesta: JSON.stringify("hola"),
  tema: "saludos",
  explicacion: null,
  audio: null,
  pinyin: null,
  marca_s: 12,
};

function baseDeVideos({ conTabla = true } = {}) {
  return {
    VIDEOS: bucketFalso({
      "videos/unidades-01-07.mp4": {
        bytes: mp4,
        httpEtag: '"v1"',
        httpMetadata: { contentType: "video/mp4" },
      },
      "videos/unidades-01-07.json": {
        bytes: guion,
        httpEtag: '"j1"',
        httpMetadata: { contentType: "application/json" },
      },
      "videos/unidades-01-07.jpg": {
        bytes: new Uint8Array([1, 2, 3]),
        httpEtag: '"p1"',
        httpMetadata: { contentType: "image/jpeg" },
      },
      "videos/otro.txt": { bytes: new Uint8Array([1]), httpEtag: '"x"' },
    }),
    DB: {
      prepare(sql) {
        const stmt = {
          args: [],
          bind(...a) {
            stmt.args = a;
            return stmt;
          },
          async all() {
            if (!conTabla) throw new Error("no such table");
            if (sql.includes("COUNT(*)"))
              return { results: [{ video: "unidades-01-07", n: 12 }] };
            if (sql.includes("FROM ejercicios_video"))
              return {
                results: stmt.args[0] === "unidades-01-07" ? [FILA] : [],
              };
            return { results: [] };
          },
        };
        return stmt;
      },
    },
  };
}

function pedir(path, opciones, env = baseDeVideos()) {
  return responderVideos(new Request("https://x" + path, opciones), env, path);
}

describe("Dado un mp4 de 16 bytes en R2", () => {
  test("cuando el rango es bytes=0-3, entonces responde 206 con ese tramo", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07.mp4", {
      headers: { Range: "bytes=0-3" },
    });
    const cuerpo = new TextDecoder().decode(
      new Uint8Array(await respuesta.arrayBuffer()),
    );

    // Entonces
    assert.equal(respuesta.status, 206);
    assert.deepEqual(
      {
        rango: respuesta.headers.get("content-range"),
        acepta: respuesta.headers.get("accept-ranges"),
        tipo: respuesta.headers.get("content-type"),
        largo: respuesta.headers.get("content-length"),
        cache: respuesta.headers.get("cache-control"),
        cuerpo,
      },
      {
        rango: "bytes 0-3/16",
        acepta: "bytes",
        tipo: "video/mp4",
        largo: "4",
        cache: "public, max-age=3600",
        cuerpo: "0123",
      },
    );
  });

  test("cuando el rango queda abierto, entonces responde el resto del archivo", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07.mp4", {
      headers: { Range: "bytes=12-" },
    });
    const cuerpo = new TextDecoder().decode(
      new Uint8Array(await respuesta.arrayBuffer()),
    );

    // Entonces
    assert.equal(respuesta.status, 206);
    assert.equal(respuesta.headers.get("content-range"), "bytes 12-15/16");
    assert.equal(cuerpo, "cdef");
  });

  test("cuando el rango es un sufijo, entonces responde los últimos bytes", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07.mp4", {
      headers: { Range: "bytes=-4" },
    });
    const cuerpo = new TextDecoder().decode(
      new Uint8Array(await respuesta.arrayBuffer()),
    );

    // Entonces
    assert.equal(respuesta.status, 206);
    assert.equal(respuesta.headers.get("content-range"), "bytes 12-15/16");
    assert.equal(cuerpo, "cdef");
  });

  test("cuando el rango no entra, entonces responde 416", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07.mp4", {
      headers: { Range: "bytes=40-50" },
    });

    // Entonces
    assert.equal(respuesta.status, 416);
    assert.equal(respuesta.headers.get("content-range"), "bytes */16");
    assert.equal(await respuesta.text(), "");
  });

  test("cuando llegan dos rangos, entonces responde 416 y no arma un multipart", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07.mp4", {
      headers: { Range: "bytes=0-1,2-3" },
    });

    // Entonces
    assert.equal(respuesta.status, 416);
    assert.equal(respuesta.headers.get("content-range"), "bytes */16");
  });

  test("cuando If-None-Match trae el mismo ETag, entonces responde 304 sin cuerpo", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07.mp4", {
      headers: { "If-None-Match": '"v1"' },
    });

    // Entonces
    assert.equal(respuesta.status, 304);
    assert.equal(await respuesta.text(), "");
  });

  test("cuando el método es HEAD, entonces trae el largo y no el cuerpo", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07.mp4", {
      method: "HEAD",
    });

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(respuesta.headers.get("content-length"), "16");
    assert.equal(respuesta.headers.get("etag"), '"v1"');
    assert.equal(await respuesta.text(), "");
  });

  test("cuando no hay Range, entonces responde 200 con el archivo entero", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07.mp4");
    const cuerpo = new TextDecoder().decode(
      new Uint8Array(await respuesta.arrayBuffer()),
    );

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(respuesta.headers.get("content-length"), "16");
    assert.equal(cuerpo, "0123456789abcdef");
  });
});

describe("Dado un path que intenta salir del prefijo videos/", () => {
  test("cuando se pide, entonces responde 404 y no lee otra clave", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/%2e%2e%2fsecreto.mp4");

    // Entonces
    assert.equal(respuesta.status, 404);
    assert.deepEqual(await respuesta.json(), { error: "No encontrado" });
  });
});

describe("Dado el catálogo de videos", () => {
  test("cuando se lista, entonces salen el título, las unidades, la portada y la cantidad de ejercicios", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos");
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(respuesta.headers.get("cache-control"), "public, max-age=300");
    assert.deepEqual(cuerpo.videos, [
      {
        id: "unidades-01-07",
        titulo: "Unidades 1–7",
        unidades: [1, 7],
        duracion_s: 165.6,
        poster: "/videos/unidades-01-07.jpg",
        video: "/videos/unidades-01-07.mp4",
        ejercicios: 12,
      },
    ]);
  });

  test("cuando la tabla de ejercicios todavía no existe, entonces el catálogo responde con cero", async () => {
    // Dado
    const env = baseDeVideos({ conTabla: false });

    // Cuando
    const respuesta = await pedir("/videos", undefined, env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(cuerpo.videos[0].ejercicios, 0);
  });

  test("cuando se piden los ejercicios de un video, entonces vuelven ordenados y con la marca", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07/ejercicios");
    const cuerpo = await respuesta.json();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(cuerpo, {
      video: "unidades-01-07",
      ejercicios: [
        {
          id: "vid-1",
          video: "unidades-01-07",
          orden: 1,
          tipo: "opcion_multiple",
          consigna: "¿Hola?",
          opciones: ["hola", "chao"],
          respuesta: "hola",
          tema: "saludos",
          marca_s: 12,
        },
      ],
    });
  });

  test("cuando el método no es GET, entonces el catálogo responde 405", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos", { method: "POST" });

    // Entonces
    assert.equal(respuesta.status, 405);
    assert.deepEqual(await respuesta.json(), { error: "Método no permitido" });
  });

  test("cuando llega un preflight, entonces responde 204", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/unidades-01-07.mp4", {
      method: "OPTIONS",
    });

    // Entonces
    assert.equal(respuesta.status, 204);
    assert.equal(await respuesta.text(), "");
  });

  test("cuando falta el binding de R2, entonces el catálogo responde 500", async () => {
    // Dado
    const env = { ...baseDeVideos(), VIDEOS: undefined };

    // Cuando
    const respuesta = await pedir("/videos", undefined, env);

    // Entonces
    assert.equal(respuesta.status, 500);
    assert.deepEqual(await respuesta.json(), {
      error: "Falta el binding VIDEOS",
    });
  });
});

describe("Dado un nombre de archivo que no se puede decodificar", () => {
  test("cuando el path trae un escape a medias, entonces responde 404", async () => {
    // Dado
    // Cuando
    const respuesta = await pedir("/videos/%E0%A4");

    // Entonces
    assert.equal(respuesta.status, 404);
    assert.deepEqual(await respuesta.json(), { error: "No encontrado" });
  });
});

describe("Dado un JSON de video que no se puede leer", () => {
  test("cuando el catálogo lo encuentra, entonces lo saltea y sigue con el resto", async () => {
    // Dado
    const env = baseDeVideos();
    const pieza = (bytes, etag) => ({
      bytes,
      httpEtag: etag,
    });
    env.VIDEOS = bucketFalso({
      "videos/roto.json": pieza(new TextEncoder().encode("{"), '"malo"'),
      "videos/roto.mp4": pieza(new Uint8Array([0]), '"rm"'),
      "videos/roto.jpg": pieza(new Uint8Array([0]), '"rj"'),
      "videos/unidades-01-07.json": {
        bytes: guion,
        httpEtag: '"j1"',
        httpMetadata: { contentType: "application/json" },
      },
      "videos/unidades-01-07.mp4": pieza(mp4, '"v1"'),
      "videos/unidades-01-07.jpg": pieza(new Uint8Array([0]), '"p1"'),
    });

    // Cuando
    const respuesta = await pedir("/videos", undefined, env);
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(
      cuerpo.videos.map((v) => v.id),
      ["unidades-01-07"],
    );
  });
});
