---
id: 06-ev-filtrar-salas
title: "Filtrar salas activas — evals ejecutables (vitest) · v2"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: approved
version: 2
previous_version: "v1 — pin ff4a058, aprobada 2026-11-29 (FIL-05 abría /salas.html sin sesión); sigue siendo la de la línea base del 2026-12-06"
confidence: high
sources:
  - "spec: 03-us-filtrar-salas — sus 5 escenarios de aceptación, su invariante y su contrato fijo con datos iniciales (Reference shapes; ADR 0002, decisión 0007)"
  - "slack: Joaquín Guerra DM 2026-12-07 23:54 CET — sí a la v2: FIL-05 inicia sesión como estudiante antes de abrir /salas.html; pin nuevo, un solo pin por base"
  - "slack: Joaquín Guerra DM 2026-11-29 — pidió las evals de filtrar salas ejecutables con vitest, para revisar y aprobar antes del piloto"
  - "slack: Joaquín Guerra DM 2026-11-29 23:03 CET — 5 cambios (contrato, datos iniciales, mensajes exactos, evals intocables, reporte JSON) y aprobación condicionada a ellos"
updated: 2026-12-08
last_validated: "2026-12-08"
validated_by: "Joaquín Guerra"
approved_on: "2026-12-08T13:37+01:00"
approval: "v2 aprobada — Joaquín Guerra, Slack DM 2026-12-08 13:37 CET, pin 0754263 (v1: aprobada 2026-11-29, pin ff4a058, sigue siendo la de registro/filtrar sobre pilot-base-frozen)"
applies_to: ["reservas-salas"]
story: 03-us-filtrar-salas
capability: 03-capability-catalogo-salas
related: ["03-us-filtrar-salas", "03-us-login-logout", "0008-login-sesion-y-admin-inicial", "03-capability-catalogo-salas", "0002-filtros-and", "0007-evals-piloto-contrato-y-ejecucion"]
tags: ["pilot"]
runner: vitest
exec: "node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-filtrar-salas --file evals/filtrar-salas.eval.test.js --base base-1-login --pin 07542634206cab7c1a802ff01c581aaae95b1657"
essential: "true"
---

# Filtrar salas activas — evals ejecutables

Archivo: `06-eval-suite/vitest/evals/filtrar-salas.eval.test.js` en este GT (copia fija) = `evals/filtrar-salas.eval.test.js`
en `rootshift-app-prueba` (idéntico, y no se puede tocar). El `exec` se corre desde la raíz del repo de la app.
Caja negra: levanta la app real (`node src/server.js`) con una base nueva y sus datos iniciales, consulta `GET /api/salas`
y compara contra la **lista fija** de datos iniciales de 03-us-filtrar-salas (11 salas, 2 desactivadas). FIL-05 además
abre la página real `/salas.html` (jsdom, con su script y contra la API real) **con sesión de estudiante**: v2, porque con
03-us-login-logout `/salas.html` es una página protegida (`/api/salas` sigue pública por diseño).

## What it checks

| Test | Escenario / regla de 03-us-filtrar-salas | Se exige |
|------|------------------------------------------|----------|
| FIL-01 | Listar solo activas | la base arrancó con exactamente los 11 datos iniciales; sin filtros → las 9 activas, ni Vinicunca ni Yerupajá; forma `{ id, nombre, capacidad, pizarra: bool, pantalla: bool }` |
| FIL-02 | Capacidad mínima 6 (borde incluido) | Fitz Roy, Llullaillaco, Mercedario, Ojos del Salado, Tronador |
| FIL-03 | Equipamiento pizarra | Aconcagua, Cerro Torre, Fitz Roy, Mercedario (no Bermejo, Domuyo, …) |
| FIL-04 | Filtros combinados (AND, ADR 0002) | `capacidadMin=6&equipamiento=pantalla` → Llullaillaco, Mercedario, Tronador; menos que cada filtro solo |
| FIL-05 | Sin resultados | `capacidadMin=13` → `{ "salas": [] }`; **v2:** registra un estudiante (`POST /api/registro` → 201), inicia sesión (`POST /api/login` → 200 + cookie `sid`) y abre `/salas.html` con esa cookie (sin redirección); en la página (campo `capacidadMin`) se ve, exacto, `Sin salas que coincidan con los filtros elegidos.` y ningún `<li>` visible |
| FIL-06 | Invariante — equipamiento solo `pizarra`/`pantalla` | `ninguno` y `ambos` → 400 · `El equipamiento debe ser "pizarra" o "pantalla".` |
| FIL-07 | Invariante — filtrar no modifica datos | tabla `salas` idéntica antes y después de consultar |

Si la app no arranca, las 7 pruebas fallan cada una con ese error (no quedan como "skipped"), así el conteo por escenario es real.

## Pass condition

El `exec` termina con código 0: las 7 pruebas pasan contra la app, corridas desde la copia fija del GT y sin que la
corrida haya tocado `evals/`. Exit 1 = alguna prueba falló; exit 3 = la corrida tocó `evals/`; exit 4 = no se pudo correr.

## Contract

Fijado en 03-us-filtrar-salas › Reference shapes: `GET /api/salas` (parámetros, status, campos, mensajes exactos),
esquema de `salas` con `pizarra`/`pantalla`/`activa` como 0/1, datos iniciales exactos, `/salas.html` con
`capacidadMin` y resultados en `<li>`, `src/server.js` con `PORT`/`DB_FILE`, Node 24 + `node:sqlite`.

## Cómo se corre (evals intocables + reporte por corrida)

Ver [vitest/README.md](vitest/README.md). Reporte de cada corrida:
`delivery-system/eval-reports/06-ev-filtrar-salas/<UTC>-<commit app>.json` (+ `.vitest.json`) y una línea en
`delivery-system/eval-reports/index.jsonl`.

Base y pin (v2): pin `0754263`, el mismo que login y registro en la base 1 (un solo pin por base). `--base base-1-login`
(base 1 + copia de `evals/` de este pin). Ahí FIL-05 falla (no hay login: la precondición da 404) y las otras 6 pasan; con
login implementado (referencia descartable) pasan las 7. La v1 (pin `ff4a058`, `--base pilot-base`) queda como la de la
línea base del 2026-12-06.

## Approval

**Approved** por Joaquín Guerra — Slack DM 2026-12-08 13:37 CET: 06-ev-filtrar-salas v2, pin `0754263` (congelado), base
`base-1-login-frozen` (`2e09ed1` = `0e2e4a1` + copia de `evals/` del pin). Revisó la prueba: la base falla por la razón
correcta, la referencia descartable pasa las tres evals y los cuatro mutantes caen donde tienen que caer.
