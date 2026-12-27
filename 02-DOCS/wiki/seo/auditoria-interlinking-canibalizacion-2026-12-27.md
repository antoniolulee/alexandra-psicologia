---
title: "Auditoría Global de Interlinking y Anti-Canibalización (27 dic 2026)"
description: "Análisis completo de las 101 páginas indexables (92 URLs en sitemap, 74 posts y 21 landings) tras publicar la expansión internacional y los 2 lotes MOFU: mejoras de enlazado aplicadas, solapamientos resueltos y hoja de ruta residual."
author: "Antonio Lu Lee"
date: "2026-12-27"
status: "completed"
tags: [seo, interlinking, canibalizacion, auditoria, topic-clusters, internal-linking]
---

# Auditoría Global de Interlinking y Anti-Canibalización (27 dic 2026)

> **Alcance analizado:** **101 páginas indexables** (`92` URLs en `sitemap.xml`), **74 artículos** (`_posts/`), **21 landings de especialidad** (`_data/especialidades/`), **379 bloques JSON-LD**, **489 etiquetas `<img>`** y **6.039 enlaces internos verificados (0 rotos)**.

---

## 1. Métricas de Interlinking — Antes vs. Después

| Indicador | Antes de optimizar | Después de optimizar | Resultado |
|---|---:|---:|---|
| **Enlaces internos verificados (`_site/`)** | `6.018` (`0` rotos) | **`6.039` (`0` rotos)** | `+21` enlaces de alta relevancia |
| **Artículos con `< 4` enlaces contextuales entrantes** | `6` posts | **`0` posts** *(solo `/blog/`, que tiene 100 globales)* | **100 % del blog bien conectado** |
| **`/psicologa-espanola-tokio/`** | `13` ctx | **`16` ctx** (+`100` glb) | Conectado desde los 3 posts hub globales |
| **`/psicologa-espanola-singapur/`** | `13` ctx | **`16` ctx** (+`100` glb) | Conectado desde los 3 posts hub globales |
| **`/psicologa-espanola-hong-kong/`** | `13` ctx | **`16` ctx** (+`100` glb) | Conectado desde los 3 posts hub globales |
| **`/psicologa-espanola-paises-bajos/`** | `15` ctx | **`16` ctx** (+`100` glb) | Conectado desde hub FIV extranjero |
| **`/blog/ruptura-pareja-viviendo-en-el-extranjero/`** | `2` ctx | **`4` ctx** | Conectado desde `duelo-migratorio` y `duelo.yml` |
| **`/blog/diferencia-psicologo-clinico-pir-psicologo-general-sanitario-reembolso/`** | `2` ctx | **`5` ctx** | Conectado desde `/sobre-mi/`, Suiza LAMal y Londres NHS |
| **Pares de posts antiguos con `exact_kw ≥ 2` (canibalizando landings)** | `5` pares críticos | **`0` pares** | Intenciones transaccionales devueltas a landings |
| **`seo_title` duplicados en todo el sitio** | `0` | **`0`** | Sin duplicidad |

### Estado actual de los pilares principales (enlaces contextuales + globales)
| Pilar / Landing | Contextuales | Globales | Valoración |
|---|---:|---:|---|
| `/sobre-mi/` | `96` | `100` | Óptimo (máxima señal E-E-A-T) |
| `/terapia-emdr/` | `89` | `100` | Óptimo |
| `/psicologia-perinatal/` | `88` | `100` | Óptimo |
| `/infertilidad/` | `85` | `100` | Óptimo |
| `/psicologa-espanola-extranjero/` | `52` | `100` | Óptimo |
| `/trauma-apego/` | `40` | `100` | Óptimo (reforzado por Lote 2) |
| `/duelo-gestacional/` | `33` | `100` | Óptimo |
| `/psicologa-espanola-berlin/` | `20` | `100` | Muy bueno |
| `/psicologa-espanola-suiza/` · `londres` · `francia` | `19` | `100` | Muy bueno |
| `/psicologa-espanola-paises-bajos/` · `tokio` · `singapur` · `hong-kong` | `16` | `100` | Muy bueno |
| `/duelo/` | `11` | `100` | Correcto *(subió desde 9; priorizar futuros satélites si GSC crece)* |

---

## 2. Mejoras Aplicadas en Esta Sesión

### A. Corrección de categorías para filtro de `blog/index.html`
El filtro Alpine.js de `blog/index.html` solo muestra los slugs de `site.data.site.blog.categories`. Tres artículos del Lote 1 usaban categorías no listadas (`Terapia EMDR` y `Psicología Clínica`):
- `cuantas-sesiones-emdr-se-necesitan-duracion-fases.md` → `Relaciones`
- `que-se-siente-despues-sesion-emdr-efectos-secundarios.md` → `Relaciones`
- `diferencia-psicologo-clinico-pir-psicologo-general-sanitario-reembolso.md` → `Bienestar Emocional`

### B. Refuerzo de interlinking de hubs internacionales y artículos débiles
- Actualizados los 3 posts *hub* globales (`duelo-migratorio-mujeres-espanolas-extranjero`, `maternidad-en-el-extranjero-sin-tribu-posparto` y `reproduccion-asistida-fiv-viviendo-en-el-extranjero`) para enlazar también a **Tokio, Singapur y Hong Kong** (y Países Bajos en FIV) + guías específicas de Londres, Alemania, Países Bajos y Suiza.
- Añadidos enlaces contextuales hacia:
  - `/blog/diferencia-psicologo-clinico-pir-psicologo-general-sanitario-reembolso/` desde `_includes/sobre-mi/trayectoria.html`, `psicologo-en-suiza-lamal-kvg-terapia-en-espanol.md` y `psicologo-en-londres-nhs-talking-therapies-terapia-en-espanol.md`.
  - `/blog/ruptura-pareja-viviendo-en-el-extranjero/` desde `duelo-migratorio-mujeres-espanolas-extranjero.md` y `_data/especialidades/duelo.yml`.
  - `/blog/sindrome-impostora-autoexigencia-trabajar-otro-idioma/` desde `duelo-migratorio-mujeres-espanolas-extranjero.md` y `soledad-presion-laboral-singapur-expat-espanola.md`.
  - `/blog/soledad-hacer-amigos-suiza-espanola/` desde `duelo-migratorio-mujeres-espanolas-extranjero.md`.

### C. Limpieza anti-canibalización de `seo_keywords`
- Eliminadas las keywords transaccionales de landing (`psicologa espanola en londres online`, `psicologa espanola en berlin online`, `psicologa espanola online extranjero`) de los metadatos de 4 posts informacionales antiguos (`duelo-migratorio`, `sindrome-impostora`, `ruptura-pareja`, `terapia-lengua-materna`), dejándoles sus términos informacionales propios para que las landings sean las únicas propietarias de la intención transaccional.

---

## 3. Diagnóstico de Canibalización Residual (Evaluado y Sin Riesgo Crítico)

| Par | Similitud | Diagnóstico | Acción recomendada |
|---|---|---|---|
| `impacto-psicologico-reproduccion-asistida-fiv` vs. `reproduccion-asistida-fiv-viviendo-en-el-extranjero` | `jac=0.50`, `exact_kw=0` | **Complementarios:** el primero es guía clínica general; el segundo aborda logística emocional transfronteriza. | **No fusionar.** Vigilar en GSC si ambas compiten por `apoyo psicológico FIV`. |
| `apego-ansioso-relaciones` vs. `apego-evitativo-en-la-pareja-causas-como-sanarlo-terapia` | `jac=0.38`, `exact_kw=0` | **Complementarios:** dos estilos de apego distintos con enlace cruzado entre ambos. | Ninguna; arquitectura sana. |
| `psicologo-en-paises-bajos-huisarts-ggz-terapia-en-espanol` vs. `/psicologa-espanola-paises-bajos/` | `jac=0.38`, `exact_kw=0` | **Complementarios:** post informacional de sistema sanitario (`huisarts/GGZ`) vs. landing transaccional del servicio. | Ninguna; mismo patrón validado en Suiza. |
| Posts de fertilidad/perinatal que comparten 1 keyword genérica (`psicologa perinatal online`, `psicologa fertilidad online`) | `jac=0.04–0.12`, `exact_kw=1` | **Higiene menor:** esas keywords pertenecen a las landings `/psicologia-perinatal/` e `/infertilidad/`. | En futuras ediciones, sustituir esas etiquetas genéricas de `seo_keywords` en posts satélite por long-tails propias. |
| Enlaces a landings ocultas Vía 1 (`6` enlaces): `/autoestima/` (2), `/ansiedad-estres/` (3), `/toc/` (1) | — | **Controlado:** solo provienen de posts temáticos específicos antiguos y del nuevo post de TOC posparto (que sí explica EPR). | Mantener sin borrar (`Política Vía 1`); no añadir nuevos enlaces a esas 6 landings desde Home/Footer. |

---

## 4. Conclusión
La arquitectura interna queda **sólida, equilibrada y sin canibalización crítica**:
- `0` enlaces internos rotos sobre `6.039` comprobados.
- `0` `seo_title` duplicados.
- `0` artículos con menos de `4` enlaces contextuales entrantes.
- **No se requiere ninguna redirección 301 ni fusión de URLs.**
