---
id: 03-us-noshow-y-bloqueo
title: "CHECKIN-2 · No-show y bloqueo"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: draft
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-6 RN-12…RN-14"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
capability: 03-capability-checkin-noshow
depends_on: ["03-us-checkin"]
related: ["02-business-rules", "03-us-reservar-franja"]
tags: []
---

# User story: No-show y bloqueo

**As a** `sistema / administrador` **I want** `marcar no-shows, liberar franjas restantes, bloquear por reincidencia y anular no-shows` **so that** `las salas vacías vuelven al pool y el abuso se limita con justicia`.

**Demonstrates:** Ejemplo 14:00–16:00 → no-show a las 14:15 y libres 14:30–16:00; 3er no-show bloquea 7 días con aviso; anular uno desbloquea.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Sistema | Marcar no-show a +15 min sin check-in; liberar franjas no empezadas; aplicar bloqueo | — |
| Estudiante | Ver aviso de bloqueo (fecha/hora de levantamiento) | Crear reservas nuevas mientras dure el bloqueo |
| Administrador | Anular un no-show | — |

## Preconditions

- Reserva activa sin check-in al cumplirse +15 min del inicio.[^1]
- Reloj simulado para RN-12/RN-13.

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: RN-12 — ejemplo 14:00–16:00**
- **Given** reserva 14:00–16:00 sin check-in
- **When** el reloj llega a 14:15
- **Then** la reserva pasa a “no-show” y quedan libres las franjas desde las 14:30 hasta las 16:00

**Scenario: RN-13 — tercer no-show bloquea**
- **Given** un estudiante con 2 no-shows en los últimos 30 días corridos
- **When** recibe un tercer no-show
- **Then** no puede crear reservas nuevas durante 7 días desde ese momento; las reservas que ya tenía se mantienen; ve un aviso con fecha y hora en que se levanta el bloqueo

**Scenario: RN-13 — intento de reservar bloqueado**
- **Given** estudiante bajo bloqueo vigente
- **When** intenta crear una reserva
- **Then** se rechaza y ve el aviso con la fecha/hora de levantamiento

**Scenario: RN-14 — anular no-show desbloquea**
- **Given** estudiante bloqueado por exactamente 3 no-shows en 30 días
- **When** el admin anula uno de esos no-shows
- **Then** ese no-show deja de contar para RN-13 y, al quedar con menos de 3, el bloqueo se levanta

**Scenario: RN-14 — anular sin quedar bajo 3**
- **Given** estudiante con más de 3 no-shows contables en 30 días (si aplica) o aún ≥3 tras anular uno
- **When** el admin anula uno
- **Then** ese deja de contar; el bloqueo solo se levanta si quedan <3 (según RN-14)

**Scenario: No-shows viejos no cuentan**
- **Given** un no-show de hace 31 días
- **When** se evalúa el conteo de 30 días corridos
- **Then** no cuenta para RN-13

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — no-show libera franjas; anulación desbloquea
- [x] Failure & error paths — reserva rechazada bajo bloqueo
- [x] Edge & boundary values — +15 min; 30 días corridos; 7 días de bloqueo; 3er no-show
- [x] Permissions & access — solo admin anula; estudiante ve aviso
- [x] Data rules & validation — RN-12…RN-14
- [ ] Empty/zero states — N/A — no aplica un vacío de producto aquí

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
A los 15 min sin check-in ⇒ no-show y franjas de 30 min aún no empezadas libres. 3 no-shows en 30 días corridos ⇒ bloqueo 7 días desde el tercero, con aviso; reservas previas intactas. Anular no-show deja de contar; si <3, se levanta el bloqueo. Falla cerrado al reservar bajo bloqueo.

### Reference shapes
- `N/A — greenfield`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**
- [ ] RN-12…RN-13 con reloj simulado

## Evals

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Ejemplo 14:00–16:00 | integración + reloj | no-show + libres 14:30–16:00 |
| 3er no-show bloquea | integración + reloj | Bloqueo 7 días + aviso |
| Reserva bajo bloqueo | integración | Rechazo + aviso |
| Anular desbloquea | integración | Bloqueo levantado |
| No-show >30 días | integración | No cuenta |

## Notes / human gates

Mecanismo de disparo del no-show (cron vs lazy) → OQ-2. No inventar producto más allá del PRD.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-6 RN-12…RN-14
