// Permite que las pruebas importen los módulos del frontend, que usan rutas /js/ y /config.js.
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const web = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../web",
);

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("/js/") || specifier === "/config.js") {
    const rel = specifier.replace(/^\//, "");
    return { url: pathToFileURL(path.join(web, rel)).href, shortCircuit: true };
  }
  return nextResolve(specifier, context);
}
