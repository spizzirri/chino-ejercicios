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

function jsonRes(data) {
  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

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
            mapa.set(new URL(req.url).pathname, res.clone());
            return Promise.resolve();
          },
        });
      },
      match(req) {
        const clave = new URL(req.url).pathname;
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

function asentar() {
  return new Promise((resolver) => setTimeout(resolver, 20));
}

describe("Dado el service worker y GET /videos", () => {
  test("cuando hay red, entonces responde lo último y no la copia vieja", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => jsonRes({ videos: [{ id: "viejo" }] });
    await (
      await sw.disparar(new Request("https://chinito.test/videos"))
    ).arrayBuffer();
    await asentar();
    sw.estado.fetch = async () => jsonRes({ videos: [{ id: "nuevo" }] });

    // Cuando
    const segunda = await sw.disparar(
      new Request("https://chinito.test/videos"),
    );
    const cuerpo = await segunda.json();

    // Entonces
    assert.deepEqual(cuerpo, { videos: [{ id: "nuevo" }] });
  });

  test("cuando no hay red, entonces responde la copia guardada", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => jsonRes({ videos: [{ id: "guardado" }] });
    await (
      await sw.disparar(new Request("https://chinito.test/videos"))
    ).json();
    await asentar();
    sw.estado.fetch = async () => {
      throw new Error("offline");
    };

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/videos"),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(cuerpo, { videos: [{ id: "guardado" }] });
  });
});

describe("Dado un mp4 de videos", () => {
  test("cuando se pide, entonces va a la red y no se guarda", async () => {
    // Dado
    const sw = cargar();
    let pedidos = 0;
    sw.estado.fetch = async () => {
      pedidos += 1;
      return new Response("mp4", { status: 200 });
    };

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/videos/unidades-01-07.mp4"),
    );
    const cuerpo = await respuesta.text();
    await asentar();

    // Entonces
    assert.deepEqual(
      { cuerpo, pedidos, guardados: sw.puestos() },
      { cuerpo: "mp4", pedidos: 1, guardados: 0 },
    );
  });
});
