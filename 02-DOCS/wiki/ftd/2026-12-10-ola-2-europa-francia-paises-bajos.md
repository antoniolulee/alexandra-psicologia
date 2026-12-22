---
author: Antonio Lu Lee
branch: main
date: "2026-12-10"
status: done
---
# FTD — Ola 2 Europa: Landings Geo-Específicas para Francia y Países Bajos

## Intent
Ampliar el Clúster 3 Internacional (`02-DOCS/wiki/seo/estrategia-captacion-espanolas-europa.md`) con las dos landings geo-específicas de la **Ola 2 Europa** —**Francia / París** (`/psicologa-espanola-francia/`) y **Países Bajos / Ámsterdam** (`/psicologa-espanola-paises-bajos/`)— sin *doorway pages*, aportando contexto sanitario real de cada país (*Mon Soutien Psy* / *congé maternité* / *PMA* en Francia; *huisarts* / *GGZ* / *verloskundige* / *kraamzorg* en Países Bajos), recursos locales de emergencia sanitaria y puentes clínicos hacia los 2 Super-Verticales.

## Scope
- **Incluido:**
  - Creación de `especialidades/psicologa-espanola-francia.md` y `_data/especialidades/psicologa-espanola-francia.yml` (`/psicologa-espanola-francia/`).
  - Creación de `especialidades/psicologa-espanola-paises-bajos.md` y `_data/especialidades/psicologa-espanola-paises-bajos.yml` (`/psicologa-espanola-paises-bajos/`).
  - Producción y auditoría mediante el pipeline `redactor-clinico` → `optimizador-geo` → `auditor-deontologico` (credencial PIR `CV-13539`, recursos locales de crisis: `3114`/`15` en Francia y `113`/`0800-0113`/*Huisartsenpost* en Países Bajos junto a `112`/`024`/`717 003 717`).
  - Actualización de `areaServed` en `_data/seo.yml`, enlazado desde Home (`_data/site.yml`), Hub Europeo (`psicologa-espanola-extranjero.yml`) y landings hermanas (`psicologa-espanola-londres.yml`, `psicologa-espanola-berlin.yml`).
  - Actualización de `02-DOCS/wiki/seo/estrategia-captacion-espanolas-europa.md`, `02-DOCS/wiki/seo/arquitectura-enlaces-topic-clusters.md` y `02-DOCS/wiki/index.md`.
  - Verificación completa: `npm run build:css`, `zsh -ic "bundle exec jekyll build"`, canonicals `https://`, `hreflang`, JSON-LD (`Psychologist` con `areaServed`, `FAQPage`, `BreadcrumbList`), Zero-CLS (`width`/`height`), `0` enlaces rotos y `sitemap.xml`.
- **Excluido:**
  - Nuevos artículos de blog expat específicos de Francia/Países Bajos y campañas SEM.

## Checklist
- [x] Crear FTD `02-DOCS/wiki/ftd/2026-12-10-ola-2-europa-francia-paises-bajos.md`, `especialidades/psicologa-espanola-francia.md` y `especialidades/psicologa-espanola-paises-bajos.md` · Archivos creados
- [x] Redactar (`redactor-clinico`), optimizar GEO/AEO (`optimizador-geo`) y auditar deontológicamente (`auditor-deontologico`) `_data/especialidades/psicologa-espanola-francia.yml` y `_data/especialidades/psicologa-espanola-paises-bajos.yml` · Veredicto `APROBADO` en ambas landings
- [x] Actualizar `_data/seo.yml`, `_data/site.yml`, `_data/especialidades/{psicologa-espanola-extranjero,psicologa-espanola-londres,psicologa-espanola-berlin}.yml` y documentación wiki · Enlaces recíprocos verificados en `_site/` (`0` enlaces rotos)
- [x] Ejecutar `npm run build:css`, `zsh -ic "bundle exec jekyll build"` y auditoría técnica sobre `_site/` · Compilación código `0`, `48` HTML, `143` bloques JSON-LD válidos (`0` errores) y `2/2` URLs en `sitemap.xml`

## Evidence
- **Pipeline clínico y deontológico (`redactor-clinico` → `optimizador-geo` → `auditor-deontologico`):**
  - `_data/especialidades/psicologa-espanola-francia.yml` + `especialidades/psicologa-espanola-francia.md`: veredicto `APROBADO` (`seo.title` 57 chars, `seo.description` 144 chars, `que_es.bluf` 56 palabras, `area_served`: París / Francia, tabla comparativa *Mon Soutien Psy* vs. privado vs. PIR, emergencias `3114`/`15`/`112`/`024`/`717 003 717`, PIR `CV-13539`, 4 FAQs).
  - `_data/especialidades/psicologa-espanola-paises-bajos.yml` + `especialidades/psicologa-espanola-paises-bajos.md`: veredicto `APROBADO` (`seo.title` 66 chars, `seo.description` 153 chars, `que_es.bluf` 53 palabras, `area_served`: Ámsterdam / Países Bajos, tabla comparativa *huisarts/GGZ* vs. privado vs. PIR, emergencias `113`/`0800-0113`/*Huisartsenpost*/`112`/`024`/`717 003 717`, PIR `CV-13539`, 4 FAQs).
- **Build y Validación Técnica sobre `_site/` (`48` archivos HTML):**
  - `npm run build:css`: compilado en `384ms` (código `0`).
  - `zsh -ic "bundle exec jekyll build"`: compilado en `0.428s` (código `0`, `0` advertencias).
  - `143` bloques `<script type="application/ld+json">` parseados con `0` errores; ambas landings emiten `Psychologist` (con `areaServed` específico), `BreadcrumbList`, `FAQPage` y `hreflang="es"` + `x-default`; `0` canonicals fuera de `https://`; `0` imágenes sin `width`/`height`; `0` enlaces internos rotos; `2/2` URLs presentes en `_site/sitemap.xml`.

## Next
- Commitear y desplegar en `origin/main`, solicitar indexación manual en Google Search Console de las 8 nuevas URLs publicadas hoy (3 EMDR + 3 Perinatal + 2 Ola 2 Europa) y ejecutar la Fase 1 de Autoridad Externa Off-Page (`02-DOCS/wiki/seo/offpage/plantillas.md`).
