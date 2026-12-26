// Post-build: genera un index.html propio por cada ruta comercial dentro de
// dist/, con su title/description/canonical/OG/Twitter ya "horneados" en el
// HTML estático.
//
// En páginas locales `/diseno-web/{ciudad}/` también deja en el HTML inicial
// el H1, intro, contenido, enlaces internos, FAQ y JSON-LD. Google no tiene
// que ejecutar React para ver esa página.
//
// Genera sitemap.xml (rutas indexables + ciudades publicadas) y 404.html.
// Un slug de ciudad que no exista no se prerenderiza: Netlify lo sirve como 404.

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const distIndexPath = path.join(distDir, 'index.html');

const SITE_URL = 'https://36web.es';
const SITE_WEB_PATH = '/diseno-web';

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

const homeHero = JSON.parse(
  readFileSync(path.join(rootDir, 'src', 'config', 'homeHero.json'), 'utf-8'),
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

const template = readFileSync(distIndexPath, 'utf-8');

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
  html.replace(/<div id="root"><\/div>/, `<div id="root">${inner}</div>`);

const injectBeforeRoot = (html, inner) =>
  html.replace(/<div id="root"><\/div>/, `${inner}<div id="root"></div>`);

const SITE_SHOP_PATH = '/tiendas-online';
const SITE_MAINTENANCE_PATH = '/mantenimiento-web';

const heroListClass =
  'space-y-3 text-lg marker:text-brand md:text-xl mx-auto mt-text-gap w-full list-none text-center md:mx-0 md:list-disc md:list-outside md:pl-5 md:text-left';

/** H1 fuera de #root: createRoot no lo borra y el LCP se queda en el primer pintado. */
const bootHeroCrumbs = (currentLabel) =>
  `<nav aria-label="Migas de pan" class="-mb-1 w-full text-sm font-normal tracking-wide text-center md:text-left">
      <ol class="flex list-none flex-nowrap items-center justify-center gap-x-1.5 md:justify-start">
        <li class="shrink-0"><a href="/" class="underline decoration-current/25 underline-offset-4">Inicio</a></li>
        <li aria-hidden="true">/</li>
        <li class="shrink-0" aria-current="page">${currentLabel}</li>
      </ol>
    </nav>`;

const buildLightBootHeroHtml = ({
  label,
  h1,
  intro,
  bullets,
  extraCopy = '',
  descriptionAlign = 'md:text-justify',
  crumbsLabel = '',
}) => {
  const labelHtml = label
    ? `<span class="hero-cta-label text-md uppercase rounded-lg font-extrabold text-accent underline">${label}</span>`
    : '';
  const crumbsHtml = crumbsLabel ? bootHeroCrumbs(crumbsLabel) : '';
  const bulletsHtml = bullets
    .map((item) => `<li class="pl-1">${item}</li>`)
    .join('');
  return `<section id="hero" data-lcp-boot-hero class="page-hero relative overflow-hidden text-ink-dark bg-accent-light">
    <div class="container relative z-30 mx-auto flex flex-col items-center gap-3 md:gap-4">
      <div class="w-full grid grid-cols-1 md:grid-cols-2 md:text-start md:items-center gap-page-gap text-center md:justify-center">
        <div class="hero-cta-copy flex w-full min-w-0 flex-col items-center gap-page-gap md:items-start md:justify-center">
          <div class="page-title-block w-full items-center md:items-start">
            ${crumbsHtml}
            ${labelHtml}
            <h1 class="hero-cta-title text-4xl md:text-5xl lg:text-6xl font-extrabold text-ink-dark">${h1}</h1>
            <span class="hero-cta-underline h-1 w-16 bg-brand mx-auto md:mx-0" aria-hidden="true"></span>
            <div class="hero-cta-desc text-xl md:text-2xl text-center text-ink-dark max-w-3xl ${descriptionAlign}">
              ${intro ? `<p>${intro}</p>` : ''}
              <ul class="${heroListClass}">${bulletsHtml}</ul>
            </div>
          </div>
          ${extraCopy}
        </div>
        <div id="hero-form-slot"></div>
      </div>
    </div>
  </section>`;
};

const buildDisenoWebHeroHtml = () =>
  buildLightBootHeroHtml({
    crumbsLabel: 'Diseño web',
    h1: 'Una página web con todo lo necesario para captar nuevos clientes',
    intro:
      'Diseñamos páginas web claras, rápidas y pensadas para <strong class="font-extrabold">convertir visitas en clientes</strong>.',
    bullets: [
      'Todo lo necesario para empezar a trabajar <strong class="font-extrabold">desde el primer día</strong>.',
      '<strong class="font-extrabold">Propuesta en el mismo día</strong>, con precio y plazos por escrito.',
      '<strong class="font-extrabold">Hablas con quien te va a hacer la web, no con un comercial</strong>.',
    ],
  });

const buildTiendasOnlineHeroHtml = () =>
  buildLightBootHeroHtml({
    crumbsLabel: 'Tiendas Online',
    h1: 'Una tienda online con todo lo necesario para vender',
    intro:
      'Creamos tiendas online claras, rápidas y pensadas para <strong class="font-extrabold">convertir visitas en ventas de verdad</strong>.',
    bullets: [
      'Catálogo, pagos y envíos, listas para vender <strong class="font-extrabold">desde el primer día</strong>.',
      '<strong class="font-extrabold">Presupuesto a medida</strong>. Alcance, precio y plazos por escrito.',
      '<strong class="font-extrabold">Hablas con quien te va a hacer la tienda, no con un comercial</strong>.',
    ],
  });

const buildAplicacionesHeroHtml = () =>
  buildLightBootHeroHtml({
    crumbsLabel: 'Aplicaciones',
    h1: 'Una aplicación hecha para lo que necesita tu negocio',
    intro: 'Desarrollamos aplicaciones web y móviles pensadas para <strong class="font-extrabold">hacer más fácil el día a día de tus usuarios</strong>.',
    bullets: [
      'Web, Android o iOS. <strong class="font-extrabold">Lo que necesite tu proyecto.</strong>',
      'Propuesta personalizada, con <strong class="font-extrabold">precio y plazos por escrito</strong>.',
      '<strong class="font-extrabold">Hablas con quien va a desarrollar la aplicación, no con un comercial.</strong>',
    ],
  });

const buildMantenimientoWebHeroHtml = () =>
  buildLightBootHeroHtml({
    crumbsLabel: 'Mantenimiento Web',
    h1: '¿Ya tienes web? Nosotros la cuidamos.',
    intro:
      'Conserva tu web y delega su cuidado técnico desde 39,90 € + IVA/mes. También trabajamos con webs hechas por otras empresas. La creación de una web nueva no está incluida.',
    bullets: [
      '<strong class="font-extrabold">Propuesta en el mismo día</strong>.',
      '<strong class="font-extrabold">Hablas con quien revisa la web, no con un comercial</strong>.',
      'Sin permanencia.',
    ],
    extraCopy: `<div class="flex w-full flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-stretch justify-center md:justify-start">
      <a href="/contacto/" class="box-border inline-flex h-auto min-h-14 w-full max-w-full shrink-0 items-center justify-center whitespace-normal rounded-lg border-2 border-accent bg-accent px-5 font-extrabold uppercase text-white sm:w-auto sm:min-w-[var(--button-width)] sm:max-w-none sm:flex-none sm:whitespace-nowrap">Pedir propuesta</a>
      <a href="https://wa.me/34644665352" class="box-border inline-flex h-auto min-h-14 w-full max-w-full shrink-0 items-center justify-center whitespace-normal rounded-lg border-2 border-ink-dark px-5 font-extrabold uppercase text-ink-dark sm:w-auto sm:min-w-[var(--button-width)] sm:max-w-none sm:flex-none sm:whitespace-nowrap">Hablar por WhatsApp</a>
    </div>`,
  });

const headingFromTitle = (title) =>
  String(title)
    .replace(/\s*\|\s*36web\s*$/i, '')
    .trim();

/** H1 + descripción en el HTML inicial para que Google no vea un #root vacío. */
const buildIndexableShellHtml = ({ title, description }) => {
  const heading = escapeHtml(headingFromTitle(title));
  const lead = escapeHtml(description);
  return `<main class="page-section" style="padding-top:7.5rem"><div class="container mx-auto"><h1 class="text-3xl font-extrabold text-ink-dark">${heading}</h1><p class="text-lg text-ink-dark">${lead}</p></div></main>`;
};

const injectLaunchBootHeroCss = (html) => {
  if (html.includes('id="lcp-boot-hero-css"')) return html;
  return html.replace(
    '</head>',
    `    <style id="lcp-boot-hero-css">
      body{background:#edeff7}
      [data-lcp-boot-hero]{min-height:100vh;min-height:100svh;background:#edeff7;color:#141414;display:flex;align-items:center;box-sizing:border-box;padding:7.5rem 0 4rem}
      [data-lcp-boot-hero] .container{width:95%;max-width:1248px;margin-left:auto;margin-right:auto;padding-left:1rem;padding-right:1rem}
      [data-lcp-boot-hero] h1{font-family:'Space Grotesk',Inter,system-ui,sans-serif;font-size:2.25rem;line-height:2.5rem;font-weight:800;letter-spacing:-0.25px;margin:0}
      @media (min-width:768px){[data-lcp-boot-hero] h1{font-size:3rem;line-height:1}}
      @media (min-width:1024px){[data-lcp-boot-hero] h1{font-size:3.75rem}}
      [data-lcp-boot-hero] .hero-cta-underline{display:block;width:4rem;height:0.25rem;background:#b1d004;margin:0.75rem auto 0}
      @media (min-width:768px){[data-lcp-boot-hero] .hero-cta-underline{margin-left:0}}
    </style>
  </head>`,
  );
};

const findAsset = (prefix) => {
  const assetsDir = path.join(distDir, 'assets');
  if (!existsSync(assetsDir)) return '';
  const file = readdirSync(assetsDir).find(
    (name) => name.startsWith(prefix) && name.endsWith('.js'),
  );
  return file ? `/assets/${file}` : '';
};

const injectModulePreload = (html, href) => {
  if (!href || html.includes(href)) return html;
  return html.replace(
    '</head>',
    `    <link rel="modulepreload" href="${escapeHtml(href)}" />\n  </head>`,
  );
};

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

const loadLocalWebSnapshot = async () => {
  const { build } = await import('esbuild');
  const tmpDir = path.join(rootDir, '.prerender-tmp');
  mkdirSync(tmpDir, { recursive: true });
  const outfile = path.join(tmpDir, 'localWebSnapshot.mjs');

  try {
    await build({
      absWorkingDir: rootDir,
      entryPoints: [path.join(rootDir, 'src', 'seo', 'localWebSnapshot.ts')],
      bundle: true,
      format: 'esm',
      platform: 'node',
      outfile,
      logLevel: 'silent',
    });
    return await import(pathToFileURL(outfile).href);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
};

const loadBlogSnapshot = async () => {
  const { build } = await import('esbuild');
  const tmpDir = path.join(rootDir, '.prerender-tmp-blog');
  mkdirSync(tmpDir, { recursive: true });
  const outfile = path.join(tmpDir, 'blogSnapshot.mjs');

  try {
    await build({
      absWorkingDir: rootDir,
      entryPoints: [path.join(rootDir, 'src', 'seo', 'blogSnapshot.tsx')],
      bundle: true,
      format: 'esm',
      platform: 'node',
      jsx: 'automatic',
      packages: 'external',
      outfile,
      logLevel: 'silent',
    });
    return await import(pathToFileURL(outfile).href);
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
};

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

const writeSitemap = (cityList) => {
  const urls = new Set();
  const listedCityPaths = new Set(
    cityList.map((city) => `${SITE_WEB_PATH}/${city.slug}`),
  );

  for (const [routePath, meta] of Object.entries(pagesMeta)) {
    if (
      isLandingPath(routePath) ||
      (typeof meta.robots === 'string' && meta.robots.includes('noindex'))
    ) {
      continue;
    }
    if (
      routePath.startsWith(`${SITE_WEB_PATH}/`) &&
      routePath !== SITE_WEB_PATH &&
      !listedCityPaths.has(routePath)
    ) {
      continue;
    }
    urls.add(buildCanonicalUrl(routePath));
  }

  for (const city of cityList) {
    urls.add(buildCanonicalUrl(`${SITE_WEB_PATH}/${city.slug}`));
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

const localWeb = await loadLocalWebSnapshot();
const blog = await loadBlogSnapshot();
let blogWithBody = 0;
const cityList = localWeb.LOCAL_WEB_LISTED_CITIES ?? [];
const listedCityPaths = new Set(
  cityList.map((city) => `${SITE_WEB_PATH}/${city.slug}`),
);
const cityByRoute = new Map(
  cityList.map((city) => [`${SITE_WEB_PATH}/${city.slug}`, city]),
);

let generated = 0;
let localWithBody = 0;
let pagesWithBody = 0;

for (const [routePath, meta] of Object.entries(pagesMeta)) {
  if (
    routePath.startsWith(`${SITE_WEB_PATH}/`) &&
    routePath !== SITE_WEB_PATH &&
    !listedCityPaths.has(routePath)
  ) {
    continue;
  }
  let html = buildHtmlForRoute(routePath, meta);
  const city = cityByRoute.get(routePath);

  if (city) {
    html = injectJsonLd(
      html,
      `jsonld-diseno-web-${city.slug}`,
      localWeb.buildLocalWebCityJsonLd(city),
    );
    html = injectRoot(html, localWeb.buildLocalWebCityBodyHtml(city));
    localWithBody += 1;
  } else if (routePath === '/blog') {
    html = injectRoot(html, blog.buildBlogIndexHtml());
  } else if (
    routePath.startsWith('/blog/') &&
    blog.BLOG_POST_SLUGS.includes(routePath.slice('/blog/'.length))
  ) {
    const slug = routePath.slice('/blog/'.length);
    html = injectJsonLd(html, 'jsonld-blog-post', blog.buildBlogPostJsonLd(slug));
    html = injectRoot(html, blog.buildBlogPostBodyHtml(slug));
    blogWithBody += 1;
  } else if (routePath === '/') {
    // Home completa en el HTML inicial (antes solo H1 + descripción).
    html = injectRoot(html, localWeb.buildHomeBodyHtml());
    pagesWithBody += 1;
  } else if (localWeb.SERVICE_ROUTES[routePath]) {
    // Páginas de servicio completas: qué incluye, zona, FAQ y contacto.
    html = injectRoot(
      html,
      localWeb.buildServiceBodyHtml(localWeb.SERVICE_ROUTES[routePath]),
    );
    pagesWithBody += 1;
  } else if (
    !(typeof meta.robots === 'string' && meta.robots.includes('noindex'))
  ) {
    html = injectRoot(html, buildIndexableShellHtml(meta));
  }

  writeRouteHtml(routePath, html);
  generated += 1;
}

for (const city of cityList) {
  const routePath = `${SITE_WEB_PATH}/${city.slug}`;
  if (!pagesMeta[routePath]) {
    console.error(
      `[prerender-meta] Ciudad "${city.slug}" publicada sin entrada en pagesMeta.json.`,
    );
    process.exit(1);
  }
}

const patchDistRedirects = (cities) => {
  const redirectsPath = path.join(distDir, '_redirects');
  if (!existsSync(redirectsPath)) return;

  const cityRules = cities
    .map((city) => {
      const from = `${SITE_WEB_PATH}/${city.slug}`;
      return `${from}    ${from}/index.html    200`;
    })
    .join('\n');

  let text = readFileSync(redirectsPath, 'utf-8');
  const splat =
    '/diseno-web/*                   /404.html                                  404';
  if (
    cityRules &&
    text.includes(splat) &&
    !text.includes(`${SITE_WEB_PATH}/${cities[0]?.slug} `)
  ) {
    text = text.replace(splat, `${cityRules}\n${splat}`);
    writeFileSync(redirectsPath, text, 'utf-8');
  }
};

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
writeNotFoundPage(localWeb.buildNotFoundBodyHtml());
const sitemapUrls = writeSitemap(cityList);
patchDistRedirects(cityList);

console.log(
  `[prerender-meta] Generadas ${generated} páginas (${localWithBody} locales, ${pagesWithBody} home/servicios y ${blogWithBody} artículos con contenido completo), sitemap (${sitemapUrls} URLs) y 404.html.`,
);
