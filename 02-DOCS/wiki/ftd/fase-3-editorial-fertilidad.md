---
title: "FTD: Fase 3 Editorial del Plan Inbound SEO + GEO/AEO de Fertilidad"
description: "Producción, optimización GEO/AEO, auditoría deontológica y publicación de los 4 artículos satélite finales del clúster de psicología de la fertilidad, enlazado bidireccional y actualización de llms.txt."
author: "Antonio Lu Lee"
date: "2026-12-21"
status: "done"
tags: [ftd, seo, geo, aeo, fertilidad, blog, eeat]
---

# FTD: Fase 3 Editorial del Plan Inbound SEO + GEO/AEO de Fertilidad

## 1. Intención y Alcance
Completar la expansión editorial prevista en la Fase 3 de `02-DOCS/wiki/seo/plan-inbound-seo-geo-fertilidad.md` para consolidar la autoridad tópica (E-E-A-T + GEO/AEO) del clúster de **psicología de la fertilidad (`/infertilidad/`)** con sus 4 artículos satélite restantes:
1. **Infertilidad y pareja** (`/blog/infertilidad-pareja-crisis-sexo-programado/`): afrontamiento asimétrico, desgaste en reproducción asistida y sexo programado.
2. **Beta negativa y cuándo parar FIV** (`/blog/beta-negativa-cuando-parar-tratamientos-fertilidad/`): derrumbe tras beta negativa, sesgo del coste hundido ("un intento más") y criterios clínicos para pausa o cierre desde un espacio independiente de la clínica.
3. **Infertilidad secundaria y envidia** (`/blog/infertilidad-secundaria-envidia-embarazos-culpa/`): doble duelo desautorizado, anatomía emocional de la envidia sin culpa y límites ante embarazos cercanos.
4. **Miedo en el embarazo tras FIV o infertilidad** (`/blog/miedo-embarazo-tras-fiv-infertilidad/`): hiperalerta gestacional tras el positivo, vértigo del alta médica y diferenciación respecto al embarazo arcoíris.

Además:
- Crear 6 portadas temáticas únicas en `assets/images/blog/*.webp` (`1200x675`, `-quality 82`, Unsplash Free License con inspección visual) eliminando las duplicaciones de Fases 2 y 3 (29/29 artículos con portada única).
- Actualizar el enlazado bidireccional en `_data/especialidades/infertilidad.yml` y en el post pilar `_posts/2026-11-13-impacto-psicologico-reproduccion-asistida-fiv.md`.
- Actualizar `/llms.txt` y el estado de Fase 3 en `02-DOCS/wiki/seo/plan-inbound-seo-geo-fertilidad.md`.
- Ejecutar auditoría deontológica independiente (subagente) y verificación completa de build Jekyll, JSON-LD, Zero CLS y `sitemap.xml`.

## 2. Checklist de Ejecución
- [x] Redactar y optimizar (GEO/AEO + E-E-A-T) los 4 artículos satélite en paralelo mediante subagentes especializados.
- [x] Descargar, convertir a `1200x675` WebP (`-quality 82`), inspeccionar visualmente y asignar 6 portadas temáticas únicas para los artículos de Fase 2 y Fase 3 (0 imágenes duplicadas en los 29 posts del blog).
- [x] Actualizar `articulos_relacionados` en `_data/especialidades/infertilidad.yml` y añadir enlaces contextuales en el post pilar de FIV (`2026-11-13-impacto-psicologico-reproduccion-asistida-fiv.md`).
- [x] Actualizar `llms.txt` con las 4 nuevas URLs del clúster de fertilidad y marcar la Fase 3 editorial como ejecutada en `02-DOCS/wiki/seo/plan-inbound-seo-geo-fertilidad.md`.
- [x] Ejecutar auditoría deontológica y de enlazado en modo solo lectura (subagente independiente).
- [x] Verificar `bundle exec jekyll build` y validación automatizada sobre `_site/` (JSON-LD, `og:type`, Zero CLS, enlaces internos, `sitemap.xml` y `llms.txt`).
- [x] Registrar este FTD y enlazarlo en `02-DOCS/wiki/index.md`.

## 3. Evidencia Observada
- **Portadas temáticas únicas (`1200x675` WebP, `-quality 82`, verificadas visualmente):**
  - `assets/images/blog/ansiedad-betaespera-fiv.webp` (`45352B`, Unsplash `photo-1758221056836-e5b235180762`)
  - `assets/images/blog/duelo-genetico-ovodonacion.webp` (`42164B`, Unsplash `photo-1651302974008-fb6112faf32c`)
  - `assets/images/blog/infertilidad-pareja-crisis.webp` (`17112B`, Unsplash `photo-1574740601012-f6f25029b347`)
  - `assets/images/blog/beta-negativa-parar-fiv.webp` (`23072B`, Unsplash `photo-1758273239900-2f0e2e051027`)
  - `assets/images/blog/infertilidad-secundaria-envidia.webp` (`46780B`, Unsplash `photo-1723466394531-4e619a44c068`)
  - `assets/images/blog/embarazo-tras-fiv-miedo.webp` (`70468B`, Unsplash `photo-1792277873512-bc0c82b932e1`)
- **Build Jekyll:** `bundle exec jekyll build` completado con **exit code 0** sin errores ni advertencias.
- **Validación automatizada sobre `_site/` (`ALL_CHECKS_PASSED`):**
  - `_site/blog/infertilidad-pareja-crisis-sexo-programado/index.html`: `seo_title=57`, `seo_description=148`, `4` bloques JSON-LD válidos (`BlogPosting`, `BreadcrumbList`, `FAQPage`, `MedicalBusiness`, `MedicalWebPage`, `Person`), `og:type=article`, `4` imágenes con `width`/`height` (Zero CLS), presente en `sitemap.xml` y `llms.txt`.
  - `_site/blog/beta-negativa-cuando-parar-tratamientos-fertilidad/index.html`: `seo_title=55`, `seo_description=155`, `4` bloques JSON-LD válidos, `og:type=article`, `4` imágenes con `width`/`height`, presente en `sitemap.xml` y `llms.txt`.
  - `_site/blog/infertilidad-secundaria-envidia-embarazos-culpa/index.html`: `seo_title=59`, `seo_description=153`, `4` bloques JSON-LD válidos, `og:type=article`, `4` imágenes con `width`/`height`, presente en `sitemap.xml` y `llms.txt`.
  - `_site/blog/miedo-embarazo-tras-fiv-infertilidad/index.html`: `seo_title=59`, `seo_description=151`, `4` bloques JSON-LD válidos, `og:type=article`, `4` imágenes con `width`/`height`, presente en `sitemap.xml` y `llms.txt`.
  - `_site/infertilidad/index.html`: `4` bloques JSON-LD válidos y enlaces verificados hacia los 4 nuevos satélites.
  - **Integridad de enlaces internos:** 0 enlaces rotos en los 4 artículos y en el post pilar.
- **Auditoría Deontológica Independiente (subagente `Auditor Deontológico Fase 3`):**
  - **Veredicto global: APROBADO (4/4).**
  - Credencial exacta `Psicóloga Especialista en Psicología Clínica (vía PIR · Colegiada CV-13539)` en los 4 posts (0 menciones a PGS, 0 promesas ilícitas).
  - Disclaimer sanitario literal y los 6 teléfonos de crisis (`112`, `024`, `717 003 717`, `999 / 111 NHS`, `116 123`, `0800 111 0 111`) verificados en los 4 artículos.
  - BLUF autónomos de 54–60 palabras en todos los `##`, tablas comparativas, listas de 6 pasos, 4/4 FAQs coincidentes y referencias científicas reales sin URLs inventadas.

## 4. Siguiente Paso
- Revisar el diff, hacer commit y push a `main` para desplegar los 4 artículos satélite en producción.
- Solicitar indexación en Google Search Console de `/infertilidad/` y los 6 nuevos satélites de Fases 2 y 3.
- Ejecutar la pata off-page de la Fase 3 (GBP Valencia, directorios sanitarios y LinkedIn) usando `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md`.
