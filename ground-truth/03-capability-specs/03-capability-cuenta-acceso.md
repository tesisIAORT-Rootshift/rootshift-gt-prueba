---
id: 03-capability-cuenta-acceso
title: "Capability: Cuenta y acceso"
part: "03-capability-specs"
type: capability-spec
owner: "Joaquín Guerra"
status: draft
confidence: high
sources:
  - "prd: /sources/PRD_reservas_salas.md (noviembre 2026) — §4 CAP-1"
updated: 2026-11-06
last_validated: "pending"
validated_by: "pending"
applies_to: ["reservas-salas"]
related:
  - "03-us-registro"
  - "03-us-login-logout"
tags: []
tier: C2
size: S
---

# Capability: Cuenta y acceso

> **Código corto:** CUENTA · CAP-1 del PRD.

## Purpose

Permitir que un estudiante se registre con mail y contraseña, inicie sesión y cierre sesión,
para que el resto de la app exija identidad y rol.[^1]

## Actors

- Estudiante (registro y acceso)
- Administrador (acceso; no se auto-registra — se crea en datos iniciales)[^2]

## Outcomes / success

- Solo mails `@facultad.example` se registran; todo registro nuevo es rol Estudiante.[^1]
- Sin sesión, las páginas protegidas redirigen al login.[^1]
- Un estudiante no puede ver pantallas de administrador.[^1]

## Scope

**In:** registro (mail + contraseña), login, logout, control de acceso por rol.
**Out:** recuperación de contraseña; login con Google u otros proveedores (PRD §5).[^3]

## Classification

C2-S porque reglas propias del dominio deciden quién puede registrarse y qué ve cada rol;
pocas acciones, una superficie web, dos roles. Whole feature: un usuario autenticado con rol.
Undecided inside: none material (recuperación de clave está fuera de alcance).

## Capability-level acceptance

Satisfied by the sum of the user stories below.

- [ ] Un mail de otro dominio no se puede registrar y el mensaje explica por qué.[^1]
- [ ] Un mail ya registrado no se puede registrar de nuevo.[^1]
- [ ] Sin sesión iniciada, cualquier página salvo login y registro redirige al login.[^1]
- [ ] Un estudiante que intenta entrar a una pantalla de administrador no puede verla.[^1]
- [ ] Contraseña de registro tiene al menos 8 caracteres; el mail es único.[^1]

## User stories (agent-facing)

- [ ] [CUENTA-1 — Registro con mail institucional](03-us-registro.md)
- [ ] [CUENTA-2 — Login y logout](03-us-login-logout.md)

## Evals

Cubiertas por los escenarios de las stories; sin suite 06 todavía (greenfield).

## Open questions / human gates

Ninguna que bloquee esta capacidad. Recuperación de contraseña está fuera de alcance (§5).

## Sources & traceability

[^1]: prd: /sources/PRD_reservas_salas.md §4 CAP-1 Cuenta y acceso
[^2]: prd: /sources/PRD_reservas_salas.md §3 Usuarios
[^3]: prd: /sources/PRD_reservas_salas.md §5 Fuera de alcance
