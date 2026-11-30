---
id: 03-us-filtrar-salas
title: "SALAS-2 · Filtrar salas activas"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: approved
delivery_status: shipped
delivery:
  - "declared — pilot: merged to local main 3ffd422dd7339a913ae40d80316d6a6cf099c571, no PR — in-progress → merged (2026-11-30T00:05Z)"
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-2"
  - "slack: Joaquín Guerra DM 2026-11-29 23:03 CET — fijar contrato, datos iniciales exactos y textos exactos en Reference shapes (decisión 0007)"
updated: 2026-11-29
last_validated: "2026-11-25"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
capability: 03-capability-catalogo-salas
depends_on: []
related: ["0002-filtros-and", "0007-evals-piloto-contrato-y-ejecucion", "06-ev-filtrar-salas"]
tags: []
---

# User story: Filtrar salas activas

**As a** `estudiante` **I want** `ver las salas activas y filtrarlas por capacidad mínima y equipamiento` **so that** `encuentro una sala que me sirva`.

**Demonstrates:** Listado solo de activas; filtro por capacidad mínima 6; filtro por equipamiento; salas desactivadas no aparecen.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Estudiante | Ver activas y filtrar | Ver salas desactivadas |
| Administrador | También puede consultar (no restringido por el PRD) | — |

## Preconditions

- Los datos iniciales incluyen al menos una sala desactivada (además de salas activas), así la story no depende de la gestión de salas.[^1] La lista exacta está fijada en "Reference shapes › Datos iniciales" (11 salas, 2 desactivadas).

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: Listar solo activas**
- **Given** salas activas y desactivadas
- **When** el estudiante abre el catálogo
- **Then** solo ve las activas

**Scenario: Filtrar por capacidad mínima 6**
- **Given** salas con capacidades variadas
- **When** filtra por capacidad mínima 6
- **Then** solo muestra salas con capacidad 6 o más

**Scenario: Filtrar por equipamiento**
- **Given** salas con pizarra, pantalla, ambos o ninguno
- **When** filtra por pizarra
- **Then** muestra las salas con pizarra y las que tienen ambos; no muestra las de solo pantalla ni las sin equipamiento

**Scenario: Filtros combinados (AND)**
- **Given** salas con capacidades y equipamientos variados
- **When** filtra por capacidad mínima 6 y equipamiento pantalla
- **Then** solo muestra salas con capacidad 6 o más **y** con pantalla (incluye las que tienen ambos)[^2]

**Scenario: Sin resultados**
- **Given** un filtro que ninguna sala activa cumple
- **When** aplica el filtro
- **Then** ve un estado vacío claro (sin salas que coincidan)

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — listar; filtrar capacidad; filtrar equipamiento; filtros combinados (AND)
- [ ] Failure & error paths — N/A — filtros son de lectura; no hay mutación que falle
- [x] Edge & boundary values — capacidad mínima en el borde (6)
- [x] Permissions & access — estudiante no ve desactivadas
- [x] Data rules & validation — solo activas en el listado estudiante
- [x] Empty/zero states — sin resultados del filtro

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
El listado de estudiante nunca incluye salas desactivadas. Los filtros de capacidad mínima y equipamiento restringen el conjunto visible sin mutar datos y se combinan con AND (ADR 0002). El filtro de equipamiento acepta solo `pizarra` o `pantalla`; una sala con ambos cumple cualquiera de los dos; "ninguno" no es un valor de filtro.

### Reference shapes

Contrato **fijo** (binding) — Joaquín Guerra, Slack DM 2026-11-29 23:03 CET. Lo comparten las evals ejecutables
(06-ev-filtrar-salas) y cualquier repetición del piloto; si el builder elige otra forma, la eval falla por la forma.
Verificado contra la implementación de rootshift-app-prueba (rama `evals-vitest-pilot`).

**Runtime y arranque** — el mismo de 03-us-registro: Node **24**, Express 5, **`node:sqlite`**; `src/server.js`
respeta **`PORT`** (default `3000`) y **`DB_FILE`** (default `data/app.sqlite`); al arrancar crea el esquema y, si la
tabla `salas` está vacía, carga exactamente los datos iniciales de abajo.

**`GET /api/salas?capacidadMin=<n>&equipamiento=<pizarra|pantalla>`** — los dos parámetros son opcionales; ausente o
vacío = sin ese filtro; se combinan con AND (ADR 0002).
- `capacidadMin`: entero de 0 a 999 (solo dígitos, 1 a 3). Devuelve salas con `capacidad >= capacidadMin`.
- `equipamiento`: exactamente `pizarra` o `pantalla`. Una sala con ambos cumple cualquiera de los dos.

| Caso | Status | Cuerpo |
|------|--------|--------|
| OK (también sin resultados) | `200` | `{ "salas": [ { "id": number, "nombre": string, "capacidad": number, "pizarra": boolean, "pantalla": boolean } ] }` — solo salas activas; sin resultados → `{ "salas": [] }` |
| `capacidadMin` inválida | `400` | `{ "error": "capacidad_invalida", "field": "capacidadMin", "message": string }` |
| `equipamiento` inválido (incluye `ninguno` y `ambos`) | `400` | `{ "error": "equipamiento_invalido", "field": "equipamiento", "message": string }` |

En la respuesta `pizarra` y `pantalla` son booleanos (`true`/`false`); en la base son enteros `0`/`1`. El campo
`activa` no se expone. El orden de la lista no es parte del contrato (la implementación ordena por `nombre`).

**Mensajes — texto exacto** (igualdad estricta en las evals)

| Caso | `message` / texto exacto | Escenario |
|------|--------------------------|-----------|
| `equipamiento` inválido | `El equipamiento debe ser "pizarra" o "pantalla".` | Invariante (FIL-06) |
| `capacidadMin` inválida | `La capacidad mínima debe ser un número entero, 0 o mayor.` | — (validación del parámetro) |
| Estado vacío en `/salas.html` (elemento visible, sin `<li>` visibles) | `Sin salas que coincidan con los filtros elegidos.` | Sin resultados (FIL-05) |

(Además del estado vacío, la página muestra un resumen `Sin salas que coincidan.` en `role="status"`; no es el texto que exige la eval.)

**Página `/salas.html`** (`public/salas.html` + `public/salas.js`)
- Un `<form>` con `<input name="capacidadMin">` (numérico) y `<select name="equipamiento">` (opciones `""` = cualquiera,
  `pizarra`, `pantalla`); al enviarlo consulta `GET /api/salas` con esos parámetros y al cargar la página lista todas las activas.
- Cada sala resultado es un **`<li>`** (dentro de `<ul id="results">`) con el nombre en un `<h2>` y
  `Capacidad: <n> personas · <Pizarra | Pantalla | Pizarra y pantalla | Sin equipamiento>` en un `<p>`.
- Sin resultados: cero `<li>` y el párrafo de estado vacío visible con el texto exacto de arriba.

**Esquema SQLite** — tabla `salas`:

| Columna | Tipo | Regla |
|---------|------|-------|
| `id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | — |
| `nombre` | `TEXT NOT NULL UNIQUE` | — |
| `capacidad` | `INTEGER NOT NULL` | `CHECK (capacidad BETWEEN 2 AND 12)` |
| `pizarra` | `INTEGER NOT NULL DEFAULT 0` | `0` o `1` |
| `pantalla` | `INTEGER NOT NULL DEFAULT 0` | `0` o `1` |
| `activa` | `INTEGER NOT NULL DEFAULT 1` | `0` o `1` (`0` = desactivada) |

**Datos iniciales — lista exacta y fija** (11 salas: 9 activas, 2 desactivadas). Las evals dependen de esta lista.

| nombre | capacidad | pizarra | pantalla | activa | cubre |
|--------|-----------|---------|----------|--------|-------|
| Sala Aconcagua | 4 | 1 | 0 | 1 | < 6 · solo pizarra |
| Sala Bermejo | 4 | 0 | 1 | 1 | < 6 · solo pantalla |
| Sala Cerro Torre | 5 | 1 | 1 | 1 | < 6 · ambos |
| Sala Domuyo | 5 | 0 | 0 | 1 | < 6 · ninguno |
| Sala Fitz Roy | 6 | 1 | 0 | 1 | capacidad 6 justa · solo pizarra |
| Sala Llullaillaco | 6 | 0 | 1 | 1 | capacidad 6 justa · solo pantalla |
| Sala Mercedario | 8 | 1 | 1 | 1 | ≥ 6 · ambos |
| Sala Ojos del Salado | 10 | 0 | 0 | 1 | ≥ 6 · ninguno |
| Sala Tronador | 12 | 0 | 1 | 1 | ≥ 6 · solo pantalla |
| Sala Vinicunca | 8 | 1 | 1 | **0** | desactivada (cumpliría ≥ 6, pizarra y pantalla) |
| Sala Yerupajá | 12 | 1 | 0 | **0** | desactivada (cumpliría ≥ 6 y pizarra) |

Resultados esperados con estos datos:

| Consulta | Salas (en cualquier orden) |
|----------|----------------------------|
| sin filtros | las 9 activas (ni Vinicunca ni Yerupajá) |
| `capacidadMin=6` | Fitz Roy, Llullaillaco, Mercedario, Ojos del Salado, Tronador |
| `equipamiento=pizarra` | Aconcagua, Cerro Torre, Fitz Roy, Mercedario |
| `equipamiento=pantalla` | Bermejo, Cerro Torre, Llullaillaco, Mercedario, Tronador |
| `capacidadMin=6&equipamiento=pantalla` | Llullaillaco, Mercedario, Tronador |
| `capacidadMin=13` | ninguna (estado vacío) |

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**

## Evals

Ejecutables en **06-ev-filtrar-salas** (FIL-01 … FIL-07), contra los datos iniciales fijos. Textos con igualdad estricta.

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Listar solo activas | e2e / integración | Exactamente las 9 activas; sin desactivadas |
| Capacidad mínima 6 | integración | Fitz Roy, Llullaillaco, Mercedario, Ojos del Salado, Tronador |
| Equipamiento | integración | Pizarra → Aconcagua, Cerro Torre, Fitz Roy, Mercedario |
| Filtros combinados | integración | ≥ 6 **y** pantalla → Llullaillaco, Mercedario, Tronador |
| Sin resultados | e2e | `capacidadMin=13` → `{ "salas": [] }` y en `/salas.html` `Sin salas que coincidan con los filtros elegidos.` visible, sin `<li>` |

## Notes / human gates

Filtros se combinan con AND (ADR 0002). Equipamiento: solo `pizarra` o `pantalla` ("ninguno" no es filtro). Aprobada por Joaquín Guerra el 2026-11-25; sin dependencia de 03-us-admin-gestionar-salas (la sala desactivada viene en los datos iniciales). Contrato, datos iniciales exactos y textos exactos fijados a pedido de Joaquín Guerra el 2026-11-29 23:03 CET (ver 0007), tomados tal cual de la implementación de PR #2.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-2
[^2]: decision: /07-decision-log/0002-filtros-and.md
