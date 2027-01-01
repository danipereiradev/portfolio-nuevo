import { usePrefs } from './prefs';
import { PRICING } from './pricing';

export default function PricingSection({ slug }: { slug: string }) {
  const { t } = usePrefs();
  const pricing = PRICING[slug];
  if (!pricing) return null;
  return (
    <section id='precios' className='hm-section'>
      <div className='hm-wrap'>
        <h2>{t('Cuánto cuesta', 'What it costs')}</h2>
        <ul className='hm-prices'>
          {pricing.rows.map((r) => (
            <li key={r.name[0]}>
              <h3>{t(...r.name)}</h3>
              <div>
                <p>{t(...r.detail)}</p>
                <p>{t(...r.effort)}</p>
              </div>
              <p className='hm-price'>{t(...r.price)}</p>
            </li>
          ))}
        </ul>
        <p className='hm-prices-note'>{t(...pricing.note)}</p>
      </div>
    </section>
  );
}
