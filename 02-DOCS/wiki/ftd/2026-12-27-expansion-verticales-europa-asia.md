---
author: Antonio Lu Lee
branch: main
date: "2026-12-27"
status: done
---
# Expansión de Verticales Internacionales — Europa (4) + Asia-Pacífico (3) (27 dic 2026)

## Intent
Replicar el estándar clínico, SEO/GEO, deontológico y de *topic cluster* de `/psicologa-espanola-suiza/` en:
- **4 mercados europeos existentes:** Londres (`/psicologa-espanola-londres/`), Berlín (`/psicologa-espanola-berlin/`), París (`/psicologa-espanola-francia/`) y Países Bajos (`/psicologa-espanola-paises-bajos/`).
- **3 mercados nuevos de Asia-Pacífico (mañanas en España `CET/CEST`):** Tokio (`/psicologa-espanola-tokio/`), Singapur (`/psicologa-espanola-singapur/`) y Hong Kong (`/psicologa-espanola-hong-kong/`).

## Scope
- **Incluido:**
  - 3 landings nuevas (`.md` + `.yml`) para Tokio, Singapur y Hong Kong.
  - 4 landings europeas actualizadas (`.yml`) al estándar Suiza.
  - 28 artículos satélite nuevos en `_posts/` (4 por mercado: seguros/sistema local, embarazo/posparto, fertilidad/FIV, soledad/burnout/duelo migratorio).
  - 28 portadas `1200x675` WebP en `assets/images/blog/` (14 generadas con `image-generator` + 14 copias temáticas temporales tras límite de cuota HTTP 429; ver listado abajo).
  - Actualización de `_data/especialidades/psicologa-espanola-extranjero.yml`, `_data/especialidades/psicologa-espanola-suiza.yml`, `_data/site.yml`, `llms.txt`, `01-TOOLS/audit-seo-health.mjs` y wiki (`estrategia-expansion-internacional-europa-asia.md`).
  - `JEKYLL_ENV=production ~/.rbenv/shims/bundle exec jekyll build` y `node 01-TOOLS/audit-seo-health.mjs --strict-length`.
  - Auditoría deontológica independiente 7/7 `APROBADO`.
  - Commits, `git push` y verificación HTTP 200 + `sitemap.xml` en producción.
- **Excluido:**
  - Envío manual de altas en directorios y backlinks (a cargo del usuario).
  - Regeneración de las 14 portadas temporales cuando se restablezca la cuota de `image-generator` (~5 h).

## Portadas Temporales Pendientes de Regeneración (14/28)
*(Límite de cuota `RESOURCE_EXHAUSTED` HTTP 429 alcanzado tras generar 14 imágenes nuevas con `image-generator`; copiadas temáticamente 1-a-1 para mantener estética 100 % homogénea, 0 enlaces rotos y poder sustituirlas después sin cambiar frontmatter ni URLs)*:
1. `embarazo-posparto-alemania-elternzeit-hebamme.webp` ← `maternidad-extranjero-posparto.webp`
2. `embarazo-posparto-paises-bajos-kraamzorg.webp` ← `matrescencia-crisis-identidad-posparto.webp`
3. `fiv-fertilidad-espana-desde-londres.webp` ← `reproduccion-asistida-fiv-extranjero.webp`
4. `pma-fiv-espana-desde-francia.webp` ← `fiv-ovodonacion-espana-desde-suiza.webp`
5. `fiv-fertilidad-espana-desde-paises-bajos.webp` ← `ansiedad-betaespera-fiv.webp`
6. `fertilidad-fiv-japon-tokio-espanol.webp` ← `embarazo-tras-fiv-miedo.webp`
7. `fertilidad-fiv-singapur-apoyo-psicologico.webp` ← `reproduccion-asistida-fiv.webp`
8. `soledad-duelo-migratorio-londres-espanola.webp` ← `duelo-migratorio-extranjero.webp`
9. `soledad-invierno-alemania-espanola.webp` ← `soledad-amigos-suiza-espanola.webp`
10. `soledad-paris-francia-espanola.webp` ← `terapia-lengua-materna-emdr.webp`
11. `soledad-amsterdam-paises-bajos-espanola.webp` ← `sindrome-impostora-otro-idioma-extranjero.webp`
12. `soledad-choque-cultural-tokio-japon.webp` ← `ansiedad-vs-estres.webp`
13. `soledad-presion-laboral-singapur-expat.webp` ← `ruptura-pareja-extranjero.webp`
14. `estres-soledad-hong-kong-espanola.webp` ← `apego-ansioso-relaciones.webp`

## Checklist
- [x] Completar redacción de 7 mercados + 28 artículos satélite (`task-99`).
- [x] Completar 28/28 portadas `1200x675` WebP (14 nuevas + 14 copias temáticas temporales).
- [x] Integrar `_data/site.yml`, `llms.txt`, `psicologa-espanola-extranjero.yml`, `psicologa-espanola-suiza.yml`, `audit-seo-health.mjs` y estrategia en wiki.
- [x] `bundle exec jekyll build` y `node 01-TOOLS/audit-seo-health.mjs --strict-length` con 0 errores y 0 avisos.
- [x] Auditoría deontológica independiente 7/7 `APROBADO`.
- [x] Publicar en GitHub Pages (`git push`) y verificar HTTP 200 + canónica + `sitemap.xml` en producción.

## Evidence
- **Compilación y auditoría SEO estricta (`--strict-length`):** `JEKYLL_ENV=production ~/.rbenv/shims/bundle exec jekyll build` completado en `0.422 s` (exit 0). `node 01-TOOLS/audit-seo-health.mjs --strict-length` → **`ALL_SEO_HEALTH_CHECKS_PASSED`** con `0` errores y `0` avisos: **89 páginas indexables**, **80 URLs en `sitemap.xml`**, **331 bloques JSON-LD validados**, **417 etiquetas `<img>` verificadas** y **5.269 enlaces internos sin roturas**.
- **Auditoría deontológica independiente (`7/7 APROBADO`):**
  - Primera pasada: **4/4 mercados europeos `APROBADO`** (Londres, Berlín, París, Países Bajos) con 0 bloqueantes.
  - Hallazgos corregidos en Asia-Pacífico: Tokio (*Yorisoi Hotline* `0120-279-338`: `24h en japonés; idiomas extranjeros incl. español: 10:00–22:00 JST, opción 2`, errata `Maternar`, DOI `10.7565/landp.2013.005`); Singapur (`National Mindline 1771` / WhatsApp `+65 6669 1771` sustituyendo el discontinuado `6389 2222`, y redacción `desde tu número de Singapur (+65) o de España`); Hong Kong (reforma **CHRT** vigente desde el `1 dic 2025` que eliminó el límite estatutario de 10 años para uso propio y fijó *counselling* desde los 5 años, línea gubernamental `18111`, y suavizado `"ofrece alta seguridad médica"`). Sincronizado también `_data/especialidades/psicologa-espanola-extranjero.yml`.
  - Segunda pasada de cierre sobre Asia-Pacífico: **Tokio `APROBADO`**, **Singapur `APROBADO`**, **Hong Kong `APROBADO`** (`0` blockers en los 3).
- **Commits y despliegue en GitHub Pages:**
  - `e210543` — `docs(seo): añadir fuentes de backlinks de Suiza al plan off-page`
  - `23f263a` — `feat(seo): replicar vertical Suiza en Europa (Londres, Berlín, Francia, Países Bajos) y Asia-Pacífico (Tokio, Singapur, Hong Kong)` (74 archivos, +5.464 / -323 líneas).
  - Workflow de GitHub Pages completado con éxito en `47 s` (`✓`).
- **Verificación en vivo en producción (`https://alexandrabarroso.com`):**
  - `https://alexandrabarroso.com/sitemap.xml` → **HTTP 200 | 80 URLs**.
  - **35/35 URLs** (7 landings + 28 artículos satélite) → **HTTP 200 + etiqueta `<link rel="canonical">` exacta + presencia confirmada en `sitemap.xml`**.

## Next
- Regenerar las **14 portadas temporales** listadas arriba con `image-generator` cuando se restablezca la cuota HTTP 429 (~5 h), manteniendo los mismos nombres de archivo `.webp`.
- Ejecutar las altas externas/backlinks (a cargo del usuario) usando las guías de seguros/sistemas sanitarios locales como *linkable assets*.
