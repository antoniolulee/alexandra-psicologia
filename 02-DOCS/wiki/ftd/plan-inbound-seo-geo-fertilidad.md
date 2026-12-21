---
title: "FTD: Plan Inbound SEO + GEO/AEO de Fertilidad y Ejecución Fases 1–2"
description: "Registro de ejecución del plan de inbound marketing SEO y GEO/AEO para psicología de la fertilidad: remediación Schema.org, fix de CTA/enlazado, llms.txt, CRO y 2 artículos satélite."
author: "Antonio Lu Lee"
date: "2026-12-18"
status: "done"
tags: [ftd, seo, geo, aeo, fertilidad, cro, schema]
---

# FTD: Plan Inbound SEO + GEO/AEO de Fertilidad y Ejecución Fases 1–2

## 1. Intención y Alcance
Consolidar el posicionamiento orgánico (Google + motores de respuesta con IA) de **Alexandra Barroso Psicología (PIR · CV-13539)** como referencia en psicología de la fertilidad y salud reproductiva de la mujer, remediando los bloqueos técnicos/CRO detectados y ejecutando los dos primeros artículos satélite de mayor demanda:
1. Documentar el estudio de palabras clave, análisis competitivo y plan inbound en `02-DOCS/wiki/seo/plan-inbound-seo-geo-fertilidad.md`, corregir credencial PIR en `guia-maestra-geo-aeo-seo-clinico.md` y enlazar en `02-DOCS/wiki/index.md`.
2. Corregir Schema.org (`@graph` `MedicalBusiness` + `Person`, `@type` en `availableService`, `@id` + `about` en posts, `MedicalWebPage` + `PsychologicalTreatment` en landings) y `og:type="article"` en posts.
3. Corregir fuga de CTA en `_layouts/post.html` (`infertilidad` prioritario + `cta_cluster`), añadir `/infertilidad/` en Author Bio Box, ampliar `articulos_relacionados` en `infertilidad.yml` y añadir filtro `Fertilidad y Reproducción Asistida` en `/blog/` sin alterar permalinks.
4. Optimizar títulos SEO ≤ 60 caracteres con keywords de fertilidad y añadir `last_modified_at` a `especialidades/*.md` para `<lastmod>` en `sitemap.xml`.
5. Implementar `/llms.txt` y permitir explícitamente bots de IA en `robots.txt`.
6. Implementar mejoras CRO: pre-selección `?etapa=infertilidad#autoevaluacion` y contacto discreto por `mailto:` con tracking GA4 `generate_lead`.
7. Publicar los 2 primeros artículos satélite críticos (Ansiedad en la betaespera y Duelo genético/ovodonación) cumpliendo el estándar E-E-A-T y GEO/AEO.

## 2. Checklist de Ejecución
- [x] Crear `02-DOCS/wiki/seo/plan-inbound-seo-geo-fertilidad.md` y enlazarlo junto a este FTD en `02-DOCS/wiki/index.md`.
- [x] Corregir credencial PIR en `02-DOCS/wiki/seo/guia-maestra-geo-aeo-seo-clinico.md`.
- [x] Actualizar `_data/seo.yml`, `_includes/head.html`, `_layouts/post.html` y `_layouts/especialidad.html` (Schema `@graph`, `og:type`, `@id`, `MedicalWebPage`/`PsychologicalTreatment`).
- [x] Corregir prioridad CTA de fertilidad y bio en `_layouts/post.html`, actualizar `_data/especialidades/infertilidad.yml` y añadir filtro de fertilidad en `_data/site.yml`, `blog/index.html` y `_includes/post-card.html`.
- [x] Optimizar títulos ≤ 60 caracteres en landing y posts de fertilidad + `blog/index.html`, y añadir `last_modified_at` en `especialidades/*.md`.
- [x] Crear `/llms.txt` y actualizar `robots.txt` para crawlers de IA.
- [x] Implementar `?etapa=infertilidad#autoevaluacion` en `_includes/autoevaluacion.html` y contacto secundario `mailto:` con tracking GA4 `generate_lead` en `_includes/scripts.html`, `_layouts/especialidad.html`, `_includes/cta-final.html` y `_layouts/post.html`.
- [x] Publicar los 2 artículos satélite (`ansiedad-betaespera-como-sobrellevar-sintomas-fiv` y `duelo-genetico-ovodonacion-epigenetica-vinculo`) y enlazarlos desde `infertilidad.yml` y el post pilar de FIV.
- [x] Verificar build de Jekyll, validez JSON-LD, enlaces internos, `sitemap.xml` (`<lastmod>`) y HTML generado.

## 3. Evidencia Observada
- **Validación YAML y Front Matter (Ruby `YAML.safe_load`):** `_data/seo.yml`, `_data/site.yml`, `_data/especialidades/infertilidad.yml`, `_config.yml`, 18 archivos `especialidades/*.md` (todos con `last_modified_at: 2026-12-18`) y 25 artículos `_posts/*.md` parseados con **0 errores**.
- **Títulos SEO ≤ 60 caracteres:** Verificados en los 7 archivos objetivo (`53–58` caracteres en todos los casos).
- **Integridad de enlaces e imágenes:** Todas las rutas internas en `infertilidad.yml`, `llms.txt`, el post pilar de FIV y los 2 nuevos satélites resuelven contra permalinks existentes; todas las imágenes WebP referenciadas existen en disco.
- **Balance de etiquetas Liquid:** `if/endif`, `unless/endunless` y `for/endfor` equilibrados en `_includes/head.html`, `_layouts/post.html`, `_layouts/especialidad.html`, `_includes/cta-final.html`, `_includes/post-card.html` y `blog/index.html`.
- **Build Jekyll verificado (2026-12-21):** `bundle exec jekyll build` completado con **exit code 0** en `0.218 s`, sin errores ni warnings.
- **Validación `_site/` (JSON-LD, Open Graph, sitemap y GEO):**
  - `_site/index.html`: 2 bloques JSON-LD válidos (`FAQPage`, `MedicalBusiness`, `Person`) | `og:type=website`.
  - `_site/infertilidad/index.html`: 4 bloques JSON-LD válidos (`BreadcrumbList`, `FAQPage`, `MedicalBusiness`, `MedicalWebPage`, `Person`) | `og:type=website`.
  - `_site/blog/ansiedad-betaespera-como-sobrellevar-sintomas-fiv/index.html`: 4 bloques JSON-LD válidos (`BlogPosting`, `BreadcrumbList`, `FAQPage`, `MedicalBusiness`, `MedicalWebPage`, `Person`) | `og:type=article`.
  - `_site/blog/duelo-genetico-ovodonacion-epigenetica-vinculo/index.html`: 4 bloques JSON-LD válidos (`BlogPosting`, `BreadcrumbList`, `FAQPage`, `MedicalBusiness`, `MedicalWebPage`, `Person`) | `og:type=article`.
  - `_site/sitemap.xml`: 37 etiquetas `<lastmod>` (`infertilidad`: `2026-12-18T00:00:00+01:00`) y ambos artículos satélite indexados.
  - `_site/llms.txt` presente y `_site/robots.txt` incluye `GPTBot`.

## 4. Siguiente Paso
- Solicitar indexación en Google Search Console de `/infertilidad/` y los 2 nuevos artículos satélite (`ansiedad-betaespera-como-sobrellevar-sintomas-fiv` y `duelo-genetico-ovodonacion-epigenetica-vinculo`).
- Ejecutar Fase 3 editorial (pareja e infertilidad, beta negativa / decidir parar, infertilidad secundaria, embarazo tras FIV) y plan de autoridad externa en Valencia/España.
