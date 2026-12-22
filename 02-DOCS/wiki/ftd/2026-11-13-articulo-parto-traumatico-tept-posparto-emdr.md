---
author: Alexandra Barroso
branch: main
date: "2026-11-13"
status: done
---
# FTD — Bloque 3: Artículo de Parto Traumático, TEPT Posparto y Terapia EMDR

## Intent
Redactar, optimizar para GEO/AEO, auditar deontológicamente y publicar el artículo sobre parto traumático, estrés postraumático (TEPT) posparto, violencia obstétrica y terapia EMDR (`/blog/parto-traumatico-tept-posparto-terapia-emdr/`), generar e integrar su imagen temática `1200x675` WebP en `assets/images/blog/parto-traumatico-emdr.webp`, conectar el CTA contextual y los enlaces Hub → Spoke en los Super-Verticales (`/terapia-emdr/` y `/psicologia-perinatal/`) y actualizar la documentación de arquitectura en `02-DOCS/wiki/`.

## Scope
- **Incluido:**
  - Generación y optimización de la fotografía temática `assets/images/blog/parto-traumatico-emdr.webp` (`1200x675` WebP, ratio 16:9, verificación visual).
  - Creación de `_posts/2026-11-13-parto-traumatico-tept-posparto-terapia-emdr.md` con `author: "Alexandra Barroso"`, permalink `/blog/parto-traumatico-tept-posparto-terapia-emdr/`, estructura BLUF (45-65 palabras por cada `##` y `###`), tabla comparativa clínica, lista secuencial, 4 FAQs con Schema `FAQPage`, 6 referencias científicas verificadas (Beck, Yildiz et al., Dekel et al., Chiorino et al., Baas et al., OMS) y disclaimer sanitario (`024`, `717 003 717`, `112`).
  - Configuración del CTA contextual `parto_emdr` en `_data/site.yml` y `_layouts/post.html` apuntando a `/terapia-emdr/`.
  - Actualización de `articulos_relacionados` en `_data/especialidades/terapia-emdr.yml` y enlace en `_data/especialidades/psicologia-perinatal.yml`.
  - Actualización de `02-DOCS/wiki/seo/arquitectura-enlaces-topic-clusters.md`, `02-DOCS/wiki/seo/estrategia-hiperespecializacion-salud-mujer-perinatal.md` y `02-DOCS/wiki/index.md`.
  - Verificación técnica completa: `npm run build:css`, `bundle exec jekyll build`, validación JSON-LD con `JSON.parse()`, auditoría BLUF (45-65 palabras) y Zero CLS (`width` y `height`) sobre `_site/`.
- **Excluido:**
  - Redacción de otros artículos del Bloque 3.
  - Eliminación de rutas históricas Vía 1.

## Checklist
- [x] Crear documento FTD en `02-DOCS/wiki/ftd/2026-11-13-articulo-parto-traumatico-tept-posparto-emdr.md` · Creado antes de editar y cerrado con evidencias
- [x] Generar, convertir a `1200x675` WebP y verificar visualmente `assets/images/blog/parto-traumatico-emdr.webp` · Imagen WebP `1200x675` (`46890B`) verificada con `identify` e inspección visual sin artefactos ni textos
- [x] Redactar y publicar `_posts/2026-11-13-parto-traumatico-tept-posparto-terapia-emdr.md` cumpliendo E-E-A-T, BLUF (45-65 palabras), GEO/AEO, Schema, referencias científicas y disclaimer sanitario · `11/11` bloques BLUF en rango (`51-59` palabras), tabla comparativa de 4 columnas, 4 FAQs, 6 referencias científicas indexadas y teléfonos `024`/`717 003 717`/`112`
- [x] Configurar CTA contextual `parto_emdr` en `_data/site.yml` y `_layouts/post.html`, y actualizar `_data/especialidades/terapia-emdr.yml` y `_data/especialidades/psicologia-perinatal.yml` · CTA contextual en `/blog/parto-traumatico-tept-posparto-terapia-emdr/`, parrilla de 3 tarjetas en `/terapia-emdr/` y enlace en `/psicologia-perinatal/` verificados en `_site/`
- [x] Actualizar `02-DOCS/wiki/seo/arquitectura-enlaces-topic-clusters.md`, `02-DOCS/wiki/seo/estrategia-hiperespecializacion-salud-mujer-perinatal.md` y `02-DOCS/wiki/index.md` · Documentación de arquitectura y mapa de conocimiento actualizados
- [x] Ejecutar `npm run build:css`, `bundle exec jekyll build` y auditoría técnica sobre `_site/` (JSON-LD, BLUF, enlaces, imagen `1200x675` y Zero CLS) · CSS y Jekyll compilados con código `0`, `68/68` JSON-LD válidos y `0` imágenes sin dimensiones

## Evidence
- `assets/images/blog/parto-traumatico-emdr.webp`: generada mediante `image-generator` y optimizada con ImageMagick (`magick ... -resize 1200x675^ -gravity center -extent 1200x675 -strip -quality 82`), verificada en origen y en `_site/assets/images/blog/parto-traumatico-emdr.webp` como `WEBP 1200x675` (`46890B`).
- `_posts/2026-11-13-parto-traumatico-tept-posparto-terapia-emdr.md`: creado con `author: "Alexandra Barroso"`, `permalink: /blog/parto-traumatico-tept-posparto-terapia-emdr/`, `categories: [Salud Perinatal]` y `tags: [parto-traumatico, tept-posparto, violencia-obstetrica, terapia-emdr, psicologia-perinatal, trauma-apego]`. Incluye `11/11` párrafos BLUF entre `51` y `59` palabras, enlaces a `/terapia-emdr/` y `/psicologia-perinatal/` en el primer tercio, tabla comparativa (*Duelo por expectativas del parto* vs. *Depresión Posparto* vs. *TEPT Posparto*), enlaces a `/duelo-gestacional/`, `/trauma-apego/` y artículos hermanos, 4 FAQs, 6 referencias científicas verificadas (Beck 2004 `PMID 14726774`, Yildiz et al. 2017 `PMID 27865585`, Dekel et al. 2017 `PMID 28443054`, Chiorino et al. 2020 `PMID 31805778`, Baas et al. 2022 `PMID 35222106`, OMS `who.int`) y disclaimer sanitario (`024`, `717 003 717`, `112`).
- `_data/site.yml` y `_layouts/post.html`: configurado el bloque `blog.cluster_ctas.parto_emdr` y su condición para `page.tags contains "parto-traumatico"` apuntando a `/terapia-emdr/`.
- `_data/especialidades/terapia-emdr.yml` y `_data/especialidades/psicologia-perinatal.yml`: añadido el artículo en primera posición de `articulos_relacionados` de `/terapia-emdr/` (`3` tarjetas en grid `md:grid-cols-3`) y enlazado desde la tabla clínica de `/psicologia-perinatal/`.
- `02-DOCS/wiki/seo/arquitectura-enlaces-topic-clusters.md`, `02-DOCS/wiki/seo/estrategia-hiperespecializacion-salud-mujer-perinatal.md` y `02-DOCS/wiki/index.md`: actualizados con el estado publicado del artículo y este FTD.
- Nota de concurrencia: durante la ejecución convivieron en el árbol de trabajo cambios paralelos del FTD `02-DOCS/wiki/ftd/2026-11-13-cro-conversion-whatsapp.md`; ambos flujos compilaron conjuntamente sin conflictos.
- Verificación técnica sobre `_site/`: `npm run build:css` y `bundle exec jekyll build` con código `0`; `27` HTML escaneados, `68` bloques `<script type="application/ld+json">` válidos con `JSON.parse()` (`0` errores), `0` imágenes sin `width`/`height` (Zero CLS), `0` rutas locales rotas, `0` enlaces Vía 1 ocultos en el artículo, `og:image` y `BlogPosting.image` apuntando a `https://alexandrabarroso.com/assets/images/blog/parto-traumatico-emdr.webp`, y presencia confirmada en `_site/sitemap.xml`, `_site/blog/index.html`, `_site/terapia-emdr/index.html` y `_site/psicologia-perinatal/index.html`.

## Next
- Revisar el diff de ambos FTD en la rama `main` (`02-DOCS/wiki/ftd/2026-11-13-articulo-parto-traumatico-tept-posparto-emdr.md` y `02-DOCS/wiki/ftd/2026-11-13-cro-conversion-whatsapp.md`) antes de commitear y publicar en producción, o continuar con el siguiente artículo del Bloque 3 (Tocofobia o Duelo desautorizado).
