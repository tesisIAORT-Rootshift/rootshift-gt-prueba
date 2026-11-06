---
id: 03-us-reservar-franja
title: "RESERVA-1 · Reservar una franja"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: draft
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-3 RN-1…RN-8"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
capability: 03-capability-reservar-sala
depends_on: ["03-us-login-logout", "03-us-filtrar-salas"]
related:
  - "02-business-rules"
  - "07-decision-0001-timezone-montevideo"
tags: []
---

# User story: Reservar una franja

**As a** `estudiante` **I want** `reservar una sala eligiendo día, hora de inicio y de fin` **so that** `tengo un espacio de estudio confirmado sin pisar a otros`.

**Demonstrates:** Una reserva válida queda ocupada al instante; cada RN-1…RN-8 rechaza el caso inválido con mensaje en español simple.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Estudiante autenticado (no bloqueado) | Crear reserva que cumpla RN-1…RN-8 | Reservar si está bloqueado (RN-13, CAP-6) |
| Administrador | — (reserva es de estudiante) | Crear reserva “en nombre de” (no pedido en el PRD) |
| Anónimo | — | Reservar |

## Preconditions

- Estudiante autenticado, no bajo bloqueo RN-13.
- Existe al menos una sala activa.[^1]
- Reloj y horarios en `America/Montevideo` (RN-1 / decisión 0001).[^2]

## Acceptance criteria — scenarios (Given / When / Then)

### Happy path

**Scenario: Reserva válida (cumple RN-1…RN-7)**
- **Given** martes 10:00–11:00 (Montevideo), sala activa libre, estudiante con 0 reservas activas
- **When** confirma la reserva
- **Then** la reserva queda activa y esa franja aparece ocupada de inmediato para los demás

**Scenario: Contiguas no se pisan (borde RN-5)**
- **Given** una reserva en la sala que termina a las 10:00
- **When** otro estudiante reserva la misma sala de 10:00 a 11:00
- **Then** se acepta (no se pisan)

### RN-1 · Horario

**Scenario: RN-1 cumple — dentro de lunes–sábado 08:00–22:00**
- **Given** sábado 08:00–08:30
- **When** reserva
- **Then** se acepta

**Scenario: RN-1 viola — domingo**
- **Given** un domingo cualquier franja
- **When** intenta reservar
- **Then** se rechaza: “Solo podés reservar de lunes a sábado, entre las 08:00 y las 22:00 (hora de Montevideo).”

**Scenario: RN-1 viola — fuera de 08:00–22:00**
- **Given** lunes 07:30–08:00 o 21:30–22:30
- **When** intenta reservar
- **Then** se rechaza con el mismo mensaje de horario

### RN-2 · Franjas

**Scenario: RN-2 cumple — :00 / :30**
- **Given** inicio 09:00 y fin 10:30
- **When** reserva
- **Then** se acepta (si el resto de reglas OK)

**Scenario: RN-2 viola — minutos no permitidos**
- **Given** inicio 09:15
- **When** intenta reservar
- **Then** se rechaza: “Las reservas tienen que empezar y terminar en punto o y media.”

### RN-3 · Duración

**Scenario: RN-3 cumple — 30 min y 2 h**
- **Given** 09:00–09:30 y, en otro caso, 09:00–11:00
- **When** reserva
- **Then** ambos se aceptan (si el resto OK)

**Scenario: RN-3 viola — menos de 30 min**
- **Given** 09:00–09:00 (duración 0) o intento de fin anterior al inicio
- **When** intenta reservar
- **Then** se rechaza: “La reserva tiene que durar entre 30 minutos y 2 horas.”

**Scenario: RN-3 viola — más de 2 h**
- **Given** 09:00–11:30
- **When** intenta reservar
- **Then** se rechaza con el mismo mensaje de duración

### RN-4 · Anticipación

**Scenario: RN-4 cumple — dentro de 7 días corridos**
- **Given** ahora = lunes 09:00; franja el domingo siguiente 18:00–19:00 (dentro de 7 días)
- **When** reserva
- **Then** se acepta

**Scenario: RN-4 viola — pasado / franja ya empezó**
- **Given** ahora = 10:15; franja 10:00–11:00 del mismo día
- **When** intenta reservar
- **Then** se rechaza: “Solo podés reservar desde ahora hasta 7 días hacia adelante; no se puede reservar en el pasado ni una franja que ya empezó.”

**Scenario: RN-4 viola — más de 7 días**
- **Given** una franja a 8 días corridos
- **When** intenta reservar
- **Then** se rechaza con el mismo mensaje de anticipación

### RN-5 · Sin superposición en la sala

**Scenario: RN-5 viola — se pisan**
- **Given** la sala ya tiene 10:00–11:00
- **When** otro estudiante pide 10:30–11:30 en la misma sala
- **Then** se rechaza: “Esa sala ya tiene una reserva en ese horario.”

### RN-6 · Límite por estudiante

**Scenario: RN-6 cumple — segunda activa**
- **Given** el estudiante tiene 1 reserva activa
- **When** crea otra válida
- **Then** se acepta

**Scenario: RN-6 viola — tercera activa**
- **Given** el estudiante tiene 2 reservas activas
- **When** intenta una tercera
- **Then** se rechaza: “Podés tener como máximo 2 reservas activas.”

### RN-7 · Sin superposición del estudiante

**Scenario: RN-7 viola — pisa su otra reserva en otra sala**
- **Given** el estudiante ya tiene 10:00–11:00 en Sala A
- **When** pide 10:30–11:30 en Sala B
- **Then** se rechaza: “Ya tenés otra reserva que se pisa con ese horario.”

### RN-8 · Concurrencia

**Scenario: RN-8 — solo una gana**
- **Given** dos estudiantes intentan a la vez la misma sala en franjas que se pisan
- **When** ambos confirman
- **Then** se confirma una sola; el otro recibe: “Esa franja se acaba de ocupar.”

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — reserva válida; contiguas RN-5
- [x] Failure & error paths — violaciones RN-1…RN-8
- [x] Edge & boundary values — 08:00/22:00, :00/:30, 30 min / 2 h, 7 días, contiguas 10:00
- [x] Permissions & access — solo estudiante autenticado (anónimo y admin-como-reserva no cubiertos por PRD)
- [x] Data rules & validation — RN-1…RN-8
- [x] Empty/zero states — disponibilidad sin huecos: el estudiante no puede confirmar (implícito en RN-5)

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
Ninguna reserva se confirma si viola RN-1…RN-8. Una confirmada ocupa la franja de inmediato para todos. En carrera (RN-8) exactamente una gana; la otra falla cerrado con mensaje de ocupación. Horarios siempre en America/Montevideo.

### Reference shapes
- `N/A — greenfield: el PRD no fija API; los mensajes de rechazo deben ser los de lenguaje simple de 02-business-rules`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**
- [ ] Tests de RN-4 usan reloj simulado (PRD §6)

## Evals

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Reserva válida | e2e | Activa + ocupada para otros |
| Cada RN-n viola | integración | Rechazo + mensaje simple |
| RN-8 concurrencia | integración / stress controlado | Una OK, una mensaje ocupación |
| RN-4 con reloj simulado | integración | Pasado / >7 días rechazados |

## Notes / human gates

Bloqueo RN-13 se ejerce al crear reserva pero se especifica en CHECKIN (`03-us-noshow-y-bloqueo`).
No hay edición de reserva en el PRD (solo cancelar).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-3
[^2]: prd: /sources/PRD_reservas_salas.md §4 CAP-3 RN-1 · 07-decision-0001-timezone-montevideo
