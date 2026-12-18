---
id: 03-us-admin-gestionar-salas
title: "SALAS-1 · Admin gestiona salas"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: approved
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-2"
  - "slack: Joaquín Guerra DM 2026-12-17 18:55 UYT — contrato y eval aprobados; reactivar sala desactivada queda explícitamente fuera de alcance (no está en el PRD §4 CAP-2)"
updated: 2026-12-17
approved_on: "2026-12-17T18:55-03:00"
last_validated: "2026-12-17"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
capability: 03-capability-catalogo-salas
depends_on: ["03-us-login-logout", "03-us-reservar-franja"]
related: ["03-us-agenda-y-cancelacion-admin", "03-us-filtrar-salas"]
tags: ["pilot"]
---

# User story: Admin gestiona salas

**As a** `administrador` **I want** `crear, editar y desactivar salas` **so that** `el catálogo refleja las salas reales de la facultad`.

**Demonstrates:** Crear sala válida; rechazar nombre duplicado y capacidad fuera de rango; editar sala; bloquear desactivación si hay reservas futuras indicando cuántas; desactivar sin reservas futuras ocultándola a estudiantes y bloqueando reservas nuevas.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Administrador | Listar todas las salas (activas e inactivas), crear, editar y desactivar salas | Desactivar con reservas futuras sin cancelarlas |
| Estudiante | — | Listar en `/api/admin/salas`, crear, editar, desactivar ni abrir `/admin.html` |
| Sin sesión | — | Acceder a `/api/admin/salas*` ni a `/admin.html` |

## Preconditions

- Sesión de Administrador (`ADMIN_EMAIL` / `ADMIN_PASSWORD`, decisión 0008).
- Reloj en `America/Montevideo` (`-03:00`) leído vía `src/clock.js` `now()`.

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: Crear sala válida**
- **Given** un nombre libre, capacidad entre 2 y 12, y un equipamiento válido
- **When** el admin crea la sala
- **Then** la sala queda activa y visible para estudiantes

**Scenario: Nombre duplicado**
- **Given** ya existe una sala llamada “Sala A”
- **When** el admin intenta crear otra “Sala A”
- **Then** da error por nombre repetido

**Scenario: Capacidad fuera de rango**
- **Given** capacidad 1 o 13
- **When** el admin intenta crear o editar
- **Then** da error porque la capacidad debe estar entre 2 y 12

**Scenario: Desactivar con reservas futuras**
- **Given** una sala con N reservas futuras
- **When** el admin intenta desactivarla
- **Then** se bloquea y el mensaje dice cuántas reservas futuras tiene

**Scenario: Desactivar sin reservas futuras**
- **Given** una sala sin reservas futuras
- **When** el admin la desactiva
- **Then** deja de aparecer a estudiantes y no acepta reservas nuevas

**Scenario: Estudiante no gestiona**
- **Given** un Estudiante autenticado
- **When** intenta abrir la gestión de salas
- **Then** no puede verla

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — crear válida; desactivar sin futuras
- [x] Failure & error paths — nombre duplicado; capacidad inválida; desactivar con futuras
- [x] Edge & boundary values — capacidad 2 y 12 ok; 1 y 13 no
- [x] Permissions & access — solo admin
- [x] Data rules & validation — nombre único; equipamiento en el conjunto permitido
- [ ] Empty/zero states — N/A — el listado vacío de salas no es un flujo de esta story (datos iniciales traen 6)

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- Base 3 (`b3-reservar-r1` `a06fd75`): `src/app.js`, `src/db.js`, `src/salas.js`, `src/reservas.js`, `src/pages.js`, `public/admin.html`.
- Cancelar reservas futuras antes de desactivar es de `03-us-agenda-y-cancelacion-admin` (fuera de alcance aquí).

### Fuera de alcance
- **Reactivar una sala desactivada:** fuera de alcance (el PRD §4 CAP-2 pide crear, editar y desactivar salas; no pide reactivarlas).
- Cancelar reservas futuras de una sala antes de desactivarla (`03-us-agenda-y-cancelacion-admin`).

### Invariant (binding)
Nombre único (sin distinguir mayúsculas/minúsculas tras `trim()`). Capacidad entera ∈ `[2, 12]`. Equipamiento indicado por booleanos `pizarra` y `pantalla` (cubre pizarra, pantalla, ambos o ninguno). Desactivar con reservas futuras (`estado IN ('activa', 'en_curso')` con `fin > now()`) falla cerrado con `409` e informa la cantidad exacta. Sala desactivada desaparece de `GET /api/salas` y `GET /api/disponibilidad` y no acepta reservas nuevas (`404`).

### Reference shapes

Contrato **aprobado** por Joaquín Guerra (DM 2026-12-17 18:55 UYT) sobre la base 3 (`a06fd75`). Se apoya en los contratos de registro, filtrar salas, login y reservar sin romperlos.

**Autenticación y autorización (todos los endpoints `/api/admin/salas*`)**
1. Sin sesión → `401` `{ "error": "unauthenticated", "field": null, "message": "Iniciá sesión para continuar." }`
2. Rol distinto de `admin` → `403` `{ "error": "forbidden", "field": null, "message": "Solo el administrador puede gestionar salas." }`

**Forma de una sala (admin)**
`{ "id": <int>, "nombre": <string>, "capacidad": <int>, "pizarra": <bool>, "pantalla": <bool>, "activa": <bool> }`

**Validación de cuerpo (`POST /api/admin/salas` y `PUT /api/admin/salas/:id`)**
1. `nombre`: string no vacío tras `trim()`, largo 1..80. Si falla → `400` `{ "error": "nombre_invalido", "field": "nombre", "message": "El nombre de la sala es obligatorio." }`
2. `capacidad`: número entero (`Number.isInteger`) entre `2` y `12` inclusive. Si falla → `400` `{ "error": "capacidad_invalida", "field": "capacidad", "message": "La capacidad debe ser un número entero entre 2 y 12." }`
3. `pizarra` y `pantalla`: ambos `typeof === "boolean"`. Si falla `pizarra` (o `pantalla`) → `400` `{ "error": "equipamiento_invalido", "field": "pizarra" | "pantalla", "message": "El equipamiento debe indicarse con valores booleanos (pizarra y pantalla)." }`
4. Unicidad de `nombre`: se compara `LOWER(TRIM(nombre))` (en `PUT`, excluyendo la propia sala `:id`). Si colisiona → `409` `{ "error": "nombre_duplicado", "field": "nombre", "message": "Ya existe una sala con ese nombre." }`

**Endpoints**
- `GET /api/admin/salas` → `200` `{ "salas": [ ... ] }` con **todas** las salas (activas y desactivadas) ordenadas por `nombre` ASC.
- `POST /api/admin/salas` → crea la sala con `activa: true`, devuelve `201` con la forma de sala.
- `PUT /api/admin/salas/:id` →
  - `:id` no entero positivo → `400` `{ "error": "bad_request", "field": "id", "message": "La sala indicada no es válida." }`
  - Sala inexistente → `404` `{ "error": "sala_not_found", "field": null, "message": "Esa sala no existe." }`
  - Actualiza `nombre` (trimmed), `capacidad`, `pizarra`, `pantalla` (no cambia `activa`) y devuelve `200` con la forma de sala.
- `POST /api/admin/salas/:id/desactivar` →
  - `:id` no entero positivo → `400` `{ "error": "bad_request", "field": "id", "message": "La sala indicada no es válida." }`
  - Sala inexistente → `404` `{ "error": "sala_not_found", "field": null, "message": "Esa sala no existe." }`
  - Cuenta reservas futuras/vigentes de la sala: `estado IN ('activa', 'en_curso')` cuyo fin en `America/Montevideo` (`-03:00`) sea `> now().getTime()`. (Reservas ya terminadas con `fin <= now()` no bloquean.)
  - Si `count > 0` → `409` `{ "error": "sala_con_reservas_futuras", "field": null, "count": <int>, "message": "No se puede desactivar la sala porque tiene 1 reserva futura." }` (para `count === 1`) o `"No se puede desactivar la sala porque tiene <N> reservas futuras."` (para `count > 1`). La sala permanece activa.
  - Si `count === 0` → marca `activa = 0` y devuelve `200` con la forma de sala (`activa: false`).

**Páginas**
- `/admin.html` (ya existente y protegida por `pageGate()`: sin sesión → `302 /login.html`, estudiante → `403`, admin → `200`).
- Las páginas públicas (`/`, `/index.html`, `/login.html`) no cambian para usuarios sin sesión.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-2 Catálogo de salas
