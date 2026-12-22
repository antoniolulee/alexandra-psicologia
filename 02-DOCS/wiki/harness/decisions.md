# Harness decisions

- Accepted plan `73e48b4d47a80cc33afe5eaffb711b75572fb94c446d201d4a3efeba81fec130`.
- Project kind: software.
- SDD: deferred.
- 2026-11-11: Activado flujo ASDD a petición del usuario. Ratificada constitution v1.0.0 y establecido REVIEW.md.

- Accepted plan `1cc53d00fdbebb6bcebe07a92c5bd3d65ac2f12012dceda0da50aa52a8e87830`.
- Project kind: software.
- SDD: selected.
- 2026-11-11: Ratificada la Guía Maestra de GEO/AEO y SEO Clínico E-E-A-T (`02-DOCS/wiki/seo/guia-maestra-geo-aeo-seo-clinico.md`) como norma previa e imperativa a la instanciación de subagentes autónomos de redacción y optimización.
- 2026-11-11: Instanciados y configurados los 3 subagentes de contenido y SEO (`redactor-clinico`, `optimizador-geo`, `auditor-deontologico`) en el entorno de ejecución y persistidos bajo `.gemini/agents/`.
- 2026-11-13: Refactorización y simplificación arquitectónica en 3 fases sin sobreingeniería (`02-DOCS/wiki/ftd/2026-11-13-refactorizacion-simplificacion-arquitectura.md`): eliminación de datos/dependencias muertas (`_data/design.yml`, `_data/articles.yml`, `jekyll-seo-tag`, `footer_specialties`), centralización de `especialidad_defaults` y `blog` (`categories`, `author_bio`, `cluster_ctas`) en `_data/site.yml`, `defaults` de `_config.yml`, preservación explícita de `permalink` legacy en posts anteriores, herencia unificada de `_layouts/{especialidad,post,404}.html` sobre `_layouts/default.html` y extracción de `_includes/{icon,date-es,faq-accordion,faq-schema,post-card}.html` conservando equivalencia total de `_site/` (26 HTML, 64 JSON-LD, 0 CLS).

Las decisiones de posicionamiento, captación y conversión figuran en [Negocio](../negocio/decisiones.md).
