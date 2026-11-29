# Reportes de las evals ejecutables

Un archivo por corrida, escrito por `ground-truth/06-eval-suite/vitest/run-eval.mjs` (el `exec` de 06-ev-registro y
06-ev-filtrar-salas):

    <eval-id>/<AAAAMMDDTHHMMSSZ>-<commit app>[-dirty].json          resumen: pasaron / fallaron, cuáles fallaron y por qué
    <eval-id>/<AAAAMMDDTHHMMSSZ>-<commit app>[-dirty].vitest.json   reporte JSON crudo de vitest
    index.jsonl                                                     una línea por corrida (para contar rápido)

Hora en UTC. Formato detallado en `ground-truth/06-eval-suite/vitest/README.md`.
