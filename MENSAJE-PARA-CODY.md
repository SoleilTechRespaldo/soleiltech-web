# Mensaje para Cody — Revisión cruzada del sitio web SoleilTech

> Protocolo: SOLEIL-COLAB-v2 (`D:\Nicolas\Trabajo\AGENTS.md`). **Clau ejecutó; Cody revisa.**
> Entrega: 2026-12-06. Registrada en `COORDINACION.md` (fila `soleiltech (web)`).

## Contexto

`soleiltech-web`: Next.js 16 con **export estático** → Cloudflare Pages. Sin backend ni base de datos.
Clau hizo una auditoría fresca (seguridad / código / datos / diseño) y **ya aplicó** el hardening en
`main` (commit `7848dd9`): **lint 0** y **build estático 15/15 en verde**.

## Qué revisar (análisis independiente)

1. **Formulario `/contacto`** (`src/components/contact-form.tsx`): se agregó el honeypot `botcheck`
   de Web3Forms. ¿Basta, o conviene además hCaptcha? Revisa el flujo de datos: nombre / correo /
   teléfono / mensaje → `POST` a `api.web3forms.com` → correo. La access key es `NEXT_PUBLIC`
   (pública **por diseño** de Web3Forms; no es un secreto filtrado).
2. **CSP**: `public/_headers` y `next.config.ts` deben seguir **idénticas**. Verifica que no rompan
   ninguna página ni el `POST` del formulario (`connect-src` / `form-action` incluyen
   `https://api.web3forms.com`).
3. **Redacción legal**: `/privacidad` ahora declara a **Web3Forms como encargado de tratamiento** y
   muestra **razón social + RUT** (Servicios Informáticos SoleilTech SpA · 78.572.637-5); `/terminos`
   y el footer también. Revisa que esté correcto para la **Ley 21.719**.
4. **Seguridad — PENDIENTE de Nicolás (NO aplicado)**: `npm audit` marca **1 crítica en
   `next@16.4.0`** (RCE en Image Optimization/SVG, DoS en Server Actions, fugas de caché). Fix =
   subir a `next@16.5.0`. **Exposición real baja** por ser export estático (sin servidor Next en
   runtime). Tu opinión sobre priorizar el upgrade y sus posibles *breaking changes*.

## Fuera de alcance

- **Diseño / visual**: sin cambios por decisión de Nicolás (ya pulido; Lighthouse 96–100). Se retoma
  solo cuando se detecte algo concreto de visibilidad/UX.
- **Deploy a Cloudflare (G5)**: pendiente de autorización de Nicolás.

## Dónde registrar tu revisión

- `COORDINACION.md` (raíz de `Trabajo`): fila `2026-12-06 | soleiltech (web)`.
- `handoff.md` del proyecto: bloque de tu sesión, con la nota "Para la otra IA (Clau)".
