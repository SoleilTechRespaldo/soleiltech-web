# 07 · Roadmap SoleilTech — camino a la primera venta

> Creado 2026-12-13 por Clau, a pedido de Nicolás. Propuesta de orden; se ajusta
> con sus decisiones y la revisión de Cody. Convertir fechas relativas a absolutas.
> **No es asesoría tributaria/legal:** los pasos del SII, patente y comodato deben
> confirmarse con el contador/asesor de Nicolás.

## Principio rector (responde la duda "¿SII primero o producto primero?")

**Producto primero; el SII casi al final, justo antes de la primera venta.**

Razones:
1. **Iniciar actividades en el SII arranca obligaciones mensuales** (F29, contabilidad)
   aunque no haya ventas. No conviene gatillarlo antes de estar listo para vender.
2. **La pasarela de pago y la facturación electrónica dependen del SII** (piden giro,
   inicio de actividades y cuenta bancaria de la empresa). O sea, el SII es la "llave"
   que habilita el cobro real — pero recién se necesita cuando ya hay algo que vender.
3. Casi todo lo de producto y web **se puede construir sin SII**.

Conclusión: construimos TODO lo que no necesita SII, y dejamos SII + banco + pasarela
como el último tramo antes de lanzar.

---

## Fase A — LumenStock, producto completo (NO necesita SII)

Objetivo: dejar LumenStock 100% listo para vender (todo menos el cobro real).

- [ ] **A1. App LumenStock terminada** — funcional, probada, sin errores. *(en curso en la sesión LumenStock)*
- [ ] **A2. Marca/identidad** — logo e imágenes definitivas. *(en curso)*
- [ ] **A3. Licencia / modelo de negocio** — decidir: ¿suscripción mensual/anual o pago único? ¿licencia por usuario/empresa? Redactar la **licencia de uso (EULA)**.
- [ ] **A4. Sección LumenStock dentro del sitio SoleilTech** (`/lumenstock`, `/lumenstock/comprar`): textos finales, **capturas reales del app**, beneficios, planes y precios.
- [ ] **A5. Términos y Condiciones + Política de Privacidad propios de LumenStock** (distintos de los corporativos de SoleilTech).
- [ ] **A6. Flujo de compra en modo prueba** — elegir pasarela (Flow, Webpay/Transbank, Mercado Pago, Khipu…) y dejar el flujo armado en **sandbox** (sin cobrar de verdad todavía).
- [ ] **A7. Fase 2 de LumenStock** — definir alcance de lo que viene después del lanzamiento inicial (se puede dejar documentado y no necesariamente terminado antes de vender).

## Fase B — Segundo producto vendible (en paralelo o después de A)

- [ ] **B1. Brainstorm + validación** de una segunda idea de producto para vender.
- [ ] **B2. Alcance mínimo** — al menos landing/sección + definición. No es obligatorio terminarlo antes de vender LumenStock; puede ir detrás.

## Fase C — Revisión y corrección de ambos sitios/secciones (antes de desplegar)

- [ ] **C1. Revisión cruzada (Clau/Cody)** del sitio SoleilTech + sección LumenStock: contenido, enlaces, SEO básico, responsive/móvil, accesibilidad, rendimiento, seguridad.
- [ ] **C2. Correcciones** de lo que salga.
- [ ] **C3. Prueba de formularios y de compra en sandbox** de punta a punta.

## Fase D — Formalización fiscal + cobro (JUSTO antes de vender) · con contador

- [ ] **D1. Inicio de actividades en el SII** — giro de desarrollo de software / servicios informáticos. *(empresa ya constituida: SpA, RUT 78.572.637-5)*
- [ ] **D2. Patente municipal** (si aplica a la comuna/giro) y **comodato** del domicilio (si se usa un domicilio prestado).
- [ ] **D3. Cuenta corriente bancaria de la empresa.**
- [ ] **D4. Facturación electrónica** habilitada (SII gratuito o software de facturación).
- [ ] **D5. Pasarela de pago real contratada/activada** (requiere D1 + D3).

## Fase E — Lanzamiento (Gate G5) y primera venta

- [ ] **E1. Desplegar el sitio en Cloudflare** (dominio real).
- [ ] **E2. Conectar el pago real**, hacer una **compra de prueba real** y emitir una **primera factura de prueba**.
- [ ] **E3. Cerrar la Política de Privacidad / Términos** con los **datos legales finales** (razón social, representante, domicilio, plazo de conservación). *(= "punto 1" que Nicolás pospuso hasta tener facturación viva)*
- [ ] **E4. ¡Vender!**

---

## Dependencias clave (qué bloquea a qué)

- **Pago real (D5)** ⟸ inicio de actividades SII (D1) + cuenta bancaria (D3).
- **Facturación (D4)** ⟸ inicio de actividades SII (D1).
- **Cierre legal de privacidad (E3)** ⟸ decisión de datos legales (con asesor) + facturación viva.
- **Compra real (E2)** ⟸ pago real (D5) + despliegue (E1).
- **Casi toda la Fase A y B** ⟸ **no** depende del SII → se puede hacer ya.

## ¿Qué podría faltar? (checklist de "no se me olvide")

- Correo corporativo operativo (Zoho ya configurado) y que llegue bien.
- Dominio `soleiltech.cl` comprado ✓; configurar DNS al desplegar.
- Soporte/postventa de LumenStock: ¿quién responde, por qué canal?
- Respaldo de datos de clientes de LumenStock (si el app guarda datos).
- Contrato/condiciones de servicio para los clientes de desarrollo a medida.
- Analítica básica del sitio (para medir visitas/conversión) — respetando privacidad.

## Decisiones que necesito de Nicolás

1. **Modelo de cobro de LumenStock:** ¿suscripción o pago único? ¿precio?
2. **Pasarela de pago preferida** (Flow / Webpay / Mercado Pago / Khipu / otra).
3. **Segundo producto:** ¿lo pensamos ahora (brainstorm) o después de cerrar LumenStock?
