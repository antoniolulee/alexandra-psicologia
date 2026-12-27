---
author: Antonio Lu Lee
branch: main
date: "2026-12-28"
status: done
---
# Lote 3 MOFU (6 Artículos) + 3 Micro-refuerzos On-Page (28 dic 2026)

## Intent
1. Cerrar el backlog MOFU pendiente en EMDR, Salud Perinatal, Fertilidad/FIV y Duelo Gestacional mediante **6 nuevos artículos** sin canibalización.
2. Ejecutar los **3 micro-refuerzos on-page** en posts ya publicados (`tocofobia`, `embarazo-arcoiris` y `como-funciona-terapia-emdr-online-adultos`) + limpieza anti-canibalización en `parto-traumatico` y `duelo-genetico-ovodonacion`.
3. Reforzar el interlinking hacia `/duelo/` y asegurar `≥ 4` enlaces contextuales entrantes en cada nuevo artículo.

## Artículos Nuevos (Lote 3)
1. `_posts/2026-12-28-emdr-vs-terapia-cognitivo-conductual-diferencias.md` → `/terapia-emdr/`, `/trauma-apego/`
2. `_posts/2026-12-28-cesarea-de-urgencia-duelo-parto-no-vivido-trauma-emdr.md` → `/terapia-emdr/`, `/psicologia-perinatal/`
3. `_posts/2026-12-28-cuando-ir-al-psicologo-en-el-embarazo-psicologa-perinatal.md` → `/psicologia-perinatal/`, `/sobre-mi/`
4. `_posts/2026-12-28-ansiedad-antes-transferencia-embrionaria-miedo-puncion-fiv.md` → `/infertilidad/`, `/terapia-emdr/`
5. `_posts/2026-12-28-como-contarle-a-mi-hijo-que-es-de-ovodonacion-guia-por-edades.md` → `/infertilidad/`
6. `_posts/2026-12-28-como-superar-un-aborto-diferido-duelo-tras-legrado.md` → `/duelo-gestacional/`, `/duelo/`, `/terapia-emdr/`

## Portadas Temporales Pendientes de Regeneración (6 nuevas, total acumulado: 32)
`image-generator` devolvió HTTP 429 `RESOURCE_EXHAUSTED` (reset ~30 min) en la sonda previa. Se copiaron 6 portadas `1200x675` WebP existentes y distintas como respaldo temporal:
1. `emdr-vs-tcc-diferencias.webp` ← `hablar-trauma-como-actua-emdr.webp`
2. `cesarea-urgencia-duelo-parto.webp` ← `parto-traumatico-emdr.webp`
3. `cuando-ir-psicologo-embarazo.webp` ← `tocofobia-panico-parto.webp`
4. `ansiedad-transferencia-puncion-fiv.webp` ← `ansiedad-betaespera-fiv.webp`
5. `contar-ovodonacion-hijo-edades.webp` ← `duelo-genetico-ovodonacion.webp`
6. `aborto-diferido-duelo-legrado.webp` ← `duelo-perinatal-gestacional.webp`

## Checklist
- [x] Probar cuota de `image-generator` y aplicar respaldo de 6 portadas WebP `1200x675` verificadas.
- [x] Redactar los 6 artículos MOFU nuevos con categorías válidas de `blog/index.html`, `seo_title ≤ 53` y `seo_description ≤ 147`.
- [x] Aplicar los 3 micro-refuerzos (`tocofobia`, `embarazo-arcoiris`, `como-funciona-terapia-emdr-online-adultos`) + limpieza anti-canibalización (`parto-traumatico`, `duelo-genetico-ovodonacion`) + enlaces recíprocos en posts hermanos.
- [x] Integrar en `terapia-emdr.yml`, `psicologia-perinatal.yml`, `infertilidad.yml`, `duelo-gestacional.yml`, `duelo.yml`, `llms.txt` y `keyword-research-mofu-emdr-perinatal-fertilidad.md`.
- [x] Auditoría deontológica independiente (9/9 `APROBADO`).
- [x] Build Jekyll + `node 01-TOOLS/audit-seo-health.mjs --strict-length` (0 errores, 0 avisos, `98` URLs en sitemap, `≥ 4` enlaces contextuales entrantes en los 6 nuevos posts).
- [x] Publicar en `origin/main` y verificar HTTP 200 + canonical + `sitemap.xml` en producción.

## Evidence (actualización producción)
- **Commit `a22a83c`:** GitHub Pages `✓` (`1m12s`).
- **`https://alexandrabarroso.com/sitemap.xml`:** HTTP 200 (`98` URLs).
- **Verificación en vivo:** **6/6 URLs** con HTTP `200`, `<link rel="canonical">` exacto y presencia confirmada en `sitemap.xml` (`sm:1`).

## Evidence
- **Auditoría deontológica independiente (`85733dc1-ac70-4e3f-91c3-099659f967cb`):** **9/9 `APROBADO`** tras corregir 2 bloqueantes factuales sobre la clasificación de EMDR en APA 2017/2025 (recomendación condicional, no fuerte/primera elección) y precisar el alcance de NICE NG116 (adultos >3 meses tras trauma no bélico). También se matizó *"eficacia comparable"* en `como-funciona-terapia-emdr-online-adultos` y se añadieron teléfonos de Suiza (`144 / 112 / 143`).
- **Build Jekyll:** compilado en `0,50 s` (exit `0`).
- **Auditoría SEO estricta (`--strict-length`):** `ALL_SEO_HEALTH_CHECKS_PASSED` (`0` errores, `0` avisos):
  - **107 páginas indexables**, **98 URLs en `sitemap.xml`**, **403 bloques JSON-LD**, **525 `<img>`**, **6.443 enlaces internos verificados (0 rotos)**, **0 `seo_title` duplicados**.
  - Enlaces contextuales entrantes de los 6 nuevos posts: `emdr-vs-tcc` (**11**), `cesarea-de-urgencia` (**30**), `cuando-ir-psicologo-embarazo` (**29**), `ansiedad-transferencia-puncion` (**9**), `contar-ovodonacion` (**9**), `aborto-diferido` (**30**).
  - `/duelo/` subió de `11 → 12` enlaces contextuales entrantes.

## Next
- Regenerar las **32 portadas WebP temporales acumuladas** (14 expansión internacional + 6 Lote 1 + 6 Lote 2 + 6 Lote 3) cuando se libere la cuota de `image-generator`.
- Evaluar en GSC (21 ene 2027) indexación e impresiones de los clústeres internacionales y de los 3 lotes MOFU.
