---
id: 06-ev-registro
title: "Registro con mail institucional — evals ejecutables (vitest)"
part: 06-eval-suite
type: eval
owner: "Joaquín Guerra"
status: in-review
confidence: medium
sources:
  - "spec: 03-us-registro — sus 9 escenarios de aceptación y su invariante (incluye decisión 0006)"
  - "slack: Joaquín Guerra DM 2026-11-29 — pidió las evals de registro ejecutables con vitest, para revisar y aprobar antes del piloto"
updated: 2026-11-29
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
capability: 03-capability-cuenta-acceso
related: ["03-us-registro", "03-capability-cuenta-acceso", "0006-registro-limites-contrasena-y-mail"]
tags: ["pilot"]
runner: vitest
exec: "npx vitest run evals/registro.eval.test.js"
essential: "true"
---

# Registro con mail institucional — evals ejecutables

Archivo: `evals/registro.eval.test.js` en `rootshift-app-prueba` (el `exec` se corre desde la raíz de ese repo).
Caja negra: cada prueba levanta la app real (`node src/server.js`) en un puerto libre con una base SQLite nueva y
le habla solo por HTTP (`POST /api/registro` con `{ email, password }`). "Rechazo" = respuesta 4xx **y** ninguna
cuenta creada en la base. La eval no usa `BASE_URL`: arranca su propia instancia.

## What it checks

| Test | Escenario / regla de 03-us-registro |
|------|-------------------------------------|
| REG-01 | Registro exitoso — `ana@facultad.example` + contraseña de 8 → cuenta con rol `estudiante` (verificado en la base) |
| REG-02 | Dominio no permitido — `ana@gmail.com` rechazado; el mensaje dice "solo" y `@facultad.example` |
| REG-03 | Subdominio no permitido — `ana@sub.facultad.example` rechazado |
| REG-04 | Dominio extendido no permitido — `ana@facultad.example.com` rechazado |
| REG-05 | Mail ya registrado — segundo registro rechazado; mensaje "ya está registrado"; queda 1 cuenta |
| REG-06 | Duplicado con otras mayúsculas — `Ana@Facultad.Example` rechazado como duplicado |
| REG-07 | Contraseña corta — 7 caracteres rechazada; mensaje "al menos 8" |
| REG-08 | Contraseña demasiado larga — 129 rechazada (mensaje con 128); 128 aceptada (decisión 0006) |
| REG-09 | No ASCII antes del @ — `josé@…` y 65 caracteres rechazados; 64 caracteres y `. _ % + -` aceptados (decisión 0006) |
| REG-10 | Invariante — el registro nunca crea un Administrador, aunque el pedido mande `role: administrador` |

## Pass condition

`npx vitest run evals/registro.eval.test.js` termina con código 0: las 10 pruebas pasan contra la app.

## Contract it assumes (not pinned by the story)

- `npm start` / `node src/server.js` respeta `PORT` y `DB_FILE`.
- `POST /api/registro` acepta JSON `{ email, password }`; responde 2xx al crear, 4xx al rechazar, con `message` en el cuerpo.
- La base SQLite tiene la tabla `users` con columnas `email` (guardado en minúsculas) y `role` (`estudiante` | `administrador`).
