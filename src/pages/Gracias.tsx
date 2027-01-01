import { usePageMeta } from '../hooks/usePageMeta';
import { FORM_THANKS_PATH, buildWhatsAppUrl, withSlash } from '../config/contact';
import { BLOG_PATH } from '../blog/posts';
import { CASES_PATH } from '../redesign/cases';
import { PageTop } from '../redesign/PageShell';
import { usePrefs } from '../redesign/prefs';

const Gracias = () => {
  usePageMeta(FORM_THANKS_PATH);
  const { t } = usePrefs();

  return (
    <main className='hm hm-page'>
      <PageTop
        label={t('Mensaje recibido', 'Message received')}
        title={t('¡Gracias! Ya lo tenemos.', 'Thank you! We’ve got it.')}
      >
        <p className='hm-lead'>
          {t('Hemos recibido tu mensaje. Te escribimos o te llamamos en breve para hablar de tu proyecto.', 'We’ve received your message. We’ll write or call you shortly to talk about your project.')}
        </p>
        <div className='hm-actions'>
          <a href='/' className='hm-btn'>{t('Volver al inicio', 'Back to home')}</a>
          <a href={buildWhatsAppUrl('Hola, acabo de enviaros el formulario de la web.')} target='_blank' rel='noopener noreferrer' className='hm-link'>
            {t('Escríbenos por WhatsApp', 'Message us on WhatsApp')}
          </a>
        </div>
      </PageTop>
      <section className='hm-bar hm-section'>
        <div className='hm-wrap'>
          <p className='hm-label'>{t('Mientras tanto', 'In the meantime')}</p>
          <ul className='hm-names'>
            {[
              [CASES_PATH, t('Mira nuestros casos de éxito', 'See our case studies')],
              ['/portfolio', t('Recorre el portfolio', 'Browse the portfolio')],
              [BLOG_PATH, t('Lee el 36Blog', 'Read the 36Blog')],
            ].map(([href, label]) => (
              <li key={href}>
                <a href={withSlash(href)}>
                  <p className='hm-name'>{label}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};

export default Gracias;
