// Web Push sin librerías: JWT ES256 (VAPID, RFC 8292) y aes128gcm (RFC 8291).
// Todo pasa por WebCrypto, que el Worker ya trae. La privada VAPID es el
// escalar de 32 bytes; la pública, el punto P-256 sin comprimir (65 bytes, 0x04).

const UTF8 = new TextEncoder();

export function bytesABase64url(bytes) {
  let texto = "";
  for (let i = 0; i < bytes.length; i++) texto += String.fromCharCode(bytes[i]);
  return btoa(texto)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export function base64urlABytes(texto) {
  const limpio = String(texto).replace(/-/g, "+").replace(/_/g, "/");
  const resto = limpio.length % 4;
  const pad = resto === 0 ? limpio : limpio + "=".repeat(4 - resto);
  const bin = atob(pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function utf8(texto) {
  return UTF8.encode(texto);
}

function unir(...partes) {
  let n = 0;
  for (const parte of partes) n += parte.length;
  const out = new Uint8Array(n);
  let offset = 0;
  for (const parte of partes) {
    out.set(parte, offset);
    offset += parte.length;
  }
  return out;
}

function comoBytes(valor) {
  if (valor instanceof Uint8Array) return valor;
  return base64urlABytes(valor);
}

function jwkP256(privada, publica) {
  if (privada.length !== 32)
    throw new Error("La clave privada VAPID no mide 32 bytes");
  if (publica.length !== 65 || publica[0] !== 4)
    throw new Error(
      "La clave pública VAPID no es un punto P-256 sin comprimir",
    );
  return {
    kty: "EC",
    crv: "P-256",
    d: bytesABase64url(privada),
    x: bytesABase64url(publica.slice(1, 33)),
    y: bytesABase64url(publica.slice(33, 65)),
  };
}

async function hmacSha256(clave, datos) {
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    clave,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, datos));
}

async function secretoEcdh(privada, publicaServidor, publicaCliente) {
  const clave = await crypto.subtle.importKey(
    "jwk",
    jwkP256(privada, publicaServidor),
    { name: "ECDH", namedCurve: "P-256" },
    false,
    ["deriveBits"],
  );
  const cliente = await crypto.subtle.importKey(
    "raw",
    publicaCliente,
    { name: "ECDH", namedCurve: "P-256" },
    false,
    [],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "ECDH", public: cliente },
    clave,
    256,
  );
  return new Uint8Array(bits);
}

// HKDF como lo escribe el RFC 8291: un Extract y un Expand de un solo bloque.
export async function derivarClaves({
  uaPublic,
  asPublic,
  asPrivate,
  auth,
  salt,
}) {
  const publicaCliente = comoBytes(uaPublic);
  const publicaServidor = comoBytes(asPublic);
  const privada = comoBytes(asPrivate);
  const secretoAuth = comoBytes(auth);
  const sal = comoBytes(salt);
  const ecdh = await secretoEcdh(privada, publicaServidor, publicaCliente);
  const prkKey = await hmacSha256(secretoAuth, ecdh);
  const infoClave = unir(
    utf8("WebPush: info"),
    new Uint8Array([0]),
    publicaCliente,
    publicaServidor,
  );
  const ikm = await hmacSha256(prkKey, unir(infoClave, new Uint8Array([1])));
  const prk = await hmacSha256(sal, ikm);
  const cek = (
    await hmacSha256(
      prk,
      unir(utf8("Content-Encoding: aes128gcm"), new Uint8Array([0, 1])),
    )
  ).slice(0, 16);
  const nonce = (
    await hmacSha256(
      prk,
      unir(utf8("Content-Encoding: nonce"), new Uint8Array([0, 1])),
    )
  ).slice(0, 12);
  return { ecdh, prkKey, ikm, prk, cek, nonce, sal, publicaServidor };
}

const TAMANO_REGISTRO = 4096;

export async function cifrarAes128gcm(plano, claves) {
  const derivadas = await derivarClaves(claves);
  const texto = typeof plano === "string" ? utf8(plano) : plano;
  // Un solo registro. 0x02 marca el final; sin eso el navegador descarta el aviso.
  const conDelimitador = unir(texto, new Uint8Array([2]));
  if (conDelimitador.length + 16 >= TAMANO_REGISTRO)
    throw new Error("El aviso no entra en un registro");
  const aes = await crypto.subtle.importKey(
    "raw",
    derivadas.cek,
    { name: "AES-GCM" },
    false,
    ["encrypt"],
  );
  const cifrado = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: derivadas.nonce },
      aes,
      conDelimitador,
    ),
  );
  const rs = new Uint8Array(4);
  new DataView(rs.buffer).setUint32(0, TAMANO_REGISTRO, false);
  const cabecera = unir(
    derivadas.sal,
    rs,
    new Uint8Array([derivadas.publicaServidor.length]),
    derivadas.publicaServidor,
  );
  return unir(cabecera, cifrado);
}

export async function claveEfimera() {
  const par = await crypto.subtle.generateKey(
    { name: "ECDH", namedCurve: "P-256" },
    true,
    ["deriveBits"],
  );
  const publica = new Uint8Array(
    await crypto.subtle.exportKey("raw", par.publicKey),
  );
  const jwk = await crypto.subtle.exportKey("jwk", par.privateKey);
  return { asPublic: publica, asPrivate: base64urlABytes(jwk.d) };
}

const HEADER_JWT = '{"typ":"JWT","alg":"ES256"}';

export async function firmarJwt({ privada, publica, aud, exp, sub }) {
  const clave = await crypto.subtle.importKey(
    "jwk",
    jwkP256(comoBytes(privada), comoBytes(publica)),
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["sign"],
  );
  const header = bytesABase64url(utf8(HEADER_JWT));
  const payload = bytesABase64url(utf8(JSON.stringify({ aud, exp, sub })));
  const entrada = `${header}.${payload}`;
  // WebCrypto devuelve r||s (64 bytes), que es lo que JWT pide para ES256.
  const firma = new Uint8Array(
    await crypto.subtle.sign(
      { name: "ECDSA", hash: "SHA-256" },
      clave,
      utf8(entrada),
    ),
  );
  return `${entrada}.${bytesABase64url(firma)}`;
}
