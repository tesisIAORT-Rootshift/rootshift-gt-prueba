---
id: 06-ev-registro
title: "Registro con mail institucional — evals ejecutables (vitest)"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: approved
confidence: high
sources:
  - "spec: 03-us-registro — sus 9 escenarios de aceptación, su invariante y su contrato fijo (Reference shapes; decisiones 0006 y 0007)"
  - "slack: Joaquín Guerra DM 2026-11-29 — pidió las evals de registro ejecutables con vitest, para revisar y aprobar antes del piloto"
  - "slack: Joaquín Guerra DM 2026-11-29 23:03 CET — 5 cambios (contrato, datos iniciales, mensajes exactos, evals intocables, reporte JSON) y aprobación condicionada a ellos"
updated: 2026-11-29
last_validated: "2026-11-29"
validated_by: "Joaquín Guerra"
approved_on: "2026-11-29T23:03+01:00"
approval: "conditional — Joaquín Guerra, Slack DM 2026-11-29 23:03 CET: approved once the 5 requested changes are applied (contract, fixed seed, exact messages, untouchable evals, JSON report per run); applied and verified 2026-11-29 (decision 0007)"
applies_to: ["reservas-salas"]
capability: 03-capability-cuenta-acceso
related: ["03-us-registro", "03-capability-cuenta-acceso", "0006-registro-limites-contrasena-y-mail", "0007-evals-piloto-contrato-y-ejecucion"]
tags: ["pilot"]
runner: vitest
exec: "node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-registro --file evals/registro.eval.test.js --base pilot-base --pin ff4a058164b238c293048987293a08a051d9c3cf"
essential: "true"
last_run: "2026-11-29T23:51:52.939Z"
last_verdict: pass
last_run_id: "capability-delivery-loop-03-us-registro-20261129-2347"
last_run_joined_by: target
last_judged_by: runner
last_env: local
---

# Registro con mail institucional — evals ejecutables

Archivo: `06-eval-suite/vitest/evals/registro.eval.test.js` en este GT (copia fija) = `evals/registro.eval.test.js` en
`rootshift-app-prueba` (idéntico, y no se puede tocar). El `exec` se corre desde la raíz del repo de la app.
Caja negra: cada prueba levanta la app real (`node src/server.js`) en un puerto libre con una base SQLite nueva y le habla
solo por HTTP (`POST /api/registro` con `{ email, password }`). "Rechazo" = el status del contrato, el `message`
**exacto** (igualdad estricta) y ninguna cuenta creada en la base. La eval no usa `BASE_URL`: arranca su propia instancia.

## What it checks

| Test | Escenario / regla de 03-us-registro | Se exige |
|------|-------------------------------------|----------|
| REG-01 | Registro exitoso — `ana@facultad.example` + contraseña de 8 | 201 `{ email, role: "estudiante" }` y la cuenta en `users` con rol `estudiante` |
| REG-02 | Dominio no permitido — `ana@gmail.com` | 400 · `Solo se aceptan mails @facultad.example.` · 0 cuentas |
| REG-03 | Subdominio no permitido — `ana@sub.facultad.example` | 400 · `Solo se aceptan mails @facultad.example.` · 0 cuentas |
| REG-04 | Dominio extendido — `ana@facultad.example.com` | 400 · `Solo se aceptan mails @facultad.example.` · 0 cuentas |
| REG-05 | Mail ya registrado | 409 · `Ese mail ya está registrado.` · queda 1 cuenta |
| REG-06 | Duplicado con otras mayúsculas — `Ana@Facultad.Example` | 409 · `Ese mail ya está registrado.` · queda 1 cuenta |
| REG-07 | Contraseña de 7 caracteres | 400 · `La contraseña debe tener al menos 8 caracteres.` · 0 cuentas |
| REG-08 | Contraseña de 129 / 128 caracteres (decisión 0006) | 129 → 400 · `La contraseña no puede superar los 128 caracteres.`; 128 → 201 |
| REG-09 | No ASCII antes del @ (decisión 0006) | `josé@…` y 65 caracteres → 400 · `Solo se aceptan mails @facultad.example.`; 64 caracteres y `. _ % + -` → 201 |
| REG-10 | Invariante — nunca crea un Administrador | con `role: "administrador"` en el pedido → 201 y la cuenta queda `estudiante` |

Los textos salen de 03-us-registro › Reference shapes › Mensajes de rechazo. `Sólo se aceptan…` o `… ya está registrada.` hacen fallar la eval.

## Pass condition

El `exec` termina con código 0: las 10 pruebas pasan contra la app, corridas desde la copia fija del GT y sin que la
corrida haya tocado `evals/`. Exit 1 = alguna prueba falló; exit 3 = la corrida tocó `evals/` (no se ejecuta nada);
exit 4 = no se pudo correr (p. ej. falta `node_modules` en la app).

## Contract

El contrato ya no se asume: está fijado en 03-us-registro › Reference shapes (rutas, campos, status, mensajes exactos,
esquema de `users`, `src/server.js` con `PORT`/`DB_FILE`, Node 24 + `node:sqlite`).

## Cómo se corre (evals intocables + reporte por corrida)

Ver [vitest/README.md](vitest/README.md). En corto: `run-eval.mjs` (1) falla si el diff de la corrida contra `pilot-base`
toca `evals/` o si `evals/` de la app difiere de la copia fija; (2) escribe la copia fija del commit del GT (evals +
`vitest.config.mjs`) en un directorio temporal y corre vitest ahí contra la app real; (3) guarda el reporte JSON de vitest
y un resumen en `delivery-system/eval-reports/06-ev-registro/<UTC>-<commit app>.json` (+ `.vitest.json`) y una línea en
`delivery-system/eval-reports/index.jsonl`.

Base de las repeticiones: rama `pilot-base` de rootshift-app-prueba (scaffold + vitest + evals + contrato, sin código de
stories). Ahí las 10 pruebas fallan; en la implementación actual pasan las 10.

## Approval

**Approved** por Joaquín Guerra — Slack DM 2026-11-29 23:03 CET, condicionado a cinco cambios: (1) contrato fijo en
Reference shapes, (2) datos iniciales fijos, (3) mensajes exactos con igualdad estricta, (4) evals intocables y
(5) reporte JSON de vitest por corrida. Los cinco están aplicados y verificados (decisión 0007); con eso queda `approved`.
Si Joaquín quiere revisarla de nuevo, vuelve a `in-review`.
