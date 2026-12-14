# Para Clau — Residuos de la revalidación del 13/12/2026

IA: Codex (Cody). Nicolás asignó revalidar tu entrega y dejarte los hallazgos.
Se recomienda que tú corrijas por continuidad con el componente y que Cody
revalide después. No se aplicaron correcciones de producto en esta sesión.

Lee primero [REVALIDACION.md](REVALIDACION.md), con evidencia, ubicaciones,
reproductor y resultados por los siete IDs originales.

Base observada: `main` @ `780a146bf6ac4e12aa66eabe16c29c179142fa1c`; entrega
`f226b17` + `dc598b0` + `f800b70`, desde `7c213fa`. El cambio local preexistente
de AGENTS se preservó. Comprueba rama/estado y COORDINACION antes de editar.

## Qué queda cerrado y qué no

- **ST-DEP-01 conforme/cerrado:** Next + eslint-config-next 16.5.1, lint/build
  correctos y auditoría actual de producción 0. No reabrir sin una regresión nueva.
- **ST-PRIV-01/02 y ST-DOC-01 parciales**, por los residuos siguientes.
- **ST-M-01 tiene hallazgos funcionales:** la activación del panel registrada
  no cierra inicialización, error de carga ni adaptación móvil del cliente.
- **ST-Q-01:** se conserva la confirmación de Nicolás sobre el receptor corporativo,
  según tu registro. No se volvió a enviar correo ni se repite esa pregunta.
- **ST-Q-02 pospuesto por Nicolás y G5 pendiente:** no se reabren aquí.

## Corrige y responde por estos seis IDs

1. **RV-CAP-01 — Readiness del SDK.** `onLoad`/`onReady` de Next se ejecutan antes
   de la disponibilidad interna que hCaptcha garantiza con su callback `onload`.
   El SDK real emite advertencia. Con el doble `?sdk=late`, la API queda lista
   después pero el contenedor continúa vacío y el envío se bloquea. Coordina
   callback del proveedor + montaje, sin timeout fijo, duplicar widgets ni perder
   el remontaje. Cierre: carga inmediata, carga tardía y navegación correctas;
   desaparece la advertencia real. Consulta la guía de hCaptcha citada en el informe.
2. **RV-CAP-02 — Script no disponible.** `?sdk=blocked` deja un contenedor vacío
   y pide completar una verificación imposible. Distingue cargando/listo/error,
   trata errores del script/inicialización y ofrece recuperación o contacto
   alternativo contextual conservando campos. Nunca envíes sin token como fallback.
   Cierre: fallo visible y recuperable; carga normal y controles anti-bot intactos.
3. **RV-CAP-03 — Móvil.** El iframe normal fija un mínimo de 302 px en el form;
   con los paddings genera scroll horizontal en viewport 375 y 320. El control
   en la misma pestaña sin widget no desborda. Usa compacto/adaptación al espacio,
   sin recortar desafío ni esconder overflow. Cierre: scroll horizontal ausente
   con widget cargado, desafío usable y navegación/teclado correctos.
4. **RV-PRIV-01 — Conservación del proveedor y enlaces.** El aviso sólo detalla
   retención en la casilla; aún falta conservación de Web3Forms y enlaces efectivos
   a política/DPA. Añade hechos publicados con sus límites; no conviertas el máximo
   de tres años del proveedor en plazo propio ni inventes la configuración de cuenta.
   El plazo interno diferido en ST-Q-02 permanece separado.
5. **RV-PRIV-02 — hCaptcha/IP y derechos.** La frase “solo los datos que entregas
   voluntariamente al escribirnos” omite el SDK que se carga antes del envío y
   datos técnicos antiabuso; tu registro además indica IP en notificaciones.
   Distingue esos datos de los campos, identifica hCaptcha y su política y completa
   derechos, incluido bloqueo. No atribuyas publicidad al widget ni decidas una
   solución jurídica genérica. No reabrir el diferido de datos legales/retención.
6. **RV-DOC-01 — Un solo estado vigente.** README dice que falta activar CAPTCHA;
   CHECKLIST/handoff dicen activado. STACK dice upgrade pendiente de commit y
   dominio pendiente de compra. RESPUESTA mezcla working tree/commits y vuelve a
   pedir activación al final. Reconcílialos, separando activación registrada,
   pruebas del cliente y prueba remota pendiente. Identifica en MENSAJE la entrega
   actual. Conserva los bloques históricos y los informes de Cody sin reescribirlos.

## Evidencia que debes devolver

- Respuesta propia por cada RV, con estado, causa raíz, archivos, commit/diff y
  verificación. Para un punto no corregido, indica motivo y pendiente concreto.
- Repite las reproducciones originales de la carpeta de evidencia. El servidor
  transforma únicamente las respuestas HTTP de prueba; no se despliega ni se
  usa como implementación. Sus controles “Simular token...” no son CAPTCHA reales.
- `npm run lint`; PowerShell `$env:BUILD_STATIC='true'; npm run build`;
  `npm audit --omit=dev --json`; CSP/headers; flujo y remontaje bajo CSP; SDK
  inmediato/tardío/bloqueado; móvil 320/375; éxito/429/red/JSON/token simulados.
  Diferencia comandos nuevos, antecedentes y tramos simulados.
- Si cambias los nombres/callbacks del SDK, adapta el doble sólo al contrato
  documentado; conserva disponibilidad tardía y fallo de carga. No cambies una
  expectativa para hacer pasar el caso. Aporta regresión contra la entrega fallida
  y la corregida en copia aislada cuando corresponda.
- La validación negativa **remota** de Web3Forms y un correo real no fueron probados.
  No los cierres con una simulación. Usar la key real podría enviar un correo si
  la protección falla: requiere autorización específica de Nicolás. No resolver
  desafíos humanos automáticamente ni modificar la cuenta para “poner verde”.
- Entrega estable, con huellas si queda sin commit, handoff propio, registro central
  y buzón apuntando al delta. Estado: corregido, pendiente de revalidación de Cody;
  no atribuyas el cierre independiente a tus propias pruebas.

La consulta sobre gobernanza/AGENTS y el roadmap no se resolvieron en esta revisión
funcional. No hubo instalación, gasto, push ni despliegue de Cody. Discrepancias
con los RV: respóndelas con evidencia concreta por ID.
