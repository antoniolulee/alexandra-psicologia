---
author: Antonio Lu Lee
branch: main
date: "2026-12-22"
status: done
---
# Implementación de la auditoría profunda de Google Search Console (22 dic 2026)

## Intent
Convertir los hallazgos verificados en vivo de la auditoría profunda de Google Search Console del 22 de diciembre de 2026 (`02-DOCS/wiki/seo/auditorias/auditoria-search-console-profunda-2026-12-22.md`) en un plan coordinado y verificable de mejoras **P0 / P1 / P2**:
1. **P0 (Indexación y rastreo):** desbloquear las `3` URLs críticas en `Discovered - currently not indexed` (`/infertilidad/`, `/sobre-mi/`, `/trauma-apego/`), vigilar la reindexación previa (`21–22 dic`) de `duelo-perinatal` y `baby-blues`, y confirmar consistencia `https://` y lectura actualizada del `sitemap.xml`.
2. **P1 (CTR, marca y enlazado interno):** optimizar snippets de los `4` nuevos quick wins en Top `4–12` con `0` clics (`matrescencia`, `embarazo-arcoiris`, `ruptura-pareja-extranjero`, `fallos-implantacion`), reforzar la señal de marca `alexandra barroso` (pos. `5,8` desde `1,0`) y capitalizar el pico de `pensamientos-intrusivos` (`+8.900 %`).
3. **P2 (Autoridad externa):** poner en marcha el playbook operativo ético (COPCV, Asociación EMDR España, seguimiento de moderación Doctoralia antes de añadir a `schema.sameAs`, red de derivación clínica Valencia/España, *guest posts* y podcasts) para revertir el **`0` enlaces externos** reportado en GSC.

## Scope
- **Incluido:**
  - Documentación wiki de la auditoría profunda, actualización de `02-DOCS/wiki/seo/offpage/estrategia.md` y `02-DOCS/wiki/seo/offpage/tracker.md` (estado Doctoralia + Sección 7 Playbook P2), este FTD e `index.md`.
  - Intervenciones P0/P1 sobre metadatos, snippets y enlazado interno de los 4 quick wins y las 3 URLs críticas (cuando el Coordinador las asigne a subagentes de código/contenido).
  - Verificación de build Jekyll/CSS, auditoría offline (`01-TOOLS/audit-seo-health.mjs`) y auditoría deontológica independiente (Psicóloga Especialista en Psicología Clínica, vía PIR · CV-13539, cero PGS, cero promesas garantistas, fórmula prudente para seguros).
- **Excluido:**
  - `git commit` / `git push` sin autorización explícita del usuario.
  - Compra de enlaces, granjas de backlinks o inserción prematura de la URL de Doctoralia en `schema.sameAs` mientras devuelva `301 → /psicologo/valencia`.
  - Acciones que requieran credenciales personales externas (login en COPCV, EMDR España o inspección manual en GSC).

## Checklist
- [x] **Documentación wiki (`documentador-wiki-offpage`):** Creados `02-DOCS/wiki/seo/auditorias/auditoria-search-console-profunda-2026-12-22.md` y este FTD, actualizados `02-DOCS/wiki/seo/offpage/estrategia.md` y `02-DOCS/wiki/seo/offpage/tracker.md` (diagnóstico 22 dic + Sección 7 Playbook P2) y actualizado `02-DOCS/wiki/index.md`.
- [x] **P0 — Enlazado interno y señales de rastreo (`arquitecto-enlaces-tooling` + `optimizador-ctr-snippets`):** `nav` `"Sobre Mí"` → `/sobre-mi/` (`54` enlaces globales + `50` contextuales), `/infertilidad/` (`39` contextuales + `54` globales), `/trauma-apego/` (`25` contextuales + `54` globales), `/duelo/` (`4 → 9` contextuales + `54` globales), `pensamientos-intrusivos` (`8 → 11` contextuales), `matrescencia` (`5 → 6`), `tocofobia` (`2 → 3`), y `PRIORITY_PATHS` ampliado de `8` a `17` rutas en `01-TOOLS/audit-seo-health.mjs`.
- [x] **P0 — Solicitudes manuales en GSC (subagente navegador):** Inspección individual y **`Indexing requested`** confirmado en las `3` URLs críticas (`/infertilidad/` previa *Discovered - currently not indexed*, `/sobre-mi/` y `/trauma-apego/` previas *URL is unknown to Google*), sumadas a las `2` ya solicitadas el 21–22 dic (`duelo-perinatal` y `baby-blues`).
- [x] **P1 — Quick Wins Top 4–12 (`0` clics) + 0 avisos estrictos (`optimizador-ctr-snippets`):** Optimizados `seo_title` (`≤ 58`) y `seo_description` (`≤ 155`) en los `4` nuevos quick wins (`matrescencia`, `embarazo-arcoiris`, `ruptura-pareja-extranjero`, `fallos-implantacion`) con `last_modified_at: 2026-12-22`, y recortados los `10` archivos legados restantes (`8` posts + `toc.yml` + `trastornos-personalidad.yml`).
- [x] **P1 — Marca y pico de impresiones:** `/sobre-mi/` ahora enlazada desde `<header><nav>` en todo el sitio (`54` páginas) y `pensamientos-intrusivos` (`+8.900 %`, pos. `6,4`) reforzado a `11` enlaces contextuales entrantes.
- [ ] **P2 — Activaciones externas (pendiente de login personal):** Activar web en **COPCV** (`cop-cv.org`), ficha pública en **Asociación EMDR España** (`emdr-es.org`), alta gratuita en **MundoPsicólogos**, vigilar HTTP `200` de Doctoralia antes de añadirla a `schema.sameAs` y ejecutar outreach con el [tracker de autoridad externa](../seo/offpage/tracker.md#aliados-y-medición) (10–15 aliados clínicos + *guest posts*/podcasts).
- [x] **Verificación técnica y deontológica:** `bundle exec jekyll build` limpio (`0.453s`), `node 01-TOOLS/audit-seo-health.mjs --strict-length` (`exit 0`, `0` errores, `0` avisos, `2.925` enlaces sin rotos) y auditoría deontológica independiente de solo lectura **`APROBADO` (`21/21` archivos, `0` hallazgos bloqueantes)**.

## Evidence
- **Línea base verificada en vivo en GSC (`2026-12-22`, `sc-domain:alexandrabarroso.com`):**
  - *Pendiente de volcar resultados de build, auditoría offline y comprobaciones de los pasos P0/P1/P2 tras su ejecución coordinada.*
  - Cifras de partida registradas: `64` clics (3 meses), `36` indexadas / `17` no indexadas (`3` `Discovered - currently not indexed`), `0` enlaces externos / `103` internos, rendimiento `28d`: `39` clics (`+290 %`), `4.811` imp (`+179 %`), CTR `0,8 %`, pos. media `46,2`.
  - Estado Doctoralia verificado (`2026-12-22`): `https://www.doctoralia.es/perfil/alexandra-barroso-diaz` → `301 → /psicologo/valencia` (en moderación; excluida de `schema.sameAs` hasta HTTP `200`).
- **Builds / auditorías (22 dic 2026):**
  - `bundle exec jekyll build`: **`done in 0.453 seconds.`** (exit `0`).
  - `node 01-TOOLS/audit-seo-health.mjs --strict-length`: **`exit 0` · `ALL_SEO_HEALTH_CHECKS_PASSED`** (`55` páginas indexables, `46` URLs en `_site/sitemap.xml`, `195` bloques JSON-LD válidos, `225` `<img>` con `width`/`height`, `2.925` enlaces internos verificados con `0` rotos, **`0` errores duros y `0` avisos informativos**).
  - `node --check 01-TOOLS/audit-seo-health.mjs`: **`JS_SYNTAX_OK`** (exit `0`).
  - Auditoría deontológica independiente (`auditor-deontologico-verificador`, solo lectura): **`APROBADO` (`21/21` archivos, `0` hallazgos bloqueantes, `0` apariciones de `PGS`/`Psicóloga General Sanitaria`, avisos `112 / 024 / 717 003 717` intactos y fórmula prudente de seguros verificada)**.
- **Solicitudes en vivo en Google Search Console (`sc-domain:alexandrabarroso.com`, 22 dic 2026):**
  - `https://alexandrabarroso.com/infertilidad/` (previa: `Discovered - currently not indexed`, `Last crawl: N/A`, `sitemap.xml` sí) → **`Indexing requested`**.
  - `https://alexandrabarroso.com/sobre-mi/` (previa: `URL is unknown to Google`, `Last crawl: N/A`, sin sitemaps previos detectados) → **`Indexing requested`**.
  - `https://alexandrabarroso.com/trauma-apego/` (previa: `URL is unknown to Google`, `Last crawl: N/A`, sin sitemaps previos detectados) → **`Indexing requested`**.
- **Inspección en vivo de las 8 URLs prioritarias en GSC (22 dic 2026, tras el push `d2f5ab7`, subagente navegador):**

  | URL | Estado inicial | Acción |
  |---|---|---|
  | `/infertilidad/` | `URL is on Google` | Ninguna |
  | `/trauma-apego/` | `URL is on Google` | Ninguna |
  | `/sobre-mi/` | `URL is on Google` | Ninguna |
  | `/blog/parto-traumatico-tept-posparto-terapia-emdr/` | `URL is on Google` | Ninguna |
  | `/psicologa-espanola-francia/` | `URL is on Google` | Ninguna |
  | `/psicologa-espanola-paises-bajos/` | `URL is on Google` | Ninguna |
  | `/blog/baja-maternal-14-semanas-suiza-culpa-posparto/` | `URL is unknown to Google` | **`Indexing requested`** |
  | `/blog/dar-a-luz-otro-idioma-extranjero-parto-traumatico-emdr/` | `URL is unknown to Google` | **`Indexing requested`** |

  - Cuota diaria no agotada; ningún ajuste de la propiedad modificado.
  - Las `3` URLs críticas (`/infertilidad/`, `/sobre-mi/`, `/trauma-apego/`) figuran ya como indexadas tras las solicitudes previas. Conviene confirmarlo en el informe de páginas, que puede ir con retraso.

## Next
- Cambios ya desplegados en `main` (`d2f5ab7`, 22 dic 2026).
- En ~7–10 días, comprobar que los 2 satélites del 22 dic (`baja-maternal-14-semanas-suiza-culpa-posparto` y `dar-a-luz-otro-idioma-extranjero-parto-traumatico-emdr`) pasan a indexados, y revisar el informe de páginas de GSC (línea base: `36` indexadas / `17` no indexadas).
- Completar las 3 acciones externas con login personal (usando `02-DOCS/wiki/seo/offpage/plantillas.md` y el [tracker](../seo/offpage/tracker.md)): **Asociación EMDR España**, **COPCV** y **MundoPsicólogos** (+ monitorizar HTTP `200` de Doctoralia antes de añadirla a `schema.sameAs`).
- Revisar checkpoints de `30 / 60 / 90` días en `02-DOCS/wiki/seo/auditorias/auditoria-search-console-profunda-2026-12-22.md`.
