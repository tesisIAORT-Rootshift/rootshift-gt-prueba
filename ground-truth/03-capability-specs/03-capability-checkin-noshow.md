---
id: 03-capability-checkin-noshow
title: "Capability: Check-in y no-shows"
part: "03-capability-specs"
type: capability-spec
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-6"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
related:
  - "03-us-checkin"
  - "03-us-noshow-y-bloqueo"
  - "02-business-rules"
tags: []
tier: C2
size: L
---

# Capability: Check-in y no-shows

> **Código corto:** CHECKIN · CAP-6 del PRD.

## Purpose

Que las salas reservadas que nadie usa vuelvan a estar disponibles: check-in en ventana RN-11,
no-show a los 15 min (RN-12), bloqueo por 3 no-shows en 30 días (RN-13) y anulación admin (RN-14).[^1]

## Actors

- Estudiante (check-in; sufre bloqueo)
- Administrador (anular no-show)
- Sistema (marca no-show y aplica bloqueo)

## Outcomes / success

- Check-in fuera de ventana se rechaza.[^1]
- Ejemplo RN-12: 14:00–16:00 sin check-in → a las 14:15 no-show; libres desde 14:30 hasta 16:00.[^1]
- Tercer no-show en 30 días bloquea; anular uno de los tres desbloquea.[^1]

## Scope

**In:** check-in web; transición a no-show; liberación de franjas restantes; bloqueo 7 días; anulación admin.
**Out:** notificaciones push/mail (§5); edición de reservas.

## Classification

C2-L: varias reglas temporales encadenadas (RN-11…RN-14) y dos roles; varias acciones.
Whole feature: uso real confirmado o sala liberada + justicia por bloqueo.
Undecided inside: ver OQ sobre job/cron que marca el no-show (el PRD dice el efecto, no el mecanismo).

## Capability-level acceptance

- [ ] Un check-in fuera de la ventana de RN-11 se rechaza.[^1]
- [ ] Ejemplo RN-12 cubierto: 14:00–16:00 sin check-in → no-show a las 14:15; libres 14:30–16:00.[^1]
- [ ] El tercer no-show en 30 días bloquea; anular uno de los tres desbloquea.[^1]

## User stories (agent-facing)

- [ ] [CHECKIN-1 — Hacer check-in](03-us-checkin.md)
- [ ] [CHECKIN-2 — No-show y bloqueo](03-us-noshow-y-bloqueo.md)

## Evals

RN-11…RN-13 con reloj simulado (PRD §6).[^2]

## Open questions / human gates

Mecanismo de marcado de no-show (cron vs. lazy al consultar) — ver OQ-2; no inventar en este draft.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-6
[^2]: prd: /sources/PRD_reservas_salas.md §6 Restricciones
