import { usePrefs } from './prefs';
import { TEAM } from './team';

/** Fotos del equipo. Con `bios` añade la experiencia de cada persona. */
export default function TeamGrid({ bios = false }: { bios?: boolean }) {
  const { t } = usePrefs();
  return (
    <ul className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
      {TEAM.map((m) => (
        <li key={m.name} className={`rd-card overflow-hidden ${bios ? 'max-sm:col-span-2' : ''}`}>
          <img
            src={m.image}
            alt={m.name}
            width={800}
            height={800}
            loading='lazy'
            decoding='async'
            className='aspect-square w-full object-cover object-top'
          />
          <div className='p-4 md:p-6'>
            <h3 className='text-lg font-extrabold leading-tight md:text-xl'>{m.name}</h3>
            <p className='mt-1 text-sm text-white/60'>{t(m.role[0], m.role[1])}</p>
            {bios ? <p className='mt-4 text-sm leading-relaxed text-white/65'>{t(m.bio[0], m.bio[1])}</p> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
