import { usePrefs } from './prefs';
import { PRICING } from './pricing';

export default function PricingSection({ slug }: { slug: string }) {
  const { t } = usePrefs();
  const pricing = PRICING[slug];
  if (!pricing) return null;
  return (
    <section id='precios' className='rd-light scroll-mt-28 bg-white'>
      <div className='mx-auto max-w-[1320px] px-5 py-20 md:px-8'>
        <p className='rd-eyebrow mb-5'>{t('Precios', 'Prices')}</p>
        <h2 className='rd-h2 !text-[clamp(1.9rem,4vw,3.4rem)]'>
          {t('Cuánto', 'What it')} <span className='rd-mark'>{t('cuesta.', 'costs.')}</span>
        </h2>
        <ul className='mt-10 divide-y divide-white/10 border-y border-white/10'>
          {pricing.rows.map((r) => (
            <li
              key={r.name[0]}
              className='grid gap-x-8 gap-y-2 py-7 md:grid-cols-[1.1fr_1.5fr_1fr_auto] md:items-center'
            >
              <h3 className='text-xl font-extrabold'>{t(r.name[0], r.name[1])}</h3>
              <p className='text-white/60'>{t(r.detail[0], r.detail[1])}</p>
              <p className='text-sm text-white/60'>{t(r.effort[0], r.effort[1])}</p>
              <p className='text-2xl font-black md:min-w-[11rem] md:text-right'>{t(r.price[0], r.price[1])}</p>
            </li>
          ))}
        </ul>
        <p className='mt-6 max-w-3xl text-sm leading-relaxed text-white/60'>{t(pricing.note[0], pricing.note[1])}</p>
      </div>
    </section>
  );
}
