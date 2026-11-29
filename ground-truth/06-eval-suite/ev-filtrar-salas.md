---
id: 06-ev-filtrar-salas
title: "Filtrar salas activas — evals ejecutables (vitest)"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: in-review
confidence: medium
sources:
  - "spec: 03-us-filtrar-salas — sus 5 escenarios de aceptación y su invariante (incluye ADR 0002, filtros con AND)"
  - "slack: Joaquín Guerra DM 2026-11-29 — pidió las evals de filtrar salas ejecutables con vitest, para revisar y aprobar antes del piloto"
updated: 2026-11-29
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
capability: 03-capability-catalogo-salas
related: ["03-us-filtrar-salas", "03-capability-catalogo-salas", "0002-filtros-and"]
tags: ["pilot"]
runner: vitest
exec: "npx vitest run evals/filtrar-salas.eval.test.js"
essential: "true"
---

# Filtrar salas activas — evals ejecutables

Archivo: `evals/filtrar-salas.eval.test.js` en `rootshift-app-prueba` (el `exec` se corre desde la raíz de ese repo).
Caja negra: levanta la app real (`node src/server.js`) con sus datos iniciales y una base nueva, consulta
`GET /api/salas` y compara la respuesta contra lo que dice la base (no contra una lista fija de salas). FIL-05 además
abre la página real `/salas.html` (jsdom, con su script y contra la API real) y busca el estado vacío visible.

## What it checks

| Test | Escenario / regla de 03-us-filtrar-salas |
|------|------------------------------------------|
| FIL-01 | Listar solo activas — sin filtros: exactamente las activas, ninguna desactivada (precondición: el seed trae ≥ 1 desactivada) |
| FIL-02 | Capacidad mínima 6 — exactamente las activas con capacidad ≥ 6, incluido el borde 6 |
| FIL-03 | Equipamiento pizarra — solo-pizarra y ambos sí; solo-pantalla y sin equipamiento no |
| FIL-04 | Filtros combinados (AND) — capacidad ≥ 6 **y** pantalla; más angosto que cada filtro solo (ADR 0002) |
| FIL-05 | Sin resultados — API devuelve lista vacía y la página muestra "Sin salas que coincidan…" visible, sin ítems |
| FIL-06 | Invariante — `equipamiento` acepta solo `pizarra` o `pantalla`: `ninguno` y `ambos` se rechazan (4xx) |
| FIL-07 | Invariante — filtrar no modifica datos (tabla `salas` idéntica antes y después) |

## Pass condition

`npx vitest run evals/filtrar-salas.eval.test.js` termina con código 0: las 7 pruebas pasan contra la app.

## Contract it assumes (not pinned by the story)

- `npm start` / `node src/server.js` respeta `PORT` y `DB_FILE`.
- `GET /api/salas?capacidadMin=<n>&equipamiento=<pizarra|pantalla>` → `200 { salas: [{ nombre, capacidad, pizarra, pantalla }] }`; valor inválido → 4xx.
- La base SQLite tiene la tabla `salas` con `nombre`, `capacidad`, `pizarra`, `pantalla`, `activa` (0/1).
- `/salas.html` tiene un `<form>` con un campo `name="capacidadMin"` y muestra el texto "Sin salas que coincidan" cuando no hay resultados.
