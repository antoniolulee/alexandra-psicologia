---
title: Integración API con Google Search Console
description: Guía de configuración de la Service Account y uso del script gsc-query.mjs para consultar rendimiento de búsqueda.
author: Antonio Lu Lee
date: 2026-11-11
status: active
tags: [seo, search-console, api, tools]
---

# Integración API con Google Search Console

Este documento describe la integración directa con la API de Google Search Console para que el asistente de IA y los subagentes consulten métricas reales de rendimiento (consultas, clics, impresiones, CTR y posiciones medias) sin salir del entorno.

---

## 1. El Script: `01-TOOLS/gsc-query.mjs`

El script está construido en Node.js nativo utilizando los módulos estándar `crypto` y `fetch` (sin dependencias externas añadidas a `package.json`).

### Opciones de ejecución (básicas, multi-dimensión y filtros):
```bash
# Ver la ayuda completa offline (sin necesidad de credenciales)
node 01-TOOLS/gsc-query.mjs --help

# Consultar las principales palabras clave (últimos 28 días)
node 01-TOOLS/gsc-query.mjs --type queries --limit 25

# Consultar las páginas con más impresiones y clics
node 01-TOOLS/gsc-query.mjs --type pages --limit 20

# Ampliar el período de análisis (ej. últimos 90 días)
node 01-TOOLS/gsc-query.mjs --days 90 --type queries

# Consultas multi-dimensión (page-query | country-page | country-query | device-page)
node 01-TOOLS/gsc-query.mjs --type country-page --country CHE --days 90
node 01-TOOLS/gsc-query.mjs --type page-query --page "/terapia-emdr/" --limit 30
node 01-TOOLS/gsc-query.mjs --type country-query --country FRA --query "psicologa"
node 01-TOOLS/gsc-query.mjs --type device-page --page "/psicologa-espanola-" --limit 25

# Salida en JSON para procesamiento por subagentes
node 01-TOOLS/gsc-query.mjs --type queries --json
```

### Filtros disponibles (`dimensionFilterGroups`):
* `--country <ISO3>`: filtra por país exacto (operador `equals`), p. ej. `CHE`, `FRA`, `USA`, `ESP`, `GBR`, `DEU`, `NLD`.
* `--page <subcadena>`: filtra URLs que contengan la subcadena (operador `contains`).
* `--query <subcadena>`: filtra consultas que contengan la subcadena (operador `contains`).

### Modo auditoría de sitemap (`--audit-sitemap`):
Compara `_site/sitemap.xml` frente a las páginas que sí tuvieron impresiones en GSC (por defecto últimos `90` días, `rowLimit: 5000`). Reporta qué URLs del sitemap tienen **0 impresiones** y detecta si siguen apareciendo variantes con impresiones en `http://`:
```bash
# Auditoría legible en consola (90 días por defecto)
node 01-TOOLS/gsc-query.mjs --audit-sitemap

# Auditoría en JSON con rango personalizado
node 01-TOOLS/gsc-query.mjs --audit-sitemap --days 90 --json
```

### Modo inspección de URL (`--inspect`):
Consulta el estado real de indexación mediante la **URL Inspection API** (`POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect`, `languageCode: "es"`) mostrando `verdict`, `coverageState`, `lastCrawlTime` y `googleCanonical`:
```bash
node 01-TOOLS/gsc-query.mjs --inspect "https://alexandrabarroso.com/psicologa-espanola-suiza/"
node 01-TOOLS/gsc-query.mjs --inspect "https://alexandrabarroso.com/blog/parto-traumatico-tept-posparto-terapia-emdr/" --json
```

---

## 2. Auditoría SEO Offline: `01-TOOLS/audit-seo-health.mjs`

Script Node.js ESM nativo y **100 % offline** (no requiere credenciales GSC ni dependencias npm). Escanea `_site/sitemap.xml` y todas las páginas `.html` indexables de `_site/` (excluyendo redirecciones `http-equiv="refresh"` y `404.html`).

### Qué comprueba:
1. `<title>` presente, no vacío y `<= 65` caracteres (aviso informativo si `> 58`) y `<meta name="description">` presente, no vacía y `<= 165` caracteres (aviso informativo si `> 155`).
2. Parseo JSON válido en el **100 %** de bloques `<script type="application/ld+json">`.
3. Presencia de `<link rel="canonical" href="https://...">` en HTTPS en todas las páginas indexables.
4. **Zero-CLS:** todas las etiquetas `<img>` con atributos `width` y `height` informados.
5. **0 enlaces internos rotos** (`href="/..."`, incluidos recursos `/assets/...`, ignorando `#hash` y `?query`).
6. **Grafo de enlaces internos entrantes** hacia cada URL del sitemap diferenciando enlaces **globales** (`<header>`, `<nav>`, `<footer>`) frente a **contextuales** (`<main>`/`<article>`), con ranking de las 10 URLs menos enlazadas contextualmente y resumen explícito de las 8 URLs prioritarias.

### Ejecución:
```bash
# Auditoría estándar (devuelve ALL_SEO_HEALTH_CHECKS_PASSED y exit 0 si no hay errores duros)
node 01-TOOLS/audit-seo-health.mjs

# Modo estricto (convierte avisos de >58 en title y >155 en description en errores duros)
node 01-TOOLS/audit-seo-health.mjs --strict-length
```

---

## 3. Pasos para Configurar la Service Account (Google Cloud)

Para que el script tenga acceso de lectura a los datos de `alexandrabarroso.com`:

### Paso 1: Habilitar la API en Google Cloud
1. Entra en [Google Cloud Console](https://console.cloud.google.com/) con tu cuenta `antoniolulee@gmail.com`.
2. Crea un proyecto nuevo (ej. `alexandra-psicologia-seo`) o selecciona uno existente.
3. Ve a **APIs y servicios** $\rightarrow$ **Biblioteca**.
4. Busca **Google Search Console API** y pulsa **Habilitar**.

### Paso 2: Crear la Cuenta de Servicio (Service Account)
1. Ve a **IAM y administración** $\rightarrow$ **Cuentas de servicio**.
2. Pulsa en **+ Crear cuenta de servicio**.
3. Nombre: `gsc-reader` (el ID se generará automáticamente, ej. `gsc-reader@tu-proyecto.iam.gserviceaccount.com`).
4. Pulsa **Crear y continuar** y luego **Listo** (no necesita roles en Google Cloud, solo permisos dentro de Search Console).
5. **Copia el email de la cuenta de servicio creada.**

### Paso 3: Descargar la Clave JSON
1. En el listado de cuentas de servicio, haz clic sobre la que acabas de crear (`gsc-reader`).
2. Ve a la pestaña **Claves** (Keys).
3. Pulsa **Agregar clave** $\rightarrow$ **Crear clave nueva**.
4. Selecciona el formato **JSON** y pulsa **Crear**.
5. Se descargará un archivo en tu ordenador.
6. Renómbralo y colócalo en:
   ```text
   01-TOOLS/keys/gsc-credentials.json
   ```

### Paso 4: Autorizar la Cuenta en Google Search Console
1. Entra en [Google Search Console](https://search.google.com/search-console).
2. Selecciona la propiedad `alexandrabarroso.com`.
3. Ve a **Ajustes** (en el menú lateral izquierdo) $\rightarrow$ **Usuarios y permisos**.
4. Pulsa **Añadir usuario**.
5. Pega el email de la cuenta de servicio (el que termina en `@...iam.gserviceaccount.com`).
6. Permiso: Selecciona **Lector** (no necesita permisos de edición ni propietario).
7. Pulsa **Añadir**.

---

## 4. Seguridad y Privacidad

* La carpeta `01-TOOLS/keys/` y cualquier archivo `*credentials*.json` están estrictamente ignorados en `.gitignore`.
* La clave privada permanece exclusivamente en tu máquina local y jamás se commiteará al repositorio público de GitHub.

---

## 5. Receta GA4: Exploración Libre de Conversiones (`generate_lead`)

El sitio mide clics en WhatsApp (`wa.me/`) y correo (`mailto:`) desde `_includes/scripts.html` enviando el evento `generate_lead` con los parámetros `method`, `cta_location`, `page_path`, `page_title` y `browser_lang` (solo cuando GA4 está cargado tras consentimiento).

### Paso previo (una sola vez): registrar dimensiones personalizadas
1. En GA4 ve a **Administrar** → **Visualización de datos** → **Definiciones personalizadas** → **Crear dimensión personalizada**.
2. Crea estas dimensiones con ámbito **Evento**:
   * `cta_location` (parámetro de evento: `cta_location`)
   * `method` (parámetro de evento: `method`)
   * *(Opcional)* `browser_lang` (parámetro de evento: `browser_lang`)

### Crear la Exploración libre paso a paso
1. En el menú lateral de GA4 entra en **Explorar** → **En blanco** (*Exploración libre*).
2. Nombre sugerido: `Leads por Página, País y CTA`.
3. **Rango de fechas:** últimos 90 días (o comparar contra los 90 días anteriores).
4. En la columna **Variables**:
   * **Dimensiones (+):** importa `Nombre del evento`, `Ruta de página y clase de pantalla` (o `Ruta de página`), `País`, `Categoría de dispositivo`, `cta_location` y `method` *(opcional: `Título de página` y `browser_lang`)*.
   * **Métricas (+):** importa `Número de eventos` y `Total de usuarios`.
5. En la columna **Configuración de la pestaña**:
   * **Visualización:** `Tabla`.
   * **Filas:** arrastra `Ruta de página` y `cta_location` *(o sustituye/alterna con `País` y `Categoría de dispositivo` para analizar mercados europeos `CHE`, `FRA`, `DEU`, `GBR`, `NLD`)*.
   * **Columnas:** arrastra `method` (compara `whatsapp` vs `email`).
   * **Valores:** arrastra `Número de eventos` y `Total de usuarios`.
   * **Filtros:** añade `Nombre del evento` → **coincide exactamente con** → `generate_lead`.
6. **Lectura mensual:** cruza las rutas con más `generate_lead` y el país con la salida de `node 01-TOOLS/gsc-query.mjs --type country-page --days 90` para priorizar qué landings europeas o artículos clínicos merecen más enlazado interno y autoridad externa.
