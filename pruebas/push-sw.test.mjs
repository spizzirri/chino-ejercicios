import assert from "node:assert/strict";
import fs from "node:fs";
import { describe, test } from "node:test";
import vm from "node:vm";

function cargarSw() {
  const listeners = {};
  const contexto = vm.createContext({ URL, Request, Response, console });
  contexto.self = contexto;
  contexto.location = { origin: "https://chinito.test" };
  contexto.caches = {
    open() {
      return Promise.resolve({
        addAll() {
          return Promise.resolve();
        },
        put() {},
        match() {
          return Promise.resolve(undefined);
        },
      });
    },
    keys() {
      return Promise.resolve([]);
    },
    match() {
      return Promise.resolve(undefined);
    },
    delete() {
      return Promise.resolve(true);
    },
  };
  contexto.clients = {
    claim() {
      return Promise.resolve();
    },
    matchAll() {
      return Promise.resolve([]);
    },
    openWindow() {
      return Promise.resolve();
    },
  };
  contexto.registration = {
    showNotification() {
      return Promise.resolve();
    },
  };
  contexto.skipWaiting = () => {};
  contexto.addEventListener = (tipo, fn) => {
    listeners[tipo] = fn;
  };
  vm.runInContext(
    fs.readFileSync(new URL("../web/sw.js", import.meta.url), "utf8"),
    contexto,
    {
      filename: "sw.js",
    },
  );
  return { listeners, contexto };
}

async function disparar(fn, evento) {
  const esperas = [];
  evento.waitUntil = (promesa) => esperas.push(promesa);
  fn(evento);
  await Promise.all(esperas);
}

const AVISO = {
  body: "Hay un video nuevo para mirar.",
  icon: "/icons/icon-192.png",
  badge: "/icons/icon-192.png",
  tag: "unidades-08-15",
  data: { url: "/#/videos/unidades-08-15" },
};

describe("Dado el service worker", () => {
  test("cuando llega un push con el video, entonces muestra título, ícono y tag", async () => {
    // Dado
    const { listeners, contexto } = cargarSw();
    const mostrados = [];
    contexto.registration.showNotification = (titulo, opciones) => {
      mostrados.push({ titulo, opciones });
      return Promise.resolve();
    };

    // Cuando
    await disparar(listeners.push, {
      data: {
        json: () => ({
          titulo: "Unidades 8–15",
          id: "unidades-08-15",
          url: "/#/videos/unidades-08-15",
        }),
      },
    });

    // Entonces
    assert.deepEqual(JSON.parse(JSON.stringify(mostrados)), [
      { titulo: "Unidades 8–15", opciones: AVISO },
    ]);
  });

  test("cuando el push no trae datos, entonces el aviso es genérico", async () => {
    // Dado
    const { listeners, contexto } = cargarSw();
    const mostrados = [];
    contexto.registration.showNotification = (titulo, opciones) => {
      mostrados.push({ titulo, opciones });
      return Promise.resolve();
    };

    // Cuando
    await disparar(listeners.push, { data: null });

    // Entonces
    assert.deepEqual(JSON.parse(JSON.stringify(mostrados)), [
      {
        titulo: "Video nuevo",
        opciones: {
          ...AVISO,
          tag: "video",
          data: { url: "/#/videos" },
        },
      },
    ]);
  });

  test("cuando se toca la notificación y hay una ventana, entonces la enfoca en ese video", async () => {
    // Dado
    const { listeners, contexto } = cargarSw();
    const hecho = {
      navegadas: [],
      enfocadas: [],
      abiertas: [],
      cerrada: false,
    };
    contexto.clients.matchAll = async () => [
      {
        url: "https://otro.test/",
        focus() {
          hecho.enfocadas.push("otro");
          return Promise.resolve();
        },
        navigate(url) {
          hecho.navegadas.push("otro:" + url);
          return Promise.resolve();
        },
      },
      {
        url: "https://chinito.test/#/",
        focus() {
          hecho.enfocadas.push("este");
          return Promise.resolve();
        },
        navigate(url) {
          hecho.navegadas.push(url);
          return Promise.resolve();
        },
      },
    ];
    contexto.clients.openWindow = async (url) => {
      hecho.abiertas.push(url);
    };

    // Cuando
    await disparar(listeners.notificationclick, {
      notification: {
        data: { url: "/#/videos/unidades-08-15" },
        close() {
          hecho.cerrada = true;
        },
      },
    });

    // Entonces
    assert.deepEqual(hecho, {
      navegadas: ["https://chinito.test/#/videos/unidades-08-15"],
      enfocadas: ["este"],
      abiertas: [],
      cerrada: true,
    });
  });

  test("cuando se toca y no hay ventana, entonces abre el video", async () => {
    // Dado
    const { listeners, contexto } = cargarSw();
    const abiertas = [];
    contexto.clients.matchAll = async () => [];
    contexto.clients.openWindow = async (url) => {
      abiertas.push(url);
    };
    let cerrada = false;

    // Cuando
    await disparar(listeners.notificationclick, {
      notification: {
        data: { url: "/#/videos/unidades-08-15" },
        close() {
          cerrada = true;
        },
      },
    });

    // Entonces
    assert.equal(cerrada, true);
    assert.deepEqual(abiertas, [
      "https://chinito.test/#/videos/unidades-08-15",
    ]);
  });
});
