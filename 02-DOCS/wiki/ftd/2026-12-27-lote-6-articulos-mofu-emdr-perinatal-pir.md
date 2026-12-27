---
author: Antonio Lu Lee
branch: main
date: "2026-12-27"
status: done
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
- [x] Redactar los 6 artículos MOFU en paralelo.
- [x] Integrar enlaces en landings pilar y `llms.txt`.
- [x] `bundle exec jekyll build` y `node 01-TOOLS/audit-seo-health.mjs --strict-length` con 0 errores y 0 avisos.
- [x] Auditoría deontológica independiente 6/6 `APROBADO`.
- [x] Publicar en GitHub Pages (`git push`) y verificar HTTP 200 + canónica + `sitemap.xml` en producción.

## Evidence
- **Documentación:** guardado [keyword-research-mofu-emdr-perinatal-fertilidad.md](../seo/keyword-research-mofu-emdr-perinatal-fertilidad.md) (20 keywords MOFU, 5 Quick Wins en Top 10, Top 6 publicado y backlog de 14 piezas) y enlazado en `02-DOCS/wiki/index.md` y `02-DOCS/wiki/seo/estado-actual.md`.
- **Redacción paralela (`task-285`):** 6 artículos entre `1.643` y `1.961` palabras, todos con `seo_title ≤ 56` y `seo_description ≤ 153`.
- **Build Jekyll y auditoría SEO estricta (`--strict-length`):** compilado en `0.498 s` (exit `0`). `ALL_SEO_HEALTH_CHECKS_PASSED` con `0` errores y `0` avisos: **95 páginas indexables**, **86 URLs en `sitemap.xml`**, **355 bloques JSON-LD**, **453 `<img>`**, **5.641 enlaces internos sin roturas**.
- **Auditoría deontológica independiente (`6/6 APROBADO`):**
  - 5/6 `APROBADO` en la primera pasada (incluyendo respeto colegial íntegro en `PIR vs. PGS` y cero atribución de PGS a Alexandra).
  - En `toc-posparto-tratamiento-epr-emdr-pensamientos-intrusivos.md` se detectó y corrigió la cita de *Fairbrother et al. (2022)* (`Fairbrother, N., Collardeau, F., Woody, S. R., Wolfe, D. A., & Fawcett, J. M.`, `PMID 35235718`, `DOI 10.4088/JCP.21m14006`) → re-auditoría **`APROBADO`**. *(Nota: conviene replicar esa misma corrección bibliográfica en el post antiguo del 13 nov `pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe.md:157` en una próxima limpieza).*
  - Además se alineó `cta_cluster` (`emdr` → `trauma_apego`, `fertilidad` → `infertilidad`) y el handle WHO IRIS (`10665/85119`).
- **Despliegue y producción (`commit 34cbae9`):** workflow GitHub Pages completado en `54 s` (`✓`). `https://alexandrabarroso.com/sitemap.xml` → **HTTP 200 | 86 URLs**. **6/6 URLs** → **HTTP 200 + canónica exacta + presencia confirmada en `sitemap.xml`**.

## Next
- Regenerar las **6 portadas temporales** listadas arriba (junto con las 14 de la expansión internacional, 20 en total) cuando se restablezca la cuota HTTP 429 de `image-generator`.
- Reevaluar en GSC (21 ene 2027) las impresiones/clics de las nuevas piezas antes de ejecutar la Oleada 2 del backlog documentado en `keyword-research-mofu-emdr-perinatal-fertilidad.md`.
