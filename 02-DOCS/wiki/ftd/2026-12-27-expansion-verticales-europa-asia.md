---
author: Antonio Lu Lee
branch: main
date: "2026-12-27"
status: active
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
- [ ] Completar redacción de 7 mercados + 28 artículos satélite (`task-99`).
- [x] Completar 28/28 portadas `1200x675` WebP (14 nuevas + 14 copias temáticas temporales).
- [x] Integrar `_data/site.yml`, `llms.txt`, `psicologa-espanola-extranjero.yml`, `psicologa-espanola-suiza.yml`, `audit-seo-health.mjs` y estrategia en wiki.
- [ ] `bundle exec jekyll build` y `node 01-TOOLS/audit-seo-health.mjs --strict-length` con 0 errores y 0 avisos.
- [ ] Auditoría deontológica independiente 7/7 `APROBADO`.
- [ ] Publicar en GitHub Pages (`git push`) y verificar HTTP 200 + canónica + `sitemap.xml` en producción.

## Evidence
*(Se completará tras finalizar compilación, auditoría deontológica y despliegue).*

## Next
*(Se completará al cerrar el despliegue).*
