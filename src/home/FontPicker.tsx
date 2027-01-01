import { useEffect, useState } from 'react';

// Temporal: compara letras en la vista previa. Se borra cuando Dani elija.
// Se puede enlazar una opción con ?letra=archivo.
const OPTIONS = [
  { id: 'rotulo', label: 'Special Gothic' },
  { id: 'archivo', label: 'Archivo' },
  { id: 'gabarito', label: 'Gabarito' },
  { id: 'inter', label: 'Inter' },
];

const fromUrl = () => {
  const id = new URLSearchParams(window.location.search).get('letra');
  return OPTIONS.some((o) => o.id === id) ? (id as string) : OPTIONS[0].id;
};

export default function FontPicker() {
  const [font, setFont] = useState(fromUrl);

  useEffect(() => {
    // setAttribute y no dataset: PurgeCSS busca «data-letra» en el código.
    document.documentElement.setAttribute('data-letra', font);
    return () => {
      document.documentElement.removeAttribute('data-letra');
    };
  }, [font]);

  return (
    <div className='hm-letras' role='group' aria-label='Probar tipografías'>
      <span>Letra</span>
      {OPTIONS.map((o, i) => (
        <button
          key={o.id}
          type='button'
          title={o.label}
          aria-label={o.label}
          aria-pressed={font === o.id}
          onClick={() => setFont(o.id)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}
