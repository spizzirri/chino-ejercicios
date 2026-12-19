import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const swRuta = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "../web/sw.js",
);

function cargar() {
  const cajas = new Map();
  let puestos = 0;
  const listeners = {};
  const estado = {
    fetch: async () => {
      throw new Error("sin red de prueba");
    },
  };
  const contexto = {
    URL,
    Response,
    Request,
    Headers,
    Promise,
    console,
    location: { origin: "https://chinito.test" },
    fetch: (...args) => estado.fetch(...args),
    caches: {
      open(nombre) {
        if (!cajas.has(nombre)) cajas.set(nombre, new Map());
        const mapa = cajas.get(nombre);
        return Promise.resolve({
          put(req, res) {
            puestos += 1;
            const clave =
              typeof req === "string" ? req : new URL(req.url).pathname;
            mapa.set(clave, res.clone());
            return Promise.resolve();
          },
          match(req) {
            const clave =
              typeof req === "string" ? req : new URL(req.url).pathname;
            if (!mapa.has(clave)) return Promise.resolve(undefined);
            return Promise.resolve(mapa.get(clave).clone());
          },
        });
      },
      match(req) {
        const clave = typeof req === "string" ? req : new URL(req.url).pathname;
        for (const mapa of cajas.values()) {
          if (mapa.has(clave)) return Promise.resolve(mapa.get(clave).clone());
        }
        return Promise.resolve(undefined);
      },
      keys() {
        return Promise.resolve([...cajas.keys()]);
      },
      delete(nombre) {
        cajas.delete(nombre);
        return Promise.resolve(true);
      },
    },
  };
  contexto.self = {
    addEventListener(tipo, fn) {
      if (!listeners[tipo]) listeners[tipo] = [];
      listeners[tipo].push(fn);
    },
    skipWaiting() {
      return Promise.resolve();
    },
    clients: { claim: () => Promise.resolve() },
  };
  vm.createContext(contexto);
  vm.runInContext(fs.readFileSync(swRuta, "utf8"), contexto, {
    filename: "sw.js",
  });
  return {
    estado,
    puestos: () => puestos,
    disparar(request) {
      let promesa;
      const evento = {
        request,
        respondWith(p) {
          promesa = p;
        },
      };
      for (const fn of listeners.fetch || []) fn(evento);
      return promesa;
    },
  };
}

function mp3(cuerpo = "ABCDEFGH") {
  return new Response(cuerpo, {
    status: 200,
    headers: { "Content-Type": "audio/mpeg" },
  });
}

describe("Dado un mp3 de audio en el service worker", () => {
  test("cuando se pide dos veces sin Range, entonces la segunda sale de la caché", async () => {
    // Dado
    const sw = cargar();
    let pedidos = 0;
    sw.estado.fetch = async () => {
      pedidos += 1;
      return mp3();
    };
    await (
      await sw.disparar(
        new Request("https://chinito.test/audio/caracteres/4eba.mp3"),
      )
    ).text();

    // Cuando
    const segunda = await sw.disparar(
      new Request("https://chinito.test/audio/caracteres/4eba.mp3"),
    );
    const cuerpo = await segunda.text();

    // Entonces
    assert.equal(cuerpo, "ABCDEFGH");
    assert.equal(pedidos, 1);
    assert.equal(sw.puestos(), 1);
  });

  test("cuando el audio pide un rango, entonces responde 206 con ese tramo", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => mp3();
    await (
      await sw.disparar(
        new Request("https://chinito.test/audio/caracteres/4eba.mp3"),
      )
    ).text();

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/audio/caracteres/4eba.mp3", {
        headers: { Range: "bytes=2-5" },
      }),
    );
    const cuerpo = await respuesta.text();

    // Entonces
    assert.equal(respuesta.status, 206);
    assert.equal(respuesta.headers.get("Content-Range"), "bytes 2-5/8");
    assert.equal(cuerpo, "CDEF");
  });

  test("cuando el rango pide desde un inicio hasta el final, entonces entrega el resto", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => mp3();

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/audio/caracteres/4eba.mp3", {
        headers: { Range: "bytes=6-" },
      }),
    );
    const cuerpo = await respuesta.text();

    // Entonces
    assert.equal(respuesta.status, 206);
    assert.equal(cuerpo, "GH");
  });

  test("cuando el rango es un sufijo, entonces entrega los últimos bytes", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => mp3();

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/audio/caracteres/4eba.mp3", {
        headers: { Range: "bytes=-3" },
      }),
    );
    const cuerpo = await respuesta.text();

    // Entonces
    assert.equal(respuesta.status, 206);
    assert.equal(respuesta.headers.get("Content-Range"), "bytes 5-7/8");
    assert.equal(cuerpo, "FGH");
  });

  test("cuando el rango no entra, entonces responde 416", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => mp3();

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/audio/caracteres/4eba.mp3", {
        headers: { Range: "bytes=20-30" },
      }),
    );

    // Entonces
    assert.equal(respuesta.status, 416);
    assert.equal(respuesta.headers.get("Content-Range"), "bytes */8");
  });

  test("cuando el Range no es un tramo simple, entonces entrega el archivo entero", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => mp3();

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/audio/caracteres/4eba.mp3", {
        headers: { Range: "bytes=0-1,2-3" },
      }),
    );
    const cuerpo = await respuesta.text();

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.equal(cuerpo, "ABCDEFGH");
  });

  test("cuando no hay red y el mp3 ya estaba guardado, entonces igual se puede repetir", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => mp3("XYZ");
    await (
      await sw.disparar(
        new Request("https://chinito.test/audio/caracteres/4eba.mp3"),
      )
    ).text();
    sw.estado.fetch = async () => {
      throw new Error("offline");
    };

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/audio/caracteres/4eba.mp3"),
    );
    const cuerpo = await respuesta.text();

    // Entonces
    assert.equal(cuerpo, "XYZ");
  });
});
