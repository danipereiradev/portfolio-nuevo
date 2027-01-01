import type { Lang } from '../redesign/prefs';

// Temporal: fotos para que Dani elija en la vista previa. La primera es la que
// sale por defecto. Se borra al decidir.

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
    ...webp('avatar'),
    width: 1362,
    height: 1405,
    alt: {
      es: 'Una mujer con gafas se lleva las manos a la cara, sorprendida',
      en: 'A woman in glasses holds her face in surprise',
    },
  },
  {
    name: '2',
    ...webp('disenadora'),
    width: 1455,
    height: 955,
    className: 'is-wide',
    alt: {
      es: 'Una diseñadora web trabaja en la tienda online de Camisetas Ahora',
      en: 'A web designer works on the Camisetas Ahora online shop',
    },
  },
  {
    name: '3',
    ...webp('cascos'),
    width: 1035,
    height: 822,
    className: 'is-wide',
    alt: {
      es: 'Una desarrolladora con cascos escribe código en su portátil',
      en: 'A developer wearing headphones writes code on her laptop',
    },
  },
  {
    name: '4',
    ...webp('developer'),
    width: 1348,
    height: 968,
    className: 'is-wide',
    alt: {
      es: 'Un desarrollador web trabaja con su portátil',
      en: 'A web developer works on his laptop',
    },
  },
];
