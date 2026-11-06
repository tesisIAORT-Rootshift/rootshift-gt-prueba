---
id: 03-us-login-logout
title: "CUENTA-2 · Login y logout"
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
depends_on: ["03-us-registro"]
related: []
tags: []
---

# User story: Login y logout

**As a** `usuario registrado` **I want** `iniciar y cerrar sesión` **so that** `uso la app con mi rol y nadie más queda con mi sesión`.

**Demonstrates:** Con credenciales válidas entra; sin sesión las páginas protegidas redirigen al login; un estudiante no ve pantallas de admin.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Estudiante autenticado | Usar pantallas de estudiante; cerrar sesión | Ver pantallas de administrador |
| Administrador autenticado | Usar pantallas de admin y las comunes | — |
| Anónimo | Ver login y registro | Ver el resto de páginas |

## Preconditions

- Existen al menos un Estudiante y un Administrador (datos iniciales o registro previo).[^1]

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: Login exitoso**
- **Given** un usuario registrado con mail y contraseña correctos
- **When** inicia sesión
- **Then** queda autenticado y ve la home según su rol

**Scenario: Credenciales inválidas**
- **Given** un mail existente y una contraseña incorrecta
- **When** intenta iniciar sesión
- **Then** se rechaza y no se crea sesión

**Scenario: Redirección sin sesión**
- **Given** una persona sin sesión
- **When** abre cualquier página salvo login y registro
- **Then** es redirigida al login

**Scenario: Estudiante no ve admin**
- **Given** un Estudiante autenticado
- **When** intenta abrir una pantalla de administrador
- **Then** no puede verla (bloqueo o redirección; sin datos de admin)

**Scenario: Logout**
- **Given** un usuario autenticado
- **When** cierra sesión
- **Then** pierde la sesión y las páginas protegidas vuelven a pedir login

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — login exitoso, logout
- [x] Failure & error paths — credenciales inválidas
- [ ] Edge & boundary values — N/A — el PRD no define intentos máximos ni bloqueo por fuerza bruta
- [x] Permissions & access — anónimo redirigido; estudiante sin pantallas admin
- [x] Data rules & validation — sesión requerida fuera de login/registro
- [ ] Empty/zero states — N/A — no hay vista vacía de producto en esta story

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- `N/A — greenfield: no existing code governs this story`

### Invariant (binding)
Sin sesión válida no se sirve contenido protegido. El rol Estudiante nunca obtiene contenido de administrador. Falla cerrado.

### Reference shapes
- `N/A — greenfield`

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**

## Evals

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Login exitoso | e2e | Sesión creada; home según rol |
| Credenciales inválidas | integración | Sin sesión |
| Redirección sin sesión | e2e | Redirect a login |
| Estudiante no ve admin | e2e | Sin contenido admin |
| Logout | e2e | Sesión terminada |

## Notes / human gates

Ninguna.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-1 · §3 · §6 datos iniciales
