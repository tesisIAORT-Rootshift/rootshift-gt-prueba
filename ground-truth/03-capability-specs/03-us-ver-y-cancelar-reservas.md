---
id: 03-us-ver-y-cancelar-reservas
title: "MISRES-1 · Ver y cancelar mis reservas"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: draft
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-4 RN-9, RN-10"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
capability: 03-capability-mis-reservas
depends_on: ["03-us-reservar-franja"]
related: ["02-business-rules"]
tags: []
---

# User story: Ver y cancelar mis reservas

**As a** `estudiante` **I want** `ver mis reservas (próximas y últimos 30 días) y cancelar las activas a tiempo` **so that** `libero la sala si no la voy a usar y recupero cupo de activas`.

**Demonstrates:** Listado con estados; cancelación OK con >1 h; rechazo con <1 h; tras cancelar, RN-6 libera un cupo.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Estudiante dueño | Ver las suyas; cancelar activas si ≥1 h antes | Cancelar con <1 h; ver reservas de otros |
| Administrador | Cancelar cualquiera (CAP-5, otra story) | — en esta story |

## Preconditions

- Estudiante autenticado con al menos una reserva (o ninguna, para vacío).[^1]

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: Ver próximas y últimos 30 días**
- **Given** reservas en distintos estados (activa, en curso, completada, cancelada, no-show, cancelada por bedelía)
- **When** abre “Mis reservas”
- **Then** ve las próximas y las de los últimos 30 días con su estado

**Scenario: Cancelar con más de 1 hora (RN-9 / RN-10)**
- **Given** una reserva activa que empieza en más de 1 hora
- **When** el estudiante la cancela
- **Then** el estado pasa a “cancelada por el estudiante”, la franja queda libre al instante y deja de contar para RN-6

**Scenario: Cancelar con menos de 1 hora (RN-9 viola)**
- **Given** una reserva activa que empieza en menos de 1 hora
- **When** intenta cancelar
- **Then** se rechaza: “Solo podés cancelar hasta 1 hora antes del inicio.”

**Scenario: Tras cancelar puede crear otra (efecto RN-10 sobre RN-6)**
- **Given** tenía 2 activas y cancela una a tiempo
- **When** crea una reserva nueva válida
- **Then** se acepta

**Scenario: Sin reservas**
- **Given** el estudiante no tiene reservas en el rango
- **When** abre “Mis reservas”
- **Then** ve un estado vacío claro

**Scenario: Motivo de bedelía visible**
- **Given** una reserva cancelada por bedelía con motivo
- **When** el estudiante la mira en “Mis reservas”
- **Then** ve que fue cancelada por bedelía junto con el motivo (criterio CAP-5)[^2]

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — ver; cancelar a tiempo; cupo liberado
- [x] Failure & error paths — cancelar tarde
- [x] Edge & boundary values — plazo 1 hora (reloj simulado)
- [x] Permissions & access — solo las propias
- [x] Data rules & validation — RN-9, RN-10
- [x] Empty/zero states — sin reservas

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
Cancelación de estudiante solo si falta ≥1 h para el inicio. Éxito ⇒ franja libre al instante y no cuenta para RN-6. Falla cerrado con mensaje claro.

### Reference shapes
- `N/A — greenfield`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**
- [ ] RN-9 probada con reloj simulado

## Evals

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Ver listado | e2e | Estados correctos en rango |
| Cancelar >1 h | integración | Libre + no cuenta RN-6 |
| Cancelar <1 h | integración | Rechazo + mensaje |
| Cupo liberado | integración | Nueva reserva OK |
| Vacío | e2e | Estado vacío |
| Motivo bedelía | e2e | Motivo visible |

## Notes / human gates

Ninguna.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-4
[^2]: prd: /sources/PRD_reservas_salas.md §4 CAP-5 criterios
