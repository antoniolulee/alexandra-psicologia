---
author: Antonio Lu Lee
branch: main
date: "2026-12-22"
status: done
---
# Plan integral de acciones recomendadas tras auditoría GSC (21–22 dic 2026)

## Intent
Ejecutar todas las acciones recomendadas derivadas de la auditoría de Google Search Console del 21 de diciembre de 2026 (`02-DOCS/wiki/seo/auditorias/auditoria-search-console-2026-12-21.md`) bajo un modelo de coordinador/verificador con subagentes especializados y partición estricta de archivos:
1. Empujar `/psicologa-espanola-suiza/` al Top 10 alineando su snippet con las 4 queries con clic en GSC y añadiendo enlazado interno recíproco desde landings europeas y artículos expat.
2. Facilitar la indexación de `/blog/parto-traumatico-tept-posparto-terapia-emdr/` y las landings de Ola 2 Europa (`/psicologa-espanola-francia/`, `/psicologa-espanola-paises-bajos/`), además de automatizar la detección de URLs huérfanas y sin impresiones (`01-TOOLS/audit-seo-health.mjs` + mejoras en `01-TOOLS/gsc-query.mjs`).
3. Preparar las fichas listas para copiar y pegar de los bloqueantes off-page (COPCV, Asociación EMDR España, `sameAs` Doctoralia) y 4 directorios expat europeos (`TherapyRoute`, `It's Complicated`, `Psico.org`, `Expat.com`).
4. Resolver la canibalización entre `/duelo-gestacional/` y `_posts/2026-11-13-duelo-perinatal-gestacional-fases-apoyo.md` separando intención informacional vs. transaccional.
5. Enriquecer el evento GA4 `generate_lead` (`_includes/scripts.html`), actualizar la guía `search-console-api.md` y documentar la receta de cruce por país/URL.
6. Añadir compatibilidad horaria con Costa Este de EE. UU. (`EST/EDT`, `-6h`) en `/psicologa-espanola-extranjero/` y replicar el formato ganador de diciembre con 2 nuevos artículos satélite (baja maternal de 14 semanas en Suiza y dar a luz en otro idioma en el extranjero / EMDR) con portadas WebP `1200x675` únicas y `llms.txt` actualizado.

## Scope
- **Incluido:**
  - `_data/especialidades/psicologa-espanola-suiza.yml`, `londres`, `berlin`, `francia`, `paises-bajos`, `extranjero` y `duelo-gestacional`.
  - Actualización de enlazado interno/snippets en 8 posts existentes (`duelo-perinatal-gestacional-fases-apoyo`, `parto-traumatico-tept-posparto-terapia-emdr`, `maternidad-en-el-extranjero-sin-tribu-posparto`, `duelo-migratorio-mujeres-espanolas-extranjero`, `terapia-lengua-materna-extranjero-emdr`, `reproduccion-asistida-fiv-viviendo-en-el-extranjero`, `sindrome-impostora-autoexigencia-trabajar-otro-idioma`, `tocofobia-panico-al-parto-causas-tratamiento`).
  - 2 nuevos artículos satélite (`2026-12-22-baja-maternal-14-semanas-suiza-culpa-posparto.md`, `2026-12-22-dar-a-luz-otro-idioma-extranjero-parto-traumatico-emdr.md`) y sus portadas únicas `1200x675` WebP en `assets/images/blog/`.
  - `llms.txt`, `_includes/scripts.html`, `01-TOOLS/gsc-query.mjs` y `01-TOOLS/audit-seo-health.mjs`.
  - `02-DOCS/wiki/seo/search-console-api.md`, `02-DOCS/wiki/seo/offpage/plantillas.md`, `02-DOCS/wiki/seo/offpage/estrategia.md`, `02-DOCS/wiki/seo/estrategia-captacion-espanolas-europa.md` y `02-DOCS/wiki/index.md`.
- **Excluido:**
  - `git commit` / `git push` sin confirmación explícita del usuario.
  - Acciones que exijan credenciales o sesiones personales externas (login en COPCV, EMDR España, Doctoralia, GSC o generación de `01-TOOLS/keys/gsc-credentials.json`).
  - Los `13` avisos informativos menores restantes (>58/>155 hasta 65/162 chars) fuera de los 16 errores duros.

## Checklist
- [x] Subagente 1: Optimizar landings de Suiza, Londres, Berlín, Francia, Países Bajos y hub europeo (+ EE. UU. `EST/EDT`) · Validado en `_site/` (`T=48–57`, `D=144–153`, enlaces recíprocos a `/psicologa-espanola-suiza/`).
- [x] Subagente 2: Desambiguar duelo perinatal vs. `/duelo-gestacional/`, optimizar `parto-traumatico`, reforzar enlaces en 6 posts expat/perinatal y corregir hallazgos de la auditoría deontológica · Validado en `_site/` (`T=51–58`, `D=143–151`).
- [x] Subagente 3: Redactar y optimizar GEO/AEO 2 nuevos satélites europeos y actualizar `llms.txt` · Validado en `_site/` y veredicto `APROBADO`.
- [x] Subagentes 4a/4b + Coordinador: Generar, convertir a `1200x675` WebP (`-quality 82`) e inspeccionar visualmente las 2 portadas nuevas · `POSTS=31 UNIQUE_IMAGES=31 MISSING=0 DUPS=0`.
- [x] Subagente 5: Mejorar `01-TOOLS/gsc-query.mjs`, crear `01-TOOLS/audit-seo-health.mjs`, enriquecer GA4 en `_includes/scripts.html` y actualizar docs API + Sección 6 del kit off-page · `SYNTAX_OK`, `0` rotos y `SEC6_COUNT=1`.
- [x] Build CSS (`npm run build:css`), build Jekyll (`bundle exec jekyll build`) y auditoría sobre `_site/` · CSS `473ms` (`0`), Jekyll `0.413s` (`0`), `17/17` páginas tocadas OK, `195` JSON-LD válidos, `225` `<img>` Zero-CLS, `2915` enlaces (`0` rotos).
- [x] Auditoría deontológica independiente en modo solo lectura (`auditor-deontologico-verificador`) · Veredicto global actualizado **`APROBADO` (8/8)** tras remediar 2 hallazgos bloqueantes heredados en `duelo-perinatal` y `duelo-gestacional.yml`.
- [x] Recorte de los 16 errores duros de longitud (`>65/>165` chars) en los 15 archivos legados (`index.html`, `_data/seo.yml`, `sobre-mi.md`, `blog/index.html`, 3 posts y 8 especialidades) · `ALL_SEO_HEALTH_CHECKS_PASSED` (`exit 0`) y verificación deontológica **`APROBADO` (15/15)**.
- [x] Actualizar `estrategia-captacion-espanolas-europa.md`, `02-DOCS/wiki/index.md` y cerrar evidencia en este FTD.

## Evidence
- **Build CSS (`npm run build:css`):** `Done in 473ms.` (exit `0`).
- **Build Jekyll final (`zsh -ic "bundle exec jekyll build"`):** `done in 0.413 seconds.` (exit `0`, `0` errores/advertencias).
- **Portadas editoriales (`assets/images/blog/`):**
  - `baja-maternal-suiza-posparto.webp`: `WEBP 1200x675` (`72738B`, `71K`), inspeccionada visualmente (sin texto ni artefactos).
  - `parto-otro-idioma-extranjero-emdr.webp`: `WEBP 1200x675` (`95148B`, `93K`), inspeccionada visualmente (sin texto ni artefactos).
  - Verificación global de posts: `POSTS=31 UNIQUE_IMAGES=31 MISSING=0 DUPS=0`.
- **Metadatos renderizados en `_site/` (`17/17` páginas creadas/modificadas → `ALL_EDITED_OK=True`):**
  - `psicologa-espanola-suiza/index.html`: `T=51`, `D=150`, `https://`, `hreflang`, GA4 enriquecido.
  - `psicologa-espanola-londres/index.html`: `T=56`, `D=144`.
  - `psicologa-espanola-berlin/index.html`: `T=52`, `D=150`.
  - `psicologa-espanola-francia/index.html`: `T=57`, `D=144`.
  - `psicologa-espanola-paises-bajos/index.html`: `T=52`, `D=153`.
  - `psicologa-espanola-extranjero/index.html`: `T=48`, `D=148`.
  - `duelo-gestacional/index.html`: `T=52`, `D=147`.
  - `blog/duelo-perinatal-gestacional-fases-apoyo/index.html`: `T=53`, `D=145`.
  - `blog/parto-traumatico-tept-posparto-terapia-emdr/index.html`: `T=52`, `D=151`.
  - `blog/maternidad-en-el-extranjero-sin-tribu-posparto/index.html`: `T=52`, `D=146`.
  - `blog/duelo-migratorio-mujeres-espanolas-extranjero/index.html`: `T=51`, `D=144`.
  - `blog/terapia-lengua-materna-extranjero-emdr/index.html`: `T=52`, `D=145`.
  - `blog/reproduccion-asistida-fiv-viviendo-en-el-extranjero/index.html`: `T=58`, `D=143`.
  - `blog/sindrome-impostora-autoexigencia-trabajar-otro-idioma/index.html`: `T=51`, `D=148`.
  - `blog/tocofobia-panico-al-parto-causas-tratamiento/index.html`: `T=55`, `D=151`.
  - `blog/baja-maternal-14-semanas-suiza-culpa-posparto/index.html`: `T=56`, `D=148`.
  - `blog/dar-a-luz-otro-idioma-extranjero-parto-traumatico-emdr/index.html`: `T=57`, `D=151`.
- **Auditoría SEO offline (`node 01-TOOLS/audit-seo-health.mjs`) y sitemap (tras recorte de 16 snippets legados):**
  - Build Jekyll final (`zsh -ic "bundle exec jekyll build"`): `done in 0.294 seconds.` (exit `0`).
  - `55` páginas indexables escaneadas (`1` redirección y `1` `404` excluidas).
  - `_site/sitemap.xml`: **`46` URLs `https://`**, **`0` `http://`**.
  - `195` bloques JSON-LD válidos (`0` errores), `225` `<img>` con `width`/`height` (`0` CLS), `2915` enlaces internos (`0` rotos).
  - **Resultado final:** **`0` errores duros**, **`ALL_SEO_HEALTH_CHECKS_PASSED` (`exit 0`)**. Quedan únicamente `13` avisos informativos menores (59–65 chars en títulos o 156–162 en descripciones).
  - **Grafo entrante de URLs prioritarias (enlaces contextuales únicos):** `/psicologa-espanola-suiza/` **13** (+54 globales), `/psicologa-espanola-francia/` **12** (+54), `/psicologa-espanola-paises-bajos/` **8** (+54), `/blog/parto-traumatico-tept-posparto-terapia-emdr/` **14**, `/duelo-gestacional/` **19** (+54), `/blog/duelo-perinatal-gestacional-fases-apoyo/` **11**, `/blog/baja-maternal-14-semanas-suiza-culpa-posparto/` **10**, `/blog/dar-a-luz-otro-idioma-extranjero-parto-traumatico-emdr/` **24**.
- **Verificación deontológica rápida de los 15 snippets legados recortados (`auditor-deontologico-verificador`):** **`APROBADO` (15/15)**. `0` apariciones de `PGS` / `Psicóloga General Sanitaria` / claims garantistas (`"Tratamiento Efectivo"`). Todos los `title` en 50–57 chars y todas las `description` en 135–155 chars (`terapia-emdr.yml` también recortada de 157 → 144).
- **Tooling GSC (`01-TOOLS/gsc-query.mjs`):** `node --check` OK (`SYNTAX_OK`); fallback sin credenciales probado limpiamente con instrucciones claras para `01-TOOLS/keys/gsc-credentials.json`.
- **Auditoría deontológica independiente (`auditor-deontologico-verificador`):**
  - 1.ª pasada: `6/8` aprobados; `2` hallazgos bloqueantes heredados detectados (`duelo-perinatal-gestacional-fases-apoyo.md` sin credencial exacta `PIR · CV-13539`, y `duelo-gestacional.yml` sin bloque de aviso sanitario `112/024/717 003 717` y credencial incompleta).
  - Correcciones aplicadas (incluyendo enlace CTA `/#autoevaluacion` en `duelo-perinatal` y precisión científica sobre Baas et al. 2022 y Chiorino et al. 2020 en `parto-traumatico`).
  - 2.ª pasada: **Veredicto global `APROBADO` (8/8)**. `0` apariciones de `Psicóloga General Sanitaria` / `PGS`.

## Next
- Revisar el diff, desplegar a producción (`git commit` + `git push` cuando el usuario lo apruebe) y completar los 3 pasos externos con login personal (usando la Sección 6 de `02-DOCS/wiki/seo/offpage/plantillas.md`):
  1. Activar web en **COPCV** (`Webs de Colegiad@s`) y ficha pública en **Asociación EMDR España** (`emdr-es.org`), además de añadir Doctoralia a `schema.sameAs` en cuanto aprueben `alexandra-barroso-diaz`.
  2. Dar de alta los directorios expat europeos según el [tracker](../seo/offpage/tracker.md). TherapyRoute quedó en pausa el 22 de diciembre.
  3. Colocar `01-TOOLS/keys/gsc-credentials.json` para lanzar `node 01-TOOLS/gsc-query.mjs --audit-sitemap` y solicitar indexación manual en GSC de las 15 URLs priorizadas.
- *(Opcional en siguiente FTD)* Recortar los `13` avisos informativos menores (59–65 / 156–162 chars) si se desea pasar `node 01-TOOLS/audit-seo-health.mjs --strict-length` con `exit 0`.

### Cierre del FTD (2026-12-22)

Implementación verificada e integrada en el commit `13a2b6a`. Los pendientes externos figuran en el [estado SEO](../seo/estado-actual.md).
