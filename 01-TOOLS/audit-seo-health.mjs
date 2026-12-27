#!/usr/bin/env node

/**
 * audit-seo-health.mjs
 *
 * Auditoría técnica SEO offline sobre _site/ (sin credenciales GSC ni dependencias npm).
 *
 * Comprobaciones:
 *   1. <title> (aviso > 58, error si vacío o > 65; error > 58 con --strict-length)
 *      <meta name="description"> (aviso > 155, error si vacío o > 165; error > 155 con --strict-length)
 *   2. Parseo JSON del 100 % de bloques <script type="application/ld+json">
 *   3. <link rel="canonical" href="https://..."> obligatorio y en HTTPS
 *   4. Zero-CLS: todas las etiquetas <img> con atributos width y height
 *   5. 0 enlaces internos rotos (href="/..." incluyendo /assets/..., ignorando #hash y ?query)
 *   6. Grafo de enlaces internos entrantes hacia _site/sitemap.xml (global vs contextual)
 *
 * Uso:
 *   node 01-TOOLS/audit-seo-health.mjs
 *   node 01-TOOLS/audit-seo-health.mjs --strict-length
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.join(__dirname, '..');
const siteDir = path.join(repoRoot, '_site');
const sitemapPath = path.join(siteDir, 'sitemap.xml');

const args = process.argv.slice(2);
const strictLength = args.includes('--strict-length');

if (args.includes('--help') || args.includes('-h')) {
  console.log(`
audit-seo-health.mjs — Auditoría SEO offline de _site/ (sin dependencias npm)

USO:
  node 01-TOOLS/audit-seo-health.mjs [--strict-length]

OPCIONES:
  --strict-length   Convierte los avisos de <title> > 58 chars y <meta description> > 155 chars en errores duros.
  --help, -h        Muestra esta ayuda y sale.
`);
  process.exit(0);
}

const PRIORITY_PATHS = [
  '/psicologa-espanola-suiza/',
  '/psicologa-espanola-londres/',
  '/psicologa-espanola-berlin/',
  '/psicologa-espanola-francia/',
  '/psicologa-espanola-paises-bajos/',
  '/psicologa-espanola-tokio/',
  '/psicologa-espanola-singapur/',
  '/psicologa-espanola-hong-kong/',
  '/blog/parto-traumatico-tept-posparto-terapia-emdr/',
  '/duelo-gestacional/',
  '/blog/duelo-perinatal-gestacional-fases-apoyo/',
  '/blog/baja-maternal-14-semanas-suiza-culpa-posparto/',
  '/blog/dar-a-luz-otro-idioma-extranjero-parto-traumatico-emdr/',
  '/infertilidad/',
  '/sobre-mi/',
  '/trauma-apego/',
  '/duelo/',
  '/blog/pensamientos-intrusivos-posparto-miedo-hacer-dano-bebe/',
  '/blog/matrescencia-crisis-identidad-posparto-duelo/',
  '/blog/embarazo-arcoiris-miedo-hipervigilancia-tras-perdida/',
  '/blog/ruptura-pareja-viviendo-en-el-extranjero/',
  '/blog/fallos-implantacion-embarazos-bioquimicos-trauma/'
];

if (!fs.existsSync(siteDir)) {
  console.error(`❌ Error: No existe el directorio _site/ (${siteDir}). Compila primero con Jekyll.`);
  process.exit(1);
}

if (!fs.existsSync(sitemapPath)) {
  console.error(`❌ Error: No existe _site/sitemap.xml (${sitemapPath}). Compila primero con Jekyll.`);
  process.exit(1);
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)));
}

function parseAttributes(attrString) {
  const attrs = {};
  const attrRegex = /([a-zA-Z_:][a-zA-Z0-9_.:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m;
  while ((m = attrRegex.exec(attrString)) !== null) {
    const name = m[1].toLowerCase();
    const val = m[2] !== undefined ? m[2] : (m[3] !== undefined ? m[3] : (m[4] !== undefined ? m[4] : ''));
    attrs[name] = val;
  }
  return attrs;
}

function walkHtmlFiles(dir, result = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(fullPath, result);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.html')) {
      result.push(fullPath);
    }
  }
  return result;
}

function filePathToUrlPath(filePath) {
  const rel = path.relative(siteDir, filePath).split(path.sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) {
    return '/' + rel.slice(0, -'index.html'.length);
  }
  return '/' + rel;
}

function normalizeInternalPath(rawHref) {
  const decoded = decodeHtmlEntities(rawHref).trim();
  const withoutHash = decoded.split('#')[0];
  const withoutQuery = withoutHash.split('?')[0];
  if (!withoutQuery.startsWith('/')) return null;
  let cleanPath;
  try {
    cleanPath = decodeURIComponent(withoutQuery);
  } catch {
    cleanPath = withoutQuery;
  }
  // Colapsar barras duplicadas accidentales (salvo el inicio ya garantizado sin //)
  return cleanPath.replace(/\/{2,}/g, '/');
}

function resolveSiteTarget(urlPath) {
  const rel = urlPath.replace(/^\/+/, '');
  if (rel === '') {
    const idx = path.join(siteDir, 'index.html');
    return fs.existsSync(idx) ? '/' : null;
  }

  const candidate = path.join(siteDir, rel);

  // Evitar path traversal fuera de _site
  if (!candidate.startsWith(siteDir + path.sep) && candidate !== siteDir) {
    return null;
  }

  if (fs.existsSync(candidate)) {
    const stat = fs.statSync(candidate);
    if (stat.isFile()) {
      return urlPath;
    }
    if (stat.isDirectory()) {
      const idx = path.join(candidate, 'index.html');
      if (fs.existsSync(idx)) {
        return urlPath.endsWith('/') ? urlPath : urlPath + '/';
      }
    }
  }

  // Fallback estilo Jekyll/GitHub Pages: /pagina -> /pagina.html o /pagina/index.html
  if (!urlPath.endsWith('/') && !path.extname(urlPath)) {
    if (fs.existsSync(candidate + '.html')) {
      return urlPath + '.html';
    }
    if (fs.existsSync(path.join(candidate, 'index.html'))) {
      return urlPath + '/';
    }
  }

  return null;
}

function stripCommentsAndScripts(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

// 1. Leer sitemap.xml
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const sitemapUrls = [];
const sitemapPaths = new Set();
const locRegex = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
let locMatch;
while ((locMatch = locRegex.exec(sitemapXml)) !== null) {
  const fullUrl = decodeHtmlEntities(locMatch[1].trim());
  sitemapUrls.push(fullUrl);
  try {
    const parsed = new URL(fullUrl);
    sitemapPaths.add(parsed.pathname);
  } catch {
    // URL no parseable en sitemap
  }
}

// 2. Descubrir y filtrar archivos HTML indexables
const allHtmlFiles = walkHtmlFiles(siteDir).sort();
const indexablePages = [];
let excludedRedirects = 0;
let excluded404 = 0;

for (const filePath of allHtmlFiles) {
  const rel = path.relative(siteDir, filePath).split(path.sep).join('/');
  const rawHtml = fs.readFileSync(filePath, 'utf8');

  if (rel === '404.html' || rel === '404/index.html') {
    excluded404++;
    continue;
  }

  if (/<meta\b[^>]*http-equiv\s*=\s*["']?refresh["']?[^>]*>/i.test(rawHtml)) {
    excludedRedirects++;
    continue;
  }

  indexablePages.push({
    filePath,
    relPath: rel,
    urlPath: filePathToUrlPath(filePath),
    rawHtml
  });
}

// Estructuras de resultados
const errors = [];
const warnings = [];
let totalJsonLdBlocks = 0;
let totalImagesChecked = 0;
let totalInternalLinksChecked = 0;
const brokenLinks = [];

// Grafo de enlaces entrantes hacia sitemapPaths: path -> { global: Set, contextual: Set }
const linkGraph = new Map();
for (const p of sitemapPaths) {
  linkGraph.set(p, { global: new Set(), contextual: new Set() });
}

for (const page of indexablePages) {
  const { relPath, urlPath, rawHtml } = page;
  const htmlNoComments = rawHtml.replace(/<!--[\s\S]*?-->/g, '');

  // --- Check 1: <title> ---
  const titleMatch = htmlNoComments.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  if (!titleMatch) {
    errors.push(`[title] ${relPath}: Falta etiqueta <title>.`);
  } else {
    const titleText = decodeHtmlEntities(titleMatch[1]).replace(/\s+/g, ' ').trim();
    const len = titleText.length;
    if (len === 0) {
      errors.push(`[title] ${relPath}: <title> está vacío.`);
    } else if (len > 65) {
      errors.push(`[title] ${relPath}: ${len} chars (> 65 máx): "${titleText}"`);
    } else if (len > 58) {
      const msg = `[title] ${relPath}: ${len} chars (> 58 recomendado): "${titleText}"`;
      if (strictLength) errors.push(msg);
      else warnings.push(msg);
    }
  }

  // --- Check 1b: <meta name="description"> ---
  let descriptionValue = null;
  const metaRegex = /<meta\b([^>]*)>/gi;
  let metaMatch;
  while ((metaMatch = metaRegex.exec(htmlNoComments)) !== null) {
    const attrs = parseAttributes(metaMatch[1]);
    if (attrs.name && attrs.name.toLowerCase() === 'description') {
      descriptionValue = decodeHtmlEntities(attrs.content || '').replace(/\s+/g, ' ').trim();
      break;
    }
  }

  if (descriptionValue === null) {
    errors.push(`[description] ${relPath}: Falta <meta name="description">.`);
  } else {
    const len = descriptionValue.length;
    if (len === 0) {
      errors.push(`[description] ${relPath}: <meta name="description"> está vacío.`);
    } else if (len > 165) {
      errors.push(`[description] ${relPath}: ${len} chars (> 165 máx).`);
    } else if (len > 155) {
      const msg = `[description] ${relPath}: ${len} chars (> 155 recomendado).`;
      if (strictLength) errors.push(msg);
      else warnings.push(msg);
    }
  }

  // --- Check 2: JSON-LD ---
  const ldJsonRegex = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let scriptMatch;
  let pageLdIdx = 0;
  while ((scriptMatch = ldJsonRegex.exec(htmlNoComments)) !== null) {
    const attrs = parseAttributes(scriptMatch[1]);
    if (attrs.type && attrs.type.toLowerCase().split(';')[0].trim() === 'application/ld+json') {
      pageLdIdx++;
      totalJsonLdBlocks++;
      const jsonContent = scriptMatch[2].trim();
      if (!jsonContent) {
        errors.push(`[json-ld] ${relPath} (bloque #${pageLdIdx}): Bloque application/ld+json vacío.`);
      } else {
        try {
          JSON.parse(jsonContent);
        } catch (err) {
          errors.push(`[json-ld] ${relPath} (bloque #${pageLdIdx}): JSON inválido — ${err.message}`);
        }
      }
    }
  }

  // --- Check 3: <link rel="canonical" href="https://..."> ---
  let canonicalHref = null;
  const linkRegex = /<link\b([^>]*)>/gi;
  let linkMatch;
  while ((linkMatch = linkRegex.exec(htmlNoComments)) !== null) {
    const attrs = parseAttributes(linkMatch[1]);
    const relValues = (attrs.rel || '').toLowerCase().split(/\s+/);
    if (relValues.includes('canonical')) {
      canonicalHref = decodeHtmlEntities(attrs.href || '').trim();
      break;
    }
  }

  if (!canonicalHref) {
    errors.push(`[canonical] ${relPath}: Falta <link rel="canonical">.`);
  } else if (canonicalHref.startsWith('http://')) {
    errors.push(`[canonical] ${relPath}: Canonical usa http:// en lugar de https:// (${canonicalHref}).`);
  } else if (!canonicalHref.startsWith('https://')) {
    errors.push(`[canonical] ${relPath}: Canonical no es una URL https:// absoluta (${canonicalHref}).`);
  }

  // Limpiar scripts/styles/comentarios para checks DOM (img, enlaces y grafo)
  const cleanHtml = stripCommentsAndScripts(rawHtml);

  // --- Check 4: Zero-CLS <img> width y height ---
  const imgRegex = /<img\b([^>]*)>/gi;
  let imgMatch;
  while ((imgMatch = imgRegex.exec(cleanHtml)) !== null) {
    totalImagesChecked++;
    const attrs = parseAttributes(imgMatch[1]);
    const src = attrs.src || '(sin src)';
    const hasWidth = attrs.width !== undefined && String(attrs.width).trim() !== '';
    const hasHeight = attrs.height !== undefined && String(attrs.height).trim() !== '';
    if (!hasWidth || !hasHeight) {
      const missing = [!hasWidth ? 'width' : null, !hasHeight ? 'height' : null].filter(Boolean).join(' y ');
      errors.push(`[zero-cls] ${relPath}: <img> (${src}) sin atributo ${missing}.`);
    }
  }

  // --- Check 5 & 6: Enlaces internos rotos + Grafo global vs contextual ---
  const tokenRegex = /<(\/?)(header|nav|footer|main|article|a)\b([^>]*)>/gi;
  let headerDepth = 0;
  let navDepth = 0;
  let footerDepth = 0;
  let mainDepth = 0;
  let articleDepth = 0;
  let tokenMatch;

  while ((tokenMatch = tokenRegex.exec(cleanHtml)) !== null) {
    const isClosing = tokenMatch[1] === '/';
    const tag = tokenMatch[2].toLowerCase();
    const attrStr = tokenMatch[3] || '';
    const isSelfClosing = /\/\s*$/.test(attrStr);

    if (tag === 'header') {
      if (isClosing) headerDepth = Math.max(0, headerDepth - 1);
      else if (!isSelfClosing) headerDepth++;
      continue;
    }
    if (tag === 'nav') {
      if (isClosing) navDepth = Math.max(0, navDepth - 1);
      else if (!isSelfClosing) navDepth++;
      continue;
    }
    if (tag === 'footer') {
      if (isClosing) footerDepth = Math.max(0, footerDepth - 1);
      else if (!isSelfClosing) footerDepth++;
      continue;
    }
    if (tag === 'main') {
      if (isClosing) mainDepth = Math.max(0, mainDepth - 1);
      else if (!isSelfClosing) mainDepth++;
      continue;
    }
    if (tag === 'article') {
      if (isClosing) articleDepth = Math.max(0, articleDepth - 1);
      else if (!isSelfClosing) articleDepth++;
      continue;
    }

    if (tag === 'a' && !isClosing) {
      const attrs = parseAttributes(attrStr);
      const rawHref = attrs.href;
      if (!rawHref) continue;

      const trimmedHref = decodeHtmlEntities(rawHref).trim();
      // Solo enlaces internos raíz (excluye //protocol-relative, externos, mailto:, tel:, #hash)
      if (!trimmedHref.startsWith('/') || trimmedHref.startsWith('//')) continue;

      const targetPath = normalizeInternalPath(trimmedHref);
      if (!targetPath) continue;

      totalInternalLinksChecked++;
      const resolvedPath = resolveSiteTarget(targetPath);

      if (!resolvedPath) {
        brokenLinks.push({ source: relPath, href: trimmedHref });
        errors.push(`[broken-link] ${relPath}: Enlace interno roto -> "${trimmedHref}"`);
        continue;
      }

      // Grafo entrante hacia URLs del sitemap (ignora autoenlaces)
      if (linkGraph.has(resolvedPath) && resolvedPath !== urlPath) {
        const entry = linkGraph.get(resolvedPath);
        // Enlaces globales: dentro de <nav>, o en <header>/<footer> de layout fuera de <main>/<article>
        const isGlobal =
          navDepth > 0 ||
          (headerDepth > 0 && mainDepth === 0 && articleDepth === 0) ||
          (footerDepth > 0 && mainDepth === 0 && articleDepth === 0);

        if (isGlobal) {
          entry.global.add(urlPath);
        } else {
          entry.contextual.add(urlPath);
        }
      }
    }
  }
}

// ============================================
// REPORTE EN CONSOLA
// ============================================
console.log(`\n🩺 AUDITORÍA SEO OFFLINE (_site/)`);
console.log(`   Páginas indexables escaneadas : ${indexablePages.length} (excluidas: ${excludedRedirects} redirecciones, ${excluded404} 404)`);
console.log(`   URLs en _site/sitemap.xml     : ${sitemapPaths.size}`);
console.log(`   Bloques JSON-LD validados     : ${totalJsonLdBlocks}`);
console.log(`   Etiquetas <img> verificadas   : ${totalImagesChecked}`);
console.log(`   Enlaces internos verificados  : ${totalInternalLinksChecked} (rotos: ${brokenLinks.length})`);
console.log(`   Modo longitud estricta        : ${strictLength ? 'SÍ (--strict-length)' : 'NO (avisos >58/>155)'}\n`);

// Top 10 URLs con menos enlaces contextuales entrantes
const graphRows = [...linkGraph.entries()].map(([urlPath, sets]) => ({
  urlPath,
  contextual: sets.contextual.size,
  global: sets.global.size,
  totalUnique: new Set([...sets.contextual, ...sets.global]).size
}));

graphRows.sort((a, b) =>
  a.contextual - b.contextual ||
  a.global - b.global ||
  a.urlPath.localeCompare(b.urlPath)
);

console.log(`--- 10 URLs del sitemap con MENOS enlaces contextuales entrantes ---`);
console.log(`| ${'URL'.padEnd(60)} | Context. | Global | Total |`);
console.log(`|${'-'.repeat(62)}|----------|--------|-------|`);
for (const row of graphRows.slice(0, 10)) {
  const display = row.urlPath.length > 60 ? row.urlPath.slice(0, 57) + '...' : row.urlPath.padEnd(60);
  console.log(`| ${display} | ${String(row.contextual).padStart(8)} | ${String(row.global).padStart(6)} | ${String(row.totalUnique).padStart(5)} |`);
}
console.log('');

// Resumen explícito para URLs prioritarias
console.log(`--- Grafo entrante de URLs prioritarias (enlaces únicos) ---`);
console.log(`| ${'URL prioritaria'.padEnd(60)} | Context. | Global | Estado  |`);
console.log(`|${'-'.repeat(62)}|----------|--------|---------|`);
for (const priorityPath of PRIORITY_PATHS) {
  const display = priorityPath.length > 60 ? priorityPath.slice(0, 57) + '...' : priorityPath.padEnd(60);
  if (!linkGraph.has(priorityPath)) {
    console.log(`| ${display} | ${'-'.padStart(8)} | ${'-'.padStart(6)} | NO_SITEM|`);
  } else {
    const sets = linkGraph.get(priorityPath);
    console.log(`| ${display} | ${String(sets.contextual.size).padStart(8)} | ${String(sets.global.size).padStart(6)} | OK      |`);
  }
}
console.log('');

if (warnings.length > 0) {
  console.log(`⚠️  AVISOS INFORMATIVOS (${warnings.length}):`);
  for (const w of warnings) {
    console.log(`   - ${w}`);
  }
  console.log('');
}

if (errors.length > 0) {
  console.error(`❌ ERRORES DUROS (${errors.length}):`);
  for (const e of errors) {
    console.error(`   - ${e}`);
  }
  console.error('');
  process.exit(1);
}

console.log(`ALL_SEO_HEALTH_CHECKS_PASSED\n`);
process.exit(0);
