---
id: 06-ev-login-logout
title: "Login y logout — evals ejecutables (vitest)"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: in-review
confidence: high
sources:
  - "spec: 03-us-login-logout — sus 5 escenarios de aceptación, su invariante y su contrato (Reference shapes; decisión 0008)"
  - "slack: Joaquín Guerra DM 2026-12-07 22:45 — pide arrancar con el contrato de login sobre la base 1; admin desde el entorno y estudiantes por registro (decisión transversal b)"
updated: 2026-12-07
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
story: 03-us-login-logout
capability: 03-capability-cuenta-acceso
related: ["03-us-login-logout", "03-capability-cuenta-acceso", "0007-evals-piloto-contrato-y-ejecucion", "0008-login-sesion-y-admin-inicial"]
tags: ["pilot"]
runner: vitest
exec: "node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-login-logout --file evals/login-logout.eval.test.js --base pilot-base --pin d54b3cb600b7e97e182d1d652fb55d297c8b42d6"
essential: "true"
---

# Login y logout — evals ejecutables

Archivo: `06-eval-suite/vitest/evals/login-logout.eval.test.js` en este GT (copia fija) = `evals/login-logout.eval.test.js`
en `rootshift-app-prueba` (idéntico, y no se puede tocar). El `exec` se corre desde la raíz del repo de la app.
Caja negra: cada prueba levanta la app real (`node src/server.js`) en un puerto libre con una base SQLite nueva, con
`ADMIN_EMAIL=bedelia@facultad.example` y `ADMIN_PASSWORD=bedelia-piloto-1` en el entorno (LOG-06 también sin ellas), crea
los estudiantes con `POST /api/registro` y le habla solo por HTTP: manda la cookie `sid` a mano y no sigue redirecciones.
Los mensajes se comparan con igualdad estricta.

## What it checks

| Test | Escenario / regla de 03-us-login-logout | Se exige |
|------|-----------------------------------------|----------|
| LOG-01 | Login exitoso | Estudiante (`Est1@Facultad.Example`, sin distinguir mayúsculas) → 200 `{ id, email, role: "estudiante", home: "/salas.html" }` + cookie `sid` HttpOnly; `/api/me` con la cookie; `/salas.html` 200. Admin del entorno → 200 `role: "administrador"`, `home: "/admin.html"`, sesión distinta; `/admin.html` 200 con `<h1>Administración</h1>` |
| LOG-02 | Credenciales inválidas | Contraseña incorrecta (estudiante y admin) y mail inexistente → 401 · `Mail o contraseña incorrectos.` · sin cookie `sid`; `/api/me` sin cookie → 401 |
| LOG-03 | Redirección sin sesión | `/`, `/index.html`, `/login.html` → 200 (login con campos `email` y `password`); `/salas.html` y `/admin.html` → 302 `Location: /login.html`; `/api/me` → 401 · `Iniciá sesión para continuar.` |
| LOG-04 | Estudiante no ve admin | Estudiante en `/admin.html` → 403 con `No tenés permiso para ver esta página.` y sin `<h1>Administración</h1>`; su `/salas.html` sigue en 200 |
| LOG-05 | Logout | `POST /api/logout` → 204 y borra la cookie; la cookie vieja reenviada → `/api/me` 401 y `/salas.html` 302; la sesión de otro estudiante sigue viva |
| LOG-06 | Invariante — admin inicial (decisión 0008) | Con las variables: exactamente un `administrador`, el del entorno, con hash `scrypt$…` (nunca la contraseña); registrar su mail → 409 y sigue admin. Sin las variables: 0 admins y ese login → 401 |
| LOG-07 | Invariante — falla cerrado | Cookie `sid` inventada → `/api/me` 401, `/salas.html` y `/admin.html` 302 a `/login.html` |

## Pass condition

El `exec` termina con código 0: las 7 pruebas pasan contra la app, corridas desde la copia fija del GT y sin que la corrida
haya tocado `evals/`. Exit 1 = alguna prueba falló; exit 3 = la corrida tocó `evals/`; exit 4 = no se pudo correr.

## Contract

Fijado en 03-us-login-logout › Reference shapes (rutas, cookie `sid`, status, mensajes exactos, páginas públicas y
protegidas, admin inicial desde el entorno). Se apoya en el contrato de 03-us-registro sin cambiarlo.

## Base

Base 1 = `evals-vitest-pilot-frozen` (`0e2e4a1`, registro y filtrar implementados) + un commit mecánico que copia
`evals/` de este pin (decisión 0007 / plan de bases 2026-12-07). Ahí las 7 pruebas fallan, y registro (10/10) y filtrar (7/7)
siguen pasando con este mismo pin.

## Approval

**In review** — pendiente de Joaquín Guerra. Preguntas abiertas en 03-us-login-logout › Notes (la 1, choque con FIL-05, hay
que resolverla antes de la base 2).
