import type { Lang } from '../redesign/prefs';

// Temporal: fotos y titulares para que Dani elija en la vista previa.
// Lo primero de cada lista es lo que sale por defecto. Se borra al decidir.

type Title = {
  name: string;
  h1: [string, string];
  /** Entradilla propia; sin ella, la de siempre */
  lead?: [string, string, string];
};

export const TITLES: Record<Lang, Title[]> = {
  es: [
    {
      name: 'A',
      h1: ['Diseño web y marketing digital.', 'Compruébalo en Google.'],
      lead: [
        'Busca «alquilar sonido en Vigo»: el primero es cliente nuestro. Te hacemos la web, ',
        'te ponemos en Google y en la IA',
        ' y te llevamos las redes, desde Torrejón de Ardoz.',
      ],
    },
    { name: 'B', h1: ['Diseño web y marketing digital.', 'Para que te\u00a0llamen\u00a0a\u00a0ti.'] },
    { name: 'C', h1: ['Diseño web y marketing digital.', '9\u00a0clientes de\u00a010 se\u00a0quedan.'] },
  ],
  en: [
    {
      name: 'A',
      h1: ['Web design and digital marketing.', 'Check it on Google.'],
      lead: [
        'Search “alquilar sonido en Vigo”: the first result is our client. We build your website, ',
        'put you on Google and in AI answers',
        ' and run your social media, from Torrejón de Ardoz.',
      ],
    },
    { name: 'B', h1: ['Web design and digital marketing.', 'So they call you.'] },
    { name: 'C', h1: ['Web design and digital marketing.', '9 out of 10 clients stay.'] },
  ],
};

type Photo = {
  name: string;
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  className?: string;
  alt: Record<Lang, string>;
};

const webp = (file: string) => ({
  src: `/img/home/${file}-1000.webp`,
  srcSet: `/img/home/${file}-480.webp 480w, /img/home/${file}-1000.webp 1000w`,
});

export const PHOTOS: Photo[] = [
  {
    name: '1',
    ...webp('portatil'),
    width: 1630,
    height: 1998,
    alt: {
      es: 'Una mujer enseña en su portátil la tienda online de Camisetas Ahora, hecha por 36web',
      en: 'A woman shows the Camisetas Ahora online shop, built by 36web, on her laptop',
    },
  },
  {
    name: '2',
    ...webp('tienda'),
    width: 1775,
    height: 1453,
    className: 'is-wide',
    alt: {
      es: 'Una mujer prepara los pedidos de su tienda online con el portátil',
      en: 'A woman prepares orders from her online shop on her laptop',
    },
  },
  {
    name: '3',
    ...webp('movil'),
    width: 1040,
    height: 1156,
    alt: {
      es: 'Una mujer con sombrero rojo sonríe mirando el móvil',
      en: 'A woman in a red hat smiles at her phone',
    },
  },
  {
    name: '4',
    src: '/img/home/simbolo.svg',
    width: 240,
    height: 240,
    alt: { es: 'Símbolo de 36web', en: '36web symbol' },
  },
];
