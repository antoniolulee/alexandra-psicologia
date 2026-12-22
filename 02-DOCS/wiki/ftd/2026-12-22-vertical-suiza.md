---
author: Antonio Lu Lee
branch: main
date: "2026-12-22"
status: active
---
# Vertical Suiza — ejecución del plan (22 dic 2026)

## Intent
Ejecutar la estrategia de [estrategia-vertical-suiza.md](../seo/estrategia-vertical-suiza.md) para subir `/psicologa-espanola-suiza/` (pos. 27,9, CTR 6,7 %) hacia el Top 10 y atraer más mujeres españolas residentes en Suiza, corrigiendo además las afirmaciones sobre reembolso de seguros suizos.

## Scope
- **Incluido:**
  - Landing `_data/especialidades/psicologa-espanola-suiza.yml` (snippet, Romandía y Ticino, honestidad LAMal/KVG, FAQs, `areaServed`, artículos relacionados).
  - FAQ de seguros en `_posts/2026-12-22-baja-maternal-14-semanas-suiza-culpa-posparto.md`.
  - 3 artículos satélite nuevos y sus portadas `1200x675` WebP:
    - `/blog/psicologo-en-suiza-lamal-kvg-terapia-en-espanol/`
    - `/blog/soledad-hacer-amigos-suiza-espanola/`
    - `/blog/fiv-ovodonacion-espana-viviendo-en-suiza/`
  - `llms.txt`.
  - Wiki: estrategia del vertical, plan off-page (Suiza + corrección TherapyRoute), kit (plantillas 6.5), estrategia Europa, este FTD e índice.
- **Excluido:**
  - `git commit` / `git push` sin confirmación.
  - Altas y envíos externos (requieren a Alexandra).
  - Decidir tarifas en CHF o publicidad de pago.

## Checklist
- [x] Estrategia del vertical Suiza escrita en la wiki.
- [x] Landing Suiza optimizada y seguros corregidos.
- [x] 3 artículos satélite redactados.
- [x] 3 portadas generadas, convertidas a `1200x675` WebP e inspeccionadas.
- [x] Enlazado interno, `llms.txt` y plan off-page actualizados.
- [x] `bundle exec jekyll build` y `node 01-TOOLS/audit-seo-health.mjs --strict-length` sin errores ni avisos.
- [x] Auditoría deontológica independiente `APROBADO`.
- [x] Publicar la versión validada en GitHub Pages con autorización del usuario.
- [x] Comprobar las cinco URLs y el sitemap en producción.

## Evidence
- Portadas: `psicologo-suiza-lamal-terapia-espanol.webp` (`1200x675`, 72 KB), `soledad-amigos-suiza-espanola.webp` (`1200x675`, 126 KB), `fiv-ovodonacion-espana-desde-suiza.webp` (`1200x675`, 66 KB). Inspeccionadas: sin texto, sin logotipos, sin caras de frente.
- Jekyll compiló con el entorno de producción y Ruby 3.2.2, que tiene instaladas las dependencias del repositorio. La auditoría SEO estricta comprobó 58 páginas indexables, 49 URLs en el sitemap, 207 bloques JSON-LD, 243 etiquetas de imagen y 3.113 enlaces internos sin roturas. Las cinco URLs del bloque Suiza aparecen en el sitemap.
- La primera revisión deontológica identificó mejoras de precisión en seguros, disponibilidad según ubicación, recursos de urgencia, baja maternal y afirmaciones clínicas. Se corrigieron los textos y se añadieron fuentes directas. La [OFSP explica la prescripción y la facturación al seguro básico](https://www.bag.admin.ch/fr/nouvelle-reglementation-de-la-psychotherapie-pratiquee-par-des-psychologues-a-partir-du-1er-juillet-2022). El [portal federal de urgencias](https://www.ch.ch/fr/securite-et-droit/dangers-et-urgences/) distingue los servicios de emergencia de la línea de escucha.
- Revisión independiente de la versión final: **APROBADO** en cinco contenidos, sin hallazgos editoriales bloqueantes. Se comprobaron los avisos sanitarios, las referencias, las cabeceras YAML y los enlaces a las páginas pilar. En el HTML generado se verificaron los cuatro enlaces recíprocos entre la landing y los artículos, y los cuatro avisos sanitarios al pie.
- El commit `8fe4038` se publicó el 22 de diciembre de 2026. [GitHub Pages completó el despliegue](https://github.com/antoniolulee/alexandra-psicologia/actions/runs/50942177207).
- Las cinco URLs devolvieron HTTP 200, sirvieron el contenido validado y declararon su propia URL canónica. El [sitemap de producción](https://alexandrabarroso.com/sitemap.xml) devolvió HTTP 200 e incluyó las cinco entre sus 49 entradas.

## Next
- Publicación y verificación completadas. La página invita a consultar disponibilidad por ubicación. La habilitación concreta para atender desde España queda pendiente de confirmar antes de anunciar disponibilidad general.
