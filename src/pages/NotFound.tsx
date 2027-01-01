import { useEffect } from 'react';
import { SITE_WEB_LABEL, SITE_WEB_PATH, withSlash } from '../config/contact';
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
    <main className='rd rd-page'>
      <section className='relative overflow-hidden pt-[var(--site-header-h)]'>
        <div className='rd-grid-bg pointer-events-none absolute inset-0' />
        <div className='relative mx-auto flex min-h-[calc(80svh-var(--site-header-h))] max-w-[1320px] flex-col justify-center px-5 py-20 md:px-8'>
          <p className='rd-eyebrow mb-6'>404</p>
          <h1 className='rd-h1 rd-h1-seo'>
            {t('Página', 'Page')}{' '}
            <span className='rd-mark'>{t('no encontrada', 'not found')}</span>
          </h1>
          <p className='mt-8 max-w-xl text-lg leading-relaxed text-white/65'>
            {t(
              'Esta URL no existe. Si buscabas diseño web, ve a la página de servicio.',
              'This URL doesn’t exist. If you were looking for web design, go to the service page.',
            )}
          </p>
          <div className='mt-9 flex flex-wrap gap-3'>
            <a href='/' className='rd-btn'>{t('Inicio', 'Home')}</a>
            <a href={withSlash(SITE_WEB_PATH)} className='rd-btn-ghost'>
              {t(SITE_WEB_LABEL, 'Web design')}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NotFound;
