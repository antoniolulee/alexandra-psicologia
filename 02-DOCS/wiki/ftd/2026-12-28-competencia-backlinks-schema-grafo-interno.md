---
title: "Competencia y Backlinks + Doctoralia en Schema + Equilibrado del Grafo Interno"
description: "FTD de ejecución del 28 de diciembre de 2026: investigación pública de competidores y sus fuentes de backlinks, verificación de Doctoralia en schema.sameAs y refuerzo de /duelo/ y 4 posts MOFU."
author: "Antonio Lu Lee"
date: "2026-12-28"
status: "done"
tags: [ftd, seo, off-page, competencia, backlinks, schema, interlinking]
---

# Competencia y Backlinks + Doctoralia en Schema + Equilibrado del Grafo Interno

## Intent
Ejecutar en un único bloque verificable tres mejoras solicitadas tras la auditoría en vivo de Google Search Console del 28 de diciembre de 2026:
1. Analizar la competencia directa en los 5 verticales objetivo e identificar sus fuentes públicas de backlinks, directorios, docencia y podcasts replicables.
2. Verificar y documentar el alta de **Doctoralia** (`https://www.doctoralia.es/perfil/alexandra-barroso-diaz`) en `schema.sameAs` (`_data/seo.yml`).
3. Equilibrar el grafo de enlaces internos reforzando el único pilar rezagado (`/duelo/`) y elevando el suelo de los 4 artículos MOFU españoles que estaban en `4` enlaces contextuales.

## Scope
- **Off-page y wiki:**
  - `02-DOCS/wiki/seo/offpage/analisis-competencia-backlinks-2026-12-28.md` (nuevo informe).
  - `02-DOCS/wiki/index.md` (enlace al informe).
  - `02-DOCS/wiki/seo/offpage/tracker.md` (nuevas oportunidades detectadas en competidores y actualización `cliini.es` → `cliini.ai`).
  - `02-DOCS/wiki/seo/estado-actual.md` (corte GSC del 28 dic 2026).
- **Schema:**
  - `_data/seo.yml` (ya incluía Doctoralia en `sameAs` en el árbol de trabajo; verificado en JSON-LD compilado).
- **Grafo interno (`+21` enlaces contextuales, sin tocar `permalink` legacy ni landings Vía 1):**
  - 3 landings YAML (`duelo-gestacional.yml`, `trauma-apego.yml`, `psicologa-espanola-extranjero.yml`) → `/duelo/`.
  - 10 artículos (embarazo arcoíris, matrescencia, EMDR duelo reproductivo, cesárea de urgencia, Londres, Alemania, Francia, Países Bajos, Tokio y Hong Kong) → `/duelo/`.
  - 2 artículos expat (Londres y Alemania) → `/blog/ruptura-pareja-viviendo-en-el-extranjero/`.
  - 6 artículos hermanos → `ansiedad-nocturna-posparto`, `apego-evitativo-en-la-pareja` e `infertilidad-secundaria`.

## Checklist
- [x] Investigación OSINT de huella pública de backlinks en 10 competidoras directas (sin métricas inventadas de Ahrefs/Semrush).
- [x] Informe publicado en `02-DOCS/wiki/seo/offpage/analisis-competencia-backlinks-2026-12-28.md` y enlazado en `02-DOCS/wiki/index.md`.
- [x] Nuevas oportunidades de competidores incorporadas en `02-DOCS/wiki/seo/offpage/tracker.md` y corte GSC actualizado en `02-DOCS/wiki/seo/estado-actual.md`.
- [x] Doctoralia verificado en `_data/seo.yml` y en los 2 bloques JSON-LD (`MedicalBusiness` y `Person`) de `_site/index.html` y `_site/sobre-mi/index.html`.
- [x] `/duelo/` subido de `12` a `25` enlaces contextuales únicos (meta: `≥ 22`).
- [x] Confirmado `/terapia-emdr/` con `95` páginas enlazantes en `_site/` (`15` en GSC responde a retardo de rastreo).
- [x] Los 4 posts MOFU españoles subidos de `4` a `6` enlaces contextuales únicos y fuera del Top 10 de menor enlazado.
- [x] `bundle exec jekyll build` y `node 01-TOOLS/audit-seo-health.mjs` en verde (`rotos: 0`).

## Evidence
- `bundle exec jekyll build` → exit `0`, generado en `0.589s`.
- `node 01-TOOLS/audit-seo-health.mjs` → `ALL_SEO_HEALTH_CHECKS_PASSED`:
  - `107` páginas indexables escaneadas, `98` URLs en `sitemap.xml`, `403` bloques JSON-LD validados, `525` `<img>` verificadas.
  - Enlaces internos verificados: **`6.443` → `6.464` (`rotos: 0`)**.
  - `/duelo/`: **`12` → `25`** enlaces contextuales (+`106` globales).
  - `/blog/ruptura-pareja-viviendo-en-el-extranjero/`: **`4` → `6`**.
  - `/blog/ansiedad-nocturna-posparto-miedo-quedarse-sola-bebe/`: **`4` → `6`**.
  - `/blog/apego-evitativo-en-la-pareja-causas-como-sanarlo-terapia/`: **`4` → `6`**.
  - `/blog/infertilidad-secundaria-envidia-embarazos-culpa/`: **`4` → `6`**.
  - `/terapia-emdr/`: **`95`** páginas con enlace en `<main>`/`<body>`.
- `grep -n "doctoralia.es/perfil/alexandra-barroso-diaz" _site/index.html _site/sobre-mi/index.html` → presente en líneas `137` (`MedicalBusiness`) y `154` (`Person`) en ambos HTML.

## Next Step
Revisar el diff local (`git status`, `git diff`) y autorizar commit/push a `main` para desplegar en GitHub Pages. En paralelo, ejecutar las altas gratuitas de mayor retorno del tracker (`cliini.ai`, `psicologos.org.es`, `redinfertiles.com`, valorar AEPP) y vigilar la moderación de MundoPsicólogos y el rastreo de COPCV en GSC.
