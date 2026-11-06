---
id: 03-capability-mis-reservas
title: "Capability: Mis reservas y cancelación"
part: "03-capability-specs"
type: capability-spec
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-4"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
related:
  - "03-us-ver-y-cancelar-reservas"
  - "02-business-rules"
tags: []
tier: C2
size: S
---

# Capability: Mis reservas y cancelación

> **Código corto:** MISRES · CAP-4 del PRD.

## Purpose

Que el estudiante vea sus reservas próximas y las de los últimos 30 días (con estado) y pueda
cancelar las activas dentro del plazo RN-9, liberando la franja al instante (RN-10).[^1]

## Actors

- Estudiante (dueño de la reserva)

## Outcomes / success

- Cancelar con >1 h de anticipación funciona y libera la franja.[^1]
- Cancelar con <1 h se rechaza con mensaje claro.[^1]
- Tras cancelar, deja de contar para RN-6 y puede crear otra reserva.[^1]

## Scope

**In:** listado propio (próximas + últimos 30 días), estados, cancelación del estudiante.
**Out:** cancelación por bedelía (AGENDA); check-in (CHECKIN).

## Classification

C2-S: reglas RN-9/RN-10 propias; pocas acciones; un rol. Whole feature: ver y cancelar lo propio.
Undecided inside: none.

## Capability-level acceptance

- [ ] Cancelar con más de 1 hora de anticipación funciona y la franja aparece libre.[^1]
- [ ] Cancelar con menos de 1 hora se rechaza con un mensaje claro.[^1]
- [ ] Después de cancelar, el estudiante puede crear una reserva nueva aunque antes tuviera 2 activas.[^1]

## User stories (agent-facing)

- [ ] [MISRES-1 — Ver y cancelar mis reservas](03-us-ver-y-cancelar-reservas.md)

## Evals

Escenarios de la story; RN-9 con reloj simulado (PRD §6).

## Open questions / human gates

Ninguna bloqueante.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-4
