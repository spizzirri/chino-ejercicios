// Respaldo manual: no lo usa Workers Builds. El deploy normal es `npx wrangler deploy` en la raíz del repo (ver README, Despliegue).
// Prepara el deploy por API de Cloudflare (Workers Static Assets): manifiesto {ruta:{hash,size,type}} y lotes de ~1,5 MB
// con el contenido en base64 (/workspace/chino-ejercicios-tools/deploy/chunk_N.json = { hash: b64 }).
// Cada parte se sube con su Content-Type real (lección del deploy v5: octet-stream rompió la app).
// Uso: node scripts/preparar-deploy.mjs <salt>   (el hash es sha256(b64+extensión+salt)[:32]; mismo salt = no se re-suben los iguales)
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
const raiz = path.resolve(import.meta.dirname, ".."),
  salt = process.argv[2] || "v8",
  out = "/workspace/chino-ejercicios-tools/deploy";
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".mp3": "audio/mpeg",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
};
const manifest = {},
  tipos = {},
  datos = [];
(function walk(d) {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) {
      walk(p);
      continue;
    }
    const ext = path.extname(p);
    if (!mime[ext]) throw new Error("sin mime para " + p);
    const b64 = fs.readFileSync(p).toString("base64"),
      hash = crypto
        .createHash("sha256")
        .update(b64 + ext.slice(1) + salt)
        .digest("hex")
        .slice(0, 32);
    manifest["/" + path.relative(path.join(raiz, "web"), p)] = {
      hash,
      size: fs.statSync(p).size,
    };
    tipos[hash] = mime[ext];
    datos.push([hash, b64]);
  }
})(path.join(raiz, "web"));
fs.writeFileSync(
  path.join(out, "manifest.json"),
  JSON.stringify({ manifest, tipos }),
);
let n = 0,
  lote = {},
  tam = 0;
const grabar = () => {
  if (Object.keys(lote).length)
    fs.writeFileSync(
      path.join(out, "chunk_" + n++ + ".json"),
      JSON.stringify(lote),
    );
  lote = {};
  tam = 0;
};
for (const [h, b] of datos) {
  if (tam + b.length > 1.5e6 && tam) grabar();
  lote[h] = b;
  tam += b.length;
}
grabar();
console.log("archivos", datos.length, "lotes", n);
