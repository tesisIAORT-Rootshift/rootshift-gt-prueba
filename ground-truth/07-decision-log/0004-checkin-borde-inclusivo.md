---
id: 0004-checkin-borde-inclusivo
title: "Borde +15 min del check-in es inclusivo"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: RN-11"
  - "slack: Joaquín Guerra DM 2026-11-06 OQ-3 = entra el check in"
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
related: ["03-us-checkin", "03-us-noshow-y-bloqueo", "07-open-questions"]
tags: ["decision"]
---

# Borde +15 min del check-in es inclusivo

## Contexto
RN-11: ventana “entre 10 minutos antes y 15 minutos después”. Duda en el instante exacto +15.

## Decisión
A las **14:15:00 exactas aún entra el check-in**. El no-show gana al superar +15 min.

## Consecuencias
- Ventana inclusiva en ambos extremos.
- Escenarios de borde en `03-us-checkin` y `03-us-noshow-y-bloqueo`.
