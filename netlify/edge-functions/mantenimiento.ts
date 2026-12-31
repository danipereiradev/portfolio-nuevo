// Modo mantenimiento de 36web.es.
//
// Para activarlo: MANTENIMIENTO_ACTIVO = false y publicar en main.
// Para quitarlo: volver a false y publicar.
//
// Responde 503 con Retry-After en la misma URL, sin redirigir: así Google
// entiende que es temporal y no cambia lo que tiene indexado.
//
// La página se puede ver siempre en /vista-previa-mantenimiento/ (noindex).

import { PAGINA_MANTENIMIENTO } from '../mantenimiento/pagina.ts';

export const MANTENIMIENTO_ACTIVO = false;

const PREVIEW_PATH = '/vista-previa-mantenimiento';
/** Solo la web publicada: las vistas previas de Netlify siguen abiertas. */
const HOST = '36web.es';
/** Un día, en segundos. */
const RETRY_AFTER = '86400';

// Siguen abiertas: pagos y sus páginas de gracias (Stripe vuelve ahí), y los
// textos legales que enlaza el formulario.
const RUTAS_ABIERTAS = [
  '/pago',
  '/gracias',
  '/aviso-legal',
  '/politica-de-privacidad',
  '/politica-de-cookies',
  '/terminos-y-condiciones',
  '/condiciones-del-proyecto',
];

const esRuta = (pathname: string, ruta: string) =>
  pathname === ruta || pathname.startsWith(`${ruta}/`);

export const quedaAbierta = (pathname: string) =>
  // Archivos: robots.txt, sitemap.xml, imágenes, JS, PDF...
  /\.[a-z0-9]+$/i.test(pathname) ||
  RUTAS_ABIERTAS.some((ruta) => esRuta(pathname, ruta));

export const crearManejador =
  (activo: boolean) =>
  async (request: Request, context: { next: () => Promise<Response> }) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return context.next();
    }

    const { hostname, pathname } = new URL(request.url);
    const cuerpo = request.method === 'HEAD' ? null : PAGINA_MANTENIMIENTO;
    const headers = {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    };

    if (esRuta(pathname, PREVIEW_PATH)) {
      return new Response(cuerpo, {
        status: 200,
        headers: { ...headers, 'X-Robots-Tag': 'noindex' },
      });
    }

    if (!activo || hostname !== HOST || quedaAbierta(pathname)) {
      return context.next();
    }

    return new Response(cuerpo, {
      status: 503,
      headers: { ...headers, 'Retry-After': RETRY_AFTER },
    });
  };

export default crearManejador(MANTENIMIENTO_ACTIVO);

export const config = {
  path: '/*',
  excludedPath: ['/api/*', '/.netlify/*', '/assets/*', '/img/*', '/fonts/*', '/video/*'],
};
