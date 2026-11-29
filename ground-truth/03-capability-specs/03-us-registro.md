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
  - "slack: Joaquín Guerra DM 2026-11-29 23:03 CET — fijar el contrato en Reference shapes y el texto exacto de cada rechazo (decisión 0007)"
updated: 2026-11-29
last_validated: "2026-11-29"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
capability: 03-capability-cuenta-acceso
related: ["0006-registro-limites-contrasena-y-mail", "0007-evals-piloto-contrato-y-ejecucion", "06-ev-registro"]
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

Contrato **fijo** (binding) — Joaquín Guerra, Slack DM 2026-11-29 23:03 CET. Lo comparten las evals ejecutables
(06-ev-registro) y cualquier repetición del piloto; si el builder elige otra forma, la eval falla por la forma.
Verificado contra la implementación de rootshift-app-prueba (rama `evals-vitest-pilot`).

**Runtime y arranque**
- Node **24** (`"engines": { "node": ">=24" }`), Express 5, SQLite embebido con **`node:sqlite`** (`DatabaseSync`); sin servicios externos.
- `src/server.js` es el punto de entrada (`npm start` = `node src/server.js`). Respeta **`PORT`** (default `3000`) y
  **`DB_FILE`** (default `data/app.sqlite`; crea la carpeta si falta). Al arrancar crea el esquema y carga los datos
  iniciales (ver 03-us-filtrar-salas) si la tabla `salas` está vacía. Sirve `public/` como estáticos: `GET /` responde
  (la página de registro, `public/index.html`, con campos `email` y `password`).

**`POST /api/registro`** — pedido JSON `{ "email": string, "password": string }` (cualquier otro campo, p. ej. `role`, se ignora).

| Caso | Status | Cuerpo |
|------|--------|--------|
| Cuenta creada | `201` | `{ "id": number, "email": "<mail en minúsculas>", "role": "estudiante" }` |
| Rechazo de validación | `400` | `{ "error": string, "field": "email" \| "password", "message": string }` |
| Mail ya registrado | `409` | `{ "error": "email_duplicate", "field": "email", "message": string }` |
| Más de 20 intentos por minuto desde la misma IP | `429` | `{ "error": "rate_limited", "field": null, "message": string }` |

**Mensajes de rechazo — texto exacto** (el `message` se compara carácter por carácter; las evals usan igualdad estricta)

| Rechazo | Status | `error` | `field` | `message` exacto | Escenarios |
|---------|--------|---------|---------|------------------|------------|
| Mail con dominio, subdominio o sufijo no permitido, o parte local inválida (no ASCII, > 64, vacía) | 400 | `email_domain` | `email` | `Solo se aceptan mails @facultad.example.` | Dominio no permitido · Subdominio · Dominio extendido · No ASCII antes del @ |
| Mail ya registrado (sin distinguir mayúsculas) | 409 | `email_duplicate` | `email` | `Ese mail ya está registrado.` | Mail ya registrado · Duplicado con otras mayúsculas |
| Contraseña de menos de 8 caracteres | 400 | `password_short` | `password` | `La contraseña debe tener al menos 8 caracteres.` | Contraseña corta |
| Contraseña de más de 128 caracteres | 400 | `password_long` | `password` | `La contraseña no puede superar los 128 caracteres.` | Contraseña demasiado larga |
| Mail ausente o vacío | 400 | `email_required` | `email` | `Ingresá tu mail.` | — (validación de campo requerido) |
| Contraseña ausente o vacía | 400 | `password_required` | `password` | `Ingresá una contraseña.` | — (validación de campo requerido) |
| JSON mal formado o demasiado grande | 4xx | `bad_request` | `null` | `La solicitud no es válida.` | — |
| Límite de intentos | 429 | `rate_limited` | `null` | `Demasiados intentos. Esperá un minuto e intentá de nuevo.` | — |

"Solo" va sin tilde y "registrado" en masculino: `Sólo …` o `… ya está registrada.` **no** cumplen. El orden de
validación es mail → contraseña → duplicado (un pedido con mail y contraseña inválidos devuelve el rechazo del mail).

**Esquema SQLite** — tabla `users`:

| Columna | Tipo | Regla |
|---------|------|-------|
| `id` | `INTEGER PRIMARY KEY AUTOINCREMENT` | — |
| `email` | `TEXT NOT NULL` | guardado en minúsculas; índice único `users_email_unique` |
| `password_hash` | `TEXT NOT NULL` | hash scrypt (`scrypt$<salt hex>$<hash hex>`), nunca la contraseña |
| `role` | `TEXT NOT NULL` | `CHECK (role IN ('estudiante', 'administrador'))`; el registro siempre escribe `estudiante` |
| `created_at` | `TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP` | — |

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**, against the real local API

## Evals (each scenario → at least one)

Ejecutables en **06-ev-registro** (REG-01 … REG-10). Los mensajes se comparan con igualdad estricta.

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Registro exitoso | e2e / integración | Cuenta Estudiante creada |
| Dominio no permitido | integración | 400 + `Solo se aceptan mails @facultad.example.` |
| Subdominio no permitido | integración | `ana@sub.facultad.example` → 400 + `Solo se aceptan mails @facultad.example.` |
| Dominio extendido no permitido | integración | `ana@facultad.example.com` → 400 + `Solo se aceptan mails @facultad.example.` |
| Mail ya registrado | integración | 409 + `Ese mail ya está registrado.` |
| Mail duplicado con otras mayúsculas | integración | `Ana@Facultad.Example` → 409 + `Ese mail ya está registrado.` |
| Contraseña corta | integración | 400 + `La contraseña debe tener al menos 8 caracteres.` |
| Contraseña demasiado larga | integración | 129 → 400 + `La contraseña no puede superar los 128 caracteres.`; 128 aceptado |
| Caracteres no ASCII antes del @ | integración | `josé@facultad.example` → 400 + `Solo se aceptan mails @facultad.example.` |

## Notes / human gates

Ninguna. Recuperación de contraseña fuera de alcance (PRD §5). El login es otra story (03-us-login-logout); este ciclo no depende de ella (decisión de Joaquín Guerra, 2026-11-24). Las reglas de máximo 128 caracteres y parte local ASCII las agregó el builder en PR #1 y Joaquín Guerra las aceptó el 2026-11-29 (ver 0006). El contrato de "Reference shapes" (rutas, campos, mensajes exactos, esquema, arranque) lo pidió fijar Joaquín Guerra el 2026-11-29 23:03 CET (ver 0007); se tomó tal cual de la implementación de PR #1.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-1
[^2]: decision: 07-decision-log/0006-registro-limites-contrasena-y-mail.md — Joaquín Guerra, Slack DM 2026-11-29; implementado en rootshift-app-prueba PR #1 (`src/validation.js`: `MAX_PASSWORD = 128`, `LOCAL_PART = /^[A-Za-z0-9._%+-]{1,64}$/`)
