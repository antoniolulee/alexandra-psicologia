---
title: "Auditoría Profunda de Google Search Console (22 Diciembre 2026)"
description: "Auditoría técnica y de rendimiento verificada en vivo en Google Search Console (sc-domain:alexandrabarroso.com): Overview, indexación (36/17), sitemap, HTTPS, breadcrumbs, enlaces (0 externos / 103 internos), rendimiento 28d vs. 28d previos, 4 nuevos quick wins y plan P0/P1/P2 con KPIs a 30/60/90 días."
author: "Antonio Lu Lee"
date: "2026-12-22"
status: "completed"
tags: [seo, search-console, audit, indexacion, enlaces, quick-wins, e-e-a-t]
---

# Auditoría Profunda de Google Search Console (22 Diciembre 2026)

> **Propiedad auditada:** `sc-domain:alexandrabarroso.com` · **Fecha de lectura en vivo:** `22 dic 2026` · **Tipo de búsqueda:** `Web`.
> **Complementa a:** [auditoria-search-console-2026-12-21.md](file:///Users/antoniolu/Documents/alexandra-psicologia/02-DOCS/wiki/seo/auditoria-search-console-2026-12-21.md) (instantánea 3 meses hasta 19 dic) y [auditoria-search-console-2026-12-10.md](file:///Users/antoniolu/Documents/alexandra-psicologia/02-DOCS/wiki/seo/auditoria-search-console-2026-12-10.md).

---

## 1. Resumen Ejecutivo (Overview)

| Indicador (Overview GSC) | Valor verificado (`22 dic 2026`) | Lectura clínica / SEO |
|---|---|---|
| **Clics (3 meses por defecto)** | **`64` clics** | Continúa la tendencia alcista (`63` en corte hasta 19 dic). |
| **Recomendación destacada** | `"A page recently got more impressions than usual"` → `/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/` (**`+8.900 %`**) | Principal tracción orgánica editorial; oportunidad prioritaria de optimización de CTR y enlace hacia `/psicologia-perinatal/` y `/toc/`. |
| **Estado de indexación** | **`36` indexadas / `17` no indexadas** | 3 URLs críticas (`Discovered - currently not indexed`) requieren atención P0. |
| **Acciones manuales** | **`0`** | Sin penalizaciones. |
| **Problemas de seguridad** | **`0`** | Dominio limpio. |

---

## 2. Indexación → Páginas (actualizado `18 dic 2026`)

Total analizado en GSC: **`36` páginas indexadas** y **`17` páginas no indexadas** repartidas en **4 motivos**:

### 2.1. `Alternate page with proper canonical tag` (`7` URLs `http://` → `https://`)
Google detecta variantes históricas `http://` que canonicalizan correctamente a `https://`. No son un error de indexación, pero confirman la conveniencia de mantener `Enforce HTTPS` y enlaces internos 100 % en `https://`:

| URL `http://` detectada | Último rastreo | Estado |
|---|---|---|
| `http://alexandrabarroso.com/terapia-emdr/` | `18 dic` | Canónica `https://` correcta |
| `http://alexandrabarroso.com/` | `7 dic` | Canónica `https://` correcta |
| `http://alexandrabarroso.com/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/` | `15 nov` | Canónica `https://` correcta |
| `http://alexandrabarroso.com/blog/baby-blues-vs-depresion-posparto-diferencias/` | `15 nov` | Canónica `https://` correcta |
| `http://alexandrabarroso.com/bienestar-emocional/2026/01/10/ansiedad-vs-estres/` | `15 nov` | Canónica `https://` correcta |
| `http://alexandrabarroso.com/blog/duelo-perinatal-gestacional-fases-apoyo/` | `15 nov` | Canónica `https://` correcta |
| `http://alexandrabarroso.com/blog/impacto-psicologico-reproduccion-asistida-fiv/` | `15 nov` | Canónica `https://` correcta |

### 2.2. `Excluded by 'noindex' tag` (`4` URLs legales correctas)
Exclusión intencional y correcta para evitar indexar textos legales:

| URL | Último rastreo | Estado |
|---|---|---|
| `https://alexandrabarroso.com/privacidad/` | `22 jul` | Correcto (`noindex` legal) |
| `http://alexandrabarroso.com/cookies` | `28 may` | Correcto (`noindex` legal) |
| `http://alexandrabarroso.com/cookies/` | `28 may` | Correcto (`noindex` legal) |
| `https://alexandrabarroso.com/cookies/` | `25 feb` | Correcto (`noindex` legal) |

### 2.3. `Page with redirect` (`3` URLs)
Redirecciones de normalización de host y barra final, todas esperables:

| URL | Último rastreo | Estado |
|---|---|---|
| `http://www.alexandrabarroso.com/` | `7 dic` | Normalización host sin `www` + `https://` |
| `https://www.alexandrabarroso.com/` | `6 dic` | Normalización host sin `www` |
| `https://alexandrabarroso.com/privacidad` | `17 ene` | Redirección a barra final `/privacidad/` |

### 2.4. `Discovered - currently not indexed` (`3` URLs **críticas**)
Páginas descubiertas pero **aún no rastreadas** (`Último rastreo: N/A`):

| URL crítica | Estado previo en inspección en vivo | Impacto SEO / E-E-A-T | Acción ejecutada (22 dic) |
|---|---|---|---|
| `https://alexandrabarroso.com/infertilidad/` | `Discovered - currently not indexed` (`Last crawl: N/A`, `sitemap.xml` sí) | **Alto (Landing pilar fertilidad/FIV)** | ✅ `Indexing requested` + `39` enlaces contextuales / `54` globales |
| `https://alexandrabarroso.com/sobre-mi/` | `URL is unknown to Google` (`Last crawl: N/A`, sin sitemap previo detectado) | **Alto (Señal E-E-A-T: credencial PIR · CV-13539)** | ✅ `Indexing requested` + enlace global en `<header><nav>` (`54` págs.) |
| `https://alexandrabarroso.com/trauma-apego/` | `URL is unknown to Google` (`Last crawl: N/A`, sin sitemap previo detectado) | **Medio-Alto (Landing vertical trauma/apego)** | ✅ `Indexing requested` + `25` enlaces contextuales / `54` globales |

> **Nota sobre reindexación previa (`21–22 dic`):** además de solicitar la inspección/indexación manual de estas **3 nuevas URLs críticas**, conviene hacer seguimiento conjunto de la reindexación ya solicitada el 21–22 dic para `/blog/duelo-perinatal-gestacional-fases-apoyo/` y `/blog/baby-blues-vs-depresion-posparto-diferencias/`.

---

## 3. Sitemap, Experiencia y Mejoras

| Módulo GSC | Resultado verificado | Diagnóstico |
|---|---|---|
| **Sitemap** | `https://alexandrabarroso.com/sitemap.xml` · Estado: **`Success`** · Enviado: **`18 ene 2026`** · Última lectura: **`17 dic 2026`** · **`38` páginas descubiertas** · **`0` errores** | Saludable. *(El `_site/` local ya genera URLs nuevas tras el despliegue de dic; se reflejarán en la siguiente lectura de Googlebot).* |
| **Core Web Vitals (Móvil)** | Sin datos suficientes aún | Normal por volumen de tráfico actual en CrUX. |
| **Core Web Vitals (Escritorio)** | Sin datos suficientes aún | Normal por volumen de tráfico actual en CrUX. |
| **HTTPS** | **`10` HTTPS / `0` Non-HTTPS** · `0` errores | Correcto. |
| **Breadcrumbs** | **`7` válidos / `0` inválidos** | Datos estructurados limpios sin errores de marcado. |

---

## 4. Enlaces (Cuello de Botella Crítico)

### 4.1. Enlaces Externos: **`0`**
- **Top linked pages:** *No data*
- **Top linking sites:** *No data*
- **Top linking text:** *No data*

**Diagnóstico:** Google no registra todavía **ningún backlink externo** hacia `alexandrabarroso.com`. Este es el principal factor que explica por qué las landings pilar con alta demanda (`/terapia-emdr/`, `/psicologia-perinatal/`, `/duelo/`, `/toc/`) siguen oscilando entre las posiciones **36 y 65** pese al buen rendimiento on-page. Toda la ejecución ética de autoridad externa se coordina desde [plan-autoridad-externa-offpage.md](file:///Users/antoniolu/Documents/alexandra-psicologia/02-DOCS/wiki/seo/plan-autoridad-externa-offpage.md).

### 4.2. Enlaces Internos reportados por GSC: **`103`** (solo `10` URLs)

| URL en índice de enlaces GSC | Enlaces internos reportados |
|---|---:|
| `/` | `15` |
| `/blog/` | `15` |
| `/duelo-gestacional/` | `15` |
| `/duelo/` | `15` |
| `/psicologia-perinatal/` | `15` |
| `/terapia-emdr/` | `15` |
| `/blog/baby-blues-vs-depresion-posparto-diferencias/` | `5` |
| `/relaciones/2026/01/05/apego-ansioso-relaciones/` | `4` |
| `hablar-adolescente-salud-mental` | `3` |
| `/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/` | `1` |
| **Total GSC** | **`103`** |

> **Observación técnica clave:** en el `_site/` local actual las URLs `/infertilidad/`, `/sobre-mi/` y `/trauma-apego/` **SÍ tienen enlaces internos** y están incluidas en `sitemap.xml`, pero el índice de enlaces de GSC va con retraso y aún no las había rastreado (consistente con su estado `Discovered - currently not indexed`, último rastreo `N/A`).

---

## 5. Rendimiento (`28 días` vs. `28 días anteriores`, Web)

### 5.1. Totales Comparativos

| Métrica | Últimos 28 días | 28 días anteriores | Diferencia | Variación |
|---|---:|---:|---:|---:|
| **Clics** | **`39`** | `10` | `+29` | **`+290 %`** |
| **Impresiones** | **`4.811`** | `1.725` | `+3.086` | **`+179 %`** |
| **CTR medio** | **`0,8 %`** | `0,6 %` | `+0,2 pp` | Mejora ligera |
| **Posición media** | **`46,2`** | `40,4` | `+5,8` | Dilución esperada por expansión semántica en EMDR/TOC (pos. `50–69`) |
| **Search appearance** | `No data` | — | — | Sin resultados enriquecidos destacados aún |

### 5.2. Top 10 Consultas por Crecimiento de Impresiones

| # | Consulta | Impresiones (28d vs. prev.) | Δ Imp | Posición media (28d vs. prev.) | Lectura |
|---:|---|---:|---:|---:|---|
| 1 | `terapia emdr online` | `374` vs `29` | `+345` | `61,4` vs `67,5` | Despegue semántico; mejora `6,1` posiciones |
| 2 | `especialista en trauma emdr online` | `174` vs `14` | `+160` | `57,7` | Alta intención transaccional EMDR |
| 3 | `psicologo emdr online` | `159` vs `1` | `+158` | `64,4` | Nueva entrada en volumen alto |
| 4 | `psicóloga emdr online` | `392` vs `251` | `+141` | `65,9` | Query líder de EMDR en femenino |
| 5 | `emdr online` | `131` vs `0` | `+131` | `65,7` | Genérica competitiva; exige backlinks |
| 6 | `psicóloga perinatal online` | `168` vs `59` | `+109` | `41,5` | Pilar core perinatal en crecimiento |
| 7 | `psicóloga emdr para adultos online` | `159` vs `54` | `+105` | `53,7` | Long-tail transaccional EMDR |
| 8 | `duelo perinatal` | `121` vs `35` | `+86` | `69,1` | Demanda informacional + clínica |
| 9 | `psicologo online obsesiones compulsivas` | `88` vs `9` | `+79` | `52,3` | Expansión vertical `/toc/` |
| 10 | `psicologo online especializado en obsesiones compulsivas` | `86` vs `12` | `+74` | `57,6` | Long-tail `/toc/` |

### 5.3. Top Consultas en Posiciones `4–25` (Zona de Empuje)

| Consulta | Impresiones | Clics | CTR | Posición media | Nota |
|---|---:|---:|---:|---:|---|
| `salud perinatal online` | `36` | — | — | `21,1` | Empujar a Top 10 con enlaces a `/psicologia-perinatal/` |
| `psicologa duelo online` | `31` | — | — | `24,7` | Empujar `/duelo/` |
| `consulta psicológica online para duelo complicado` | `28` | — | — | `24,5` (desde `40`) | Mejora notable de `+15,5` posiciones |
| `apoyo psicológico fiv valencia` | `27` | — | — | `16,6` (desde `29`) | Mejora notable de `+12,4` posiciones; clave para `/infertilidad/` |
| **`alexandra barroso`** | **`18`** | **`4`** | **`22,2 %`** | **`5,8` (desde `1,0`)** | **Vigilancia de marca:** caída de `1,0 → 5,8`; reforzar entidad (`sobre-mi`, COPCV, Doctoralia, LinkedIn) |
| `psicologo online trastorno obsesivo compulsivo` | `13` | — | — | `22,0` | Zona de ataque `/toc/` |
| `psicologo online especializado en control compulsivo` | `10` | — | — | `14,2` | Cerca del Top 10 |
| `psicóloga suiza` | `7` | `1` | — | `15,4` | Tracción real para `/psicologa-espanola-suiza/` |
| `psicologo duelo online` | `7` | `1` | — | `22,3` | Conversión temprana en duelo |
| `duelo online` | `7` | — | — | `24,4` | Consolidar `/duelo/` |

### 5.4. Top 10 Páginas por Crecimiento de Impresiones (+ Referencia Home `/`)

| # | Página | Clics (28d vs. prev.) | Imp (28d vs. prev.) | Δ Imp | CTR | Posición media |
|---:|---|---:|---:|---:|---:|---:|
| 1 | `/terapia-emdr/` | `9` vs `0` | `1.965` vs `453` | `+1.512` | — | `60,0` |
| 2 | `/toc/` | `0` vs `1` | `543` vs `95` | `+448` | — | `48,3` |
| 3 | `duelo-perinatal-gestacional-fases-apoyo` | — | `396` vs `102` | `+294` | — | `54,9` |
| 4 | `/duelo/` | `4` vs `0` | `559` vs `328` | `+231` | — | `37,8` |
| 5 | `/psicologia-perinatal/` | — | `551` vs `426` | `+125` | — | `36,2` |
| 6 | `impacto-psicologico-reproduccion-asistida-fiv` | `1` vs `0` | `125` vs `36` | `+89` | — | `16,6` |
| 7 | `pensamientos-intrusivos` | `1` vs `2` | `158` vs `70` | `+88` | — | `6,4` |
| 8 | `/psicologa-espanola-suiza/` | `5` vs `0` | `75` vs `0` | `+75` | **`6,7 %`** | `27,9` |
| 9 | `baby-blues` | — | `65` vs `6` | `+59` | — | `17,2` |
| 10 | `/duelo-gestacional/` | `3` vs `1` | `119` vs `73` | `+46` | **`2,5 %`** | `42,9` |
| *Ref.* | **`/` (Home)** | **`12` vs `6`** | `62` vs `46` | `+16` | **`19,4 %`** | **`6,4`** |

### 5.5. Los 4 Nuevos Quick Wins (Top `4–12` con `0` clics)

| Artículo satélite (slug) | Posición media | Impresiones | Clics | Oportunidad |
|---|---:|---:|---:|---|
| `matrescencia-crisis-identidad-posparto-duelo` | **`4,0`** | `12` | `0` | Optimizar `<title>`/`meta description` orientados a CTR y CTA perinatal |
| `embarazo-arcoiris-miedo-hipervigilancia-tras-perdida` | **`6,1`** | `13` | `0` | Reforzar snippet emocional/clínico y enlace a `/duelo-gestacional/` y `/psicologia-perinatal/` |
| `ruptura-pareja-viviendo-en-el-extranjero` | **`8,2`** | **`35`** | `0` | Mayor volumen de los 4; priorizar snippet y enlace a `/psicologa-espanola-extranjero/` |
| `fallos-implantacion-embarazos-bioquimicos-trauma` | **`12,1`** | `12` | `0` | A las puertas del Top 10; enlazar a `/infertilidad/` y `/terapia-emdr/` |

---

## 6. Plan de Mejoras Priorizado (`P0` / `P1` / `P2`)

| Prioridad | Acción | URLs / Alcance | Objetivo |
|---|---|---|---|
| **P0 (Inmediato)** | **Desbloquear indexación de las 3 URLs `Discovered - currently not indexed`** | `/infertilidad/`, `/sobre-mi/`, `/trauma-apego/` (+ seguimiento de reindexación previa del 21–22 dic en `duelo-perinatal` y `baby-blues`) | Pasar de `N/A` a `Indexed` y reforzar señal E-E-A-T (`sobre-mi` + credencial `PIR · CV-13539`). |
| **P0 (Inmediato)** | **Consolidar señal `https://` canónica y vigilar siguiente lectura de `sitemap.xml`** | Las 7 URLs `http://` con canónica correcta + `sitemap.xml` (`38` → nuevas URLs tras despliegue) | Reducir rastreo desperdiciado en `http://` y confirmar descubrimiento de URLs de dic. |
| **P1 (Corto plazo)** | **Optimizar CTR y enlazado interno de los 4 nuevos Quick Wins (`0` clics en pos. `4–12`)** | `matrescencia`, `embarazo-arcoiris`, `ruptura-pareja-extranjero`, `fallos-implantacion` | Captar los primeros clics desde Top 4–12 y transferir autoridad a landings pilar. |
| **P1 (Corto plazo)** | **Vigilancia y refuerzo de marca (`alexandra barroso`: pos. `5,8` desde `1,0`)** | Home `/`, `/sobre-mi/`, `schema.sameAs` (COPCV hoy; Doctoralia solo cuando devuelva HTTP `200`) | Recuperar pos. `1,0–2,0` en búsqueda de marca y blindar identidad de entidad. |
| **P1 (Corto plazo)** | **Aprovechar el pico de `pensamientos-intrusivos` (`+8.900 %`, pos. `6,4`) y `psicóloga suiza` (pos. `15,4`)** | `/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/`, `/psicologa-espanola-suiza/` | Maximizar clics cualificados hacia `/psicologia-perinatal/`, `/toc/` y reservas online. |
| **P2 (Autoridad Externa)** | **Ejecutar Playbook Off-Page ético (revertir `0` enlaces externos)** | COPCV Webs de Colegiad@s, Asociación EMDR España, Doctoralia (tras moderación), directorios expat, red clínica Valencia/España, *guest posts* y podcasts | Conseguir los primeros `10–15` dominios de referencia limpios y deontológicos en 90 días. *(Ver Sección 7 de [plan-autoridad-externa-offpage.md](file:///Users/antoniolu/Documents/alexandra-psicologia/02-DOCS/wiki/seo/plan-autoridad-externa-offpage.md)).* |

> **Nota deontológica:** todas las mejoras editoriales y externas respetan la firma canónica (**Psicóloga Especialista en Psicología Clínica, vía PIR · Colegiada CV-13539**), sin referencias a PGS, sin promesas garantistas, sin compra de enlaces ni granjas de backlinks, y utilizando la fórmula prudente `"según condiciones particulares de cada póliza"` cuando se mencionan seguros de reembolso.

---

## 7. KPIs de Seguimiento a `30 / 60 / 90` Días (Tabla de Verificación Futura)

| Métrica en GSC | Línea base (`22 dic 2026`) | Meta `30 días` | Meta `60 días` | Meta `90 días` | Estado / Fecha verificación |
|---|---:|---:|---:|---:|---|
| **URLs `Discovered - currently not indexed`** | `3` (`/infertilidad/`, `/sobre-mi/`, `/trauma-apego/`) | `0` | `0` | `0` | Pendiente |
| **Enlaces externos conocidos por GSC** | `0` | `2–4` dominios | `6–8` dominios | `10–15` dominios | Pendiente |
| **Marca `alexandra barroso` (pos. media)** | `5,8` (desde `1,0`) | `≤ 2,5` | `≤ 1,5` | `1,0` | Pendiente |
| **`/psicologia-perinatal/` (pos. media)** | `36,2` | `< 30` | `< 25` | `< 20` | Pendiente |
| **`/terapia-emdr/` (pos. media)** | `60,0` | `< 52` | `< 42` | `< 35` | Pendiente |
| **`/duelo/` (pos. media)** | `37,8` | `< 32` | `< 26` | `< 22` | Pendiente |
| **`apoyo psicológico fiv valencia` (pos. media)** | `16,6` | `< 14` | `≤ 10` | `Top 8` | Pendiente |
| **Clics 28 días (Web)** | `39` | `≥ 55` | `≥ 80` | `≥ 110` | Pendiente |
| **Clics acumulados en los 4 Quick Wins** | `0` | `≥ 2` | `≥ 5` | `≥ 10` | Pendiente |
| **Reindexación `duelo-perinatal` y `baby-blues` (21–22 dic)** | Solicitada | Confirmada (`Indexed`) | Crecimiento imp/pos | Crecimiento clics | Pendiente |
