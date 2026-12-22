---
author: Antonio Lu Lee
branch: main
date: "2026-11-13"
status: done
---
# FTD — CRO de conversión a WhatsApp (medición, hero móvil, CTA unificado)

## Intent
Aumentar el porcentaje de visitas que abren WhatsApp y, sobre todo, poder medirlo. La auditoría del 2026-11-13 detectó: ningún evento de clic en GA4, CTA principal fuera de la primera pantalla en móvil, banner de cookies tapando el botón flotante, 7 textos distintos para la misma acción, y una home sin «cómo funciona» ni CTA final.

## Scope
- **Incluido:**
  - Evento GA4 `generate_lead` (`method: whatsapp`, `cta_location`, `page_path`) en todos los enlaces `wa.me`, vía `data-cta` + listener global. `gtag` expuesto en `window`.
  - Hero de home y de landings: en móvil, texto + CTA antes de la foto; quitar el `|` del H1 de la home; microcopy bajo el CTA de la home; secundario «¿Cómo funciona?» → `#como-funciona`.
  - Banner de cookies que no tape CTAs: en móvil es compacto y aparece tras el primer scroll (>120 px) o a los 3 s; en todos los anchos el botón flotante sube exactamente la altura del banner. `animate-ping` con `motion-reduce:hidden`.
  - Navegación completa del header desde `xl` (1280 px); por debajo, menú hamburguesa (a 1024 px no cabía con el CTA nuevo).
  - Texto de CTA único «Pedir valoración gratuita» + icono WhatsApp en header, hero, landings activas, blog, autoevaluación, especialidades y sobre-mí. Excepciones deliberadas (enlaces secundarios conversacionales): FAQ «Escríbeme por WhatsApp» y 404 «Escríbeme».
  - Include reutilizable `pasos-whatsapp.html` (home + landings) y `cta-final.html` (home + landings). Home: bloque «Cómo funciona» tras «¿En qué momento…?» y CTA final.
  - Contraste AA del texto dorado: nuevo color `accent-strong` (#8a6508, ≈5:1 sobre crema) para `text-accent` en modo claro.
- **Excluido:**
  - Las 6 landings ocultas Vía 1 (solo heredan los cambios de plantilla; su `cta_text` legacy no se toca).
  - Referencia `(ref: …)` dentro del mensaje pre-escrito: altera el texto que envía la paciente en un contexto sensible. Decisión pendiente de Antonio/Alexandra.
  - Reordenación completa de la home, precio, testimonios (riesgo RD 1907/1996), CTA a mitad de artículo y foto en la bio del blog: siguientes FTD.

## Checklist
- [x] Tracking: `window.gtag` + listener + `data-cta` en todos los `wa.me` · 133 enlaces `wa.me` en 27 páginas, **0 sin `data-cta`** (+ autoevaluación dinámica etiquetada)
- [x] Hero móvil home + landings · CDP 375×667 (`mobile: true`): CTA bottom 502–595 px < 667 en las 5 páginas activas medidas, sin scroll horizontal
- [x] Cookies vs flotante + reduced-motion · móvil: banner diferido al primer scroll/6 s, compacto (198 px); 0 solapes flotante/banner en móvil y 1440×900; banner a la derecha en ≥sm (no toca el CTA en x 104–408)
- [x] CTA unificado · 0 textos antiguos en páginas activas de `_site/`; iconos WhatsApp en header, blog, FAQ, sobre-mí y especialidades
- [x] Includes `pasos-whatsapp` y `cta-final`; home con «Cómo funciona» (`#como-funciona`) y CTA final · presentes en `_site/index.html`
- [x] `accent-strong` · 17 sustituciones, 0 `text-accent` sólidos restantes; ratio 3.06→5.01 (crema), 2.82→4.62 (crema alt), 2.78→4.55 (badge accent/10)
- [x] Controles: `npm run build:css` ✅, `jekyll build` ✅, JSON-LD 68/68 válidos ✅, `rsc risk` tier 1 ✅, revisor en contexto limpio ✅ APPROVE (0 blockers, 4 should-fix y 3 nits resueltos o registrados)

## Evidence
- `npm run build:css` → `Done in 347ms` (exit 0). `rbenv exec bundle exec jekyll build` → `done in 0.18 s` (exit 0). Nota: en el sandbox, el Ruby de sistema falla por `RUBYOPT=--yjit`; el build se ejecuta con el Ruby de rbenv.
- Validador `scratch/validate-cro.js` sobre `_site/`: `{pages: 27, waLinks: 133, untagged: 0, jsonld: 68, jsonErr: [], oldHits: []}`; ubicaciones: header 27, header-movil 27, flotante 27, landing-hero/intermedio/cta-final 12 c/u, blog-final 8, home-hero/como-funciona/faq/especialidades/cta-final 1 c/u, sobre-mi 2, 404 1, autoevaluación (dinámico).
- Blog: el flotante usa el mensaje del artículo (`Hola Alexandra, he leído tu artículo '…'`); corregido salto de línea que se colaba en el mensaje del CTA final del post.
- Medición CDP (`scratch/cdp-measure.mjs`) — primera visita sin banner al cargar; tras scroll: banner 198 px, flotante por encima, `floOverlap: false`. Escritorio 1440×900: banner x≥976, CTA x 104–408.
- Capturas detectaron y se corrigieron: banner tapando CTA en móvil (v1), menú desbordado a 800 px (nav completa pasa a `lg`), banner a la izquierda tapando CTA en escritorio (vuelve a la derecha).
- `npx --offline @ericrisco/rsc risk` → `tier 1`, reviewers 1, human approval not required.
- ⚠️ Otra sesión trabaja en paralelo en esta carpeta (artículo TEPT: `_posts/2026-11-13-parto-traumatico-*`, `02-DOCS/wiki/index.md`, hunks en `psicologia-perinatal.yml` y `terapia-emdr.yml`). No forman parte de este FTD; separar al hacer commit.

- Revisión en contexto limpio (`e3d5ab9e-f0a0-40ee-b2ad-2b07f5ded2a5`): **APPROVE**. Should-fix: (1) Scope desalineado con la posición del banner → Scope corregido; (2) FAQ/404 con texto distinto → registrados como excepciones; (3) sesgo de medición por banner diferido en móvil → timeout bajado de 6 s a 3 s y registrado abajo; (4) hunks de la otra sesión en `post.html` (`parto_emdr`) y `site.yml` (`cluster_ctas.parto_emdr`) → stage por hunks. Nits resueltos: header a 1024 px (captura: se apretaba → `xl`), `onScroll()` inicial, re-cálculo de altura en `resize`.
- **Sesgo de medición conocido:** en móvil, quien pulse WhatsApp antes de 3 s sin hacer scroll no habrá visto el banner y no se medirá. `home-hero`/`landing-hero` quedarán algo infra-contados en móvil frente a escritorio.

## Next
1. Revisión humana (REVIEW.md §4) de los textos nuevos de la home en `_data/site.yml` (H1, subtítulo, microcopy, «Cómo funciona», CTA final) por Alexandra.
2. En GA4 Admin → Eventos: marcar `generate_lead` como evento clave y crear la dimensión personalizada `cta_location` (ámbito evento).
3. Commit separando hunks de la otra sesión (`git add -p` en `_layouts/post.html`, `_data/site.yml`, `psicologia-perinatal.yml`, `terapia-emdr.yml`).
4. Tras 2–4 semanas de datos: siguiente FTD (CTA a mitad de artículo, foto en bio del blog, WhatsApp en footer, botón de WhatsApp primero en el resultado de la autoevaluación, decisión sobre precio y testimonios).

### Cierre del FTD (2026-12-22)

Implementación y revisión documentadas e integradas en el commit `af58732`. Se conservan las acciones posteriores de GA4 como seguimiento.
