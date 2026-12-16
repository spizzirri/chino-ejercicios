// Dado-Cuando-Entonces: el rango HTTP y el servicio de objetos de R2.
import assert from "node:assert/strict";
import test from "node:test";
import { etagCoincide, parsearRango, tipoPorClave } from "../worker/src/rango.mjs";
import { claveDeArchivo, fichaPublica, responderVideos } from "../worker/src/videos.mjs";

test("Dado un Range bytes=0-4 sobre 10 bytes, cuando se parsea, entonces el tramo es 0-4", () => {
  assert.deepEqual(parsearRango("bytes=0-4", 10), { tipo: "parcial", inicio: 0, fin: 4 });
});

test("Dado un Range abierto y un sufijo, cuando se parsean, entonces se recortan al tamaño", () => {
  assert.deepEqual(parsearRango("bytes=8-", 10), { tipo: "parcial", inicio: 8, fin: 9 });
  assert.deepEqual(parsearRango("bytes=-3", 10), { tipo: "parcial", inicio: 7, fin: 9 });
  assert.deepEqual(parsearRango("bytes=0-99", 10), { tipo: "parcial", inicio: 0, fin: 9 });
  assert.deepEqual(parsearRango("bytes=-500", 10), { tipo: "parcial", inicio: 0, fin: 9 });
});

test("Dado un rango que no entra, cuando se parsea, entonces es inválido", () => {
  assert.equal(parsearRango("bytes=10-20", 10).tipo, "invalido");
  assert.equal(parsearRango("bytes=5-3", 10).tipo, "invalido");
  assert.equal(parsearRango("bytes=-0", 10).tipo, "invalido");
  assert.equal(parsearRango("bytes=-", 10).tipo, "invalido");
  assert.equal(parsearRango("bytes=0-0", 0).tipo, "invalido");
});

test("Dado varios rangos o otra unidad, cuando se parsea, entonces no se finge un multipart", () => {
  assert.equal(parsearRango("bytes=0-1,2-3", 10).tipo, "multiple");
  assert.equal(parsearRango("items=0-1", 10).tipo, "completo");
  assert.equal(parsearRango(null, 10).tipo, "completo");
});

test("Dado un If-None-Match, cuando coincide el ETag, entonces es la misma versión", () => {
  assert.equal(etagCoincide('"abc"', '"abc"'), true);
  assert.equal(etagCoincide('W/"abc"', '"abc"'), true);
  assert.equal(etagCoincide('"zzz", "abc"', '"abc"'), true);
  assert.equal(etagCoincide("*", '"abc"'), true);
  assert.equal(etagCoincide('"otro"', '"abc"'), false);
  assert.equal(etagCoincide("", '"abc"'), false);
});

test("Dado el nombre de un objeto, cuando no trae httpMetadata, entonces el tipo sale de la extensión", () => {
  assert.equal(tipoPorClave("videos/unidades-01-07.mp4"), "video/mp4");
  assert.equal(tipoPorClave("videos/unidades-01-07.json"), "application/json; charset=utf-8");
  assert.equal(tipoPorClave("videos/unidades-01-07.jpg"), "image/jpeg");
});

test("Dado un path, cuando intenta salir del prefijo videos/, entonces no hay clave", () => {
  assert.equal(claveDeArchivo("/videos/unidades-01-07.mp4"), "videos/unidades-01-07.mp4");
  assert.equal(claveDeArchivo("/videos/../secreto.mp4"), null);
  assert.equal(claveDeArchivo("/videos/%2e%2e%2fsecreto.mp4"), null);
  assert.equal(claveDeArchivo("/videos/otros/archivo.mp4"), null);
  assert.equal(claveDeArchivo("/videos/unidades-01-07"), null);
});

test("Dado un JSON de video, cuando se publica, entonces las URLs quedan adentro de /videos", () => {
  const ficha = fichaPublica({
    id: "unidades-01-07",
    titulo: "Unidades 1–7",
    unidades: [1, 7],
    duracion_s: 165.6,
    video: "../secreto.mp4",
    poster: "https://ejemplo.invalid/x.jpg",
  });
  assert.equal(ficha.video, "/videos/unidades-01-07.mp4");
  assert.equal(ficha.poster, "/videos/unidades-01-07.jpg");
  assert.deepEqual(ficha.unidades, [1, 7]);
});

function bucketFalso(objetos) {
  return {
    async head(clave) {
      const obj = objetos[clave];
      return obj ? { size: obj.bytes.length, httpEtag: obj.httpEtag, httpMetadata: obj.httpMetadata, etag: obj.etag } : null;
    },
    async get(clave, opts) {
      const obj = objetos[clave];
      if (!obj) return null;
      let bytes = obj.bytes;
      if (opts?.range) {
        const offset = opts.range.offset || 0;
        const fin = opts.range.length == null ? bytes.length : offset + opts.range.length;
        bytes = bytes.subarray(offset, fin);
      }
      return {
        size: bytes.length,
        httpEtag: obj.httpEtag,
        httpMetadata: obj.httpMetadata,
        body: bytes,
        async json() { return JSON.parse(new TextDecoder().decode(obj.bytes)); },
      };
    },
    async list() {
      return {
        objects: Object.keys(objetos).filter((clave) => clave.startsWith("videos/")).map((key) => ({ key })),
        truncated: false,
      };
    },
  };
}

const mp4 = new TextEncoder().encode("0123456789abcdef");
const guion = new TextEncoder().encode(JSON.stringify({
  id: "unidades-01-07",
  titulo: "Unidades 1–7",
  unidades: [1, 7],
  duracion_s: 165.6,
}));

function envBase(extra = {}) {
  return {
    VIDEOS: bucketFalso({
      "videos/unidades-01-07.mp4": { bytes: mp4, httpEtag: '"v1"', httpMetadata: { contentType: "video/mp4" } },
      "videos/unidades-01-07.json": { bytes: guion, httpEtag: '"j1"', httpMetadata: { contentType: "application/json" } },
      "videos/otro.txt": { bytes: new Uint8Array([1]), httpEtag: '"x"' },
    }),
    DB: {
      prepare() {
        const stmt = { all: async () => ({ results: [{ video: "unidades-01-07", n: 12 }] }) };
        stmt.bind = () => stmt;
        return stmt;
      },
    },
    ...extra,
  };
}

test("Dado un Range válido, cuando se pide el mp4, entonces responde 206 con Content-Range", async () => {
  const res = await responderVideos(
    new Request("https://x/videos/unidades-01-07.mp4", { headers: { Range: "bytes=0-3" } }),
    envBase(),
    "/videos/unidades-01-07.mp4",
  );
  assert.equal(res.status, 206);
  assert.equal(res.headers.get("content-range"), "bytes 0-3/16");
  assert.equal(res.headers.get("accept-ranges"), "bytes");
  assert.equal(res.headers.get("content-type"), "video/mp4");
  assert.equal(res.headers.get("content-length"), "4");
  assert.equal(new TextDecoder().decode(new Uint8Array(await res.arrayBuffer())), "0123");
});

test("Dado un rango inválido, cuando se pide el mp4, entonces responde 416", async () => {
  const res = await responderVideos(
    new Request("https://x/videos/unidades-01-07.mp4", { headers: { Range: "bytes=40-50" } }),
    envBase(),
    "/videos/unidades-01-07.mp4",
  );
  assert.equal(res.status, 416);
  assert.equal(res.headers.get("content-range"), "bytes */16");
});

test("Dado el mismo ETag, cuando llega If-None-Match, entonces responde 304", async () => {
  const res = await responderVideos(
    new Request("https://x/videos/unidades-01-07.mp4", { headers: { "If-None-Match": '"v1"' } }),
    envBase(),
    "/videos/unidades-01-07.mp4",
  );
  assert.equal(res.status, 304);
  assert.equal(await res.text(), "");
});

test("Dado un HEAD, cuando el objeto existe, entonces trae el largo y no el cuerpo", async () => {
  const res = await responderVideos(new Request("https://x/videos/unidades-01-07.mp4", { method: "HEAD" }), envBase(), "/videos/unidades-01-07.mp4");
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-length"), "16");
  assert.equal(res.headers.get("etag"), '"v1"');
  assert.equal(await res.text(), "");
});

test("Dado un path que se escapa, cuando se pide, entonces no se lee otra clave", async () => {
  const res = await responderVideos(new Request("https://x/videos/%2e%2e%2fsecreto.mp4"), envBase(), "/videos/%2e%2e%2fsecreto.mp4");
  assert.equal(res.status, 404);
});

test("Dado el catálogo, cuando se lista, entonces salen el título, las unidades y la portada", async () => {
  const res = await responderVideos(new Request("https://x/videos"), envBase(), "/videos");
  assert.equal(res.status, 200);
  const cuerpo = await res.json();
  assert.equal(cuerpo.videos.length, 1);
  assert.equal(cuerpo.videos[0].id, "unidades-01-07");
  assert.equal(cuerpo.videos[0].poster, "/videos/unidades-01-07.jpg");
  assert.equal(cuerpo.videos[0].ejercicios, 12);
});
