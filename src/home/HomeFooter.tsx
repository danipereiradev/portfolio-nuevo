import { usePrefs } from '../redesign/prefs';
import { useServices } from '../redesign/i18n/content';
import { CASES_PATH } from '../redesign/cases';
import { BLOG_PATH } from '../blog/posts';
import {
  ABOUT_PATH,
  CONTACT_EMAIL,
  CONTACT_PATH,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PORTFOLIO_PATH,
  TALENT_PATH,
  withSlash,
} from '../config/contact';
import { OPEN_CONSENT_EVENT } from '../utils/measurementConsent';
import { PhoneLink, WhatsAppLink } from './PhoneLink';
import { HOME } from './content';

const COMPANY = [
  { href: ABOUT_PATH, label: ['Quiénes somos', 'About us'] },
  { href: CASES_PATH, label: ['Casos de éxito', 'Case studies'] },
  { href: PORTFOLIO_PATH, label: ['Portfolio', 'Portfolio'] },
  { href: BLOG_PATH, label: ['36Blog', '36Blog'] },
  { href: TALENT_PATH, label: ['Trabaja con nosotros', 'Careers'] },
  { href: CONTACT_PATH, label: ['Contacto', 'Contact'] },
];

const LEGAL = [
  { href: '/politica-de-privacidad/', label: ['Privacidad', 'Privacy'] },
  { href: '/terminos-y-condiciones/', label: ['Términos', 'Terms'] },
  { href: '/politica-de-cookies/', label: ['Cookies', 'Cookies'] },
  { href: '/aviso-legal/', label: ['Aviso legal', 'Legal notice'] },
];

export default function HomeFooter() {
  const { t, lang } = usePrefs();
  const { services, extra } = useServices();
  return (
    <footer className='hm hm-footer'>
      <div className='hm-wrap'>
        <div className='hm-footer-top'>
          <h2>{t('¿Tienes un proyecto en mente?', 'Got a project in mind?')}</h2>
          <address>
            <PhoneLink source='HomeFooter' className='hm-footer-phone'>
              {PHONE_DISPLAY}
            </PhoneLink>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <WhatsAppLink source='HomeFooter'>WhatsApp</WhatsAppLink>
            <a href={INSTAGRAM_URL} target='_blank' rel='noopener noreferrer'>
              Instagram
            </a>
          </address>
        </div>

        <div className='hm-footer-links'>
          <ul>
            {[...services, ...extra].map((s) => (
              <li key={s.slug}>
                <a href={withSlash(s.href)}>{s.name}</a>
              </li>
            ))}
          </ul>
          <ul>
            {COMPANY.map((l) => (
              <li key={l.href}>
                <a href={withSlash(l.href)}>{t(l.label[0], l.label[1])}</a>
              </li>
            ))}
          </ul>
          <div>
            <p>
              {t(
                'Torrejón de Ardoz, Madrid. En remoto para toda España.',
                'Torrejón de Ardoz, Madrid. Remote for all of Spain.',
              )}
            </p>
            <p>{HOME[lang].hero.hours}</p>
          </div>
        </div>

        <div className='hm-footer-legal'>
          <p suppressHydrationWarning>© {new Date().getFullYear()} 36web</p>
          <ul>
            {LEGAL.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{t(l.label[0], l.label[1])}</a>
              </li>
            ))}
            <li>
              <button
                type='button'
                onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
              >
                {t('Configurar cookies', 'Cookie settings')}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
