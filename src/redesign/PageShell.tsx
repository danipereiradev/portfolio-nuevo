import type { ReactNode } from 'react';
import { CONTACT_PATH, withSlash } from '../config/contact';
import { WhatsAppLink } from '../home/PhoneLink';
import { usePrefs } from './prefs';

type TopProps = {
  /** Enlace para volver al listado. */
  back?: { href: string; label: string };
  label?: ReactNode;
  title: ReactNode;
  slogan?: string;
  children?: ReactNode;
  aside?: ReactNode;
};

/** Portada de las páginas interiores: titular a la izquierda y la explicación al lado. */
export function PageTop({ back, label, title, slogan, children, aside }: TopProps) {
  return (
    <section className='hm-top'>
      <div className='hm-wrap hm-top-grid'>
        <div>
          {back ? (
            <a href={withSlash(back.href)} className='hm-link hm-back'>
              {back.label}
            </a>
          ) : null}
          {label ? <p className='hm-label'>{label}</p> : null}
          <h1>{title}</h1>
          {slogan ? <p className='hm-slogan'><span>{slogan}</span></p> : null}
          {aside ? children : null}
        </div>
        {aside ?? (children ? <div>{children}</div> : null)}
      </div>
    </section>
  );
}

/** Franja de datos bajo la línea negra, como el mostrador de la home. */
export function Facts({ items }: { items: { k: string; v: ReactNode; d?: string }[] }) {
  return (
    <section className='hm-bar'>
      <div className='hm-wrap'>
        <dl className={items.length === 3 ? 'hm-facts hm-cols-3' : 'hm-facts'}>
          {items.map((item) => (
            <div key={item.k}>
              <dt>{item.k}</dt>
              <dd>{item.v}</dd>
              {item.d ? <dd>{item.d}</dd> : null}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ReviewCta({ children }: { children?: ReactNode }) {
  const { t } = usePrefs();
  return (
    <div className='hm-actions'>
      <a href={withSlash(CONTACT_PATH)} className='hm-btn'>
        {t('Pide una revisión gratis', 'Get a free review')}
      </a>
      {children}
    </div>
  );
}

/** Cierre de página: una pregunta y los dos caminos para contestarla. */
export function CloseBand({ text, source }: { text: string; source: string }) {
  const { t } = usePrefs();
  return (
    <section className='hm-section hm-close'>
      <div className='hm-wrap'>
        <h2>{text}</h2>
        <div className='hm-actions'>
          <a href={withSlash(CONTACT_PATH)} className='hm-btn'>
            {t('Cuéntanos', 'Tell us')}
          </a>
          <WhatsAppLink source={source} className='hm-link'>
            WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </section>
  );
}
