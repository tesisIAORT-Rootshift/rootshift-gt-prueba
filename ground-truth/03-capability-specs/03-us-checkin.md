---
id: 03-us-checkin
title: "CHECKIN-1 · Hacer check-in"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: draft
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-6 RN-11"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
capability: 03-capability-checkin-noshow
depends_on: ["03-us-reservar-franja"]
related: ["02-business-rules"]
tags: []
---

# User story: Hacer check-in

**As a** `estudiante` **I want** `hacer check-in desde la web en la ventana permitida` **so that** `confirmo que estoy usando la sala y evito el no-show`.

**Demonstrates:** Check-in OK entre −10 min y +15 min del inicio; fuera de ventana se rechaza; tras check-in la reserva pasa a “en curso”.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Estudiante dueño | Check-in de su reserva en ventana RN-11 | Check-in de reservas ajenas; fuera de ventana |
| Administrador | — (no hace check-in por el estudiante en el PRD) | — |

## Preconditions

- Reserva del estudiante en estado activa (inicio próximo o reciente dentro de ventana).[^1]
- Reloj en America/Montevideo; tests con reloj simulado.

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: Check-in a tiempo (RN-11 cumple)**
- **Given** reserva que inicia a las 14:00; ahora = 13:55 (dentro de −10…+15)
- **When** el estudiante hace check-in
- **Then** la reserva pasa a “en curso”

**Scenario: Check-in justo al borde +15**
- **Given** inicio 14:00; ahora = 14:15
- **When** hace check-in
- **Then** se acepta (límite inclusivo de la ventana; si el PRD se interpreta distinto, ver OQ-3)

**Scenario: Check-in demasiado pronto (RN-11 viola)**
- **Given** inicio 14:00; ahora = 13:45
- **When** intenta check-in
- **Then** se rechaza: “El check-in solo se puede hacer entre 10 minutos antes y 15 minutos después del inicio.”

**Scenario: Check-in demasiado tarde (RN-11 viola)**
- **Given** inicio 14:00; ahora = 14:16 y aún no es no-show procesado / o ya marcado
- **When** intenta check-in
- **Then** se rechaza con el mismo mensaje de ventana (o la reserva ya es no-show — ver story CHECKIN-2)

**Scenario: No puede check-in ajeno**
- **Given** reserva de otro estudiante
- **When** intenta check-in
- **Then** se rechaza / no disponible

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — check-in en ventana → en curso
- [x] Failure & error paths — fuera de ventana; ajena
- [x] Edge & boundary values — −10 y +15
- [x] Permissions & access — solo dueño
- [x] Data rules & validation — RN-11
- [ ] Empty/zero states — N/A — no hay listado vacío propio de check-in

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
Check-in solo del dueño y solo dentro de [inicio−10min, inicio+15min]. Éxito ⇒ estado “en curso”. Fuera de ventana falla cerrado con mensaje simple.

### Reference shapes
- `N/A — greenfield`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**
- [ ] RN-11 con reloj simulado

## Evals

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Check-in a tiempo | integración | Estado en curso |
| Borde +15 | integración | Aceptado (o documentar OQ-3) |
| Demasiado pronto/tarde | integración | Rechazo + mensaje |
| Ajena | integración | Rechazo |

## Notes / human gates

Inclusividad exacta del borde +15 min → OQ-3 si hace falta confirmar.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-6 RN-11
