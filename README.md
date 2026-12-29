# Chinito HSK 1 (3.0)

PWA para jugar ejercicios de chino HSK 1 (versión 3.0), instalable en Android.

- **App:** https://chino-ejercicios.spizzirri.workers.dev
- **API:** misma URL, rutas `/ejercicios`, `/temas`, `/unidades` y `/caracteres`.

## Arquitectura (y por qué)

```
Android / navegador ──► Cloudflare Worker "chino-ejercicios"
                          ├─ /ejercicios, /temas, /unidades, /caracteres → Worker → D1
                          └─ todo lo demás        → Static Assets (carpeta web/)
```

El frontend es una PWA con menú (`#/`), **Unidades y lecciones** (`#/unidades/...`) y **Practicar caracteres** (`#/caracteres` y `#/caracteres/aprender`). El router es por hash para que el Atrás de Android recorra las pantallas. El núcleo (`web/js/nucleo`) no importa funcionalidades; `web/js/arranque.js` es el que las registra. Cada funcionalidad expone `{ id, titulo, montar, desmontar }`.

- **Un solo Worker con Static Assets en vez de Pages + Worker:** mismo origen para app y API (sin líos de CORS), un solo deploy y sigue siendo gratis. Es lo que Cloudflare recomienda hoy para proyectos nuevos.
- **Los ejercicios viven en D1, no en el repo:** separar _datos_ de _código_. Publicar un ejercicio es un `POST`, no un commit: no hay merge ni redeploy.
- **Frontend sin librerías ni build:** HTML, CSS y ES modules nativos. Lo que ves en `web/` es lo que se sirve.
- **Offline:** el service worker precachea la app y usa _network-first_ para la API: con red ves lo último de D1; sin red, lo último que bajaste.
- **Progreso en localStorage:** sin login ni backend de usuarios. Si algún día hace falta ranking, se agrega aparte.
- **Audio:** MP3 pregrabados en web/audio/ (grabaciones nativas de Audio-CMN + voz neural Edge TTS, ver /creditos.html), servidos por Static Assets y cacheados cache-first por el service worker. Clave = texto (+ pinyin si es un carácter polifónico) → archivo, vía audio/manifest.json. Si un texto no tiene MP3 (ejercicio nuevo por POST /ejercicios) o falla, cae a Web Speech API zh-CN. Scripts en audio_gen/ y scripts/test-audio.mjs.

## Estructura

```
web/                         PWA (index.html, styles.css, config.js, sw.js, manifest, js/, icons/, audio/)
web/.assetsignore            Qué no publicar como asset
wrangler.jsonc               Config de `npx wrangler deploy` (raíz del repo)
worker/src/index.js          API + entrega de estáticos
worker/migrations/           Esquema de D1 (no se aplica en el deploy)
schema/                      JSON Schema de los ejercicios
seed/                        Ejercicios iniciales
scripts/publicar.sh          Publica un JSON de ejercicios con curl
scripts/preparar-deploy.mjs  Respaldo manual de assets por API
```

## Formato de un ejercicio

Campos comunes: `id` (opcional; si falta se genera un UUID, si existe se actualiza), `tipo`, `consigna`, `opciones`, `respuesta`, `tema`, `fecha` (`YYYY-MM-DD`), `explicacion` (opcional), `audio` (opcional, texto en chino para TTS).

| tipo                  | opciones                                       | respuesta                                                                                                                        |
| --------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `opcion_multiple`     | array de 2 a 6 strings                         | string, una de las opciones                                                                                                      |
| `unir_hanzi_pinyin`   | array de 3 a 5 pares `{ "hanzi", "pinyin" }`   | objeto `{ hanzi: pinyin }` con los mismos pares                                                                                  |
| `ordenar_oracion`     | array de 2 a 12 tokens                         | array con los mismos tokens en el orden correcto. Opcional: `alternativas`, array de otros órdenes válidos con las mismas fichas |
| `escuchar_elegir`     | array de 2 a 6 strings (+ `audio` obligatorio) | string, una de las opciones                                                                                                      |
| `comprension_lectora` | `{ texto, preguntas }` con 3 a 5 preguntas     | array con la opción correcta de cada pregunta                                                                                    |

Ejemplos:

```json
{ "tipo": "opcion_multiple", "consigna": "¿Qué significa 你好?", "opciones": ["Hola","Gracias","Adiós"], "respuesta": "Hola", "tema": "Saludos", "fecha": "2026-12-11", "audio": "你好" }
{ "tipo": "unir_hanzi_pinyin", "consigna": "Uní cada hanzi con su pinyin.", "opciones": [{"hanzi":"你好","pinyin":"nǐ hǎo"},{"hanzi":"谢谢","pinyin":"xièxie"}], "respuesta": {"你好":"nǐ hǎo","谢谢":"xièxie"}, "tema": "Saludos", "fecha": "2026-12-11" }
{ "tipo": "ordenar_oracion", "consigna": "Ordená: «Yo como arroz».", "opciones": ["米饭","我","吃"], "respuesta": ["我","吃","米饭"], "tema": "Comida y vida diaria", "fecha": "2026-12-11" }
{ "tipo": "escuchar_elegir", "consigna": "Escuchá y elegí.", "audio": "谢谢", "opciones": ["Gracias","Hola"], "respuesta": "Gracias", "tema": "Saludos", "fecha": "2026-12-11" }
```

El esquema completo está en `schema/ejercicio.schema.json`.

## API

- `GET /ejercicios?tipo=&tema=&desde=&hasta=&limit=100&offset=0` → `{ ejercicios, total }` (pública, `limit` máx. 500).
- `GET /ejercicios/:id` → un ejercicio o 404.
- `GET /temas` → `{ temas: [{ tema, cantidad }] }`.
- `POST /ejercicios` con `Authorization: Bearer <API_TOKEN>`. Acepta un objeto, un array o `{ ejercicios: [...] }`. Valida todo; si algo falla devuelve 400 con `detalles` y no guarda nada. Si sale bien: 201 `{ guardados, ids }` (upsert por `id`, en una sola transacción).

### Caracteres

Los caracteres (texto, ejemplos e ilustración SVG) viven en D1, no en un JSON estático, para que se puedan publicar personajes nuevos sin redeploy.

- `GET /caracteres` → `{ categorias, caracteres, total }`. Cada carácter trae hanzi, pinyin, significado, categoría, nivel (HSK, hoy 1), orden, radicales, mnemotecnia, ejemplo y ejemplos. **No** incluye el SVG.
- `GET /caracteres/:hanzi/ilustracion` → el SVG (`image/svg+xml`), con `Cache-Control` y `ETag`. 404 si no hay dibujo.
- `POST /caracteres` con `Authorization: Bearer <API_TOKEN>`. Acepta un objeto, un array o `{ caracteres: [...] }` (máximo 100). Upsert por `hanzi`. Obligatorios: `hanzi`, `pinyin`, `significado`, `categoria` (id en minúsculas). Opcionales: `nivel` (1–9), `orden`, `uso`, `radicales` (`[[símbolo, nombre]]`), `mnemotecnia`, `ejemplo` (`[hanzi, pinyin, español]`), `ejemplos` (hasta 12 de esos tríos; si viene la clave, reemplaza las oraciones), `ilustracion` (SVG `viewBox="0 0 400 400"`, sin script; si trae `g.trazos`, el trazo sigue en `#171717`). Si no mandás ilustración o ejemplo en una actualización, se conservan los anteriores. 201 `{ guardados, hanzi }`. 400 con `detalles` si algo no valida. 401 sin token.

Ejemplo:

```json
{
  "hanzi": "你",
  "pinyin": "nǐ",
  "significado": "vos",
  "categoria": "pronombres",
  "nivel": 1
}
```

El service worker guarda esas respuestas (red primero, caché si no hay red) y los mp3 de `web/audio/caracteres/` (nombre = codepoints en hex unidos por `-`). Un carácter sin mp3 cae a Web Speech `zh-CN`.

Aplicar a producción **a mano**, en este orden, sobre `chino-ejercicios-db` (no forma parte del deploy):

1. `worker/migrations/0006_caracteres.sql`
2. `seed/caracteres/00-categorias.sql`
3. `seed/caracteres/01-caracteres.sql` … `06-caracteres.sql`

```bash
npx wrangler d1 execute chino-ejercicios-db --remote --file=worker/migrations/0006_caracteres.sql
npx wrangler d1 execute chino-ejercicios-db --remote --file=seed/caracteres/00-categorias.sql
# y así con 01 … 06
```

Regenerar la semilla (determinista) después de editar `herramientas/fuentes/`: `node herramientas/semilla-caracteres.mjs`. Los trazos de los SVG tienen que seguir iguales a `illustrations.js`; lo vigila `pruebas/trazos.test.mjs`.

Los mp3 del apunte están en `web/audio/caracteres/` y no se deduplicaron contra `web/audio/`: 231 son byte a byte iguales a grabaciones que ya están en el manifiesto de unidades, pero el nombre y la forma de buscarlos son distintos. Queda para más adelante. Para regenerar dibujos hace falta MakeMeAHanzi (`graphics.txt` de https://github.com/skishore/makemeahanzi) en `herramientas/ilustraciones/mmah/`; no se commitea.

Publicar un archivo:

```bash
API_TOKEN=xxxx ./scripts/publicar.sh seed/ejercicios-iniciales.json
```

## Despliegue

Cada push a `main` se publica con [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/). No hay build del frontend: lo que está en `web/` es lo que se sirve. En el Worker `chino-ejercicios`, **Settings → Build**:

| Ajuste             | Valor                 |
| ------------------ | --------------------- |
| Rama de producción | `main`                |
| Directorio raíz    | `/`                   |
| Comando de build   | `npm test`            |
| Comando de deploy  | `npx wrangler deploy` |

Workers Builds instala las dependencias de `package.json` y corre `npm test` en la raíz. Si las pruebas fallan, no despliega. El deploy sigue siendo `npx wrangler deploy`. `wrangler.jsonc` reproduce el Worker: estáticos de `web/` (incluido `web/audio/`), la API (`/ejercicios`, `/temas`, `/unidades`, `/caracteres`) y el binding D1 `DB` a `chino-ejercicios-db`. No declara migraciones ni `vars`. Un deploy no toca los datos de D1 ni corre semillas. El secreto `API_TOKEN` no está en el repo; `wrangler deploy` no lo borra.

`scripts/preparar-deploy.mjs` queda solo como respaldo manual (manifiesto y lotes para subir assets por la API). No lo usa Workers Builds. Las migraciones de `worker/migrations/` tampoco forman parte del deploy.

## Unidades del libro y exámenes (dic 2026)

- Ejercicios alineados a las 15 lecciones de 《新HSK教程 1》 (campo `unidad` 1..15). Seed: `seed/ejercicios-libro.json`, generado con `node scripts/generar-ejercicios-libro.js` y verificado con `node scripts/verificar-ejercicios.js` (esquema, sin vocabulario de unidades posteriores, `ordenar_oracion` sin solución visible).
- 5.º tipo `comprension_lectora`: `opciones = { texto, pinyin?, preguntas: [{ pregunta, opciones[] }] }`, `respuesta = [correcta por pregunta]`, `audio = párrafo`.
- API: `GET /ejercicios?unidad=N`, `?unidad_hasta=K` y `GET /unidades`.
- Exámenes integradores acumulativos (1–2, 1–4, … 1–14, final 1–15), siempre abiertos, de 20 a 50 preguntas. Con ≥ 80 % las unidades 1..K quedan "validadas por examen" (localStorage).
- Bloqueo progresivo: la Unidad N (N>=2) exige aprobar 1..N-1, ya sea con su Examen de la Unidad (14 preguntas, >=80%, localStorage chinito.examenes_unidad.v1) o con un integrador 1–K (K>=u). Los 8 integradores están siempre abiertos. Test: node scripts/test-bloqueo.mjs.
- Migraciones: `0002_unidades.sql` (columna `unidad`) y `0003_comprension_lectora.sql` (recrea la tabla con el CHECK nuevo).

## Lecciones y teoría por unidad (dic 2026, v3)

- Cada unidad tiene **4 lecciones** (1–3: las tres escenas/temas del libro; 4: lectura y comprensión) y una sección **Teoría y ejemplos** (objetivos, vocabulario, gramática del 小语讲堂 con ejemplos y diálogos del libro).
- D1: columna ejercicios.leccion (+ índice unidad, leccion) y tabla unidades_teoria (migración 0004_lecciones_teoria.sql).
- API: GET /ejercicios?unidad=3&leccion=2 · GET /unidades (15 unidades con lecciones y cantidades) · GET /unidades/:n (teoría completa) · PUT /unidades/:n y POST /unidades/teoria (carga masiva, con Authorization: Bearer <API_TOKEN>).
- Generar y verificar: node scripts/generar-lecciones.js && node scripts/verificar-ejercicios.js (fuentes: scripts/teoria-libro-a.js, teoria-libro-b.js, ejercicios-extra-lecciones.js; pinyin con scripts/pinyin.js).

## v5 · Vidas, banco x4 y ordenar con arrastre (dic 2026)

- **Banco x4:** cada Lección 1–3 tiene 26 ejercicios (1170 de práctica) + 49 lecturas (2 en U1–6, 3 en U7–10, 5 en U11–15) = 1219. Se generan con `node scripts/generar-lecciones.js` (usa `scripts/ampliar-banco.js`: vocabulario por lección, diálogos y ejemplos de gramática del libro).
- **Juego al azar:** cada partida de L1–L3 saca 8 al azar (ponderando fallados y nuevos, `muestrear()` en `storage.js`); L4 mezcla las lecturas; los exámenes se arman al azar en cada intento.
- **Vidas:** 3 por lección. Exámenes de unidad e integradores: 2 vidas = 1 solo fallo permitido; al 2.º fallo termina como no aprobado.
- **ordenar_oracion:** `opciones` suma 2–3 fichas distractoras (superset de `respuesta`, máx. 16) y el campo opcional `pinyin` (migración `0005_pinyin.sql`) se muestra recién al comprobar. Las fichas colocadas se reordenan arrastrando (Pointer Events, anda en Android) y se sacan con un toque. También se acepta `alternativas` (migración `0011_alternativas.sql`) y el intercambio de una palabra de tiempo con el sujeto (今年她十二岁 / 她今年十二岁).
- **API:** `POST /ejercicios/limpiar` con token y `{ conservar: [ids] }` borra los ejercicios con unidad que ya no están en el seed.
- **Tests:** `node scripts/verificar-ejercicios.js`, `node scripts/test-bloqueo.mjs` (bloqueo, vidas, muestreo, distractores) y `node scripts/test-ordenar-teoria.mjs` (teoría sin "[object …]" y ordenar con arrastre, en un DOM falso).

## v6 · Arreglo "no carga" (dic 2026)

- **Causa:** el deploy de v5 subió los estáticos con `Content-Type: application/octet-stream`. Chrome descargaba el HTML en vez de mostrarlo, rechazaba los módulos ES (exigen MIME JavaScript) y el service worker no se podía registrar.
- **Regla de deploy por API:** al subir assets (`/workers/assets/upload?base64=true`) cada parte multipart debe llevar su `Content-Type` real (text/html, text/javascript, text/css, image/png…). Con `wrangler deploy` esto es automático. Después de deployar, verificar con `curl -I` que `/`, `/js/app.js` y `/sw.js` no devuelvan octet-stream.
- **SW v6 (`chinito-v6-network-first`):** ya no precachea `/index.html` (el Worker lo redirige con 307); estáticos en network-first con caché de respaldo offline (no mezcla módulos viejos y nuevos); `app.js` recarga una vez cuando un SW nuevo toma el control.

## v7 · Hablantes por línea y palabras tocables (dic 2026)

- **Lecturas por hablante:** `comprension_lectora.opciones.lineas` (opcional) = `[{ hablante, hanzi, pinyin?, es? }]`: un turno por línea, `hablante: ""` = narración. Concatenadas deben reconstruir `opciones.texto` (el Worker lo valida; el esquema `schema/ejercicio.schema.json` lo documenta). No hace falta migración (vive dentro del JSON de `opciones`). Si un ejercicio se publica sin `lineas`, la app usa el mismo parser (`web/js/lineas.js`: detecta `X说/问/对…说：“…”`, `X：“…”`, resuelve 他/她 al sujeto de la primera oración y unifica 小雪/刘小雪). `generar-lecciones.js` lo calcula con ese mismo módulo.
- **Colores:** un color por hablante en orden de aparición (azul, ladrillo, verde, violeta, turquesa, marrón; todos ≥ 4,5:1 sobre los fondos de la app); la narración va en el color normal. En Teoría → Diálogos también.
- **Palabras tocables:** `web/js/palabras.js` segmenta por coincidencia más larga contra el vocabulario acumulado de las unidades 1..N (`/unidades/:n`, cacheado por el SW) y, si no hay palabra, por carácter (pinyin por sílaba de las palabras que lo contienen). `popup.js` muestra hanzi, pinyin, significado y 🔊. Solo en lecciones y Teoría: **no** en exámenes, y en `ordenar_oracion` solo después de comprobar.
- **Tests:** `node scripts/test-lineas.mjs` (parser, paleta/contraste, segmentador, render, sin glosas anticipadas, validación del Worker).
- **Deploy:** SW `chinito-v7-hablantes-palabras`. Tras deployar por API: `curl -I` de `/`, cada `/js/*.js`, `/styles.css` y el manifest (nada de octet-stream; ojo: tarda unos segundos en propagar). Luego publicar las lecturas con `./scripts/publicar.sh`.

## v8 · "% realizado" por lecciones (dic 2026)

- Se quitaron las estadísticas del inicio (respondidos / % aciertos / racha) y la pantalla **Progreso** (botón, vista y CSS).
- El inicio muestra **"X % realizado"** = lecciones completadas / lecciones 1–3 que existen en los datos (hoy 15 × 3 = 45). No cuenta ejercicios (el banco es x4) ni la Lección 4 de lectura.
- **Lección completada:** terminaste una partida de esa lección sin quedarte sin vidas (`chinito.lecciones.v1` en localStorage). Retrocompatible: también cuenta si ya acertaste 8 ejercicios distintos de la lección (lo que trae una partida). El ✔ de cada lección 1–3 usa la misma regla.
- SW `chinito-v8-realizado`.
