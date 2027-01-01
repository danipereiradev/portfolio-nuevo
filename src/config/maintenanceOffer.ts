import {
  formatEuro,
  formatEuroWithVat,
  HOUR_PACK_VALIDITY_MONTHS,
} from './prices';

/** Origen del formulario. Sale en Formspree y en el tracking. */
export const MAINTENANCE_FORM_ORIGIN = 'mantenimiento-web';

export const MAINTENANCE_BONOS_ID = 'bonos';
export const MAINTENANCE_PLANES_ID = 'planes';
export const MAINTENANCE_CONTACT_ID = 'contacto';

export { HOUR_PACK_VALIDITY_MONTHS };

export const maintenanceCardAlignClass =
  'items-center text-center md:items-stretch md:text-left';

export const maintenanceListClass = 'mx-auto w-fit text-left md:mx-0 md:w-full';

export const maintenancePriceCardClass = (featured?: boolean): string =>
  `relative flex h-full flex-col ${maintenanceCardAlignClass} rounded-lg bg-white p-content-pad text-ink-dark shadow-xl ${
    featured ? 'ring-2 ring-accent' : 'ring-1 ring-black/10'
  }`;

export const maintenancePriceCtaWrapClass =
  'mt-auto w-full pt-[var(--content-pad)]';

export type HourPackId = '3' | '6' | '10';

export type HourPack = {
  id: HourPackId;
  hours: number;
  amount: number;
  hourlyRate: number;
  name: string;
  cta: string;
  featured?: boolean;
  featuredLabel?: string;
  ideal: string[];
};

export const HOUR_PACKS: HourPack[] = [
  {
    id: '3',
    hours: 3,
    amount: 120,
    hourlyRate: 40,
    name: 'Bono 3 horas',
    cta: 'Contratar',
    ideal: [
      'Pequeños arreglos',
      'Ajustes visuales',
      'Configuración',
      'Formularios',
      'SSL',
      'Cambios de contenido',
    ],
  },
  {
    id: '6',
    hours: 6,
    amount: 210,
    hourlyRate: 35,
    name: 'Bono 6 horas',
    cta: 'Contratar',
    featured: true,
    featuredLabel: 'Más elegido',
    ideal: [
      'Varias incidencias',
      'Reparaciones',
      'Frontend',
      'Configuración de servidor',
      'Integraciones',
      'Mejoras técnicas',
    ],
  },
  {
    id: '10',
    hours: 10,
    amount: 320,
    hourlyRate: 32,
    name: 'Bono 10 horas',
    cta: 'Contratar',
    ideal: [
      'Varias tareas pendientes',
      'Evolución',
      'Mantenimiento correctivo',
      'Cambios técnicos más importantes',
    ],
  },
];

export type MaintenancePlanId = 'web' | 'negocio' | 'ecommerce';

export type MaintenancePlan = {
  id: MaintenancePlanId;
  name: string;
  amount: number;
  from?: boolean;
  interval: string;
  ideal: string;
  featured?: boolean;
  featuredLabel?: string;
  includes: string[];
  notes?: string[];
  cta: string;
  ctaHref: string;
};

export const MAINTENANCE_PLANS: MaintenancePlan[] = [
  {
    id: 'web',
    name: 'Mantenimiento Web',
    amount: 39.9,
    interval: ' / mes',
    ideal: 'Web corporativa, landing, portfolio o WordPress sencillo.',
    includes: [
      'Revisiones técnicas',
      'Actualizaciones cuando proceda',
      'Copias de seguridad si la infraestructura lo permite',
      'Comprobación de funcionamiento',
      'Revisión de formularios',
      'SSL',
      'Soporte por email',
      'Revisión de incidencias',
      'Sin cambios de contenido incluidos',
      'Respuesta laboral objetivo ≤ 48 h',
    ],
    notes: [
      'Cambios de contenido y nuevas funcionalidades se presupuestan aparte.',
    ],
    cta: 'Contratar',
    ctaHref: `#${MAINTENANCE_CONTACT_ID}`,
  },
  {
    id: 'negocio',
    name: 'Mantenimiento Negocio',
    amount: 79.9,
    interval: ' / mes',
    featured: true,
    featuredLabel: 'Recomendado',
    ideal:
      'Webs que generan contactos, WordPress activo, reservas, integraciones o cambios frecuentes.',
    includes: [
      'Todo el mantenimiento técnico del plan Web',
      'Monitorización',
      'Mayor prioridad',
      'Revisión básica de rendimiento',
      'Hasta 2 horas mensuales para soporte y cambios',
      'Respuesta laboral objetivo ≤ 24 h',
      'Revisión periódica del estado técnico',
    ],
    notes: ['No acumulable.'],
    cta: 'Contratar',
    ctaHref: `#${MAINTENANCE_CONTACT_ID}`,
  },
  {
    id: 'ecommerce',
    name: 'Mantenimiento Ecommerce',
    amount: 149.9,
    from: true,
    interval: ' / mes',
    ideal: 'WooCommerce, Shopify, Prestashop y otras tiendas.',
    includes: [
      'Revisión técnica',
      'Checkout, pagos y pedidos',
      'Actualizaciones e integraciones',
      'Copias cuando corresponda',
      'Rendimiento',
      'Soporte prioritario',
      'Pequeñas modificaciones (según el plan)',
      'Hasta 2 horas mensuales para soporte y pequeños cambios (no acumulables)',
    ],
    notes: [
      'Antes de aceptar el mantenimiento revisamos tu tienda para confirmar que este plan encaja.',
    ],
    cta: 'Contratar',
    ctaHref: `#${MAINTENANCE_CONTACT_ID}`,
  },
];

export const APP_MAINTENANCE_FROM = 199;

export const getHourPackPriceLabel = (pack: HourPack): string =>
  formatEuroWithVat(pack.amount);

export const getHourPackRateLabel = (pack: HourPack): string =>
  `${formatEuro(pack.hourlyRate)}/hora`;

export const getPlanPriceLabel = (plan: MaintenancePlan): string => {
  const prefix = plan.from ? 'Desde ' : '';
  return `${prefix}${formatEuroWithVat(plan.amount, plan.interval)}`;
};

export const getHourPackValidityCopy = (): string =>
  `Bonos válidos durante ${HOUR_PACK_VALIDITY_MONTHS} meses desde la compra.`;

export const getHourPackRemainderCopy = (): string =>
  `Si terminamos la tarea antes de consumir el bono, las horas restantes pueden utilizarse en pequeños trabajos dentro de esos ${HOUR_PACK_VALIDITY_MONTHS} meses.`;

export const MAINTENANCE_NEED_OPTIONS = [
  { value: '', label: '¿Qué necesitas? *' },
  { value: 'incidencia', label: 'Tengo una incidencia' },
  { value: 'cambios', label: 'Necesito cambios' },
  { value: 'mantenimiento', label: 'Quiero mantenimiento' },
  { value: 'tienda', label: 'Tengo una tienda online' },
  { value: 'aplicacion', label: 'Tengo una aplicación' },
  { value: 'no-seguro', label: 'No estoy seguro' },
] as const;
