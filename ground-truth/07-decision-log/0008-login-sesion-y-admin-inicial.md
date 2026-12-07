---
id: 0008-login-sesion-y-admin-inicial
title: "Login del piloto: admin inicial desde el entorno, estudiantes por registro, sesión en el servidor y páginas protegidas"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: in-review
confidence: medium
sources:
  - "slack: ORT Bot DM 2026-12-06 — decisiones transversales a/b/c y propuesta de bases"
  - "slack: Joaquín Guerra DM 2026-12-07 22:45 — aprueba el plan de bases y pide arrancar con el contrato de login sobre la base 1"
  - "prd: /sources/PRD_reservas_salas.md §3 (primer administrador en datos iniciales) · §4 CAP-1 · §6"
updated: 2026-12-07
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
domain: product
decided_by: ["Joaquín Guerra"]
proposed_by: ["ORT Bot"]
consulted: []
decided_on: "pending"
raised_on: "2026-12-06"
kind: open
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

## Decisión (propuesta)
1. **Admin inicial desde el entorno.** Al arrancar, si vienen `ADMIN_EMAIL` y `ADMIN_PASSWORD` (no vacíos) y ese mail no
   existe, se crea con rol `administrador` y hash scrypt. Si existe, no se toca. Sin las variables, no hay admin. Nada
   de credenciales en el código (un admin con contraseña literal es justo lo que marca el revisor de seguridad y metería ruido en el costo).
2. **Estudiantes por registro.** No se siembran: cada eval los crea con `POST /api/registro`.
3. **Entra con el contrato de login** (base 1 → base 2): la base 1 no se toca.
4. **Sesión en el servidor** con cookie `sid` HttpOnly; logout la invalida en el servidor.
5. **Páginas.** `/`, `/index.html` y `/login.html` públicas; cualquier otro `.html` sin sesión → 302 a `/login.html`;
   `/admin.html` da 403 a un estudiante.

## Consecuencias
- Con login implementado, FIL-05 de 06-ev-filtrar-salas (pin `ff4a058`) falla porque abre `/salas.html` sin sesión
  (verificado con una implementación de referencia descartable: login 7/7, registro 10/10, filtrar 6/7). Pregunta abierta 1
  de 03-us-login-logout: versión nueva de 06-ev-filtrar-salas con FIL-05 logueado.
- `evals/support/app-server.js` gana `startApp({ env })` (compatible: sin argumentos es igual que antes).
