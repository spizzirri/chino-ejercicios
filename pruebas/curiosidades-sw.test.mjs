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
          match(req) {
            const clave =
              typeof req === "string" ? req : new URL(req.url).pathname;
            if (!mapa.has(clave)) return Promise.resolve(undefined);
            return Promise.resolve(mapa.get(clave).clone());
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

describe("Dado el service worker y GET /curiosidades", () => {
  test("cuando hay red, entonces responde lo último y no la copia vieja", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => jsonRes({ curiosidades: [{ id: "vieja" }] });
    await (
      await sw.disparar(new Request("https://chinito.test/curiosidades"))
    ).arrayBuffer();
    await asentar();
    sw.estado.fetch = async () => jsonRes({ curiosidades: [{ id: "nueva" }] });

    // Cuando
    const segunda = await sw.disparar(
      new Request("https://chinito.test/curiosidades"),
    );
    const cuerpo = await segunda.json();

    // Entonces
    assert.deepEqual(cuerpo, { curiosidades: [{ id: "nueva" }] });
  });

  test("cuando no hay red, entonces responde la copia guardada", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () =>
      jsonRes({ curiosidades: [{ id: "guardada" }] });
    await (
      await sw.disparar(new Request("https://chinito.test/curiosidades"))
    ).json();
    await asentar();
    sw.estado.fetch = async () => {
      throw new Error("offline");
    };

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/curiosidades"),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(cuerpo, { curiosidades: [{ id: "guardada" }] });
  });

  test("cuando no hay red ni copia, entonces el JSON de respaldo trae curiosidades vacías", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => {
      throw new Error("offline");
    };

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/curiosidades"),
    );
    const cuerpo = await respuesta.json();

    // Entonces
    assert.deepEqual(cuerpo.curiosidades, []);
    assert.equal(cuerpo.offline, true);
  });
});

describe("Dado una imagen de curiosidades", () => {
  test("cuando hay red, entonces responde lo último y guarda la copia", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => new Response("vieja", { status: 200 });
    await (
      await sw.disparar(
        new Request("https://chinito.test/curiosidades/imagenes/001.jpg"),
      )
    ).arrayBuffer();
    await asentar();
    sw.estado.fetch = async () => new Response("nueva", { status: 200 });

    // Cuando
    const segunda = await sw.disparar(
      new Request("https://chinito.test/curiosidades/imagenes/001.jpg"),
    );
    const cuerpo = await segunda.text();
    await asentar();

    // Entonces
    assert.equal(cuerpo, "nueva");
    assert.equal(sw.puestos() >= 1, true);
  });

  test("cuando no hay red, entonces responde la imagen guardada", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => new Response("guardada", { status: 200 });
    await (
      await sw.disparar(
        new Request("https://chinito.test/curiosidades/imagenes/001.jpg"),
      )
    ).text();
    await asentar();
    sw.estado.fetch = async () => {
      throw new Error("offline");
    };

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/curiosidades/imagenes/001.jpg"),
    );
    const cuerpo = await respuesta.text();

    // Entonces
    assert.equal(cuerpo, "guardada");
  });

  test("cuando la imagen responde 404, entonces no se guarda", async () => {
    // Dado
    const sw = cargar();
    sw.estado.fetch = async () => new Response("no", { status: 404 });

    // Cuando
    const respuesta = await sw.disparar(
      new Request("https://chinito.test/curiosidades/imagenes/no.jpg"),
    );
    await asentar();

    // Entonces
    assert.equal(respuesta.status, 404);
    assert.equal(sw.puestos(), 0);
  });
});
