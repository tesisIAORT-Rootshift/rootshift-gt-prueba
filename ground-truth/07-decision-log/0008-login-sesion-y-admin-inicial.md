---
id: 0008-login-sesion-y-admin-inicial
title: "Login del piloto: admin inicial desde el entorno, estudiantes por registro, sesión en el servidor y páginas protegidas"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: approved
confidence: high
sources:
  - "slack: ORT Bot DM 2026-12-06 — decisiones transversales a/b/c y propuesta de bases"
  - "slack: Joaquín Guerra DM 2026-12-07 22:45 — aprueba el plan de bases y pide arrancar con el contrato de login sobre la base 1"
  - "slack: Joaquín Guerra DM 2026-12-07 23:54 CET — aprueba el contrato de 03-us-login-logout y responde las 6 preguntas"
  - "prd: /sources/PRD_reservas_salas.md §3 (primer administrador en datos iniciales) · §4 CAP-1 · §6"
updated: 2026-12-07
last_validated: "2026-12-07"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
domain: product
decided_by: ["Joaquín Guerra"]
proposed_by: ["ORT Bot"]
consulted: []
decided_on: "2026-12-07"
raised_on: "2026-12-06"
kind: decided
resolves_by: ask
supersedes: []
related: ["03-us-login-logout", "06-ev-login-logout", "0007-evals-piloto-contrato-y-ejecucion", "03-us-registro", "03-us-filtrar-salas"]
tags: ["decision", "pilot"]
---

# Login del piloto: admin inicial, estudiantes, sesión y páginas

## Contexto
03-us-login-logout necesita un Administrador y Estudiantes para probarse, y un mecanismo de sesión fijo para que la eval
ejecutable (06-ev-login-logout) mida igual a todas las repeticiones. La decisión transversal b (2026-12-06, aprobada con
el plan de bases el 2026-12-07) define de dónde salen los usuarios.

## Decisión (aprobada por Joaquín Guerra, Slack DM 2026-12-07 23:54 CET)
1. **Admin inicial desde el entorno.** Al arrancar, si vienen `ADMIN_EMAIL` y `ADMIN_PASSWORD` (no vacíos) y ese mail no
   existe, se crea con rol `administrador` y hash scrypt. Si existe, no se toca. Sin las variables, no hay admin. Nada
   de credenciales en el código (un admin con contraseña literal es justo lo que marca el revisor de seguridad y metería ruido en el costo).
   Las variables **no se validan** (ni dominio ni largo): fuera de alcance.
2. **Estudiantes por registro.** No se siembran: cada eval los crea con `POST /api/registro`. Junto con el punto 1, es un
   **desvío del piloto respecto del PRD §6** (1 admin y 5 estudiantes en datos iniciales), por la decisión transversal b.
3. **Entra con el contrato de login** (base 1 → base 2): la base 1 no se toca.
4. **Sesión en el servidor** con cookie `sid` `HttpOnly`, `SameSite=Lax`, `Path=/`; el servidor guarda un hash del token,
   nunca el token tal cual; logout la invalida en el servidor. El login compara el mail sin distinguir mayúsculas.
5. **Páginas.** `/`, `/index.html` y `/login.html` públicas; cualquier otro `.html` sin sesión → 302 a `/login.html`;
   `/admin.html` da 403 con mensaje a un estudiante (no redirección).
6. **APIs.** Las APIs de salas y registro son públicas por diseño; solo `/api/me` exige sesión en esta story.

## Consecuencias
- `/salas.html` queda protegida, así que FIL-05 de 06-ev-filtrar-salas (pin `ff4a058`) falla con login implementado.
  Resuelto con **06-ev-filtrar-salas v2**: FIL-05 registra un estudiante e inicia sesión antes de abrir la página
  (FIL-01…04, 06 y 07 sin cambios). Pin nuevo, común a registro, filtrar v2 y login.
- **Un solo pin por base**: `evals/support/app-server.js` está dentro de lo pineado, así que en cada base las evals de
  todas las stories corren con el mismo commit del GT. El helper gana `startApp({ env })` y `stopAndReadDb()` (LOG-08);
  sin argumentos se comporta igual que antes (registro sin cambios de bytes).
- 06-ev-login-logout suma SameSite/Path en LOG-01 y LOG-08 (token no guardado tal cual: bytes de la base completa).
