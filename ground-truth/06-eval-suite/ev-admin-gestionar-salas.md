---
id: 06-ev-admin-gestionar-salas
title: "Admin gestiona salas — evals ejecutables (vitest)"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: approved
confidence: high
sources:
  - "spec: 03-us-admin-gestionar-salas — escenarios CAP-2 y contrato (Reference shapes)"
  - "slack: Joaquín Guerra DM 2026-12-17 18:55 UYT — aprobada; reactivar sala desactivada explícitamente fuera de alcance (PRD §4 CAP-2)"
updated: 2026-12-17
approved_on: "2026-12-17T18:55-03:00"
last_validated: "2026-12-17"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
story: 03-us-admin-gestionar-salas
capability: 03-capability-catalogo-salas
related: ["03-us-admin-gestionar-salas", "03-us-filtrar-salas", "03-us-login-logout", "0008-login-sesion-y-admin-inicial"]
tags: ["pilot"]
runner: vitest
exec: "node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-admin-gestionar-salas --file evals/admin-gestionar-salas.eval.test.js --base base-3 --pin 92d4e9d3b81834b02af955321b958672ffba9fd4"
essential: "true"
approval: "Joaquín Guerra, Slack DM 2026-12-17 18:55 UYT — 8 pruebas (ADM-01..08; reactivar sala desactivada explícitamente fuera de alcance); pin 92d4e9d, base base-3-frozen 887cbca"
---

# Admin gestiona salas — evals ejecutables

Archivo: `06-eval-suite/vitest/evals/admin-gestionar-salas.eval.test.js`. Caja negra sobre `node src/server.js` con `TZ=UTC`, `APP_NOW`, `ADMIN_EMAIL`/`ADMIN_PASSWORD` y `PUT /api/test/clock`. Mensajes con igualdad estricta.

## What it checks

| Test | Escenario / regla | Se exige |
|------|-------------------|----------|
| ADM-01 | Crear sala válida | Las 4 combinaciones de equipamiento (pizarra, pantalla, ambos, ninguno) → `201` forma exacta `activa: true`; visible en `GET /api/salas` con filtros y reservable (`POST /api/reservas` → `201`) |
| ADM-02 | Nombre duplicado | Crear duplicado exacto o distinto case/espacios → `409 nombre_duplicado`; editar hacia otro nombre existente → `409`; editar manteniendo propio nombre → `200` |
| ADM-03 | Capacidad, nombre y equipamiento inválidos | Capacidad `1`, `13`, `0`, `4.5`, `"6"` → `400 capacidad_invalida`; bordes `2` y `12` → `201`/`200`; nombre vacío → `400 nombre_invalido`; pizarra/pantalla no booleanos → `400 equipamiento_invalido` |
| ADM-04 | Editar sala + IDs inválidos | `PUT /api/admin/salas/:id` actualiza nombre, capacidad y equipamiento (`200`) y se refleja en `GET /api/salas`; id inválido → `400`, inexistente → `404` |
| ADM-05 | Desactivar con reservas futuras | Con 1 y con 2 reservas futuras → `409 sala_con_reservas_futuras` con `count` y mensaje exacto con la cantidad; la sala sigue activa y visible |
| ADM-06 | Desactivar sin reservas futuras | Sala sin futuras (incluyendo con reserva ya terminada tras avanzar reloj) → `200 activa: false`; desaparece de `GET /api/salas` y `GET /api/disponibilidad`, sigue en `GET /api/admin/salas`, y `POST /api/reservas` da `404` |
| ADM-07 | Permisos | Sin sesión → `401` en todos los endpoints y `302 /login.html` en `/admin.html`; estudiante → `403` en todos los endpoints y `403` en `/admin.html` |
| ADM-08 | Listado admin completo | `GET /api/admin/salas` devuelve todas las salas (activas e inactivas del seed) ordenadas por `nombre` con forma exacta |

## Fuera de alcance

- **Reactivar una sala desactivada:** no forma parte del PRD (§4 CAP-2 solo pide crear, editar y desactivar salas) y queda explícitamente fuera de alcance de esta story y de esta eval.

## Pass condition

Exit 0: las 8 pruebas pasan contra la copia fija del GT sin tocar `evals/`.
