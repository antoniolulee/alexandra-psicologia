#!/usr/bin/env node

/**
 * gsc-query.mjs
 *
 * Consulta métricas reales de Google Search Console vía Service Account (OAuth2 JWT).
 * Incluye auditoría contra sitemap.xml e inspección de indexación URL Inspection API.
 * Cero dependencias npm externas: utiliza crypto y fetch nativos de Node.js.
 *
 * Uso:
 *   node 01-TOOLS/gsc-query.mjs --help
 *   node 01-TOOLS/gsc-query.mjs --type queries --limit 25
 *   node 01-TOOLS/gsc-query.mjs --type country-page --country CHE --days 90
 *   node 01-TOOLS/gsc-query.mjs --audit-sitemap
 *   node 01-TOOLS/gsc-query.mjs --inspect "https://alexandrabarroso.com/psicologa-espanola-suiza/"
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(__dirname, '..');

// Parseo de argumentos
const args = process.argv.slice(2);

function hasFlag(flag) {
  return args.includes(flag);
}

function getArg(flag, defaultValue) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && idx + 1 < args.length && !args[idx + 1].startsWith('--')) {
    return args[idx + 1];
  }
  return defaultValue;
}

function printHelp() {
  console.log(`
gsc-query.mjs — CLI nativo para Google Search Console API (sin dependencias npm)

MODOS DE USO:
  1) Consulta de rendimiento (Search Analytics):
     node 01-TOOLS/gsc-query.mjs [opciones]

  2) Auditoría de sitemap.xml (URLs con 0 impresiones y variantes http://):
     node 01-TOOLS/gsc-query.mjs --audit-sitemap [--days 90] [--json]

  3) Inspección de indexación de una URL (URL Inspection API):
     node 01-TOOLS/gsc-query.mjs --inspect <url> [--site sc-domain:alexandrabarroso.com] [--json]

OPCIONES:
  --site <propiedad>     Propiedad GSC (por defecto: sc-domain:alexandrabarroso.com)
  --days <n>             Días hacia atrás (por defecto: 28; en --audit-sitemap: 90)
  --type <dimensión>     Dimensión(es) a consultar:
                           Simples: queries | pages | devices | countries
                           Dobles:  page-query | country-page | country-query | device-page
  --limit <n>            Máximo de filas (por defecto: 25)
  --country <ISO3>       Filtro país exacto (ej. CHE, FRA, USA, ESP, GBR, DEU, NLD)
  --page <subcadena>     Filtro página que contiene la subcadena (operador contains)
  --query <subcadena>    Filtro consulta que contiene la subcadena (operador contains)
  --audit-sitemap        Compara _site/sitemap.xml con páginas con impresiones en GSC
  --inspect <url>        Consulta estado de indexación en URL Inspection API
  --key <ruta>           Ruta al JSON de Service Account (por defecto: 01-TOOLS/keys/gsc-credentials.json)
  --json                 Devuelve salida en formato JSON estructurado
  --help, -h             Muestra esta ayuda y sale

EJEMPLOS:
  node 01-TOOLS/gsc-query.mjs --type queries --limit 25
  node 01-TOOLS/gsc-query.mjs --days 90 --type country-page --country CHE
  node 01-TOOLS/gsc-query.mjs --type page-query --page "/terapia-emdr/" --limit 30
  node 01-TOOLS/gsc-query.mjs --type country-query --country FRA --query "psicologa" --json
  node 01-TOOLS/gsc-query.mjs --audit-sitemap --days 90
  node 01-TOOLS/gsc-query.mjs --inspect "https://alexandrabarroso.com/psicologa-espanola-suiza/"
`);
}

if (hasFlag('--help') || hasFlag('-h')) {
  printHelp();
  process.exit(0);
}

// Mapeo de dimensiones simples y multi-dimensión
const dimensionMap = {
  queries: ['query'],
  pages: ['page'],
  devices: ['device'],
  countries: ['country'],
  'page-query': ['page', 'query'],
  'country-page': ['country', 'page'],
  'country-query': ['country', 'query'],
  'device-page': ['device', 'page']
};

const isAuditSitemap = hasFlag('--audit-sitemap');
const inspectIdx = args.indexOf('--inspect');
const isInspect = inspectIdx !== -1;
const inspectUrl = isInspect ? getArg('--inspect', '') : '';

const siteUrl = getArg('--site', 'sc-domain:alexandrabarroso.com');
const defaultDays = isAuditSitemap ? '90' : '28';
const days = parseInt(getArg('--days', defaultDays), 10);
const dimensionType = getArg('--type', 'queries');
const limit = parseInt(getArg('--limit', '25'), 10);
const countryFilter = getArg('--country', '');
const pageFilter = getArg('--page', '');
const queryFilter = getArg('--query', '');
const keyPath = getArg('--key', path.join(__dirname, 'keys', 'gsc-credentials.json'));
const asJson = hasFlag('--json');

// Validaciones básicas de CLI
if (isInspect && !inspectUrl) {
  console.error(`\n❌ Error: Debes indicar una URL tras --inspect (ej. --inspect "https://alexandrabarroso.com/").\n`);
  process.exit(1);
}

if (isInspect && isAuditSitemap) {
  console.error(`\n❌ Error: No puedes combinar --inspect y --audit-sitemap en la misma ejecución.\n`);
  process.exit(1);
}

if (!Number.isInteger(days) || days <= 0) {
  console.error(`\n❌ Error: --days debe ser un número entero positivo.\n`);
  process.exit(1);
}

if (!Number.isInteger(limit) || limit <= 0) {
  console.error(`\n❌ Error: --limit debe ser un número entero positivo.\n`);
  process.exit(1);
}

const gscDimensions = dimensionMap[dimensionType];
if (!isAuditSitemap && !isInspect && !gscDimensions) {
  console.error(`\n❌ Error: --type "${dimensionType}" no es válido.`);
  console.error(`   Valores admitidos: ${Object.keys(dimensionMap).join(', ')}\n`);
  process.exit(1);
}

// Comprobación de credenciales
if (!fs.existsSync(keyPath)) {
  console.error(`\n❌ Error: No se encontró el archivo de credenciales de Google Search Console.`);
  console.error(`   Ruta esperada: ${keyPath}\n`);
  console.error(`📋 Pasos para generarlo:`);
  console.error(`   1. Entra en Google Cloud Console (https://console.cloud.google.com).`);
  console.error(`   2. Crea o selecciona un proyecto y habilita la "Google Search Console API".`);
  console.error(`   3. En "IAM y administración" > "Cuentas de servicio", crea una nueva cuenta de servicio.`);
  console.error(`   4. Entra en la cuenta de servicio > pestaña "Claves" > "Agregar clave" > "Crear clave nueva" (JSON).`);
  console.error(`   5. Guarda el archivo descargado como: 01-TOOLS/keys/gsc-credentials.json`);
  console.error(`   6. En Google Search Console (Ajustes > Usuarios y permisos), añade el email de la cuenta de servicio como "Lector".\n`);
  process.exit(1);
}

let credentials;
try {
  credentials = JSON.parse(fs.readFileSync(keyPath, 'utf8'));
} catch (err) {
  console.error(`❌ Error al leer el archivo JSON de credenciales: ${err.message}`);
  process.exit(1);
}

if (!credentials.client_email || !credentials.private_key) {
  console.error(`❌ Error: El archivo de credenciales no contiene client_email o private_key válidos.`);
  process.exit(1);
}

/**
 * Codificación Base64URL según RFC 7515
 */
function base64url(input) {
  const buf = typeof input === 'string' ? Buffer.from(input) : input;
  return buf.toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

/**
 * Obtener Access Token mediante JWT firmado con la Private Key
 */
async function getAccessToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = {
    alg: 'RS256',
    typ: 'JWT'
  };

  const claimSet = {
    iss: credentials.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now
  };

  const encodedHeader = base64url(JSON.stringify(header));
  const encodedClaimSet = base64url(JSON.stringify(claimSet));
  const unsignedToken = `${encodedHeader}.${encodedClaimSet}`;

  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsignedToken);
  signer.end();

  const signature = signer.sign(credentials.private_key);
  const jwt = `${unsignedToken}.${base64url(signature)}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt
    })
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Error de autenticación con Google OAuth2 (${res.status}): ${errorText}`);
  }

  const tokenData = await res.json();
  return tokenData.access_token;
}

/**
 * Formatear fechas YYYY-MM-DD
 */
function formatDate(date) {
  return date.toISOString().split('T')[0];
}

function getDateRange(numDays) {
  const endDate = new Date();
  endDate.setDate(endDate.getDate() - 2); // Search Console tiene un retardo de ~2 días
  const startDate = new Date(endDate);
  startDate.setDate(endDate.getDate() - numDays);
  return {
    startStr: formatDate(startDate),
    endStr: formatDate(endDate)
  };
}

function buildDimensionFilterGroups() {
  const filters = [];

  if (countryFilter) {
    filters.push({
      dimension: 'country',
      operator: 'equals',
      expression: countryFilter.trim().toUpperCase()
    });
  }

  if (pageFilter) {
    filters.push({
      dimension: 'page',
      operator: 'contains',
      expression: pageFilter
    });
  }

  if (queryFilter) {
    filters.push({
      dimension: 'query',
      operator: 'contains',
      expression: queryFilter
    });
  }

  if (filters.length === 0) return undefined;
  return [{ groupType: 'and', filters }];
}

async function querySearchAnalytics(accessToken, body) {
  const encodedSite = encodeURIComponent(siteUrl);
  const apiUrl = `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`;

  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Error al consultar Search Console (${res.status}): ${errorText}`);
  }

  const data = await res.json();
  return data.rows || [];
}

function decodeXmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function normalizeUrlForComparison(rawUrl) {
  try {
    const u = new URL(rawUrl);
    u.hash = '';
    return u.toString();
  } catch {
    return rawUrl.trim();
  }
}

async function runAuditSitemap(accessToken) {
  const sitemapPath = path.join(repoRoot, '_site', 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    throw new Error(
      `No se encontró _site/sitemap.xml (${sitemapPath}). Ejecuta primero "bundle exec jekyll build" para generarlo.`
    );
  }

  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const locRegex = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  const sitemapUrls = [];
  let match;
  while ((match = locRegex.exec(sitemapXml)) !== null) {
    sitemapUrls.push(decodeXmlEntities(match[1].trim()));
  }

  if (sitemapUrls.length === 0) {
    throw new Error(`_site/sitemap.xml no contiene etiquetas <loc> válidas.`);
  }

  const { startStr, endStr } = getDateRange(days);

  if (!asJson) {
    console.log(`\n🗺️  Auditoría de sitemap.xml vs Google Search Console`);
    console.log(`   Propiedad : ${siteUrl}`);
    console.log(`   Período   : ${startStr} a ${endStr} (${days} días)`);
    console.log(`   Sitemap   : ${sitemapUrls.length} URLs en _site/sitemap.xml\n`);
  }

  const requestBody = {
    startDate: startStr,
    endDate: endStr,
    dimensions: ['page'],
    rowLimit: 5000,
    aggregationType: 'auto'
  };

  const filterGroups = buildDimensionFilterGroups();
  if (filterGroups) requestBody.dimensionFilterGroups = filterGroups;

  const rows = await querySearchAnalytics(accessToken, requestBody);

  const gscPageSet = new Set();
  const httpImpressionPages = [];

  for (const r of rows) {
    const rawPage = r.keys && r.keys[0] ? r.keys[0] : '';
    if (!rawPage) continue;
    const normalized = normalizeUrlForComparison(rawPage);
    if (r.impressions > 0) {
      gscPageSet.add(normalized);
      if (normalized.startsWith('http://')) {
        httpImpressionPages.push({
          url: normalized,
          clicks: r.clicks,
          impressions: r.impressions,
          ctr: r.ctr,
          position: r.position
        });
      }
    }
  }

  const zeroImpressionUrls = sitemapUrls.filter(url => !gscPageSet.has(normalizeUrlForComparison(url)));

  const result = {
    siteUrl,
    period: { startDate: startStr, endDate: endStr, days },
    sitemapCount: sitemapUrls.length,
    gscPagesWithImpressions: gscPageSet.size,
    truncatedAtRowLimit: rows.length >= 5000,
    zeroImpressionCount: zeroImpressionUrls.length,
    zeroImpressionUrls,
    httpImpressionCount: httpImpressionPages.length,
    httpImpressionPages
  };

  if (asJson) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  if (result.truncatedAtRowLimit) {
    console.log(`⚠️  Aviso: GSC devolvió 5.000 filas (límite máximo de la petición); podrían faltar páginas con menos tráfico.\n`);
  }

  console.log(`📊 URLs del sitemap con impresiones : ${sitemapUrls.length - zeroImpressionUrls.length}/${sitemapUrls.length}`);
  console.log(`🕳️  URLs del sitemap con 0 imp.    : ${zeroImpressionUrls.length}`);
  console.log(`🔓 Páginas GSC con http://         : ${httpImpressionPages.length}\n`);

  if (zeroImpressionUrls.length > 0) {
    console.log(`--- URLs del sitemap.xml con 0 impresiones (${zeroImpressionUrls.length}) ---`);
    for (const url of zeroImpressionUrls) {
      console.log(`  - ${url}`);
    }
    console.log('');
  } else {
    console.log(`✅ Todas las URLs de _site/sitemap.xml registran impresiones en los últimos ${days} días.\n`);
  }

  if (httpImpressionPages.length > 0) {
    console.log(`--- Páginas con impresiones en http:// (${httpImpressionPages.length}) ---`);
    for (const p of httpImpressionPages) {
      console.log(`  - ${p.url} (imp: ${p.impressions}, clics: ${p.clicks}, pos: ${p.position.toFixed(1)})`);
    }
    console.log('');
  }
}

async function runInspectUrl(accessToken) {
  const apiUrl = 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect';

  if (!asJson) {
    console.log(`\n🔎 Inspeccionando URL en Google Search Console...`);
    console.log(`   Propiedad     : ${siteUrl}`);
    console.log(`   inspectionUrl : ${inspectUrl}\n`);
  }

  const res = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      inspectionUrl: inspectUrl,
      siteUrl,
      languageCode: 'es'
    })
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Error en URL Inspection API (${res.status}): ${errorText}`);
  }

  const data = await res.json();
  const indexStatus = data?.inspectionResult?.indexStatusResult || {};

  const summary = {
    inspectionUrl: inspectUrl,
    siteUrl,
    verdict: indexStatus.verdict || 'N/A',
    coverageState: indexStatus.coverageState || 'N/A',
    lastCrawlTime: indexStatus.lastCrawlTime || 'N/A',
    googleCanonical: indexStatus.googleCanonical || 'N/A',
    userCanonical: indexStatus.userCanonical || 'N/A'
  };

  if (asJson) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  console.log(`  Veredicto       : ${summary.verdict}`);
  console.log(`  Estado cobertura: ${summary.coverageState}`);
  console.log(`  Último rastreo  : ${summary.lastCrawlTime}`);
  console.log(`  Canónica Google : ${summary.googleCanonical}`);
  if (summary.userCanonical !== 'N/A') {
    console.log(`  Canónica usuario: ${summary.userCanonical}`);
  }
  console.log('');
}

function truncateCell(value, width) {
  const str = String(value ?? 'N/A');
  return str.length > width ? str.substring(0, width - 3) + '...' : str.padEnd(width);
}

async function runQuery(accessToken) {
  const { startStr, endStr } = getDateRange(days);
  const filterGroups = buildDimensionFilterGroups();

  if (!asJson) {
    console.log(`\n🔍 Conectando a Google Search Console API...`);
    console.log(`   Propiedad : ${siteUrl}`);
    console.log(`   Período   : ${startStr} a ${endStr} (${days} días)`);
    console.log(`   Dimensión : ${dimensionType} (${gscDimensions.join(', ')})`);
    if (countryFilter) console.log(`   Filtro país   : ${countryFilter.trim().toUpperCase()} (equals)`);
    if (pageFilter) console.log(`   Filtro página : "${pageFilter}" (contains)`);
    if (queryFilter) console.log(`   Filtro query  : "${queryFilter}" (contains)`);
    console.log(`   Límite    : ${limit} filas\n`);
  }

  const requestBody = {
    startDate: startStr,
    endDate: endStr,
    dimensions: gscDimensions,
    rowLimit: limit,
    aggregationType: 'auto'
  };

  if (filterGroups) {
    requestBody.dimensionFilterGroups = filterGroups;
  }

  const rows = await querySearchAnalytics(accessToken, requestBody);

  if (asJson) {
    console.log(JSON.stringify(rows, null, 2));
    return;
  }

  if (rows.length === 0) {
    console.log(`ℹ️ No se registraron datos en el período seleccionado para esta dimensión/filtros.`);
    return;
  }

  if (gscDimensions.length === 1) {
    console.log(`| ${dimensionType.toUpperCase().padEnd(45)} | Clics | Impresiones | CTR (%) | Posición |`);
    console.log(`|${'-'.repeat(47)}|-------|-------------|---------|----------|`);

    for (const r of rows) {
      const key = (r.keys && r.keys[0]) ? r.keys[0] : 'N/A';
      const displayKey = truncateCell(key, 45);
      const clicks = String(r.clicks).padStart(5);
      const impressions = String(r.impressions).padStart(11);
      const ctr = (r.ctr * 100).toFixed(2).padStart(6) + '%';
      const position = r.position.toFixed(1).padStart(8);

      console.log(`| ${displayKey} | ${clicks} | ${impressions} | ${ctr} | ${position} |`);
    }
  } else {
    const col1Width = gscDimensions[0] === 'page' ? 42 : (gscDimensions[0] === 'country' ? 8 : 10);
    const col2Width = gscDimensions[1] === 'page' ? 48 : 38;
    const h1 = gscDimensions[0].toUpperCase().padEnd(col1Width);
    const h2 = gscDimensions[1].toUpperCase().padEnd(col2Width);

    console.log(`| ${h1} | ${h2} | Clics | Impresiones | CTR (%) | Posición |`);
    console.log(`|${'-'.repeat(col1Width + 2)}|${'-'.repeat(col2Width + 2)}|-------|-------------|---------|----------|`);

    for (const r of rows) {
      const k1 = truncateCell(r.keys?.[0], col1Width);
      const k2 = truncateCell(r.keys?.[1], col2Width);
      const clicks = String(r.clicks).padStart(5);
      const impressions = String(r.impressions).padStart(11);
      const ctr = (r.ctr * 100).toFixed(2).padStart(6) + '%';
      const position = r.position.toFixed(1).padStart(8);

      console.log(`| ${k1} | ${k2} | ${clicks} | ${impressions} | ${ctr} | ${position} |`);
    }
  }

  console.log(`\n✅ Consulta completada con éxito (${rows.length} resultados devueltos).\n`);
}

async function run() {
  const accessToken = await getAccessToken();

  if (isAuditSitemap) {
    await runAuditSitemap(accessToken);
  } else if (isInspect) {
    await runInspectUrl(accessToken);
  } else {
    await runQuery(accessToken);
  }
}

run().catch(err => {
  console.error(`\n❌ Error de ejecución: ${err.message}\n`);
  process.exit(1);
});
