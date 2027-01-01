/** Importes de bonos y planes, sin IVA. Las páginas /pago se eliminaron en enero de 2027: redirigen al servicio. */
export const MAINTENANCE_PACK_3H_ID = 'paquete-mantenimiento-3h';
export const MAINTENANCE_PACK_6H_ID = 'paquete-mantenimiento-6h';
export const MAINTENANCE_PACK_10H_ID = 'paquete-mantenimiento-10h';
export const MAINTENANCE_PLAN_WEB_ID = 'mantenimiento-web';
export const MAINTENANCE_PLAN_NEGOCIO_ID = 'mantenimiento-negocio';

export const GOOGLE_ADS_PAYMENT_ID = 'google-ads';
export const GOOGLE_ADS_SETUP_AMOUNT = 250;
export const GOOGLE_ADS_MONTHLY_AMOUNT = 200;
export const GOOGLE_ADS_TODAY_AMOUNT =
  GOOGLE_ADS_SETUP_AMOUNT + GOOGLE_ADS_MONTHLY_AMOUNT;

export const MAINTENANCE_INFRA_PAYMENT_ID = 'mantenimiento-infra';
export const MAINTENANCE_INFRA_SETUP_AMOUNT = 199;
export const MAINTENANCE_INFRA_MONTHLY_AMOUNT = 139;
export const MAINTENANCE_INFRA_STRIPE_LINK =
  'https://buy.stripe.com/fZu00j5ujeOQ4J71584AU09';

/** Caducidad de los bonos de mantenimiento, en meses desde la compra. */
export const HOUR_PACK_VALIDITY_MONTHS = 6;

export const paymentPath = (id: string): string => `/pago/${id}`;

export const getTotalsFromNet = (amount: number, vatRate: number) => {
  const vatAmount = Math.round(amount * (vatRate / 100) * 100) / 100;
  const total = Math.round((amount + vatAmount) * 100) / 100;
  return { vatAmount, total };
};

const NBSP = '\u00A0';

export const formatEuro = (value: number): string => {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  return `${new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(value)}${NBSP}€`;
};

export const formatEuroWithVat = (value: number, suffix = ''): string =>
  `${formatEuro(value)}${NBSP}+${NBSP}IVA${suffix}`;
