---
id: 03-us-checkin
title: "CHECKIN-1 · Hacer check-in"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: approved
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-6 RN-11"
  - "decision: 0004-checkin-borde-inclusivo (Joaquín Guerra, 2026-11-06)"
  - "slack: Joaquín Guerra DM 2026-12-17 18:55 UYT — contrato y eval aprobados con ajuste: en_curso cuenta como activa para RN-6 y RN-7 (CHK-09 / CHK-10)"
updated: 2026-12-17
approved_on: "2026-12-17T18:55-03:00"
last_validated: "2026-12-17"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
capability: 03-capability-checkin-noshow
depends_on: ["03-us-reservar-franja"]
related: ["02-business-rules", "0004-checkin-borde-inclusivo"]
tags: ["pilot"]
---

# User story: Hacer check-in

**As a** `estudiante` **I want** `hacer check-in desde la web en la ventana permitida` **so that** `confirmo que estoy usando la sala y evito el no-show`.

**Demonstrates:** Check-in OK entre −10 min y +15 min del inicio (ambos bordes inclusivos, decisión 0004); fuera de ventana se rechaza; tras check-in la reserva pasa a `en_curso` y sigue ocupando la sala.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Estudiante dueño | Check-in de su propia reserva activa en ventana RN-11 | Check-in de reservas ajenas; fuera de ventana; repetir check-in |
| Administrador | — (no hace check-in por el estudiante) | Hacer check-in |
| Sin sesión | — | Hacer check-in |

## Preconditions

- Reserva del estudiante en estado `activa`.
- Reloj en `America/Montevideo` (`-03:00` todo el año) leído únicamente vía `src/clock.js` `now()`.

## Acceptance criteria — scenarios (Given / When / Then)

**Scenario: Check-in a tiempo (RN-11 cumple)**
- **Given** reserva activa de 14:00 a 15:00; ahora = 13:55
- **When** el estudiante dueño hace check-in
- **Then** responde `200` con `estado: "en_curso"`; la franja sigue ocupada en disponibilidad y bloquea solapamientos

**Scenario: Bordes inclusivos −10 min y +15 min (RN-11 y decisión 0004)**
- **Given** reserva activa que inicia a las 14:00:00 (Montevideo)
- **When** ahora = 13:50:00 o ahora = 14:15:00
- **Then** se acepta (`200`, `estado: "en_curso"`)

**Scenario: Fuera de ventana (antes de −10 min o después de +15 min)**
- **Given** reserva activa que inicia a las 14:00:00 (Montevideo)
- **When** ahora = 13:49:59, 14:15:01 o 14:16:00
- **Then** se rechaza (`409`, `error: "fuera_de_ventana"`) con: `"El check-in solo se puede hacer entre 10 minutos antes y 15 minutos después del inicio."`

**Scenario: Check-in repetido**
- **Given** reserva que ya está en `en_curso`
- **When** el dueño intenta hacer check-in otra vez
- **Then** se rechaza (`409`, `error: "checkin_ya_realizado"`)

**Scenario: Reserva `en_curso` cuenta como activa para RN-6 y RN-7**
- **Given** estudiante con 1 reserva `en_curso` (con `fin > now()`) y 1 reserva `activa`
- **When** intenta reservar una 3.ª franja
- **Then** se rechaza (`409`, `error: "limite_activas"`) porque la reserva `en_curso` cuenta para el límite de 2 activas (RN-6)
- **Given** estudiante con 1 reserva `en_curso` de 14:00 a 15:00 (con `fin > now()`)
- **When** intenta reservar otra sala en una franja que se superpone (p. ej. 14:30 a 15:30)
- **Then** se rechaza (`409`, `error: "superposicion_propia"`) porque la reserva `en_curso` cuenta para superposición propia (RN-7)

**Scenario: Reserva ajena o rol incorrecto**
- **Given** reserva de otro estudiante, o sesión de admin, o sin sesión
- **When** intenta check-in
- **Then** `403` (otro estudiante o admin) o `401` (sin sesión); la reserva no cambia de estado

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- Base 3 (`b3-reservar-r1` `a06fd75`): `src/app.js`, `src/db.js`, `src/reservas.js`, `src/clock.js`, `src/pages.js`.
- `src/clock.js`: `now()` es la única fuente de "ahora". No reimplementar el reloj ni tocar `/api/test/clock`.
- No-show automático, liberación de franjas y bloqueo por 3 no-shows son de `03-us-noshow-y-bloqueo` (fuera de alcance aquí).

### Invariant (binding)
Check-in solo del estudiante dueño, solo sobre una reserva en estado `activa` y solo dentro de `[inicio − 10 min, inicio + 15 min]` en `America/Montevideo` (bordes inclusivos al segundo). Éxito ⇒ `estado = "en_curso"`. Una reserva `en_curso` **sigue ocupando la sala** en `GET /api/disponibilidad`, sigue bloqueando solapamientos en `POST /api/reservas` (RN-5 y trigger de SQLite), sigue contando como activa para **RN-6** (límite de 2 reservas activas → `409 limite_activas`) y **RN-7** (superposición propia → `409 superposicion_propia`), y sigue bloqueando la desactivación de la sala mientras `fin > now()`.

### Reference shapes

Contrato **aprobado** por Joaquín Guerra (DM 2026-12-17 18:55 UYT) sobre la base 3 (`a06fd75`). Se apoya en los contratos de registro, filtrar salas, login y reservar sin romperlos.

**Endpoint**
- `POST /api/reservas/:id/checkin` (sin cuerpo obligatorio)

**Orden de chequeo y respuestas**
1. Sin sesión → `401` `{ "error": "unauthenticated", "field": null, "message": "Iniciá sesión para continuar." }`
2. Rol distinto de `estudiante` (admin) → `403` `{ "error": "forbidden", "field": null, "message": "Solo los estudiantes pueden hacer check-in." }`
3. `:id` no es un entero positivo (`/^[1-9]\d*$/`) → `400` `{ "error": "bad_request", "field": "id", "message": "La reserva indicada no es válida." }`
4. Reserva inexistente → `404` `{ "error": "reserva_not_found", "field": null, "message": "Esa reserva no existe." }`
5. Reserva de otro estudiante → `403` `{ "error": "forbidden", "field": null, "message": "Solo podés hacer check-in en tus propias reservas." }`
6. Estado `en_curso` → `409` `{ "error": "checkin_ya_realizado", "field": null, "message": "Ya hiciste check-in en esta reserva." }`
7. Estado distinto de `activa` → `409` `{ "error": "reserva_no_activa", "field": null, "message": "Esta reserva no está activa." }`
8. Ventana RN-11: sea `startMs` el instante de `(fecha, inicio)` en `-03:00` y `nowMs = now().getTime()`. Si `nowMs < startMs - 10*60*1000` o `nowMs > startMs + 15*60*1000` → `409` `{ "error": "fuera_de_ventana", "field": null, "message": "El check-in solo se puede hacer entre 10 minutos antes y 15 minutos después del inicio." }`
9. Éxito → actualiza `estado = 'en_curso'` y devuelve `200` con exactamente:
   `{ "id": <int>, "salaId": <int>, "fecha": "YYYY-MM-DD", "inicio": "HH:MM", "fin": "HH:MM", "estado": "en_curso" }`

**Ocupación y conteo de reservas `en_curso`**
- Una reserva `en_curso` (con `fin > now()`) cuenta exactamente igual que una `activa` para:
  - ocupación de sala en `GET /api/disponibilidad`, `POST /api/reservas` (RN-5) y el trigger `reservas_sin_superposicion` (`estado IN ('activa', 'en_curso')`);
  - **RN-6** (límite de 2 reservas activas → `409 limite_activas`) y **RN-7** (superposición propia → `409 superposicion_propia`) en `POST /api/reservas`;
  - bloqueo de desactivación de sala en `POST /api/admin/salas/:id/desactivar`.

**Páginas**
- Las páginas públicas (`/`, `/index.html`, `/login.html`) no cambian para usuarios sin sesión.
- Opcionalmente puede agregarse UI en `/reservar.html` o `/checkin.html` (protegida por `pageGate()`: sin sesión redirige `302` a `/login.html`).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-6 RN-11
[^2]: decision: 0004-checkin-borde-inclusivo
