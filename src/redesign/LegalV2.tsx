import LegalPages, { LegalPageId } from '../components/LegalPages';
import { usePageMeta } from '../hooks/usePageMeta';
import { CONTACT_EMAIL, CONTACT_PATH, withSlash } from '../config/contact';
import { SpanishOnlyNotice, usePrefs } from './prefs';
import { PageTop } from './PageShell';

const DOCS_EN: Record<string, { label: string; title: [string, string] }> = {
  privacy: { label: 'Privacy policy', title: ['Privacy', 'policy.'] },
  terms: { label: 'Terms and conditions', title: ['Terms and', 'conditions.'] },
  cookies: { label: 'Cookie policy', title: ['Cookie', 'policy.'] },
  legal: { label: 'Legal notice', title: ['Legal', 'notice.'] },
};

const DOCS: { id: LegalPageId; href: string; label: string; title: [string, string] }[] = [
  { id: 'privacy', href: '/politica-de-privacidad/', label: 'Política de privacidad', title: ['Política de', 'privacidad.'] },
  { id: 'terms', href: '/terminos-y-condiciones/', label: 'Términos y condiciones', title: ['Términos y', 'condiciones.'] },
  { id: 'cookies', href: '/politica-de-cookies/', label: 'Política de cookies', title: ['Política de', 'cookies.'] },
  { id: 'legal', href: '/aviso-legal/', label: 'Aviso legal', title: ['Aviso', 'legal.'] },
];

export default function LegalV2({ page, path }: { page: LegalPageId; path: string }) {
  usePageMeta(path);
  const { t, lang } = usePrefs();
  const L = (d: (typeof DOCS)[number]) => (lang === 'en' ? { ...d, ...DOCS_EN[d.id] } : d);
  const doc = L(DOCS.find((d) => d.id === page) ?? DOCS[0]);

  return (
    <main className='hm hm-page'>
      <PageTop label={`Legal · ${doc.label}`} title={doc.title.join(' ')}>
        <p className='hm-lead'>
          {t('Lo importante, claro y sin letra pequeña. Si tienes cualquier duda sobre este texto, escríbenos a', 'The essentials, clearly and without small print. If you have any questions about this text, write to us at')}{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className='hm-inline'>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </PageTop>

      <section className='hm-bar hm-section'>
        <div className='hm-wrap hm-legal-grid'>
          <aside>
            <p className='hm-label'>{t('Documentos', 'Documents')}</p>
            <ul>
              {DOCS.map(L).map((d) => (
                <li key={d.id}>
                  <a href={d.href} aria-current={d.id === page ? 'page' : undefined}>
                    {d.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={withSlash(CONTACT_PATH)} className='hm-btn'>
              {t('Contactar', 'Contact us')}
            </a>
          </aside>
          <article className='hm-prose hm-legal'>
            <LegalPages page={page} bare />
          </article>
        </div>
      </section>
      <SpanishOnlyNotice message='The full legal text is available in Spanish only.' />
    </main>
  );
}
