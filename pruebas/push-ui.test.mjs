import { register } from "node:module";

register("./cargar-web.mjs", import.meta.url);

const { JSDOM } = await import("jsdom");
const assert = (await import("node:assert/strict")).default;
const { describe, test } = await import("node:test");

const P256 =
  "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4";
const AUTH = "BTBZMqHH6r4Tts7J_aSIgg";
const ENDPOINT = "https://push.example.net/abc";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "https://chinito.test/#/videos",
});
const w = dom.window;
globalThis.window = w;
globalThis.document = w.document;
globalThis.HTMLElement = w.HTMLElement;
globalThis.Event = w.Event;
Object.defineProperty(w, "isSecureContext", {
  configurable: true,
  value: true,
});

const { montarAvisos } =
  await import("../web/js/funcionalidades/videos/avisos.js");
const { montarLista } =
  await import("../web/js/funcionalidades/videos/lista.js");

function asentar() {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

function instalarSoporte({
  permiso = "default",
  suscrito = false,
  alta = 200,
} = {}) {
  const llamadas = { permiso: 0, subscribe: 0, unsubscribe: 0, opciones: null };
  const pedidos = [];
  let actual = suscrito
    ? {
        endpoint: ENDPOINT,
        toJSON() {
          return { endpoint: ENDPOINT, keys: { p256dh: P256, auth: AUTH } };
        },
        async unsubscribe() {
          llamadas.unsubscribe++;
          actual = null;
          return true;
        },
      }
    : null;
  const registro = {
    pushManager: {
      async getSubscription() {
        return actual;
      },
      async subscribe(opciones) {
        llamadas.subscribe++;
        llamadas.opciones = {
          userVisibleOnly: opciones.userVisibleOnly,
          largo: opciones.applicationServerKey.length,
          primero: opciones.applicationServerKey[0],
        };
        actual = {
          endpoint: ENDPOINT,
          toJSON() {
            return { endpoint: ENDPOINT, keys: { p256dh: P256, auth: AUTH } };
          },
          async unsubscribe() {
            llamadas.unsubscribe++;
            actual = null;
            return true;
          },
        };
        return actual;
      },
    },
  };
  const serviceWorker = {
    async getRegistration() {
      return registro;
    },
    async register() {
      return registro;
    },
    ready: Promise.resolve(registro),
  };
  Object.defineProperty(w.navigator, "serviceWorker", {
    configurable: true,
    value: serviceWorker,
  });
  w.PushManager = function PushManager() {};
  w.Notification = {
    permission: permiso,
    async requestPermission() {
      llamadas.permiso++;
      if (permiso === "denied") return "denied";
      w.Notification.permission = "granted";
      return "granted";
    },
  };
  globalThis.fetch = async (url, init) => {
    const destino = String(url);
    pedidos.push({
      url: destino,
      method: init && init.method ? init.method : "GET",
      body: init && init.body ? JSON.parse(init.body) : null,
    });
    if (destino.endsWith("/push/clave")) {
      return new Response(JSON.stringify({ clave: P256 }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (destino.endsWith("/videos")) {
      return new Response(JSON.stringify({ videos: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: alta,
      headers: { "Content-Type": "application/json" },
    });
  };
  return { llamadas, pedidos };
}

describe("Dado la lista de videos sin Push", () => {
  test("cuando se muestra, entonces la campana dice que el navegador no puede avisar", async () => {
    // Dado
    delete w.PushManager;
    delete w.Notification;
    globalThis.fetch = async () =>
      new Response(JSON.stringify({ videos: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    const cont = document.createElement("div");

    // Cuando
    await montarLista(cont, { vigente: () => true });

    // Entonces
    const boton = cont.querySelector(".aviso-video");
    assert.equal(boton.disabled, true);
    assert.equal(boton.tagName, "BUTTON");
    assert.equal(
      boton.getAttribute("aria-label"),
      "Tu navegador no puede avisar de videos nuevos",
    );
    assert.equal(
      cont.querySelector(".aviso-estado").textContent,
      "Este navegador no puede recibir avisos.",
    );
  });
});

describe("Dado un navegador que puede recibir avisos", () => {
  test("cuando el permiso está denegado, entonces el botón no lo vuelve a pedir", async () => {
    // Dado
    const { llamadas } = instalarSoporte({ permiso: "denied" });
    const avisos = montarAvisos();

    // Cuando
    await avisos.listo;
    avisos.elemento.querySelector("button").click();
    await asentar();

    // Entonces
    const boton = avisos.elemento.querySelector("button");
    assert.equal(boton.disabled, true);
    assert.equal(
      boton.getAttribute("aria-label"),
      "Los avisos están bloqueados",
    );
    assert.equal(
      avisos.elemento.querySelector(".aviso-estado").textContent,
      "Los avisos están bloqueados en el navegador.",
    );
    assert.equal(llamadas.permiso, 0);
  });

  test("cuando se toca la campana y se acepta, entonces se suscribe y no pidió permiso al cargar", async () => {
    // Dado
    const { llamadas, pedidos } = instalarSoporte();
    const avisos = montarAvisos();
    await avisos.listo;
    const antes = llamadas.permiso;

    // Cuando
    avisos.elemento.querySelector("button").click();
    await asentar();
    await asentar();

    // Entonces
    assert.equal(antes, 0);
    assert.equal(llamadas.permiso, 1);
    assert.deepEqual(llamadas.opciones, {
      userVisibleOnly: true,
      largo: 65,
      primero: 4,
    });
    assert.deepEqual(
      pedidos.filter((p) => p.method === "POST"),
      [
        {
          url: "/push/suscribir",
          method: "POST",
          body: { endpoint: ENDPOINT, keys: { p256dh: P256, auth: AUTH } },
        },
      ],
    );
    const boton = avisos.elemento.querySelector("button");
    assert.equal(boton.getAttribute("aria-pressed"), "true");
    assert.equal(
      boton.getAttribute("aria-label"),
      "Dejar de avisar de videos nuevos",
    );
    assert.equal(
      avisos.elemento.querySelector(".aviso-estado").textContent,
      "Te avisamos cuando haya un video nuevo.",
    );
  });

  test("cuando el alta falla, entonces se da de baja en el dispositivo y se puede reintentar", async () => {
    // Dado
    const { llamadas } = instalarSoporte({ alta: 500 });
    const avisos = montarAvisos();
    await avisos.listo;

    // Cuando
    avisos.elemento.querySelector("button").click();
    await asentar();
    await asentar();

    // Entonces
    assert.equal(llamadas.unsubscribe, 1);
    const boton = avisos.elemento.querySelector("button");
    assert.equal(boton.getAttribute("aria-pressed"), "false");
    assert.equal(
      avisos.elemento.querySelector(".aviso-estado").textContent,
      "No pude activar los avisos. Probá de nuevo.",
    );
  });

  test("cuando los avisos están activos y se toca, entonces se desuscribe", async () => {
    // Dado
    const { llamadas, pedidos } = instalarSoporte({
      permiso: "granted",
      suscrito: true,
    });
    const avisos = montarAvisos();
    await avisos.listo;

    // Cuando
    avisos.elemento.querySelector("button").click();
    await asentar();
    await asentar();

    // Entonces
    assert.equal(llamadas.permiso, 0);
    assert.equal(llamadas.unsubscribe, 1);
    assert.deepEqual(
      pedidos.filter((p) => p.method === "POST"),
      [
        {
          url: "/push/desuscribir",
          method: "POST",
          body: { endpoint: ENDPOINT },
        },
      ],
    );
    const boton = avisos.elemento.querySelector("button");
    assert.equal(boton.getAttribute("aria-pressed"), "false");
    assert.equal(boton.getAttribute("aria-label"), "Avisarme de videos nuevos");
  });
});
