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

describe("Dado el service worker y GET /progreso", () => {
  test("cuando hay red, entonces pide siempre lo último y no guarda la copia", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () =>
      jsonRes({ progreso: { unidades: { validadas: [1] } } });

    // Cuando
    const primera = await sw.disparar(
      new Request("https://chinito.test/progreso"),
    );
    const cuerpo = await primera.json();

    // Entonces
    assert.deepEqual(cuerpo, { progreso: { unidades: { validadas: [1] } } });
    assert.equal(sw.puestos(), 0);
  });

  test("cuando no hay red, entonces no sirve una copia vieja como si fuera actual", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => {
      throw new Error("offline");
    };

    // Cuando
    let fallo = false;
    try {
      await sw.disparar(new Request("https://chinito.test/progreso"));
    } catch {
      fallo = true;
    }

    // Entonces
    assert.equal(fallo, true);
    assert.equal(sw.puestos(), 0);
  });
});
