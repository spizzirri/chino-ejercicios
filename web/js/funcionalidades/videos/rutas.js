// Rutas de Videos. Sin imports para poder probarla sola.
// Mismo patrón que PATRON_ID del Worker: slug o AAAA-MM-DD_unidades-XX-YY.
const ID = "([a-z0-9]+(?:[-_][a-z0-9]+)*)";

export function coincidir(path) {
  if (path === "/videos") return { vista: "lista" };
  let m = path.match(new RegExp("^/videos/" + ID + "/ejercicios$"));
  if (m) return { vista: "ejercicios", id: m[1] };
  m = path.match(new RegExp("^/videos/" + ID + "$"));
  if (m) return { vista: "ver", id: m[1] };
  return null;
}
