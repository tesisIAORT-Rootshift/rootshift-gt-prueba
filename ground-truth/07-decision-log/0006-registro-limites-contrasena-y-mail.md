---
id: 0006-registro-limites-contrasena-y-mail
title: "Registro: contraseña de máximo 128 caracteres y solo ASCII antes del @"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "pr: https://github.com/tesisIAORT-Rootshift/rootshift-app-prueba/pull/1 (reglas agregadas por el builder)"
  - "slack: Joaquín Guerra DM 2026-11-29 — dejar la de 128 y agregarla a la story; la de ASCII antes del @, ok"
updated: 2026-11-29
last_validated: "2026-11-29"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
domain: product
decided_by: ["Joaquín Guerra"]
proposed_by: ["ORT Bot"]
consulted: []
decided_on: "2026-11-29"
raised_on: "2026-11-29"
kind: decided
resolves_by: ask
supersedes: []
related: ["03-us-registro", "03-capability-cuenta-acceso"]
tags: ["decision"]
---

# Registro: contraseña de máximo 128 caracteres y solo ASCII antes del @

## Contexto
En PR #1 (03-us-registro) el builder agregó dos reglas que no estaban en la story:
- contraseña de **máximo 128 caracteres** (el costo del hash crece con el largo; el tope evita que el endpoint sea un sumidero de CPU);
- parte local del mail (antes del @) **solo ASCII**: `[A-Za-z0-9._%+-]`, de 1 a 64 caracteres.

## Decisión
- **Máximo 128 caracteres:** se mantiene y queda como criterio de aceptación de 03-us-registro (129 se rechaza, 128 se acepta).
- **Solo ASCII antes del @:** aceptada (p. ej. `josé@facultad.example` se rechaza).

## Consecuencias
- 03-us-registro suma los escenarios "Contraseña demasiado larga" y "Caracteres no ASCII antes del @", y su invariante los incluye.
- No hay cambios de código: ya está implementado en main de rootshift-app-prueba.
