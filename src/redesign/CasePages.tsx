import { useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { PORTFOLIO_PATH, withSlash } from '../config/contact';
import { CASES_PATH, CaseItem } from './cases';
import { usePrefs } from './prefs';
import { useCases } from './i18n/content';
import NotFound from '../pages/NotFound';
import SerpProof from './SerpProof';
import { CloseBand, Facts, PageTop, ReviewCta } from './PageShell';
import { photoSrcSet } from '../utils/srcset';

const caseUrl = (c: CaseItem) => withSlash(`${CASES_PATH}/${c.slug}`);

export function CaseCard({ c }: { c: CaseItem }) {
  const { t } = usePrefs();
  return (
    <a href={caseUrl(c)} className='hm-card'>
      <div className='hm-shot'>
        <img
          src={c.image}
          srcSet={photoSrcSet(c.image)}
          sizes='(max-width: 767px) 92vw, 640px'
          width={1536}
          height={1024}
          alt={t(`Web de ${c.name}`, `${c.name} website`)}
          loading='lazy'
        />
      </div>
      <h3>{c.name}</h3>
      <p>
        {c.sector} · {c.city}
      </p>
      <p>{c.result}</p>
      <p className='hm-tags'>{c.services.join(' · ')}</p>
    </a>
  );
}

function Cta() {
  const { t } = usePrefs();
  return (
    <CloseBand
      source='Cases'
      text={t('¿El próximo caso es el tuyo?', 'Could you be our next case study?')}
    />
  );
}

export function CasesIndex() {
  usePageMeta(CASES_PATH);
  const { t } = usePrefs();
  const CASES = useCases();
  return (
    <main className='hm hm-page'>
      <PageTop
        label={t('Casos de éxito · Resultados reales', 'Case studies · Real results')}
        title='Negocios que crecen con nosotros.'
      >
        <p className='hm-lead'>
          {t('Talleres, clínicas y empresas de servicios que hoy venden más, salen en Google o tienen la agenda llena. Así lo hicimos.', 'Workshops, clinics and service companies that now sell more, show up on Google or have a full schedule. Here’s how we did it.')}
        </p>
        <ReviewCta>
          <a href={withSlash(PORTFOLIO_PATH)} className='hm-link'>{t('Ver portfolio', 'See portfolio')}</a>
        </ReviewCta>
      </PageTop>

      <section className='hm-bar'>
        <div className='hm-wrap'>
          <ol className='hm-path hm-cols-3'>
            {CASES.map((c) => (
              <li key={c.slug}>
                <p>
                  {c.sector} · {c.city}
                </p>
                <h2>
                  <a href={caseUrl(c)}>{c.name}</a>
                </h2>
                <p>{c.after}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className='hm-section hm-stone'>
        <div className='hm-wrap'>
          <div className='hm-cards'>
            {CASES.map((c) => (
              <CaseCard key={c.slug} c={c} />
            ))}
          </div>
          <p className='hm-after'>
            {t('¿Quieres ver más trabajos?', 'Want to see more work?')}{' '}
            <a href={withSlash(PORTFOLIO_PATH)} className='hm-link'>
              {t('Mira el portfolio completo', 'Browse the full portfolio')}
            </a>
          </p>
        </div>
      </section>

      <Cta />
    </main>
  );
}

export default function CasePage() {
  const { slug } = useParams();
  const { t } = usePrefs();
  const CASES = useCases();
  const idx = CASES.findIndex((c) => c.slug === slug);
  usePageMeta(`${CASES_PATH}/${slug}`);
  if (idx < 0) return <NotFound />;
  const c = CASES[idx];
  const next = CASES[(idx + 1) % CASES.length];

  return (
    <main className='hm hm-page'>
      <PageTop
        back={{ href: CASES_PATH, label: t('Casos de éxito', 'Case studies') }}
        label={`${c.name} · ${c.city}`}
        title={c.title.join(' ')}
        aside={
          <a href={c.url} target='_blank' rel='noopener noreferrer' className='hm-top-shot'>
            <img
              src={c.image}
              srcSet={photoSrcSet(c.image)}
              sizes='(max-width: 1023px) 92vw, 600px'
              width={1536}
              height={1024}
              alt={t(`Web de ${c.name}`, `${c.name} website`)}
              {...{ fetchpriority: 'high' }}
            />
            <span className='hm-link'>{t('Ver la web', 'Visit website')}</span>
          </a>
        }
      >
        <p className='hm-lead'>{c.result}</p>
      </PageTop>

      <Facts
        items={[
          { k: t('Cliente', 'Client'), v: c.name },
          { k: t('Sector', 'Industry'), v: c.sector },
          { k: t('Ciudad', 'City'), v: c.city },
          { k: t('Servicios', 'Services'), v: c.services.join(' · ') },
        ]}
      />

      <section className='hm-section hm-stone'>
        <div className='hm-wrap hm-change'>
          <div>
            <p>{t('Antes', 'Before')}</p>
            <p>{c.before}</p>
          </div>
          <div>
            <p>{t('Después', 'After')}</p>
            <p>{c.after}</p>
          </div>
        </div>
      </section>

      {c.serp ? (
        <section className='hm-section'>
          <div className='hm-wrap'>
            <p className='hm-label'>{t('Resultado en Google', 'Google result')}</p>
            <h2>{t('Cuando buscan, salen ellos.', 'When they search, they show up.')}</h2>
            <SerpProof serp={c.serp} name={c.name} />
          </div>
        </section>
      ) : null}

      <section className={c.serp ? 'hm-section hm-stone' : 'hm-section'}>
        <div className='hm-wrap hm-split'>
          <div>
            <p className='hm-label'>{t('El punto de partida', 'The starting point')}</p>
            <h2>{t('El reto.', 'The challenge.')}</h2>
          </div>
          <p className='hm-big'>{c.challenge}</p>
        </div>
      </section>

      <section className={c.serp ? 'hm-section' : 'hm-section hm-stone'}>
        <div className='hm-wrap'>
          <p className='hm-label'>{t('Qué hicimos', 'What we did')}</p>
          <h2>{t('Paso a paso, sin humo.', 'Step by step, no fluff.')}</h2>
          <ol className='hm-work'>
            {c.work.map((w) => (
              <li key={w.t}>
                <h3>{w.t}</h3>
                <p>{w.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={c.serp ? 'hm-section hm-stone' : 'hm-section'}>
        <div className='hm-wrap'>
          <p className='hm-label'>{t('El resultado', 'The result')}</p>
          <h2>{c.after}</h2>
          <dl className='hm-outcomes'>
            {c.outcomes.map((o) => (
              <div key={o.k}>
                <dt>{o.k}</dt>
                <dd>{o.v}</dd>
              </div>
            ))}
          </dl>
          {c.quote ? (
            <figure className='hm-quote'>
              <blockquote>«{c.quote.text}»</blockquote>
              <figcaption>
                <strong>{c.quote.author}</strong>
                {c.quote.role}
              </figcaption>
            </figure>
          ) : null}
        </div>
      </section>

      {next && next.slug !== c.slug ? (
        <section className={c.serp ? 'hm-section' : 'hm-section hm-stone'}>
          <div className='hm-wrap'>
            <p className='hm-label'>{t('Siguiente caso', 'Next case')}</p>
            <ul className='hm-names'>
              <li>
                <a href={caseUrl(next)}>
                  <p className='hm-name'>{next.name}</p>
                  <p>{next.result}</p>
                </a>
              </li>
            </ul>
          </div>
        </section>
      ) : null}

      <div className={c.serp ? 'hm-stone' : undefined}>
        <Cta />
      </div>
    </main>
  );
}
