# AGENTS.md — Chinito (Unidades, Caracteres y Videos)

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

- 100 % gratis en Cloudflare: un Worker con Static Assets, D1 y el bucket R2 privado `chinito-videos` (binding `VIDEOS`). Los ejercicios de unidades y los caracteres (texto, ejemplos e ilustración SVG) viven en D1. Los mp4, las portadas y el JSON de cada video viven en R2.
- Las migraciones y las semillas **no** forman parte del build ni del deploy. Se aplican a mano sobre `chino-ejercicios-db`.
- El progreso del jugador vive en localStorage. Unidades sigue en las claves `chinito.progreso.v1`, `chinito.lecciones.v1`, `chinito.examenes.v1`, `chinito.validadas.v1` y `chinito.examenes_unidad.v1` (no cambiarlas: hay progreso real). Caracteres usa `chinito.caracteres.<cosa>.v1`. Videos usa `chinito.videos.progreso.v1`. Un reset de una funcionalidad no toca la otra. No se migra el progreso viejo del Apunte (`hsk1_*`).
- Funciona offline (service worker) y es instalable en Android. Al cambiar archivos del shell, subir `VERSION` del SW.
- Router por hash (`#/`, `#/unidades/...`, `#/caracteres/...`, `#/videos/...`) para que el botón Atrás de Android recorra las pantallas.
- Cada push a main despliega solo. Tras desplegar: `curl -I` para verificar Content-Type (html, js, css, mp3, svg) y una prueba en vivo.
- **Secretos**: nunca imprimir ni commitear `.api_token` ni API_TOKEN. No usar Cursor Origin.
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

## Videos

El bucket R2 `chinito-videos` es privado (r2.dev apagado). El Worker lo lee con el binding `VIDEOS`. Las claves reales son `videos/<archivo>` (`unidades-01-07` y `unidades-08-15`, cada uno con `.mp4`, `.json` y `.jpg`).

- `GET /videos` devuelve `{ videos: [{ id, titulo, unidades, duracion_s, poster, video, ejercicios }] }`. Sale de los `.json` del prefijo `videos/`. `poster` y `video` son URLs del Worker (`/videos/<id>.jpg` y `.mp4`), no la clave cruda. `ejercicios` es la cantidad en D1; si la tabla todavía no existe, el catálogo igual responde y el número queda en 0.
- `GET /videos/<nombre>` y `HEAD` sirven el objeto `videos/<nombre>`. `<nombre>` es un solo segmento (`mp4`, `json`, `jpg`, `jpeg` o `webp`): sin barras, sin `..` y sin saltar el prefijo.
- Rango de un solo tramo, el que manda el `<video>`: `bytes=inicio-fin`, `bytes=inicio-` y `bytes=-sufijo`. Respuesta 206 con `Content-Range`, `Content-Length` y `Accept-Ranges: bytes`. Si el rango no entra (o vienen varios separados por coma), 416 con `Content-Range: bytes */tamaño`. `ETag` del objeto e `If-None-Match` → 304. El `Content-Type` sale de `httpMetadata`; si falta, de la extensión. `Cache-Control` público: 1 hora el mp4, 1 día el json y la portada.
- `GET /videos/<id>/ejercicios` lee `ejercicios_video` en D1, ordenados.

El JSON de cada video (clave R2 `videos/<id>.json`) tiene `id`, `titulo`, `unidades` (par desde–hasta), `duracion_s`, `video`, `poster`, `transcripcion` (`inicio_s`, `fin_s`, `personaje`, `hanzi`, `pinyin`, `es`) y `vocabulario` (`hanzi`, `pinyin`, `es`, `unidad`). Los subtítulos salen de esa transcripción (hanzi, pinyin y español).

Los ejercicios usan los tipos que ya renderiza la app. La tabla está en `worker/migrations/0007_videos.sql` y las filas en `seed/videos/ejercicios.sql` (generadas desde `seed/videos/banco.mjs`). No forman parte del deploy: se aplican a mano sobre `chino-ejercicios-db`, en ese orden. Algunos traen `marca_s` (segundos) para volver a ver ese fragmento.

Pantallas: `#/videos`, `#/videos/<id>` y `#/videos/<id>/ejercicios`. El service worker no cachea los mp4 (siempre por red, incluidos los rangos). El JSON, las portadas, el catálogo y los ejercicios sí pueden quedar en caché.
