// Rutas de Curiosidades. Sin imports para poder probarla sola.
const ID = "([a-z0-9]+(?:-[a-z0-9]+)*)";

export function coincidir(path) {
  if (path === "/curiosidades") return { vista: "lista" };
  const hallado = path.match(new RegExp("^/curiosidades/" + ID + "$"));
  if (hallado) return { vista: "detalle", id: hallado[1] };
  return null;
}
