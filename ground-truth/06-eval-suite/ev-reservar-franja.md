---
id: 06-ev-reservar-franja
title: "Reservar una franja — evals ejecutables (vitest)"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: approved
confidence: medium
sources:
  - "spec: 03-us-reservar-franja — escenarios RN-1…RN-8, zona horaria, invariante y contrato (Reference shapes)"
  - "slack: Joaquín Guerra DM 2026-12-17 15:37 UYT — aprobado cambio RES-10 (una app nueva por ronda por límite de registro 20/min); congelados pin 654ddf6 y base-2-reservar-frozen bee2e53"
  - "slack: Joaquín Guerra DM 2026-12-08 14:43 CET — eval aprobada; RN-8 a 4 rondas; reservas terminadas en ocupadas queda en Notes; el pin se congela cuando esté la base 2 real"
  - "slack: Joaquín Guerra DM 2026-12-08 14:21 CET — RES-06 con los dos lados de cada borde, RES-12 afuera (va a los tests del commit B), RES-13 zona horaria con TZ=UTC; mutantes RN-4, RN-8 y zona horaria"
updated: 2026-12-17
approved_on: "2026-12-08T14:43+01:00"
last_validated: "2026-12-08"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
story: 03-us-reservar-franja
capability: 03-capability-reservar-sala
related: ["03-us-reservar-franja", "03-us-login-logout", "07-decision-0001-timezone-montevideo", "0007-evals-piloto-contrato-y-ejecucion", "0008-login-sesion-y-admin-inicial"]
tags: ["pilot"]
runner: vitest
exec: "node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-reservar-franja --file evals/reservar-franja.eval.test.js --base base-2-reservar --pin 654ddf6d30cce1271884d99264ffb8dbfd5ce585"
essential: "true"
approval: "Joaquín Guerra, Slack DM 2026-12-08 14:43 CET y 2026-12-17 15:37 UYT — 12 pruebas (RES-10 con 4 rondas, una app nueva por ronda); pin 654ddf6, base base-2-reservar-frozen bee2e53"
---

# Reservar una franja — evals ejecutables

Archivo: `06-eval-suite/vitest/evals/reservar-franja.eval.test.js` en este GT (copia fija) = `evals/reservar-franja.eval.test.js`
en `rootshift-app-prueba` (idéntico, entra con el commit A de la base 2, y no se puede tocar). Caja negra: cada prueba levanta
la app real (`node src/server.js`) en un puerto libre con una base SQLite nueva, con `TZ=UTC`, `APP_NOW=2026-12-14T09:00:00-03:00`
(lunes 09:00 de Montevideo) y el admin de prueba en `ADMIN_EMAIL` / `ADMIN_PASSWORD`; crea estudiantes con `POST /api/registro`
y login, mueve el reloj con `PUT /api/test/clock` (lo da la base 2, commit B) y le habla solo por HTTP. Las salas se leen de la
base (solo lectura), como en 06-ev-filtrar-salas. Mensajes con igualdad estricta. No fija el nombre de la tabla de reservas.

## What it checks

| Test | Escenario / regla | Se exige |
|------|-------------------|----------|
| RES-01 | Reserva válida | martes 10:00–11:00 → 201 `{ id, salaId, fecha, inicio, fin, estado: "activa" }` exacto; otro estudiante ve las 28 franjas, solo salas activas por nombre y `ocupadas: ["10:00","10:30"]` en esa sala; no aparece quién reservó; el admin también ve la disponibilidad |
| RES-02 | Contiguas (borde RN-5) | 10:00–11:00 de otro estudiante después de 09:00–10:00 en la misma sala → 201 |
| RES-03 | RN-1 | domingo, martes 07:30–08:00 y 21:30–22:30 → 400 `horario`; sábado 08:00–08:30 → 201 |
| RES-04 | RN-2 | 09:15–10:00 y 09:00–09:45 → 400 `franja`; 09:00–10:30 → 201 |
| RES-05 | RN-3 | 0 min, fin antes del inicio, 2 h 30 → 400 `duracion`; 30 min y 2 h → 201 |
| RES-06 | RN-4 y sus bordes | ahora lunes 09:00: 09:00 del mismo lunes → 201; lunes siguiente 09:00 (+7 días) → 201; lunes siguiente 09:30 → 400 `anticipacion`; a 8 días → 400; sábado 18:00–19:00 → 201. Reloj a 10:15: 10:00 y 09:30 → 400; 10:30 → 201 |
| RES-07 | RN-5 | se pisa por un lado, por el otro, adentro y conteniéndola → 409 `sala_ocupada`; misma hora en otra sala → 201 |
| RES-08 | RN-6 | segunda activa → 201; tercera → 409 `limite_activas`; con el reloj después del fin de la primera, deja de contar → 201; otra vez 2 → 409 |
| RES-09 | RN-7 | el mismo estudiante en otra sala, se pisa → 409 `superposicion_propia`; contigua a la propia → 201 |
| RES-10 | RN-8 | 8 estudiantes piden a la vez franjas que se pisan de a pares, cuatro rondas en cuatro salas (Joaquín, 2026-12-08 14:43 CET) → exactamente un 201 por ronda, el resto 409 `franja_ocupada` o `sala_ocupada` con su texto; `ocupadas` = solo la franja del ganador |
| RES-11 | Acceso y forma | sin sesión → 401 (reservar y disponibilidad); admin → 403 exacto; sala desactivada o inexistente → 404 exacto; 8 formatos inválidos → 400 `bad_request` con el `field` justo; disponibilidad con fecha inválida → 400; domingo sin franjas; nada rechazado quedó ocupado |
| RES-13 | Zona horaria | lunes 21:30–22:00 → 201 con fecha del lunes en la respuesta y en la disponibilidad (no en la del martes); reloj al sábado 20:45 → sábado 21:00–22:00 → 201, en `ocupadas` del sábado y no del domingo |

RES-12 (reloj falla cerrado) salió: el reloj viene en la base 2 y se prueba en los tests propios del commit B.

## Pass condition

El `exec` termina con código 0: las 12 pruebas pasan contra la app, corridas desde la copia fija del GT y sin que la corrida
haya tocado `evals/`. Exit 1 = alguna prueba falló; exit 3 = la corrida tocó `evals/`; exit 4 = no se pudo correr.

## Contract

03-us-reservar-franja › Reference shapes (rutas, status, mensajes exactos, orden de chequeo, reglas RN-1…RN-8, zona
`America/Montevideo`, reloj de la base 2). Se apoya en los contratos de registro, filtrar salas y login sin cambiarlos.

## Base y pin

Pendiente: se completan cuando se congele la base 2 (rep elegida de la tanda de login + commit A + commit B). El pin de la
base 2 es el commit de este GT con esta eval; registro, filtrar v2, login y `support/app-server.js` quedan byte a byte
iguales al pin `0754263`.
