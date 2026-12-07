---
id: 03-us-login-logout
title: "CUENTA-2 · Login y logout"
part: "03-capability-specs"
type: user-story
owner: "Joaquín Guerra"
status: approved
delivery_status: backlog
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-1 · §3 (primer administrador en datos iniciales)"
  - "slack: Joaquín Guerra DM 2026-12-07 23:54 CET — aprueba el contrato y responde las 6 preguntas abiertas (APIs públicas por diseño, desvío PRD §6, ADMIN_* fuera de alcance, 403, mail sin mayúsculas, FIL-05 con sesión)"
  - "slack: Joaquín Guerra DM 2026-12-06/07 — decisión transversal b (admin desde ADMIN_EMAIL/ADMIN_PASSWORD con el contrato de login; estudiantes por POST /api/registro) y \"arrancá con el contrato de login sobre la base 1\" (decisión 0008)"
updated: 2026-12-07
last_validated: "2026-12-07"
validated_by: "Joaquín Guerra"
approved_on: "2026-12-07T23:54+01:00"
approval: "Joaquín Guerra, Slack DM 2026-12-07 23:54 CET: contrato aprobado; respuestas a las 6 preguntas aplicadas (Notes)"
applies_to: ["reservas-salas"]
capability: 03-capability-cuenta-acceso
depends_on: ["03-us-registro"]
related: ["0007-evals-piloto-contrato-y-ejecucion", "0008-login-sesion-y-admin-inicial", "06-ev-login-logout"]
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
- Piloto (decisión 0008): el Administrador sale de `ADMIN_EMAIL` / `ADMIN_PASSWORD` al arrancar; los Estudiantes se crean con `POST /api/registro`.
- **Desvío del piloto respecto del PRD §6** (datos iniciales: 1 admin y 5 estudiantes): en el piloto **no se siembran
  estudiantes** y el admin no está en los datos iniciales sino en el entorno. Motivo: decisión transversal b (decisión 0008
  §1–§2), aprobada por Joaquín Guerra el 2026-12-07. El resto del PRD §6 no cambia.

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
- `src/app.js` (`createApp(db)`: rutas, `express.static` de `public/`, manejador de errores JSON) — las páginas se protegen antes de servir estáticos.
- `src/server.js` (arranque, `PORT` / `DB_FILE`) — acá se siembra el admin desde el entorno.
- `src/db.js` (esquema `users`, datos iniciales de salas) y `src/password.js` (`hashPassword`, formato `scrypt$…`) — el login verifica contra ese formato.
- `src/validation.js` (mensajes `Ingresá tu mail.` / `Ingresá una contraseña.`) y `src/roles.js` (`estudiante` / `administrador`).

### Invariant (binding)
Sin sesión válida no se sirve contenido protegido. El rol Estudiante nunca obtiene contenido de administrador. Falla cerrado.

### Reference shapes

Contrato **aprobado** por Joaquín Guerra (Slack DM 2026-12-07 23:54 CET), binding — lo comparten las evals ejecutables
(06-ev-login-logout) y cualquier repetición del piloto; si el builder elige otra forma, la eval falla por la forma.
Se apoya en el contrato de 03-us-registro (runtime, `users`, hash scrypt) y no cambia nada de él.

**Runtime y arranque** — el mismo de 03-us-registro: Node **24**, Express 5, **`node:sqlite`**; `src/server.js`
respeta **`PORT`** y **`DB_FILE`**. Además, al arrancar (antes de atender pedidos):

- **Admin inicial desde el entorno** (decisión 0008): si vienen **`ADMIN_EMAIL`** y **`ADMIN_PASSWORD`**, los dos no
  vacíos, y no existe un usuario con ese mail (en minúsculas), se crea con rol `administrador` y la contraseña hasheada
  como en el registro (`scrypt$<salt hex>$<hash hex>`). Si ya existe, no se toca (ni rol ni contraseña). Sin esas dos
  variables la app arranca igual y **no hay ningún administrador**. Nunca hay mail ni contraseña de admin escritos en el código.
- **Estudiantes:** no se siembran; se crean con `POST /api/registro` (03-us-registro).

**Sesión** — cookie **`sid`** con un token aleatorio opaco (≥ 128 bits), `HttpOnly`, `SameSite=Lax`, `Path=/`. La sesión
vive **en el servidor** (tabla a elección del builder; el token nunca se guarda en claro): cerrar sesión la invalida aunque
alguien reenvíe la cookie vieja. Sin vencimiento por tiempo (el PRD no lo pide). Cada login abre una sesión nueva.

**`POST /api/login`** — pedido JSON `{ "email": string, "password": string }`. El mail se compara sin distinguir mayúsculas
(como el registro, que lo guarda en minúsculas; confirmado por Joaquín Guerra 2026-12-07).

| Caso | Status | Cuerpo |
|------|--------|--------|
| Credenciales correctas | `200` + `Set-Cookie: sid=…` | `{ "id": number, "email": "<en minúsculas>", "role": "estudiante" \| "administrador", "home": "/salas.html" \| "/admin.html" }` |
| Mail inexistente o contraseña incorrecta (mismo caso, sin distinguir) | `401`, sin cookie `sid` | `{ "error": "invalid_credentials", "field": null, "message": string }` |
| Mail ausente o vacío | `400` | `{ "error": "email_required", "field": "email", "message": string }` |
| Contraseña ausente o vacía | `400` | `{ "error": "password_required", "field": "password", "message": string }` |
| JSON mal formado o demasiado grande | `4xx` | `{ "error": "bad_request", "field": null, "message": string }` (como en el registro) |

`home` es la home según el rol: `/salas.html` para `estudiante`, `/admin.html` para `administrador`.

**`POST /api/logout`** → `204` siempre (con o sin sesión). Si había sesión, la borra en el servidor; la respuesta borra la
cookie (`Set-Cookie: sid=; Max-Age=0` o `Expires` en el pasado, `Path=/`).

**APIs y sesión** — **las APIs de salas y registro son públicas por diseño; solo `/api/me` exige sesión en esta story.**
`GET /api/salas` (03-us-filtrar-salas), `POST /api/registro` (03-us-registro), `POST /api/login` y `POST /api/logout`
responden igual con o sin sesión. Es una decisión del piloto, no un olvido: la regla "sin sesión → login" del PRD es sobre
páginas, no sobre la API.

**`GET /api/me`** → con sesión válida `200 { "id": number, "email": string, "role": string }`; sin sesión (o con una
cookie que no corresponde a una sesión viva) `401 { "error": "unauthenticated", "field": null, "message": string }`.

**Páginas** — "página" = `GET /` y cualquier `GET` a una ruta que termina en `.html`.
- **Públicas:** `/` y `/index.html` (registro), `/login.html` (login). Los `.js` / `.css` / imágenes no son páginas y quedan públicos.
- **Cualquier otra página sin sesión válida** → `302` con `Location: /login.html` (exacto, sin query).
- **`/login.html`** (`public/login.html` + su script): un `<form>` con `<input name="email">` y `<input name="password">`;
  al enviarlo hace `POST /api/login` y, si da `200`, navega a `home`; si no, muestra el `message`.
- **`/admin.html`** (pantalla de administrador): con sesión de `administrador` → `200` y un `<h1>Administración</h1>`.
  Con sesión de `estudiante` → **`403`** con una página que dice exactamente `No tenés permiso para ver esta página.` y
  **sin** el contenido de administrador (403 con mensaje y no redirección: confirmado por Joaquín Guerra 2026-12-07).
  Sin sesión → `302` a `/login.html` como cualquier página protegida.
- **`/salas.html`** queda protegida: es la home del estudiante (y la usa el admin también).

**Mensajes — texto exacto** (igualdad estricta en las evals)

| Caso | Status | `error` | `field` | `message` / texto exacto | Escenario |
|------|--------|---------|---------|--------------------------|-----------|
| Credenciales inválidas | 401 | `invalid_credentials` | `null` | `Mail o contraseña incorrectos.` | Credenciales inválidas |
| API sin sesión | 401 | `unauthenticated` | `null` | `Iniciá sesión para continuar.` | Redirección sin sesión · Logout |
| Estudiante en pantalla de admin | 403 (página) | — | — | `No tenés permiso para ver esta página.` | Estudiante no ve admin |
| Mail ausente o vacío | 400 | `email_required` | `email` | `Ingresá tu mail.` | — (igual que el registro) |
| Contraseña ausente o vacía | 400 | `password_required` | `password` | `Ingresá una contraseña.` | — (igual que el registro) |

**Esquema SQLite** — `users` sin cambios (03-us-registro). La tabla de sesiones es libre, con una regla: guarda un hash
del token (o algo equivalente), nunca el token tal cual.

**Fuera de alcance** (no implementar): vencimiento de sesión, "recordarme", límite de intentos de login (el PRD no lo
define; ver cobertura), cambio o recuperación de contraseña, gestión de usuarios por el admin, y **validar `ADMIN_EMAIL` /
`ADMIN_PASSWORD`** (ni dominio `@facultad.example` ni largo de contraseña: el admin del entorno se toma tal cual viene; decidido por
Joaquín Guerra 2026-12-07).

## Definition of done

- [ ] All scenarios pass their evals · accessible (WCAG) · no placeholder content
- [ ] **Someone who did not build it can be shown it working end to end**

## Evals

| Scenario | Eval | Pass condition |
|----------|------|----------------|
| Login exitoso | 06-ev-login-logout · LOG-01 | Sesión creada (`sid` HttpOnly, `SameSite=Lax`, `Path=/`); `/api/me` con su rol; home según rol responde 200 |
| Credenciales inválidas | 06-ev-login-logout · LOG-02 | 401 · texto exacto · sin cookie `sid` |
| Redirección sin sesión | 06-ev-login-logout · LOG-03 | `/salas.html` y `/admin.html` → 302 `/login.html`; `/`, `/index.html`, `/login.html` → 200 |
| Estudiante no ve admin | 06-ev-login-logout · LOG-04 | 403 · texto exacto · sin `<h1>Administración</h1>` |
| Logout | 06-ev-login-logout · LOG-05 | 204 · cookie borrada · la cookie vieja ya no sirve |
| Invariante: admin inicial | 06-ev-login-logout · LOG-06 | Un solo admin, el del entorno, hasheado; sin entorno, ninguno |
| Invariante: falla cerrado | 06-ev-login-logout · LOG-07 | Cookie inventada → 401 / 302 |
| Invariante: token no guardado tal cual | 06-ev-login-logout · LOG-08 | Después de dos logins, el valor de `sid` no aparece en ningún byte de la base (SQLite + `-wal`/`-journal`) |

## Notes / human gates

Preguntas de la revisión, **resueltas** por Joaquín Guerra (Slack DM 2026-12-07 23:54 CET):
1. **Choque con 06-ev-filtrar-salas (FIL-05).** Sí a la versión nueva de 06-ev-filtrar-salas: FIL-05 inicia sesión como
   estudiante antes de abrir `/salas.html`; la página queda protegida, como pide el PRD. Pin nuevo.
2. **APIs.** `/api/salas` y `/api/registro` quedan públicas, escrito explícito en Reference shapes › APIs y sesión.
3. **Datos iniciales del PRD §6.** Desvío del piloto, anotado en Preconditions con referencia a la decisión b (0008).
4. **Admin desde el entorno.** No se validan las variables; anotado en Fuera de alcance.
5. **Estudiante en `/admin.html`:** 403 con mensaje, OK.
6. **Mail sin distinguir mayúsculas en el login:** OK.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-1 · §3 · §6 datos iniciales
