import { useEffect, useState, type ReactNode } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  ABOUT_PATH,
  CONTACT_PATH,
  PHONE_DISPLAY,
  TRANQUILIDAD_DIGITAL_PATH,
  withSlash,
} from '../config/contact';
import { SERVICES_PATH } from '../redesign/services';
import { CASES_PATH, type CaseItem } from '../redesign/cases';
import { usePrefs } from '../redesign/prefs';
import { useCases, useServices } from '../redesign/i18n/content';
import { PRICING } from '../redesign/pricing';
import TeamGrid from '../redesign/TeamGrid';
import GoogleBadge from '../redesign/GoogleBadge';
import { photoSrcSet } from '../utils/srcset';
import CallbackForm from './CallbackForm';
import { HOME } from './content';
import { getOpenStatus } from './openStatus';
import { PhoneLink, WhatsAppLink } from './PhoneLink';
import ReviewVideo from './ReviewVideo';

const googleSearchUrl = (query: string) =>
  `https://www.google.com/search?q=${encodeURIComponent(query)}`;

/** El HTML del build lleva el horario; el navegador lo cambia por el estado real. */
function OpenStatus({ hours }: { hours: string }) {
  const { lang } = usePrefs();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <p className='hm-status'>
      {now ? <strong>{getOpenStatus(now, lang)}</strong> : null}
      <span>{hours}</span>
    </p>
  );
}

function CasePanel({ c, children }: { c: CaseItem; children?: ReactNode }) {
  const { t, lang } = usePrefs();
  const copy = HOME[lang].cases;
  return (
    <article className='hm-case'>
      <img
        src={c.image}
        srcSet={photoSrcSet(c.image)}
        sizes='(max-width: 767px) 92vw, 620px'
        width={1536}
        height={1024}
        loading='lazy'
        alt={t(`Web de ${c.name}`, `${c.name} website`)}
      />
      <div className='hm-case-body'>
        <h3>{c.name}</h3>
        <p className='hm-case-place'>
          {c.sector}, {c.city}
        </p>
        <dl>
          <div>
            <dt>{copy.before}</dt>
            <dd>{c.before}</dd>
          </div>
          <div>
            <dt>{copy.now}</dt>
            <dd>{c.after}</dd>
          </div>
        </dl>
        {children}
        <a href={withSlash(`${CASES_PATH}/${c.slug}`)} className='hm-link'>
          {copy.see}
          <span className='hm-sr'> {c.name}</span>
        </a>
      </div>
    </article>
  );
}

export default function HomePage() {
  usePageMeta('/');
  const { t, lang } = usePrefs();
  const { services } = useServices();
  const cases = useCases();
  const c = HOME[lang];
  const featured = cases.find((item) => item.slug === 'carper-sonido');
  const others = cases.filter((item) => item !== featured).slice(0, 2);

  return (
    <main className='hm'>
      <section className='hm-hero'>
        <div className='hm-wrap hm-hero-grid'>
          <h1>
            {c.hero.h1[0]} <br />
            {c.hero.h1[1]}
          </h1>
          <p className='hm-lead'>
            {c.hero.lead[0]}
            <strong>{c.hero.lead[1]}</strong>
            {c.hero.lead[2]}
          </p>
          <div className='hm-hero-photo'>
            <img
              // React 18 solo conoce el atributo en minúsculas, y los tipos no.
              {...{ fetchpriority: 'high' }}
              src='/img/home/avatar-1000.webp'
              srcSet='/img/home/avatar-480.webp 480w, /img/home/avatar-1000.webp 1000w'
              sizes='(max-width: 767px) 48vw, 430px'
              width={1362}
              height={1405}
              alt={c.hero.photoAlt}
            />
          </div>
        </div>
        <div className='hm-counter'>
          <div className='hm-wrap'>
            <div className='hm-counter-row'>
              <PhoneLink
                source='HomeHeroNumber'
                className='hm-number'
                label={`${PHONE_DISPLAY}, ${c.hero.callLabel}`}
              >
                {PHONE_DISPLAY}
              </PhoneLink>
              <OpenStatus hours={c.hero.hours} />
              <WhatsAppLink source='HomeHero' className='hm-link'>
                {c.hero.whatsapp}
              </WhatsAppLink>
            </div>
            <CallbackForm />
          </div>
        </div>
      </section>

      <section id='servicios' className='hm-section hm-stone'>
        <div className='hm-wrap'>
          <div className='hm-head'>
            <h2>{c.services.h2}</h2>
            <p>{c.services.intro}</p>
          </div>
          <ul className='hm-says'>
            {services.map((s) => (
              <li key={s.slug}>
                <a href={withSlash(s.href)}>
                  <q>{c.services.says[s.slug]}</q>
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.short}</p>
                    {PRICING[s.slug] ? (
                      <p className='hm-from'>{t(...PRICING[s.slug].from)}</p>
                    ) : null}
                  </div>
                </a>
              </li>
            ))}
            <li>
              <a href={withSlash(SERVICES_PATH)}>
                <q>{c.services.unsure}</q>
                <div>
                  <p className='hm-says-free'>{c.services.unsureCta}</p>
                </div>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className='hm-section'>
        <div className='hm-wrap'>
          <div className='hm-peace'>
            <div>
              <h2>
                {c.peace.h2[0]} <br />
                {c.peace.h2[1]}
              </h2>
              <p className='hm-lead'>{c.peace.intro}</p>
              <a
                href={withSlash(TRANQUILIDAD_DIGITAL_PATH)}
                className='hm-btn'
              >
                {c.peace.cta}
              </a>
            </div>
            <div className='hm-calls'>
              <p id='hm-calls-label'>{c.peace.callsLabel}</p>
              <ul aria-labelledby='hm-calls-label'>
                {c.peace.calls.map((name) => (
                  <li key={name}>
                    <s>{name}</s>
                  </li>
                ))}
              </ul>
              <p className='hm-calls-end'>
                <span>{c.peace.callsEnd}</span>
              </p>
            </div>
          </div>
          <ul className='hm-peace-items'>
            {c.peace.items.map((item) => (
              <li key={item.t}>
                <h3>{item.t}</h3>
                <p>{item.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className='hm-section hm-stone'>
        <div className='hm-wrap'>
          <h2>
            {c.method.h2[0]} <br />
            {c.method.h2[1]}
          </h2>
          <ol className='hm-steps'>
            {c.method.steps.map((step) => (
              <li key={step.t}>
                <h3>{step.t}</h3>
                <p>{step.d}</p>
                <p className='hm-yours'>
                  <span>{c.method.yours}</span>
                  {step.you}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {featured ? (
        <section id='casos' className='hm-section'>
          <div className='hm-wrap'>
            <div className='hm-head'>
              <h2>{c.cases.h2}</h2>
              <a href={withSlash(CASES_PATH)} className='hm-link'>
                {c.cases.all}
              </a>
            </div>
            <div className='hm-cases'>
              <CasePanel c={featured}>
                <div className='hm-search'>
                  <p>{c.cases.tryIt}</p>
                  <ul>
                    {featured.serp?.queries.map((query) => (
                      <li key={query}>
                        <a
                          href={googleSearchUrl(query)}
                          target='_blank'
                          rel='nofollow noopener noreferrer'
                        >
                          <span>{query}</span>
                          <strong>{c.cases.tryCta}</strong>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <small>{c.cases.checked}</small>
                </div>
              </CasePanel>
              {others.map((item) => (
                <CasePanel key={item.slug} c={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className='hm-section hm-stone'>
        <div className='hm-wrap hm-stay'>
          <div>
            <h2>{c.stay.h2}</h2>
            <p className='hm-lead'>{c.stay.intro}</p>
            <figure className='hm-quote'>
              <blockquote lang='es'>
                <p>
                  «Siempre que necesito algo, me atiende al momento. Nunca me he
                  quedado tirada, y eso en este negocio es ORO.»
                </p>
              </blockquote>
              <figcaption>
                <strong>Irene Ibáñez</strong>
                {c.stay.quoteRole}. {c.stay.googleReview}.
              </figcaption>
            </figure>
            <GoogleBadge />
          </div>
          <ReviewVideo label={c.stay.video} role={c.stay.videoRole} />
        </div>
      </section>

      <section className='hm-section'>
        <div className='hm-wrap'>
          <h2>{c.trust.h2}</h2>
          <dl className='hm-trust'>
            {c.trust.items.map((item) => (
              <div key={item.t}>
                <dt>{item.t}</dt>
                <dd>{item.d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id='equipo' className='hm-section hm-stone'>
        <div className='hm-wrap'>
          <div className='hm-head'>
            <h2>{c.team.h2}</h2>
            <div>
              <p>{c.team.intro}</p>
              <a href={withSlash(ABOUT_PATH)} className='hm-link'>
                {c.team.cta}
              </a>
            </div>
          </div>
          <TeamGrid />
        </div>
      </section>

      <section className='hm-section'>
        <div className='hm-wrap hm-faq'>
          <div>
            <h2>{c.faq.h2}</h2>
            <p>{c.faq.intro}</p>
            <PhoneLink source='HomeFaq' className='hm-link'>
              {PHONE_DISPLAY}
            </PhoneLink>
          </div>
          <div>
            {c.faq.items.map((item, i) => (
              <details key={item.q} open={i === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
                {item.link ? (
                  <a href={item.link.href} className='hm-link'>
                    {item.link.label}
                  </a>
                ) : null}
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className='hm-section hm-stone hm-close'>
        <div className='hm-wrap'>
          <h2>{c.close.h2}</h2>
          <div>
            <p className='hm-lead'>{c.close.intro}</p>
            <div className='hm-actions'>
              <a href={withSlash(CONTACT_PATH)} className='hm-btn'>
                {c.close.cta}
              </a>
              <WhatsAppLink
                source='HomeClose'
                className='hm-link'
                message='Hola, quiero que reviséis mi web.'
              >
                {c.hero.whatsapp}
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
