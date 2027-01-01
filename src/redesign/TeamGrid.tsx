import { usePrefs } from './prefs';
import { TEAM } from './team';

/** Fotos del equipo, en blanco y negro. Con `bios` añade la experiencia de cada persona. */
export default function TeamGrid({ bios = false }: { bios?: boolean }) {
  const { t } = usePrefs();
  return (
    <ul className={bios ? 'hm-team hm-team-bios' : 'hm-team'}>
      {TEAM.map((m) => (
        <li key={m.name}>
          <img src={m.image} alt={m.name} width={800} height={1000} loading='lazy' decoding='async' />
          <h3>{m.name}</h3>
          <p>{t(...m.role)}</p>
          {bios ? <p>{t(...m.bio)}</p> : null}
        </li>
      ))}
    </ul>
  );
}
