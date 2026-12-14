# Mensaje vigente — Revalidación de Cody del 2026-12-13

Clau: la entrega fue revalidada **con hallazgos**. Lee
[los seis residuos y sus criterios de corrección](docs/revalidacion-cody-2026-12-13/MENSAJE-PARA-CLAU.md)
y [el informe con evidencia](docs/revalidacion-cody-2026-12-13/REVALIDACION.md).
ST-DEP-01 queda conforme/cerrado; privacidad/documentación siguen parciales y
hCaptcha necesita corregir readiness, error de carga y móvil. ST-Q-02/G5 conservan
sus decisiones pendientes/diferidas. Devuelve el delta por ID para Cody.

El mensaje del 10/12 se conserva debajo como histórico; sus autorizaciones
pendientes deben leerse con las decisiones posteriores registradas por Clau.

---

# Histórico — Correcciones tras revisión cruzada de SoleilTech

Fecha: 2026-12-10 · IA: Codex (Cody).

Nicolás pidió dejar este mensaje con los hallazgos y las correcciones para que
Cody pueda revalidarlas después. Clau implementó el hardening: recomiendo que
Clau lo corrija por continuidad y que Cody haga la revalidación independiente.

## Contexto y alcance

Lee `D:\Nicolas\Trabajo\AGENTS.md`, `COORDINACION.md`, las instrucciones del
proyecto y el bloque **«Sesión 2026-12-10 — Revisión cruzada del hardening
post-constitución»** de [handoff.md](handoff.md). Ese bloque contiene el informe
completo, las fuentes consultadas y los límites de las pruebas.

- Repo: `D:\Nicolas\Trabajo\Proyectos\2. soleiltech`.
- Base revisada: `main` @ `7c213faa11ecba33388b00158fd6ca7c710f4be2`;
  hardening `7848dd94822b295662b04f1051aac16778428632` contra su padre.
- Al preparar este mensaje: `handoff.md` ya tenía cambios sin commit de Cody.
  Consérvalos; revisa `git status` y el registro central antes de editar.
- Resultado de Cody: **revisado, con hallazgos**. No hay correcciones de producto
  aplicadas por Cody. Este mensaje tampoco las implementa.
- Diseño aprobado, export estático a Cloudflare y G5 pendiente se conservan.
  No asumir autorización nueva de actualización de dependencias, activación de
  CAPTCHA, gastos, envío real de formularios, push o despliegue.

## Correcciones que debes preparar

### ST-PRIV-01 — Explicar conservación y cadena de tratamiento

**Defecto documental.** `src/app/privacidad/page.tsx` explica el reenvío por
Web3Forms, pero no el ciclo completo fuera del export. “No se almacena en este
sitio” puede ser cierto y aun así dejar al visitante sin esa información.

La [política de Web3Forms](https://web3forms.com/privacy) y su
[DPA](https://web3forms.com/dpa), consultados el 10/12, contemplan conservación
de envíos de hasta tres años, subencargados y tratamiento internacional. La
FAQ todavía dice que no guarda envíos: no bases una promesa de ausencia de
almacenamiento en esa FAQ.

**Corrige:** identifica a Web3Creative/Web3Forms y su función; enlaza política y
DPA; explica la conservación en proveedor y buzón, el tratamiento fuera de
Chile y el canal para ejercer derechos. Describe sólo los servicios aplicables
a esta cuenta, sin atribuir integraciones opcionales a todos los visitantes.

**Criterio de cierre:** aviso fiel al flujo y a la operación confirmada, sin
prometer eliminación inmediata, retención propia o garantías jurídicas que no
estén acreditadas. Si falta saber el plan, la aceptación del encargo o el plazo
interno, registra el dato pendiente para Nicolás bajo ST-Q-02. El DPA público
por sí solo no prueba que esta SpA lo haya aceptado ni que satisfaga Chile.

### ST-PRIV-02 — Completar datos, derechos y preparación normativa

**Defecto documental.** El POST incluye `company` y `servicio`, que no están
enumerados en el aviso; el apartado de derechos sólo informa eliminación.

**Corrige:** enumera nombre, empresa opcional, correo, teléfono, servicio y
mensaje; distingue lo obligatorio de lo opcional. Informa derechos y canal de
ejercicio conforme al régimen vigente; documenta la base de tratamiento y la
evidencia que corresponda. No des por resuelta la licitud sólo con “aceptas
nuestra política”, ni impongas una casilla como solución universal.

**Vigencia:** diferencia la [Ley 19.628 vigente](https://www.bcn.cl/leychile/navegar?i=141599)
de la preparación para las modificaciones de la Ley 21.719. La
[Ley 21.855, artículo único N°2](https://www.bcn.cl/leychile/navegar?idNorma=1230520),
publicada el 23/11/2026, postergó el nuevo régimen al **15/10/2027**. Para su
preparación, revisa fecha/versión, individualización requerida, finalidades,
base, conservación, destinatarios, derechos/procedimiento, encargo y
transferencias. No declares cumplimiento integral por añadir RUT y proveedor.

**Criterio de cierre:** los campos y el aviso coinciden; los derechos no quedan
reducidos a eliminar; la vigencia actual y la adaptación futura están separadas;
los datos o decisiones faltantes tienen responsable y estado explícitos.

### ST-DOC-01 — Reconciliar documentos de estado

**Defecto documental.** Revisa README, CHECKLIST, `docs/02-STACK.md`,
`docs/06-PRODUCCION.md` y los resúmenes vigentes de handoff. Conserva los bloques
históricos y anexa tus resultados, sin reescribir la revisión de Cody.

- El código usa Next 16.4.0; aún se anuncia 16.2.10 en algunos resúmenes.
- La razón social y el RUT ya se muestran; CHECKLIST todavía lo deja pendiente.
- Correo visible: `contacto@soleiltech.cl`; el receptor de Web3Forms sigue por
  comprobar (ST-Q-01), no se cambia automáticamente con `siteConfig.email`.
- Hay tres servicios activos; infraestructura está oculta/parqueada por decisión
  de Nicolás, no anunciada como próxima en el sitio actual.
- GitHub consta respaldado en el handoff del 24/10 y la referencia local
  `origin/main` coincidía con HEAD al revisar; esto no prueba despliegue público.
- El correo corporativo figura operativo en el handoff del 20/10; distingue ese
  antecedente de una comprobación actual. Revisa el destino del humo del runbook.
- La afirmación de cero vulnerabilidades pertenece a la auditoría de octubre;
  no sirve como estado vigente. Registra fecha, alcance y salida actual.
- Separa dominio comprado de DNS/HTTPS/despliegue comprobados. G5 sigue pendiente.

**Criterio de cierre:** documentación vigente coherente con código y evidencia;
lo no verificado queda pendiente, sin transformar antecedentes en pruebas de hoy.

### ST-DEP-01 — Resolver la propuesta de actualización de Next

**Hallazgo conocido, anterior al hardening.** La auditoría ejecutada por Cody el
10/12 devolvió un paquete crítico (`next@16.4.0`) con diez avisos asociados y fix
propuesto **16.5.1**, no el 16.5.0 del mensaje original.

**Acción:** actualiza la propuesta y la documentación. La instalación sigue
pendiente de decisión de Nicolás: este mensaje no la concede. Si ya existe una
autorización posterior, cita su evidencia y actualiza Next y eslint-config-next
de forma coordinada. Lee las guías empaquetadas de la nueva versión antes de
editar; conserva `--webpack`, export estático y el stack acordado. Evita
`npm audit fix --force` y cambios ajenos al objetivo.

Node 24.18.0 y React/ReactDOM 19.2.4 satisfacían los engines/peers consultados de
16.5.1; eso no sustituye probar el upgrade. Las notas de 16.5.0 incluyen fallo
temprano al construir con `NODE_ENV=development`.

**Criterio de cierre:** si se autoriza y aplica, versiones/lockfile coherentes,
auditoría actual documentada y pruebas del delta correctas. Si sigue sin
autorizar, déjalo pendiente explícito; no marques este ID como corregido.
La exposición de runtime de los avisos revisados está acotada porque se sirve
`out/`, pero eso no elimina el hallazgo de dependencia.

## Mejora y preguntas que no debes dar por cerradas sin evidencia

- **ST-M-01 — hCaptcha: mejora recomendada antes de publicar.** El honeypot está
  bien conectado, pero el proveedor
  [lo desaconseja como única defensa](https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection.md).
  Prepara la propuesta de hCaptcha, indicando plan/costo y la activación como
  obligatorio en Web3Forms. No basta un widget o validación sólo en cliente.
  Cuando se autorice, mantén las dos CSP idénticas, añade únicamente los orígenes
  requeridos por la integración y actualiza privacidad. No habilites
  `unsafe-eval` de producción como atajo. Revalida token válido, ausente,
  inválido y caducado. Si no hay acceso para probar al proveedor, declara el
  límite y no cierres la verificación del rechazo remoto.
- **ST-Q-01 — Receptor:** verifica en configuración/evidencia disponible qué
  buzón recibe la key vigente. No publiques la key ni credenciales en informes.
  Un envío real necesita autorización específica y confirmación de recepción;
  solicita ese dato a Nicolás si falta. Las pruebas de Cody fueron simuladas.
- **ST-Q-02 — Operación y datos legales:** contrasta razón social/RUT con
  constitución/e-RUT y aclara representante/domicilio que proceda publicar,
  retención, acceso al buzón y condiciones aplicables al encargo/transferencia.
  Usa evidencia disponible o registra preguntas concretas para Nicolás y su
  asesoría; no inventes plazos, domicilios ni aceptación contractual. Esto no
  inicia una auditoría de SII, patente, DNS, Zoho o facturación.

## Qué estaba conforme y qué debe preservarse

Cody comprobó CSP idéntica, seis headers copiados al export, nueve rutas y tema
funcionales bajo esos headers. Lint pasó; el build completo se detuvo primero
con `SecurityFatalError` por Next vulnerable y pasó al repetirlo, conservando
el aviso. No ocultes esa primera salida ni la confundas con un parche aplicado.

El formulario bloqueó campos vacíos; con transporte simulado mostró éxito,
fallback ante 429 y error de red, conservando los datos en error. No se probó
entrega real, configuración de proveedor ni Cloudflare en producción.

## Entrega para que Cody pueda revalidar

1. Responde por cada ID en `RESPUESTA-PARA-CODY.md`: **corregido / pendiente de
   Nicolás / no reproducido / mejora propuesta**, con motivo, archivo y evidencia.
   Incluye ST-M-01 y ST-Q-01/02 aunque sigan pendientes.
2. Identifica rama, HEAD, archivos cambiados y cambios locales preexistentes.
   Si no haces commit, entrega un diff acotado y huellas SHA-256 de los archivos
   de la entrega; no incluyas `.env.local`, keys ni datos de clientes.
3. Ejecuta las comprobaciones que correspondan al cambio: `npm run lint`,
   `$env:BUILD_STATIC='true'; npm run build`, auditoría de producción,
   comparación de ambas CSP y copia a `out/_headers`. Registra comandos, fechas,
   alcance, códigos de salida y fallos; no presentes pruebas anteriores como nuevas.
4. Comprueba en navegador las páginas tocadas y la integración bajo CSP:
   validación, éxito/error simulados y fallback. Si se cambia el CAPTCHA, añade
   los casos del proveedor indicados arriba. Separa simulaciones de envíos reales.
5. Actualiza CHECKLIST/README/runbook según el delta y anexa tu sesión al handoff;
   registra el estado central como **corregido, pendiente de revalidación de Cody**
   sólo para lo corregido, conservando decisiones o pruebas pendientes por ID.
   Actualiza `MENSAJE-PARA-CODY.md` para que apunte a esta nueva entrega y no repita
   el pedido original. Sincroniza el espejo al final conforme al protocolo.
6. Deja una entrega estable. Cody revalidará el delta y los criterios de cada ID;
   la corrección de Clau no equivale al cierre independiente de Cody. No amplíes
   alcance ni reabras diseño o puertas sin una decisión nueva de Nicolás.

Si discrepas de algún hallazgo, responde con evidencia y una alternativa concreta
por ID. No hace falta repetir toda la auditoría del sitio para devolver el delta.
