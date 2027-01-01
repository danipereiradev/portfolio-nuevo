// Personas que salen en la portada y en /quienes-somos.

export type Member = {
  name: string;
  image: string;
  role: [string, string];
  bio: [string, string];
};

export const TEAM: Member[] = [
  {
    name: 'Dani Pereira',
    image: '/img/team/dani.webp',
    role: ['Desarrollo web', 'Web development'],
    bio: [
      'Más de 12 años desarrollando y posicionando páginas web. Máster en marketing digital. Ha trabajado para grandes empresas de banca y retail.',
      'Over 12 years building websites and getting them found. Master’s in digital marketing. Has worked for large banking and retail companies.',
    ],
  },
  {
    name: 'Cristina Recio',
    image: '/img/team/cristina.jpg',
    role: ['Diseño y branding', 'Design and branding'],
    bio: [
      'Más de 10 años en diseño gráfico, dirección de arte y branding. Une estrategia y sensibilidad visual.',
      'Over 10 years in graphic design, art direction and branding. Brings strategy and visual sense together.',
    ],
  },
  {
    name: 'Sergio Cerdá',
    image: '/img/team/sergi.webp',
    role: ['Desarrollo de apps', 'App development'],
    bio: [
      'Más de 5 años desarrollando software, aplicaciones web y móviles. Convierte ideas en herramientas que funcionan de verdad.',
      'Over 5 years building software, web and mobile apps. Turns ideas into tools that really work.',
    ],
  },
  {
    name: 'Karen Montero',
    image: '/img/team/karen.webp',
    role: ['WordPress y UX/UI', 'WordPress and UX/UI'],
    bio: [
      'Especializada en diseño y desarrollo web con WordPress, con especial atención a que la web sea fácil de usar.',
      'Specialises in WordPress design and development, with a focus on making websites easy to use.',
    ],
  },
];

export const TEAM_INTRO: [string, string] = [
  'Tu web la hacemos nosotros y respondemos nosotros. Usamos IA para ir más rápido; lo que se publica lo decidimos y lo revisamos las personas que ves aquí.',
  'We build your website and we stand behind it. We use AI to work faster; what goes live is decided and reviewed by the people you see here.',
];
