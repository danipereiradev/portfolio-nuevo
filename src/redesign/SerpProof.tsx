import { usePrefs } from './prefs';

export type Serp = {
  /** Búsquedas reales en las que el cliente sale el primero (en minúsculas, como se escriben) */
  queries: string[];
  /** Dominio que se muestra en el resultado */
  domain: string;
  /** Titular del resultado, como aparece en Google */
  resultTitle: string;
  /** Mes en el que se comprobó la posición, p. ej. 'noviembre 2026' / 'November 2026' */
  checked: [string, string];
};

/** El resultado que sale primero y las búsquedas para comprobarlo en Google. */
export default function SerpProof({ serp, name }: { serp: Serp; name: string }) {
  const { t } = usePrefs();
  return (
    <div className='hm-serp'>
      <div className='hm-serp-first'>
        <p>{t('Google · búsqueda orgánica', 'Google · organic search')}</p>
        <p className='hm-serp-pos'>
          <span className='hm-sr'>{t('Posición', 'Position')} </span>
          <span>Nº1</span>
        </p>
        <p>
          <strong>{serp.resultTitle}</strong>
          <br />
          {serp.domain}
        </p>
      </div>
      <div className='hm-search'>
        <p>
          {t(
            `${name} sale el primero en Google en estas búsquedas:`,
            `${name} ranks first on Google for these searches:`,
          )}
        </p>
        <ul>
          {serp.queries.map((q) => (
            <li key={q}>
              <a
                href={`https://www.google.com/search?q=${encodeURIComponent(q)}`}
                target='_blank'
                rel='nofollow noopener noreferrer'
              >
                <span>{q}</span>
                <strong>{t('Buscar', 'Search')}</strong>
              </a>
            </li>
          ))}
        </ul>
        <small>{t(`Comprobado en ${serp.checked[0]}`, `Checked in ${serp.checked[1]}`)}</small>
      </div>
    </div>
  );
}
