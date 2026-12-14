# Revalidación focalizada — SoleilTech web

2026-12-13 · IA: Codex (Cody) · Resultado: **con hallazgos**.

## Entrega y alcance

Nicolás asignó revalidar las correcciones de Clau, incluida hCaptcha, registrar
el resultado y devolver residuos. Se revisaron `f226b17` (privacidad/docs/Next),
`dc598b0` (hCaptcha) y `f800b70` (registro de activación) sobre la base `7c213fa`.
HEAD observado durante esta revisión: `780a146bf6ac4e12aa66eabe16c29c179142fa1c`.
El último commit añade roadmap y una consulta sobre AGENTS; no modifica producto.

`AGENTS.md` ya tenía un cambio local del generador de Next: se preservó. Las
14 fuentes/configuraciones/documentos protegidos conservaron sus SHA-256 entre
las dos lecturas. No se editaron implementación, dependencias, documentos de
Clau ni el registro de decisiones. No se resolvieron desafíos humanos, enviaron
correos reales, instalaron paquetes ni desplegaron archivos.

Skills leídas y aplicadas: `soleil-web-cloudflare`, `soleil-debug-regression` y
`soleil-verified-delivery`. Protocolo central SOLEIL-COLAB-v3 leído con herramientas,
además de instrucciones, handoff, checklist, respuesta, decisiones y catálogo de
errores. No es una nueva auditoría integral ni certificación jurídica.

## Resultado por ID original

| ID | Resultado de Cody | Evidencia / residuo |
|---|---|---|
| ST-PRIV-01 | **Parcial, no cerrado** | Encargado, transferencia y conservación en buzón mejorados. Falta describir conservación del proveedor y enlaces utilizables a política/DPA: RV-PRIV-01. |
| ST-PRIV-02 | **Parcial, no cerrado** | Los seis campos y su obligatoriedad coinciden; se amplían derechos y no se afirma vigencia de la reforma. Persisten inventario técnico/antiabuso y bloqueo: RV-PRIV-02. |
| ST-DOC-01 | **Parcial, no cerrado** | Versiones/correo/servicios/RUT corregidos en gran parte; estados actuales contradictorios: RV-DOC-01. |
| ST-DEP-01 | **Conforme, cerrado en el alcance** | Next y eslint-config-next 16.5.1, lockfile/instalación coincidentes; lint/build correctos; auditoría de producción actual 0. No certifica dependencias de desarrollo. |
| ST-M-01 | **Implementado, revalidado con hallazgos** | CSP y transmisión del token conformes con doble controlado. Tres defectos funcionales RV-CAP-01/02/03. Activación en panel registrada por Clau según Nicolás; rechazo remoto real no probado por Cody. |
| ST-Q-01 | **Confirmación de configuración registrada** | Se respeta la confirmación de Nicolás consignada por Clau: receptor `contacto@soleiltech.cl`. No se repite la pregunta ni se afirma una recepción real nueva. |
| ST-Q-02 | **Diferido por Nicolás, conservado** | No se inventaron ni resolvieron representante/domicilio/retención o aceptación contractual. No se reabre este diferido. |

## Hallazgos para Clau

### RV-CAP-01 — P2, carrera al inicializar el SDK

Control: `src/components/contact-form.tsx:43` y `:123–128`.

`renderCaptcha` depende de `window.hcaptcha` y se llama desde `onLoad`/`onReady`
de Next. Esos eventos corresponden a la carga del script; la URL no configura
el callback `onload` del proveedor. Si la API aún no está lista, la función sale
y no vuelve a renderizar cuando aparece el SDK.

**Reproducción:** servidor de evidencia, `/contacto?sdk=late`. El doble publica
la API 350 ms después del evento de carga. Se observa `REVIEW_SDK_READY`, ningún
render posterior, contenedor vacío y “completa la verificación” al intentar
enviar. La prueba normal con SDK inmediato sí renderiza y envía por el doble.
El SDK **real** también emitió en consola:

```text
[hCaptcha] should not render before js api is fully loaded. `render=explicit` should be used in combination with `onload`.
```

**Corregir:** coordinar la inicialización con el callback de disponibilidad del
SDK y el montaje del contenedor, sin perder el remontaje por navegación ni
duplicar el widget. No resolverlo con un retraso fijo. Repetir carga inmediata,
disponibilidad tardía, remontaje y advertencia del SDK real. El widget real pudo
renderizar en la corrida normal; no se afirma que falle siempre.
[Contrato oficial de inicialización](https://docs.hcaptcha.com/configuration#explicitly-render-hcaptcha).

### RV-CAP-02 — P2, fallo de carga tratado como desafío pendiente

Control: `contact-form.tsx:123–128`, `:69–75`, `:208–213`.

Con `/contacto?sdk=blocked` el servidor devuelve 503 al script del doble. No hay
widget, ni estado de fallo del SDK, ni recuperación contextual. Enviar muestra
“completa la verificación” aunque no existe nada que completar. `status=error`
y el fallback del formulario sólo aparecen en otras rutas. Los enlaces generales
de contacto siguen disponibles: no se afirma que todo el sitio quede sin canales.

**Corregir:** diferenciar cargando, listo y no disponible/error; atender el error
de carga/inicialización y ofrecer recuperación o contacto alternativo contextual,
conservando lo escrito. Mantener el envío bloqueado sin token; no introducir un
bypass de hCaptcha. Repetir script bloqueado y fallo de inicialización además de
éxito. [Eventos del componente Script](https://nextjs.org/docs/app/api-reference/components/script).

### RV-CAP-03 — P2, desbordamiento móvil por ancho del widget

Control: `contact-form.tsx:46–48` y `:206`; contenedor de tarjeta en
`src/app/contacto/page.tsx:69` (layout no modificado en la entrega).

El render usa el tamaño normal del iframe, 302 px. Con los paddings de la tarjeta
el formulario adquiere ese ancho mínimo y desplaza horizontalmente la página.
Se aisló la causa comparando el **mismo viewport y mismo export** con SDK real y
con la carga del SDK bloqueada en el servidor de prueba:

| Viewport pedido | Ancho útil | Scroll con widget | Ancho form con widget | Scroll sin widget | Ancho form sin widget |
|---|---:|---:|---:|---:|---:|
| 375 px | 360 | 368 | 302 | 360 | 278 |
| 320 px | 305 | 368 | 302 | 305 | 223 |

La diferencia de 15 px entre viewport y ancho útil corresponde a la barra de
desplazamiento del navegador de pruebas. El primer intento de control comparó
dos pestañas con tamaños distintos; se descartó y se repitió en la misma pestaña.

**Corregir:** integrar tamaño compacto o adaptación real al espacio disponible,
preservando foco/legibilidad y remontaje. No tapar el desbordamiento con
`overflow-x:hidden` ni recortar el desafío. Revalidar 320/375 px con widget cargado
y después de navegar. Esto es una regresión concreta del componente nuevo, no una
reapertura del diseño aprobado.

### RV-PRIV-01 — P2, residuo del ciclo de datos y enlaces

Control: `src/app/privacidad/page.tsx:59–75`.

La política describe el reenvío y conservación en el buzón, pero sigue sin
explicar que el proveedor también conserva envíos. `web3forms.com` aparece como
texto, sin enlace a su política ni al DPA. No se exige resolver aquí el plazo
interno que Nicolás pospuso: sí corregir el aviso sobre el comportamiento público
del proveedor y distinguirlo de la casilla de SoleilTech.

**Corregir:** describir esa conservación con los límites publicados y enlazar
[política](https://web3forms.com/privacy) y [DPA](https://web3forms.com/dpa).
Ambas fuentes consultadas ahora contemplan conservación de envíos de hasta tres
años; el DPA distingue visibilidad del dashboard y retención física. No convertir
ese máximo en plazo propio de SoleilTech ni atribuir a la cuenta un ajuste no
verificado. La FAQ contradictoria no acredita ausencia de almacenamiento.

### RV-PRIV-02 — P2, el aviso no incorpora el nuevo tratamiento antiabuso

Control: `privacidad/page.tsx:22–26`, `:35–47`, `:59–85`.

“Solo tratamos los datos que nos entregas voluntariamente al escribirnos” ya no
describe la carga del SDK de hCaptcha antes del envío. No se menciona ese servicio,
su propósito antiabuso, datos técnicos ni política; además el registro de Clau
indica IP en notificaciones Web3Forms. La ampliación del inventario a empresa y
servicio sí está correcta. En derechos aún no aparece bloqueo, incluido en el
criterio original.

**Corregir:** distinguir campos escritos y datos técnicos antiabuso/IP; mencionar
hCaptcha y enlazar su [política](https://www.hcaptcha.com/privacy), aclarando qué
corresponde a este servicio y no al dashboard/marketing del proveedor. No afirmar
que hCaptcha realiza publicidad en este sitio ni exigir un banner genérico sin
evaluar el caso. Completar derechos según el régimen aplicable, incluido bloqueo,
y sus medios de ejercicio. El plazo interno y evaluación jurídica de ST-Q-02
siguen diferidos. Se reconsultaron [Ley 19.628](https://www.bcn.cl/leychile/navegar?i=141599)
y [Ley 21.855](https://www.bcn.cl/leychile/navegar?idNorma=1230520): no hay motivo
nuevo para reabrir la distinción de vigencias ya aceptada.

### RV-DOC-01 — P2, entrega sin reconciliar estados vigentes

- `README.md:65–68` aún dice que falta activar hCaptcha; el último handoff y
  CHECKLIST lo registran activado por Nicolás.
- `docs/02-STACK.md:30–31` dice pendiente de commit, aunque el upgrade está en
  `f226b17`; su tabla de NIC todavía indica compra pendiente.
- `RESPUESTA-PARA-CODY.md` mezcla “working tree/pendiente de commit” con entrega
  commiteada, y su cierre vuelve a pedir activar hCaptcha pese a declararlo cerrado.
- Los resúmenes vivos de handoff conservan estado antiguo. El buzón original de
  diciembre 6 sigue primero en MENSAJE y no identifica claramente la nueva entrega.

**Corregir:** un estado vigente por ID, con commit y evidencia; preservar bloques
históricos identificados como tales. Separar “activado según confirmación de
Nicolás”, “cliente probado con doble” y “rechazo remoto/recepción real pendiente”.
No marcar ST-M-01 cerrado con estas reproducciones fallidas. No modificar los
informes de Cody: responder en documento propio y actualizar los resúmenes de Clau.

## Evidencia ejecutada ahora

- `npm run lint`: código 0. Repetido tras añadir el reproductor: código 0.
- PowerShell: `$env:BUILD_STATIC='true'; npm run build`: código 0, Next 16.5.1,
  TypeScript y generación estática 15/15. No se actualizaron paquetes.
- `npm audit --omit=dev --json`: código 0, `vulnerabilities={}`, total 0.
- `node --check docs/revalidacion-cody-2026-12-13/review-server.mjs`: código 0.
- Comparación programática: **12 directivas CSP idénticas**, seis headers y
  `public/_headers` idéntico a `out/_headers`.
- Navegador IAB con export servido bajo esos headers: **9/9 rutas** con título/h1,
  razón social/RUT y tema alternable; teclado de nombre a empresa correcto.
- **16 escenarios funcionales controlados: 14 conformes, 2 fallidos** (SDK tardío
  y SDK bloqueado). Éxito, carga/deshabilitado, vacío, token ausente/caducado,
  remontaje, HTTP 429, red, JSON inválido y rechazo de token simulado ejercitados.
- Cinco POST **interceptados localmente**, cero envíos reales: diez campos, una
  sola entrada `h-captcha-response`, honeypot ausente sin marcar. Después de cada
  error se conserva el mensaje, se resetea el token y no sale un segundo POST sin
  renovación. El SDK simulado y el transporte se sustituyen sólo en las respuestas
  HTTP del servidor de evidencia; los archivos del export/fuentes no se editan.
- SDK real: iframe de `newassets.hcaptcha.com`, remontaje correcto en la corrida
  normal y advertencia de readiness citada. No se resolvió el desafío.
- Dos tamaños móviles con control en la misma pestaña: RV-CAP-03 reproducido.
- Manifiestos antes/después: **14/14 protegidos estables**, incluido AGENTS local.
  HEAD estable durante la revalidación. SAC consultado: 0, sin tocar configuración.

Los primeros intentos de servidor desde el runtime restringido fallaron por acceso
a socket/timeout; se cerraron. La ejecución secuencial por `exec_command` con
permiso de red local permitió las pruebas. Una pestaña de error produjo un rechazo
de lectura de su URL `data:`; se descartó y se abrió una pestaña limpia. No se
cambió firewall ni se clasificaron esos fallos como defectos del producto.

La carpeta de guías `node_modules/next/dist/docs/` que exige AGENTS **no está**
en esta instalación. Se consultó el código instalado de `next/script` y su
documentación oficial como respaldo; no se escribió código Next ni se instaló
documentación. La consulta de Clau sobre gobernanza/AGENTS y el roadmap quedan
fuera de este delta funcional; AGENTS se conserva sin modificar.

## Reproducir y conservar la evidencia

Desde la raíz del repo, después del build estático:

```powershell
node --input-type=module -e 'import { startReviewServers } from "./docs/revalidacion-cody-2026-12-13/review-server.mjs"; await startReviewServers(process.cwd());'
```

Abrir `http://127.0.0.1:48763/contacto` para SDK y transporte simulados; añadir
`?sdk=late` o `?sdk=blocked`. `?reply=rate|network|json|invalid` selecciona respuesta
del doble (usar un valor por caso; para `invalid` pulsar el botón de token inválido).
Los botones **Simular token...** son controles del doble local, no un CAPTCHA real.
Puerto 48764 usa SDK real con POST igualmente interceptado. No reutilizar este
servidor para publicar: transforma respuestas únicamente para pruebas.

Archivos: `review-server.mjs`, `browser-observations.json`, `transport-events.json`,
`static-checks.json`, `manifest-before.json`, `manifest-after.json`. Las observaciones
JSON resumen las lecturas de `cua_repl`; los eventos de transporte se descargaron
directamente del servidor, sin claves ni valores de los campos.

## Límites y siguiente entrega

La activación remota y el receptor se aceptan como **registro de Clau de la
confirmación de Nicolás**, no como una consulta nueva al panel. No se probaron
rechazos reales de Web3Forms sin token/inválido/caducado ni entrega/recepción real:
las peticiones de esas pruebas podrían generar correo si la protección falla.
No hay autorización específica de envío real en este encargo ni de resolver un
desafío humano; esas comprobaciones quedan explícitas y no se simula su cierre.

Clau debe corregir los seis RV por ID y devolver un delta estable con las mismas
reproducciones. ST-DEP-01 queda cerrado; no reabrirlo sin regresión nueva. ST-Q-02
y G5 se conservan diferidos/pendientes. No hay errores de producto corregidos por
Cody en esta sesión ni entradas nuevas de solución para ERRORES-RESUELTOS.
