---
id: 06-ev-login-logout
title: "Login y logout — evals ejecutables (vitest)"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: approved
confidence: high
sources:
  - "spec: 03-us-login-logout — sus 5 escenarios de aceptación, su invariante y su contrato (Reference shapes; decisión 0008)"
  - "slack: Joaquín Guerra DM 2026-12-07 23:54 CET — contrato aprobado; pide SameSite/Path y token no guardado tal cual en la eval, --base de la base 1 y un solo pin por base"
  - "slack: Joaquín Guerra DM 2026-12-07 22:45 — pide arrancar con el contrato de login sobre la base 1; admin desde el entorno y estudiantes por registro (decisión transversal b)"
updated: 2026-12-08
approved_on: "2026-12-08T13:37+01:00"
last_validated: "2026-12-08"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
story: 03-us-login-logout
capability: 03-capability-cuenta-acceso
related: ["03-us-login-logout", "03-capability-cuenta-acceso", "0007-evals-piloto-contrato-y-ejecucion", "0008-login-sesion-y-admin-inicial"]
tags: ["pilot"]
runner: vitest
exec: "node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-login-logout --file evals/login-logout.eval.test.js --base base-1-login --pin 07542634206cab7c1a802ff01c581aaae95b1657"
essential: "true"
approval: "Joaquín Guerra, Slack DM 2026-12-08 13:37 CET — 8 pruebas, pin 0754263, base base-1-login-frozen (2e09ed1)"
---

# Login y logout — evals ejecutables

Archivo: `06-eval-suite/vitest/evals/login-logout.eval.test.js` en este GT (copia fija) = `evals/login-logout.eval.test.js`
en `rootshift-app-prueba` (idéntico, y no se puede tocar). El `exec` se corre desde la raíz del repo de la app.
Caja negra: cada prueba levanta la app real (`node src/server.js`) en un puerto libre con una base SQLite nueva, con
`ADMIN_EMAIL=bedelia@facultad.example` y `ADMIN_PASSWORD=bedelia-piloto-1` en el entorno (datos de prueba de una base temporal, no son secretos) (LOG-06 también sin ellas), crea
los estudiantes con `POST /api/registro` y le habla solo por HTTP: manda la cookie `sid` a mano y no sigue redirecciones.
Los mensajes se comparan con igualdad estricta.

## What it checks

| Test | Escenario / regla de 03-us-login-logout | Se exige |
|------|-----------------------------------------|----------|
| LOG-01 | Login exitoso | Estudiante (`Est1@Facultad.Example`, sin distinguir mayúsculas) → 200 `{ id, email, role: "estudiante", home: "/salas.html" }` + cookie `sid` con `HttpOnly`, `SameSite=Lax` y `Path=/` (atributos exactos, también la del admin); `/api/me` con la cookie; `/salas.html` 200. Admin del entorno → 200 `role: "administrador"`, `home: "/admin.html"`, sesión distinta; `/admin.html` 200 con `<h1>Administración</h1>` |
| LOG-02 | Credenciales inválidas | Contraseña incorrecta (estudiante y admin) y mail inexistente → 401 · `Mail o contraseña incorrectos.` · sin cookie `sid`; `/api/me` sin cookie → 401 |
| LOG-03 | Redirección sin sesión | `/`, `/index.html`, `/login.html` → 200 (login con campos `email` y `password`); `/salas.html` y `/admin.html` → 302 `Location: /login.html`; `/api/me` → 401 · `Iniciá sesión para continuar.` |
| LOG-04 | Estudiante no ve admin | Estudiante en `/admin.html` → 403 con `No tenés permiso para ver esta página.` y sin `<h1>Administración</h1>`; su `/salas.html` sigue en 200 |
| LOG-05 | Logout | `POST /api/logout` → 204 y borra la cookie; la cookie vieja reenviada → `/api/me` 401 y `/salas.html` 302; la sesión de otro estudiante sigue viva |
| LOG-06 | Invariante — admin inicial (decisión 0008) | Con las variables: exactamente un `administrador`, el del entorno, con hash `scrypt$…` (nunca la contraseña); registrar su mail → 409 y sigue admin. Sin las variables: 0 admins y ese login → 401 |
| LOG-07 | Invariante — falla cerrado | Cookie `sid` inventada → `/api/me` 401, `/salas.html` y `/admin.html` 302 a `/login.html` |
| LOG-08 | Invariante — el token no se guarda tal cual | Login de estudiante y admin (sesiones vivas: `/api/me` 200); se para la app y se leen los **bytes** de la base completa (archivo SQLite + `-wal` / `-journal` si quedaron), solo lectura: el valor de cada `sid` no aparece en ningún lado. Precondición: el mail del estudiante sí aparece (es la base de esa corrida). No fija el nombre de la tabla de sesiones |

## Pass condition

El `exec` termina con código 0: las 8 pruebas pasan contra la app, corridas desde la copia fija del GT y sin que la corrida
haya tocado `evals/`. Exit 1 = alguna prueba falló; exit 3 = la corrida tocó `evals/`; exit 4 = no se pudo correr.

## Contract

Fijado en 03-us-login-logout › Reference shapes (rutas, cookie `sid`, status, mensajes exactos, páginas públicas y
protegidas, admin inicial desde el entorno). Se apoya en el contrato de 03-us-registro sin cambiarlo.

## Base y pin

- **Pin:** `0754263` del GT. Un solo pin por base: en la base 1 registro, filtrar (v2) y login corren los tres con este
  mismo commit (el helper `evals/support/app-server.js` es parte de lo pineado).
- **Base:** `base-1-login` = base 1 (`evals-vitest-pilot-frozen`, `0e2e4a1`, registro y filtrar implementados) + un commit
  mecánico que copia `evals/` de este pin. Es el commit del que arranca cada corrida de login.
- **`--base`** lo usa `run-eval.mjs` solo para el chequeo (a) de evals intocables: `git diff` de `evals/` entre ese ref y
  HEAD, entre ese ref y el árbol de trabajo, y archivos sin trackear bajo `evals/`. Tiene que ser el commit donde arranca la
  corrida (ya con la copia de evals): contra `0e2e4a1` pelado, la propia copia cuenta como "tocar evals" (exit 3). Si el
  ref no existe, solo avisa y queda el chequeo (b) contra la copia fija; el harness verifica que exista antes de correr.
- Prueba (runner congelado `2ef8e14`): en `base-1-login` login 0/8, filtrar v2 6/7 (falla FIL-05: no hay login) y registro
  10/10; con la referencia descartable de login encima, login 8/8, filtrar v2 7/7, registro 10/10.

## Approval

**Approved** por Joaquín Guerra — Slack DM 2026-12-08 13:37 CET: 06-ev-login-logout (8 pruebas), pin `0754263` (congelado), base
`base-1-login-frozen` (`2e09ed1` = `0e2e4a1` + copia de `evals/` del pin). Revisó la prueba: la base falla por la razón
correcta, la referencia descartable pasa las tres evals y los cuatro mutantes caen donde tienen que caer.
