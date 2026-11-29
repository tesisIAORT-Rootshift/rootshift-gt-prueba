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
  - "slack: Joaquín Guerra DM 2026-11-29 — mantener contraseña ≤ 128 y local-part ASCII (reglas agregadas por el builder en PR #1)"
updated: 2026-11-29
last_validated: "2026-11-29"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
capability: 03-capability-cuenta-acceso
related: ["07-decision-0006-registro-limites-contrasena-y-mail"]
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

**Scenario: Contraseña demasiado larga**
- **Given** un mail válido y una contraseña de 129 caracteres
- **When** intenta registrarse
- **Then** se rechaza porque la contraseña no puede superar los 128 caracteres (una de exactamente 128 se acepta)[^2]

**Scenario: Caracteres no ASCII antes del @**
- **Given** un mail `josé@facultad.example` (con tilde antes del @)
- **When** intenta registrarse
- **Then** se rechaza: antes del @ solo se aceptan letras sin tilde (A–Z, a–z), números y `. _ % + -`, de 1 a 64 caracteres[^2]

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — Registro exitoso
- [x] Failure & error paths — dominio, subdominio, dominio extendido, duplicado (incl. mayúsculas), contraseña corta, contraseña larga, caracteres no ASCII antes del @
- [x] Edge & boundary values — contraseña de 8 vs 7 y de 128 vs 129; dominio exacto (`sub.facultad.example` y `facultad.example.com` se rechazan); mayúsculas en el mail
- [x] Permissions & access — no crea admin; solo Estudiante
- [x] Data rules & validation — mail único sin distinguir mayúsculas, dominio exacto, parte local ASCII (`[A-Za-z0-9._%+-]`, 1–64), largo de contraseña 8–128
- [ ] Empty/zero states — N/A — el formulario vacío es validación de campos requeridos, no un estado de producto distinto

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
Solo se crean cuentas Estudiante con mail único (comparado sin distinguir mayúsculas) del dominio exacto `@facultad.example` (sin subdominios ni sufijos), con parte local (antes del @) solo ASCII `[A-Za-z0-9._%+-]` de 1 a 64 caracteres, y contraseña de 8 a 128 caracteres. Un intento que viole cualquiera de esas reglas falla cerrado con mensaje claro.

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
| Contraseña demasiado larga | integración | 129 caracteres rechazado con mensaje de máximo; 128 aceptado |
| Caracteres no ASCII antes del @ | integración | `josé@facultad.example` rechazado |

## Notes / human gates

Ninguna. Recuperación de contraseña fuera de alcance (PRD §5). El login es otra story (03-us-login-logout); este ciclo no depende de ella (decisión de Joaquín Guerra, 2026-11-24). Las reglas de máximo 128 caracteres y parte local ASCII las agregó el builder en PR #1 y Joaquín Guerra las aceptó el 2026-11-29 (ver 0006).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-1
[^2]: decision: 07-decision-log/0006-registro-limites-contrasena-y-mail.md — Joaquín Guerra, Slack DM 2026-11-29; implementado en rootshift-app-prueba PR #1 (`src/validation.js`: `MAX_PASSWORD = 128`, `LOCAL_PART = /^[A-Za-z0-9._%+-]{1,64}$/`)
