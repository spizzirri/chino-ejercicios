# AGENTS.md — Chinito (Unidades, Caracteres, Videos y Curiosidades)

## Cómo trabajar

1. **Pensar antes de actuar**: leé el código afectado y explicá el plan en pocas líneas antes de editar.
2. **Ante la duda, preguntar**. No inventar datos, rutas, permisos ni comportamientos; si falta información, se pregunta.
3. Cambios chicos, un tema por PR, con pruebas.

## Código

- Legible por humanos: nombres, comentarios y mensajes **en español** (identificadores sin tildes ni ñ).
- Módulos chicos con una sola responsabilidad (SRP); un archivo por concepto; funciones cortas.
- SOLID: extender con registros (OCP), el núcleo no depende de las funcionalidades (DIP), contratos chicos (ISP), cualquier funcionalidad reemplazable (LSP).
- Patrones GoF solo cuando resuelven un problema real (Strategy, Factory, Observer, Facade, Adapter). Prohibido sobreingeniería: no agregar capas "por si acaso".
- HTML, CSS y JS nativos. Sin librerías ni bundler en el frontend salvo necesidad demostrada y aprobada. Las pruebas pueden usar devDependencies que no se publican.
- Estructura: `web/js/nucleo` (compartido), `web/js/funcionalidades/<nombre>` (cada feature), sin imports cruzados entre features. El armado está en `web/js/arranque.js`, que es el único que registra funcionalidades.
- Contrato de cada funcionalidad: `{ id, titulo, montar(contenedor, contexto), desmontar() }`. El menú lee el registro.

## Infraestructura

- 100 % gratis en Cloudflare: un Worker con Static Assets, D1 y el bucket R2 privado `chinito-videos` (binding `VIDEOS`). Los ejercicios de unidades y los caracteres (texto, ejemplos e ilustración SVG) viven en D1. Los mp4, las portadas y el JSON de cada video viven en R2. Las curiosidades viven en D1 y sus imágenes en el mismo bucket, bajo `curiosidades/`.
- Las migraciones y las semillas **no** forman parte del build ni del deploy. Se aplican a mano sobre `chino-ejercicios-db`.
- El progreso del jugador vive en localStorage y se comparte entre dispositivos con D1 (`GET`/`PUT /progreso`). Unidades sigue en las claves `chinito.progreso.v1`, `chinito.lecciones.v1`, `chinito.examenes.v1`, `chinito.validadas.v1` y `chinito.examenes_unidad.v1` (no cambiarlas: hay progreso real). Caracteres usa `chinito.caracteres.<cosa>.v1`. Videos usa `chinito.videos.progreso.v1`. Un reset de una funcionalidad no toca la otra. No se migra el progreso viejo del Apunte (`hsk1_*`).
- Funciona offline (service worker) y es instalable en Android. Al cambiar archivos del shell, subir `VERSION` del SW.
- Router por hash (`#/`, `#/unidades/...`, `#/caracteres/...`, `#/videos/...`, `#/curiosidades/...`) para que el botón Atrás de Android recorra las pantallas.
- Cada push a main despliega solo. Tras desplegar: `curl -I` para verificar Content-Type (html, js, css, mp3, svg) y una prueba en vivo.
- **Secretos**: nunca imprimir ni commitear `.api_token`, `API_TOKEN` ni `VAPID_PRIVATE_KEY`. No usar Cursor Origin.
- El sitio viejo del Apunte sigue vivo: esta app no lo redirige.

## Reglas de la feature Caracteres (de Damian)

1. El modo aprendizaje **no tiene scroll vertical ni horizontal** en ningún tamaño de pantalla, de 320×568 a 2560×1440, incluido el encabezado del shell (hay prueba).
2. Feedback: animación de 0,25 s + pitido (`pitido()`: seno si acierta, cuadrada si erra); después suena el carácter.
3. Los trazos de MakeMeAHanzi (#171717, `g.trazos`, viewBox 400×400) **no se modifican nunca**; la prueba golden lo vigila.
4. Los cambios grandes de dibujos se muestran a Damian **antes** de mergear. Los arreglos de audio van directo.
5. Google Drive queda fuera de alcance salvo OK explícito.
6. Fuentes del sistema. No cargar Google Fonts.
7. Un carácter nuevo sin mp3 cae a Web Speech `zh-CN`, por la fachada de audio.

## Estilo visual gamificado

Todo cambio de interfaz respeta esto:

- Paleta: rojo chino `#D7263D`, jade `#1F8A70`, dorado `#E6B325`, crema `#FBF6EC`.
- Formas redondeadas y estilo plano. Sin sombras difusas grandes.
- Ilustraciones e iconos: SVG propios en el sprite (`symbol` / `use`). Sin librerías ni CDN.
- Navegación y acciones llevan un icono representativo. Un control no es un link subrayado. El nombre va en `aria-label` y `title`; la etiqueta visible, si entra, queda chica debajo del icono.
- La mascota panda guía. El mapa del camino muestra los nodos y las estrellas.
- El área táctil mide al menos 44 px. Nada se desborda en 320 px de ancho.
- Respetar `prefers-reduced-motion`.

## Ejercicios multi-ítem

Los tipos con varios ítems son `comprension_lectora` (preguntas del párrafo) y `unir_hanzi_pinyin` (pares hanzi-pinyin). No hay otro tipo multi-ítem.

1. **Vidas.** Solo se pierde una vida si se acierta menos del 50 % de los ítems (`aciertos * 2 < total`). Con 3 ítems, 1/3 pierde y 2/3 no; con 4, 1/4 pierde y 2/4 no; con 5, 2/5 pierde y 3/5 no. En un ejercicio de un solo ítem (`opcion_multiple`, `escuchar_elegir`, `ordenar_oracion`) el fallo sigue costando una vida. En `unir_hanzi_pinyin` cada par cuenta como acierto solo si el primer intento de ese hanzi fue el pinyin correcto. Si el jugador acierta al menos la mitad pero no todo, el feedback dice cuántos ítems acertó y que no pierde vida. Lecciones, práctica, exámenes y videos usan la misma cuenta.
2. **Cantidad.** `POST /ejercicios` y `POST /videos/<id>/ejercicios` exigen de 3 a 5 preguntas en `comprension_lectora` (`opciones.preguntas` y `respuesta` del mismo largo) y de 3 a 5 pares en `unir_hanzi_pinyin`. Fuera de ese rango responden 400. El generador de respaldo de videos no arma esos tipos si no llega a 3 ítems, y nunca pasa de 5.
3. **Ordenar.** En `ordenar_oracion` también vale un orden de `alternativas` (array de arrays de fichas) y el intercambio S+T ↔ T+S de una palabra de tiempo (今年, 明年, 去年, 今天, 明天, 昨天, 现在, 上午, 下午, 中午, 晚上) con un sujeto que sea pronombre o nombre claro. La palabra de tiempo no puede quedar después del predicado. Si se acepta la alternativa, no se pierde vida y se muestra el orden original como «También se dice». La columna `alternativas` está en `worker/migrations/0011_alternativas.sql` y se aplica a mano.

## Pruebas y entrega

- **Regla obligatoria.** Todo cambio de la aplicación, sea un desarrollo nuevo o una modificación, incluye pruebas unitarias (convención Dado / Cuando / Entonces) que validen el funcionamiento. Hay que revisar que esas pruebas existan y que `npm run ci` pase en verde antes de pedir el merge.
- `npm test` debe pasar antes de mergear. En Workers Builds el comando de build es `npm test` y el de deploy sigue siendo `npx wrangler deploy`.
- Todo PR a main tiene que pasar `npm run ci` (lo corre GitHub Actions en `.github/workflows/ci.yml`, y se puede correr igual en la máquina). El pipeline, en este orden:
  - `npm run lint`: ESLint flat config, `eslint:recommended`, con globals de browser, service worker o node según la carpeta.
  - `npm run format:check`: Prettier. El CSS no entra: lo mira Stylelint.
  - `npm run stylelint`: `stylelint-config-standard`, con las reglas de formato apagadas para no pelearse con el CSS que ya está.
  - `npm run html`: html-validate sobre los HTML.
  - `npm test`: pruebas de `node:test` con cobertura. Los globs van entre comillas para que el shell no los expanda: así entran todos los fuentes de `web/js` y de `worker/src`, incluido `worker/src/index.js`. Umbrales: 90 % de líneas, 90 % de funciones y 80 % de ramas. Si bajan, el comando falla. Después corren los chequeos de corpus de `scripts/test-*.mjs`.
  - `npm run validate`: JSON de `seed/` y `schema/`, manifiesto PWA (íconos en disco, `standalone`) y que cada URL de `SHELL` exista. Las migraciones y los SQL de `seed/` se aplican a un D1 local nuevo (`wrangler d1 execute --local`).
  - `npm run secrets`: gitleaks. El token de la API no va en el repo.
  - `npm run audit:high`: `npm audit` desde high, solo devDependencies.
  - `npm run worker:check`: `wrangler deploy --dry-run`, sin credenciales.
- `tsc --checkJs` no está en el pipeline. Con los imports absolutos (`/js/...`) y sin anotaciones de DOM tira más de cien errores que no dicen si la app anda. Meterlo en serio es otro trabajo, con JSDoc, no un flag permisivo.
- Cada prueba unitaria de `pruebas/` sigue Dado / Cuando / Entonces:
  - `describe("Dado …")` arma el contexto.
  - `test("cuando …, entonces …")` cubre un solo comportamiento.
  - Adentro van las secciones `// Dado`, `// Cuando` y `// Entonces`.
  - Aserciones de `node:assert/strict`. Si el resultado es un objeto o una lista, `deepEqual` del valor completo.
  - Los umbrales van en una tabla: un `test` por fila. Sin `if` que decida qué afirmar.
  - Helpers y builders con nombres en español. No leer una hoja CSS con una regex: o se mide el estilo calculado sobre el elemento, o se prueba el comportamiento. Si no hay nada observable, ese caso no se testea.
- Cambios simples: sin pruebas visuales innecesarias.
- Explicar brevemente a Damian las decisiones de arquitectura (quiere aprender).
- Mensajes a Damian: español rioplatense, cortos y claros.

## Lecciones tras un integrador

Si se aprueba un examen integrador 1–K, las unidades 1..K quedan en `chinito.validadas.v1` y **todas** sus lecciones se pueden jugar, aunque no estén completadas. La unidad K+1 se abre y adentro las lecciones siguen abriéndose de a una. El examen de una sola unidad aprueba esa unidad y abre la siguiente; no libera las lecciones internas. El mapa (`camino.js`), la ficha de la unidad y las rutas `#/unidades/<n>/leccion/<l>` usan la misma regla (`leccionesLibres`).

El próximo paso del mapa no marca lecciones salteadas de unidades validadas. Recorre las unidades en orden y, en la unidad en curso, sigue este orden: primera lección pendiente, examen de esa unidad (`chinito.examenes_unidad.v1`), integrador si esa unidad lo tiene (`chinito.examenes.v1`; hoy en 2, 4, 6, 8, 10, 12, 14 y 15) y recién después la primera lección de la unidad siguiente.

## Progreso compartido

La app no tiene login: hay un solo perfil. Cualquier dispositivo lee y escribe el mismo documento. El `API_TOKEN` no va en el frontend.

La migración `worker/migrations/0010_progreso.sql` no se aplica en el deploy. Después del merge, a mano:

```
npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0010_progreso.sql
```

Tabla `progreso`: `id` (TEXT, PK, siempre `unico`), `documento` (JSON) y `actualizado_en`.

- `GET /progreso` es público. Devuelve `{ progreso, actualizado_en }`. Si no hay fila o la tabla todavía no existe, `progreso` es el documento vacío y no rompe. `Cache-Control: no-store`.
- `PUT /progreso` es público. Cuerpo: el documento o `{ progreso: ... }`. Tiene que ser JSON objeto y no pasar de 512 KB; si no, 400. El Worker **fusiona** con lo ya guardado (unión y máximos) para que un dispositivo atrasado no pise avances. 201 la primera vez, 200 después. Si falta la tabla, 503.

El documento tiene `unidades`, `caracteres`, `videos`, `resets` y `marcas` (milisegundos por sección).

Claves que se sincronizan: las cinco de unidades, `chinito.caracteres.niveles.v1`, `chinito.caracteres.racha.v1`, `chinito.caracteres.dominados.v1` y `chinito.videos.progreso.v1`. Quedan afuera las preferencias de dispositivo (hoy no hay una clave de sonido) y los metadatos locales `chinito.sync.resets.v1`, `chinito.sync.marcas.v1` y `chinito.sync.pendiente.v1` (estos dos primeros viajan dentro del documento).

localStorage sigue siendo la copia local y la app anda offline. Al abrir, al volver a primer plano y al recuperar conexión se baja el remoto y se fusiona. Después de cada cambio se sube con debounce. Si no hay red, queda `chinito.sync.pendiente.v1` y se reintenta.

Fusión (idempotente):

- Conjuntos (lecciones, validadas, dominados, videos vistos): unión.
- Mejores puntajes, récords, intentos y aciertos: máximo (no se suman: sincronizar dos veces no duplica).
- Un examen aprobado en cualquier lado queda aprobado.
- Fechas (`fecha`, `ultimo`, `cuando`): la más nueva.
- Racha actual: la del lado con actividad más reciente; el récord es el máximo.
- Nunca se reemplaza un progreso con uno vacío, salvo un reset.

Reset: `resetear` de una sección guarda `resets.<seccion> = ahora`. En la fusión, los datos de esa sección con `marcas.<seccion> <= reset` se descartan. Un avance posterior al reset sí se conserva. Así el reset viaja y no reaparece desde el servidor ni desde otro dispositivo.

Si la fusión cambia lo que se ve (unidades o lecciones habilitadas), se vuelve a pintar la ruta actual.

El service worker pide `/progreso` siempre a la red y no guarda la respuesta. `VERSION` del SW: `chinito-v27-orden-alternativo`. Hay que sumar `/progreso` a `run_worker_first`.

## Videos

El bucket R2 `chinito-videos` es privado (r2.dev apagado). El Worker lo lee con el binding `VIDEOS`. No hay `index.json`: `GET /videos` lista el prefijo `videos/` con `list()` y paginación por `cursor` hasta recorrerlo entero.

Un video entra al catálogo solo si existen las tres claves `videos/<id>.json`, `videos/<id>.mp4` y `videos/<id>.jpg`. El id sale del nombre del archivo y tiene que coincidir con el `id` del JSON. Sirven el slug histórico (`unidades-01-07`, `unidades-08-15`) y el semanal `AAAA-MM-DD_unidades-XX-YY` (minúsculas, guiones y un `_`). `videos/index.json` no se usa como índice ni como video.

El JSON puede traer `fecha` (`AAAA-MM-DD`). El catálogo se ordena por esa fecha, de la más nueva a la más vieja. Los que no tienen `fecha` (o la traen inválida) quedan al final, en el orden en que aparecieron en el listado. La fecha del id semanal no se infiere: si no está el campo, el video va con los que no tienen fecha. La ficha pública es `{ id, titulo, unidades, duracion_s, poster, video, ejercicios, fecha? }`. `poster` y `video` son URLs del Worker (`/videos/<id>.jpg` y `.mp4`). `ejercicios` es la cantidad en D1; si la tabla todavía no existe, el catálogo igual responde y el número queda en 0.

La respuesta de `GET /videos` se guarda ~5 minutos (`Cache-Control: public, max-age=300` y la Cache API del edge, `caches.default`) para no listar R2 en cada request. En la lista, un video con `fecha` de menos de 7 días muestra el badge **Nuevo** (el día se cuenta en el calendario local).

- `GET /videos/<nombre>` y `HEAD` sirven el objeto `videos/<nombre>`. `<nombre>` es un solo segmento (`mp4`, `json`, `jpg`, `jpeg` o `webp`): sin barras, sin `..` y sin saltar el prefijo.
- Rango de un solo tramo, el que manda el `<video>`: `bytes=inicio-fin`, `bytes=inicio-` y `bytes=-sufijo`. Respuesta 206 con `Content-Range`, `Content-Length` y `Accept-Ranges: bytes`. Si el rango no entra (o vienen varios separados por coma), 416 con `Content-Range: bytes */tamaño`. `ETag` del objeto e `If-None-Match` → 304. El `Content-Type` sale de `httpMetadata`; si falta, de la extensión. `Cache-Control` público: 1 hora el mp4, 1 día el json y la portada.
- `GET /videos/<id>/ejercicios` lee `ejercicios_video` en D1, ordenados. Si no hay filas para ese `video` (o la tabla todavía no existe), lee `videos/<id>.json` y arma ejercicios determinísticos (vocabulario, quién lo dijo, ordenar la frase y comprensión). El mismo JSON siempre da los mismos ids y opciones. La respuesta trae `origen: "guion"`. Si tampoco hay guion usable, `{ video, ejercicios: [] }`.

El JSON de cada video (clave R2 `videos/<id>.json`) tiene `id`, `titulo`, `unidades` (par desde–hasta), `duracion_s`, `fecha?`, `video`, `poster`, `transcripcion` (`inicio_s`, `fin_s`, `personaje`, `hanzi`, `pinyin`, `es`) y `vocabulario` (`hanzi`, `pinyin`, `es`, `unidad`). Los subtítulos salen de esa transcripción (hanzi, pinyin y español).

Los ejercicios usan los tipos que ya renderiza la app. La tabla está en `worker/migrations/0007_videos.sql` (no hace falta otra migración para publicar). Las filas de los dos videos históricos están en `seed/videos/ejercicios.sql` (generadas desde `seed/videos/banco.mjs`). No forman parte del deploy: se aplican a mano sobre `chino-ejercicios-db`. Algunos traen `marca_s` (segundos) para volver a ver ese fragmento.

### POST /videos/<id>/ejercicios

Reemplaza el conjunto de ejercicios de ese `video_id`. Mismo Bearer que `POST /ejercicios` (`API_TOKEN`). Es idempotente: un batch de D1 (transacción) borra las filas de ese video e inserta las nuevas. Mandarlo dos veces no duplica. No borra ejercicios de otros videos. Si un `id` ya pertenece a otro video, responde 409 y no toca nada.

Sin token o con un token que no coincide: 401 `{ "error": "No autorizado" }`.

Cuerpo canónico:

```json
{
  "ejercicios": [
    {
      "id": "vid-0107-01",
      "orden": 1,
      "tipo": "opcion_multiple",
      "consigna": "¿Quién dice que hoy es martes?",
      "opciones": ["安妮", "小语", "李文", "王老师"],
      "respuesta": "安妮",
      "tema": "Video · Unidades 1–7",
      "explicacion": "安妮 dice que es martes.",
      "marca_s": 29.15
    }
  ]
}
```

También acepta un array pelado o un solo ejercicio (el mismo criterio que `POST /ejercicios`). `id` y `orden` son opcionales: si falta el orden, usa la posición (desde 1); si falta el id, arma `<videoId>-001`. Tipos: `opcion_multiple`, `unir_hanzi_pinyin`, `ordenar_oracion`, `escuchar_elegir`, `comprension_lectora`, con las mismas reglas de opciones y respuesta que el banco de unidades. `marca_s` es opcional (segundos, 0 a 86400). Máximo 100 por request. `id` y `orden` no se pueden repetir en el lote.

Respuesta 201 la primera vez que ese video no tenía filas, 200 si reemplaza:

```json
{ "video": "unidades-01-07", "guardados": 1, "ids": ["vid-0107-01"] }
```

400 si el JSON no parsea (`{ "error": "JSON inválido" }`), si el cuerpo no trae ejercicios, o si la validación falla:

```json
{
  "error": "Validación fallida",
  "detalles": [
    { "index": 0, "errores": ["consigna es obligatoria (máx. 1000)"] }
  ]
}
```

Pantallas: `#/videos`, `#/videos/<id>` y `#/videos/<id>/ejercicios`. El id semanal entra en las tres. El service worker pide `GET /videos` network-first (si no hay red, sirve la copia de `chinito-api-v7`) y no cachea los mp4 (siempre por red, incluidos los rangos). El JSON, las portadas y los ejercicios sí pueden quedar en caché.

## Curiosidades

Píldoras de cultura china (las que arma Chinito_cultura). El texto está en D1 (`curiosidades`, migración `worker/migrations/0009_curiosidades.sql`, a mano y fuera del deploy). Las imágenes están en el bucket privado `chinito-videos` (binding `VIDEOS`), con la clave `curiosidades/<archivo>`, así no hace falta otro bucket. Hay que sumar `/curiosidades` y `/curiosidades/*` a `run_worker_first`.

La migración no se aplica en el deploy. Después del merge, a mano:

```
npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0009_curiosidades.sql
```

Tabla `curiosidades`: `id` (TEXT, PK), `fecha` (`AAAA-MM-DD`), `categoria`, `titulo`, `emoji` (opcional), `cuerpo`, `imagen` (solo el archivo, por ejemplo `001.jpg`; null si no hay), `fuentes` (JSON, default `[]`) y `creado_en`.

`GET /curiosidades` es público. Orden: `fecha DESC, id DESC`. Si la tabla todavía no existe, `{ curiosidades: [] }` y no rompe. Cada ítem trae `imagen_url` (`/curiosidades/imagenes/<imagen>` o `null`) y `fuentes` ya parseado (array). `Cache-Control: public, max-age=300`.

`GET /curiosidades/imagenes/<archivo>` y `HEAD` sirven `curiosidades/<archivo>` desde R2. Un solo segmento, extensión `jpg`, `jpeg`, `png` o `webp`: sin `/` ni `..`. `ETag` e `If-None-Match` → 304. `Content-Type` desde `httpMetadata` o, si falta, desde la extensión. `Cache-Control: public, max-age=86400`.

### POST /curiosidades

Mismo Bearer que `POST /ejercicios` (`API_TOKEN`). Sin token o con uno que no coincide: 401 `{ "error": "No autorizado" }`.

Acepta una píldora suelta, un array o `{ curiosidades: [...] }`. Es idempotente: `INSERT ... ON CONFLICT(id) DO UPDATE` (no toca `creado_en`). Mandarla dos veces actualiza y no duplica. Máximo 100 por request. `id` no se puede repetir en el lote.

Cuerpo canónico:

```json
{
  "curiosidades": [
    {
      "id": "2026-10-29-sai-weng",
      "fecha": "2026-10-29",
      "categoria": "proverbios/chengyu",
      "titulo": "塞翁失马 — el viejo de la frontera pierde su caballo",
      "emoji": "🐎",
      "cuerpo": "Texto en párrafos.\n\n**Negrita** y *cursiva*.\n\n- un ítem",
      "imagen": "sai-weng.jpg",
      "fuentes": [
        { "titulo": "Huainanzi", "url": "https://ejemplo.test/huainanzi" },
        "Una fuente sin link"
      ]
    }
  ]
}
```

Reglas: `id` hasta 80, minúsculas, números y guiones. `fecha` un día real `AAAA-MM-DD`. `categoria` obligatoria (máx. 80; letras, números, espacio, `/` y `-`). `titulo` obligatorio (máx. 200). `cuerpo` obligatorio (máx. 8000). `emoji` opcional (hasta 16). `imagen` opcional: archivo `jpg`, `jpeg`, `png` o `webp`, sin carpetas. `fuentes` opcional (si falta, `[]`): hasta 20 textos (máx. 500) o `{ titulo, url? }`. Si `url` está, tiene que ser `http` o `https`.

El JSON de `spizzirri/pildoras-chinas` usa otras claves. Al cargarlo: `date` → `fecha`, `category` → `categoria`, `title` → `titulo`, `body` → `cuerpo`, `image` → `imagen` (solo el nombre, sin `imagenes/`), `sources[].title` → `fuentes[].titulo`, `sources[].url` → `fuentes[].url`. `id` y `emoji` quedan igual.

Respuesta 201 si ninguno de esos `id` existía, 200 si actualiza alguno:

```json
{ "guardadas": 1, "ids": ["2026-10-29-sai-weng"] }
```

400 si el JSON no parsea (`{ "error": "JSON inválido" }`), si no hay píldoras, o si la validación falla:

```json
{
  "error": "Validación fallida",
  "detalles": [{ "index": 0, "errores": ["titulo es obligatorio (máx. 200)"] }]
}
```

### PUT /curiosidades/imagenes/<archivo>

Mismo Bearer. 401 sin token o con uno inválido.

Cuerpo binario. `Content-Type` `image/jpeg`, `image/png` o `image/webp` (puede traer parámetros, por ejemplo `charset`). La extensión del archivo tiene que coincidir con ese tipo. Nombre inválido, tipo inválido, extensión que no coincide, cuerpo vacío o más de 5 MB: 400. Se guarda en `curiosidades/<archivo>` con `httpMetadata.contentType`. 201 la primera vez, 200 si reemplaza:

```json
{ "imagen": "sai-weng.jpg", "clave": "curiosidades/sai-weng.jpg" }
```

Pantallas: `#/curiosidades` (grilla de tarjetas, y chips de categoría si hay más de una) y `#/curiosidades/<id>` (párrafos, lista y fuentes; link solo si la URL es http o https). El service worker pide `GET /curiosidades` network-first (si no hay red, la copia de `chinito-api-v7`, y si tampoco hay copia, `{ curiosidades: [], offline: true }`). `/curiosidades/imagenes/` va network-first y se guarda en la caché del shell para poder verlas offline.

## Avisos push

Web Push nativo, sin librerías. El mismo Worker firma el JWT ES256 (VAPID, RFC 8292) y cifra el cuerpo con `aes128gcm` (RFC 8291) usando WebCrypto. El navegador descifra antes de entregar el evento `push`.

Claves, generadas con `node scripts/generar-vapid.mjs`:

- `VAPID_PUBLIC_KEY` en `vars` de `wrangler.jsonc`: punto P-256 sin comprimir, base64url (65 bytes, empieza en `0x04`).
- `VAPID_SUBJECT` en `vars`: `https://chino-ejercicios.spizzirri.workers.dev`.
- `VAPID_PRIVATE_KEY` es un secret, el escalar de 32 bytes en base64url. `npx wrangler secret put VAPID_PRIVATE_KEY`. Nunca va en el repo.
- `API_TOKEN` (secret que ya existe) protege `POST /push/probar`.

La migración no se aplica en el deploy. Después del merge, a mano:

```
npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0008_push.sql
```

`push_suscripciones` guarda `endpoint` (único), `p256dh`, `auth` y `creado`. `push_estado` guarda una sola fila: el último video avisado (`video_id`, `fecha`).

Endpoints (también hay que listarlos en `run_worker_first`):

- `GET /push/clave` devuelve `{ clave }` con la pública, para `pushManager.subscribe`.
- `POST /push/suscribir` público. Cuerpo `{ endpoint, keys: { p256dh, auth } }`, como `PushSubscription.toJSON()`. Máximo 4 KB. Si el endpoint ya existe, actualiza las claves.
- `POST /push/desuscribir` público. Cuerpo `{ endpoint }`.
- `POST /push/probar` con `Authorization: Bearer <API_TOKEN>`. Manda `{ titulo, id, url }` de prueba a cada suscripción. Sin suscripciones responde `{ enviados: 0, fallidas: 0, borradas: 0 }`.

El cron `0 * * * *` (handler `scheduled`) usa el mismo `list()` paginado y el mismo trío `.json` + `.mp4` + `.jpg` que `GET /videos`, incluidos los ids semanales. La fecha es la del JSON (`AAAA-MM-DD`); si no hay, el día UTC de la subida más nueva. Si `push_estado` está vacío, guarda el más nuevo y no avisa (así no suenan los videos viejos). Si hay completos más nuevos, manda un push por cada uno —del más viejo al más nuevo— a todas las suscripciones, borra las que responden 404 o 410, y actualiza `push_estado`. Si faltan las claves y hay alguien suscrito, no marca el video: el cron lo reintenta.

En `#/videos` la campana pide permiso solo con el toque, y se puede apagar. Si el navegador no tiene Push o el permiso está denegado, el botón lo dice y no insiste. El service worker muestra la notificación con el título del video, el ícono de la app y `tag` = id. Al tocarla, enfoca una ventana de la app (o abre una) en `#/videos/<id>`.
