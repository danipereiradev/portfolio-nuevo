import type { Lang } from '../redesign/prefs';

// Horario de la ficha de Google: L-V de 9 a 18 h y sábados de 9 a 14 h.
// Índice = día de la semana, con domingo en 0. null = cerrado.
const CLOSES = [null, 18, 18, 18, 18, 18, 14] as const;
const OPENS = 9;

// Festivos nacionales (mes-día) y Viernes Santo.
const HOLIDAYS = new Set([
  '01-01', '01-06', '05-01', '08-15', '10-12', '11-01', '12-06', '12-08', '12-25',
  '2027-03-26', '2028-04-14',
]);

const DAYS = {
  es: ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
} as const;

const closesAt = (day: Date) => {
  const iso = day.toISOString().slice(0, 10);
  if (HOLIDAYS.has(iso) || HOLIDAYS.has(iso.slice(5))) return null;
  return CLOSES[day.getUTCDay()];
};

/** Estado del teléfono ahora mismo, en hora de Madrid esté donde esté quien mira. */
export const getOpenStatus = (now: Date, lang: Lang) => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Madrid',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const hour = Number(parts.hour);
  const dayAt = (offset: number) =>
    new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day + offset));

  const closes = closesAt(dayAt(0));
  if (closes !== null && hour >= OPENS && hour < closes) {
    return lang === 'en'
      ? `We’re here now, until ${closes}:00.`
      : `Ahora estamos. Llámanos hasta las ${closes}:00.`;
  }

  let offset = closes !== null && hour < OPENS ? 0 : 1;
  while (closesAt(dayAt(offset)) === null) offset += 1;
  const name = DAYS[lang][dayAt(offset).getUTCDay()];
  if (lang === 'en') {
    const when = offset === 0 ? 'today' : offset === 1 ? 'tomorrow' : `on ${name}`;
    return `Closed now. We open ${when} at 9:00.`;
  }
  const when = offset === 0 ? 'hoy' : offset === 1 ? 'mañana' : `el ${name}`;
  return `Ahora está cerrado. Abrimos ${when} a las 9:00.`;
};
