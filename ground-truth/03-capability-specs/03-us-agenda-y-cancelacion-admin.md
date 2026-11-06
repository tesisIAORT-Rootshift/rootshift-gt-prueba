---
id: 03-us-agenda-y-cancelacion-admin
title: "AGENDA-1 · Agenda del día y cancelación admin"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: draft
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-5"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
capability: 03-capability-agenda-admin
depends_on: ["03-us-login-logout", "03-us-reservar-franja"]
related: ["03-us-ver-y-cancelar-reservas"]
tags: []
---

# User story: Agenda del día y cancelación admin

**As a** `administrador` **I want** `ver la agenda de un día y cancelar cualquier reserva activa con un motivo` **so that** `puedo resolver conflictos y liberar salas sin el plazo del estudiante`.

**Demonstrates:** Agenda con salas, reservas y nombres; cancelación con motivo libera franja; sin motivo se rechaza; el estudiante ve el motivo.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Administrador | Ver agenda del día; cancelar cualquier activa con motivo | Cancelar sin motivo |
| Estudiante | Ver efecto en Mis reservas | Ver agenda admin ni cancelar ajenas |

## Preconditions

- Sesión de Administrador.
- Hay al menos una reserva activa en el día elegido.[^1]

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: Ver agenda del día**
- **Given** varias salas con reservas en un día
- **When** el admin abre la agenda de ese día
- **Then** ve todas las salas, todas las reservas y el nombre de quién reservó

**Scenario: Cancelar con motivo**
- **Given** una reserva activa
- **When** el admin la cancela escribiendo un motivo
- **Then** el estado pasa a “cancelada por bedelía”, la franja queda libre (como RN-10) y deja de contar para RN-6 del estudiante

**Scenario: Cancelar sin motivo**
- **Given** una reserva activa
- **When** el admin intenta cancelar sin escribir motivo
- **Then** se rechaza: no se puede cancelar sin motivo

**Scenario: Estudiante ve motivo**
- **Given** una reserva cancelada por bedelía con motivo “Mantenimiento de la sala”
- **When** el estudiante abre Mis reservas
- **Then** ve “cancelada por bedelía” y el motivo

**Scenario: Sin plazo RN-9**
- **Given** una reserva que empieza en 15 minutos
- **When** el admin cancela con motivo
- **Then** se acepta (el plazo RN-9 no aplica a bedelía)

**Scenario: Estudiante no ve agenda**
- **Given** un Estudiante autenticado
- **When** intenta abrir la agenda admin
- **Then** no puede verla

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — ver agenda; cancelar con motivo
- [x] Failure & error paths — sin motivo
- [x] Edge & boundary values — cancelación cerca del inicio (sin RN-9)
- [x] Permissions & access — solo admin; estudiante ve efecto
- [x] Data rules & validation — motivo obligatorio; liberación tipo RN-10
- [x] Empty/zero states — día sin reservas: agenda vacía clara

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
Cancelación admin exige motivo no vacío. No aplica RN-9. Éxito ⇒ misma liberación que RN-10 y estado “cancelada por bedelía” visible al estudiante con el motivo.

### Reference shapes
- `N/A — greenfield`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**

## Evals

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Ver agenda | e2e | Salas + reservas + nombres |
| Cancelar con motivo | integración | Estado + franja libre |
| Sin motivo | integración | Rechazo |
| Estudiante ve motivo | e2e | Motivo visible |
| Sin plazo RN-9 | integración | OK a 15 min |
| Estudiante sin agenda | e2e | Sin acceso |

## Notes / human gates

Ninguna.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-5
