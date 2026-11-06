---
id: 03-us-filtrar-salas
title: "SALAS-2 · Filtrar salas activas"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: draft
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-2"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
capability: 03-capability-catalogo-salas
depends_on: ["03-us-admin-gestionar-salas"]
related: []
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

- Hay salas activas y al menos una desactivada en datos de prueba.[^1]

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
- **When** filtra por un equipamiento (p. ej. pizarra)
- **Then** solo muestra las que cumplen ese criterio

**Scenario: Sin resultados**
- **Given** un filtro que ninguna sala activa cumple
- **When** aplica el filtro
- **Then** ve un estado vacío claro (sin salas que coincidan)

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — listar; filtrar capacidad; filtrar equipamiento
- [ ] Failure & error paths — N/A — filtros son de lectura; no hay mutación que falle
- [x] Edge & boundary values — capacidad mínima en el borde (6)
- [x] Permissions & access — estudiante no ve desactivadas
- [x] Data rules & validation — solo activas en el listado estudiante
- [x] Empty/zero states — sin resultados del filtro

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
El listado de estudiante nunca incluye salas desactivadas. Los filtros de capacidad mínima y equipamiento restringen el conjunto visible sin mutar datos.

### Reference shapes
- `N/A — greenfield`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**

## Evals

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Listar solo activas | e2e / integración | Sin desactivadas |
| Capacidad mínima 6 | integración | Solo ≥ 6 |
| Equipamiento | integración | Solo coincidentes |
| Sin resultados | e2e | Estado vacío |

## Notes / human gates

El PRD no detalla si los filtros se combinan con AND/OR; ver pregunta abierta OQ-1.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-2
