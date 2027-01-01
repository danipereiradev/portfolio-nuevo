import { usePageMeta } from '../hooks/usePageMeta';
import { ABOUT_PATH, CONTACT_PATH, PORTFOLIO_PATH, withSlash } from '../config/contact';
import { GOOGLE_REVIEWS_URL, MALT_PROFILE_URL } from '../data/testimonials';
import { WhatsAppLink } from '../home/PhoneLink';
import { CASES_PATH } from './cases';
import { usePrefs } from './prefs';
import { CloseBand, PageTop } from './PageShell';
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

const PROOF: { href: string; label: [string, string]; external?: boolean }[] = [
  { href: withSlash(PORTFOLIO_PATH), label: ['Webs que hemos hecho', 'Websites we’ve built'] },
  { href: withSlash(CASES_PATH), label: ['Casos de éxito', 'Case studies'] },
  { href: GOOGLE_REVIEWS_URL, label: ['Reseñas en Google', 'Google reviews'], external: true },
  { href: MALT_PROFILE_URL, label: ['Perfil de Dani en Malt', 'Dani’s Malt profile'], external: true },
];

export default function AboutV2() {
  const { t } = usePrefs();
  usePageMeta(ABOUT_PATH);

  return (
    <main className='hm hm-page'>
      <PageTop
        label={t('Quiénes somos', 'About us')}
        title={t('Detrás de tu web hay personas.', 'Behind your website there are people.')}
      >
        <p className='hm-lead'>
          {t(
            'Somos cuatro personas de diseño y desarrollo. Hablas directamente con quien hace tu web, desde la primera llamada hasta después de publicarla.',
            'We are four people in design and development. You talk directly to whoever builds your website, from the first call until after it goes live.',
          )}
        </p>
        <div className='hm-actions'>
          <a href={withSlash(CONTACT_PATH)} className='hm-btn'>
            {t('Cuéntanos', 'Tell us')}
          </a>
          <WhatsAppLink source='About' className='hm-link'>
            WhatsApp
          </WhatsAppLink>
        </div>
      </PageTop>

      <section className='hm-bar hm-section'>
        <div className='hm-wrap'>
          <h2 className='hm-sr'>{t('El equipo', 'The team')}</h2>
          <TeamGrid bios />
        </div>
      </section>

      <section id='ia' className='hm-section hm-stone'>
        <div className='hm-wrap'>
          <div className='hm-split'>
            <h2>{t('Sí, usamos IA. Y\u00a0te lo contamos.', 'Yes, we use AI. And we tell you.')}</h2>
            <p className='hm-big'>
              {t(
                'Nos ahorra muchas horas, y ese ahorro está en tu precio. Lo que pagas es el criterio, la revisión y que alguien responda.',
                'It saves us many hours, and that saving is in your price. What you pay for is judgement, review and someone who answers.',
              )}
            </p>
          </div>
          <div className='hm-change hm-duo'>
            {(
              [
                [t('Lo que hace la IA', 'What AI does'), AI_DOES],
                [t('Lo que hacemos nosotros', 'What we do'), WE_DO],
              ] as const
            ).map(([title, items]) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>
                  {items.map(([es, en]) => (
                    <li key={es}>{t(es, en)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='hm-section'>
        <div className='hm-wrap hm-split'>
          <h2>{t('No nos creas. Compruébalo.', 'Don’t take our word. Check it.')}</h2>
          <ul className='hm-lines'>
            {PROOF.map((l) => (
              <li key={l.href}>
                <a href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {t(...l.label)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className='hm-stone'>
        <CloseBand source='About' text={t('¿Hablamos de tu web?', 'Shall we talk about your website?')} />
      </div>
    </main>
  );
}
