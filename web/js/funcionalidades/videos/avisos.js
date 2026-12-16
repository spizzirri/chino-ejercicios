// Campana de videos nuevos. El permiso se pide solo con el toque.
import { h } from "/js/ui.js";
import { icono } from "/js/nucleo/iconos.js";
import { API_BASE } from "/config.js";

const TEXTOS = {
  "sin-soporte": {
    etiqueta: "Sin avisos",
    aria: "Tu navegador no puede avisar de videos nuevos",
    estado: "Este navegador no puede recibir avisos.",
    pressed: false,
    disabled: true,
  },
  denegado: {
    etiqueta: "Bloqueados",
    aria: "Los avisos están bloqueados",
    estado: "Los avisos están bloqueados en el navegador.",
    pressed: false,
    disabled: true,
  },
  inactivo: {
    etiqueta: "Avisarme",
    aria: "Avisarme de videos nuevos",
    estado: "Tocá la campana para enterarte de un video nuevo.",
    pressed: false,
    disabled: false,
  },
  activo: {
    etiqueta: "Avisos activos",
    aria: "Dejar de avisar de videos nuevos",
    estado: "Te avisamos cuando haya un video nuevo.",
    pressed: true,
    disabled: false,
  },
  trabajando: {
    etiqueta: "Un momento",
    aria: "Activando los avisos",
    estado: "Estoy hablando con el navegador…",
    pressed: false,
    disabled: true,
  },
};

export function soportaAvisos() {
  const nav = window.navigator;
  return Boolean(
    nav &&
    "serviceWorker" in nav &&
    "PushManager" in window &&
    "Notification" in window &&
    typeof window.Notification.requestPermission === "function" &&
    window.isSecureContext !== false,
  );
}

function bytesDeClave(texto) {
  const limpio = String(texto).replace(/-/g, "+").replace(/_/g, "/");
  const resto = limpio.length % 4;
  const pad = resto === 0 ? limpio : limpio + "=".repeat(4 - resto);
  const bin = atob(pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  if (bytes.length !== 65 || bytes[0] !== 4) throw new Error("clave inválida");
  return bytes;
}

function pintar(boton, estadoEl, modo) {
  const texto = TEXTOS[modo];
  boton.disabled = texto.disabled;
  boton.setAttribute("aria-pressed", texto.pressed ? "true" : "false");
  boton.setAttribute("aria-label", texto.aria);
  boton.title = texto.aria;
  boton.querySelector("span").textContent = texto.etiqueta;
  estadoEl.textContent = texto.estado;
  return modo;
}

async function traerClave() {
  const res = await fetch(API_BASE + "/push/clave", {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("sin clave");
  const data = await res.json();
  if (!data || typeof data.clave !== "string" || !data.clave)
    throw new Error("sin clave");
  return data.clave;
}

async function registroSw() {
  const sw = window.navigator.serviceWorker;
  return (await sw.getRegistration()) || sw.register("/sw.js");
}

async function activar() {
  const registro = await registroSw();
  const clave = bytesDeClave(await traerClave());
  const suscripcion = await registro.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: clave,
  });
  const datos = suscripcion.toJSON();
  const res = await fetch(API_BASE + "/push/suscribir", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ endpoint: datos.endpoint, keys: datos.keys }),
  });
  if (!res.ok) {
    await suscripcion.unsubscribe();
    throw new Error("no se pudo guardar");
  }
}

async function desactivar() {
  const registro = await window.navigator.serviceWorker.getRegistration();
  const actual = registro && (await registro.pushManager.getSubscription());
  if (!actual) return;
  try {
    await fetch(API_BASE + "/push/desuscribir", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ endpoint: actual.endpoint }),
    });
  } catch {
    // Si no hay red, igual apagamos el aviso en este dispositivo.
  }
  await actual.unsubscribe();
}

export function montarAvisos({ vigente = () => true } = {}) {
  const boton = h(
    "button",
    { type: "button", class: "aviso-video" },
    icono("campana"),
    h("span", {}, "Avisarme"),
  );
  const estadoEl = h("p", { class: "aviso-estado", role: "status" });
  const raiz = h("div", { class: "avisos" }, boton, estadoEl);
  let modo = pintar(
    boton,
    estadoEl,
    !soportaAvisos()
      ? "sin-soporte"
      : window.Notification.permission === "denied"
        ? "denegado"
        : "inactivo",
  );

  async function refrescar() {
    if (!vigente() || !soportaAvisos()) return;
    if (window.Notification.permission === "denied") {
      modo = pintar(boton, estadoEl, "denegado");
      return;
    }
    try {
      const registro = await window.navigator.serviceWorker.getRegistration();
      if (!vigente()) return;
      const actual = registro
        ? await registro.pushManager.getSubscription()
        : null;
      if (!vigente()) return;
      modo = pintar(boton, estadoEl, actual ? "activo" : "inactivo");
    } catch {
      if (vigente()) modo = pintar(boton, estadoEl, "inactivo");
    }
  }

  boton.addEventListener("click", async () => {
    if (
      !vigente() ||
      modo === "trabajando" ||
      modo === "sin-soporte" ||
      modo === "denegado"
    )
      return;
    if (modo === "activo") {
      modo = pintar(boton, estadoEl, "trabajando");
      try {
        await desactivar();
        if (vigente()) modo = pintar(boton, estadoEl, "inactivo");
      } catch {
        if (!vigente()) return;
        modo = pintar(boton, estadoEl, "activo");
        estadoEl.textContent = "No pude desactivar los avisos. Probá de nuevo.";
      }
      return;
    }
    modo = pintar(boton, estadoEl, "trabajando");
    try {
      const permiso = await window.Notification.requestPermission();
      if (!vigente()) return;
      if (permiso !== "granted") {
        modo = pintar(
          boton,
          estadoEl,
          permiso === "denied" ? "denegado" : "inactivo",
        );
        return;
      }
      await activar();
      if (vigente()) modo = pintar(boton, estadoEl, "activo");
    } catch {
      if (!vigente()) return;
      modo = pintar(boton, estadoEl, "inactivo");
      estadoEl.textContent = "No pude activar los avisos. Probá de nuevo.";
    }
  });

  return { elemento: raiz, listo: refrescar() };
}
