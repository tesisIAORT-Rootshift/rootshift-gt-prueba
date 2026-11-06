---
id: 03-capability-reservar-sala
title: "Capability: Reservar una sala"
part: "03-capability-specs"
type: capability-spec
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-3"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
related:
  - "03-us-reservar-franja"
  - "02-business-rules"
  - "07-decision-0001-timezone-montevideo"
tags: []
tier: C2
size: L
---

# Capability: Reservar una sala

> **Código corto:** RESERVA · CAP-3 del PRD · capacidad core.

## Purpose

Que el estudiante elija un día, vea la disponibilidad de cada sala en franjas de 30 minutos,
y reserve indicando hora de inicio y de fin — sin superposiciones y con reglas de justicia
(límite de activas, sin pisar su propio tiempo).[^1]

## Actors

- Estudiante (reserva)
- Sistema (aplica RN-1…RN-8, incluida concurrencia)

## Outcomes / success

- Reserva confirmada aparece de inmediato como ocupada para los demás.[^1]
- Cada RN-1…RN-8 tiene caso que cumple y caso que viola, con rechazo en lenguaje simple.[^1]
- Objetivo de producto: reservar una sala libre en menos de un minuto.[^2]

## Scope

**In:** vista de disponibilidad por día/sala, crear reserva, validaciones RN-1…RN-8.
**Out:** cancelación (MISRES / AGENDA); check-in / no-show (CHECKIN); reservas recurrentes y listas de espera (§5).

## Classification

C2-L porque muchas reglas de negocio propias (RN-1…RN-8) deciden el resultado; varias acciones
(ver disponibilidad, elegir franja, confirmar) y un rol principal, pero el volumen de reglas
la hace Large. Whole feature: estudiante confirma una reserva válida.
Undecided inside: ver OQ sobre reloj simulado (restricción de tests, no de producto).

## Capability-level acceptance

- [ ] Cada regla RN-1 a RN-8 tiene al menos un caso que la cumple y uno que la viola, y el que la viola se rechaza con un mensaje que nombra la regla en lenguaje simple.[^1]
- [ ] Una reserva confirmada aparece de inmediato como ocupada en la disponibilidad que ven los demás.[^1]

## User stories (agent-facing)

- [ ] [RESERVA-1 — Reservar una franja](03-us-reservar-franja.md)

## Evals

Los escenarios de RESERVA-1; tests con reloj simulado para RN-4 (PRD §6).[^3]

## Open questions / human gates

Ver `07-decision-log/_open-questions.md` (p. ej. qué pasa exactamente al editar una reserva — el PRD no contempla edición, solo cancelar y crear de nuevo).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-3
[^2]: prd: /sources/PRD_reservas_salas.md §2 Objetivo
[^3]: prd: /sources/PRD_reservas_salas.md §6 Restricciones
