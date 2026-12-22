---
author: Antonio Lu Lee
branch: main
date: "2026-12-10"
status: done
---
# FTD — Cierre del Top 10 de Salud Perinatal y Reproductiva (3 artículos finales)

## Intent
Producir y publicar los 3 artículos restantes del **Top 10 de Salud Perinatal y Reproductiva** planificados en `02-DOCS/wiki/seo/estrategia-hiperespecializacion-salud-mujer-perinatal.md` para consolidar la autoridad temática del Clúster 1 y reforzar el enlazado en silo hacia `/duelo-gestacional/`, `/psicologia-perinatal/` y `/terapia-emdr/`.

## Scope
- **Incluido:**
  - Commit y despliegue en `origin/main` del lote pendiente de los 3 satélites de `/terapia-emdr/` (`27fefe3`).
  - Creación de los 3 artículos restantes del Top 10 perinatal en `_posts/` mediante el pipeline `redactor-clinico` → `optimizador-geo` → `auditor-deontologico` con estructura BLUF (45–65 palabras), tablas comparativas, 4 FAQs conversacionales (`FAQPage` Schema), referencias científicas verificadas, credencial PIR (`CV-13539`) y disclaimer sanitario completo (`112`, `024`, `717 003 717` y recursos europeos):
    1. `_posts/2026-12-10-duelo-desautorizado-aborto-espontaneo-primer-trimestre.md` (`/blog/duelo-desautorizado-aborto-espontaneo-primer-trimestre/`)
    2. `_posts/2026-12-10-interrupcion-embarazo-motivos-medicos-ivet-duelo.md` (`/blog/interrupcion-embarazo-motivos-medicos-ivet-duelo/`)
    3. `_posts/2026-12-10-matrescencia-crisis-identidad-posparto-duelo.md` (`/blog/matrescencia-crisis-identidad-posparto-duelo/`)
  - Generación, optimización a `1200x675` WebP (`-quality 82`) e inspección visual de las 3 imágenes destacadas en `assets/images/blog/`.
  - Actualización del retorno Hub → Spoke (`articulos_relacionados`) en `_data/especialidades/duelo-gestacional.yml` y `_data/especialidades/psicologia-perinatal.yml`, y enlazado lateral en `_posts/2026-11-13-duelo-perinatal-gestacional-fases-apoyo.md` y `_posts/2026-11-13-baby-blues-vs-depresion-posparto-diferencias.md`.
  - Actualización del estado de publicación en `02-DOCS/wiki/seo/estrategia-hiperespecializacion-salud-mujer-perinatal.md`, `02-DOCS/wiki/seo/arquitectura-enlaces-topic-clusters.md` y registro en `02-DOCS/wiki/index.md`.
  - Verificación completa: `npm run build:css`, `zsh -ic "bundle exec jekyll build"`, canonicals `https://`, validación JSON-LD (`BlogPosting`, `MedicalWebPage`, `FAQPage`), dimensiones Zero-CLS (`1200x675`), `sitemap.xml` y enlazado en silo (`0` enlaces rotos).
- **Excluido:**
  - Landings Ola 2 Europa (Francia y Países Bajos) y artículos secundarios (temas 12–25 fuera del Top 10).

## Checklist
- [x] Commitear y desplegar en `origin/main` el lote EMDR pendiente (`27fefe3`) · `git push origin main` exitoso
- [x] Crear FTD `02-DOCS/wiki/ftd/2026-12-10-articulos-cierre-top10-perinatal.md` y enlazarlo en `02-DOCS/wiki/index.md` · Archivo creado y listado en el mapa de conocimiento
- [x] Generar y optimizar a `1200x675` WebP las 3 imágenes temáticas en `assets/images/blog/` · `identify` confirma `WEBP 1200x675` e inspección visual limpia
- [x] Redactar (`redactor-clinico`), optimizar GEO/AEO (`optimizador-geo`) y auditar deontológicamente (`auditor-deontologico`) los 3 artículos en `_posts/` · Veredicto `APROBADO` en las 3 piezas con BLUF 46–60 palabras, tabla comparativa, paridad 4/4 FAQs, enlaces en silo, PIR `CV-13539` y disclaimers `024`/`717 003 717`/`112` + Europa
- [x] Actualizar enlazado Hub → Spoke, lateral y documentación SEO (`duelo-gestacional.yml`, `psicologia-perinatal.yml`, posts hermanos, `estrategia-hiperespecializacion-salud-mujer-perinatal.md`, `arquitectura-enlaces-topic-clusters.md`) · Enlaces recíprocos verificados en `_site/` (`0` enlaces rotos)
- [x] Ejecutar `npm run build:css`, `zsh -ic "bundle exec jekyll build"` y auditoría técnica sobre `_site/` (canonicals `https://`, JSON-LD, `sitemap.xml`, Zero-CLS, `0` enlaces rotos) · Compilación código `0`, `46` HTML, `137` bloques JSON-LD válidos (`0` errores) y `3/3` URLs en `sitemap.xml`

## Evidence
- **Despliegue lote EMDR:** Commit `27fefe3` (`feat(blog): publicar 3 articulos satelite del Pilar 2 (Terapia EMDR)`) desplegado en `origin/main`.
- **Pipeline clínico y deontológico (`redactor-clinico` → `optimizador-geo` → `auditor-deontologico`):**
  - `_posts/2026-12-10-duelo-desautorizado-aborto-espontaneo-primer-trimestre.md`: veredicto `APROBADO` (`seo_title` 54 chars, `seo_description` 158 chars, BLUF 53–58 palabras, referencias Doka 1989/2002, Farren et al. 2020 *AJOG*, Quenby et al. 2021 *The Lancet*, NICE NG126 / OMS).
  - `_posts/2026-12-10-interrupcion-embarazo-motivos-medicos-ivet-duelo.md`: veredicto `APROBADO` (`seo_title` 51 chars, `seo_description` 154 chars, BLUF 46–60 palabras, referencias Korenromp et al. 2005/2009, Lafarge et al. 2013/2014, Kersting et al. 2009, OMS/Umamanita).
  - `_posts/2026-12-10-matrescencia-crisis-identidad-posparto-duelo.md`: veredicto `APROBADO` (`seo_title` 55 chars, `seo_description` 153 chars, BLUF 49–58 palabras, referencias Raphael 1973, Athan 2020 *American Psychologist*, Hoekzema et al. 2017 *Nature Neuroscience*, OMS 2022).
- **Activos visuales (`/opt/homebrew/bin/identify assets/images/blog/*.webp`):**
  - `assets/images/blog/duelo-desautorizado-primer-trimestre.webp` — `WEBP 1200x675 8-bit sRGB 67836B`
  - `assets/images/blog/interrupcion-embarazo-motivos-medicos-ivet.webp` — `WEBP 1200x675 8-bit sRGB 97224B`
  - `assets/images/blog/matrescencia-crisis-identidad-posparto.webp` — `WEBP 1200x675 8-bit sRGB 65922B`
- **Build y Validación Técnica sobre `_site/` (`46` archivos HTML):**
  - `npm run build:css`: compilado en `396ms` (código `0`).
  - `zsh -ic "bundle exec jekyll build"`: compilado en `0.231s` (código `0`, `0` advertencias).
  - `137` bloques `<script type="application/ld+json">` parseados con `0` errores (`Psychologist`, `BreadcrumbList`, `FAQPage`, `["BlogPosting", "MedicalWebPage"]` presentes en los 3 posts); `0` canonicals fuera de `https://`; `0` etiquetas `<img>` sin `width`/`height`; `0` enlaces internos rotos; `3/3` URLs presentes en `_site/sitemap.xml`.

## Next
- Commitear y desplegar este lote en `origin/main`, solicitar indexación manual en Google Search Console de las 6 nuevas URLs (3 EMDR + 3 Perinatal) y elegir el siguiente bloque: **Ola 2 Europa (Francia y Países Bajos)** o **ejecución del Kit Fase 1 de Autoridad Externa Off-Page**.
