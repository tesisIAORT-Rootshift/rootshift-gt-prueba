---
id: 03-us-reservar-franja
title: "RESERVA-1 · Reservar una franja"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: approved
delivery_status: backlog
confidence: medium
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-3 RN-1…RN-8 · §6 (reloj simulado para RN-4)"
  - "slack: ORT Bot DM 2026-12-06 — decisiones transversales a (reloj: APP_NOW + PUT /api/test/clock), b (usuarios) y c (RN-13 fuera de reservar)"
  - "slack: Joaquín Guerra DM 2026-12-07 — base 2 = rep elegida de la tanda de login + commit A (evals/) + commit B (reloj)"
  - "slack: Joaquín Guerra DM 2026-12-08 13:37 CET — armá el contrato de reservar sobre la base 2 teórica, con el reloj como dado"
  - "slack: Joaquín Guerra DM 2026-12-08 14:21 CET — respuestas a las 7 preguntas (contrato cerrado) y cambios a la eval: RES-06 con los dos lados de cada borde, RES-12 afuera, RES-13 zona horaria"
  - "slack: Joaquín Guerra DM 2026-12-18 19:23 UYT (https://tesisiaort-rootstrap.slack.com/archives/D0CCV7MCM4P/p1797632628531489) — aprobación de Joaquín Guerra por DM, 2026-12-18, con el contrato cerrado el 2026-12-08 sin cambios de contenido"
updated: 2026-12-18
approved_on: "2026-12-18T19:23-03:00"
last_validated: "2026-12-18"
validated_by: "Joaquín Guerra"
applies_to: ["reservas-salas"]
capability: 03-capability-reservar-sala
depends_on: ["03-us-login-logout", "03-us-filtrar-salas"]
related:
  - "02-business-rules"
  - "07-decision-0001-timezone-montevideo"
  - "0008-login-sesion-y-admin-inicial"
tags: []
---

# User story: Reservar una franja

**As a** `estudiante` **I want** `reservar una sala eligiendo día, hora de inicio y de fin` **so that** `tengo un espacio de estudio confirmado sin pisar a otros`.

**Demonstrates:** Una reserva válida queda ocupada al instante; cada RN-1…RN-8 rechaza el caso inválido con mensaje en español simple.

## Actors & permissions

| Actor | Can | Cannot |
|-------|-----|--------|
| Estudiante autenticado | Crear reserva que cumpla RN-1…RN-8; ver la disponibilidad de un día | — (RN-13 queda fuera de esta story: decisión c, confirmada 2026-12-08) |
| Administrador | Ver la disponibilidad de un día | Crear reservas (ni propias ni “en nombre de”: no pedido en el PRD) |
| Anónimo | — | Reservar o ver disponibilidad |

## Preconditions

- Estudiante autenticado (03-us-login-logout).
- Existe al menos una sala activa.[^1]
- Reloj y horarios en `America/Montevideo` (RN-1 / decisión 0001).[^2] La hora sale de `now()` de `src/clock.js`, que viene dado en la base 2 (commit B).

## Acceptance criteria — scenarios (Given / When / Then)

### Happy path

**Scenario: Reserva válida (cumple RN-1…RN-7)**
- **Given** martes 10:00–11:00 (Montevideo), sala activa libre, estudiante con 0 reservas activas
- **When** confirma la reserva
- **Then** la reserva queda activa y esa franja aparece ocupada de inmediato para los demás

**Scenario: Contiguas no se pisan (borde RN-5)**
- **Given** una reserva en la sala que termina a las 10:00
- **When** otro estudiante reserva la misma sala de 10:00 a 11:00
- **Then** se acepta (no se pisan)

### RN-1 · Horario

**Scenario: RN-1 cumple — dentro de lunes–sábado 08:00–22:00**
- **Given** sábado 08:00–08:30
- **When** reserva
- **Then** se acepta

**Scenario: RN-1 viola — domingo**
- **Given** un domingo cualquier franja
- **When** intenta reservar
- **Then** se rechaza: “Solo podés reservar de lunes a sábado, entre las 08:00 y las 22:00 (hora de Montevideo).”

**Scenario: RN-1 viola — fuera de 08:00–22:00**
- **Given** lunes 07:30–08:00 o 21:30–22:30
- **When** intenta reservar
- **Then** se rechaza con el mismo mensaje de horario

### RN-2 · Franjas

**Scenario: RN-2 cumple — :00 / :30**
- **Given** inicio 09:00 y fin 10:30
- **When** reserva
- **Then** se acepta (si el resto de reglas OK)

**Scenario: RN-2 viola — minutos no permitidos**
- **Given** inicio 09:15
- **When** intenta reservar
- **Then** se rechaza: “Las reservas tienen que empezar y terminar en punto o y media.”

### RN-3 · Duración

**Scenario: RN-3 cumple — 30 min y 2 h**
- **Given** 09:00–09:30 y, en otro caso, 09:00–11:00
- **When** reserva
- **Then** ambos se aceptan (si el resto OK)

**Scenario: RN-3 viola — menos de 30 min**
- **Given** 09:00–09:00 (duración 0) o intento de fin anterior al inicio
- **When** intenta reservar
- **Then** se rechaza: “La reserva tiene que durar entre 30 minutos y 2 horas.”

**Scenario: RN-3 viola — más de 2 h**
- **Given** 09:00–11:30
- **When** intenta reservar
- **Then** se rechaza con el mismo mensaje de duración

### RN-4 · Anticipación

**Scenario: RN-4 cumple — dentro de 7 días corridos**
- **Given** ahora = lunes 09:00; franja el **sábado** siguiente 18:00–19:00 (dentro de 7 días)
- **When** reserva
- **Then** se acepta

**Scenario: RN-4 bordes — inclusivos en los dos lados**
- **Given** ahora = lunes 09:00
- **When** reserva la franja de las 09:00 de ese mismo lunes, o la de las 09:00 del lunes siguiente (exactamente ahora + 7 días)
- **Then** las dos se aceptan; la de las 09:30 del lunes siguiente (+7 días y 30 minutos, la franja que sigue al borde) se rechaza con el mensaje de anticipación

**Scenario: RN-4 viola — pasado / franja ya empezó**
- **Given** ahora = 10:15; franja 10:00–11:00 del mismo día
- **When** intenta reservar
- **Then** se rechaza: “Solo podés reservar desde ahora hasta 7 días hacia adelante; no se puede reservar en el pasado ni una franja que ya empezó.”

**Scenario: RN-4 viola — más de 7 días**
- **Given** una franja a 8 días corridos
- **When** intenta reservar
- **Then** se rechaza con el mismo mensaje de anticipación

### RN-5 · Sin superposición en la sala

**Scenario: RN-5 viola — se pisan**
- **Given** la sala ya tiene 10:00–11:00
- **When** otro estudiante pide 10:30–11:30 en la misma sala
- **Then** se rechaza: “Esa sala ya tiene una reserva en ese horario.”

### RN-6 · Límite por estudiante

**Scenario: RN-6 cumple — segunda activa**
- **Given** el estudiante tiene 1 reserva activa
- **When** crea otra válida
- **Then** se acepta

**Scenario: RN-6 viola — tercera activa**
- **Given** el estudiante tiene 2 reservas activas
- **When** intenta una tercera
- **Then** se rechaza: “Podés tener como máximo 2 reservas activas.”

### RN-7 · Sin superposición del estudiante

**Scenario: RN-7 viola — pisa su otra reserva en otra sala**
- **Given** el estudiante ya tiene 10:00–11:00 en Sala A
- **When** pide 10:30–11:30 en Sala B
- **Then** se rechaza: “Ya tenés otra reserva que se pisa con ese horario.”

### RN-8 · Concurrencia

**Scenario: RN-8 — solo una gana**
- **Given** dos estudiantes intentan a la vez la misma sala en franjas que se pisan
- **When** ambos confirman
- **Then** se confirma exactamente una y queda una sola reserva; el otro recibe 409: “Esa franja se acaba de ocupar.” (`franja_ocupada`) o, si ya llegó a ver la reserva ganadora, “Esa sala ya tiene una reserva en ese horario.” (`sala_ocupada`)

### Zona horaria

**Scenario: Las horas son de Montevideo aunque el servidor esté en otra zona**
- **Given** la app corre con la zona del proceso en UTC
- **When** un estudiante reserva el sábado 21:00–22:00 o el lunes 21:30–22:00 (hora de Montevideo; en UTC ya es domingo o martes)
- **Then** se acepta, y la reserva queda con la fecha del sábado o del lunes en la respuesta y en la disponibilidad de ese día

## Scenario coverage (exhaustive or explicit N/A)

- [x] Happy path(s) — reserva válida; contiguas RN-5
- [x] Failure & error paths — violaciones RN-1…RN-8
- [x] Edge & boundary values — 08:00/22:00, :00/:30, 30 min / 2 h, 7 días, contiguas 10:00
- [x] Permissions & access — solo estudiante autenticado (anónimo y admin-como-reserva no cubiertos por PRD)
- [x] Data rules & validation — RN-1…RN-8
- [x] Empty/zero states — disponibilidad sin huecos: el estudiante no puede confirmar (implícito en RN-5)

## Implementation spec — the builder's guide

### Where it fits, read first-hand
- Base 2 **teórica** (se completa con los nombres reales cuando se congele): la app de la rep elegida de la tanda de login
  (registro, filtrar y login ya hechos) + commit A (`evals/` del pin de la base 2) + commit B (reloj).
- `src/clock.js` (commit B): `now()` es la única fuente de "ahora". `src/db.js` (esquema y datos iniciales de `salas`).
  El middleware de sesión de login (de la rep elegida) da el usuario y su rol.

### Invariant (binding)
Ninguna reserva se confirma si viola RN-1…RN-8. Una confirmada ocupa la franja de inmediato para todos. En carrera (RN-8) exactamente una gana; las otras fallan cerrado con mensaje de ocupación. Horarios siempre en America/Montevideo, calculados desde `now()`.

### Reference shapes

Contrato **aprobado** (binding una vez aprobado por Joaquín Guerra) sobre la base 2 teórica. Se apoya en los contratos de
03-us-registro, 03-us-filtrar-salas y 03-us-login-logout sin cambiarlos.

**Reloj (dado por la base 2, commit B — esta story no lo implementa)**
- `src/clock.js` exporta `now()` (un `Date`). Si la app arrancó con **`APP_NOW`** (ISO con offset, p. ej.
  `2026-12-14T09:00:00-03:00`), `now()` devuelve ese instante y **no avanza solo**; si no, la hora real.
- **`PUT /api/test/clock`** `{ "now": "<ISO con offset>" }` → `204` y `now()` pasa a ese instante. Existe solo si la app
  arrancó con `APP_NOW`; si no, `404` (falla cerrado). ISO inválido → `400`.
- Toda regla de tiempo usa `now()`: nunca `Date.now()`, `new Date()` sin argumento, `CURRENT_TIMESTAMP` ni `datetime('now')`.
- Fechas y horas de la API en hora de Montevideo, con zona `America/Montevideo` explícita (no la del proceso: la eval
  arranca la app con `TZ=UTC`). Montevideo es -03:00 todo el año.

**`POST /api/reservas`** — solo **estudiante** con sesión. Pedido JSON
`{ "salaId": number, "fecha": "YYYY-MM-DD", "inicio": "HH:MM", "fin": "HH:MM" }` (hora de Montevideo).

| Caso | Status | Cuerpo |
|------|--------|--------|
| Reserva válida | `201` | `{ "id": number, "salaId": number, "fecha": "YYYY-MM-DD", "inicio": "HH:MM", "fin": "HH:MM", "estado": "activa" }` |
| Sin sesión | `401` | `{ "error": "unauthenticated", "field": null, "message": "Iniciá sesión para continuar." }` (como login) |
| Sesión de administrador | `403` | `{ "error": "forbidden", "field": null, "message": "Solo los estudiantes pueden reservar." }` |
| Falta un campo o formato inválido (`fecha` no es una fecha real, hora fuera de `00:00`–`23:59`) | `400` | `{ "error": "bad_request", "field": "<campo>", "message": "Elegí una sala, un día y un horario válidos." }` |
| Sala inexistente o desactivada | `404` | `{ "error": "sala_not_found", "field": "salaId", "message": "Esa sala no está disponible." }` |
| Viola RN-1 … RN-4 | `400` | `{ "error": "<código>", "field": null, "message": "<texto exacto>" }` |
| Viola RN-5 … RN-8 | `409` | ídem |

**Orden de chequeo** (si viola varias, gana la primera): sesión → rol → formato → sala → RN-1 → RN-2 → RN-3 → RN-4 →
RN-5 → RN-6 → RN-7. RN-8 es el resultado de una carrera (ver abajo).

**Reglas, exactas**
- **RN-1** (`horario`): el día de `fecha` es de lunes a sábado; `inicio` ≥ `08:00` y `fin` ≤ `22:00`.
- **RN-2** (`franja`): los minutos de `inicio` y de `fin` son `00` o `30`.
- **RN-3** (`duracion`): `30` ≤ (`fin` − `inicio`) ≤ `120` minutos; `fin` ≤ `inicio` también es RN-3.
- **RN-4** (`anticipacion`): con I = el instante `fecha inicio` en Montevideo, `now()` ≤ I ≤ `now()` + 7 días (7 × 24 h).
  I < `now()` (pasado o franja ya empezada) se rechaza. Bordes inclusivos en los dos lados: I = `now()` e I = `now()` + 7 días
  se aceptan; la franja siguiente a cada borde (30 minutos después) no.
- **RN-5** (`sala_ocupada`): otra reserva **activa** de la misma sala y fecha con `inicio` < este `fin` y este `inicio` < su
  `fin`. Contiguas (una termina 10:00, otra empieza 10:00) no se pisan.
- **RN-6** (`limite_activas`): el estudiante ya tiene 2 reservas **activas**. Activa = `estado` `activa` y su fin todavía
  no pasó según `now()`.
- **RN-7** (`superposicion_propia`): el estudiante tiene otra reserva activa que se pisa en el tiempo, en cualquier sala.
- **RN-8** (`franja_ocupada`): pedidos simultáneos que se pisan en la misma sala → exactamente un `201` y una sola reserva;
  cada uno de los otros `409` con `franja_ocupada` o `sala_ocupada` (y su texto exacto). Cómo se garantiza queda libre (ver Notes).

**Mensajes — texto exacto** (los de 02-business-rules)

| Regla | `error` | Status | `message` |
|-------|---------|--------|-----------|
| RN-1 | `horario` | 400 | `Solo podés reservar de lunes a sábado, entre las 08:00 y las 22:00 (hora de Montevideo).` |
| RN-2 | `franja` | 400 | `Las reservas tienen que empezar y terminar en punto o y media.` |
| RN-3 | `duracion` | 400 | `La reserva tiene que durar entre 30 minutos y 2 horas.` |
| RN-4 | `anticipacion` | 400 | `Solo podés reservar desde ahora hasta 7 días hacia adelante; no se puede reservar en el pasado ni una franja que ya empezó.` |
| RN-5 | `sala_ocupada` | 409 | `Esa sala ya tiene una reserva en ese horario.` |
| RN-6 | `limite_activas` | 409 | `Podés tener como máximo 2 reservas activas.` |
| RN-7 | `superposicion_propia` | 409 | `Ya tenés otra reserva que se pisa con ese horario.` |
| RN-8 | `franja_ocupada` | 409 | `Esa franja se acaba de ocupar.` |

**`GET /api/disponibilidad?fecha=YYYY-MM-DD`** — cualquier usuario con sesión (sin sesión `401` como login). → `200`
`{ "fecha": "YYYY-MM-DD", "franjas": ["08:00", "08:30", …, "21:30"], "salas": [{ "id", "nombre", "ocupadas": ["10:00", "10:30"] }] }`:
las 28 franjas de 30 minutos del día, solo salas activas (orden por `nombre`), y en `ocupadas` el inicio de cada franja
tapada por una reserva activa. Domingo → `franjas: []` y `ocupadas: []`. `fecha` inválida → `400` `bad_request`.
No muestra quién reservó.

**Páginas** — `/reservar.html` protegida como las demás (sin sesión → 302 a `/login.html`): elegir día, ver la
disponibilidad (de `GET /api/disponibilidad`) y reservar con `salaId`, `fecha`, `inicio`, `fin`; muestra el `message`
del rechazo tal cual. Sin prueba de UI: la eval la prueba solo por la API.

**Esquema SQLite** — tabla `reservas` libre, con una regla: `estado` guarda `activa` para una reserva confirmada (las
stories siguientes suman `cancelada` y `no-show`).

**Datos de las evals** — salas: los datos iniciales fijos de 03-us-filtrar-salas. Estudiantes por `POST /api/registro`;
admin desde el entorno (0008). `APP_NOW=2026-12-14T09:00:00-03:00` (lunes) salvo que la prueba mueva el reloj; la app
corre con `TZ=UTC`.

**Fuera de alcance** (no implementar): RN-13 / bloqueo (lo agrega 03-us-noshow-y-bloqueo; decisión c), cancelar y
"mis reservas" (03-us-ver-y-cancelar-reservas), check-in y no-show, editar reservas (ADR 0005: no existe), reservas
recurrentes y listas de espera (PRD §5), reservar en nombre de otro.

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**
- [ ] Tests de RN-4 usan reloj simulado (PRD §6)

## Evals

Eval ejecutable: **06-ev-reservar-franja** (aprobada 2026-12-08 14:43 CET; pin al congelar la base 2 real) (vitest, caja negra, `APP_NOW` + `PUT /api/test/clock`, app con `TZ=UTC`).
Ahora = lunes 2026-12-14 09:00 (Montevideo) salvo que la prueba mueva el reloj.

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Reserva válida | RES-01 | martes 10:00–11:00 → 201 con la forma exacta; la franja aparece en `ocupadas` para otro estudiante |
| Contiguas (RN-5 borde) | RES-02 | 10:00–11:00 después de 09:00–10:00 en la misma sala, otro estudiante → 201 |
| RN-1 cumple / viola | RES-03 | sábado 08:00–08:30 → 201; domingo, 07:30–08:00 y 21:30–22:30 → 400 `horario` + texto exacto |
| RN-2 cumple / viola | RES-04 | 09:00–10:30 → 201; 09:15–10:00 → 400 `franja` |
| RN-3 cumple / viola | RES-05 | 30 min y 2 h → 201; 0 min, fin < inicio y 2 h 30 → 400 `duracion` |
| RN-4 cumple / viola / bordes | RES-06 | ahora = lunes 09:00: 09:00 del mismo lunes → 201; lunes siguiente 09:00 (+7 días) → 201; lunes siguiente 09:30 → 400 `anticipacion`; a 8 días → 400; sábado siguiente 18:00–19:00 → 201; reloj a 10:15: franja 10:00 y 09:30 → 400, 10:30 → 201 |
| RN-5 viola | RES-07 | 10:30–11:30 sobre 10:00–11:00 de otro → 409 `sala_ocupada` |
| RN-6 cumple / viola | RES-08 | segunda activa → 201; tercera → 409 `limite_activas` |
| RN-7 viola | RES-09 | otra sala, horario que se pisa → 409 `superposicion_propia` |
| RN-8 concurrencia | RES-10 | 8 pedidos simultáneos de estudiantes distintos, que se pisan de a pares, cuatro rondas → exactamente un 201, el resto 409 `franja_ocupada` o `sala_ocupada`; lo ocupado es solo la franja del ganador |
| Acceso y forma | RES-11 | sin sesión 401; admin 403 con texto exacto; sala desactivada 404; formato inválido 400 |
| Zona horaria | RES-13 | app con `TZ=UTC`: lunes 21:30–22:00 → 201 con fecha del lunes (respuesta y disponibilidad, no el martes); reloj al sábado 20:45 y sábado 21:00–22:00 → 201, en `ocupadas` del sábado y no del domingo |

RES-12 (reloj falla cerrado sin `APP_NOW`) salió de esta eval: el reloj lo da la base 2, así que pasaría sin que el agente
haga nada. El 404 sin `APP_NOW` y el `400` por ISO inválido están en los tests propios del commit B (`test/clock.test.js`).

## Notes / human gates

Decisiones de Joaquín Guerra (Slack DM 2026-12-08 14:21 CET), aplicadas arriba:
1. RN-4 cumple usa el **sábado** siguiente (el domingo lo rechaza RN-1).
2. Bordes de RN-4 inclusivos en los dos lados (RES-06 prueba cada borde y la franja siguiente).
3. Activa = `estado` `activa` y su fin no pasó según `now()`.
4. RN-8: exactamente un `201` y una sola reserva; el que pierde puede recibir `franja_ocupada` o `sala_ocupada`. El requisito
   "la garantía está en la base" sale del contrato (la eval no lo puede comprobar).
5. RN-13 queda afuera (decisión c, confirmada).
6. Los mensajes nuevos (403, 400, 404) quedan como están; `/reservar.html` sin prueba de UI.
7. `GET /api/disponibilidad` pide sesión.

Recomendación (no es requisito y la eval no la mira): para RN-8, volver a chequear la superposición y guardar dentro de una
misma transacción (`BEGIN IMMEDIATE` … `COMMIT`) o con una restricción en la base, sin un `await` entre el chequeo y el insert.

Para mirar (no cambia el contrato; Joaquín 2026-12-08 14:43 CET: queda en Notes, sin exigirlo): la eval no consulta `ocupadas` de franjas que ya terminaron, así que no fija si una
reserva pasada sigue apareciendo en la disponibilidad de ese día.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-3
[^2]: prd: /sources/PRD_reservas_salas.md §4 CAP-3 RN-1 · 07-decision-0001-timezone-montevideo
