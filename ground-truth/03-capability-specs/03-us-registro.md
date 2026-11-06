---
id: 03-us-registro
title: "CUENTA-1 · Registro con mail institucional"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: draft
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-1"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
capability: 03-capability-cuenta-acceso
related: []
tags: []
---

# User story: Registro con mail institucional

**As a** `persona sin cuenta` **I want** `registrarme con mail y contraseña` **so that** `puedo reservar salas como estudiante`.

**Demonstrates:** Un mail `@facultad.example` nuevo crea una cuenta Estudiante; un mail inválido o duplicado se rechaza con mensaje claro.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Persona sin sesión | Registrarse como Estudiante | Crear cuenta Administrador |
| Administrador | — (se crea en datos iniciales) | Auto-registrarse por este flujo |

## Preconditions

- La persona no tiene sesión iniciada.
- El dominio permitido es `@facultad.example`.[^1]

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: Registro exitoso**
- **Given** un mail `ana@facultad.example` que no existe y una contraseña de al menos 8 caracteres
- **When** la persona completa el registro
- **Then** se crea una cuenta con rol Estudiante y puede iniciar sesión

**Scenario: Dominio no permitido**
- **Given** un mail `ana@gmail.com`
- **When** intenta registrarse
- **Then** se rechaza y el mensaje explica que solo se aceptan mails `@facultad.example`

**Scenario: Mail ya registrado**
- **Given** el mail `ana@facultad.example` ya existe
- **When** otra persona intenta registrarse con el mismo mail
- **Then** se rechaza porque el mail ya está registrado

**Scenario: Contraseña corta**
- **Given** un mail válido y una contraseña de 7 caracteres
- **When** intenta registrarse
- **Then** se rechaza porque la contraseña debe tener al menos 8 caracteres

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — Registro exitoso
- [x] Failure & error paths — dominio, duplicado, contraseña corta
- [x] Edge & boundary values — contraseña de 8 vs 7; dominio exacto
- [x] Permissions & access — no crea admin; solo Estudiante
- [x] Data rules & validation — mail único, dominio, largo de contraseña
- [ ] Empty/zero states — N/A — el formulario vacío es validación de campos requeridos, no un estado de producto distinto

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
Solo se crean cuentas Estudiante con mail único del dominio `@facultad.example` y contraseña ≥ 8 caracteres. Un intento que viole cualquiera de esas reglas falla cerrado con mensaje claro.

### Reference shapes
- `N/A — greenfield: sin contrato de API fijado en el PRD`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**, against the real local API

## Evals (each scenario → at least one)

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Registro exitoso | e2e / integración | Cuenta Estudiante creada; login posible |
| Dominio no permitido | integración | Rechazo + mensaje de dominio |
| Mail ya registrado | integración | Rechazo por mail duplicado |
| Contraseña corta | integración | Rechazo por largo mínimo |

## Notes / human gates

Ninguna. Recuperación de contraseña fuera de alcance (PRD §5).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-1
