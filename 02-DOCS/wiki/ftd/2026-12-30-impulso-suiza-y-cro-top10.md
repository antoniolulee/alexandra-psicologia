---
title: "Impulso SEO/CRO del Vertical Suiza y Posts Top 10 (30 dic 2026)"
description: "Creación de cta_cluster: suiza, componente reutilizable post-cta-inline.html en 7 posts prioritarios, refuerzo SEO de queries sin clic en Suiza, optimización de snippet de soledad-hacer-amigos-suiza-espanola y actualización de estado-actual.md con corte GSC en vivo del 30 dic 2026."
author: "Antonio Lu Lee"
branch: main
date: "2026-12-30"
status: "done"
tags: [ftd, seo, cro, suiza, top-10, whatsapp, generate-lead]
---

# Impulso SEO/CRO del Vertical Suiza y Posts Top 10 (30 dic 2026)

## Intent
Capitalizar el hallazgo del corte en vivo de Google Search Console del `30 dic 2026` (datos hasta `28 dic 2026`), donde Suiza genera ya el **36,8 % de los clics de 28 días** (`21` de `57`: `/blog/psicologo-en-suiza-lamal-kvg-terapia-en-espanol/` con `13` clics y `/psicologa-espanola-suiza/` con `8`), y mejorar la conversión a WhatsApp (`generate_lead`) en los 7 artículos con mayor tracción actual.

## Scope
- **Clúster CTA Suiza y componente reutilizable:**
  - `_data/site.yml`: nuevo bloque `blog.cluster_ctas.suiza` apuntando a `/psicologa-espanola-suiza/`.
  - `_includes/post-cta-inline.html`: CTA intermedio discreto con `data-cta="blog-intermedio"` y estilos Tailwind compatibles con modo claro/oscuro (`not-prose`).
  - Los 4 satélites de Suiza actualizados a `cta_cluster: suiza` y `last_modified_at: 2026-12-30`.
- **CTA intermedio insertado en 7 posts prioritarios:**
  1. `_posts/2026-12-22-psicologo-en-suiza-lamal-kvg-terapia-en-espanol.md`
  2. `_posts/2026-12-22-soledad-hacer-amigos-suiza-espanola.md`
  3. `_posts/2026-11-13-pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe.md`
  4. `_posts/2026-12-18-ansiedad-betaespera-como-sobrellevar-sintomas-fiv.md`
  5. `_posts/2026-12-09-ruptura-pareja-viviendo-en-el-extranjero.md`
  6. `_posts/2026-12-10-matrescencia-crisis-identidad-posparto-duelo.md`
  7. `_posts/2026-12-09-embarazo-arcoiris-miedo-hipervigilancia-tras-perdida.md`
- **Refuerzo SEO on-page y snippets Suiza:**
  - `_data/especialidades/psicologa-espanola-suiza.yml`: añadidas las 3 queries sin clic (`psicólogo español suiza`, `psicólogo para españoles suiza`, `psicólogo para hispanohablantes suiza`) e integración natural en `que_es.content` y FAQ.
  - `_posts/2026-12-22-psicologo-en-suiza-lamal-kvg-terapia-en-espanol.md`: reforzadas `psicólogo para españoles suiza` y `psicólogo para hispanohablantes suiza`.
  - `_posts/2026-12-22-soledad-hacer-amigos-suiza-espanola.md`: `seo_title` y `seo_description` optimizados para CTR (≤ 58 / ≤ 155 chars).
- **Wiki:** actualizado `02-DOCS/wiki/seo/estado-actual.md` con el corte GSC del `30 dic 2026`.
- **Excluido:** `git commit` / `git push` sin confirmación explícita; altas y envíos externos de backlinks.

## Checklist
- [x] Nuevo clúster `suiza` en `_data/site.yml` y asignado a los 4 posts satélite de Suiza.
- [x] Componente `_includes/post-cta-inline.html` creado con `data-cta="blog-intermedio"`.
- [x] CTA intermedio insertado en los 7 posts prioritarios.
- [x] Refuerzo SEO on-page de las 3 queries sin clic de Suiza + optimización de snippet de `soledad-hacer-amigos-suiza-espanola`.
- [x] `estado-actual.md` actualizado con el corte GSC del `30 dic 2026` y enlazado este FTD en `ftd/index.md`.
- [x] Verificación de build CSS/Jekyll, `audit-seo-health.mjs --strict-length`, tracking `data-cta` y revisión deontológica.

## Evidence
- `npm run build:css` → exit `0` (`Done in 588ms`).
- `bundle exec jekyll build` → exit `0` (`done in 0.537 seconds`; ejecutado con Ruby de usuario fuera del sandbox por `Errno::EPERM` en `~/.gem`).
- `node 01-TOOLS/audit-seo-health.mjs --strict-length` → exit `0` (`ALL_SEO_HEALTH_CHECKS_PASSED`):
  - `107` páginas indexables escaneadas, `98` URLs en `_site/sitemap.xml`, `403` bloques JSON-LD validados, `525` `<img>` verificadas.
  - **`6.471` enlaces internos verificados (`0` rotos)** (`+7` vs. `6.464` del 28 dic).
  - `0` errores y `0` avisos en modo estricto (`<title> ≤ 58`, `<meta description> ≤ 155`).
- Verificación CRO/tracking (`_site/`): **`ALL_CRO_TRACKING_CHECKS_PASSED`**:
  - Los `9` posts inspeccionados (4 Suiza + 5 Top 10) tienen `0` enlaces `wa.me/` sin `data-cta`.
  - Los `7` posts prioritarios renderizan `data-cta="blog-intermedio"` (`waTotal: 5` c/u); los `2` satélites restantes de Suiza renderizan `waTotal: 4` c/u.
  - Los `4` satélites de Suiza enlazan en su CTA final a `/psicologa-espanola-suiza/` (`Ver Terapia Online en Suiza`).
  - Longitudes finales `<title>` / `<meta description>`: `psicologo-en-suiza-lamal-kvg`: `50` / `149`; `soledad-hacer-amigos-suiza-espanola`: `57` / `148`.
- Verificación deontológica: `0` atribuciones de `PGS`/`Psicóloga General Sanitaria` a Alexandra; landing `/psicologa-espanola-suiza/` conserva `CV-13539`, teléfonos `143`, `144`, `112` y las menciones prudentes fuera de `LAMal/KVG` (*según condiciones particulares de cada póliza, sin garantía*).
- Nota del árbol git: además de los cambios de este FTD, existen cambios previos sin commitear del FTD del 28 dic (`2026-12-28-competencia-backlinks-schema-grafo-interno.md` y refuerzos de `/duelo/`). No se realizó `git commit` ni `git push`.

## Next
- Revisar `git status --short` y autorizar `commit` + `push` a `main` para desplegar en GitHub Pages.
- Ejecutar outreach de backlinks suizos (`mas41.ch`, `roadtoswiss.com`, `suizaespanol.com`, `psico.org`).
- Vigilar en GSC (15–30 ene 2027) la evolución de `psicólogo español suiza`, `psicólogo para españoles suiza`, `psicólogo para hispanohablantes suiza` y CTR de `soledad-hacer-amigos-suiza-espanola`, y en GA4 el evento `generate_lead` (`cta_location = blog-intermedio`).
