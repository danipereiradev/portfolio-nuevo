/** Importes que usan las condiciones del proyecto, sin IVA. */
export const GOOGLE_ADS_SETUP_AMOUNT = 250;
export const GOOGLE_ADS_MONTHLY_AMOUNT = 200;
export const GOOGLE_ADS_TODAY_AMOUNT =
  GOOGLE_ADS_SETUP_AMOUNT + GOOGLE_ADS_MONTHLY_AMOUNT;

/** Caducidad de los bonos de mantenimiento, en meses desde la compra. */
export const HOUR_PACK_VALIDITY_MONTHS = 6;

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
