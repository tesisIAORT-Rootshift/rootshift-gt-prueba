---
id: 01-index
title: "Contexto del proyecto — Reservas de salas de estudio"
part: "01-project-context"
type: project-context
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §§1–3, 5, 6"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
related:
  - "02-vocabulary"
  - "02-business-rules"
  - "07-open-questions"
tags: []
---

# Contexto del proyecto — Reservas de salas de estudio

## Qué es

Una facultad tiene 6 salas de estudio grupales. Hoy se reservan con una planilla compartida:
hay reservas superpuestas, estudiantes que reservan “por las dudas” y salas que quedan vacías.[^1]

Queremos una **web simple** donde los estudiantes reserven franjas horarias y bedelía administre
las salas, con reglas que eviten superposiciones y repartan el uso de forma justa.[^1]

## Objetivo

Que un estudiante pueda reservar una sala libre en menos de un minuto, sin superposiciones,
y que las salas reservadas que nadie usa vuelvan a quedar disponibles.[^2]

## Usuarios

| Rol | Qué hace |
|-----|----------|
| **Estudiante** | Reserva salas, ve sus reservas, las cancela y hace check-in. |
| **Administrador (bedelía)** | Gestiona las salas, ve la agenda completa y puede cancelar cualquier reserva. |

Cada usuario tiene **un solo rol**. El primer administrador se crea en los datos iniciales;
no hay auto-registro de administradores.[^3]

## Fuera de alcance (non-goals)

Del PRD §5:[^4]

- Mails o notificaciones push: todos los avisos se muestran dentro de la web.
- Recuperación de contraseña.
- Login con Google u otros proveedores, pagos y app móvil nativa.
- Reservas recurrentes (“todos los martes”) y listas de espera.
- Más de una sede.

## Restricciones

Del PRD §6:[^5]

- Web responsive: la mayoría de los estudiantes la va a usar desde el celular.
- Se levanta en local con un solo comando, con una base de datos embebida (por ejemplo SQLite).
  Sin servicios externos ni claves de API.
- Stack a elección del equipo, priorizando simplicidad.
- Tests automatizados que cubran las reglas RN-1 a RN-14. Las reglas que dependen de la hora
  (RN-4, RN-9, RN-11 a RN-13) tienen que poder probarse con un reloj simulado.
- Datos iniciales: 6 salas con capacidades y equipamiento variados, 1 administrador y 5 estudiantes ficticios.
- Interfaz en español.

## Métricas de éxito (indicativas)

Derivadas del objetivo del PRD (no hay KPIs numéricos explícitos en la fuente):[^2]

- Un estudiante reserva una sala libre en **menos de un minuto**.
- **Cero** superposiciones de reservas en la misma sala.
- Las salas reservadas sin uso **vuelven a quedar disponibles** (vía check-in / no-show).

## Preguntas abiertas

Ver [07-decision-log/_open-questions.md](../07-decision-log/_open-questions.md).
La elección de stack es decisión del equipo, no un hueco del PRD.
La recuperación de contraseña está fuera de alcance (§5), no es pregunta abierta.

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §1 Contexto y problema
[^2]: prd: /sources/PRD_reservas_salas.md §2 Objetivo
[^3]: prd: /sources/PRD_reservas_salas.md §3 Usuarios
[^4]: prd: /sources/PRD_reservas_salas.md §5 Fuera de alcance
[^5]: prd: /sources/PRD_reservas_salas.md §6 Restricciones
