---
author: Antonio Lu Lee
branch: enlaces-tocofobia
status: completed
---
# Refuerzo de enlazado contextual hacia `/blog/tocofobia-panico-al-parto-causas-tratamiento/`

## Intent
Sacar a `/blog/tocofobia-panico-al-parto-causas-tratamiento/` (pos. `14,2` y 1 clic en <12 días según `auditoria-search-console-2026-12-21.md`, pero con solo `2` enlaces contextuales entrantes en `HEAD`) del fondo del grafo de enlazado interno trabajando en un worktree aislado (`.worktrees/enlaces-tocofobia`) para no interferir con la sesión paralela activa en `main`.

## Scope
- **Incluido:**
  - `_data/especialidades/psicologia-perinatal.yml` (`articulos_relacionados`)
  - `_posts/2026-11-13-parto-traumatico-tept-posparto-terapia-emdr.md`
  - `_posts/2026-12-09-embarazo-arcoiris-miedo-hipervigilancia-tras-perdida.md`
  - `_posts/2026-12-09-maternidad-en-el-extranjero-sin-tribu-posparto.md`
  - `_posts/2026-12-21-miedo-embarazo-tras-fiv-infertilidad.md`
  - `_posts/2026-12-22-dar-a-luz-otro-idioma-extranjero-parto-traumatico-emdr.md`
- **Excluido:**
  - `02-DOCS/wiki/index.md` (se omite en esta rama para evitar conflicto de merge con la sesión paralela en `main`).
  - Los 13 avisos de `--strict-length` y `/duelo/` (ya resueltos en el working tree de la sesión paralela en `main`).
  - `git commit` / `git merge` sin confirmación explícita del usuario.

## Checklist
- [x] Crear worktree aislado `.worktrees/enlaces-tocofobia` en la rama `enlaces-tocofobia` desde `HEAD` (`13a2b6a`).
- [x] Añadir 6 enlaces contextuales semánticos hacia `/blog/tocofobia-panico-al-parto-causas-tratamiento/` desde `/psicologia-perinatal/` y 5 artículos perinatales/expat.
- [x] Compilar Jekyll (`bundle exec jekyll build`) y ejecutar `node 01-TOOLS/audit-seo-health.mjs` en el worktree.
- [x] Verificar el diff deontológico (`0` PGS, `0` claims garantistas, avisos sanitarios intactos).

## Evidence
- **Build Jekyll (`bundle exec jekyll build`):** `done in 0.582 seconds.` (`exit 0`).
- **Auditoría SEO offline (`node 01-TOOLS/audit-seo-health.mjs`):**
  - `55` páginas indexables escaneadas, `46` URLs en `_site/sitemap.xml`.
  - `195` bloques JSON-LD válidos, `225` `<img>` verificadas.
  - `2921` enlaces internos verificados (`+6` frente a `2915`), **`0` rotos**.
  - `/blog/tocofobia-panico-al-parto-causas-tratamiento/` sale del Top 10 de URLs menos enlazadas contextualmente (`2` → `8` enlaces contextuales en el worktree; `9` al fusionarse con `main`).
  - Resultado: **`ALL_SEO_HEALTH_CHECKS_PASSED` (`exit 0`)**.
- **Verificación deontológica sobre el diff:** `DEONTOLOGY_DIFF_CLEAN` (anclas semánticas descriptivas, sin `PGS` ni promesas garantistas).

## Next
- Cuando la sesión paralela cierre y haga commit en `main`, commitear esta rama (`enlaces-tocofobia`), fusionarla en `main`, enlazar este FTD en `02-DOCS/wiki/index.md` y eliminar el worktree `.worktrees/enlaces-tocofobia`.
