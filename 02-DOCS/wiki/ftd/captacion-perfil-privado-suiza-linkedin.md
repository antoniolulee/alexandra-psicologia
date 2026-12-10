---
author: Antonio Lu Lee
branch: main
status: completed
---
# FTD — Plan de Captación de Perfil Privado / Alto Poder Adquisitivo (Suiza, Reembolso PIR y LinkedIn)

## Intent
Implementar el plan integral de captación orgánica para pacientes de perfil privado y alto poder adquisitivo en Europa y España (sin autorrevelación personal ni lenguaje elitista):
1. Lanzar la landing geo-específica de **Suiza (Zúrich y Ginebra)** (`/psicologa-espanola-suiza/`) bajo el pipeline `redactor-clinico` → `optimizador-geo` → `auditor-deontologico`.
2. Integrar de forma deontológica la información sobre **factura sanitaria oficial PIR (`CV-13539`) para seguros privados de reembolso e internacionales** (*Cigna Global, Bupa, Allianz Care, AXA International* y reembolso en España, siempre sujeto a condiciones de póliza) en Home y landings clave.
3. Rediseñar la estrategia de **LinkedIn** y derivación B2B2C satélite en `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md` enfocada a *silent buyers* (directivas/expats) y profesionales satélites independientes de salud de la mujer y fertilidad.

## Scope
- **Incluido:**
  - `especialidades/psicologa-espanola-suiza.md` y `_data/especialidades/psicologa-espanola-suiza.yml` (`/psicologa-espanola-suiza/`).
  - Actualización de `areaServed` en `_data/seo.yml` (Suiza, Zúrich, Ginebra) y enlazado recíproco en `_data/site.yml` y `_data/especialidades/psicologa-espanola-extranjero.yml`.
  - Mención/FAQ deontológica de factura sanitaria PIR (`CV-13539`) y seguros de reembolso en `_data/site.yml`, `_data/especialidades/psicologa-espanola-extranjero.yml`, `_data/especialidades/psicologia-perinatal.yml`, `_data/especialidades/infertilidad.yml` y `_data/especialidades/terapia-emdr.yml`.
  - Actualización de `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md` (nuevo perfil LinkedIn, rutina 30 min/semana, 4 posts para directivas/expats y 2 plantillas B2B2C satélite).
  - Actualización de `02-DOCS/wiki/seo/estrategia-captacion-espanolas-europa.md`, `02-DOCS/wiki/seo/arquitectura-enlaces-topic-clusters.md` y `02-DOCS/wiki/index.md`.
  - Verificación completa: `npm run build:css`, `zsh -ic "bundle exec jekyll build"`, canonicals `https://`, `hreflang`, JSON-LD (`Psychologist` con `areaServed`, `FAQPage`, `BreadcrumbList`), Zero-CLS y `0` enlaces rotos.
- **Excluido:**
  - Campañas SEM, cambios de tarifas públicas o cualquier referencia a experiencias personales/clínicas concretas.

## Checklist
- [x] Crear FTD `02-DOCS/wiki/ftd/captacion-perfil-privado-suiza-linkedin.md` y `especialidades/psicologa-espanola-suiza.md` · Archivos base creados
- [x] Redactar (`redactor-clinico`), optimizar GEO/AEO (`optimizador-geo`) y auditar deontológicamente (`auditor-deontologico`) `_data/especialidades/psicologa-espanola-suiza.yml` · Veredicto `APROBADO`
- [x] Integrar Suiza + bloque/FAQ de factura PIR y seguros de reembolso en `_data/seo.yml`, `_data/site.yml` y landings clave · Verificado sin garantías de reembolso ni enlaces rotos
- [x] Actualizar `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md` (LinkedIn *silent buyers* + B2B2C satélite) y documentación wiki · Actualizado y enlazado en `02-DOCS/wiki/index.md`
- [x] Ejecutar `npm run build:css`, `zsh -ic "bundle exec jekyll build"` y auditoría técnica sobre `_site/` · Código `0`, `49` HTML, `146` bloques JSON-LD válidos (`0` errores), `0` enlaces rotos y `sitemap.xml` actualizado

## Evidence
- **Pipeline clínico y deontológico (`redactor-clinico` → `optimizador-geo` → `auditor-deontologico`):**
  - `_data/especialidades/psicologa-espanola-suiza.yml` + `especialidades/psicologa-espanola-suiza.md`: veredicto `APROBADO` (`seo.title` 52 chars, `seo.description` 153 chars, `que_es.bluf` 55 palabras, `area_served`: Zúrich / Ginebra / Suiza, tabla comparativa *LAMal (Anordnung)* vs. privada `160–220 CHF` vs. PIR, emergencias `143`/`144`/`112`/`024`/`717 003 717`, PIR `CV-13539`, 4 FAQs sin garantía de reembolso ni autorrevelación).
- **Build y Validación Técnica sobre `_site/` (`49` archivos HTML):**
  - `npm run build:css`: compilado en `421ms` (código `0`).
  - `zsh -ic "bundle exec jekyll build"`: compilado en `0.361s` (código `0`, `0` advertencias).
  - `146` bloques `<script type="application/ld+json">` parseados con `0` errores; `/psicologa-espanola-suiza/` emite `Psychologist` (`areaServed`: Zúrich, Ginebra, Suiza), `BreadcrumbList`, `FAQPage` y `hreflang="es"` + `x-default`; `0` canonicals fuera de `https://`; `0` imágenes sin `width`/`height`; `0` enlaces internos rotos; `/psicologa-espanola-suiza/` presente en `_site/sitemap.xml`.

## Next
- Commitear y desplegar en `origin/main`, solicitar indexación manual en Google Search Console de las 9 nuevas URLs desplegadas hoy (3 EMDR + 3 Top 10 Perinatal + 3 Europa: Francia, Países Bajos, Suiza) y empezar a publicar el calendario semanal de LinkedIn.
