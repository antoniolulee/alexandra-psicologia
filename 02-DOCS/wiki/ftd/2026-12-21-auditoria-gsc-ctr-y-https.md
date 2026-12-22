---
title: "FTD: Auditoría GSC 21 Dic 2026, Optimización CTR Quick Wins y Auditoría HTTPS"
description: "Registro de la auditoría de Google Search Console del 21 dic 2026, optimización de snippets CTR móvil y enlazado interno en los 3 quick wins (pos. 6–17) y diagnóstico de Enforce HTTPS en GitHub Pages."
author: "Antonio Lu Lee"
date: "2026-12-21"
status: archived
tags: [ftd, seo, search-console, ctr, quick-wins, https]
---

# FTD: Auditoría GSC 21 Dic 2026, Optimización CTR Quick Wins y Auditoría HTTPS

## 1. Intención y Alcance
1. Guardar la instantánea real de Google Search Console (`20 sep – 19 dic 2026`) en `02-DOCS/wiki/seo/auditorias/auditoria-search-console-2026-12-21.md` e indexarla en `02-DOCS/wiki/index.md`.
2. Auditar la redirección `http:// → https://` en producción, los `<link rel="canonical">`, `robots.txt` y `sitemap.xml` para explicar las impresiones `http://` detectadas en GSC.
3. Optimizar `seo_title` (≤ 58 caracteres para móvil) y `seo_description` (≤ 155 caracteres) en los 3 artículos quick win en posiciones 6–17 (`pensamientos-intrusivos`, `baby-blues` y `reproduccion-asistida-fiv`), y reforzar el enlazado interno hacia `pensamientos-intrusivos` desde `/toc/` y `/blog/maternidad-en-el-extranjero-sin-tribu-posparto/`.

## 2. Checklist de Ejecución
- [x] Crear `02-DOCS/wiki/seo/auditorias/auditoria-search-console-2026-12-21.md`.
- [x] Auditar cabeceras HTTP en vivo (`curl -sI`), enlaces internos `http://` en el repositorio, canonicals y `sitemap.xml`.
- [x] Optimizar `seo_title`, `seo_description` y `last_modified_at` en los 3 artículos quick win.
- [x] Añadir enlace contextual hacia `/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/` en `_data/especialidades/toc.yml` y `_posts/2026-12-09-maternidad-en-el-extranjero-sin-tribu-posparto.md`.
- [x] Verificar compilación limpia (`bundle exec jekyll build`) y validar HTML generado y `sitemap.xml`.
- [x] Enlazar la auditoría y este FTD en `02-DOCS/wiki/index.md`.

## 3. Evidencia Observada
- **Auditoría HTTPS en vivo (`curl -sI` contra GitHub Pages):**
  - `http://alexandrabarroso.com/`, `http://alexandrabarroso.com/blog/duelo-perinatal-gestacional-fases-apoyo/` y `http://alexandrabarroso.com/blog/baby-blues-vs-depresion-posparto-diferencias/` devuelven **`HTTP/1.1 200 OK`** (sin redirección 301 a HTTPS).
  - `http://www.alexandrabarroso.com/` devuelve `301` hacia `http://alexandrabarroso.com/` (sin `s`).
  - `https://www.alexandrabarroso.com/` devuelve `301` hacia `https://alexandrabarroso.com/`.
  - Repositorio limpio: `0` enlaces `http://alexandrabarroso.com` en el código; `_site/sitemap.xml` contiene `44` URLs `https://` y `0` `http://`. Causa raíz confirmada: **Enforce HTTPS desactivado en GitHub Pages**.
- **Build Jekyll (`bundle exec jekyll build`):** completado sin errores en `0.385 s` (código `0`).
- **Metadatos verificados en `_site/blog/`:**
  - `pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe`: `<title>` **56 caracteres**, `<meta description>` **150 caracteres**, canonical `https://`.
  - `baby-blues-vs-depresion-posparto-diferencias`: `<title>` **57 caracteres**, `<meta description>` **155 caracteres**, canonical `https://`.
  - `impacto-psicologico-reproduccion-asistida-fiv`: `<title>` **55 caracteres**, `<meta description>` **155 caracteres**, canonical `https://`.
- **Enlazado interno verificado:** `/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/` presente en `_site/toc/index.html` y `_site/blog/maternidad-en-el-extranjero-sin-tribu-posparto/index.html`.

- **Verificación post-activación de Enforce HTTPS (`curl -sI` en vivo, 2026-12-21 23:08 UTC):**
  - `http://alexandrabarroso.com/` → **`HTTP/1.1 301 Moved Permanently`** (`Location: https://alexandrabarroso.com/`).
  - `http://alexandrabarroso.com/blog/duelo-perinatal-gestacional-fases-apoyo/` → **`HTTP/1.1 301 Moved Permanently`** (`Location: https://alexandrabarroso.com/blog/duelo-perinatal-gestacional-fases-apoyo/`).
  - `http://alexandrabarroso.com/blog/baby-blues-vs-depresion-posparto-diferencias/` → **`HTTP/1.1 301 Moved Permanently`** (`Location: https://alexandrabarroso.com/blog/baby-blues-vs-depresion-posparto-diferencias/`).
  - `http://www.alexandrabarroso.com/` → `301` → `http://alexandrabarroso.com/` → `301` → `https://alexandrabarroso.com/`.

## 4. Siguiente Paso
- Desplegar cambios en producción (`git commit` + `git push`).

### Archivo del FTD (2026-12-22)

El seguimiento vigente figura en el [estado SEO](../seo/estado-actual.md) y en la auditoría profunda del 22 de diciembre.
