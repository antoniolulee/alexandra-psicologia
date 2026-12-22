---
title: "FTD: Auditoría GSC Diciembre 2026 y Optimización de Quick Wins"
description: "Registro de la auditoría de Search Console de diciembre 2026 y ejecución de optimizaciones técnicas y de CTR/enlazado en los 3 artículos en pos. 6–19 y landings de fertilidad/perinatal."
author: "Antonio Lu Lee"
date: "2026-12-10"
status: archived
tags: [ftd, seo, search-console, quick-wins, cro]
---

# FTD: Auditoría GSC Diciembre 2026 y Optimización de Quick Wins

## 1. Intención y Alcance
Registrar la auditoría real de Google Search Console (`2026-12-10`) en `02-DOCS/wiki/seo/` y ejecutar los Quick Wins on-page y técnicos de mayor retorno inmediato:
1. Documentar la auditoría (`02-DOCS/wiki/seo/auditorias/auditoria-search-console-2026-12-10.md`) y enlazarla en `02-DOCS/wiki/index.md`.
2. Crear redirección estática `noindex` desde la URL histórica con espacio (`/bienestar emocional/2026/01/10/ansiedad-vs-estres/` — 112 imp) hacia la URL canónica slugificada.
3. Optimizar `seo_title` (≤ 60 caracteres para móvil), `seo_description`, cierre CTA y enlazado interno en los 3 posts ya posicionados en página 1–2 (`pensamientos-intrusivos` pos. 6,23; `baby-blues` pos. 15,27; `reproduccion-asistida-fiv` pos. 18,95).
4. Reforzar el descubrimiento interno de `/blog/parto-traumatico-tept-posparto-terapia-emdr/` (0 impresiones aún) y `/blog/fallos-implantacion-embarazos-bioquimicos-trauma/` desde las landings pilar y posts hermanos.
5. Reforzar la señal **Valencia + Online** en `_data/especialidades/infertilidad.yml` y `_data/especialidades/psicologia-perinatal.yml`.

## 2. Checklist de Ejecución
- [x] Crear `02-DOCS/wiki/seo/auditorias/auditoria-search-console-2026-12-10.md` con métricas reales verificadas.
- [x] Enlazar auditoría y este FTD en `02-DOCS/wiki/index.md`.
- [x] Añadir redirección estática `redirect-bienestar-emocional.html` (`sitemap: false`, `noindex, follow`, canonical `https://`).
- [x] Optimizar `seo_title`, `seo_description`, CTA y enlazado en los 3 artículos Quick Win (`pensamientos-intrusivos`, `baby-blues`, `reproduccion-asistida-fiv`).
- [x] Actualizar `_data/especialidades/infertilidad.yml` y `_data/especialidades/psicologia-perinatal.yml` (señal Valencia + Online y `articulos_relacionados`).
- [x] Verificar build limpio con `bundle exec jekyll build` y comprobar HTML generado (canonicals, titles, redirección y exclusión de `sitemap.xml`).

## 3. Evidencia Observada
- `bundle exec jekyll build`: compilación limpia en `0.192 s` (código `0`).
- Redirección verificada: `_site/bienestar emocional/2026/01/10/ansiedad-vs-estres/index.html` generado (`647 B`) con `noindex, follow`, canonical `https://alexandrabarroso.com/bienestar-emocional/2026/01/10/ansiedad-vs-estres/` y `meta refresh`; confirmado ausente en `_site/sitemap.xml` (solo figura la URL canónica con guion).
- Títulos móviles (≤ 60 caracteres), meta-descripciones y `rel="canonical"` en `https://` verificados en `_site/blog/` para los 3 posts Quick Win.
- Enlazado interno y señal Valencia + Online verificados en `_site/infertilidad/index.html` (`fallos-implantacion-embarazos-bioquimicos-trauma`: 1, `Valencia`: 4) y `_site/psicologia-perinatal/index.html` (`parto-traumatico-tept-posparto-terapia-emdr`: 2, `Valencia`: 3).

## 4. Siguiente Paso (Manual en Consola)
- Confirmar **Enforce HTTPS** en GitHub Pages Settings.
- Solicitar indexación en Google Search Console para `/blog/parto-traumatico-tept-posparto-terapia-emdr/`, las 3 landings de Europa y los 9 posts del 9 de diciembre.

### Archivo del FTD (2026-12-22)

El seguimiento vigente figura en el [estado SEO](../seo/estado-actual.md). El FTD del 21 de diciembre registra la activación de HTTPS.
