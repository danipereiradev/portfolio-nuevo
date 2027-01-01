import { PHOTOS, TITLES } from './heroOptions';

// Temporal, solo en la vista previa. Se borra al decidir.
type Props = {
  photo: number;
  title: number;
  onPhoto: (i: number) => void;
  onTitle: (i: number) => void;
};

export default function HeroPicker({ photo, title, onPhoto, onTitle }: Props) {
  const group = (label: string, names: string[], current: number, pick: (i: number) => void) => (
    <div role='group' aria-label={`Elegir ${label.toLowerCase()}`}>
      <span>{label}</span>
      {names.map((name, i) => (
        <button key={name} type='button' aria-pressed={i === current} onClick={() => pick(i)}>
          {name}
        </button>
      ))}
    </div>
  );
  return (
    <div className='hm-picker'>
      {group('Foto', PHOTOS.map((p) => p.name), photo, onPhoto)}
      {group('Titular', TITLES.es.map((t) => t.name), title, onTitle)}
    </div>
  );
}
