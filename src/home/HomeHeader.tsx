import { useEffect, useRef, useState } from 'react';
import { usePrefs } from '../redesign/prefs';
import { useServices } from '../redesign/i18n/content';
import { SERVICES_PATH } from '../redesign/services';
import { CASES_PATH } from '../redesign/cases';
import { BLOG_PATH } from '../blog/posts';
import { CONTACT_PATH, PHONE_DISPLAY, withSlash } from '../config/contact';
import { PhoneLink } from './PhoneLink';

const Logo36 = ({ className = 'h-10 w-10' }: { className?: string }) => (
  <svg viewBox='0 0 512 512' aria-hidden='true' className={`${className} shrink-0 rounded-lg`}>
    <rect width='512' height='512' fill='#000' />
    <path d='M165 150 L367 239 L367 287 L165 377 L165 321 L304 263 L165 205 Z' fill='#e1f56e' />
  </svg>
);

export default function HomeHeader() {
  const { t, lang, setLang } = usePrefs();
  const { services, extra } = useServices();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<number>();

  const allServices = [...services, ...extra];
  const nav = [
    { href: CASES_PATH, label: t('Casos de éxito', 'Case studies') },
    { href: BLOG_PATH, label: '36Blog' },
  ];

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Al girar la tableta se pasa a la cabecera de escritorio, sin botón de
  // cerrar: si el menú siguiera abierto, la página no podría bajar.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (wide.matches) setMenuOpen(false);
    };
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!menuOpen && !servicesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuOpen(false);
      setServicesOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen, servicesOpen]);

  const enter = () => {
    window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 160);
  };

  const langButton = (
    <button
      type='button'
      className='hm-navlink hm-lang'
      onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
    >
      {lang === 'en' ? 'Español' : 'English'}
    </button>
  );

  return (
    <header className='hm hm-header'>
      <div className='hm-wrap hm-header-row'>
        <a href='/' className='hm-brand' aria-label={t('36web, inicio', '36web, home')}>
          <Logo36 className='hm-logo' />
          <span>
            36WEB<b>.</b>
          </span>
        </a>

        <nav className='hm-nav' aria-label={t('Principal', 'Main')}>
          <div onMouseEnter={enter} onMouseLeave={leave} className='hm-services-nav'>
            <button
              type='button'
              className='hm-navlink'
              aria-expanded={servicesOpen}
              // Con ratón ya lo ha abierto el hover; el teclado (detail 0) alterna.
              onClick={(e) => setServicesOpen((v) => e.detail > 0 || !v)}
            >
              {t('Servicios', 'Services')}
            </button>
            <div className={servicesOpen ? 'hm-drop is-open' : 'hm-drop'}>
              <ul>
                {allServices.map((s) => (
                  <li key={s.slug}>
                    <a href={withSlash(s.href)}>{s.name}</a>
                  </li>
                ))}
                <li>
                  <a href={withSlash(SERVICES_PATH)}>{t('Todos los servicios', 'All services')}</a>
                </li>
              </ul>
            </div>
          </div>
          {nav.map((l) => (
            <a key={l.href} href={withSlash(l.href)} className='hm-navlink'>
              {l.label}
            </a>
          ))}
          {langButton}
        </nav>

        <div className='hm-header-actions'>
          <PhoneLink source='HomeHeader' className='hm-header-phone'>
            <span className='hm-only-wide'>{PHONE_DISPLAY}</span>
            <span className='hm-only-narrow'>{t('Llamar', 'Call')}</span>
          </PhoneLink>
          <a href={withSlash(CONTACT_PATH)} className='hm-btn hm-btn-small hm-only-wide'>
            {t('Cuéntanos', 'Tell us')}
          </a>
          <button
            type='button'
            className='hm-menu-toggle'
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? t('Cerrar', 'Close') : t('Menú', 'Menu')}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className='hm-menu'>
          {[
            ...nav,
            { href: CONTACT_PATH, label: t('Contacto', 'Contact') },
          ].map((l) => (
            <a key={l.href} href={withSlash(l.href)} className='hm-menu-main'>
              {l.label}
            </a>
          ))}
          <p>{t('Servicios', 'Services')}</p>
          <ul>
            {allServices.map((s) => (
              <li key={s.slug}>
                <a href={withSlash(s.href)}>{s.name}</a>
              </li>
            ))}
          </ul>
          {langButton}
        </div>
      ) : null}
    </header>
  );
}
