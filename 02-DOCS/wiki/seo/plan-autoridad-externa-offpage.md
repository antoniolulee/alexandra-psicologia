---
title: "Plan de Autoridad Externa (Off-Page SEO, GEO/AEO y Red de Derivación Clínica)"
description: "Hoja de ruta práctica de 90 días (100% ética y deontológica) para generar backlinks de autoridad, menciones de entidad E-E-A-T y derivación de pacientes hacia las landings pilar en España (Valencia/Online) y Europa (Londres, Berlín, Francia)."
author: "Antonio Lu Lee"
date: "2026-12-10"
status: "ratified"
tags: [seo, off-page, backlinks, e-e-a-t, geo, derivacion-clinica, europa, perinatal, emdr]
---

# Plan de Autoridad Externa (Off-Page SEO, GEO/AEO y Red de Derivación Clínica)

> **Propósito:** Desbloquear el posicionamiento orgánico de las landings transaccionales que ya acumulan miles de impresiones en Google Search Console pero siguen en páginas 3–7 por falta de autoridad de dominio externa, y acelerar la captación en Europa (Londres, Berlín y Francia) mediante enlaces legítimos, menciones de entidad y alianzas clínicas.

---

## 1. Diagnóstico de Partida (Respaldado por GSC `2026-12-10`)

Según [auditoria-search-console-2026-12-10.md](file:///Users/antoniolu/Documents/alexandra-psicologia/02-DOCS/wiki/seo/auditoria-search-console-2026-12-10.md), el trabajo on-page ya ha triplicado las impresiones diarias (~150–195/día) y ha colocado los artículos clínicos nuevos en posiciones 6–19 en menos de 30 días. Sin embargo, el cuello de botella de las *money pages* es **autoridad externa (backlinks + señales de entidad E-E-A-T)**:

| Página / Mercado Objetivo | Situación Real en GSC | Enlace / Señal Externa Prioritaria |
|---|---|---|
| `/terapia-emdr/` | **4.091 imp** · pos. **63,84** | Directorio oficial **Asociación EMDR España** + colaboraciones en trauma/parto traumático. |
| `/psicologia-perinatal/` | **4.053 imp** · pos. **38,46** (`salud perinatal online` pos. **18,23**) | Directorios sanitarios + artículos invitados en blogs de maternidad/matronas + perfiles clínicos. |
| `/duelo-gestacional/` | **8 clics** · CTR **2,71 %** (mayor conversión) | Directorios/recursos de duelo perinatal y asociaciones de familias. |
| `/infertilidad/` | `apoyo psicológico fiv valencia` pos. **18,87** | **Google Business Profile (Valencia)** + red de derivación con clínicas FIV y ginecólogos locales. |
| **Europa (`DEU`, `GBR`, `FRA`, `NLD`)** | **35 % de clics totales** · pos. **7–14** | Directorios de profesionales españoles en UK/Alemania/Francia + comunidades de maternidad expat. |

### Reglas Deontológicas No Negociables (YMYL + COP)
- **Cero granjas de enlaces ni compra de backlinks spam:** Penalizable por Google y contrario al rigor sanitario.
- **Coherencia de Entidad (NAP + Credenciales):** En todos los perfiles externos usar siempre la misma firma canónica:
  > **Alexandra Barroso** — Psicóloga Especialista en Psicología Clínica (vía PIR · Colegiada CV-13539) · Terapeuta EMDR acreditada · `https://alexandrabarroso.com` · `contacto@alexandrabarroso.com` · Valencia (Atención 100 % Online en España y Europa).

### Actualización 2026-12-22 (Auditoría Profunda GSC y Estado Doctoralia)
Según la verificación en vivo de [auditoria-search-console-profunda-2026-12-22.md](file:///Users/antoniolu/Documents/alexandra-psicologia/02-DOCS/wiki/seo/auditoria-search-console-profunda-2026-12-22.md):
- **Enlaces externos verificados en GSC:** **`0`** (*No data* en *top linked pages*, *top linking sites* y *top linking text*). Este dato confirma que la autoridad externa sigue siendo el cuello de botella principal para sacar a `/terapia-emdr/` (pos. `60,0`), `/duelo/` (pos. `37,8`) y `/psicologia-perinatal/` (pos. `36,2`) de las páginas 4–6.
- **Enlaces internos indexados en GSC:** **`103`** repartidos solo en 10 URLs (`/infertilidad/`, `/sobre-mi/` y `/trauma-apego/` aparecen aún como `Discovered - currently not indexed`, último rastreo `N/A`, aunque en `_site/` local sí están enlazadas y en `sitemap.xml`).
- **Vigilancia de marca:** `alexandra barroso` pasó de pos. **`1,0` → `5,8`** (`18` imp, `4` clics, `22,2 %` CTR en 28d). Reforzar señales de entidad (`sobre-mi`, COPCV, EMDR España, Doctoralia, LinkedIn) es prioritario.
- **Estado verificado de Doctoralia (`2026-12-22`):** `https://www.doctoralia.es/perfil/alexandra-barroso-diaz` devuelve actualmente **`301 → /psicologo/valencia`** (sigue en moderación). **No añadir esta URL a `schema.sameAs` en `_data/seo.yml` hasta confirmar HTTP `200`.**

---

## 2. Bloque 1: Directorios Sanitarios, Colegiados y Expat (Semanas 1–3)

Son los enlaces de mayor retorno inicial: validan la identidad sanitaria ante Google (**E-E-A-T**) y los LLMs (**GEO/AEO**) y aportan tráfico referido de alta intención.

### A. Autoridad Sanitaria y Colegiada (Prioridad Máxima)
- [ ] **Colegio Oficial de Psicología de la Comunitat Valenciana (COPCV) — Ficha pública localizada y enlazada en `schema.sameAs` (2026-12-21):** Existe ficha oficial pública en `https://www.cop-cv.org/sede-electronica/busqueda-de-psicologos/psicologo/CV13539` (muestra `CV13539`, `ALEXANDRA BARROSO DÍAZ`, `Título de Especialista en Psicología Clínica` y `Licenciatura en Psicología`, sin dirección profesional ni enlace web). Ya añadida a `schema.sameAs` en `_data/seo.yml`. Pendiente: iniciar sesión en `https://www.cop-cv.org/login/` y dar de alta `https://alexandrabarroso.com/` en **Webs de Colegiad@s** (`https://www.cop-cv.org/sede-electronica/area-reservada-a-colegiados/pagina-web/`). Textos listos para copiar y pegar en la Sección 6 de `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md`.
- [ ] **Asociación EMDR España (`emdr-es.org`) — Pendiente:** Comprobado en `emdr-es.org/Terapeutas` (2026-12-21) que Alexandra no aparece todavía en el directorio público; requiere entrar en `ACCESO SOCIOS` (`https://www.emdr-es.org/Account/Login`) para activar visibilidad y enlazar directamente a `https://alexandrabarroso.com/terapia-emdr/` (o a la Home si solo admite dominio raíz). Es el backlink temático más potente para desbloquear `/terapia-emdr/`. Textos listos para copiar y pegar en la Sección 6 de `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md`.
- [x] **Google Business Profile (Valencia · Área de servicio Online):** Completado (2026-12-21). Ficha verificada sin exponer domicilio privado, área de servicio configurada (Valencia, España y Europa), LinkedIn enlazado, categorías secundarias, atributos, URL de reservas (`https://alexandrabarroso.com/#autoevaluacion`) y 5 servicios clínicos dados de alta. Pendiente a medio plazo: recopilar reseñas verificadas respetando confidencialidad.
- [ ] **Asociación Española de Psicología Perinatal — AEPP (`asociacionpsicologiaperinatal.es`):** Dispone de **Directorio nacional de especialistas** filtrable por modalidad online y provincia. Es el equivalente perinatal a EMDR España en autoridad temática (evaluar requisitos de asociación). Enlazar a `https://alexandrabarroso.com/psicologia-perinatal/`.
- [ ] **Sociedad Marcé Española para la Salud Mental Perinatal (MARES):** Sociedad científica referente en salud mental perinatal (congresos, investigación y red asistencial). Evaluar vinculación para reforzar E-E-A-T y redes de derivación.
- [ ] **Sociedad Española de Fertilidad — SEF (`sefertilidad.net`):** *Grupo de Interés en Psicología* en medicina reproductiva (revisar requisitos de membresía y redes de derivación clínica).
- [ ] **Asociación Red Nacional de Infértiles (`redinfertiles.com`) — Alta prioridad Fertilidad/Valencia:** Dispone de **directorio público de gabinetes psicológicos colaboradores** en España (incluida **Valencia**) ofreciendo condiciones preferentes a asociadas. Backlink hiper-temático + captación directa para `/infertilidad/`.
- [ ] **Reproducción Asistida ORG (`reproduccionasistida.org`):** Portal médico líder en fertilidad en español con **directorio filtrable de especialistas en Psicología** y posibilidad de publicar artículos firmados con bio profesional. Enlazar a `https://alexandrabarroso.com/infertilidad/`.
- [ ] **Asociaciones de duelo gestacional y perinatal (derivación + recursos):** **Nubesma** (fuerte arraigo en la **Comunidad Valenciana**), **Umamanita** (`umamanita.es`), **FEDUP** (`fedupduelo.org`), **Petits amb Llum** (`petitsambllum.org`) y **Red El Hueco de mi Vientre** (`redelhuecodemivientre.es`). Aunque son redes de apoyo mutuo (no directorios comerciales), mantienen listados de psicólogas perinatales colaboradoras y páginas de recursos recomendados → empuje directo a `/duelo/` y `/duelo-gestacional/`.

### B. Portales Sanitarios Españoles con Alta Autoridad de Dominio
*(Priorizar fichas gratuitas o de perfil profesional verificado que incluyan enlace web y mención de marca)*:
- [ ] **Doctoralia (España) — En moderación (2026-12-21):** Perfil profesional gratuito creado y configurado al completo (`slug: alexandra-barroso-diaz`, **80 puntos de visibilidad**): foto de perfil (`alexandra-hero.webp`), colegiada `CV-13539`, bio canónica con `https://alexandrabarroso.com`, 4 subespecialidades (`Psicología Clínica`, `Terapia EMDR`, `Psicología Perinatal`, `Psicología de la Reproducción Asistida`), 13 áreas clínicas, **Consulta online** completa (web `https://alexandrabarroso.com/`, instrucciones de videollamada cifrada 50 min, 3 métodos de pago —transferencia, tarjeta y Bizum—, factura PIR para seguros de reembolso, política de cancelación 24 h y 6 servicios del catálogo oficial incluida `Primera entrevista telefónica` a `0 €`, sin exponer dirección privada), además de experiencia, educación, idiomas y LinkedIn guardados. Único pendiente: aprobación de moderación de `CV-13539` (~24–48 h laborables) y, al activarse la URL pública, incorporarla a `schema.sameAs` en `_data/seo.yml`.
- [ ] **MundoPsicólogos (`mundopsicologos.com`) — En moderación (2026-12-22):** Perfil profesional gratuito completado (`com=489065`, plan básico sin coste, sin exponer dirección privada): nombre `Alexandra Barroso Díaz`, `CV13539` (COPCV), foto de perfil, bio canónica de 1.015 caracteres con `https://alexandrabarroso.com/`, modalidad `Consulta online` (`Valencia`), 9 especialidades (`Psicología Perinatal`, `EMDR`, `Trauma`, `Duelo`, `TOC`, `Ansiedad`, `Depresión`, `Psicoterapia`, `Terapias de adultos`), formación completa (UCM, PIR Arnau de Vilanova, UAH, EMDR España, Vithas Valencia al Mar), LinkedIn enlazado, primera consulta gratuita y franja orientativa `De 40 a 80 euros`. Único pendiente: aprobación de moderación (~48 h) y, al activarse la URL pública (`https://www.mundopsicologos.com/procard/alexandra-barroso-diaz/social` o ficha final), añadirla a `schema.sameAs` en `_data/seo.yml`.
- [ ] **`psicologos.org.es` (Directorio de Psicólogos España):** Alta básica **gratuita** de perfil profesional con enlace directo a `https://alexandrabarroso.com/` y bio canónica (10 min).
- [ ] **`cliini.es` (Directorio de Psicólogos en España):** Alta básica **gratuita** con modalidad online y contacto directo por WhatsApp (alineado con el flujo CRO de la web).
- [ ] **Psicología y Mente / TopDoctors:** Evaluar alta en perfiles con enlace a web y posibilidad de publicar 1–2 artículos de divulgación clínica firmados con bio y enlace a `alexandrabarroso.com`.

### C. Directorios y Portales de Españoles en Europa (Suiza, Francia, Reino Unido, Alemania)
*(Listado verificado el 2026-12-22 — todos compatibles con colegiación COP/PIR española + modalidad 100 % online):*
- [ ] **TherapyRoute (`therapyroute.com`) — Prioridad 1 Europa:** Plan básico **gratuito**, acepta colegiación COP española, filtro idioma Español + etiqueta *Expat* + modalidad online. Ficha lista para copiar y pegar en la Sección 6 de `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md` enlazando a `https://alexandrabarroso.com/psicologa-espanola-extranjero/`.
- [ ] **It's Complicated (`complicated.life`) — Prioridad 2 Europa:** Hub europeo de expats (sede Berlín; fuerte en Alemania, Suiza, Francia, UK y Países Bajos). Verificar condiciones de plan al registrarse; ficha lista para copiar y pegar en la Sección 6 de `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md` enlazando a `https://alexandrabarroso.com/psicologa-espanola-extranjero/`.
- [ ] **Expat.com (`expat.com`):** Directorio profesional por país (**Suiza**, **Francia**, **Reino Unido**, **Alemania**) para servicios de salud/psicología en español. Textos listos para copiar y pegar (Suiza y Francia) en la Sección 6 de `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md`.
- [ ] **Psico.org (`psico.org`):** Secciones específicas para **Suiza** y **Alemania** (online en español). Ficha lista para copiar y pegar en la Sección 6 de `02-DOCS/wiki/seo/kit-fase-1-autoridad-externa.md` enlazando a `https://alexandrabarroso.com/psicologa-espanola-suiza/`.
- [ ] **LocalNative (`localnative.space`) y My International Therapy (`my-international-therapy.com`):** Directorios nicho de terapia en lengua materna para expatriados en **París/Francia** y **Berlín/Alemania**. Enlazar a `https://alexandrabarroso.com/psicologa-espanola-extranjero/`.
- [ ] **Medios y guías de la diáspora española en Europa (colaboración editorial + guías de salud):**
  - **Suiza — `roadtoswiss.com`:** Guía de referencia para españoles en Suiza con apartado específico de **Salud en español** → enlazar a `https://alexandrabarroso.com/psicologa-espanola-suiza/`.
  - **Berlín / Alemania — `berlinamateurs.com`:** Revista y guía hispanohablante de referencia en Berlín que publica guías prácticas y colabora con psicólogos en español para duelo migratorio → enlazar a `https://alexandrabarroso.com/psicologa-espanola-berlin/`.
  - **Londres / Reino Unido — *El Ibérico*:** Periódico de referencia de la comunidad hispanohablante en UK con guías de servicios y colaboraciones editoriales → enlazar a `https://alexandrabarroso.com/psicologa-espanola-londres/`.
- **Descartados por exigir homologación/colegiación local:** FSP (Suiza), HCPC/BACP/Counselling Directory (UK), *Kassenzulassung* (Alemania) y Doctolib (Francia, exige RPPS/ADELI).

### D. Entidad Académica, Docente y de Marca (Recuperación pos. 1 en `alexandra barroso`)
- [ ] **Perfiles de docencia y alumni:** Solicitar/actualizar menciones con enlace a `https://alexandrabarroso.com/sobre-mi/` en páginas de docente de academias PIR donde se impartió clase, ponencias o directorios de antiguos alumnos (Universidad Complutense de Madrid, Universidad de Alcalá).
- [ ] **ORCID / ResearchGate / Google Scholar / Dialnet:** Si existen comunicaciones, pósteres de congresos PIR o publicaciones clínicas, crear/actualizar perfil canónico enlazando a `https://alexandrabarroso.com/sobre-mi/` para reforzar la entidad YMYL y la citabilidad GEO/AEO.

---

## 3. Bloque 2: Red de Derivación Clínica B2B2C (Semanas 2–8)

En salud perinatal y fertilidad, **una sola matrona privada o clínica de fisioterapia de suelo pélvico que confíe en ti genera pacientes recurrentes y enlaces desde su web** (sección "Colaboradores" o "Recursos recomendados").

### Perfiles Aliados Prioritarios
1. **Matronas independientes y centros de preparación al parto** (Valencia, Madrid, Barcelona + matronas españolas en Londres y Berlín): detectan tocofobia, depresión posparto, pensamientos intrusivos y parto traumático, pero no pueden hacer psicoterapia clínica PIR ni EMDR.
2. **Fisioterapeutas de suelo pélvico y osteópatas perinatales (Valencia y España):** atienden secuelas físicas de partos instrumentales/cesáreas de urgencia donde el TEPT posparto es muy frecuente.
3. **Asesoras de lactancia (IBCLC) y doulas:** están en primera línea ante el *baby blues* prolongado, la inhibición de lactancia tras pérdida gestacional y la soledad del posparto en el extranjero.
4. **Ginecólogos y clínicas de reproducción asistida (foco inicial: Valencia):** muchas pacientes piden apoyo psicológico **externo e independiente** a la clínica durante la FIV y la ovodonación.

### Plantillas de Contacto Ético (Peer-to-Peer, sin tono comercial)

#### Plantilla 1: Matrona / Fisioterapeuta de Suelo Pélvico (España / Valencia)
> **Asunto:** Colaboración clínica en salud perinatal y EMDR (Psicóloga Clínica PIR · Valencia/Online)
>
> Hola [Nombre],
>
> Soy Alexandra Barroso, Psicóloga Especialista en Psicología Clínica vía PIR (col. CV-13539) y terapeuta EMDR acreditada, afincada en Valencia y con consulta 100 % online.
>
> Sigo tu trabajo en [preparación al parto / suelo pélvico] y te escribo porque acompaño habitualmente a mujeres con tocofobia, depresión posparto, pensamientos intrusivos y secuelas de parto traumático (TEPT posparto con EMDR). Muchas veces nos encontramos con las mismas pacientes en momentos complementarios.
>
> Si en algún momento necesitas una profesional de confianza a la que derivar casos de salud mental perinatal, estaré encantada de conocernos en una llamada breve de 10 minutos para ver cómo trabajas y tenerte también en mi red de referencia.
>
> Te dejo mi web con guías clínicas gratuitas que a veces las matronas comparten con sus familias (por ejemplo, esta sobre pensamientos intrusivos en el posparto): https://alexandrabarroso.com/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/
>
> Un saludo cordial,
> Alexandra Barroso — Psicóloga Clínica (PIR · CV-13539)
> https://alexandrabarroso.com

#### Plantilla 2: Matrona / Comunidad de Madres Españolas en Londres o Berlín
> **Asunto:** Recurso gratuito en español para madres en [Londres / Berlín] (Psicóloga Clínica PIR)
>
> Hola [Nombre / equipo],
>
> Soy Alexandra Barroso, Psicóloga Clínica española (vía PIR, col. CV-13539) especializada en salud perinatal, fertilidad y terapia EMDR online en horario europeo (`CET/GMT`).
>
> He publicado una guía clínica gratuita sobre [ser madre en el extranjero sin tribu / duelo migratorio] pensada específicamente para mujeres españolas que atraviesan el posparto o la FIV lejos de su red familiar:
> https://alexandrabarroso.com/blog/maternidad-en-el-extranjero-sin-tribu-posparto/
>
> Si os encaja compartirla como recurso en vuestra comunidad o sección de enlaces útiles —o hacer una charla/Q&A gratuita sobre salud mental en el posparto a distancia— estaré encantada de colaborar.
>
> Un abrazo,
> Alexandra Barroso — https://alexandrabarroso.com/psicologa-espanola-extranjero/

---

## 4. Bloque 3: Digital PR, Guest Posting y Citabilidad GEO/AEO (Semanas 4–12)

### Activos Enlazables (*Linkable Assets*) ya publicados en tu web
No necesitas crear contenido nuevo para conseguir enlaces; ya tienes **4 piezas de altísimo valor clínico** listas para proponer como referencia:
1. **Pensamientos intrusivos en el posparto** (`/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/`) — Ya en **pos. 6,23** en Google; tema tabú que matronas y podcasts buscan explicar con rigor.
2. **Parto traumático y TEPT posparto con EMDR** (`/blog/parto-traumatico-tept-posparto-terapia-emdr/`) — Referencias PubMed verificadas; ideal para fisioterapeutas de suelo pélvico y blogs de parto respetado.
3. **Impacto psicológico de la FIV y betaespera** (`/blog/impacto-psicologico-reproduccion-asistida-fiv/`) — Ideal para foros/blogs de fertilidad y clínicas externas.
4. **Ser madre en el extranjero sin tribu** (`/blog/maternidad-en-el-extranjero-sin-tribu-posparto/`) — Ideal para comunidades de expatriadas en Londres, Berlín, París y Ámsterdam.

### Acciones de Digital PR y Entidad GEO/AEO
- **Reportaro (`reportaro.com`) — Prioridad Digital PR España (DA 70–90+ gratis):** Registrarse como fuente sanitaria colegiada en la sección de **Salud Mental** y monitorizar alertas diarias de periodistas de medios españoles (*El País, El Mundo, El Confidencial, elEconomista*, etc.). Regla operativa: responder en **< 2 horas** con titular claro, cita clínica basada en evidencia y firma canónica (`Psicóloga Especialista en Psicología Clínica vía PIR · Colegiada CV-13539`).
- **Qwoted y Featured:** Plataformas internacionales de *expert pitching* útiles para aparecer en medios extranjeros o ediciones globales en español (especialmente ángulo expat, maternidad en el extranjero y terapia en lengua materna).
- **Portales editoriales de salud y crianza con firma de experto:** Enviar propuestas de 2–3 titulares con evidencia científica y bio corta + enlace a **Webconsultas**, **CuídatePlus** (*Unidad Editorial*) y **Bebés y Más** (*Webedia*).
- **Infocop (`infocop.es`):** Portal oficial del Consejo General de la Psicología de España; valorar colaboraciones o artículos de divulgación clínica/técnica como especialista PIR (máxima autoridad institucional).
- **Artículos invitados (Guest Posts) de autoridad:** Proponer 1 artículo cada 3 semanas a blogs de matronas, portales de maternidad/fertilidad o medios locales de Valencia, firmando siempre con bio canónica y **1 enlace contextual hacia la landing pilar correspondiente** (`/psicologia-perinatal/`, `/terapia-emdr/`, `/duelo-gestacional/`, `/duelo/` o `/infertilidad/`).
- **Podcasts de maternidad, fertilidad y expatriados:** Participar como invitada clínica PIR en 2–4 podcasts en español (maternidad real, infertilidad/FIV, españoles en Londres/Berlín/Suiza). Cada episodio suele generar un backlink desde las *show notes* (Spotify, Apple Podcasts, web del podcast) y menciones de entidad que los modelos de IA indexan.

---

## 5. Bloque 4: Distribución Ligera sin Burnout (LinkedIn como Motor Principal)

Actualmente tienes activo **LinkedIn** (`https://www.linkedin.com/in/alexandrabarrosodiaz/`), que es el canal perfecto para el público B2B2C (matronas, ginecólogos, psicólogos) y para mujeres profesionales españolas en Europa (Londres, Berlín, Francia).

- **Cadencia sostenible (1 publicación/semana):**
  - Toma 1 artículo ya publicado en `_posts/` → extrae su bloque BLUF + tabla comparativa → publícalo como post reflexivo clínico en LinkedIn con enlace en el primer comentario (o directo) hacia el artículo o hacia `/#autoevaluacion`.
- [x] **Configurar y mejorar el perfil de LinkedIn:** Completado (2026-12-21). Actualizados Titular (`PIR · CV-13539`), enlace web (`https://alexandrabarroso.com/`), sección *Acerca de* (con `contacto@alexandrabarroso.com`), 3 enlaces fijos en *Destacado* (`/psicologia-perinatal/`, `/terapia-emdr/`, `/psicologa-espanola-extranjero/`), 8 *Aptitudes* clínicas asociadas a Consulta Privada y descripciones clínicas en las 3 entradas de *Experiencia* (sin notificar a la red). *Servicios* de LinkedIn omitido intencionadamente (no ofrece categorías de Psicología Clínica/Psicoterapia). Pendiente opcional: publicar el post Semana 1 y sustituir el banner de portada.
- **Perfil de LinkedIn optimizado como nodo de autoridad:**
  - Titular con keywords exactas: `Psicóloga Especialista en Psicología Clínica (PIR · CV-13539) | Salud Perinatal, Fertilidad, Duelo y Trauma EMDR Online (España y Europa)`.
  - Sección *Destacado* con enlaces a `/psicologia-perinatal/`, `/terapia-emdr/` y `/psicologa-espanola-extranjero/`.

---

## 6. Hoja de Ruta de 90 Días y KPIs

| Fase | Semanas | Acciones Clave | Entregable / Meta |
|---|---|---|---|
| **Fase 1: Cimientos E-E-A-T** | 1–3 | COPCV, Asociación EMDR España, Google Business Profile (Valencia), Doctoralia y optimización de LinkedIn. | 5–6 perfiles canónicos verificados y enlazados. |
| **Fase 2: Red Clínica + Europa** | 4–8 | 15–20 contactos personalizados (matronas, suelo pélvico Valencia, comunidades UK/DE/FR) + 3–5 directorios expat. | 3–5 alianzas de derivación + 3–5 backlinks contextuales. |
| **Fase 3: Digital PR y Podcasts** | 9–12 | 2 guest posts firmados + 2 participaciones en podcasts (perinatal/FIV/expat) + revisión GSC. | 4–6 backlinks editoriales + citas de marca. |

### KPIs de Seguimiento (Revisión Mensual en GSC + GA4)
1. **Dominios de referencia nuevos:** Objetivo 10–15 dominios limpios y temáticos en 90 días.
2. **Posición media de landings pilar (GSC):**
   - `/psicologia-perinatal/`: bajar de pos. **38,46** a **< 20** (`salud perinatal online` a **Top 10**).
   - `/terapia-emdr/`: bajar de pos. **63,84** a **< 35**.
   - `/infertilidad/`: empujar `apoyo psicológico fiv valencia` de pos. **18,87** a **Top 10**.
3. **Tracción internacional (GSC + GA4):** Monitorizar impresiones y eventos `generate_lead` desde `GBR`, `DEU`, `FRA` y `NLD`.

---

## 7. Playbook Operativo P2 (Enlaces Contextuales — Red Clínica Valencia/España + Podcasts y Guest Posts)

> **Objetivo operativo:** Revertir el dato de **`0` enlaces externos** verificado en Google Search Console el `22 dic 2026` mediante menciones y enlaces **100 % editoriales, orgánicos y deontológicos** (cero compra de enlaces, cero granjas de backlinks, cero promesas garantistas). En toda colaboración se firma con la identidad canónica: **Alexandra Barroso — Psicóloga Especialista en Psicología Clínica (vía PIR · Colegiada CV-13539)**. Si se menciona la posibilidad de reembolso por seguro privado, usar siempre la fórmula prudente *"según condiciones particulares de cada póliza"*.

### 7.1. Tres Ángulos Editoriales de *Guest Post* (1 por pilar)

| Pilar / Landing objetivo | Ángulo editorial sugerido (título de trabajo) | Medio / blog objetivo | *Anchor text* semántico sugerido | *Linkable asset* ya publicado (apoyo) |
|---|---|---|---|---|
| **1. `/psicologia-perinatal/`** | *Pensamientos intrusivos en el posparto: por qué no significan que vayas a hacer daño a tu bebé y cuándo pedir ayuda clínica* | Blogs de matronas, portales de maternidad basada en evidencia, prensa sanitaria de divulgación | `acompañamiento en psicología perinatal online` · `atención psicológica en el posparto` | `/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/` (`+8.900 %` imp, pos. `6,4`) y `/blog/baby-blues-vs-depresion-posparto-diferencias/` |
| **2. `/duelo/`** *(+ puente a `/duelo-gestacional/`)* | *El duelo que no siempre se nombra: cómo sostener una pérdida gestacional temprana sin minimizarla* | Asociaciones de duelo perinatal, blogs de doulas/crianza respetuosa, medios locales de Valencia | `acompañamiento psicológico en el duelo online` · `psicoterapia para el duelo gestacional` | `/blog/duelo-perinatal-gestacional-fases-apoyo/` y `/blog/duelo-desautorizado-aborto-espontaneo-primer-trimestre/` |
| **3. `/infertilidad/` + `/terapia-emdr/`** | *Cuando la reproducción asistida deja huella: trauma acumulativo, fallos de implantación y el papel de la terapia EMDR* | Blogs de ginecología/fertilidad independientes, foros rigurosos de reproducción asistida, portales de fisioterapia de suelo pélvico | `apoyo psicológico en fertilidad y FIV` · `terapia EMDR online para adultos` | `/blog/impacto-psicologico-reproduccion-asistida-fiv/`, `/blog/fallos-implantacion-embarazos-bioquimicos-trauma/` y `/blog/parto-traumatico-tept-posparto-terapia-emdr/` |

**Regla de inserción natural:** cada *guest post* incluye **1 único enlace contextual** hacia la landing pilar correspondiente en el cuerpo del texto (anchor descriptivo, nunca sobre-optimizado) y la **bio de autora** con enlace canónico a `https://alexandrabarroso.com` o `/sobre-mi/`.

### 7.2. Plantilla Sobria de *Pitch* para Podcasts en Español + 3 Propuestas de Episodio

> **Asunto:** Propuesta de episodio clínico: [Título breve] (Psicóloga Clínica PIR · CV-13539)
>
> Hola [Nombre / equipo de Nombre del Podcast],
>
> Escucho vuestro espacio sobre [maternidad / fertilidad y reproducción asistida / vida en el extranjero] y valoro especialmente el tono riguroso y cercano con el que abordáis temas complejos.
>
> Soy Alexandra Barroso, Psicóloga Especialista en Psicología Clínica (vía PIR · Colegiada CV-13539) y terapeuta EMDR acreditada, con consulta 100 % online en España y Europa. Me gustaría proponeros una conversación divulgativa —sin enfoque comercial— sobre un tema que vuestra audiencia suele vivir en silencio:
>
> - **[Insertar 1 de las 3 propuestas de abajo según el perfil del podcast]**
>
> Como material de contexto previo, podéis revisar esta guía gratuita publicada en mi web: [URL del *linkable asset* correspondiente].
>
> Si os encaja para próximas grabaciones, me adapto con facilidad a vuestra agenda en horario europeo (`CET/GMT`). Y si finalmente incluís mi web o un recurso clínico en las notas del episodio, os lo agradezco mucho.
>
> Un saludo cordial,
> Alexandra Barroso — Psicóloga Especialista en Psicología Clínica (vía PIR · Colegiada CV-13539)
> `https://alexandrabarroso.com`

**3 propuestas de episodio listas para alternar:**
1. **Podcasts de maternidad:** *"Pensamientos intrusivos y crisis de identidad en el posparto (matrescencia): qué es esperable, qué necesita acompañamiento clínico y cómo quitar la culpa"*. (Recurso para *show notes*: `/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/` o `/blog/matrescencia-crisis-identidad-posparto-duelo/`).
2. **Podcasts de fertilidad / FIV:** *"La montaña rusa emocional de la FIV: cómo atravesar la betaespera, los fallos de implantación y el momento de decidir si seguir o parar"*. (Recurso para *show notes*: `/blog/impacto-psicologico-reproduccion-asistida-fiv/` o `/blog/beta-negativa-cuando-parar-tratamientos-fertilidad/`).
3. **Podcasts de españolas en Europa:** *"Dar a luz, criar o atravesar una ruptura lejos de casa: soledad, baja maternal corta en Europa y por qué la terapia en lengua materna ayuda a regular el sistema nervioso"*. (Recurso para *show notes*: `/blog/maternidad-en-el-extranjero-sin-tribu-posparto/`, `/blog/baja-maternal-14-semanas-suiza-culpa-posparto/` o `/blog/dar-a-luz-otro-idioma-extranjero-parto-traumatico-emdr/`).

*(Si algún oyente pregunta en directo por seguros privados, aclarar siempre que la factura PIR puede ser reembolsable "según condiciones particulares de cada póliza", sin prometer cobertura universal).*

### 7.3. Tracker de Aliados Clínicos, Asociaciones y Medios (Top 20 Priorizados)

> **Top 5 nuevas fuentes por rapidez vs. impacto (tras cerrar EMDR España y COPCV):**
> 1. **Reportaro (`reportaro.com`)** — Gratis, 10 min de alta, potencial de prensa nacional DA 80+.
> 2. **Red Nacional de Infértiles (`redinfertiles.com`)** — Match directo con Valencia + `/infertilidad/`.
> 3. **AEPP (`asociacionpsicologiaperinatal.es`)** — Backlink temático #1 en psicología perinatal (si encaja asociarse).
> 4. **Nubesma (Comunidad Valenciana) + Umamanita / FEDUP** — Empuje directo a `/duelo/` y `/duelo-gestacional/`.
> 5. **`psicologos.org.es` + `cliini.es` + `roadtoswiss.com`** — Altas rápidas y gratuitas para empezar a sumar dominios limpios esta semana.

| # | Perfil / Categoría | Nombre / Centro | Ciudad / País | Canal / Contacto | Plantilla usada | Fecha 1.er contacto | Estado | Colaboración / Enlace obtenido |
|---:|---|---|---|---|---|---|---|---|
| 1 | Digital PR prensa España | **Reportaro (`reportaro.com`)** | España (online) | Registro experto Salud Mental | Bio canónica PIR + pitch <2h | `[AAAA-MM-DD]` | Pendiente | — |
| 2 | Asociación fertilidad | **Red Nacional de Infértiles (`redinfertiles.com`)** | España / Valencia | Formulario colaboradores | Derivación + condiciones asociadas | `[AAAA-MM-DD]` | Pendiente | — |
| 3 | Portal médico fertilidad | **Reproducción Asistida ORG (`reproduccionasistida.org`)** | España (online) | Directorio Psicología / redacción | Bio larga PIR + guest post | `[AAAA-MM-DD]` | Pendiente | — |
| 4 | Asociación perinatal | **AEPP (`asociacionpsicologiaperinatal.es`)** | España (online) | Alta socia + Directorio | Bio corta/media PIR | `[AAAA-MM-DD]` | Pendiente | — |
| 5 | Asociación duelo perinatal | **Nubesma** | Comunidad Valenciana | Web / email | Colaboración / recurso duelo | `[AAAA-MM-DD]` | Pendiente | — |
| 6 | Asociación duelo perinatal | **Umamanita / FEDUP / Petits amb Llum / El Hueco de mi Vientre** | España | Web / email | Colaboración / recurso duelo | `[AAAA-MM-DD]` | Pendiente | — |
| 7 | Directorios gratuitos ES | **`psicologos.org.es` y `cliini.es`** | España (online) | Registro gratuito | Bio media PIR + WhatsApp | `[AAAA-MM-DD]` | Pendiente | — |
| 8 | Medios salud/crianza ES | **Webconsultas / CuídatePlus / Bebés y Más / Infocop** | España (online) | Redacción / contacto editorial | Propuesta 2–3 titulares + bio PIR | `[AAAA-MM-DD]` | Pendiente | — |
| 9 | Medios diáspora Europa | **`roadtoswiss.com` / `berlinamateurs.com` / *El Ibérico*** | Suiza / Berlín / Londres | Contacto editorial / guía salud | Plantilla 2 (expat) + recurso | `[AAAA-MM-DD]` | Pendiente | — |
| 10 | Digital PR internacional | **Qwoted / Featured** | Internacional (ES/EN) | Registro experto | Bio canónica PIR (ángulo expat) | `[AAAA-MM-DD]` | Pendiente | — |
| 11 | Matrona independiente | `[Por completar]` | Valencia | Web / email | Plantilla 1 (peer-to-peer) | `[AAAA-MM-DD]` | Pendiente | — |
| 12 | Matrona / prep. al parto | `[Por completar]` | Valencia / España | Web / LinkedIn | Plantilla 1 | `[AAAA-MM-DD]` | Pendiente | — |
| 13 | Fisio suelo pélvico | `[Por completar]` | Valencia | Web / email | Plantilla 1 | `[AAAA-MM-DD]` | Pendiente | — |
| 14 | Osteópata perinatal / IBCLC | `[Por completar]` | Valencia / España | Web / email | Plantilla 1 | `[AAAA-MM-DD]` | Pendiente | — |
| 15 | Ginecología privada | `[Por completar]` | Valencia | Web / email | Derivación externa | `[AAAA-MM-DD]` | Pendiente | — |
| 16 | Clínica FIV (apoyo externo) | `[Por completar]` | Valencia / España | Web / email | Derivación externa | `[AAAA-MM-DD]` | Pendiente | — |
| 17 | Entidad académica / marca | **ORCID / ResearchGate / Dialnet / Alumni UCM-UAH** | España (online) | Perfiles académicos/docentes | Bio canónica → `/sobre-mi/` | `[AAAA-MM-DD]` | Pendiente | — |
| 18 | Podcast maternidad | `[Por completar]` | España (audio) | Email / formulario | Pitch podcast #1 | `[AAAA-MM-DD]` | Pendiente | — |
| 19 | Podcast fertilidad / FIV | `[Por completar]` | España (audio) | Email / formulario | Pitch podcast #2 | `[AAAA-MM-DD]` | Pendiente | — |
| 20 | Podcast expat | `[Por completar]` | Europa (audio) | Email / formulario | Pitch podcast #3 | `[AAAA-MM-DD]` | Pendiente | — |

### 7.4. Checkpoints de Revisión `30 / 60 / 90` Días en GSC

| Checkpoint | Qué revisar en GSC (`sc-domain:alexandrabarroso.com`) | Línea base (`22 dic 2026`) | Meta orientativa | Acción correctiva si no avanza |
|---|---|---|---|---|
| **Día 30** | `Enlaces externos` (dominios únicos), `estado Doctoralia` (HTTP `200` para `schema.sameAs`), `pos. media` de las 3 landings pilar y vigilancia de marca `alexandra barroso` | `0` enlaces · Doctoralia `301` · `/psicologia-perinatal/` `36,2` · `/duelo/` `37,8` · `/terapia-emdr/` `60,0` · marca `5,8` (desde `1,0`) | `2–4` dominios · COPCV + EMDR activos · marca `≤ 2,5` | Repriorizar directorios gratuitos con validación rápida y confirmar indexación de `/sobre-mi/`. |
| **Día 60** | `Enlaces externos`, `pos. media` de `/psicologia-perinatal/`, `/duelo/` y `/terapia-emdr/`, y consultas `salud perinatal online` / `apoyo psicológico fiv valencia` | `0` enlaces · marca `5,8` · `fiv valencia` `16,6` | `6–8` dominios · perinatal `< 25` · duelo `< 26` · EMDR `< 42` · marca `≤ 1,5` | Segundo envío de *guest post* + seguimiento educado a contactos clínicos sin respuesta. |
| **Día 90** | Consolidación de `Enlaces externos`, `pos. media` de las 3 landings pilar, `top linking text` (anchors naturales) y recuperación de marca `alexandra barroso` | `0` enlaces · perinatal `36,2` · duelo `37,8` · EMDR `60,0` · marca `5,8` | `10–15` dominios · perinatal `< 20` · duelo `< 22` · EMDR `< 35` · marca `1,0` | Evaluar nuevos socios en Valencia/Europa y ampliar cartera de podcasts para el siguiente trimestre. |
