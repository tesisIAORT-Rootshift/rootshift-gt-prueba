---
id: 07-decision-0001-timezone-montevideo
title: "0001 · Todos los horarios en America/Montevideo"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-3 RN-1"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
domain: product
decided_by: "derivation from 02-business-rules (RN-1), prd CAP-3"
proposed_by: []
consulted: []
decided_on: "2026-11-06"
raised_on: "2026-11-06"
kind: derived
resolves_by: unknown
supersedes: []
related:
  - "02-business-rules"
  - "03-capability-reservar-sala"
  - "03-us-reservar-franja"
tags: ["decision"]
---

# 0001 · Todos los horarios en America/Montevideo

## Decision

Todos los horarios de la aplicación (reservas, ventanas de check-in, plazos de cancelación,
bloqueos, agenda del día) se interpretan y muestran en **America/Montevideo**.[^1]

## Context / why

RN-1 del PRD lo dice explícitamente para el horario de reserva. El resto de reglas temporales
(RN-4, RN-9, RN-11…RN-13) habla de “ahora”, “1 hora antes”, “15 minutos”, “7 días”, “30 días
corridos” sin otra zona. Seguir una sola zona evita ambigüedad; no es una elección nueva del
equipo, sigue necesariamente de RN-1 y del hecho de que el PRD no nombra otra zona.[^1]

## Options considered

- **America/Montevideo (derivado)** — lo que escribe RN-1; coherente para todas las reglas de tiempo.
- UTC u otra zona del navegador — el PRD no lo permite para reservas; rompería “hora de Montevideo”.

## Who & when

- **Decided by:** derivation from RN-1 / 02-business-rules  ·  **On:** 2026-11-06  ·  **Where:** PRD CAP-3 RN-1

## Consequences

- Tests con reloj simulado deben fijar zona Montevideo (o instantes equivalentes).
- “Agenda de un día” corta a medianoche Montevideo.
- Mensajes al usuario pueden decir “hora de Montevideo” cuando aclare un rechazo (RN-1).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-3 RN-1 · 02-business-rules
