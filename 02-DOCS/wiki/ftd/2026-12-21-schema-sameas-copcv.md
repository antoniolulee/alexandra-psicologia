---
title: "FTD: Añadir ficha pública COPCV a schema.sameAs"
author: "Antonio Lu Lee"
branch: "main"
date: "2026-12-21"
status: done
tags: [ftd, seo, schema, eeat, copcv]
---

# FTD: Añadir ficha pública COPCV a `schema.sameAs`

## Intent
Incorporar la URL pública oficial del Colegio Oficial de Psicología de la Comunitat Valenciana (COPCV, `CV13539`) en `schema.sameAs` dentro de `_data/seo.yml` para reforzar la verificación de entidad sanitaria (E-E-A-T y GEO/AEO) en el grafo JSON-LD (`MedicalBusiness` y `Person`).

## Scope
- **Dentro:**
  - Añadir `https://www.cop-cv.org/sede-electronica/busqueda-de-psicologos/psicologo/CV13539` a `schema.sameAs` en `_data/seo.yml`.
  - Actualizar el estado de la tarea de COPCV en `02-DOCS/wiki/seo/offpage/estrategia.md` (marcando `sameAs` como hecho y manteniendo pendiente el alta de web en *Webs de Colegiad@s*).
  - Enlazar este FTD en `02-DOCS/wiki/index.md`.
  - Verificar `bundle exec jekyll build` y la validez del JSON-LD generado en `_site/index.html`.
- **Fuera:**
  - Alta de la URL en el área privada del COPCV (requiere inicio de sesión manual de la colegiada).
  - Commit y push a `main` (pendiente de confirmación explícita tras revisar el diff).

## Checklist
- [x] Añadir la URL de la ficha pública del COPCV a `schema.sameAs` en `_data/seo.yml` (prueba: diff en `_data/seo.yml`).
- [x] Actualizar `02-DOCS/wiki/seo/offpage/estrategia.md` y `02-DOCS/wiki/index.md` (prueba: diff en ambos documentos).
- [x] Ejecutar `bundle exec jekyll build` y validar JSON-LD `@graph` + `sameAs` en `_site/index.html` (prueba: salida de build con exit code 0 y parser JSON validando la URL del COPCV en ambos nodos).
- [ ] Ejecutar `npx @ericrisco/rsc risk` para comprobar el nivel de riesgo del cambio (no ejecutado: `E403` sin acceso a registry npm en sandbox; el cambio es de datos YAML y documentación).

## Evidence
- **Edición en `_data/seo.yml`:** añadida `https://www.cop-cv.org/sede-electronica/busqueda-de-psicologos/psicologo/CV13539` a `schema.sameAs` (junto a LinkedIn).
- **Documentación actualizada:** `02-DOCS/wiki/seo/offpage/estrategia.md` (nota de `sameAs` reflejada, alta en *Webs de Colegiad@s* sigue pendiente) y `02-DOCS/wiki/index.md`.
- **Build Jekyll:** `bundle exec jekyll build` → exit code `0` (`done in 0.269 seconds`).
- **Validación JSON-LD (`_site/index.html`):** `2` bloques JSON-LD válidos; la URL del COPCV aparece en `sameAs` tanto en `MedicalBusiness` (`https://alexandrabarroso.com/#practice`) como en `Person` (`https://alexandrabarroso.com/#alexandra-barroso`).
- **`npx @ericrisco/rsc risk`:** not executed (`npm error 403` en sandbox sin red).

## Next
Confirmar con el usuario el commit y push a `main` junto con la Fase 3 editorial de fertilidad.

### Cierre del FTD (2026-12-22)

El commit `0076bc5` integra la ficha pública en `sameAs`. El alta en Webs de Colegiad@s sigue en el [tracker](../seo/offpage/tracker.md) y la comprobación histórica de riesgo consta como no ejecutada.
