---
author: Antonio Lu Lee
branch: main
date: "2026-12-27"
status: active
---
# Documentación Keyword Research MOFU + Lote de 6 Artículos MOFU (27 dic 2026)

## Intent
1. Documentar en la wiki el mapa completo de 20 keywords informacionales MOFU cercanas a la transacción (EMDR, Perinatal, Fertilidad/Duelo y Pricing Power PIR) junto con los 5 Quick Wins en Top 10 y el backlog de 14 temas futuros.
2. Publicar el Top 6 priorizado por ROI (objeciones de compra EMDR, tratamiento TOC posparto, rabia posparto, comparativa respetuosa PIR vs. PGS + reembolso, y EMDR en duelo gestacional/trauma reproductivo).

## Scope
- **Incluido:**
  - `02-DOCS/wiki/seo/keyword-research-mofu-emdr-perinatal-fertilidad.md` (+ enlaces en `02-DOCS/wiki/index.md` y `02-DOCS/wiki/seo/estado-actual.md`).
  - 6 nuevos artículos en `_posts/2026-12-27-*.md`.
  - 6 portadas temporales `1200x675` WebP en `assets/images/blog/` (pendientes de regeneración cuando se restablezca la cuota HTTP 429 de `image-generator`).
  - Enlaces en `articulos_relacionados` de `terapia-emdr.yml`, `psicologia-perinatal.yml`, `duelo-gestacional.yml`, `infertilidad.yml` y cuerpo de `toc.yml`, más `llms.txt`.
  - Build Jekyll, auditoría SEO estricta (`--strict-length`), auditoría deontológica independiente 6/6 `APROBADO`, commit, push y verificación HTTP 200 en producción.

## Portadas Temporales Pendientes de Regeneración (6 nuevas, además de las 14 anteriores)
1. `cuantas-sesiones-emdr-duracion.webp` ← `como-funciona-terapia-emdr-online.webp`
2. `que-se-siente-despues-sesion-emdr.webp` ← `hablar-trauma-como-actua-emdr.webp`
3. `toc-posparto-tratamiento-epr-emdr.webp` ← `pensamientos-intrusivos-posparto.webp`
4. `rabia-ira-posparto-sin-culpa.webp` ← `baby-blues-depresion-posparto.webp`
5. `psicologo-clinico-pir-vs-pgs-reembolso.webp` ← `trauma-relacional-t-minuscula.webp`
6. `emdr-duelo-gestacional-trauma-reproductivo.webp` ← `duelo-perinatal-gestacional.webp`

## Checklist
- [x] Guardar `02-DOCS/wiki/seo/keyword-research-mofu-emdr-perinatal-fertilidad.md` y enlazar en wiki.
- [x] Crear 6 portadas temporales `1200x675` WebP verificadas.
- [ ] Redactar los 6 artículos MOFU en paralelo.
- [x] Integrar enlaces en landings pilar y `llms.txt`.
- [ ] `bundle exec jekyll build` y `node 01-TOOLS/audit-seo-health.mjs --strict-length` con 0 errores y 0 avisos.
- [ ] Auditoría deontológica independiente 6/6 `APROBADO`.
- [ ] Publicar en GitHub Pages (`git push`) y verificar HTTP 200 + canónica + `sitemap.xml` en producción.

## Evidence
*(Se completará tras finalizar redacción, auditoría y despliegue).*

## Next
*(Se completará al cerrar el despliegue).*
