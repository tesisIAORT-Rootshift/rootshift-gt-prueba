# Ground Truth — Reservas de salas de estudio (borrador)

**Estado:** draft · **Owner:** Joaquín Guerra · **Actualizado:** 2026-11-06

Este es un **Ground Truth (GT) en borrador** armado a partir del PRD de ejemplo
`sources/PRD_reservas_salas.md` (Reservas de salas de estudio — Definición de producto, v1, noviembre 2026).
No está aprobado: sirve para revisar, ajustar y recién después instalarlo en un workspace Rootshift.

## Cómo mapea el PRD al GT

| Parte del GT | Contenido | Origen en el PRD |
|---|---|---|
| `01-project-context/` | Metas, usuarios, fuera de alcance, restricciones, métricas, preguntas abiertas | §§1–3, 5, 6 |
| `02-domain-model/vocabulary.md` | Glosario + entidades | §7 + entidades implícitas |
| `02-domain-model/business-rules.md` | RN-1 … RN-14 | CAP-3, CAP-4, CAP-6 |
| `03-capability-specs/` | CAP-1 … CAP-6 + user stories | §4 |
| `07-decision-log/` | Derivadas y preguntas abiertas | RN-1 + huecos del PRD |
| `sources/` | Copia del PRD | — |

### Capacidades y códigos

| Código | Capacidad | Stories |
|---|---|---|
| **CUENTA** | Cuenta y acceso | registro, login/logout |
| **SALAS** | Catálogo de salas | admin gestionar, filtrar |
| **RESERVA** | Reservar una sala (core) | reservar franja (RN-1…RN-8) |
| **MISRES** | Mis reservas y cancelación | ver y cancelar (RN-9, RN-10) |
| **AGENDA** | Agenda admin | agenda y cancelación admin |
| **CHECKIN** | Check-in y no-shows | check-in (RN-11), no-show y bloqueo (RN-12…RN-14) |

## Próximos pasos

1. **Revisar** este borrador (especialmente escenarios de RESERVA y las preguntas en `07-decision-log/_open-questions.md`).
2. **Aprobar** los artefactos que estén bien (solo humanos ponen `status: approved`).
3. Dejar el PRD (u otras fuentes) en `sources/` — ya está la copia.
4. En el workspace Rootshift: `node rootshift/delivery-system/install.mjs joaquin-reservas-gt --gt-home [--external]` y seguir el onboarding (`begin`).

Nada de acá está listo para build de producción hasta que pase a `approved`.
