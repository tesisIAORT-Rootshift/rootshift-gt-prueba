---
id: 0003-noshow-cron
title: "No-show a +15 min se dispara con cron"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: RN-12"
  - "slack: Joaquín Guerra DM 2026-11-06 OQ-2 = cron"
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
related: ["03-us-noshow-y-bloqueo", "07-open-questions"]
tags: ["decision"]
---

# No-show a +15 min se dispara con cron

## Contexto
RN-12 define el efecto (pasa a no-show a los 15 min sin check-in), no el mecanismo.

## Decisión
El no-show se dispara con un **job periódico (cron)**.

## Consecuencias
- Tests con reloj simulado / avance de tiempo del job.
- El efecto observable sigue siendo RN-12…RN-14.
