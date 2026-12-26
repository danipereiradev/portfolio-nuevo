// Foto del SEO de la web y comparación contra ella.
//
//   npm run build && npm run seo:compare
//
// `seo:save` reescribe la foto (seo-baseline/estatico.json). Solo se usa en
// `main` antes de un cambio grande: si se ejecuta en la rama del rediseño, se
// pierde la referencia.
//
// Lee el HTML estático de dist/, que es lo que ven Google y los buscadores de
// IA sin ejecutar JavaScript.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const baselinePath = path.join(rootDir, 'seo-baseline', 'estatico.json');
const SITE_URL = 'https://36web.es';

const decode = (value) =>
  value
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const text = (html) =>
  decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

const first = (html, regex) => {
  const match = html.match(regex);
  return match ? text(match[1]) : null;
};

const all = (html, regex) => [...html.matchAll(regex)].map((m) => text(m[1]));

const schemaTypes = (html) => {
  const types = new Set();
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== 'object') return undefined;
    if (node['@type']) [node['@type']].flat().forEach((t) => types.add(t));
    return Object.values(node).forEach(visit);
  };
  for (const [, json] of html.matchAll(
    /<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    visit(JSON.parse(json));
  }
  return [...types].sort();
};

const readPage = (route) => {
  const file = path.join(distDir, route, 'index.html');
  if (!existsSync(file)) return null;
  const html = readFileSync(file, 'utf-8');
  const body = html
    .slice(html.indexOf('<body'))
    .replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1>/g, ' ');
  return {
    title: first(html, /<title[^>]*>([\s\S]*?)<\/title>/),
    description: first(html, /<meta\s+name="description"\s+content="([^"]*)"/),
    canonical: first(html, /<link\s+rel="canonical"\s+href="([^"]*)"/),
    robots: first(html, /<meta\s+name="robots"\s+content="([^"]*)"/),
    h1: all(body, /<h1[^>]*>([\s\S]*?)<\/h1>/g),
    h2: all(body, /<h2[^>]*>([\s\S]*?)<\/h2>/g),
    links: [
      ...new Set([...body.matchAll(/<a[^>]+href="(\/[^"#?]*)/g)].map((m) => m[1])),
    ].sort(),
    schema: schemaTypes(html),
    words: text(body).split(' ').filter(Boolean).length,
  };
};

const sitemapRoutes = () =>
  [
    ...readFileSync(path.join(distDir, 'sitemap.xml'), 'utf-8').matchAll(
      /<loc>([^<]+)<\/loc>/g,
    ),
  ].map((m) => m[1].replace(SITE_URL, ''));

if (!existsSync(path.join(distDir, 'sitemap.xml'))) {
  console.error('[seo] No hay build. Ejecuta antes "npm run build".');
  process.exit(1);
}

const save = () => {
  const pages = Object.fromEntries(sitemapRoutes().map((r) => [r, readPage(r)]));
  writeFileSync(baselinePath, `${JSON.stringify(pages, null, 2)}\n`, 'utf-8');
  console.log(`[seo] Foto guardada: ${Object.keys(pages).length} páginas.`);
};

const compare = () => {
  const before = JSON.parse(readFileSync(baselinePath, 'utf-8'));
  const routes = new Set(sitemapRoutes());
  const errors = [];
  const review = [];

  for (const [route, old] of Object.entries(before)) {
    const now = readPage(route);
    if (!now) {
      errors.push(`${route} ya no existe`);
      continue;
    }
    if (!routes.has(route)) errors.push(`${route} falta en el sitemap`);
    if (now.canonical !== old.canonical)
      errors.push(`${route} canonical: ${old.canonical} -> ${now.canonical}`);
    if (now.robots !== old.robots)
      errors.push(`${route} robots: ${old.robots} -> ${now.robots}`);
    if (!now.title) errors.push(`${route} sin title`);
    if (!now.description) errors.push(`${route} sin description`);
    if (now.h1.length !== 1) errors.push(`${route} tiene ${now.h1.length} H1`);
    const lostSchema = old.schema.filter((t) => !now.schema.includes(t));
    if (lostSchema.length)
      errors.push(`${route} pierde datos estructurados: ${lostSchema.join(', ')}`);
    const lostLinks = old.links.filter((l) => !now.links.includes(l));
    if (lostLinks.length)
      errors.push(`${route} pierde enlaces: ${lostLinks.join(', ')}`);

    if (now.title !== old.title)
      review.push(`${route} title: "${old.title}" -> "${now.title}"`);
    if (now.h1.join() !== old.h1.join())
      review.push(`${route} H1: "${old.h1.join()}" -> "${now.h1.join()}"`);
    if (now.words < old.words * 0.7)
      review.push(`${route} baja de ${old.words} a ${now.words} palabras`);
  }

  if (review.length) console.log(`[seo] Para revisar:\n  ${review.join('\n  ')}`);
  if (errors.length) {
    console.error(`[seo] Errores:\n  ${errors.join('\n  ')}`);
    process.exit(1);
  }
  console.log(`[seo] ${Object.keys(before).length} páginas sin pérdidas.`);
};

if (process.argv[2] === 'save') save();
else compare();
