// Service worker: app shell precacheada + network-first para TODO (API y estáticos), con caché solo como respaldo offline.
// Network-first en estáticos evita mezclar módulos viejos y nuevos tras un deploy (el Worker responde con ETag, así que es barato).
const VERSION = "chinito-v27-orden-alternativo";
// Audios MP3: cache-first a demanda (no se precachean). Caché aparte que sobrevive a los cambios de versión:
// el nombre del archivo es un hash del texto, así que si el audio cambia, cambia la URL.
const AUDIO_CACHE = "chinito-audio-v1";
const API_CACHE = "chinito-api-v7";
// Solo URLs que responden 200 directo (nada de /index.html: el Worker lo redirige con 307 a "/").
const SHELL = [
  "/",
  "/styles.css",
  "/estilos/caracteres.css",
  "/estilos/videos.css",
  "/config.js",
  "/manifest.webmanifest",
  "/js/arranque.js",
  "/js/examen.js",
  "/js/api.js",
  "/js/storage.js",
  "/js/tts.js",
  "/js/ui.js",
  "/js/lineas.js",
  "/js/palabras.js",
  "/js/diccionario.js",
  "/js/popup.js",
  "/js/audio-clave.js",
  "/audio/manifest.json",
  "/js/nucleo/router.js",
  "/js/nucleo/registro.js",
  "/js/nucleo/eventos.js",
  "/js/nucleo/almacenamiento.js",
  "/js/nucleo/audio.js",
  "/js/nucleo/pinyin.js",
  "/js/nucleo/orden-alternativo.js",
  "/js/nucleo/sonidos.js",
  "/js/nucleo/ajuste-pantalla.js",
  "/js/nucleo/iconos.js",
  "/js/nucleo/mascota.js",
  "/js/nucleo/barra.js",
  "/js/nucleo/aciertos.js",
  "/js/nucleo/fusion-progreso.js",
  "/js/nucleo/instantanea-progreso.js",
  "/js/nucleo/aviso-progreso.js",
  "/js/nucleo/sincronizar-progreso.js",
  "/js/funcionalidades/menu/inicio.js",
  "/js/funcionalidades/unidades/index.js",
  "/js/funcionalidades/unidades/rutas.js",
  "/js/funcionalidades/unidades/vistas.js",
  "/js/funcionalidades/unidades/camino.js",
  "/js/funcionalidades/unidades/paradas.js",
  "/js/funcionalidades/unidades/escena.js",
  "/js/funcionalidades/unidades/mapa.js",
  "/js/funcionalidades/caracteres/index.js",
  "/js/funcionalidades/caracteres/opciones.js",
  "/js/funcionalidades/caracteres/visor.js",
  "/js/funcionalidades/caracteres/apunte.js",
  "/js/funcionalidades/caracteres/aprendizaje.js",
  "/js/funcionalidades/caracteres/categorias.js",
  "/js/funcionalidades/caracteres/modos.js",
  "/js/funcionalidades/caracteres/repositorio.js",
  "/js/funcionalidades/caracteres/progreso.js",
  "/js/funcionalidades/caracteres/niveles.js",
  "/js/funcionalidades/caracteres/rondas.js",
  "/js/funcionalidades/caracteres/texto.js",
  "/js/funcionalidades/caracteres/preguntas/registro.js",
  "/js/funcionalidades/caracteres/preguntas/dibujo.js",
  "/js/funcionalidades/caracteres/preguntas/caracter.js",
  "/js/funcionalidades/caracteres/preguntas/audio.js",
  "/js/tipos/opcion_multiple.js",
  "/js/tipos/unir_hanzi_pinyin.js",
  "/js/tipos/ordenar_oracion.js",
  "/js/tipos/escuchar_elegir.js",
  "/js/tipos/comprension_lectora.js",
  "/js/funcionalidades/videos/index.js",
  "/js/funcionalidades/videos/rutas.js",
  "/js/funcionalidades/videos/lista.js",
  "/js/funcionalidades/videos/avisos.js",
  "/js/funcionalidades/videos/novedad.js",
  "/js/funcionalidades/videos/reproductor.js",
  "/js/funcionalidades/videos/ejercicios.js",
  "/js/funcionalidades/videos/repositorio.js",
  "/js/funcionalidades/videos/progreso.js",
  "/js/funcionalidades/videos/sesion.js",
  "/js/funcionalidades/videos/subtitulos.js",
  "/js/funcionalidades/curiosidades/index.js",
  "/js/funcionalidades/curiosidades/rutas.js",
  "/js/funcionalidades/curiosidades/lista.js",
  "/js/funcionalidades/curiosidades/detalle.js",
  "/js/funcionalidades/curiosidades/repositorio.js",
  "/js/funcionalidades/curiosidades/filtros.js",
  "/js/funcionalidades/curiosidades/texto.js",
  "/estilos/curiosidades.css",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
];

self.addEventListener("install", (e) => {
  // cache: "reload" salta la caché HTTP del navegador para que el precache sea de la versión recién desplegada.
  e.waitUntil(
    caches
      .open(VERSION)
      .then((c) =>
        c.addAll(SHELL.map((u) => new Request(u, { cache: "reload" }))),
      )
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) =>
        Promise.all(
          ks
            .filter(
              (k) => k !== VERSION && k !== API_CACHE && k !== AUDIO_CACHE,
            )
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// GET /videos entra acá: network-first y, si no hay red, la copia guardada.
// Los mp4 no están en esAPI: se piden siempre a la red y no se guardan.
const esAPI = (p) =>
  p.startsWith("/ejercicios") ||
  p === "/temas" ||
  p === "/unidades" ||
  p.startsWith("/unidades/") ||
  p === "/caracteres" ||
  p.startsWith("/caracteres/") ||
  p === "/videos" ||
  /^\/videos\/[^/]+\/ejercicios$/.test(p) ||
  p === "/push" ||
  p.startsWith("/push/") ||
  p === "/curiosidades" ||
  p === "/curiosidades/";

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // El progreso compartido nunca se sirve de una copia: si no hay red, el cliente usa localStorage.
  if (url.pathname === "/progreso") {
    e.respondWith(fetch(req));
    return;
  }
  // Las imágenes de curiosidades se guardan un día: network-first y, si no hay red, la copia.
  if (url.pathname.startsWith("/curiosidades/imagenes/")) {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok && res.status === 200) {
            const copia = res.clone();
            caches.open(VERSION).then((c) => c.put(req, copia));
          }
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || Response.error())),
    );
    return;
  }
  if (esAPI(url.pathname)) {
    // Network-first: siempre lo último de D1; si no hay red, lo último guardado.
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copia = res.clone();
            caches.open(API_CACHE).then((c) => c.put(req, copia));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then(
            (r) =>
              r ||
              (url.pathname.endsWith("/ilustracion")
                ? new Response(null, { status: 503 })
                : new Response(
                    JSON.stringify({
                      ejercicios: [],
                      temas: [],
                      unidades: [],
                      caracteres: [],
                      categorias: [],
                      videos: [],
                      curiosidades: [],
                      total: 0,
                      offline: true,
                    }),
                    { headers: { "Content-Type": "application/json" } },
                  )),
          ),
        ),
    );
    return;
  }
  // Los mp4 no se guardan: un video pesa ~20 MB y el reproductor pide rangos (206).
  if (url.pathname.startsWith("/videos/") && url.pathname.endsWith(".mp4")) {
    e.respondWith(fetch(req));
    return;
  }
  if (url.pathname.startsWith("/audio/") && url.pathname.endsWith(".mp3")) {
    // <audio> pide rangos; la caché guarda el 200 entero y de ahí se arma el 206.
    e.respondWith(servirAudio(e.request, url.pathname));
    return;
  }
  if (req.mode === "navigate") {
    // Navegación: red; si falla, la app shell guardada ("/", nunca una respuesta redirigida).
    e.respondWith(
      fetch(req).catch(() =>
        caches
          .match("/", { ignoreSearch: true })
          .then((r) => r || Response.error()),
      ),
    );
    return;
  }
  // Estáticos (js, css, iconos): network-first con respaldo en caché; si la red devuelve 200 se actualiza la copia.
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && !res.redirected) {
          const c = res.clone();
          caches.open(VERSION).then((cc) => cc.put(req, c));
        }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || Response.error())),
  );
});

function rangoPedido(cabecera, tamano) {
  const m = /^bytes=(\d*)-(\d*)$/.exec((cabecera || "").trim());
  if (!m || (m[1] === "" && m[2] === "")) return null;
  let inicio;
  let fin;
  if (m[1] === "") {
    const sufijo = Number(m[2]);
    if (!sufijo) return { fuera: true };
    inicio = Math.max(tamano - sufijo, 0);
    fin = tamano - 1;
  } else {
    inicio = Number(m[1]);
    fin = m[2] === "" ? tamano - 1 : Number(m[2]);
  }
  if (!tamano || inicio >= tamano || inicio > fin) return { fuera: true };
  return { inicio, fin: Math.min(fin, tamano - 1) };
}

async function cuerpoAudio(pathname) {
  const cache = await caches.open(AUDIO_CACHE);
  const hit = await cache.match(pathname);
  if (hit) return hit;
  const red = await fetch(pathname);
  if (red.ok && red.status === 200) await cache.put(pathname, red.clone());
  return red;
}

async function servirAudio(req, pathname) {
  try {
    const base = await cuerpoAudio(pathname);
    const rango = req.headers.get("Range");
    if (!rango || !base.ok) return base;
    const buf = await base.clone().arrayBuffer();
    const tamano = buf.byteLength;
    const pedido = rangoPedido(rango, tamano);
    if (!pedido) return base;
    if (pedido.fuera) {
      return new Response(null, {
        status: 416,
        headers: { "Content-Range": "bytes */" + tamano },
      });
    }
    const trozo = buf.slice(pedido.inicio, pedido.fin + 1);
    const headers = new Headers(base.headers);
    headers.set(
      "Content-Range",
      "bytes " + pedido.inicio + "-" + pedido.fin + "/" + tamano,
    );
    headers.set("Content-Length", String(trozo.byteLength));
    headers.set("Accept-Ranges", "bytes");
    if (!headers.get("Content-Type")) headers.set("Content-Type", "audio/mpeg");
    return new Response(trozo, {
      status: 206,
      statusText: "Partial Content",
      headers,
    });
  } catch {
    return Response.error();
  }
}

function leerAviso(evento) {
  const base = { titulo: "Video nuevo", id: "video", url: "/#/videos" };
  if (!evento.data) return base;
  try {
    const leido = evento.data.json();
    if (!leido || typeof leido !== "object") return base;
    const titulo =
      typeof leido.titulo === "string" && leido.titulo.trim()
        ? leido.titulo.trim()
        : base.titulo;
    const id =
      typeof leido.id === "string" && leido.id.trim()
        ? leido.id.trim()
        : base.id;
    const url =
      typeof leido.url === "string" && leido.url.startsWith("/")
        ? leido.url
        : "/#/videos/" + id;
    return { titulo, id, url };
  } catch {
    return base;
  }
}

self.addEventListener("push", (evento) => {
  const aviso = leerAviso(evento);
  evento.waitUntil(
    self.registration.showNotification(aviso.titulo, {
      body: "Hay un video nuevo para mirar.",
      icon: "/icons/icon-192.png",
      badge: "/icons/icon-192.png",
      tag: aviso.id,
      data: { url: aviso.url },
    }),
  );
});

async function abrirAviso(destino) {
  const ventanas = await self.clients.matchAll({
    type: "window",
    includeUncontrolled: true,
  });
  for (const ventana of ventanas) {
    if (new URL(ventana.url).origin !== self.location.origin) continue;
    if (typeof ventana.navigate === "function") await ventana.navigate(destino);
    return ventana.focus();
  }
  return self.clients.openWindow(destino);
}

self.addEventListener("notificationclick", (evento) => {
  evento.notification.close();
  const datos = evento.notification.data;
  const ruta =
    datos && typeof datos.url === "string" && datos.url.startsWith("/")
      ? datos.url
      : "/#/videos";
  const destino = new URL(ruta, self.location.origin).href;
  evento.waitUntil(abrirAviso(destino));
});
