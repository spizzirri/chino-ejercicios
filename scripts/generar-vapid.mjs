// Genera un par VAPID (P-256) y lo imprime. No escribe archivos.
// La pública va en wrangler.jsonc (vars.VAPID_PUBLIC_KEY).
// La privada es un secret: no la guardes en el repo.
//   npx wrangler secret put VAPID_PRIVATE_KEY
import { bytesABase64url } from "../worker/src/push-cripto.mjs";

const par = await crypto.subtle.generateKey(
  { name: "ECDSA", namedCurve: "P-256" },
  true,
  ["sign"],
);
const publica = new Uint8Array(
  await crypto.subtle.exportKey("raw", par.publicKey),
);
const jwk = await crypto.subtle.exportKey("jwk", par.privateKey);

console.log("VAPID_PUBLIC_KEY=" + bytesABase64url(publica));
console.log("VAPID_PRIVATE_KEY=" + jwk.d);
console.log("");
console.log("Pública: pegala en vars.VAPID_PUBLIC_KEY de wrangler.jsonc.");
console.log("Privada: npx wrangler secret put VAPID_PRIVATE_KEY");
console.log("No la guardes en el repo. VAPID_SUBJECT ya está en vars.");
