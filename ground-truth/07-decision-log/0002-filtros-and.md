---
id: 0002-filtros-and
title: "Filtros del catálogo se combinan con AND"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: CAP-2 filtros por capacidad mínima y equipamiento"
  - "slack: Joaquín Guerra DM 2026-11-06 OQ-1 = sí"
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
related: ["03-us-filtrar-salas", "07-open-questions"]
tags: ["decision"]
---

# Filtros del catálogo se combinan con AND

## Contexto
CAP-2 permite filtrar por capacidad mínima y por equipamiento. Había duda de si ambos filtros se aplican juntos.

## Decisión
Los filtros se combinan con **AND**: una sala aparece solo si cumple capacidad mínima **y** el equipamiento elegido.

## Consecuencias
- Actualizar escenarios de `03-us-filtrar-salas` asumiendo AND.
- Equipamiento sigue siendo el enum del PRD (pizarra | pantalla | ambos | ninguno), no multi-select libre.
