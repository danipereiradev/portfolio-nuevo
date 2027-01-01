import { usePageMeta } from '../hooks/usePageMeta';
import {
  ABOUT_PAGE_WHATSAPP_MESSAGE,
  ABOUT_PATH,
  CONTACT_PATH,
  PORTFOLIO_PATH,
  buildWhatsAppUrl,
  withSlash,
} from '../config/contact';
import { GOOGLE_REVIEWS_URL, MALT_PROFILE_URL } from '../data/testimonials';
import { CASES_PATH } from './cases';
import { usePrefs } from './prefs';
import BgDigit from './BgDigit';
import TeamGrid from './TeamGrid';

const AI_DOES: [string, string][] = [
  ['Programar más rápido, con Claude Code.', 'Coding faster, with Claude Code.'],
  ['Preparar borradores y primeras versiones.', 'Preparing drafts and first versions.'],
  ['Las tareas repetitivas que antes se comían horas.', 'The repetitive tasks that used to eat up hours.'],
];

const WE_DO: [string, string][] = [
  ['Entender tu negocio y decidir qué hay que contar.', 'Understanding your business and deciding what to say.'],
  ['El diseño y el visto bueno de cada página.', 'The design and the final say on every page.'],
  ['Comprobar que carga, que se ve bien en el móvil y que te llegan los mensajes.', 'Checking that it loads, looks right on mobile and that messages reach you.'],
  ['Coger el teléfono si algo falla.', 'Picking up the phone if something breaks.'],
];

export default function AboutV2() {
  const { t } = usePrefs();
  usePageMeta(ABOUT_PATH);

  return (
    <main className='rd rd-page'>
      <section className='relative isolate overflow-hidden pt-[var(--site-header-h)]'>
        <BgDigit d='6' side='right' />
        <div className='rd-grid-bg pointer-events-none absolute inset-0' />
        <div className='relative mx-auto grid max-w-[1320px] gap-10 px-5 pb-20 pt-20 md:px-8 lg:grid-cols-[1.3fr_1fr] lg:items-end'>
          <div>
            <p className='rd-eyebrow mb-6'>{t('Quiénes somos', 'About us')}</p>
            <h1 className='rd-h1'>
              {t('DETRÁS DE', 'BEHIND')}
              <br />
              <span className='rd-mark'>{t('TU WEB', 'YOUR SITE')}</span>
              <br />
              <span className='text-[#e1f56e]'>{t('HAY PERSONAS.', 'ARE PEOPLE.')}</span>
            </h1>
          </div>
          <div>
            <p className='text-lg leading-relaxed text-white/65'>
              {t(
                'Somos cuatro personas de diseño y desarrollo. Hablas directamente con quien hace tu web, desde la primera llamada hasta después de publicarla.',
                'We are four people in design and development. You talk directly to whoever builds your website, from the first call until after it goes live.',
              )}
            </p>
            <div className='mt-8 flex flex-wrap gap-3'>
              <a href={withSlash(CONTACT_PATH)} className='rd-btn'>{t('Cuéntanos', 'Tell us')} ↗</a>
              <a
                href={buildWhatsAppUrl(ABOUT_PAGE_WHATSAPP_MESSAGE)}
                target='_blank'
                rel='noopener noreferrer'
                className='rd-btn-ghost'
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className='rd-light'>
        <div className='mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28'>
          <h2 className='rd-h2 mb-12'>
            {t('El', 'The')} <span className='rd-mark'>{t('equipo.', 'team.')}</span>
          </h2>
          <TeamGrid bios />
        </div>
      </section>

      <section id='ia' className='bg-[#101110]'>
        <div className='mx-auto max-w-[1320px] px-5 py-24 md:px-8 md:py-32'>
          <p className='rd-eyebrow mb-5'>{t('Cómo trabajamos', 'How we work')}</p>
          <h2 className='rd-h2 max-w-[18ch]'>
            {t('Sí, usamos IA.', 'Yes, we use AI.')}{' '}
            <span className='text-[#e1f56e]'>{t('Y te lo contamos.', 'And we tell you.')}</span>
          </h2>
          <p className='mt-7 max-w-2xl text-lg text-white/60'>
            {t(
              'Nos ahorra muchas horas, y ese ahorro está en tu precio. Lo que pagas es el criterio, la revisión y que alguien responda.',
              'It saves us many hours, and that saving is in your price. What you pay for is judgement, review and someone who answers.',
            )}
          </p>
          <div className='mt-12 grid gap-4 md:grid-cols-2'>
            {(
              [
                [t('Lo que hace la IA', 'What AI does'), AI_DOES],
                [t('Lo que hacemos nosotros', 'What we do'), WE_DO],
              ] as const
            ).map(([title, items]) => (
              <div key={title} className='rd-card p-7 md:p-9'>
                <h3 className='text-xl font-extrabold uppercase'>{title}</h3>
                <ul className='mt-6 space-y-4 text-white/65'>
                  {items.map(([es, en]) => (
                    <li key={es} className='flex gap-3'>
                      <span className='rd-dot mt-2 shrink-0' aria-hidden='true' />
                      {t(es, en)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='rd-light bg-white'>
        <div className='mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28'>
          <h2 className='rd-h2'>
            {t('No nos creas.', 'Don’t take our word.')}{' '}
            <span className='rd-mark'>{t('Compruébalo.', 'Check it.')}</span>
          </h2>
          <div className='mt-10 flex flex-wrap gap-3'>
            <a href={withSlash(PORTFOLIO_PATH)} className='rd-btn-ghost'>{t('Webs que hemos hecho', 'Websites we’ve built')}</a>
            <a href={withSlash(CASES_PATH)} className='rd-btn-ghost'>{t('Casos de éxito', 'Case studies')}</a>
            <a href={GOOGLE_REVIEWS_URL} target='_blank' rel='noopener noreferrer' className='rd-btn-ghost'>
              {t('Reseñas en Google', 'Google reviews')} ↗
            </a>
            <a href={MALT_PROFILE_URL} target='_blank' rel='noopener noreferrer' className='rd-btn-ghost'>
              {t('Perfil de Dani en Malt', 'Dani’s Malt profile')} ↗
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
