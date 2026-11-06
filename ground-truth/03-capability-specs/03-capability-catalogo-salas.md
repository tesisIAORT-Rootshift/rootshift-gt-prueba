---
id: 03-capability-catalogo-salas
title: "Capability: Catálogo de salas"
part: "03-capability-specs"
type: capability-spec
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-2"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
related:
  - "03-us-admin-gestionar-salas"
  - "03-us-filtrar-salas"
  - "03-capability-agenda-admin"
tags: []
tier: C2
size: S
---

# Capability: Catálogo de salas

> **Código corto:** SALAS · CAP-2 del PRD.

## Purpose

Que bedelía cree, edite y desactive salas, y que los estudiantes vean solo las activas y las
filtren por capacidad y equipamiento.[^1]

## Actors

- Administrador (gestión)
- Estudiante (consulta y filtros)

## Outcomes / success

- Nombre de sala único; capacidad 2–12; equipamiento: pizarra, pantalla, ambos o ninguno.[^1]
- Sala desactivada no aparece a estudiantes ni acepta reservas nuevas.[^1]
- No se desactiva una sala con reservas futuras sin cancelarlas antes (vía CAP-5).[^1]

## Scope

**In:** CRUD de salas (crear/editar/desactivar), listado y filtros para estudiantes.
**Out:** Cancelar reservas futuras (lo hace CAP-5 / AGENDA); multi-sede (fuera de alcance).

## Classification

C2-S porque reglas propias (unicidad, rango, desactivación) deciden el catálogo; pocas acciones,
dos roles, una superficie. Whole feature: catálogo administrable y consultable.
Undecided inside: none.

## Capability-level acceptance

- [ ] Crear una sala con nombre repetido da error.[^1]
- [ ] Una capacidad fuera del rango 2–12 da error.[^1]
- [ ] Filtrar por capacidad mínima 6 muestra solo salas con capacidad ≥ 6.[^1]
- [ ] Intentar desactivar una sala con reservas futuras se bloquea, y el mensaje dice cuántas reservas futuras tiene.[^1]

## User stories (agent-facing)

- [ ] [SALAS-1 — Admin gestiona salas](03-us-admin-gestionar-salas.md)
- [ ] [SALAS-2 — Filtrar salas activas](03-us-filtrar-salas.md)

## Evals

Escenarios de las stories; greenfield sin 06-eval-suite aún.

## Open questions / human gates

Ninguna bloqueante. Ver `_open-questions.md` por detalles de UI no fijados en el PRD.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-2 Catálogo de salas
