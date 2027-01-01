// Textos de la home. El HTML del build sale de los mismos componentes, así que
// Google lee lo que hay aquí. Regla: nada que no podamos demostrar.

import type { Lang } from '../redesign/prefs';

type Item = { t: string; d: string };

type HomeContent = {
  hero: {
    /** Dos frases; la primera lleva la búsqueda principal */
    h1: [string, string];
    /** La parte del medio va en negrita */
    lead: [string, string, string];
    whatsapp: string;
    photoAlt: string;
    callLabel: string;
    hours: string;
    callback: {
      label: string;
      placeholder: string;
      button: string;
      sending: string;
      consent: string;
      privacy: string;
      problems: Record<'phone' | 'consent' | 'send', string>;
    };
  };
  services: {
    h2: string;
    intro: string;
    /** Lo que dice el cliente antes de saber cómo se llama el servicio */
    says: Record<string, string>;
    unsure: string;
    unsureCta: string;
  };
  peace: {
    h2: [string, string];
    intro: string;
    cta: string;
    callsLabel: string;
    calls: string[];
    callsEnd: string;
    items: Item[];
  };
  method: {
    h2: [string, string];
    yours: string;
    steps: (Item & { you: string })[];
  };
  cases: {
    h2: string;
    all: string;
    see: string;
    before: string;
    now: string;
    tryIt: string;
    tryCta: string;
    checked: string;
  };
  stay: {
    h2: string;
    intro: string;
    quoteRole: string;
    googleReview: string;
    video: string;
    videoRole: string;
  };
  trust: { h2: string; items: Item[] };
  team: { h2: string; intro: string; cta: string };
  faq: {
    h2: string;
    intro: string;
    items: { q: string; a: string; link?: { href: string; label: string } }[];
  };
  close: { h2: string; intro: string; cta: string };
};

export const PRICE_POST_PATH = '/blog/cuanto-cuesta-una-pagina-web-profesional/';

export const HOME: Record<Lang, HomeContent> = {
  es: {
    hero: {
      // Con espacios duros para que «a ti» no se quede solo en otra línea.
      h1: ['Diseño web y marketing digital.', 'Para que te\u00a0llamen\u00a0a\u00a0ti.'],
      lead: [
        'Te hacemos la web, ',
        'te ponemos en Google y en la IA',
        ' y te llevamos las redes. Desde Torrejón de Ardoz, para negocios de toda España.',
      ],
      whatsapp: 'Escríbenos por WhatsApp',
      photoAlt: 'Una mujer con gafas se lleva las manos a la cara, sorprendida',
      callLabel: 'Llama a 36web',
      hours: 'De lunes a viernes, de 9 a 18 h. Sábados, de\u00a09\u00a0a\u00a014\u00a0h.',
      callback: {
        label: '¿Prefieres que te llamemos?',
        placeholder: 'Tu teléfono',
        button: 'Llamadme',
        sending: 'Enviando…',
        consent: 'Acepto la',
        privacy: 'política de privacidad',
        problems: {
          phone: 'Escribe un teléfono de 9 cifras o más.',
          consent: 'Marca la casilla de privacidad para que podamos llamarte.',
          send: 'No se ha podido enviar. Llámanos o escríbenos por WhatsApp.',
        },
      },
    },
    services: {
      h2: 'Un solo equipo para tu web, Google y tus redes',
      intro:
        'Busca la frase que dirías tú y mira cómo lo arreglamos.',
      says: {
        'diseno-web': 'Mi web da vergüenza. O directamente no tengo.',
        ecommerce: 'Quiero vender por internet sin estar pendiente todo el día.',
        seo: 'Busco lo que hago en Google y salen los demás.',
        sem: 'Necesito clientes ya, no dentro de seis meses.',
        geo: 'Mis clientes le preguntan a ChatGPT.',
        'redes-sociales': 'No me da la vida para el Instagram.',
        'tranquilidad-digital': 'Pago cosas de internet que ni sé lo que son.',
      },
      unsure: 'No sé ni por dónde empezar.',
      unsureCta: 'Te lo decimos gratis',
    },
    peace: {
      h2: ['Tú a lo tuyo.', 'Nosotros, a lo digital.'],
      intro:
        'Con Tranquilidad digital hablamos nosotros con todos los que tocan tu web. Tú tienes un teléfono, el nuestro.',
      cta: 'Cómo funciona Tranquilidad digital',
      callsLabel: 'Gente a la que dejas de llamar',
      calls: [
        'El del hosting',
        'El del dominio',
        'El programador',
        'El de la factura',
      ],
      callsEnd: 'Llamas a 36web',
      items: [
        {
          t: 'Un solo interlocutor',
          d: 'Hablamos nosotros con proveedores y plataformas.',
        },
        {
          t: 'Revisamos antes de pagar',
          d: 'Miramos tus presupuestos y facturas con criterio técnico.',
        },
        {
          t: 'Copias y seguridad',
          d: 'Tu web vigilada, actualizada y con copias al día.',
        },
        {
          t: 'Decides tú',
          d: 'Te lo explicamos claro y tú das el visto bueno.',
        },
      ],
    },
    method: {
      h2: ['Qué hacemos nosotros', 'y qué te toca a ti'],
      yours: 'De tu parte',
      steps: [
        {
          t: 'Escuchamos',
          d: 'Hablamos de tu negocio, de tus clientes y de lo que necesitas de verdad.',
          you: 'Media hora de llamada.',
        },
        {
          t: 'Auditamos',
          d: 'Revisamos tu web, tu Google y tus redes. Te enseñamos qué falla y qué corre prisa.',
          you: 'Pasarnos los enlaces.',
        },
        {
          t: 'Construimos',
          d: 'Diseñamos, desarrollamos y publicamos. Una página nos lleva un día de trabajo; una web de cuatro o cinco, dos o tres.',
          you: 'Textos, fotos y tu visto bueno.',
        },
        {
          t: 'Medimos y mejoramos',
          d: 'Contamos llamadas, mensajes y ventas. Lo que no funciona, se cambia.',
          you: 'Leer un informe que se entiende.',
        },
      ],
    },
    cases: {
      h2: 'Resultados que puedes comprobar',
      all: 'Ver todos los casos',
      see: 'Ver el caso',
      before: 'Antes',
      now: 'Ahora',
      tryIt: 'Haz la prueba. Busca en Google cualquiera de estas tres:',
      tryCta: 'Buscar',
      checked: 'Primer puesto en las tres, comprobado en enero de 2027.',
    },
    stay: {
      h2: 'Clientes que se quedan',
      intro:
        'Hemos trabajado con más de 20 clientes desde que abrimos. De cada 10, 9 siguen con nosotros.',
      quoteRole: 'Camisetas Ahora y Chicxs de la Calle, Logroño',
      googleReview: 'Reseña en Google',
      video: 'Ver el vídeo de Juanvi',
      videoRole: 'Hoy Viajamos, blog de viajes con 40.000 seguidores',
    },
    trust: {
      h2: 'Así te vamos a tratar',
      items: [
        {
          t: 'Hablas con quien lo hace',
          d: 'Quien te coge el teléfono conoce tu proyecto. Aquí no hay comerciales ni tickets.',
        },
        {
          t: 'Todo es tuyo',
          d: 'Dominio, web, cuentas de Google y redes, siempre a tu nombre.',
        },
        {
          t: 'Lenguaje claro',
          d: 'Te explicamos qué hacemos y por qué. Si no se entiende, lo repetimos.',
        },
        {
          t: 'Pensado para vender',
          d: 'Cada decisión de diseño se mide en llamadas, mensajes y ventas.',
        },
      ],
    },
    team: {
      h2: 'Personas con nombre y cara',
      intro:
        'Tu web la hacemos nosotros y respondemos nosotros. Usamos IA para ir más rápido; lo que se publica lo decidimos y lo revisamos las personas que ves aquí.',
      cta: 'Quiénes somos',
    },
    faq: {
      h2: 'Precio, plazos y otras dudas',
      intro: 'Y si tu duda no está aquí, llámanos.',
      items: [
        {
          q: '¿Cuánto cuesta una web?',
          a: 'Una web de una página cuesta 390 € y las de hasta 10 páginas van de 690 € a 1.390 €. Con funciones a medida, desde 2.190 €. Siempre + IVA. Antes de empezar te damos el precio por escrito.',
          link: { href: PRICE_POST_PATH, label: 'Qué entra en cada precio' },
        },
        {
          q: '¿Tengo que contratar todos los servicios?',
          a: 'No. Empezamos por lo que más impacto tenga en tu negocio y sumamos el resto solo si tiene sentido.',
        },
        {
          q: '¿Trabajáis solo en Madrid?',
          a: 'Trabajamos en remoto con negocios de toda España. Si estás cerca de Madrid, Galicia o Valencia, también podemos vernos.',
        },
        {
          q: '¿Cuánto se tarda en tener la web?',
          a: 'Una web de una página nos lleva un día de trabajo. Una de cuatro o cinco páginas, dos o tres días. Si nos das todo lo necesario (textos, fotos y accesos), la entregamos en un máximo de 72 horas entre semana.',
        },
        {
          q: '¿Qué es Tranquilidad digital?',
          a: 'Un servicio en el que actuamos de tu lado frente a proveedores, programadores y plataformas: revisamos, negociamos y nos aseguramos de que todo funcione.',
        },
        {
          q: '¿Cómo empezamos?',
          a: 'Escríbenos o reserva una llamada. Revisamos tu situación gratis y te decimos qué haríamos nosotros.',
        },
      ],
    },
    close: {
      h2: '¿Revisamos tu web gratis?',
      intro:
        'Te decimos qué está frenando a tus clientes y cómo lo arreglaríamos. Sin compromiso.',
      cta: 'Quiero mi revisión',
    },
  },
  en: {
    hero: {
      h1: ['Web design and digital marketing.', 'So they call you.'],
      lead: [
        'We build your website, ',
        'put you on Google and in AI answers',
        ' and run your social media. From Torrejón de Ardoz, for businesses all over Spain.',
      ],
      whatsapp: 'Message us on WhatsApp',
      photoAlt: 'A woman in glasses holds her face in surprise',
      callLabel: 'Call 36web',
      hours: 'Monday to Friday, 9:00 to 18:00. Saturday, 9:00 to 14:00.',
      callback: {
        label: 'Would you rather we called you?',
        placeholder: 'Your phone number',
        button: 'Call me',
        sending: 'Sending…',
        consent: 'I accept the',
        privacy: 'privacy policy',
        problems: {
          phone: 'Enter a phone number with 9 digits or more.',
          consent: 'Tick the privacy box so we can call you.',
          send: 'We couldn’t send it. Call us or message us on WhatsApp.',
        },
      },
    },
    services: {
      h2: 'One team for your website, Google and social media',
      intro:
        'Find the sentence you would say and see how we fix it.',
      says: {
        'diseno-web': 'My website is embarrassing. Or I don’t have one.',
        ecommerce: 'I want to sell online without watching it all day.',
        seo: 'I search for what I do and everyone else comes up.',
        sem: 'I need customers now, not in six months.',
        geo: 'My customers are asking ChatGPT.',
        'redes-sociales': 'I have no time left for Instagram.',
        'tranquilidad-digital': 'I pay for internet things I don’t understand.',
      },
      unsure: 'I don’t even know where to start.',
      unsureCta: 'We’ll tell you for free',
    },
    peace: {
      h2: ['You run your business.', 'We handle digital.'],
      intro:
        'With Digital peace of mind, we talk to everyone who touches your website. You keep one phone number, ours.',
      cta: 'How Digital peace of mind works',
      callsLabel: 'People you stop calling',
      calls: [
        'The hosting guy',
        'The domain guy',
        'The developer',
        'The billing desk',
      ],
      callsEnd: 'You call 36web',
      items: [
        {
          t: 'One point of contact',
          d: 'We deal with suppliers and platforms for you.',
        },
        {
          t: 'We review before you pay',
          d: 'We check your quotes and invoices with technical judgement.',
        },
        {
          t: 'Backups and security',
          d: 'Your website monitored, updated and backed up.',
        },
        {
          t: 'You decide',
          d: 'We explain it clearly and you give the go-ahead.',
        },
      ],
    },
    method: {
      h2: ['What we do', 'and what we need from you'],
      yours: 'Your part',
      steps: [
        {
          t: 'We listen',
          d: 'We talk about your business, your customers and what you really need.',
          you: 'A half-hour call.',
        },
        {
          t: 'We audit',
          d: 'We review your website, your Google presence and your social media, and show you what’s failing and what’s urgent.',
          you: 'Send us the links.',
        },
        {
          t: 'We build',
          d: 'We design, develop and launch. One page takes us a day of work; a website with four or five, two or three.',
          you: 'Texts, photos and your approval.',
        },
        {
          t: 'We measure and improve',
          d: 'We count calls, messages and sales. Whatever doesn’t work gets changed.',
          you: 'Read a report that makes sense.',
        },
      ],
    },
    cases: {
      h2: 'Results you can check yourself',
      all: 'See all case studies',
      see: 'See the case',
      before: 'Before',
      now: 'Now',
      tryIt: 'Try it. Search any of these on Google:',
      tryCta: 'Search',
      checked: 'First position for all three, checked in January 2027.',
    },
    stay: {
      h2: 'Clients who stay',
      intro:
        'We have worked with more than 20 clients since we opened. 9 out of 10 are still with us.',
      quoteRole: 'Camisetas Ahora and Chicxs de la Calle, Logroño',
      googleReview: 'Google review, in Spanish',
      video: 'Watch Juanvi’s video',
      videoRole: 'Hoy Viajamos, travel blog with 40,000 followers',
    },
    trust: {
      h2: 'How we’ll treat you',
      items: [
        {
          t: 'You talk to the people doing the work',
          d: 'Whoever answers the phone knows your project. We have no sales reps or tickets.',
        },
        {
          t: 'Everything is yours',
          d: 'Domain, website, Google accounts and social profiles, always in your name.',
        },
        {
          t: 'Plain language',
          d: 'We explain what we do and why. If it isn’t clear, we say it again.',
        },
        {
          t: 'Built to sell',
          d: 'Every design decision is measured in calls, messages and sales.',
        },
      ],
    },
    team: {
      h2: 'People with names and faces',
      intro:
        'We build your website and we stand behind it. We use AI to work faster; what goes live is decided and reviewed by the people you see here.',
      cta: 'About us',
    },
    faq: {
      h2: 'Price, timing and other questions',
      intro: 'If your question isn’t here, call us.',
      items: [
        {
          q: 'How much does a website cost?',
          a: 'A one-page website costs €390 and sites of up to 10 pages range from €690 to €1,390. With custom features, from €2,190. VAT not included. You get the price in writing before we start.',
          link: {
            href: PRICE_POST_PATH,
            label: 'What each price includes (in Spanish)',
          },
        },
        {
          q: 'Do I have to hire every service?',
          a: 'No. We start with whatever has the biggest impact on your business and add the rest only if it makes sense.',
        },
        {
          q: 'Do you only work in Madrid?',
          a: 'We work remotely with businesses all over Spain. If you’re near Madrid, Galicia or Valencia, we can also meet in person.',
        },
        {
          q: 'How long does a website take?',
          a: 'A one-page website takes us a day of work. One with four or five pages, two or three days. Once we have everything we need (copy, photos and access), we deliver it within 72 hours, Monday to Friday.',
        },
        {
          q: 'What is Digital peace of mind?',
          a: 'A service where we act on your side with suppliers, developers and platforms: we review, negotiate and make sure everything works.',
        },
        {
          q: 'How do we get started?',
          a: 'Write to us or book a call. We review your situation for free and tell you what we would do.',
        },
      ],
    },
    close: {
      h2: 'Shall we review your website for free?',
      intro:
        'We’ll tell you what’s holding your customers back and how we’d fix it. No strings attached.',
      cta: 'I want my review',
    },
  },
};
