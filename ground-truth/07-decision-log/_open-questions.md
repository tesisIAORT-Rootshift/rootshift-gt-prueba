---
id: 07-open-questions
title: "Preguntas abiertas — Reservas de salas"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026)"
  - "slack: Joaquín Guerra DM 2026-11-06 ~02:47 (respuestas OQ-1…OQ-4)"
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
kind: resolved
resolves_by: ask
supersedes: []
related:
  - "0002-filtros-and"
  - "0003-noshow-cron"
  - "0004-checkin-borde-inclusivo"
  - "0005-sin-edicion-reserva"
tags: ["decision"]
---

# Preguntas abiertas — Reservas de salas

> Resueltas por Joaquín (DM Slack, 2026-11-06). Detalle en ADR 0002…0005.

| OQ | Pregunta | Respuesta |
|----|----------|-----------|
| OQ-1 | ¿Filtros capacidad + equipamiento se combinan con AND? | **Sí** (AND) |
| OQ-2 | Mecanismo del no-show a +15 min | **cron** |
| OQ-3 | A las 14:15 exactas, ¿entra el check-in? | **Sí, entra el check-in** (borde inclusivo) |
| OQ-4 | ¿Se puede editar una reserva? | **No** — solo cancelar + recrear |

## Fuera de esta lista (a propósito)

| Tema | Por qué no es OQ |
|------|------------------|
| Stack (React, Rails, …) | PRD §6: a elección del equipo |
| Recuperación de contraseña | PRD §5: fuera de alcance |
| Mails / push | PRD §5: fuera de alcance |
| Multi-sede / recurrentes / waitlist | PRD §5: fuera de alcance |
