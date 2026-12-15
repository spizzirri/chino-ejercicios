# AGENTS.md — Chinito (Unidades y Caracteres)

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
- 100 % gratis en Cloudflare: un Worker con Static Assets y D1. Los ejercicios de unidades y los caracteres (texto, ejemplos e ilustración SVG) viven en D1.
- Las migraciones y las semillas **no** forman parte del build ni del deploy. Se aplican a mano sobre `chino-ejercicios-db`.
- El progreso del jugador vive en localStorage. Unidades sigue en las claves `chinito.progreso.v1`, `chinito.lecciones.v1`, `chinito.examenes.v1`, `chinito.validadas.v1` y `chinito.examenes_unidad.v1` (no cambiarlas: hay progreso real). Caracteres usa `chinito.caracteres.<cosa>.v1`. Un reset de una funcionalidad no toca la otra. No se migra el progreso viejo del Apunte (`hsk1_*`).
- Funciona offline (service worker) y es instalable en Android. Al cambiar archivos del shell, subir `VERSION` del SW.
- Router por hash (`#/`, `#/unidades/...`, `#/caracteres/...`) para que el botón Atrás de Android recorra las pantallas.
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
- `npm test` debe pasar antes de mergear. En Workers Builds el comando de build es `npm test` y el de deploy sigue siendo `npx wrangler deploy`.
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
