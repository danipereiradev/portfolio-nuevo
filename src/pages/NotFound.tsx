import { useEffect } from 'react';
import { SITE_WEB_LABEL, SITE_WEB_PATH, withSlash } from '../config/contact';
import { PageTop } from '../redesign/PageShell';
import { usePrefs } from '../redesign/prefs';

/**
 * 404 de verdad. Netlify responde HTTP 404 con `404.html` a cualquier URL que
 * no exista, y React pinta aquí el mismo contenido (sin redirigir a la home).
 */
const NotFound = () => {
  const { t } = usePrefs();

  useEffect(() => {
    document.title = 'Página no encontrada | 36web';

    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex, nofollow');

    document.querySelector('link[rel="canonical"]')?.remove();
  }, []);

  return (
    <main className='hm hm-page'>
      <PageTop label='404' title={t('Página no encontrada', 'Page not found')}>
        <p className='hm-lead'>
          {t(
            'Esta URL no existe. Si buscabas diseño web, ve a la página de servicio.',
            'This URL doesn’t exist. If you were looking for web design, go to the service page.',
          )}
        </p>
        <div className='hm-actions'>
          <a href='/' className='hm-btn'>{t('Inicio', 'Home')}</a>
          <a href={withSlash(SITE_WEB_PATH)} className='hm-link'>
            {t(SITE_WEB_LABEL, 'Web design')}
          </a>
        </div>
      </PageTop>
    </main>
  );
};

export default NotFound;
