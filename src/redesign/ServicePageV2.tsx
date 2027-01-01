import { Navigate, useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { withSlash } from '../config/contact';
import NotFound from '../pages/NotFound';
import GoogleBadge from './GoogleBadge';
import { SERVICES_PATH, type Service } from './services';
import { usePrefs } from './prefs';
import { useServices } from './i18n/content';
import PricingSection from './PricingSection';
import { PRICING } from './pricing';
import { CloseBand, PageTop, ReviewCta } from './PageShell';

function ServiceRows({ items, as }: { items: Service[]; as: 'p' | 'h3' }) {
  const Name = as;
  const { t } = usePrefs();
  return (
    <ul className='hm-names'>
      {items.map((s) => (
        <li key={s.slug}>
          <a href={withSlash(s.href)}>
            <Name className='hm-name'>{s.name}</Name>
            <div>
              <p>{s.short}</p>
              {PRICING[s.slug] ? <p className='hm-from'>{t(...PRICING[s.slug].from)}</p> : null}
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ServicesIndex() {
  usePageMeta(SERVICES_PATH);
  const { t } = usePrefs();
  const { services, extra } = useServices();
  return (
    <main className='hm hm-page'>
      <PageTop
        label={t('Todos los servicios', 'All services')}
        title={t('Todo lo digital, en un sitio.', 'All things digital, in one place.')}
      />
      <section className='hm-bar hm-flush'>
        <div className='hm-wrap'>
          <ServiceRows items={services} as='p' />
        </div>
      </section>
      <section className='hm-section hm-stone'>
        <div className='hm-wrap'>
          <p className='hm-title'>{t('Además', 'Also')}</p>
          <ServiceRows items={extra} as='p' />
        </div>
      </section>
      <CloseBand
        source='ServicesIndex'
        text={t('¿No sabes cuál necesitas?', 'Not sure which one you need?')}
      />
    </main>
  );
}

export default function ServicePageV2({ slug: slugProp }: { slug?: string }) {
  const params = useParams();
  const slug = slugProp ?? params.slug;
  const { t, lang } = usePrefs();
  const { services, all } = useServices();
  const s = all.find((x) => x.slug === slug);
  usePageMeta(s && !s.href.startsWith(SERVICES_PATH) ? s.href : `${SERVICES_PATH}/${slug}`);
  if (!s || !s.page) return <NotFound />;
  if (!slugProp && !s.href.startsWith(SERVICES_PATH)) return <Navigate to={withSlash(s.href)} replace />;
  const p = s.page;
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  // H1 con la palabra clave (igual que el <title>); el eslogan va debajo como texto.
  const seoTitle = lang === 'es' ? p.h1 : undefined;

  return (
    <main className='hm hm-page'>
      <PageTop
        label={`${s.area} · ${s.name}`}
        title={(seoTitle ?? p.title).filter(Boolean).join(' ')}
        slogan={seoTitle ? p.title.join(' ') : undefined}
      >
        <p className='hm-lead'>{p.intro}</p>
        {PRICING[s.slug] ? (
          <p className='hm-top-price'>
            <strong>{t(...PRICING[s.slug].from)}</strong>
            {PRICING[s.slug].rows.some((r) => r.price[0].includes('€')) ? <span>+ {t('IVA', 'VAT')}</span> : null}
          </p>
        ) : null}
        <ReviewCta>
          <a href='#precios' className='hm-link'>
            {t('Ver precios', 'See prices')}
          </a>
        </ReviewCta>
        <GoogleBadge />
      </PageTop>

      {p.steps ? (
        <section className='hm-bar'>
          <div className='hm-wrap'>
            <ol className='hm-path'>
              {p.steps.map((st, i) => (
                <li key={st.t}>
                  <p>
                    {t('Paso', 'Step')} {i + 1}
                  </p>
                  <h2>{st.t}</h2>
                  <p>{st.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      <section id='incluye' className={p.steps ? 'hm-section hm-stone' : 'hm-bar hm-section hm-stone'}>
        <div className='hm-wrap'>
          <p className='hm-title'>{t('Qué incluye', 'What’s included')}</p>
          <div className='hm-items'>
            {p.includes.map((it) => (
              <div key={it.t}>
                <h2>{it.t}</h2>
                <p>{it.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PricingSection slug={s.slug} />

      {p.local && lang === 'es' ? (
        <section className='hm-section hm-forwho'>
          <div className='hm-wrap hm-split'>
            <div>
              <p className='hm-label'>{p.local.eyebrow}</p>
              <h2>{p.local.heading}</h2>
            </div>
            <div className='hm-copy'>
              {p.local.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className='hm-section hm-forwho'>
        <div className='hm-wrap hm-split'>
          <p className='hm-title'>{t('Para quién es', 'Who it’s for')}</p>
          <ul className='hm-lines'>
            {p.forWho.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className='hm-section hm-stone'>
        <div className='hm-wrap hm-faq'>
          <p className='hm-title'>{t('Preguntas frecuentes', 'FAQ')}</p>
          <div>
            {p.faq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className='hm-section'>
        <div className='hm-wrap'>
          <p className='hm-title'>{t('Funciona mejor junto a', 'Works best with')}</p>
          <ServiceRows items={others} as='h3' />
        </div>
      </section>

      <div className='hm-stone'>
        <CloseBand
          source={`Service:${s.slug}`}
          text={t(`¿Empezamos con ${s.name}?`, `Shall we start with ${s.name}?`)}
        />
      </div>
    </main>
  );
}
