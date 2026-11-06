---
id: 0005-sin-edicion-reserva
title: "No hay edición de reserva: solo cancelar + recrear"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: CAP-3 / CAP-4 (crear y cancelar)"
  - "slack: Joaquín Guerra DM 2026-11-06 OQ-4 = solo se cancela + recrea"
updated: 2026-11-06
last_validated: "2026-11-06"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
domain: product
decided_by: ["Joaquín Guerra"]
proposed_by: ["ORT Bot"]
consulted: []
decided_on: "2026-11-06"
raised_on: "2026-11-06"
kind: decided
resolves_by: ask
supersedes: []
related: ["03-us-reservar-franja", "03-us-ver-y-cancelar-reservas", "07-open-questions"]
tags: ["decision"]
---

# No hay edición de reserva: solo cancelar + recrear

## Contexto
El PRD solo contempla crear y cancelar. Había duda de cambio de sala/horario.

## Decisión
**No hay edición.** Para cambiar sala u horario: cancelar y crear de nuevo (sujeto a RN-9 y demás reglas).

## Consecuencias
- No inventar pantalla de edit en RESERVA / MISRES.
