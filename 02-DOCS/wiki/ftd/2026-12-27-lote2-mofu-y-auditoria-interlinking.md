---
author: Antonio Lu Lee
branch: main
date: "2026-12-27"
status: done
---
# Lote 2 MOFU (6 Artículos) + Auditoría Global de Interlinking y Anti-Canibalización (27 dic 2026)

## Intent
1. Crear y publicar 6 nuevos artículos MOFU de alta intención y baja competencia para empujar landings infradotadas (`/duelo/`, `/trauma-apego/`, `/psicologa-espanola-extranjero/`, `/infertilidad/` y `/psicologia-perinatal/`).
2. Auditar y mejorar el interlinking global y prevenir canibalización en las **101 páginas indexables** (`92` URLs en sitemap).

## Portadas Temporales Pendientes de Regeneración (6 nuevas, total acumulado: 26)
1. `duelo-complicado-cuando-pedir-ayuda.webp` ← `duelo-desautorizado-primer-trimestre.webp`
2. `duelo-a-distancia-extranjero.webp` ← `duelo-migratorio-extranjero.webp`
3. `apego-evitativo-pareja-terapia.webp` ← `apego-ansioso-relaciones.webp`
4. `heridas-infancia-padres-inmaduros.webp` ← `trauma-relacional-t-minuscula.webp`
5. `psicologo-independiente-clinica-fiv.webp` ← `infertilidad-pareja-crisis.webp`
6. `ansiedad-nocturna-posparto-bebe.webp` ← `embarazo-arcoiris-miedo.webp`

## Checklist
- [x] Crear 6 portadas temporales `1200x675` WebP verificadas.
- [x] Redactar los 6 artículos MOFU en paralelo (`task-364`).
- [x] Corregir cita *Fairbrother et al. (2022)* en `_posts/2026-11-13-pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe.md:157`.
- [x] Integrar enlaces en `duelo.yml`, `trauma-apego.yml`, `infertilidad.yml`, `psicologia-perinatal.yml`, `psicologa-espanola-extranjero.yml` y `llms.txt`.
- [x] Ejecutar análisis global de interlinking y anti-canibalización + aplicar mejoras (0 posts con <4 ctx, 0 pares críticos de `seo_keywords` transaccionales, categorías alineadas al filtro del blog).
- [x] Guardar [auditoria-interlinking-canibalizacion-2026-12-27.md](../seo/auditoria-interlinking-canibalizacion-2026-12-27.md).
- [x] Confirmar auditoría deontológica independiente 6/6 `APROBADO`.
- [x] `bundle exec jekyll build` y `node 01-TOOLS/audit-seo-health.mjs --strict-length` con 0 errores y 0 avisos.
- [x] Publicar en GitHub Pages (`git push`) y verificar HTTP 200 + canónica + `sitemap.xml` en producción.

## Evidence (actualización producción)
- **Commit `dd8ae39`:** GitHub Pages `✓` (`48 s`).
- **`https://alexandrabarroso.com/sitemap.xml`:** HTTP 200 (`92` URLs).
- **Verificación en vivo:** **6/6 URLs** con HTTP 200, `<link rel="canonical">` exacto y presencia confirmada en `sitemap.xml`.

## Next
- Regenerar las **26 portadas WebP temporales acumuladas** (14 expansión internacional + 6 Lote 1 MOFU + 6 Lote 2 MOFU) cuando se restablezca la cuota HTTP 429 de `image-generator`.
- Solicitar indexación manual en Search Console para las landings de Asia y los artículos MOFU nuevos mientras avanzan los backlinks externos.

## Evidence
- **Lote 2 MOFU (`task-364`):** 6 artículos entre `1.664` y `1.853` palabras (`seo_title ≤ 56`, `seo_description ≤ 150`).
- **Auditoría deontológica independiente (`task-378`):** **6/6 `APROBADO` con 0 bloqueantes** (incluyendo respeto colegial íntegro en `psicologo-independiente-clinica-fertilidad-fiv-ventajas.md` y no diagnóstico de terceros en `heridas-de-infancia-padres-emocionalmente-inmaduros-terapia-adultos.md`).
- **Build Jekyll y auditoría SEO estricta (`--strict-length`):** compilado en `0.62 s` (exit `0`). `ALL_SEO_HEALTH_CHECKS_PASSED` (`0` errores, `0` avisos): **101 páginas indexables**, **92 URLs en `sitemap.xml`**, **379 bloques JSON-LD**, **489 `<img>`**, **6.039 enlaces internos verificados (0 rotos)**.
- **Mejoras de interlinking y anti-canibalización:** `0` posts con `<4` enlaces contextuales entrantes (bajó de `6` a `0`), `0` pares críticos de `seo_keywords` transaccionales en posts antiguos (bajó de `5` a `0`), `0` `seo_title` duplicados, hubs globales conectados a Tokio/Singapur/Hong Kong (`13 → 16` ctx c/u) y 3 categorías del Lote 1 alineadas al filtro del blog.
