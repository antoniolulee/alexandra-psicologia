---
author: Antonio Lu Lee
branch: main
date: "2026-12-10"
status: done
---
# FTD — Producción de los 3 artículos satélite del Pilar 2 (Terapia EMDR Online)

## Intent
Producir y publicar los 3 artículos satélite del **Clúster 2: Trauma, Apego y Terapia EMDR** planificados en `02-DOCS/wiki/seo/arquitectura-enlaces-topic-clusters.md` para reforzar la autoridad temática y el enlazado interno en silo hacia `/terapia-emdr/` (4.091 impresiones en GSC, pos. media 63,84), `/trauma-apego/` y `/duelo/` (2.445 impresiones en GSC), en sinergia con el plan de autoridad externa Off-Page.

## Scope
- **Incluido:**
  - Creación de los 3 artículos en `_posts/` mediante el pipeline `redactor-clinico` → `optimizador-geo` → `auditor-deontologico` con estructura BLUF (45–65 palabras), tablas comparativas, 4 FAQs conversacionales (`FAQPage` Schema), referencias científicas verificadas (PubMed/OMS/APA/Cochrane), credencial PIR (`CV-13539`) y disclaimer sanitario completo (`112`, `024`, `717 003 717` y recursos europeos):
    1. `_posts/2026-12-10-como-funciona-terapia-emdr-online-adultos.md` (`/blog/como-funciona-terapia-emdr-online-adultos/`)
    2. `_posts/2026-12-10-trauma-t-minuscula-trauma-relacional-acumulativo.md` (`/blog/trauma-t-minuscula-trauma-relacional-acumulativo/`)
    3. `_posts/2026-12-10-hablar-del-trauma-no-es-suficiente-como-actua-emdr.md` (`/blog/hablar-del-trauma-no-es-suficiente-como-actua-emdr/`)
  - Generación, optimización a `1200x675` WebP (`-quality 82`) e inspección visual de las 3 imágenes destacadas en `assets/images/blog/`.
  - Actualización del retorno Hub → Spoke (`articulos_relacionados` y enlaces contextuales) en `_data/especialidades/terapia-emdr.yml`, `_data/especialidades/trauma-apego.yml`, `_data/especialidades/duelo.yml` y enlazado hermano en `_posts/2026-01-05-apego-ansioso-relaciones.md`.
  - Actualización del estado de publicación en `02-DOCS/wiki/seo/arquitectura-enlaces-topic-clusters.md` y registro en `02-DOCS/wiki/index.md`.
  - Verificación completa: `npm run build:css`, `bundle exec jekyll build`, canonicals `https://`, validación JSON-LD, dimensiones Zero-CLS (`1200x675`), `rsc risk` y revisión de contexto limpio (`Tier 1`).
- **Excluido:**
  - Artículos restantes del Top 10 perinatal (duelo desautorizado, matrescencia e IVET) y landings Ola 2 Europa (Francia / Países Bajos).

## Checklist
- [x] Crear FTD `02-DOCS/wiki/ftd/2026-12-10-articulos-satelite-pilar-2-emdr.md` y enlazarlo en `02-DOCS/wiki/index.md` · Archivo creado y listado en el mapa de conocimiento
- [x] Generar y optimizar a `1200x675` WebP las 3 imágenes temáticas en `assets/images/blog/` · `identify` confirma `WEBP 1200x675` e inspección visual limpia
- [x] Redactar (`redactor-clinico`), optimizar GEO/AEO (`optimizador-geo`) y auditar deontológicamente (`auditor-deontologico`) los 3 artículos satélite del Pilar 2 en `_posts/` · Veredicto `APROBADO` en las 3 piezas con BLUF 49–62 palabras, tabla comparativa, 4 FAQs, enlaces en silo, PIR `CV-13539` y disclaimers `024`/`717 003 717`/`112`
- [x] Actualizar enlazado Hub → Spoke y lateral en `_data/especialidades/{terapia-emdr,trauma-apego,duelo}.yml`, `_posts/2026-01-05-apego-ansioso-relaciones.md` y `02-DOCS/wiki/seo/arquitectura-enlaces-topic-clusters.md` · Enlaces recíprocos verificados en `_site/` (`0` enlaces rotos)
- [x] Ejecutar `npm run build:css`, `bundle exec jekyll build`, auditoría técnica sobre `_site/` (canonicals `https://`, JSON-LD, `sitemap.xml`, Zero-CLS), `rsc risk` y revisor Tier 1 · Compilación con código `0`, `125` bloques JSON-LD válidos y veredicto `APPROVE WITH NITS` (`0` blockers)

## Evidence
- **Pipeline clínico y deontológico (`redactor-clinico` → `optimizador-geo` → `auditor-deontologico`):**
  - `_posts/2026-12-10-como-funciona-terapia-emdr-online-adultos.md`: veredicto `APROBADO` (`seo_title` 53 chars, BLUF 49–58 palabras, referencias OMS 2013 / APA 2017 / McGowan et al. 2021 `PMID: 34763697` / Shapiro 2018).
  - `_posts/2026-12-10-trauma-t-minuscula-trauma-relacional-acumulativo.md`: veredicto `APROBADO` (`seo_title` 53 chars, BLUF 55–62 palabras, referencias Felitti et al. 1998 `PMID: 9635069` / Cloitre et al. 2013 `PMID: 23687563` / Shapiro 2018 / Mikulincer & Shaver 2016).
  - `_posts/2026-12-10-hablar-del-trauma-no-es-suficiente-como-actua-emdr.md`: veredicto `APROBADO` (`seo_title` 58 chars, BLUF 50–56 palabras, referencias Landin-Romero et al. 2018 `PMID: 30166975` / Bisson et al. 2013 Cochrane `PMID: 24338345` / OMS 2013 / Shapiro 2018).
- **Activos visuales (`identify assets/images/blog/*.webp`):**
  - `assets/images/blog/como-funciona-terapia-emdr-online.webp` — `WEBP 1200x675 8-bit sRGB 76566B`
  - `assets/images/blog/trauma-relacional-t-minuscula.webp` — `WEBP 1200x675 8-bit sRGB 69360B`
  - `assets/images/blog/hablar-trauma-como-actua-emdr.webp` — `WEBP 1200x675 8-bit sRGB 104074B`
- **Build y Validación Técnica sobre `_site/` (`43` archivos HTML):**
  - `npm run build:css`: compilado en `393ms` (código `0`).
  - `zsh -ic "bundle exec jekyll build"`: compilado en `0.203s` (código `0`, `0` advertencias).
  - `125` bloques `<script type="application/ld+json">` parseados con `0` errores; `100 %` canonicals en `https://alexandrabarroso.com/...`; `0` etiquetas `<img>` sin `width`/`height`; `0` enlaces internos rotos; `3/3` URLs presentes en `_site/sitemap.xml`.
- **Riesgo y Revisión Independiente (`rsc risk` + Tier 1):**
  - `npx --offline @ericrisco/rsc risk`: `tier 1` (`classes: default, docs`, `reviewers: 1`, `human approval: not required`).
  - Revisor adversarial de contexto limpio (`research`): `APPROVE WITH NITS` (`0 blockers, 0 should-fix, 1 nit` — actualizar este registro de evidencia FTD, resuelto).

## Next
- Hacer commit y despliegue en `main`, solicitar indexación manual en Google Search Console de las 3 nuevas URLs de EMDR y continuar con los 3 artículos restantes del Top 10 perinatal (duelo desautorizado, matrescencia e IVET).
