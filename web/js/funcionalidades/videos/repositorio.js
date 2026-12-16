// Lectura de la API de videos. El mp4 no se pide acá: lo carga el <video>.
import { API_BASE } from "/config.js";

async function getJSON(path) {
  const res = await fetch(API_BASE + path, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

export function traerVideos() {
  return getJSON("/videos").then((data) => data.videos || []);
}

export function traerGuion(id) {
  return getJSON("/videos/" + encodeURIComponent(id) + ".json");
}

export function traerEjercicios(id) {
  return getJSON("/videos/" + encodeURIComponent(id) + "/ejercicios").then(
    (data) => data.ejercicios || [],
  );
}
