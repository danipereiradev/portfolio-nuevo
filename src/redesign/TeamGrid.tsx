import { usePrefs } from './prefs';
import { TEAM } from './team';

/** Fotos del equipo, en blanco y negro. Con `bios` añade la experiencia de cada persona. */
export default function TeamGrid({ bios = false }: { bios?: boolean }) {
  const { t } = usePrefs();
  return (
    <ul className={bios ? 'hm-team hm-team-bios' : 'hm-team'}>
      {TEAM.map((m, i) => (
        <li key={m.name}>
          <img
            src={m.image}
            srcSet={`${m.image.replace(/\.\w+$/, '-480.webp')} 480w, ${m.image} 800w`}
            sizes={bios ? '(max-width: 479px) 92vw, (max-width: 1023px) 46vw, 300px' : '(max-width: 1023px) 46vw, 300px'}
            alt={m.name}
            width={800}
            height={1000}
            loading={bios && i === 0 ? 'eager' : 'lazy'}
            decoding='async'
          />
          <h3>{m.name}</h3>
          <p>{t(...m.role)}</p>
          {bios ? <p>{t(...m.bio)}</p> : null}
        </li>
      ))}
    </ul>
  );
}
