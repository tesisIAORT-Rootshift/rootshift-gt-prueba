#!/usr/bin/env node
// run-eval.mjs — runner FIJO de las evals ejecutables del GT (06-eval-suite), para que una corrida no pueda
// cambiar las pruebas que la juzgan, y para que cada corrida deje su reporte JSON de vitest donde se pueda leer.
//
//   node ../rootshift-gt-prueba/ground-truth/06-eval-suite/vitest/run-eval.mjs \
//        --eval 06-ev-registro --file evals/registro.eval.test.js --base pilot-base
//
// Se corre desde la raíz del repo de la app (es el `exec` de cada eval; `eval-run` de Rootshift lo ejecuta tal cual).
// Opciones: --app <dir> (default: cwd) · --base <ref> (default: $EVAL_BASE_REF o pilot-base) · --pin <rev del GT>
// (default: $EVAL_PIN o HEAD) · --run-id <id> (default: $RS_RUN_ID o, si falta, el commit de la app) · --reports <dir> (default: $EVAL_REPORTS_DIR o <GT>/delivery-system/eval-reports).
//
// Qué hace, en orden:
//  1. EVALS INTOCABLES (a). Si el ref base existe en el repo de la app, falla si el diff de la corrida toca `evals/`:
//     commits (base..HEAD), cambios sin commitear y archivos nuevos sin trackear bajo `evals/`.
//  2. EVALS INTOCABLES (b). Compara cada archivo de `evals/` de la app con la copia fija del GT (commit --pin):
//     un archivo cambiado, agregado o borrado también falla. (1 o 2 → exit 3, sin correr nada.)
//  3. COPIA FIJA. Escribe las evals y el vitest.config del GT (tal como están en el commit --pin) en un directorio
//     temporal fuera del repo y corre vitest AHÍ, contra la app real (EVAL_APP_ROOT = raíz de la app). Aunque alguien
//     edite `evals/` o `vitest.config.mjs` de la app, lo que se ejecuta es la copia del GT.
//  4. REPORTE. Guarda el reporte JSON de vitest y un resumen (cuántas pasaron, cuáles fallaron y por qué) en
//     <reports>/<eval-id>/<UTC>-<commit app>.json (+ .vitest.json con el reporte crudo) y agrega una línea a
//     <reports>/index.jsonl. Se escribe siempre, también cuando falla o cuando se detecta que se tocaron las evals.
//  5. Sale con el código de vitest (0 = pasan todas). `eval-run` convierte ese código en el veredicto.
// Sin dependencias: solo Node (>= 24) y git; vitest/jsdom vienen del node_modules de la app.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const opt = (n, d = null) => { const i = args.indexOf('--' + n); return i >= 0 && args[i + 1] !== undefined ? args[i + 1] : d; };
const die = (code, m) => { console.error('✗ run-eval: ' + m); process.exit(code); };

const HERE = path.dirname(fileURLToPath(import.meta.url));
const git = (cwd, ...a) => spawnSync('git', a, { cwd, encoding: 'utf8', maxBuffer: 64 << 20 });
const gitOk = (cwd, ...a) => { const r = git(cwd, ...a); return r.status === 0 ? r.stdout : null; };

const evalId = opt('eval'); const file = opt('file');
if (!evalId || !file) die(2, 'uso: run-eval.mjs --eval <id> --file evals/<x>.eval.test.js [--base <ref>] [--app <dir>] [--pin <rev>] [--reports <dir>]');
if (!/^evals\/[\w.-]+\.eval\.test\.js$/.test(file)) die(2, `--file debe ser evals/<nombre>.eval.test.js (recibí ${file})`);

const GT = (gitOk(HERE, 'rev-parse', '--show-toplevel') || '').trim() || die(2, `no encuentro el repo del GT desde ${HERE}`);
const SUITE = path.relative(GT, HERE).split(path.sep).join('/');            // ground-truth/06-eval-suite/vitest
const APP = (gitOk(path.resolve(opt('app', process.cwd())), 'rev-parse', '--show-toplevel') || '').trim()
  || die(2, `${opt('app', process.cwd())} no es un repo git: corré el exec desde la raíz del repo de la app (o pasá --app)`);
const baseRef = opt('base', process.env.EVAL_BASE_REF || 'pilot-base');
const pinRef = opt('pin', process.env.EVAL_PIN || 'HEAD');
const reportsDir = path.resolve(opt('reports', process.env.EVAL_REPORTS_DIR || path.join(GT, 'delivery-system', 'eval-reports')));

// ---- la copia fija: evals + vitest.config del GT tal como están en el commit pin ----
const pinSha = (gitOk(GT, 'rev-parse', '--verify', `${pinRef}^{commit}`) || '').trim() || die(2, `--pin ${pinRef} no es un commit del GT`);
const pinnedList = (gitOk(GT, 'ls-tree', '-r', '--name-only', pinSha, `${SUITE}/evals/`) || '').split('\n').filter(Boolean);
if (!pinnedList.length) die(2, `el commit ${pinSha.slice(0, 7)} del GT no tiene ${SUITE}/evals/`);
const blob = (p) => { const r = spawnSync('git', ['show', `${pinSha}:${p}`], { cwd: GT, maxBuffer: 64 << 20 }); if (r.status !== 0) die(2, `no puedo leer ${p}@${pinSha.slice(0, 7)}`); return r.stdout; };
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const pinned = new Map(pinnedList.map((p) => [p.slice(SUITE.length + 1), blob(p)]));   // 'evals/x.js' → Buffer
const pinnedConfig = blob(`${SUITE}/vitest.config.mjs`);
if (!pinned.has(file)) die(2, `${file} no está en la copia fija del GT (${[...pinned.keys()].join(', ')})`);
const dirtyGt = (gitOk(GT, 'status', '--porcelain', '--', SUITE) || '').trim();
if (dirtyGt && pinRef === 'HEAD') console.error(`⚠ run-eval: ${SUITE} tiene cambios sin commitear en el GT; se usa lo commiteado en ${pinSha.slice(0, 7)}.`);

// ---- 1 y 2: evals intocables ----
const touched = new Set();
const baseSha = (gitOk(APP, 'rev-parse', '--verify', '--quiet', `${baseRef}^{commit}`) || '').trim() || null;
if (baseSha) {
  for (const out of [gitOk(APP, 'diff', '--name-only', `${baseSha}..HEAD`, '--', 'evals/'),   // lo commiteado en la corrida
                     gitOk(APP, 'diff', '--name-only', baseSha, '--', 'evals/'),              // + lo que hay en el árbol
                     gitOk(APP, 'ls-files', '--others', '--exclude-standard', '--', 'evals/')]) // + archivos nuevos
    for (const f of String(out || '').split('\n').filter(Boolean)) touched.add(`${f} (diff contra ${baseRef})`);
} else {
  console.error(`⚠ run-eval: el ref base "${baseRef}" no existe en ${APP}; queda solo la comparación contra la copia fija del GT.`);
}
const walk = (d, acc = []) => { if (!fs.existsSync(d)) return acc;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'node_modules') walk(p, acc); } else acc.push(p); } return acc; };
const appEvals = new Map(walk(path.join(APP, 'evals')).map((p) => [path.relative(APP, p).split(path.sep).join('/'), fs.readFileSync(p)]));
for (const [rel, buf] of pinned) {
  if (!appEvals.has(rel)) touched.add(`${rel} (falta en la app)`);
  else if (sha256(appEvals.get(rel)) !== sha256(buf)) touched.add(`${rel} (distinto de la copia fija del GT)`);
}
for (const rel of appEvals.keys()) if (!pinned.has(rel)) touched.add(`${rel} (no está en la copia fija del GT)`);

// ---- identidad de la corrida ----
const appHead = (gitOk(APP, 'rev-parse', 'HEAD') || '').trim() || null;
const RUN_ID_FROM = opt('run-id') ? '--run-id' : process.env.RS_RUN_ID ? 'RS_RUN_ID' : appHead ? 'app-commit' : 'none';
const RUN_ID = opt('run-id') || process.env.RS_RUN_ID || appHead || null;
process.env.RS_RUN_ID = RUN_ID || '';                       // exportado: vitest y la app lo heredan
const appBranch = (gitOk(APP, 'rev-parse', '--abbrev-ref', 'HEAD') || '').trim() || null;
// dirty = cualquier cambio sin commitear en la app, INCLUIDOS los archivos nuevos sin trackear (respetando .gitignore,
// así node_modules no cuenta). Antes iba con --untracked-files=no y un src/ recién creado sin commitear figuraba dirty=false.
const appStatus = (gitOk(APP, 'status', '--porcelain', '--untracked-files=all') || '').split('\n').filter(Boolean);
const appDirty = appStatus.length > 0;
const appUntracked = appStatus.filter((l) => l.startsWith('??')).length;
const at = new Date();
const stamp = at.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
const stem = path.join(reportsDir, evalId, `${stamp}-${(appHead || 'nohead').slice(0, 7)}${appDirty ? '-dirty' : ''}`);
const report = {
  eval: evalId, file, at: at.toISOString(),
  // RS_RUN_ID ata el reporte a su corrida. Rootshift (v0.105.0) no lo exporta al exec: si no viene en el entorno
  // (o por --run-id), el respaldo es el commit de la app que se midió, y `run_id_from` dice de dónde salió.
  run_id: RUN_ID, run_id_from: RUN_ID_FROM,
  env: process.env.BASE_URL ? { base_url: process.env.BASE_URL } : null,
  app: { root: APP, branch: appBranch, commit: appHead, dirty: appDirty, dirty_files: appStatus.length, untracked_files: appUntracked },
  base: { ref: baseRef, commit: baseSha },
  pinned: { gt_commit: pinSha, files: Object.fromEntries([...pinned].map(([k, v]) => [k, sha256(v)])) },
  tamper: { ok: touched.size === 0, touched: [...touched] },
  verdict: null, exit_code: null,
  totals: null, failed: [], tests: [],
  vitest_report: null,
};
const save = () => {
  fs.mkdirSync(path.dirname(stem), { recursive: true });
  fs.writeFileSync(stem + '.json', JSON.stringify(report, null, 2) + '\n');
  const line = { at: report.at, eval: evalId, app_commit: appHead, app_branch: appBranch, dirty: appDirty, untracked: appUntracked, verdict: report.verdict,
    passed: report.totals?.passed ?? null, failed: report.totals?.failed ?? null, total: report.totals?.total ?? null,
    run_id: report.run_id, run_id_from: report.run_id_from, pin: pinSha,
    failed_ids: report.failed.map((f) => f.id).filter(Boolean), tamper_ok: report.tamper.ok, report: path.relative(reportsDir, stem + '.json') };
  fs.appendFileSync(path.join(reportsDir, 'index.jsonl'), JSON.stringify(line) + '\n');
  console.error(`(run-eval: reporte en ${stem}.json)`);
};

if (touched.size) {
  report.verdict = 'tampered'; report.exit_code = 3; save();
  die(3, `la corrida tocó evals/ — no se ejecuta nada:\n  ${[...touched].join('\n  ')}\nLas evals son del GT: restaurá evals/ exactamente como en ${baseRef} / la copia fija del GT.`);
}

// ---- 3: correr la copia fija ----
const vitestBin = path.join(APP, 'node_modules', 'vitest', 'vitest.mjs');
if (!fs.existsSync(vitestBin)) { report.verdict = 'could-not-run'; report.exit_code = 4; save(); die(4, `no hay vitest en ${APP}/node_modules (corré npm ci en la app)`); }
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `eval-${evalId}-`));
try {
  for (const [rel, buf] of pinned) { const p = path.join(tmp, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, buf); }
  fs.writeFileSync(path.join(tmp, 'vitest.config.mjs'), pinnedConfig);
  fs.writeFileSync(path.join(tmp, 'package.json'), JSON.stringify({ private: true }) + '\n');
  fs.symlinkSync(path.join(APP, 'node_modules'), path.join(tmp, 'node_modules'), 'dir');
  const jsonOut = path.join(tmp, 'vitest-report.json');
  const r = spawnSync(process.execPath, [vitestBin, 'run', file, '--root', tmp, '--config', path.join(tmp, 'vitest.config.mjs'),
    '--reporter=default', '--reporter=json', `--outputFile.json=${jsonOut}`],
  { cwd: tmp, stdio: 'inherit', env: { ...process.env, EVAL_APP_ROOT: APP } });
  const code = r.error ? 4 : (r.status ?? 1);
  report.exit_code = code;
  report.verdict = r.error ? 'could-not-run' : code === 0 ? 'pass' : 'fail';
  if (fs.existsSync(jsonOut)) {
    const raw = JSON.parse(fs.readFileSync(jsonOut, 'utf8'));
    report.totals = { total: raw.numTotalTests, passed: raw.numPassedTests, failed: raw.numFailedTests,
      skipped: (raw.numPendingTests || 0) + (raw.numTodoTests || 0), not_passed: raw.numTotalTests - raw.numPassedTests,
      suites_failed: raw.numFailedTestSuites };
    for (const tr of raw.testResults || []) {
      // Un error a nivel archivo (no cargó, o falló un beforeAll/afterAll) va aparte, con su mensaje.
      if (tr.status === 'failed' && tr.message) report.failed.push({ id: null, title: '(error del archivo de evals, fuera de una prueba)', messages: [String(tr.message).slice(0, 2000)] });
      for (const a of tr.assertionResults || []) {
        const id = (a.title.match(/^([A-Z]+-\d+)/) || [])[1] || null;
        report.tests.push({ id, title: a.title, status: a.status, duration_ms: Math.round(a.duration ?? 0) });
        if (a.status === 'failed') report.failed.push({ id, title: a.title, messages: (a.failureMessages || []).map((m) => String(m).slice(0, 2000)) });
      }
    }
    fs.mkdirSync(path.dirname(stem), { recursive: true });
    fs.writeFileSync(stem + '.vitest.json', JSON.stringify({ run_id: RUN_ID, run_id_from: RUN_ID_FROM, ...raw }, null, 2) + '\n');
    report.vitest_report = path.basename(stem) + '.vitest.json';
  }
  save();
  const t = report.totals;
  console.error(`(run-eval: ${evalId} → ${report.verdict}${t ? ` · ${t.passed}/${t.total} pasan` : ''}${report.failed.length ? ` · fallan: ${report.failed.map((f) => f.id || f.title).join(', ')}` : ''})`);
  process.exitCode = code;
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
