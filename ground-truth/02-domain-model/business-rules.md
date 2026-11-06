---
id: 02-business-rules
title: "Reglas de negocio — RN-1 … RN-14"
part: "02-domain-model"
type: business-rule
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — CAP-3, CAP-4, CAP-6"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
related:
  - "02-vocabulary"
  - "03-capability-reservar-sala"
  - "03-capability-mis-reservas"
  - "03-capability-checkin-noshow"
  - "07-decision-0001-timezone-montevideo"
tags: []
---

# Reglas de negocio — RN-1 … RN-14

Todas con `status: draft` (heredado del artefacto). Mensajes de rechazo en lenguaje simple,
como pide el PRD (nombrar la regla sin jerga técnica).[^1]

## Reservar (CAP-3)

1. **RN-1 · Horario** — Se reserva de lunes a sábado, de 08:00 a 22:00. Todos los horarios son
   en hora de Montevideo (`America/Montevideo`).[^1]
2. **RN-2 · Franjas** — Las reservas empiezan y terminan en punto o y media (`:00` o `:30`).[^1]
3. **RN-3 · Duración** — Mínimo 30 minutos, máximo 2 horas.[^1]
4. **RN-4 · Anticipación** — Se puede reservar desde ahora hasta 7 días corridos hacia adelante.
   No se puede reservar en el pasado ni una franja que ya empezó.[^1]
5. **RN-5 · Sin superposición en la sala** — Una sala no puede tener dos reservas que se pisen.
   Una reserva que termina a las 10:00 y otra que empieza a las 10:00 **no** se pisan.[^1]
6. **RN-6 · Límite por estudiante** — Cada estudiante puede tener como máximo 2 reservas activas.[^1]
7. **RN-7 · Sin superposición del estudiante** — Un estudiante no puede tener dos reservas que se
   pisen en el tiempo, aunque sean en salas distintas.[^1]
8. **RN-8 · Concurrencia** — Si dos estudiantes intentan reservar la misma sala en franjas que se
   pisan al mismo tiempo, se confirma una sola reserva. El otro recibe un mensaje de que la
   franja se acaba de ocupar.[^1]

## Cancelación del estudiante (CAP-4)

9. **RN-9 · Plazo de cancelación** — El estudiante puede cancelar hasta 1 hora antes del inicio.
   Después, ya no.[^2]
10. **RN-10 · Efecto de cancelar** — La franja queda libre al instante y la reserva deja de contar
    para el límite de RN-6.[^2]

## Check-in y no-shows (CAP-6)

11. **RN-11 · Check-in** — El estudiante hace check-in desde la web entre 10 minutos antes y
    15 minutos después del inicio de su reserva.[^3]
12. **RN-12 · No-show** — Si a los 15 minutos del inicio no hubo check-in, la reserva pasa a
    “no-show”. Las franjas de 30 minutos de esa reserva que todavía no empezaron quedan libres
    para que cualquiera las reserve.[^3]
13. **RN-13 · Bloqueo** — Un estudiante con 3 no-shows en los últimos 30 días corridos no puede
    crear reservas nuevas durante 7 días, contados desde el tercer no-show. Las reservas que ya
    tenía se mantienen. Mientras dure el bloqueo, ve un aviso con la fecha y hora en que se
    levanta.[^3]
14. **RN-14 · Anulación** — El administrador puede anular un no-show (por ejemplo, si el check-in
    falló). Un no-show anulado deja de contar para RN-13, y si con eso el estudiante queda con
    menos de 3, el bloqueo se levanta.[^3]

## Mensajes de ejemplo (lenguaje simple)

Ejemplos alineados al criterio del PRD (“el que viola se rechaza con un mensaje que nombra la
regla en lenguaje simple”):[^1]

| Regla | Mensaje de rechazo (ejemplo) |
|-------|------------------------------|
| RN-1 | “Solo podés reservar de lunes a sábado, entre las 08:00 y las 22:00 (hora de Montevideo).” |
| RN-2 | “Las reservas tienen que empezar y terminar en punto o y media.” |
| RN-3 | “La reserva tiene que durar entre 30 minutos y 2 horas.” |
| RN-4 | “Solo podés reservar desde ahora hasta 7 días hacia adelante; no se puede reservar en el pasado ni una franja que ya empezó.” |
| RN-5 | “Esa sala ya tiene una reserva en ese horario.” |
| RN-6 | “Podés tener como máximo 2 reservas activas.” |
| RN-7 | “Ya tenés otra reserva que se pisa con ese horario.” |
| RN-8 | “Esa franja se acaba de ocupar.” |
| RN-9 | “Solo podés cancelar hasta 1 hora antes del inicio.” |
| RN-11 | “El check-in solo se puede hacer entre 10 minutos antes y 15 minutos después del inicio.” |
| RN-13 | “Estás bloqueado para crear reservas nuevas hasta [fecha y hora].” |

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-3 Reglas de negocio RN-1…RN-8
[^2]: prd: /sources/PRD_reservas_salas.md §4 CAP-4 Reglas RN-9, RN-10
[^3]: prd: /sources/PRD_reservas_salas.md §4 CAP-6 Reglas RN-11…RN-14
