---
id: 06-ev-checkin
title: "Hacer check-in — evals ejecutables (vitest)"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: in-review
confidence: high
sources:
  - "spec: 03-us-checkin — escenarios RN-11, decisión 0004 (borde +15 inclusivo) y contrato (Reference shapes)"
updated: 2026-12-17
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
story: 03-us-checkin
capability: 03-capability-checkin-noshow
related: ["03-us-checkin", "03-us-reservar-franja", "0004-checkin-borde-inclusivo", "0001-timezone-montevideo"]
tags: ["pilot"]
runner: vitest
exec: "node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-checkin --file evals/checkin.eval.test.js --base base-3"
essential: "true"
---

# Hacer check-in — evals ejecutables

Archivo: `06-eval-suite/vitest/evals/checkin.eval.test.js`. Caja negra sobre `node src/server.js` con `TZ=UTC`, `APP_NOW` y `PUT /api/test/clock`. Mensajes con igualdad estricta.

## What it checks

| Test | Escenario / regla | Se exige |
|------|-------------------|----------|
| CHK-01 | Check-in a tiempo + ocupación | 14:00–15:00 con reloj 13:55 → `200` forma exacta `estado: "en_curso"`; sigue en `ocupadas` de `GET /api/disponibilidad` y bloquea solapamientos (`409`) |
| CHK-02 | Borde inferior −10 min | 13:49:59 → `409 fuera_de_ventana` (mensaje exacto); 13:50:00 → `200 en_curso` |
| CHK-03 | Borde superior +15 min (decisión 0004) | 14:15:00 exactas → `200 en_curso` |
| CHK-04 | Fuera de ventana tarde | 14:15:01 y 14:16:00 → `409 fuera_de_ventana` (mensaje exacto); no cambia a `en_curso` |
| CHK-05 | Check-in repetido | Segundo check-in sobre reserva `en_curso` → `409 checkin_ya_realizado` (mensaje exacto) |
| CHK-06 | Permisos y reserva ajena | Otro estudiante → `403` (y dueño luego sí puede); admin → `403`; sin sesión → `401` |
| CHK-07 | ID inexistente e inválido | ID `999999` → `404 reserva_not_found`; `abc`, `0`, `-5` → `400 bad_request` `field: "id"` |
| CHK-08 | Zona horaria (`TZ=UTC`) | Reserva lunes 21:30–22:00 (martes 00:30 UTC): reloj 21:20:00-03:00 → `200`; 21:19:59-03:00 y 21:45:01-03:00 → `409 fuera_de_ventana` |

## Pass condition

Exit 0: las 8 pruebas pasan contra la copia fija del GT sin tocar `evals/`.
