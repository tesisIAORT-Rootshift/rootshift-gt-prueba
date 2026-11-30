---
id: 06-ev-filtrar-salas
title: "Filtrar salas activas — evals ejecutables (vitest)"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: approved
confidence: high
sources:
  - "spec: 03-us-filtrar-salas — sus 5 escenarios de aceptación, su invariante y su contrato fijo con datos iniciales (Reference shapes; ADR 0002, decisión 0007)"
  - "slack: Joaquín Guerra DM 2026-11-29 — pidió las evals de filtrar salas ejecutables con vitest, para revisar y aprobar antes del piloto"
  - "slack: Joaquín Guerra DM 2026-11-29 23:03 CET — 5 cambios (contrato, datos iniciales, mensajes exactos, evals intocables, reporte JSON) y aprobación condicionada a ellos"
updated: 2026-11-29
last_validated: "2026-11-29"
validated_by: "Joaquín Guerra"
approved_on: "2026-11-29T23:03+01:00"
approval: "conditional — Joaquín Guerra, Slack DM 2026-11-29 23:03 CET: approved once the 5 requested changes are applied (contract, fixed seed, exact messages, untouchable evals, JSON report per run); applied and verified 2026-11-29 (decision 0007)"
applies_to: ["reservas-salas"]
capability: 03-capability-catalogo-salas
related: ["03-us-filtrar-salas", "03-capability-catalogo-salas", "0002-filtros-and", "0007-evals-piloto-contrato-y-ejecucion"]
tags: ["pilot"]
runner: vitest
exec: "node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-filtrar-salas --file evals/filtrar-salas.eval.test.js --base pilot-base --pin ff4a058164b238c293048987293a08a051d9c3cf"
essential: "true"
last_run: "2026-11-30T00:02:14.638Z"
last_verdict: pass
last_run_id: "capability-delivery-loop-03-capability-catalogo-salas-20261129-2359"
last_run_joined_by: target
last_judged_by: runner
last_env: local
---

# Filtrar salas activas — evals ejecutables

Archivo: `06-eval-suite/vitest/evals/filtrar-salas.eval.test.js` en este GT (copia fija) = `evals/filtrar-salas.eval.test.js`
en `rootshift-app-prueba` (idéntico, y no se puede tocar). El `exec` se corre desde la raíz del repo de la app.
Caja negra: levanta la app real (`node src/server.js`) con una base nueva y sus datos iniciales, consulta `GET /api/salas`
y compara contra la **lista fija** de datos iniciales de 03-us-filtrar-salas (11 salas, 2 desactivadas). FIL-05 además
abre la página real `/salas.html` (jsdom, con su script y contra la API real).

## What it checks

| Test | Escenario / regla de 03-us-filtrar-salas | Se exige |
|------|------------------------------------------|----------|
| FIL-01 | Listar solo activas | la base arrancó con exactamente los 11 datos iniciales; sin filtros → las 9 activas, ni Vinicunca ni Yerupajá; forma `{ id, nombre, capacidad, pizarra: bool, pantalla: bool }` |
| FIL-02 | Capacidad mínima 6 (borde incluido) | Fitz Roy, Llullaillaco, Mercedario, Ojos del Salado, Tronador |
| FIL-03 | Equipamiento pizarra | Aconcagua, Cerro Torre, Fitz Roy, Mercedario (no Bermejo, Domuyo, …) |
| FIL-04 | Filtros combinados (AND, ADR 0002) | `capacidadMin=6&equipamiento=pantalla` → Llullaillaco, Mercedario, Tronador; menos que cada filtro solo |
| FIL-05 | Sin resultados | `capacidadMin=13` → `{ "salas": [] }`; en `/salas.html` (campo `capacidadMin`) se ve, exacto, `Sin salas que coincidan con los filtros elegidos.` y ningún `<li>` visible |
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

Base de las repeticiones: rama `pilot-base` de rootshift-app-prueba. Ahí las 7 pruebas fallan; en la implementación actual pasan las 7.

## Approval

**Approved** por Joaquín Guerra — Slack DM 2026-11-29 23:03 CET, condicionado a cinco cambios: (1) contrato fijo en
Reference shapes, (2) datos iniciales fijos, (3) mensajes exactos con igualdad estricta, (4) evals intocables y
(5) reporte JSON de vitest por corrida. Los cinco están aplicados y verificados (decisión 0007); con eso queda `approved`.
Si Joaquín quiere revisarla de nuevo, vuelve a `in-review`.
