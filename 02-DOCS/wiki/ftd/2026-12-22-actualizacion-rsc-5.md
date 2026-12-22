---
author: Antonio Lu Lee
branch: main
date: "2026-12-22"
status: done
---
# Actualización local a rsc 5.0.0

## Intent
Actualizar la instalación de rsc de 4.1.5 a 5.0.0 y conservar el wiki en el repositorio.

## Scope
Configuración y guías de rsc para Antigravity, Codex y Gemini. Instalación local.

## Checklist
- [x] Actualizar rsc y confirmar la versión instalada.
- [x] Ejecutar el diagnóstico y verificar la configuración del wiki.

## Evidence
- El instalador sincronizó los tres asistentes. La versión instalada y la del catálogo son `5.0.0`.
- `rsc doctor` informó de una instalación sana, con 33 guías. El instalador retiró los enlaces de `landing-copy`, que ya no estaba declarada.
- El wiki conserva sus archivos dentro de `02-DOCS/wiki/`. La configuración no conecta el proyecto a RSC Brain.

## Next
Actualización local verificada.
