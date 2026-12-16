// Cron: avisa una vez por cada video completo que apareció después del último.
// La primera corrida solo anota el más nuevo, para no empujar los que ya estaban.
import { enviarATodos } from "./push.mjs";
import { listarVideosCompletos } from "./videos.mjs";

const SQL_LEER = "SELECT video_id, fecha FROM push_estado WHERE id = 1";
const SQL_GUARDAR =
  "INSERT INTO push_estado (id, video_id, fecha) VALUES (1, ?, ?) ON CONFLICT(id) DO UPDATE SET video_id = excluded.video_id, fecha = excluded.fecha";

function comparar(a, b) {
  if (a.fecha < b.fecha) return -1;
  if (a.fecha > b.fecha) return 1;
  if (a.id < b.id) return -1;
  if (a.id > b.id) return 1;
  return 0;
}

function esPosterior(video, estado) {
  if (video.fecha > estado.fecha) return true;
  if (video.fecha < estado.fecha) return false;
  return video.id > estado.video_id;
}

export function planificarNovedades(videos, estado) {
  const ordenados = (Array.isArray(videos) ? videos : [])
    .filter(
      (video) =>
        video &&
        typeof video.id === "string" &&
        video.id &&
        typeof video.fecha === "string" &&
        video.fecha,
    )
    .slice()
    .sort(comparar);
  const hayEstado = Boolean(estado && estado.video_id && estado.fecha);
  if (!hayEstado) {
    return {
      primera: true,
      notificar: [],
      ultimo: ordenados.length ? ordenados[ordenados.length - 1] : null,
    };
  }
  const notificar = ordenados.filter((video) => esPosterior(video, estado));
  return {
    primera: false,
    notificar,
    ultimo: notificar.length ? notificar[notificar.length - 1] : null,
  };
}

async function leerEstado(env) {
  const fila = await env.DB.prepare(SQL_LEER).first();
  if (!fila || !fila.video_id || !fila.fecha) return null;
  return { video_id: fila.video_id, fecha: fila.fecha };
}

async function guardarEstado(env, video) {
  await env.DB.prepare(SQL_GUARDAR).bind(video.id, video.fecha).run();
}

export async function revisarVideosNuevos(env, fetchImpl = globalThis.fetch) {
  if (!env || !env.VIDEOS) throw new Error("Falta el binding VIDEOS");
  if (!env.DB) throw new Error("Falta la base");
  const videos = await listarVideosCompletos(env.VIDEOS);
  const estado = await leerEstado(env);
  const plan = planificarNovedades(videos, estado);
  if (plan.primera) {
    if (plan.ultimo) await guardarEstado(env, plan.ultimo);
    return { primera: true, notificados: [] };
  }
  const notificados = [];
  for (const video of plan.notificar) {
    const resumen = await enviarATodos(
      env,
      {
        titulo: video.titulo,
        id: video.id,
        url: "/#/videos/" + video.id,
      },
      fetchImpl,
    );
    notificados.push({ id: video.id, ...resumen });
  }
  if (plan.ultimo) await guardarEstado(env, plan.ultimo);
  return { primera: false, notificados };
}
