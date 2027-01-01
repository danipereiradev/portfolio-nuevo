import { useMemo, useState } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useJsonLd } from '../hooks/useJsonLd';
import { PORTFOLIO_PATH, withSlash } from '../config/contact';
import {
  PORTFOLIO_PAGE_PROJECTS,
  PORTFOLIO_PROJECT_LINK_REL,
  PortfolioPageProject,
} from '../data/portfolioPage';
import { APP_PROJECTS, appImage, type AppProject } from '../data/appProjects';
import { CASES, CASES_PATH } from './cases';
import { usePrefs } from './prefs';
import { photoSrcSet } from '../utils/srcset';
import { usePortfolioText } from './i18n/content';
import { PORTFOLIO_EN } from './i18n/portfolioEn';
import { CloseBand, Facts, PageTop, ReviewCta } from './PageShell';

const SITE_URL = 'https://36web.es';

// Proyectos del portfolio que tienen caso de éxito propio.
const CASE_BY_PROJECT: Record<string, string> = {
  camisetas: 'camisetas-ahora',
  hatena: 'hatena',
  carper: 'carper-sonido',
};

const FILTERS = [
  { id: 'all', label: ['Todos', 'All'] },
  { id: 'web', label: ['Webs', 'Websites'] },
  { id: 'shop', label: ['Tiendas online', 'Online stores'] },
  { id: 'app', label: ['Apps', 'Apps'] },
] as const;
type FilterId = (typeof FILTERS)[number]['id'];

function ProjectCard({ p }: { p: PortfolioPageProject }) {
  const { t } = usePrefs();
  const tx = usePortfolioText()(p.id, p.sector, p.description);
  const caseSlug = CASE_BY_PROJECT[p.id];
  const hasCase = Boolean(caseSlug && CASES.some((c) => c.slug === caseSlug));
  const href = hasCase ? withSlash(`${CASES_PATH}/${caseSlug}`) : p.url;
  const ext = hasCase ? {} : { target: '_blank', rel: PORTFOLIO_PROJECT_LINK_REL };
  const inner = (
    <>
      <div className='hm-shot'>
        <img
          src={p.image}
          srcSet={photoSrcSet(p.image)}
          sizes='(max-width: 767px) 92vw, 640px'
          alt={t(`Web de ${p.name}`, `${p.name} website`)}
          loading='lazy'
        />
      </div>
      <h3>{p.name}</h3>
      <p>{tx.sector}</p>
      <p>{tx.description}</p>
      <p className='hm-tags'>
        {p.category === 'shop' ? 'eCommerce' : t('Diseño web', 'Web design')}
        {hasCase ? <strong>{t('Caso de éxito', 'Case study')}</strong> : null}
      </p>
    </>
  );
  return href ? (
    <a href={href} {...ext} className='hm-card'>
      {inner}
    </a>
  ) : (
    <article className='hm-card'>{inner}</article>
  );
}

function AppCard({ a }: { a: AppProject }) {
  const { t, lang } = usePrefs();
  const en = lang === 'en' ? PORTFOLIO_EN[a.id] : undefined;
  const name = en?.name ?? a.name;
  const shots = a.images.filter((f) => !f.endsWith('-04.webp')).slice(0, 3);
  const isIllustration = 'illustration' in a && a.illustration;
  const url = 'url' in a ? a.url : undefined;
  const inner = (
    <>
      <div className={isIllustration ? 'hm-shot hm-shot-app is-drawing' : 'hm-shot hm-shot-app'}>
        {shots.map((f) => (
          <img key={f} src={appImage(f)} alt={t(`Pantalla de ${name}`, `${name} screen`)} loading='lazy' />
        ))}
      </div>
      <h3>{name}</h3>
      <p>{en?.sector ?? a.sector}</p>
      <p>{en?.description ?? a.description}</p>
      <p>{en?.technologies ?? a.technologies}</p>
      <p className='hm-tags'>
        App
        {isIllustration ? <span>{t('Imagen recreada', 'Illustrative image')}</span> : null}
      </p>
    </>
  );
  return url ? (
    <a href={url} target='_blank' rel={PORTFOLIO_PROJECT_LINK_REL} className='hm-card'>
      {inner}
    </a>
  ) : (
    <article className='hm-card'>{inner}</article>
  );
}

export default function PortfolioV2() {
  usePageMeta(PORTFOLIO_PATH);
  const { t } = usePrefs();
  const [filter, setFilter] = useState<FilterId>('all');

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Portfolio', item: `${SITE_URL}${PORTFOLIO_PATH}/` },
          ],
        },
        {
          '@type': 'CollectionPage',
          name: 'Portfolio de webs, tiendas online y aplicaciones | 36web',
          url: `${SITE_URL}${PORTFOLIO_PATH}/`,
          description: 'Webs y tiendas online de negocios reales. Visita los proyectos y lee sus casos de éxito.',
        },
      ],
    }),
    [],
  );
  useJsonLd('jsonld-portfolio', jsonLd);

  const projects = PORTFOLIO_PAGE_PROJECTS.filter((p) => filter === 'all' || p.category === filter);
  const apps = filter === 'all' || filter === 'app' ? APP_PROJECTS : [];
  const count = (id: FilterId) =>
    id === 'all'
      ? PORTFOLIO_PAGE_PROJECTS.length + APP_PROJECTS.length
      : id === 'app'
        ? APP_PROJECTS.length
        : PORTFOLIO_PAGE_PROJECTS.filter((p) => p.category === id).length;

  return (
    <main className='hm hm-page'>
      <PageTop
        label={t('Portfolio · Proyectos reales', 'Portfolio · Real projects')}
        title={t('Webs que ya están trabajando.', 'Websites already at work.')}
      >
        <p className='hm-lead'>
          {t('Webs, tiendas online y apps de negocios reales: clínicas, talleres, tiendas, despachos y productos digitales. Entra en cualquiera y compruébalo tú mismo.', 'Websites, online stores and apps for real businesses: clinics, workshops, shops, firms and digital products. Visit any of them and see for yourself.')}
        </p>
        <ReviewCta>
          <a href={withSlash(CASES_PATH)} className='hm-link'>{t('Casos de éxito', 'Case studies')}</a>
        </ReviewCta>
      </PageTop>

      <Facts
        items={[
          { k: t('Proyectos', 'Projects'), v: count('all'), d: t('Webs, tiendas y apps', 'Websites, stores and apps') },
          { k: t('Webs', 'Websites'), v: count('web'), d: t('Negocios de servicios', 'Service businesses') },
          { k: t('Tiendas online', 'Online stores'), v: count('shop'), d: t('Vendiendo en internet', 'Selling online') },
          { k: 'Apps', v: count('app'), d: t('Web, Android e iOS', 'Web, Android and iOS') },
        ]}
      />

      <section className='hm-section hm-stone'>
        <div className='hm-wrap'>
          <div className='hm-filters' role='group' aria-label={t('Filtrar proyectos', 'Filter projects')}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type='button'
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {t(f.label[0], f.label[1])} <span>{count(f.id)}</span>
              </button>
            ))}
          </div>
          <div className='hm-cards'>
            {projects.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
            {apps.map((a) => (
              <AppCard key={a.id} a={a} />
            ))}
          </div>
        </div>
      </section>

      <CloseBand source='Portfolio' text={t('¿Quieres una web así?', 'Want a website like these?')} />
    </main>
  );
}
