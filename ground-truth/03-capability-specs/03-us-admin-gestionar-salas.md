---
id: 03-us-admin-gestionar-salas
title: "SALAS-1 · Admin gestiona salas"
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
depends_on: ["03-us-login-logout"]
related: ["03-us-agenda-y-cancelacion-admin"]
tags: []
---

# User story: Admin gestiona salas

**As a** `administrador` **I want** `crear, editar y desactivar salas` **so that** `el catálogo refleja las salas reales de la facultad`.

**Demonstrates:** Crear sala válida; rechazar nombre duplicado y capacidad fuera de rango; bloquear desactivación si hay reservas futuras indicando cuántas.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Administrador | Crear, editar, desactivar salas | Desactivar con reservas futuras sin cancelarlas |
| Estudiante | — | Crear/editar/desactivar salas |

## Preconditions

- Sesión de Administrador.[^1]

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: Crear sala válida**
- **Given** un nombre libre, capacidad entre 2 y 12, y un equipamiento válido
- **When** el admin crea la sala
- **Then** la sala queda activa y visible para estudiantes

**Scenario: Nombre duplicado**
- **Given** ya existe una sala llamada “Sala A”
- **When** el admin intenta crear otra “Sala A”
- **Then** da error por nombre repetido

**Scenario: Capacidad fuera de rango**
- **Given** capacidad 1 o 13
- **When** el admin intenta crear o editar
- **Then** da error porque la capacidad debe estar entre 2 y 12

**Scenario: Desactivar con reservas futuras**
- **Given** una sala con N reservas futuras
- **When** el admin intenta desactivarla
- **Then** se bloquea y el mensaje dice cuántas reservas futuras tiene

**Scenario: Desactivar sin reservas futuras**
- **Given** una sala sin reservas futuras
- **When** el admin la desactiva
- **Then** deja de aparecer a estudiantes y no acepta reservas nuevas

**Scenario: Estudiante no gestiona**
- **Given** un Estudiante autenticado
- **When** intenta abrir la gestión de salas
- **Then** no puede verla

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — crear válida; desactivar sin futuras
- [x] Failure & error paths — nombre duplicado; capacidad inválida; desactivar con futuras
- [x] Edge & boundary values — capacidad 2 y 12 ok; 1 y 13 no
- [x] Permissions & access — solo admin
- [x] Data rules & validation — nombre único; equipamiento en el conjunto permitido
- [ ] Empty/zero states — N/A — el listado vacío de salas no es un flujo de esta story (datos iniciales traen 6)

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
Nombre único. Capacidad ∈ [2,12]. Desactivar con reservas futuras falla cerrado e informa la cantidad. Sala desactivada no acepta reservas nuevas ni aparece a estudiantes.

### Reference shapes
- `N/A — greenfield`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**

## Evals

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Crear sala válida | integración | Sala activa creada |
| Nombre duplicado | integración | Error |
| Capacidad fuera de rango | integración | Error |
| Desactivar con futuras | integración | Bloqueo + cantidad en mensaje |
| Desactivar sin futuras | integración | Oculta a estudiantes |
| Estudiante no gestiona | e2e | Sin acceso |

## Notes / human gates

Cancelar las reservas futuras antes de desactivar es de CAP-5 (AGENDA).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-2
