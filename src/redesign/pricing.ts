// Precios públicos de cada servicio (sin IVA). Único sitio donde cambiarlos.
// Referencia interna: 300 € por jornada de 8 h es el mínimo. Ningún precio
// cerrado debería quedar por debajo de días × 300.
// Los importes de mantenimiento, bonos y Google Ads son los mismos que los de
// src/config/payments.ts: si cambian allí, hay que cambiarlos aquí.

type Text = [es: string, en: string];

export type PriceRow = {
  name: Text;
  detail: Text;
  /** Trabajo nuestro o forma de pago. */
  effort: Text;
  price: Text;
};

export type Pricing = {
  /** Precio corto para las tarjetas de servicio. */
  from: Text;
  rows: PriceRow[];
  note: Text;
};

const MONTHLY: Text = ['al mes, sin permanencia', 'per month, no lock-in'];
const ONE_OFF: Text = ['pago único', 'one-off'];

export const PRICING: Record<string, Pricing> = {
  'diseno-web': {
    from: ['Desde 390 €', 'From €390'],
    rows: [
      {
        name: ['Una página', 'One page'],
        detail: ['Qué haces, dónde estás y cómo contactar, todo en una sola página.', 'What you do, where you are and how to get in touch, all on one page.'],
        effort: ['1 día de trabajo', '1 day of work'],
        price: ['390 €', '€390'],
      },
      {
        name: ['Hasta 5 páginas', 'Up to 5 pages'],
        detail: ['Tú nos das los textos y las fotos. Nosotros diseñamos, montamos y publicamos.', 'You give us the copy and photos. We design, build and launch.'],
        effort: ['2 días de trabajo', '2 days of work'],
        price: ['690 €', '€690'],
      },
      {
        name: ['Hasta 5 páginas, completa', 'Up to 5 pages, complete'],
        detail: ['Nos encargamos también de los textos y del SEO para tu zona.', 'We also take care of the copy and the SEO for your area.'],
        effort: ['3 días de trabajo', '3 days of work'],
        price: ['950 €', '€950'],
      },
      {
        name: ['De 6 a 10 páginas', '6 to 10 pages'],
        detail: ['Para empresas con varios servicios, equipo, casos o blog.', 'For companies with several services, a team, case studies or a blog.'],
        effort: ['4 días de trabajo', '4 days of work'],
        price: ['1.390 €', '€1,390'],
      },
      {
        name: ['Web con funciones a medida', 'Website with custom features'],
        detail: ['Reservas, zona privada o conexión con las herramientas que ya usas.', 'Bookings, a private area or a connection to the tools you already use.'],
        effort: ['Desde 7 días de trabajo', 'From 7 days of work'],
        price: ['Desde 2.190 €', 'From €2,190'],
      },
    ],
    note: [
      'Precios sin IVA. Son días de trabajo nuestro. Si nos das todo lo necesario (textos, fotos y accesos), la entregamos en un máximo de 72 horas entre semana. Las webs con funciones a medida llevan su plazo en la propuesta. El precio va cerrado y por escrito antes de empezar.',
      'Prices exclude VAT. These are our working days. Once we have everything we need (copy, photos and access), we deliver it within 72 hours, Monday to Friday. Websites with custom features have their own timeline in the proposal. The price is fixed and in writing before we start.',
    ],
  },
  ecommerce: {
    from: ['Desde 1.690 €', 'From €1,690'],
    rows: [
      {
        name: ['Tienda de hasta 50 productos', 'Store with up to 50 products'],
        detail: ['Catálogo, pagos, envíos, pruebas de compra y formación para gestionarla.', 'Catalogue, payments, shipping, test purchases and training to manage it.'],
        effort: ['Desde 5 días de trabajo', 'From 5 days of work'],
        price: ['Desde 1.690 €', 'From €1,690'],
      },
      {
        name: ['Catálogo grande o conectado', 'Large or connected catalogue'],
        detail: ['Más productos, programa de gestión, varios idiomas o procesos propios.', 'More products, management software, several languages or your own processes.'],
        effort: ['Según el caso', 'Depends on the project'],
        price: ['A presupuesto', 'On request'],
      },
    ],
    note: [
      'Precios sin IVA. Son días de trabajo nuestro: lo normal es publicarla entre 2 y 4 semanas después de tener productos, fotos y textos. Las comisiones del banco y las cuotas de plataformas como Shopify van aparte.',
      'Prices exclude VAT. These are our working days: a store usually goes live 2 to 4 weeks after we have products, photos and copy. Bank fees and platform fees such as Shopify are separate.',
    ],
  },
  seo: {
    from: ['Desde 300 €/mes', 'From €300/month'],
    rows: [
      {
        name: ['SEO local', 'Local SEO'],
        detail: ['8 horas al mes para tu web, tu ficha de Google y tus contenidos, con informe.', '8 hours a month on your website, Google profile and content, with a report.'],
        effort: MONTHLY,
        price: ['Desde 300 €', 'From €300'],
      },
    ],
    note: [
      'Precios sin IVA. Si tu sector tiene mucha competencia, te decimos antes cuántas horas hacen falta.',
      'Prices exclude VAT. If your sector is very competitive, we tell you beforehand how many hours it needs.',
    ],
  },
  sem: {
    from: ['200 €/mes + alta', '€200/month + setup'],
    rows: [
      {
        name: ['Puesta en marcha', 'Setup'],
        detail: ['Cuenta, palabras clave, anuncios y medición.', 'Account, keywords, ads and tracking.'],
        effort: ONE_OFF,
        price: ['250 €', '€250'],
      },
      {
        name: ['Gestión', 'Management'],
        detail: ['Revisión de búsquedas, pujas y anuncios.', 'Review of searches, bids and ads.'],
        effort: MONTHLY,
        price: ['200 €', '€200'],
      },
    ],
    note: [
      'Precios sin IVA. La inversión en anuncios va aparte y se la pagas directamente a Google.',
      'Prices exclude VAT. Ad spend is separate and you pay it directly to Google.',
    ],
  },
  geo: {
    from: ['Desde 300 €/mes', 'From €300/month'],
    rows: [
      {
        name: ['Presencia en asistentes de IA', 'Presence in AI assistants'],
        detail: ['8 horas al mes para ver si los asistentes te nombran y preparar tu web para que te entiendan.', '8 hours a month to check whether assistants mention you and prepare your website so they understand it.'],
        effort: MONTHLY,
        price: ['Desde 300 €', 'From €300'],
      },
    ],
    note: [
      'Precios sin IVA. Nadie puede garantizar que una IA te recomiende: trabajamos lo que sí depende de tu web.',
      'Prices exclude VAT. Nobody can guarantee that an AI will recommend you: we work on what does depend on your website.',
    ],
  },
  'redes-sociales': {
    from: ['Desde 150 €/mes', 'From €150/month'],
    rows: [
      {
        name: ['Contenido mensual', 'Monthly content'],
        detail: ['4 horas al mes de calendario, diseño, edición y publicación.', '4 hours a month of planning, design, editing and publishing.'],
        effort: MONTHLY,
        price: ['Desde 150 €', 'From €150'],
      },
    ],
    note: [
      'Precios sin IVA. Te decimos por escrito cuántas publicaciones entran antes de empezar. Los anuncios van aparte.',
      'Prices exclude VAT. We tell you in writing how many posts are included before we start. Ads are separate.',
    ],
  },
  'tranquilidad-digital': {
    from: ['Bonos desde 120 €', 'Packs from €120'],
    rows: [
      {
        name: ['Bono de 3 horas', '3-hour pack'],
        detail: ['Para revisar un presupuesto o resolver algo concreto.', 'To review a quote or solve something specific.'],
        effort: ONE_OFF,
        price: ['120 €', '€120'],
      },
      {
        name: ['Bono de 10 horas', '10-hour pack'],
        detail: ['Para acompañarte en un proyecto con otros proveedores.', 'To support you through a project with other suppliers.'],
        effort: ONE_OFF,
        price: ['320 €', '€320'],
      },
    ],
    note: [
      'Precios sin IVA. Las horas duran 6 meses y no pasamos del bono sin tu aprobación.',
      'Prices exclude VAT. Hours last 6 months and we never go over the pack without your approval.',
    ],
  },
  'mantenimiento-web': {
    from: ['Desde 39,90 €/mes', 'From €39.90/month'],
    rows: [
      {
        name: ['Base', 'Base'],
        detail: ['Actualizaciones, copias y revisión. Sin cambios de contenido.', 'Updates, backups and checks. No content changes.'],
        effort: MONTHLY,
        price: ['39,90 €', '€39.90'],
      },
      {
        name: ['Negocio', 'Business'],
        detail: ['Más prioridad y hasta 2 horas de cambios al mes.', 'Higher priority and up to 2 hours of changes a month.'],
        effort: MONTHLY,
        price: ['79,90 €', '€79.90'],
      },
      {
        name: ['Ecommerce', 'eCommerce'],
        detail: ['Para tiendas online. Antes la revisamos.', 'For online stores. We review yours first.'],
        effort: MONTHLY,
        price: ['Desde 149,90 €', 'From €149.90'],
      },
      {
        name: ['Bono de 3 horas', '3-hour pack'],
        detail: ['Para un arreglo suelto, sin plan mensual.', 'For a one-off fix, with no monthly plan.'],
        effort: ONE_OFF,
        price: ['120 €', '€120'],
      },
    ],
    note: ['Precios sin IVA. El hosting no está incluido.', 'Prices exclude VAT. Hosting is not included.'],
  },
  aplicaciones: {
    from: ['A presupuesto', 'On request'],
    rows: [
      {
        name: ['Primera versión', 'First version'],
        detail: ['Definimos qué tiene que hacer y te damos el precio antes de programar nada.', 'We define what it has to do and give you the price before building anything.'],
        effort: ['Según el caso', 'Depends on the project'],
        price: ['A presupuesto', 'On request'],
      },
    ],
    note: ['El precio va cerrado y por escrito antes de empezar.', 'The price is fixed and in writing before we start.'],
  },
};
