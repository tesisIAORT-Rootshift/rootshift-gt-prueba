---
id: 03-capability-agenda-admin
title: "Capability: Agenda y gestión del administrador"
part: "03-capability-specs"
type: capability-spec
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-5"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
related:
  - "03-us-agenda-y-cancelacion-admin"
  - "03-capability-mis-reservas"
  - "03-capability-catalogo-salas"
tags: []
tier: C2
size: S
---

# Capability: Agenda y gestión del administrador

> **Código corto:** AGENDA · CAP-5 del PRD.

## Purpose

Que bedelía vea la agenda de un día (todas las salas, reservas y quién reservó) y pueda
cancelar cualquier reserva activa sin el plazo RN-9, con motivo obligatorio.[^1]

## Actors

- Administrador (bedelía)
- Estudiante (ve el efecto en Mis reservas)

## Outcomes / success

- No se cancela sin motivo.[^1]
- El estudiante ve “cancelada por bedelía” + motivo.[^1]
- La franja se libera igual que RN-10.[^1]

## Scope

**In:** agenda del día; cancelación admin con motivo.
**Out:** gestión del catálogo de salas (SALAS); anulación de no-show (CHECKIN / RN-14).

## Classification

C2-S: regla propia (motivo obligatorio, sin plazo RN-9); pocas acciones; un rol admin.
Whole feature: ver el día y cancelar con motivo. Undecided inside: none.

## Capability-level acceptance

- [ ] No se puede cancelar sin escribir un motivo.[^1]
- [ ] El estudiante ve en “Mis reservas” que la reserva fue cancelada por bedelía, junto con el motivo.[^1]
- [ ] Una reserva cancelada por bedelía libera la franja igual que en RN-10.[^1]

## User stories (agent-facing)

- [ ] [AGENDA-1 — Agenda del día y cancelación admin](03-us-agenda-y-cancelacion-admin.md)

## Evals

Escenarios de la story.

## Open questions / human gates

Ninguna bloqueante. Ver OQ sobre rango de “un día” (medianoche Montevideo — derivado de RN-1).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-5
