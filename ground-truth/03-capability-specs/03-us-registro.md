---
id: 03-us-registro
title: "CUENTA-1 · Registro con mail institucional"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: approved
delivery_status: shipped
delivery:
  - "PR https://github.com/tesisIAORT-Rootshift/rootshift-app-prueba/pull/1 — in-progress → merged (2026-11-29T16:51Z)"
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-1"
updated: 2026-11-24
last_validated: "2026-11-24"
validated_by: "Joaquín Guerra"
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
- **Then** se crea una cuenta con rol Estudiante

**Scenario: Dominio no permitido**
- **Given** un mail `ana@gmail.com`
- **When** intenta registrarse
- **Then** se rechaza y el mensaje explica que solo se aceptan mails `@facultad.example`

**Scenario: Subdominio o dominio con sufijo no permitido**
- **Given** un mail `ana@sub.facultad.example`
- **When** intenta registrarse
- **Then** se rechaza: solo se acepta el dominio exacto `@facultad.example`

**Scenario: Dominio extendido no permitido**
- **Given** un mail `ana@facultad.example.com`
- **When** intenta registrarse
- **Then** se rechaza: solo se acepta el dominio exacto `@facultad.example`

**Scenario: Mail ya registrado**
- **Given** el mail `ana@facultad.example` ya existe
- **When** otra persona intenta registrarse con el mismo mail
- **Then** se rechaza porque el mail ya está registrado

**Scenario: Mail duplicado con otras mayúsculas**
- **Given** el mail `ana@facultad.example` ya existe
- **When** otra persona intenta registrarse con `Ana@Facultad.Example`
- **Then** se rechaza como duplicado (el mail se compara sin distinguir mayúsculas)

**Scenario: Contraseña corta**
- **Given** un mail válido y una contraseña de 7 caracteres
- **When** intenta registrarse
- **Then** se rechaza porque la contraseña debe tener al menos 8 caracteres

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — Registro exitoso
- [x] Failure & error paths — dominio, subdominio, dominio extendido, duplicado (incl. mayúsculas), contraseña corta
- [x] Edge & boundary values — contraseña de 8 vs 7; dominio exacto (`sub.facultad.example` y `facultad.example.com` se rechazan); mayúsculas en el mail
- [x] Permissions & access — no crea admin; solo Estudiante
- [x] Data rules & validation — mail único sin distinguir mayúsculas, dominio exacto, largo de contraseña
- [ ] Empty/zero states — N/A — el formulario vacío es validación de campos requeridos, no un estado de producto distinto

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
Solo se crean cuentas Estudiante con mail único (comparado sin distinguir mayúsculas) del dominio exacto `@facultad.example` (sin subdominios ni sufijos) y contraseña ≥ 8 caracteres. Un intento que viole cualquiera de esas reglas falla cerrado con mensaje claro.

### Reference shapes
- `N/A — greenfield: sin contrato de API fijado en el PRD`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**, against the real local API

## Evals (each scenario → at least one)

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Registro exitoso | e2e / integración | Cuenta Estudiante creada |
| Dominio no permitido | integración | Rechazo + mensaje de dominio |
| Subdominio no permitido | integración | `ana@sub.facultad.example` rechazado |
| Dominio extendido no permitido | integración | `ana@facultad.example.com` rechazado |
| Mail ya registrado | integración | Rechazo por mail duplicado |
| Mail duplicado con otras mayúsculas | integración | `Ana@Facultad.Example` rechazado como duplicado |
| Contraseña corta | integración | Rechazo por largo mínimo |

## Notes / human gates

Ninguna. Recuperación de contraseña fuera de alcance (PRD §5). El login es otra story (03-us-login-logout); este ciclo no depende de ella (decisión de Joaquín Guerra, 2026-11-24).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-1
