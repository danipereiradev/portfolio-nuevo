// Post-build: genera un index.html propio por cada ruta comercial dentro de
// dist/, con su title/description/canonical/OG/Twitter ya "horneados" en el
// HTML estático.
//
// Genera sitemap.xml (rutas indexables) y 404.html.

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { Writable } from 'node:stream';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { PurgeCSS } from 'purgecss';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distIndexPath = path.join(distDir, 'index.html');

const SITE_URL = 'https://36web.es';

if (!existsSync(distIndexPath)) {
  console.error(
    '[prerender-meta] No se encontró dist/index.html. Ejecuta "vite build" antes de este script.',
  );
  process.exit(1);
}

const pagesMeta = JSON.parse(
  readFileSync(path.join(rootDir, 'src', 'seo', 'pagesMeta.json'), 'utf-8'),
);

const heroLcp = JSON.parse(
  readFileSync(path.join(rootDir, 'src', 'config', 'heroLcp.json'), 'utf-8'),
);

const buildHeroPreloadTags = (routePath) => {
  const assets = heroLcp[routePath];
  if (!assets) return '';

  const tags = [];
  if (assets.image) {
    tags.push(
      `<link rel="preload" as="image" href="${escapeHtml(assets.image)}" fetchpriority="high" />`,
    );
  }
  if (assets.video) {
    tags.push(
      `<link rel="preload" as="video" href="${escapeHtml(assets.video)}" type="video/mp4" fetchpriority="high" />`,
    );
  }
  return tags.join('\n    ');
};

// Quita del CSS lo que no usa ninguna página publicada. Se compara con el JS
// final, donde ya no están los componentes antiguos sin uso.
const purgeCss = async () => {
  const assetsDir = path.join(distDir, 'assets');
  const css = readdirSync(assetsDir).filter((name) => name.endsWith('.css'));
  for (const name of css) {
    const file = path.join(assetsDir, name);
    const [result] = await new PurgeCSS().purge({
      content: [distIndexPath, path.join(assetsDir, '*.js')],
      css: [file],
      // Mismo criterio que Tailwind para leer clases con [ ] / : . #
      defaultExtractor: (text) => [
        ...(text.match(/[^<>"'`\\\s]*[^<>"'`\\\s:]/g) ?? []),
        ...(text.match(/[^<>"'`\\\s.(){}[\]#=%$]*[^<>"'`\\\s.(){}[\]#=%:$]/g) ?? []),
      ],
      // ti-*: las añade Trustindex en el navegador. rd-bgdigit--*: BgDigit
      // compone el nombre con una variable.
      safelist: { greedy: [/^ti-/, /^rd-bgdigit/] },
    });
    writeFileSync(file, result.css, 'utf-8');
  }
};
await purgeCss();

// El CSS va dentro del HTML: la primera pintura no espera a otra petición.
const inlineCss = (html) =>
  html.replace(
    /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g,
    (_tag, href) =>
      `<style>${readFileSync(path.join(distDir, href), 'utf-8').trim()}</style>`,
  );

const template = inlineCss(readFileSync(distIndexPath, 'utf-8'));

const escapeHtml = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const buildCanonicalUrl = (routePath) => {
  if (routePath === '/') return `${SITE_URL}/`;
  const normalized = routePath.endsWith('/') ? routePath : `${routePath}/`;
  return `${SITE_URL}${normalized}`;
};

const injectRoot = (html, inner) =>
  // Función: el contenido puede llevar "$" y replace lo interpretaría.
  html.replace(/<div id="root"><\/div>/, () => `<div id="root">${inner}</div>`);

const injectJsonLd = (html, id, data) => {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const script = `    <script type="application/ld+json" id="${escapeHtml(id)}">${json}</script>\n`;
  if (html.includes(`id="${id}"`)) {
    return html.replace(
      new RegExp(
        `<script type="application/ld\\+json" id="${id}">[\\s\\S]*?</script>`,
      ),
      script.trim(),
    );
  }
  return html.replace('</head>', `${script}  </head>`);
};

const isNoindex = (meta) =>
  typeof meta.robots === 'string' && meta.robots.includes('noindex');

const LANDING_ROBOTS = 'noindex, nofollow, noarchive';
const isLandingPath = (routePath) =>
  routePath.startsWith('/landing-') || routePath === '/landing-diseño-web';

const buildHtmlForRoute = (
  routePath,
  { title, description, robots, canonical },
) => {
  const canonicalUrl = canonical ?? buildCanonicalUrl(routePath);
  const safeTitle = escapeHtml(title);
  const safeDescription = escapeHtml(description);
  const safeCanonical = escapeHtml(canonicalUrl);
  const resolvedRobots =
    robots || (isLandingPath(routePath) ? LANDING_ROBOTS : undefined);

  let html = template;

  html = html.replace('<!--hero-lcp-->', buildHeroPreloadTags(routePath));

  // El diseño nuevo usa una sola letra. Pago y condiciones siguen con las de antes.
  if (!/^\/(pago|condiciones-del-proyecto)/.test(routePath)) {
    html = html
      .replace(/<link\s[^>]*space-grotesk-latin-700-normal[^>]*>\s*/, '')
      .replace('/fonts/inter-latin-wght-normal.woff2"\n      as', '/fonts/archivo-latin-wght.woff2"\n      as');
  }

  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${safeTitle}</title>`,
  );

  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${safeDescription}" />`,
  );

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${safeCanonical}" />`,
  );

  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`,
  );

  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${safeDescription}" />`,
  );

  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${safeCanonical}" />`,
  );

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`,
  );

  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${safeDescription}" />`,
  );

  if (resolvedRobots) {
    const safeRobots = escapeHtml(resolvedRobots);
    if (/<meta\s+name="robots"\s+content="[^"]*"\s*\/>/.test(html)) {
      html = html.replace(
        /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
        `<meta name="robots" content="${safeRobots}" />`,
      );
    } else {
      html = html.replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
        `<meta name="description" content="${safeDescription}" />\n    <meta name="robots" content="${safeRobots}" />`,
      );
    }
  }

  return html;
};

const writeRouteHtml = (routePath, html) => {
  if (routePath === '/') {
    writeFileSync(distIndexPath, html, 'utf-8');
    return;
  }

  const routeDir = path.join(distDir, routePath.replace(/^\//, ''));
  mkdirSync(routeDir, { recursive: true });
  writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
};

const writeSitemap = () => {
  const urls = new Set();

  for (const [routePath, meta] of Object.entries(pagesMeta)) {
    if (
      isLandingPath(routePath) ||
      isNoindex(meta)
    ) {
      continue;
    }
    urls.add(buildCanonicalUrl(routePath));
  }

  const lastmod = new Date().toISOString().slice(0, 10);
  const body = [...urls]
    .sort()
    .map(
      (loc) => `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;

  writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf-8');
  return urls.size;
};

const writeNotFoundPage = (bodyHtml) => {
  let html = template;
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    '<title>Página no encontrada | 36web</title>',
  );
  if (/<meta\s+name="robots"\s+content="[^"]*"\s*\/>/.test(html)) {
    html = html.replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
      '<meta name="robots" content="noindex, nofollow" />',
    );
  } else {
    html = html.replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      '<meta name="description" content="Esta página no existe." />\n    <meta name="robots" content="noindex, nofollow" />',
    );
  }
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, '');
  html = injectRoot(html, bodyHtml);
  writeFileSync(path.join(distDir, '404.html'), html, 'utf-8');
};

const { renderApp, BLOG_POST_SLUGS, buildBlogPostJsonLd } = await import(
  pathToFileURL(path.join(rootDir, 'dist-ssr', 'entry-server.js')).href
);

const render = (url) =>
  new Promise((resolve, reject) => {
    const chunks = [];
    const sink = new Writable({
      write(chunk, _encoding, done) {
        chunks.push(chunk);
        done();
      },
      final(done) {
        resolve(Buffer.concat(chunks).toString('utf-8'));
        done();
      },
    });
    const { pipe } = renderApp(url, {
      // Espera a los chunks lazy: el HTML sale entero, sin "cargando".
      onAllReady: () => pipe(sink),
      onError: reject,
    });
  });

let generated = 0;
let rendered = 0;

for (const [routePath, meta] of Object.entries(pagesMeta)) {
  let html = buildHtmlForRoute(routePath, meta);

  // Pagos y gracias (noindex) se siguen pintando solo en el navegador.
  if (!isNoindex(meta)) {
    const url = routePath === '/' ? '/' : `${routePath}/`;
    const body = await render(url);
    if (!/<h1[\s>]/.test(body)) {
      console.error(`[prerender-meta] ${url} se ha generado sin H1.`);
      process.exit(1);
    }
    html = injectRoot(html, body);
    rendered += 1;
  }

  const slug = routePath.replace(/^\/blog\//, '');
  if (BLOG_POST_SLUGS.includes(slug)) {
    html = injectJsonLd(html, 'jsonld-blog-post', buildBlogPostJsonLd(slug));
  }

  writeRouteHtml(routePath, html);
  generated += 1;
}

// Vistas previas de Netlify (ramas y deploy previews): Google no debe
// indexarlas. CONTEXT lo define Netlify; en producción no se escribe nada.
const blockPreviewIndexing = () => {
  const context = process.env.CONTEXT;
  if (!context || context === 'production') return;
  const headersPath = path.join(distDir, '_headers');
  const current = existsSync(headersPath)
    ? `${readFileSync(headersPath, 'utf-8').trimEnd()}\n\n`
    : '';
  writeFileSync(
    headersPath,
    `${current}/*\n  X-Robots-Tag: noindex, nofollow\n`,
    'utf-8',
  );
  console.log(`[prerender-meta] Contexto "${context}": vista previa con noindex.`);
};

blockPreviewIndexing();
writeNotFoundPage(await render('/404/'));
const sitemapUrls = writeSitemap();

console.log(
  `[prerender-meta] Generadas ${generated} páginas (${rendered} con el contenido completo), sitemap (${sitemapUrls} URLs) y 404.html.`,
);
