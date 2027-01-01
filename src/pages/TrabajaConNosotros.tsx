import { useMemo } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useJsonLd } from '../hooks/useJsonLd';
import TalentForm from '../components/TalentForm';
import { Facts, PageTop } from '../redesign/PageShell';
import { SpanishOnlyNotice } from '../redesign/prefs';
import { TALENT_PATH } from '../config/contact';

const SITE_URL = 'https://36web.es';

const TrabajaConNosotros = () => {
  usePageMeta(TALENT_PATH);

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Inicio',
              item: `${SITE_URL}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Trabaja con nosotros',
              item: `${SITE_URL}${TALENT_PATH}/`,
            },
          ],
        },
        {
          '@type': 'WebPage',
          name: 'Únete al equipo de 36web',
          url: `${SITE_URL}${TALENT_PATH}/`,
          description:
            '36web amplía equipo en distintas ciudades de España. Candidaturas de diseño, desarrollo, WordPress, ecommerce y marketing digital.',
        },
      ],
    }),
    [],
  );

  useJsonLd('jsonld-trabaja-con-nosotros', jsonLd);

  return (
    <main className='hm hm-page'>
      <PageTop label='Talento · Trabaja con nosotros' title='Únete al equipo de 36web.'>
        <p className='hm-lead'>
          Estamos ampliando 36web en distintas ciudades de España. Buscamos profesionales de diseño, desarrollo, WordPress, ecommerce y marketing digital para colaborar en proyectos reales de clientes.
        </p>
        <div className='hm-actions'>
          <a href='#candidatura' className='hm-btn'>
            Enviar candidatura
          </a>
        </div>
      </PageTop>

      <Facts
        items={[
          { k: 'Buscamos', v: 'Portfolio y autonomía', d: 'Trabajo real que podamos ver' },
          { k: 'Valoramos', v: 'Buena comunicación', d: 'Y trabajar con estándares comunes' },
          { k: 'Cómo es', v: 'Colaboración por proyecto', d: 'No es una oferta de empleo fijo' },
        ]}
      />

      <section id='candidatura' className='hm-section hm-stone'>
        <div className='hm-wrap hm-split'>
          <div>
            <p className='hm-label'>Candidatura</p>
            <h2>Cuéntanos quién eres.</h2>
            <p className='hm-under'>
              Si el perfil encaja, te escribimos para hablar de cómo trabajar juntos. Colaborar en proyectos no implica una oferta de empleo fijo.
            </p>
          </div>
          <div className='hm-panel'>
            <TalentForm />
          </div>
        </div>
      </section>
      <SpanishOnlyNotice />
    </main>
  );
};

export default TrabajaConNosotros;
