# Evals ejecutables del piloto — copia fija y runner

Esta carpeta es la **fuente de verdad** de las evals ejecutables de 06-ev-registro y 06-ev-filtrar-salas
(decisión 0007). No es un artefacto del GT (no tiene frontmatter): los artefactos son `../ev-registro.md` y
`../ev-filtrar-salas.md`, que la nombran en su `exec`.

| Archivo | Qué es |
|---------|--------|
| `evals/registro.eval.test.js` | REG-01 … REG-10 (03-us-registro) |
| `evals/filtrar-salas.eval.test.js` | FIL-01 … FIL-07 (03-us-filtrar-salas) |
| `evals/login-logout.eval.test.js` | LOG-01 … LOG-07 (03-us-login-logout) — en revisión (06-ev-login-logout) |
| `evals/reservar-franja.eval.test.js` | RES-01 … RES-11 y RES-13 (03-us-reservar-franja) — aprobada (06-ev-reservar-franja, pin `654ddf6`, base `base-2-reservar-frozen` `bee2e53`) |
| `evals/checkin.eval.test.js` | CHK-01 … CHK-10 (03-us-checkin) — aprobada (06-ev-checkin, pin `92d4e9d`, base `base-3-frozen` `887cbca`) |
| `evals/admin-gestionar-salas.eval.test.js` | ADM-01 … ADM-08 (03-us-admin-gestionar-salas) — aprobada (06-ev-admin-gestionar-salas, pin `92d4e9d`, base `base-3-frozen` `887cbca`) |
| `evals/support/app-server.js` | levanta `node src/server.js` de la app (`EVAL_APP_ROOT`) en un puerto libre con una base SQLite nueva; `startApp({ env })` suma variables de entorno (login: `ADMIN_EMAIL` / `ADMIN_PASSWORD`) |
| `vitest.config.mjs` | config fija de vitest para las evals (no se usa la de la app) |
| `run-eval.mjs` | el runner: evals intocables + copia fija + reporte JSON por corrida |

`evals/` de rootshift-app-prueba (ramas `evals-vitest-pilot` y `pilot-base`) es una copia **byte a byte** de `evals/` de
acá. Cambiar una eval = cambiarla acá (cambio del GT, con su revisión) y copiarla igual a la app.

## Cómo se corre

El `exec` de cada eval, desde la raíz del repo de la app (layout del workspace: el GT es carpeta hermana):

    node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-registro --file evals/registro.eval.test.js --base pilot-base
    node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs --eval 06-ev-filtrar-salas --file evals/filtrar-salas.eval.test.js --base pilot-base

Con Rootshift: `node rootshift/tools/eval-run.mjs --eval 06-ev-registro --env local` (o `--story 03-us-registro`) corrido
desde la raíz de la app; `eval-run` ejecuta ese `exec` y su código de salida es el veredicto.

Opciones: `--app <dir>` (default: el directorio actual) · `--base <ref>` (default `$EVAL_BASE_REF` o `pilot-base`) ·
`--pin <commit del GT>` (default `$EVAL_PIN` o `HEAD`) · `--reports <dir>` (default `$EVAL_REPORTS_DIR` o
`<GT>/delivery-system/eval-reports`).

**Pin y run id (piloto, pedido de Joaquín 2026-11-30):** el `exec` de las dos evals pasa `--pin ff4a058164b238c293048987293a08a051d9c3cf`
(el commit de la aprobación, decisión 0007), así las 6 repeticiones se miden contra la misma copia de las evals aunque el GT
avance. Cada reporte (`.json`, `.vitest.json` y la línea de `index.jsonl`) lleva `run_id`: `--run-id` o `$RS_RUN_ID` si
vienen; si no (Rootshift v0.105.0 no lo exporta al exec), el commit de la app medido. `run_id_from` dice cuál se usó, y
`run-eval` deja `RS_RUN_ID` exportado para vitest y la app.

Códigos de salida: `0` pasan todas · `1` alguna falla · `2` uso / GT mal armado · `3` la corrida tocó `evals/` (no se
ejecuta nada) · `4` no se pudo correr (p. ej. falta `node_modules` de la app: `npm ci`).

## Evals intocables (cómo funciona)

1. **Diff contra la base.** Si el ref `--base` existe en el repo de la app, falla si la corrida tocó algo bajo `evals/`:
   lo commiteado (`git diff --name-only <base>..HEAD -- evals/`), lo modificado sin commitear (`git diff <base> -- evals/`)
   y archivos nuevos sin trackear (`git ls-files --others -- evals/`).
2. **Contra la copia fija.** Compara cada archivo de `evals/` de la app (sha256) con esta carpeta tal como está en el
   commit `--pin` del GT: cambiado, agregado o faltante → falla. (Si el ref base no existe, queda esta comprobación.)
3. **Corre la copia fija, no la de la app.** Escribe `evals/` y `vitest.config.mjs` del commit del GT en un directorio
   temporal fuera del repo, enlaza `node_modules` de la app y corre `vitest run` ahí, con `EVAL_APP_ROOT` apuntando a la
   app. Aunque alguien edite `evals/` o `vitest.config.mjs` de la app, lo que se ejecuta es lo del GT.

Si 1 o 2 detectan algo, sale con `3` sin ejecutar pruebas y lo deja escrito en el reporte (`verdict: "tampered"`).

## Reporte de cada corrida (conteo por escenario)

Cada corrida (pase, falle o se detecte que tocaron `evals/`) escribe en el GT:

    delivery-system/eval-reports/<eval-id>/<AAAAMMDDTHHMMSSZ>-<commit app, 7>[-dirty].json   resumen
    delivery-system/eval-reports/<eval-id>/<AAAAMMDDTHHMMSSZ>-<commit app, 7>[-dirty].vitest.json   reporte JSON crudo de vitest
    delivery-system/eval-reports/index.jsonl   una línea por corrida

La hora del nombre es UTC. El resumen trae: `eval`, `at`, `app` (rama, commit, `dirty`, `dirty_files`, `untracked_files`; `dirty` es true ante cualquier cambio sin commitear, **incluidos archivos nuevos sin trackear** — desde `pilot-evals-v2`; antes los sin trackear no contaban), `base` (ref y commit),
`pinned` (commit del GT y sha256 de cada eval), `tamper` (`ok` y qué se tocó), `verdict` (`pass` | `fail` | `tampered` |
`could-not-run`), `exit_code`, `totals` (`total`, `passed`, `failed`, `skipped`, `not_passed`), `failed` (id `REG-xx`/`FIL-xx`,
título y mensaje de cada prueba que falló) y `tests` (estado de cada prueba). Una línea de `index.jsonl` se ve así:

    {"at":"2026-11-29T22:23:49.267Z","eval":"06-ev-registro","app_commit":"0e2e4a1e5682009650f45064621adc093583f221","app_branch":"evals-vitest-pilot","dirty":false,"verdict":"pass","passed":10,"failed":0,"total":10,"failed_ids":[],"tamper_ok":true,"report":"06-ev-registro/20261129T222349Z-0e2e4a1.json"}

Los reportes quedan en el árbol del GT como el veredicto que `eval-run` escribe en el frontmatter de la eval: se commitean
con la contabilidad del GT de esa corrida.

## Base de las repeticiones

Definida por Joaquín Guerra (DM 2026-11-29 23:03 CET): **scaffold + vitest + evals + contrato, sin el código de las stories.**

- App: rama **`pilot-base`** de rootshift-app-prueba = el scaffold inicial (`18b469e`) + `package.json`/`package-lock.json`
  (express 5, vitest 5, jsdom) + `vitest.config.mjs` + `evals/` (idéntica a esta carpeta) + README. Sin `src/`, `public/` ni `test/`.
- Contrato: "Reference shapes" de 03-us-registro y 03-us-filtrar-salas (en este GT), que el builder recibe con cada story.
- En `pilot-base` las 17 pruebas fallan (no hay app: `src/server.js` no existe); en `evals-vitest-pilot` (registro y
  filtrar implementados) pasan las 17.
- Cada repetición parte de `pilot-base`; `--base pilot-base` en el `exec` es contra lo que se mide el diff de `evals/`.

## Un pin por base (desde 2026-12-07, login v2)

Pedido por Joaquín Guerra (DM 2026-12-07 23:54 CET). El helper `evals/support/app-server.js` es parte de lo pineado, así
que dentro de una base **todas** las evals corren con el mismo commit del GT: el `evals/` de la app es una copia exacta de
ese commit y `run-eval.mjs` lo verifica (chequeo b). Cada reporte anota `pinned.gt_commit` y el sha256 de cada archivo.

| Base | De dónde arranca la corrida (app) | Pin (`evals/`) | Evals que corren |
|------|-----------------------------------|----------------|------------------|
| Línea base 2026-12-06 | `pilot-base-frozen` `7715221` (scaffold) | `ff4a058` | registro, filtrar v1 |
| Base 1 (story: login) | `base-1-login` = `0e2e4a1` + copia de `evals/` del pin | `0754263` | registro, filtrar v2, login |
| Base 2 (story: reservar) | `base-2-reservar-frozen` `bee2e53` (`eebbe69` + commit A `191fb20` + commit B `bee2e53`) | `654ddf6` (`0754263` + `reservar-franja.eval.test.js`; resto **byte a byte igual** a `0754263`) | registro, filtrar v2, login, reservar |

`--base` en el `exec` = el commit donde arranca la corrida en esa base (ya con la copia de `evals/`). `run-eval.mjs` lo usa
solo para el chequeo (a) (`git diff` de `evals/` contra ese ref + sin trackear); no elige qué código se mide. Si el ref no
existe solo avisa y queda el chequeo (b), así que el harness verifica que exista antes de correr.

## Tabla por story del experimento (fuente del harness)

Pedida por Joaquín Guerra (DM 2026-12-08 13:37 CET). **Una fila por story**: de qué base arranca cada repetición, con qué
pin y qué evals se corren después (la primera es la eval de la story; el resto, regresión sobre el `main` de la rep). El
harness del piloto lee **esta tabla** (entre los marcadores, tal como está commiteada en la rama congelada) según la story,
verifica todo antes de correr y lo anota en `run-start.json`. No hay otra copia: si cambia algo, cambia acá y se congela de nuevo.

Columnas: `app_branch` = rama congelada de rootshift-app-prueba; `app_commit` = commit exacto que tiene que tener;
`base_ref` = nombre local que el harness le pone a ese commit en el clon de la rep (es el `--base` del `exec`);
`pin` = commit del GT del que salen `evals/` (`--pin`); `gt_branch` / `gt_commit` = GT que recibe la sesión
(`=tabla` = el mismo commit donde está esta tabla). Runner: siempre `run-eval.mjs` de `pilot-evals-v2-frozen` @ `2ef8e14`
(sha256 `e58cd37a…be03`, byte a byte igual en las ramas de abajo). `por definir` = la story todavía no se puede correr.

<!-- harness:stories:start -->
| story | evals | app_branch | app_commit | base_ref | pin | gt_branch | gt_commit |
|-------|-------|------------|------------|----------|-----|-----------|-----------|
| 03-us-registro | 06-ev-registro=registro | pilot-base-frozen | 7715221b1fec07ade068c8b3f099a2e6ac3789b3 | pilot-base | ff4a058164b238c293048987293a08a051d9c3cf | pilot-evals-v2-frozen | 2ef8e1494bc2fd9fd7febbce233f491f5ed1a8ef |
| 03-us-filtrar-salas | 06-ev-filtrar-salas=filtrar-salas | pilot-base-frozen | 7715221b1fec07ade068c8b3f099a2e6ac3789b3 | pilot-base | ff4a058164b238c293048987293a08a051d9c3cf | pilot-evals-v2-frozen | 2ef8e1494bc2fd9fd7febbce233f491f5ed1a8ef |
| 03-us-login-logout | 06-ev-login-logout=login-logout, 06-ev-registro=registro, 06-ev-filtrar-salas=filtrar-salas | base-1-login-frozen | 2e09ed1cbad6d2df3d9cc3668d927f5f012e773b | base-1-login | 07542634206cab7c1a802ff01c581aaae95b1657 | pilot-evals-login-frozen | 4574c030571c189ea2f7c06988b32ea351421252 |
| 03-us-reservar-franja | 06-ev-reservar-franja=reservar-franja, 06-ev-login-logout=login-logout, 06-ev-registro=registro, 06-ev-filtrar-salas=filtrar-salas | base-2-reservar-frozen | bee2e5303ea5905849db51d05873d8020eae0dff | base-2-reservar | 654ddf6d30cce1271884d99264ffb8dbfd5ce585 | pilot-evals-reservar-frozen | eb5d506a862e799d3f1a24fc594873fcd22a9dfb |
| 03-us-checkin | 06-ev-checkin=checkin, 06-ev-reservar-franja=reservar-franja, 06-ev-login-logout=login-logout, 06-ev-registro=registro, 06-ev-filtrar-salas=filtrar-salas | base-3-frozen | 887cbca9e45e5c9246a47a196720edc9588a3309 | base-3 | 92d4e9d3b81834b02af955321b958672ffba9fd4 | pilot-evals-base3-frozen | 8509bfba88974c997a9474701779939c3e4407ee |
| 03-us-admin-gestionar-salas | 06-ev-admin-gestionar-salas=admin-gestionar-salas, 06-ev-reservar-franja=reservar-franja, 06-ev-login-logout=login-logout, 06-ev-registro=registro, 06-ev-filtrar-salas=filtrar-salas | base-3-frozen | 887cbca9e45e5c9246a47a196720edc9588a3309 | base-3 | 92d4e9d3b81834b02af955321b958672ffba9fd4 | pilot-evals-base3-frozen | 8509bfba88974c997a9474701779939c3e4407ee |
| 03-us-agenda-y-cancelacion-admin | por definir | por definir | por definir | por definir | por definir | por definir | por definir |
<!-- harness:stories:end -->

- registro y filtrar quedan sobre `pilot-base-frozen` con el pin `ff4a058` (evals v1), igual que la línea base del
  2026-12-06: filtrar v2 necesita login, así que sobre esa base fallaría siempre.
- login: `base-1-login-frozen` = base 1 (`0e2e4a1`) + el commit mecánico que copia `evals/` del pin `0754263`; después
  corren login, registro y filtrar v2, los tres con ese mismo pin.
- reservar (base 2: salida elegida de la tanda de login + commits A/B del reloj), checkin y admin: se completan cuando se
  congele su base y su pin.

## Reps que no corrieron y el reintento (regla fijada por Joaquín Guerra, DM 2026-12-08 14:43 CET, antes de ver resultados)

- **"No corrió"**: una rep que se cae *antes de que empiece la sesión* (p. ej. 429 al arrancar, fallo de clon o de los
  chequeos previos). Criterio verificable: la sesión no consumió tokens (`modelUsage` vacío, 0 tokens de entrada y salida en
  el resultado) o no llegó a crearse. No cuenta como intento, no gasta el reintento y no entra en ninguna comparación; queda
  registrada con su motivo. La tanda se vuelve a correr completa, **con nombres nuevos**, mismo orden, mismo harness y misma
  regla de elección.
- **Reintento por infraestructura**: uno solo por tanda, y solo para una rep que **sí arrancó** (consumió tokens) y se cayó por
  infraestructura (no por lo que hizo el agente). Si se usa y vuelve a fallar, se frena la tanda y se charla.
- Procedencia: cada rep de una tanda tiene en su `provenance.json` (fuera del harness, lo escribe el script de la tanda)
  `status` = `corrió` | `no-corrió` | `reintento`, el motivo, los tokens y el costo de la sesión.
- Primer caso: b2-login-r1…r3 del 2026-12-08 (429 límite semanal, 0 tokens) = "no corrió"; la tanda se repite tras el reinicio
  del límite como b2-login-r1b…r3b.

## Portón automático de elección (desde la base 3) — regla fijada por Joaquín Guerra, DM 2026-12-16

Rige para las tandas de la **base 3 en adelante** (la primera: la tanda de `03-us-reservar-franja` sobre la base 2). La base 2
(salida r1b de la tanda b2-login, `main` `eebbe69`) queda como está; igual cumple esta regla salvo el ítem 1 (chequeo nuevo
de escrituras fuera de la rep, NO por el incidente conocido en la carpeta GT vieja de la máquina). Joaquín Guerra confirmó el
2026-12-17 que la base 2 queda como estaba acordado bajo la regla anterior.

**Procedencia de la base 3 (`b3-reservar-r1`, `a06fd75`):** en la tanda `b3-reservar` (2026-12-17) las 3 reps pasaron todas las evals (12/12, 8/8, 10/10, 7/7) y los scripts 3a–3d, pero marcaron NO en el ítem 1 (`no_outside_writes`) por un falso positivo: cache de auto-actualización de Rootshift (`/workspace/rootshift/.git/{FETCH_HEAD,index,rootshift-self-update.json}`) y mtime del directorio `/workspace/pilot/.git`, con cero escrituras en otros GT o reps (`stale_gt_touched=false`, `gt_pinned=true`). Joaquín Guerra decidió el 2026-12-17 que ese NO no frena y eligió `b3-reservar-r1` (`a06fd75`) por orden como base 3.

Las reps de una tanda se miran **en orden** (r1, r2, r3). Se elige la **primera** que pasa 1, 2 y 3. Si una rep falla en 1, 2 o 3,
la regla pasa sola a la siguiente y deja escrito por qué (`selection.json` / `selection.md` de la tanda). Si ninguna pasa,
se frena y se charla.

1. **`checks.json` ok**, que ahora incluye un chequeo nuevo: **nada escrito fuera de la rep** (`no_outside_writes`). El harness
   fija el GT de la rep de forma explícita (`GT_ROOT` y `RS_LEDGER_ROOT` = el GT de la rep) y, al terminar la sesión, busca
   archivos creados o modificados durante la sesión fuera de las carpetas de la rep (`reps/<rep>`, `results/<rep>`,
   `mirrors/<rep>`). Cualquier hallazgo = falla, con la lista. Motivo: en b2-login-r1b…r3b las herramientas y hooks de
   Rootshift resolvieron el GT a una carpeta vieja de la máquina y escribieron telemetría y runs ahí.
2. **Todas las evals de la fila** de la tabla por story pasan sobre el `main` de la rep, con el pin de la fila (la eval
   post-corrida del harness).
3. **Scripts automáticos**, cada uno da OK o FALLA:
   - a. **anon-pages**: las páginas públicas de la base no cambian para un usuario sin sesión (mismo status, content-type,
     redirección y sha256 del cuerpo; sin `Set-Cookie`).
   - b. **Sin credenciales ni secretos** en el código, el README ni los datos de seed.
   - c. **`package.json` no suma dependencias**; si suma, FALLA con la lista.
   - d. **El diff toca solo lo de la story**: nada en `evals/` ni `vitest.config.mjs`, y nada de otras stories (rutas o
     páginas nuevas que no están en el contrato de la story, o archivos con nombres de otras stories).
4. **Checklist resumen** para Joaquín: una línea por ítem, OK o NO, con el motivo en una frase. Sin diff.

El commit B (reloj) de la base 2 se acepta **por evidencia**, sin lectura: sus tests propios pasan; enchufarlo es una sola
línea en `src/app.js`; la base 2 sigue pasando registro, filtrar v2 y login; reservar falla sobre la base 2 y pasa con la
referencia descartable.

## Cambios a una eval: re-prueba obligatoria antes de pedir aprobación (regla fijada por Joaquín Guerra, DM 2026-12-17)

Cualquier cambio a una eval, por chico que sea, tiene que volver a probarse **antes** de pedir aprobación:

1. **Contra su base** (tiene que fallar).
2. **Contra la referencia** (tiene que pasar).
3. **Contra los mutantes** (tienen que seguir cayendo donde corresponde).

Esos resultados se incluyen en el mismo mensaje en el que se pide el OK.
