import { PHOTOS } from './heroOptions';

// Temporal, solo en la vista previa. Se borra al decidir.
export default function HeroPicker({
  photo,
  onPhoto,
}: {
  photo: number;
  onPhoto: (i: number) => void;
}) {
  return (
    <div className='hm-picker' role='group' aria-label='Elegir foto'>
      <span>Foto</span>
      {PHOTOS.map((p, i) => (
        <button key={p.name} type='button' aria-pressed={i === photo} onClick={() => onPhoto(i)}>
          {p.name}
        </button>
      ))}
    </div>
  );
}
