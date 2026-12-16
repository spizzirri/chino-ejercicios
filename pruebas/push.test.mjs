import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { describe, test } from "node:test";
import worker from "../worker/src/index.js";
import {
  planificarNovedades,
  revisarVideosNuevos,
} from "../worker/src/novedades.mjs";
import {
  base64urlABytes,
  bytesABase64url,
  cifrarAes128gcm,
  derivarClaves,
  firmarJwt,
} from "../worker/src/push-cripto.mjs";
import { validarBaja, validarSuscripcion } from "../worker/src/push.mjs";
import { listarVideosCompletos } from "../worker/src/novedades.mjs";

const PUBLICA =
  "BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8";
const PRIVADA = "yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw";
const P256 =
  "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4";
const AUTH = "BTBZMqHH6r4Tts7J_aSIgg";
const SAL = "DGv6ra1nlYgDCS1FRnbzlw";
const SUBJECT = "https://chino-ejercicios.spizzirri.workers.dev";
const ENDPOINT = "https://push.example.net/push/abc";
const ENERO = "2026-01-01";
const FEBRERO = "2026-02-01";
const MARZO = "2026-03-01";
const CUERPO_RFC =
  "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN";

const VIEJO = { id: "unidades-01-07", fecha: ENERO, titulo: "Viejas" };
const MEDIO = { id: "unidades-08-15", fecha: FEBRERO, titulo: "Nuevas" };
const NUEVO = { id: "unidades-16-20", fecha: MARZO, titulo: "Últimas" };

function baseD1(db) {
  function aplicar(sql, args) {
    if (sql.startsWith("INSERT INTO push_suscripciones")) {
      const [endpoint, p256dh, auth] = args;
      const row = { endpoint, p256dh, auth };
      const i = db.suscripciones.findIndex((s) => s.endpoint === endpoint);
      if (i >= 0) db.suscripciones[i] = row;
      else db.suscripciones.push(row);
      return;
    }
    if (sql.startsWith("DELETE FROM push_suscripciones")) {
      db.suscripciones = db.suscripciones.filter((s) => s.endpoint !== args[0]);
      return;
    }
    if (sql.startsWith("INSERT INTO push_estado"))
      db.estado = { video_id: args[0], fecha: args[1] };
  }
  function consultar(sql) {
    if (sql.startsWith("SELECT endpoint, p256dh, auth"))
      return db.suscripciones.map((s) => ({ ...s }));
    if (sql.startsWith("SELECT video_id, fecha"))
      return db.estado ? [{ ...db.estado }] : [];
    return [];
  }
  return {
    prepare(sql) {
      const stmt = {
        args: [],
        bind(...args) {
          stmt.args = args;
          return stmt;
        },
        async run() {
          aplicar(sql, stmt.args);
          return { success: true };
        },
        async all() {
          return { results: consultar(sql) };
        },
        async first() {
          return consultar(sql)[0] || null;
        },
      };
      return stmt;
    },
  };
}

function bucketDe(objetos) {
  return {
    async get(clave) {
      const obj = objetos[clave];
      if (!obj) return null;
      return {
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
          .map((key) => ({ key, uploaded: objetos[key].uploaded })),
        truncated: false,
      };
    },
  };
}

function trio(id, titulo, subidas) {
  const doc = new TextEncoder().encode(
    JSON.stringify({ id, titulo, unidades: [1, 7], duracion_s: 10 }),
  );
  const fechas = {
    json: subidas.json || subidas,
    mp4: subidas.mp4 || subidas,
    jpg: subidas.jpg || subidas,
  };
  return {
    [`videos/${id}.json`]: { bytes: doc, uploaded: new Date(fechas.json) },
    [`videos/${id}.mp4`]: {
      bytes: new TextEncoder().encode("mp4"),
      uploaded: new Date(fechas.mp4),
    },
    [`videos/${id}.jpg`]: {
      bytes: new TextEncoder().encode("jpg"),
      uploaded: new Date(fechas.jpg),
    },
  };
}

function ficha(id, titulo, fecha) {
  return {
    id,
    titulo,
    unidades: [1, 7],
    duracion_s: 10,
    poster: "/videos/" + id + ".jpg",
    video: "/videos/" + id + ".mp4",
    fecha,
  };
}

function suscripcion(endpoint = ENDPOINT) {
  return { endpoint, p256dh: P256, auth: AUTH };
}

function crearEntorno({
  suscripciones = [],
  estado = null,
  objetos = {},
} = {}) {
  const db = {
    suscripciones: suscripciones.map((s) => ({ ...s })),
    estado: estado ? { ...estado } : null,
  };
  return {
    db,
    env: {
      API_TOKEN: "prueba-local",
      VAPID_PUBLIC_KEY: PUBLICA,
      VAPID_PRIVATE_KEY: PRIVADA,
      VAPID_SUBJECT: SUBJECT,
      DB: baseD1(db),
      VIDEOS: bucketDe(objetos),
    },
  };
}

function pedir(env, path, { method = "GET", body, headers = {} } = {}) {
  const init = { method, headers: { ...headers } };
  if (body !== undefined) {
    init.body = typeof body === "string" ? body : JSON.stringify(body);
    if (!init.headers["content-type"])
      init.headers["content-type"] = "application/json";
  }
  return worker.fetch(new Request("https://chinito.test" + path, init), env);
}

const SUSCRIPCIONES = [
  {
    nombre: "nulo",
    dato: null,
    detalles: ["la suscripción debe ser un objeto"],
  },
  {
    nombre: "una lista",
    dato: [],
    detalles: ["la suscripción debe ser un objeto"],
  },
  {
    nombre: "endpoint http",
    dato: {
      endpoint: "http://push.example.net/abc",
      keys: { p256dh: P256, auth: AUTH },
    },
    detalles: ["endpoint debe ser una URL https de hasta 2000 caracteres"],
  },
  {
    nombre: "endpoint con usuario",
    dato: {
      endpoint: "https://user:pass@push.example.net/abc",
      keys: { p256dh: P256, auth: AUTH },
    },
    detalles: ["endpoint debe ser una URL https de hasta 2000 caracteres"],
  },
  {
    nombre: "endpoint larguísimo",
    dato: {
      endpoint: "https://push.example.net/" + "a".repeat(2000),
      keys: { p256dh: P256, auth: AUTH },
    },
    detalles: ["endpoint debe ser una URL https de hasta 2000 caracteres"],
  },
  {
    nombre: "sin claves",
    dato: { endpoint: ENDPOINT },
    detalles: [
      "keys.p256dh debe ser la clave pública P-256 sin comprimir",
      "keys.auth debe ser el secreto de 16 bytes",
    ],
  },
  {
    nombre: "claves cortas",
    dato: { endpoint: ENDPOINT, keys: { p256dh: "AAAA", auth: "AAAA" } },
    detalles: [
      "keys.p256dh debe ser la clave pública P-256 sin comprimir",
      "keys.auth debe ser el secreto de 16 bytes",
    ],
  },
  {
    nombre: "completo",
    dato: { endpoint: ENDPOINT, keys: { p256dh: P256, auth: AUTH } },
    detalles: [],
  },
];

const BAJAS = [
  { nombre: "nula", dato: null, detalles: ["la baja debe ser un objeto"] },
  {
    nombre: "endpoint http",
    dato: { endpoint: "http://push.example.net/abc" },
    detalles: ["endpoint debe ser una URL https de hasta 2000 caracteres"],
  },
  { nombre: "endpoint https", dato: { endpoint: ENDPOINT }, detalles: [] },
];

const CLAVES = [
  {
    nombre: "vacía",
    valor: "",
    status: 500,
    cuerpo: { error: "Falta VAPID_PUBLIC_KEY" },
  },
  {
    nombre: "corta",
    valor: "abc",
    status: 500,
    cuerpo: { error: "Falta VAPID_PUBLIC_KEY" },
  },
  {
    nombre: "pública",
    valor: PUBLICA,
    status: 200,
    cuerpo: { clave: PUBLICA },
  },
];

const PLANES = [
  {
    nombre: "no hay estado y hay dos videos",
    estado: null,
    videos: [VIEJO, MEDIO],
    plan: { primera: true, notificar: [], ultimo: MEDIO },
  },
  {
    nombre: "no hay estado ni videos",
    estado: null,
    videos: [],
    plan: { primera: true, notificar: [], ultimo: null },
  },
  {
    nombre: "no hay estado y uno no tiene fecha",
    estado: null,
    videos: [{ id: "roto", titulo: "Roto" }, VIEJO],
    plan: { primera: true, notificar: [], ultimo: VIEJO },
  },
  {
    nombre: "hay uno más nuevo",
    estado: { video_id: VIEJO.id, fecha: VIEJO.fecha },
    videos: [MEDIO, VIEJO],
    plan: { primera: false, notificar: [MEDIO], ultimo: MEDIO },
  },
  {
    nombre: "hay dos más nuevos, desordenados",
    estado: { video_id: VIEJO.id, fecha: VIEJO.fecha },
    videos: [NUEVO, VIEJO, MEDIO],
    plan: { primera: false, notificar: [MEDIO, NUEVO], ultimo: NUEVO },
  },
  {
    nombre: "ninguno es más nuevo",
    estado: { video_id: MEDIO.id, fecha: MEDIO.fecha },
    videos: [VIEJO, MEDIO],
    plan: { primera: false, notificar: [], ultimo: null },
  },
  {
    nombre: "la fecha empata y el id es mayor",
    estado: { video_id: "unidades-01-07", fecha: MARZO },
    videos: [
      { id: "unidades-01-07", fecha: MARZO, titulo: "A" },
      { id: "unidades-08-15", fecha: MARZO, titulo: "B" },
    ],
    plan: {
      primera: false,
      notificar: [{ id: "unidades-08-15", fecha: MARZO, titulo: "B" }],
      ultimo: { id: "unidades-08-15", fecha: MARZO, titulo: "B" },
    },
  },
];

describe("Dado el vector de cifrado del RFC 8291", () => {
  test("cuando se derivan las claves, entonces coinciden con el apéndice", async () => {
    // Dado
    const entrada = {
      uaPublic: P256,
      asPublic: PUBLICA,
      asPrivate: PRIVADA,
      auth: AUTH,
      salt: SAL,
    };

    // Cuando
    const claves = await derivarClaves(entrada);

    // Entonces
    assert.deepEqual(
      {
        ecdh: bytesABase64url(claves.ecdh),
        prkKey: bytesABase64url(claves.prkKey),
        ikm: bytesABase64url(claves.ikm),
        prk: bytesABase64url(claves.prk),
        cek: bytesABase64url(claves.cek),
        nonce: bytesABase64url(claves.nonce),
      },
      {
        ecdh: "kyrL1jIIOHEzg3sM2ZWRHDRB62YACZhhSlknJ672kSs",
        prkKey: "Snr3JMxaHVDXHWJn5wdC52WjpCtd2EIEGBykDcZW32k",
        ikm: "S4lYMb_L0FxCeq0WhDx813KgSYqU26kOyzWUdsXYyrg",
        prk: "09_eUZGrsvxChDCGRCdkLiDXrReGOEVeSCdCcPBSJSc",
        cek: "oIhVW04MRdy2XN9CiKLxTg",
        nonce: "4h_95klXJ5E_qnoN",
      },
    );
  });

  test("cuando se cifra el plaintext del ejemplo, entonces el cuerpo es el del RFC", async () => {
    // Dado
    const plano = "When I grow up, I want to be a watermelon";

    // Cuando
    const cuerpo = await cifrarAes128gcm(plano, {
      uaPublic: P256,
      asPublic: PUBLICA,
      asPrivate: PRIVADA,
      auth: AUTH,
      salt: SAL,
    });

    // Entonces
    assert.equal(bytesABase64url(cuerpo), CUERPO_RFC);
    assert.equal(cuerpo.length, 144);
  });
});

describe("Dado una clave VAPID fija", () => {
  test("cuando se firma el JWT, entonces el header es ES256 y la firma verifica", async () => {
    // Dado
    const claims = {
      aud: "https://push.example.net",
      exp: 1_800_000_000,
      sub: SUBJECT,
    };

    // Cuando
    const jwt = await firmarJwt({
      privada: PRIVADA,
      publica: PUBLICA,
      ...claims,
    });
    const [header, payload, firma] = jwt.split(".");
    const clave = await crypto.subtle.importKey(
      "raw",
      base64urlABytes(PUBLICA),
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["verify"],
    );
    const ok = await crypto.subtle.verify(
      { name: "ECDSA", hash: "SHA-256" },
      clave,
      base64urlABytes(firma),
      new TextEncoder().encode(`${header}.${payload}`),
    );

    // Entonces
    assert.equal(header, "eyJ0eXAiOiJKV1QiLCJhbGciOiJFUzI1NiJ9");
    assert.deepEqual(
      JSON.parse(new TextDecoder().decode(base64urlABytes(payload))),
      claims,
    );
    assert.equal(base64urlABytes(firma).length, 64);
    assert.equal(ok, true);
  });
});

describe("Dado el script de claves VAPID", () => {
  test("cuando se corre, entonces la pública mide 65 bytes y la privada firma", async () => {
    // Dado
    const corrida = spawnSync(process.execPath, ["scripts/generar-vapid.mjs"], {
      encoding: "utf8",
    });

    // Cuando
    const publica = corrida.stdout.match(/VAPID_PUBLIC_KEY=(\S+)/)[1];
    const privada = corrida.stdout.match(/VAPID_PRIVATE_KEY=(\S+)/)[1];
    const jwt = await firmarJwt({
      privada,
      publica,
      aud: "https://push.example.net",
      exp: 1_800_000_000,
      sub: SUBJECT,
    });
    const [header, payload, firma] = jwt.split(".");
    const clave = await crypto.subtle.importKey(
      "raw",
      base64urlABytes(publica),
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["verify"],
    );
    const ok = await crypto.subtle.verify(
      { name: "ECDSA", hash: "SHA-256" },
      clave,
      base64urlABytes(firma),
      new TextEncoder().encode(`${header}.${payload}`),
    );
    const punto = base64urlABytes(publica);

    // Entonces
    assert.equal(corrida.status, 0);
    assert.deepEqual(
      { largo: punto.length, primero: punto[0], firma: ok },
      { largo: 65, primero: 4, firma: true },
    );
    assert.equal(
      header.length > 0 && payload.length > 0 && firma.length > 0,
      true,
    );
  });
});

describe("Dado videos y el último aviso guardado", () => {
  for (const caso of PLANES) {
    test(`cuando ${caso.nombre}, entonces el plan es ese`, () => {
      // Dado
      const { videos, estado } = caso;

      // Cuando
      const plan = planificarNovedades(videos, estado);

      // Entonces
      assert.deepEqual(plan, caso.plan);
    });
  }
});

describe("Dado el bucket de videos", () => {
  test("cuando falta la portada, entonces ese id no está completo", async () => {
    // Dado
    const objetos = trio("unidades-01-07", "Viejas", ENERO);
    delete objetos["videos/unidades-01-07.jpg"];

    // Cuando
    const videos = await listarVideosCompletos(bucketDe(objetos));

    // Entonces
    assert.deepEqual(videos, []);
  });

  test("cuando la portada llegó después, entonces la fecha es la de la portada", async () => {
    // Dado
    const objetos = trio("unidades-01-07", "Viejas", {
      json: ENERO,
      mp4: ENERO,
      jpg: FEBRERO,
    });

    // Cuando
    const videos = await listarVideosCompletos(bucketDe(objetos));

    // Entonces
    assert.deepEqual(videos, [ficha("unidades-01-07", "Viejas", FEBRERO)]);
  });

  test("cuando el json dice otro id, entonces se ignora", async () => {
    // Dado
    const objetos = trio("unidades-01-07", "Viejas", ENERO);
    objetos["videos/unidades-01-07.json"] = {
      bytes: new TextEncoder().encode(
        JSON.stringify({ id: "otro-video", titulo: "Otro", unidades: [1] }),
      ),
      uploaded: new Date(ENERO),
    };

    // Cuando
    const videos = await listarVideosCompletos(bucketDe(objetos));

    // Entonces
    assert.deepEqual(videos, []);
  });

  test("cuando el json no parsea, entonces se ignora", async () => {
    // Dado
    const objetos = trio("unidades-01-07", "Viejas", ENERO);
    objetos["videos/unidades-01-07.json"].bytes = new TextEncoder().encode("{");

    // Cuando
    const videos = await listarVideosCompletos(bucketDe(objetos));

    // Entonces
    assert.deepEqual(videos, []);
  });

  test("cuando no hay fecha en el JSON ni en la subida, entonces se ignora", async () => {
    // Dado
    const objetos = trio("unidades-01-07", "Viejas", ENERO);
    objetos["videos/unidades-01-07.json"].uploaded = undefined;
    objetos["videos/unidades-01-07.mp4"].uploaded = undefined;
    objetos["videos/unidades-01-07.jpg"].uploaded = undefined;

    // Cuando
    const videos = await listarVideosCompletos(bucketDe(objetos));

    // Entonces
    assert.deepEqual(videos, []);
  });

  test("cuando el JSON trae fecha, entonces esa fecha gana a la de la subida", async () => {
    // Dado
    const objetos = trio("unidades-01-07", "Viejas", ENERO);
    objetos["videos/unidades-01-07.json"].bytes = new TextEncoder().encode(
      JSON.stringify({
        id: "unidades-01-07",
        titulo: "Viejas",
        unidades: [1, 7],
        duracion_s: 10,
        fecha: MARZO,
      }),
    );

    // Cuando
    const videos = await listarVideosCompletos(bucketDe(objetos));

    // Entonces
    assert.deepEqual(videos, [ficha("unidades-01-07", "Viejas", MARZO)]);
  });

  test("cuando el id es semanal, entonces entra si el trío está completo", async () => {
    // Dado
    const id = "2026-12-16_unidades-01-07";
    const objetos = trio(id, "Semana", FEBRERO);

    // Cuando
    const videos = await listarVideosCompletos(bucketDe(objetos));

    // Entonces
    assert.deepEqual(videos, [ficha(id, "Semana", FEBRERO)]);
  });

  test("cuando la subida viene como número o texto, entonces el día es UTC", async () => {
    // Dado
    const objetos = trio("unidades-01-07", "Viejas", ENERO);
    objetos["videos/unidades-01-07.json"].uploaded = Date.parse(
      ENERO + "T00:00:00.000Z",
    );
    objetos["videos/unidades-01-07.mp4"].uploaded = FEBRERO + "T12:00:00.000Z";
    objetos["videos/unidades-01-07.jpg"].uploaded = null;

    // Cuando
    const videos = await listarVideosCompletos(bucketDe(objetos));

    // Entonces
    assert.deepEqual(videos, [ficha("unidades-01-07", "Viejas", FEBRERO)]);
  });
});

describe("Dado el cron de videos nuevos", () => {
  test("cuando es la primera corrida, entonces guarda el más nuevo y no avisa", async () => {
    // Dado
    const { env, db } = crearEntorno({
      suscripciones: [suscripcion()],
      objetos: {
        ...trio("unidades-01-07", "Viejas", ENERO),
        ...trio("unidades-08-15", "Nuevas", FEBRERO),
      },
    });
    const pedidos = [];
    const anterior = globalThis.fetch;
    globalThis.fetch = async () => {
      pedidos.push("aviso");
      return new Response(null, { status: 201 });
    };

    // Cuando
    try {
      await worker.scheduled({}, env, { waitUntil() {} });
    } finally {
      globalThis.fetch = anterior;
    }

    // Entonces
    assert.deepEqual(pedidos, []);
    assert.deepEqual(db.estado, {
      video_id: "unidades-08-15",
      fecha: FEBRERO,
    });
  });

  test("cuando hay dos videos más nuevos, entonces avisa uno por cada uno y actualiza el estado", async () => {
    // Dado
    const { env, db } = crearEntorno({
      suscripciones: [suscripcion()],
      estado: { video_id: "unidades-01-07", fecha: ENERO },
      objetos: {
        ...trio("unidades-01-07", "Viejas", ENERO),
        ...trio("unidades-08-15", "Nuevas", FEBRERO),
        ...trio("unidades-16-20", "Últimas", MARZO),
      },
    });
    const pedidos = [];

    // Cuando
    const resultado = await revisarVideosNuevos(env, async (url, init) => {
      pedidos.push({ url, topic: init.headers.Topic });
      return new Response(null, { status: 201 });
    });

    // Entonces
    assert.deepEqual(resultado, {
      primera: false,
      notificados: [
        { id: "unidades-08-15", enviados: 1, fallidas: 0, borradas: 0 },
        { id: "unidades-16-20", enviados: 1, fallidas: 0, borradas: 0 },
      ],
    });
    assert.deepEqual(pedidos, [
      { url: ENDPOINT, topic: "unidades-08-15" },
      { url: ENDPOINT, topic: "unidades-16-20" },
    ]);
    assert.deepEqual(db.estado, {
      video_id: "unidades-16-20",
      fecha: MARZO,
    });
  });

  test("cuando una suscripción responde 404 o 410, entonces se borra y la de 500 queda", async () => {
    // Dado
    const { env, db } = crearEntorno({
      suscripciones: [
        suscripcion("https://push.example.net/ok"),
        suscripcion("https://push.example.net/gone"),
        suscripcion("https://push.example.net/missing"),
        suscripcion("https://push.example.net/fail"),
      ],
      estado: { video_id: "unidades-01-07", fecha: ENERO },
      objetos: {
        ...trio("unidades-01-07", "Viejas", ENERO),
        ...trio("unidades-08-15", "Nuevas", FEBRERO),
      },
    });
    const estados = {
      "https://push.example.net/ok": 201,
      "https://push.example.net/gone": 410,
      "https://push.example.net/missing": 404,
      "https://push.example.net/fail": 500,
    };

    // Cuando
    const resultado = await revisarVideosNuevos(env, async (url) => {
      return new Response(null, { status: estados[url] });
    });

    // Entonces
    assert.deepEqual(resultado, {
      primera: false,
      notificados: [
        { id: "unidades-08-15", enviados: 1, fallidas: 1, borradas: 2 },
      ],
    });
    assert.deepEqual(
      db.suscripciones.map((s) => s.endpoint),
      ["https://push.example.net/ok", "https://push.example.net/fail"],
    );
  });

  test("cuando faltan las claves y hay suscriptores, entonces no marca el video", async () => {
    // Dado
    const { env, db } = crearEntorno({
      suscripciones: [suscripcion()],
      estado: { video_id: "unidades-01-07", fecha: ENERO },
      objetos: {
        ...trio("unidades-01-07", "Viejas", ENERO),
        ...trio("unidades-08-15", "Nuevas", FEBRERO),
      },
    });
    env.VAPID_PRIVATE_KEY = "corta";
    const pedidos = [];

    // Cuando
    let mensaje = "";
    try {
      await revisarVideosNuevos(env, async () => {
        pedidos.push("aviso");
        return new Response(null, { status: 201 });
      });
    } catch (error) {
      mensaje = error.message;
    }

    // Entonces
    assert.equal(mensaje, "Faltan las claves VAPID");
    assert.deepEqual(pedidos, []);
    assert.deepEqual(db.estado, {
      video_id: "unidades-01-07",
      fecha: ENERO,
    });
  });

  test("cuando no hay suscriptores, entonces igual anota el video nuevo", async () => {
    // Dado
    const { env, db } = crearEntorno({
      estado: { video_id: "unidades-01-07", fecha: ENERO },
      objetos: {
        ...trio("unidades-01-07", "Viejas", ENERO),
        ...trio("unidades-08-15", "Nuevas", FEBRERO),
      },
    });

    // Cuando
    const resultado = await revisarVideosNuevos(env, async () => {
      throw new Error("no tenía que avisar");
    });

    // Entonces
    assert.deepEqual(resultado, {
      primera: false,
      notificados: [
        { id: "unidades-08-15", enviados: 0, fallidas: 0, borradas: 0 },
      ],
    });
    assert.deepEqual(db.estado, {
      video_id: "unidades-08-15",
      fecha: FEBRERO,
    });
  });

  test("cuando falta el binding VIDEOS, entonces el cron falla y lo deja asentado", async () => {
    // Dado
    const avisos = [];
    const anterior = console.error;
    console.error = (linea) => avisos.push(linea);

    // Cuando
    let mensaje = "";
    try {
      await worker.scheduled({}, {}, { waitUntil() {} });
    } catch (error) {
      mensaje = error.message;
    }
    console.error = anterior;

    // Entonces
    assert.equal(mensaje, "Falta el binding VIDEOS");
    assert.deepEqual(avisos, [
      JSON.stringify({ evento: "push-cron", error: "Falta el binding VIDEOS" }),
    ]);
  });
});

describe("Dado una suscripción push", () => {
  for (const caso of SUSCRIPCIONES) {
    test(`cuando el dato es ${caso.nombre}, entonces la validación devuelve esos detalles`, () => {
      // Dado
      const dato = caso.dato;

      // Cuando
      const detalles = validarSuscripcion(dato);

      // Entonces
      assert.deepEqual(detalles, caso.detalles);
    });
  }
});

describe("Dado una baja de suscripción", () => {
  for (const caso of BAJAS) {
    test(`cuando el dato es ${caso.nombre}, entonces la validación devuelve esos detalles`, () => {
      // Dado
      const dato = caso.dato;

      // Cuando
      const detalles = validarBaja(dato);

      // Entonces
      assert.deepEqual(detalles, caso.detalles);
    });
  }
});

describe("Dado la clave pública", () => {
  for (const caso of CLAVES) {
    test(`cuando VAPID_PUBLIC_KEY está ${caso.nombre}, entonces responde ${caso.status}`, async () => {
      // Dado
      const { env } = crearEntorno();
      env.VAPID_PUBLIC_KEY = caso.valor;

      // Cuando
      const respuesta = await pedir(env, "/push/clave");

      // Entonces
      assert.equal(respuesta.status, caso.status);
      assert.deepEqual(await respuesta.json(), caso.cuerpo);
    });
  }
});

describe("Dado el alta y la baja de suscripciones", () => {
  test("cuando el cuerpo es válido, entonces se guarda una fila", async () => {
    // Dado
    const { env, db } = crearEntorno();

    // Cuando
    const respuesta = await pedir(env, "/push/suscribir", {
      method: "POST",
      body: { endpoint: ENDPOINT, keys: { p256dh: P256, auth: AUTH } },
    });

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(await respuesta.json(), { ok: true });
    assert.deepEqual(db.suscripciones, [
      { endpoint: ENDPOINT, p256dh: P256, auth: AUTH },
    ]);
  });

  test("cuando el mismo endpoint vuelve con otra auth válida, entonces reemplaza la fila", async () => {
    // Dado
    const { env, db } = crearEntorno();
    const otraAuth = bytesABase64url(new Uint8Array(16).fill(7));

    // Cuando
    await pedir(env, "/push/suscribir", {
      method: "POST",
      body: { endpoint: ENDPOINT, keys: { p256dh: P256, auth: AUTH } },
    });
    const respuesta = await pedir(env, "/push/suscribir", {
      method: "POST",
      body: {
        endpoint: "  " + ENDPOINT + "  ",
        keys: { p256dh: P256, auth: otraAuth },
      },
    });

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(db.suscripciones, [
      { endpoint: ENDPOINT, p256dh: P256, auth: otraAuth },
    ]);
  });

  test("cuando el cuerpo no es JSON, entonces responde 400", async () => {
    // Dado
    const { env } = crearEntorno();

    // Cuando
    const respuesta = await pedir(env, "/push/suscribir", {
      method: "POST",
      body: "{",
    });

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), { error: "JSON inválido" });
  });

  test("cuando el cuerpo supera 4 KB, entonces responde 413", async () => {
    // Dado
    const { env, db } = crearEntorno();
    const cuerpo = JSON.stringify({
      endpoint: ENDPOINT,
      keys: { p256dh: P256, auth: AUTH },
      relleno: "x".repeat(5000),
    });

    // Cuando
    const respuesta = await pedir(env, "/push/suscribir", {
      method: "POST",
      body: cuerpo,
    });

    // Entonces
    assert.equal(cuerpo.length > 4096, true);
    assert.equal(respuesta.status, 413);
    assert.deepEqual(await respuesta.json(), {
      error: "El cuerpo supera el límite",
    });
    assert.deepEqual(db.suscripciones, []);
  });

  test("cuando el endpoint http se rechaza, entonces responde 400 y no guarda", async () => {
    // Dado
    const { env, db } = crearEntorno();

    // Cuando
    const respuesta = await pedir(env, "/push/suscribir", {
      method: "POST",
      body: {
        endpoint: "http://push.example.net/abc",
        keys: { p256dh: P256, auth: AUTH },
      },
    });

    // Entonces
    assert.equal(respuesta.status, 400);
    assert.deepEqual(await respuesta.json(), {
      error: "Validación fallida",
      detalles: ["endpoint debe ser una URL https de hasta 2000 caracteres"],
    });
    assert.deepEqual(db.suscripciones, []);
  });

  test("cuando se pide la baja, entonces borra ese endpoint", async () => {
    // Dado
    const { env, db } = crearEntorno({
      suscripciones: [
        suscripcion(),
        suscripcion("https://push.example.net/otra"),
      ],
    });

    // Cuando
    const respuesta = await pedir(env, "/push/desuscribir", {
      method: "POST",
      body: { endpoint: ENDPOINT },
    });

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(await respuesta.json(), { ok: true });
    assert.deepEqual(db.suscripciones, [
      suscripcion("https://push.example.net/otra"),
    ]);
  });
});

describe("Dado POST /push/probar", () => {
  test("cuando no hay token, entonces responde 401", async () => {
    // Dado
    const { env } = crearEntorno({ suscripciones: [suscripcion()] });

    // Cuando
    const respuesta = await pedir(env, "/push/probar", { method: "POST" });

    // Entonces
    assert.equal(respuesta.status, 401);
    assert.deepEqual(await respuesta.json(), { error: "No autorizado" });
  });

  test("cuando el token está bien pero falta la privada, entonces responde 500 y no avisa", async () => {
    // Dado
    const { env } = crearEntorno({ suscripciones: [suscripcion()] });
    env.VAPID_PRIVATE_KEY = "";
    const pedidos = [];
    const anterior = globalThis.fetch;
    globalThis.fetch = async () => {
      pedidos.push("aviso");
      return new Response(null, { status: 201 });
    };

    // Cuando
    let respuesta;
    try {
      respuesta = await pedir(env, "/push/probar", {
        method: "POST",
        headers: { authorization: "Bearer prueba-local" },
      });
    } finally {
      globalThis.fetch = anterior;
    }

    // Entonces
    assert.equal(respuesta.status, 500);
    assert.deepEqual(await respuesta.json(), {
      error: "Faltan las claves VAPID",
    });
    assert.deepEqual(pedidos, []);
  });

  test("cuando el token está mal, entonces responde 401", async () => {
    // Dado
    const { env } = crearEntorno({ suscripciones: [suscripcion()] });

    // Cuando
    const respuesta = await pedir(env, "/push/probar", {
      method: "POST",
      headers: { authorization: "Bearer otro-token" },
    });

    // Entonces
    assert.equal(respuesta.status, 401);
    assert.deepEqual(await respuesta.json(), { error: "No autorizado" });
  });

  test("cuando el token es el de la API, entonces manda un push de prueba firmado", async () => {
    // Dado
    const { env } = crearEntorno({ suscripciones: [suscripcion()] });
    const pedidos = [];
    const anterior = globalThis.fetch;
    globalThis.fetch = async (url, init) => {
      pedidos.push({ url: String(url), init });
      return new Response(null, { status: 201 });
    };

    // Cuando
    let respuesta;
    try {
      respuesta = await pedir(env, "/push/probar", {
        method: "POST",
        headers: { authorization: "Bearer prueba-local" },
      });
    } finally {
      globalThis.fetch = anterior;
    }
    const headers = pedidos[0].init.headers;
    const token = headers.Authorization.match(/^vapid t=([^,]+), k=(.+)$/);
    const [header, payload, firma] = token[1].split(".");
    const claims = JSON.parse(
      new TextDecoder().decode(base64urlABytes(payload)),
    );
    const clave = await crypto.subtle.importKey(
      "raw",
      base64urlABytes(PUBLICA),
      { name: "ECDSA", namedCurve: "P-256" },
      false,
      ["verify"],
    );
    const ok = await crypto.subtle.verify(
      { name: "ECDSA", hash: "SHA-256" },
      clave,
      base64urlABytes(firma),
      new TextEncoder().encode(`${header}.${payload}`),
    );

    // Entonces
    assert.equal(respuesta.status, 200);
    assert.deepEqual(await respuesta.json(), {
      enviados: 1,
      fallidas: 0,
      borradas: 0,
    });
    assert.deepEqual(
      {
        url: pedidos[0].url,
        method: pedidos[0].init.method,
        encoding: headers["Content-Encoding"],
        tipo: headers["Content-Type"],
        ttl: headers.TTL,
        topic: headers.Topic,
        clave: token[2],
        aud: claims.aud,
        sub: claims.sub,
        firma: ok,
      },
      {
        url: ENDPOINT,
        method: "POST",
        encoding: "aes128gcm",
        tipo: "application/octet-stream",
        ttl: "604800",
        topic: "prueba",
        clave: PUBLICA,
        aud: "https://push.example.net",
        sub: SUBJECT,
        firma: true,
      },
    );
    assert.equal(pedidos[0].init.body.byteLength > 86, true);
  });
});

describe("Dado una ruta push que no existe", () => {
  test("cuando se pide GET /push/no, entonces responde 404", async () => {
    // Dado
    const { env } = crearEntorno();

    // Cuando
    const respuesta = await pedir(env, "/push/no");

    // Entonces
    assert.equal(respuesta.status, 404);
    assert.deepEqual(await respuesta.json(), { error: "No encontrado" });
  });

  test("cuando el alta llega por GET, entonces responde 405", async () => {
    // Dado
    const { env } = crearEntorno();

    // Cuando
    const respuesta = await pedir(env, "/push/suscribir");

    // Entonces
    assert.equal(respuesta.status, 405);
    assert.deepEqual(await respuesta.json(), { error: "Método no permitido" });
  });
});
