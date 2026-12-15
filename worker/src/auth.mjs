// Comparación en tiempo constante del Bearer token. La usan ejercicios y caracteres.
export function autorizado(request, env) {
  const h = request.headers.get("Authorization") || "";
  const m = h.match(/^Bearer\s+(.+)$/i);
  if (!m || !env.API_TOKEN) return false;
  const a = new TextEncoder().encode(m[1].trim());
  const b = new TextEncoder().encode(env.API_TOKEN);
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}
