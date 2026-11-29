---
id: 0007-evals-piloto-contrato-y-ejecucion
title: "Evals del piloto: contrato fijo, datos iniciales fijos, mensajes exactos, evals intocables, reporte por corrida y base de las repeticiones"
part: "07-decision-log"
type: decision
owner: "Joaquín Guerra"
status: approved
confidence: high
sources:
  - "slack: Joaquín Guerra DM 2026-11-29 23:03 CET — 5 cambios pedidos a las evals del piloto y aprobación de 06-ev-registro y 06-ev-filtrar-salas condicionada a esos cambios"
  - "slack: ORT Bot DM 2026-11-29 ~22:10 CET — revisión de 06-ev-registro y 06-ev-filtrar-salas (preguntas abiertas 2, 4 y 5)"
updated: 2026-11-29
last_validated: "2026-11-29"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
domain: product
decided_by: ["Joaquín Guerra"]
proposed_by: ["ORT Bot"]
consulted: []
decided_on: "2026-11-29"
raised_on: "2026-11-29"
kind: decided
resolves_by: ask
supersedes: []
related: ["03-us-registro", "03-us-filtrar-salas", "06-ev-registro", "06-ev-filtrar-salas", "0002-filtros-and", "0006-registro-limites-contrasena-y-mail"]
tags: ["decision", "pilot"]
---

# Evals del piloto: contrato, datos, mensajes, ejecución y base

## Contexto
Las evals ejecutables 06-ev-registro y 06-ev-filtrar-salas quedaron `in-review` con preguntas abiertas: las stories no
fijaban contrato ("Reference shapes: N/A"), las evals pedían palabras sueltas en los mensajes (`/solo/` no reconoce
"Sólo"; "registrado" no reconoce "registrada"), nada impedía que una corrida editara `evals/`, el resultado por escenario
no quedaba guardado y la base de las repeticiones no estaba definida. Joaquín Guerra respondió el 2026-11-29 a las
23:03 CET con cinco cambios y la condición: «Con estos cambios, las apruebo».

## Decisión
1. **Contrato en el GT.** Queda fijo en "Reference shapes" de 03-us-registro y 03-us-filtrar-salas: rutas, campos de
   pedido y respuesta (incluido `message` en los errores), esquema de `users` y `salas` (`pizarra`, `pantalla` y
   `activa` como enteros 0/1), `src/server.js` con `PORT` y `DB_FILE`, Node 24 con `node:sqlite`, y `/salas.html` con
   el campo `capacidadMin` y los resultados en `<li>`.
2. **Datos iniciales fijos.** La lista exacta de 11 salas (9 activas, 2 desactivadas) está en 03-us-filtrar-salas y cubre
   las precondiciones de FIL-01 a FIL-05 (capacidad 6 justa, menos de 6, ambos equipos, solo pantalla, solo pizarra,
   ninguno, al menos una desactivada). Las evals comparan contra esa lista.
3. **Mensajes exactos.** Cada rechazo tiene su texto exacto en la story y las evals lo comparan con igualdad estricta
   (también el estado vacío de FIL-05).
4. **Evals intocables.** Las evals se corren desde una copia fija del GT (`06-eval-suite/vitest/`, en el commit del GT)
   con `run-eval.mjs`, que además falla (exit 3, sin correr nada) si el diff de la corrida contra la base toca `evals/`
   o si `evals/` de la app difiere de la copia fija.
5. **Conteo por escenario.** Cada corrida guarda el reporte JSON de vitest y un resumen (pasaron / fallaron y cuáles) en
   `delivery-system/eval-reports/` del GT, con un índice `index.jsonl`.
6. **Base de las repeticiones.** scaffold + vitest + evals + contrato, sin el código de las stories: rama `pilot-base`
   de rootshift-app-prueba.
7. **Aprobación.** Con 1–6 aplicados y verificados, 06-ev-registro y 06-ev-filtrar-salas pasan a `approved`
   (aprobación condicionada de Joaquín Guerra, DM 2026-11-29 23:03 CET). Si quiere revisarlas de nuevo, vuelven a `in-review`.

## Consecuencias
- Una repetición que elija otra forma de API, otro esquema u otros textos falla la eval por la forma: es lo buscado.
- Los textos y los datos iniciales salen tal cual de la implementación de PR #1 y PR #2 (no hubo cambios de código de la app).
- `exec` de cada eval pasa a ser `node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs …`,
  corrido desde la raíz del repo de la app (como antes).
- Cambiar una eval es un cambio del GT (en `06-eval-suite/vitest/evals/`) y se copia igual a `evals/` de la app y de `pilot-base`.
