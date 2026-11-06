---
id: 02-vocabulary
title: "Vocabulario — Reservas de salas"
part: "02-domain-model"
type: vocabulary
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §7 Glosario + entidades de §4"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
related:
  - "02-business-rules"
  - "01-index"
tags: []
---

# Vocabulario — Reservas de salas

## Términos (glosario PRD §7)

- **Franja** — bloque de 30 minutos que empieza en :00 o :30.[^1]
- **Reserva activa** — reserva cuyo inicio todavía no llegó y que no fue cancelada.[^1]
- **En curso** — reserva con check-in hecho cuyo horario todavía no terminó.[^1]
- **Completada** — reserva con check-in hecho cuyo horario ya terminó.[^1]
- **No-show** — reserva en la que nadie hizo check-in dentro de la ventana de RN-11.[^1]

## Entidades y conceptos (del PRD §4)

- **Sala** — espacio de estudio grupal con nombre único, capacidad (2–12 personas) y equipamiento
  (pizarra, pantalla, ambos o ninguno). Puede estar activa o desactivada.[^2]
- **Usuario** — cuenta con mail y contraseña; rol único: Estudiante o Administrador.[^3]
- **Reserva** — ocupación de una sala por un estudiante entre una hora de inicio y una de fin,
  con estado: activa, en curso, completada, cancelada por el estudiante, cancelada por bedelía o no-show.[^4]
- **Agenda (día)** — vista del administrador: todas las salas, todas las reservas del día y quién reservó.[^5]
- **Check-in** — confirmación del estudiante de que está usando la sala, dentro de la ventana de RN-11.[^6]
- **Bloqueo** — restricción temporal (7 días) que impide crear reservas nuevas a un estudiante
  con 3 no-shows en los últimos 30 días corridos (RN-13).[^6]
- **Dominio de mail permitido** — `@facultad.example` (único dominio aceptado en el registro).[^3]

## Estados de una reserva

| Estado | Significado |
|--------|-------------|
| activa | Inicio aún no llegó; no cancelada |
| en curso | Check-in hecho; horario no terminó |
| completada | Check-in hecho; horario terminó |
| cancelada por el estudiante | Cancelada por el dueño (RN-9) |
| cancelada por bedelía | Cancelada por admin con motivo |
| no-show | Sin check-in en la ventana RN-11 |

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §7 Glosario
[^2]: prd: /sources/PRD_reservas_salas.md §4 CAP-2 Catálogo de salas
[^3]: prd: /sources/PRD_reservas_salas.md §4 CAP-1 Cuenta y acceso · §3 Usuarios
[^4]: prd: /sources/PRD_reservas_salas.md §4 CAP-3 · CAP-4
[^5]: prd: /sources/PRD_reservas_salas.md §4 CAP-5
[^6]: prd: /sources/PRD_reservas_salas.md §4 CAP-6
