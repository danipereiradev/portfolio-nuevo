import { useEffect, useState } from 'react';
import {
  OPEN_CONSENT_EVENT,
  getMeasurementConsent,
  saveMeasurementConsent,
} from '../utils/measurementConsent';

const checkboxClass = 'h-4 w-4 accent-accent rounded';
const actionClass =
  'min-h-11 flex-1 rounded-lg px-2 py-2 text-sm font-semibold md:min-h-0 md:flex-none md:px-4';

export default function MeasurementConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (getMeasurementConsent()) return;
    const timer = window.setTimeout(() => {
      if (!getMeasurementConsent()) setOpen(true);
    }, 10_000);
    return () => window.clearTimeout(timer);
  }, []);

  // El botón flotante no sale en el móvil: allí se abre desde el pie.
  useEffect(() => {
    const show = () => {
      setOpen(true);
      // El foco pasa al aviso para quien usa teclado o lector de pantalla.
      requestAnimationFrame(() => document.getElementById('aviso-cookies')?.focus());
    };
    window.addEventListener(OPEN_CONSENT_EVENT, show);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, show);
  }, []);

  // Con el aviso abierto se esconde el botón flotante de WhatsApp (index.css).
  useEffect(() => {
    document.documentElement.classList.toggle('cookies-open', open);
    return () => document.documentElement.classList.remove('cookies-open');
  }, [open]);

  const [analytics, setAnalytics] = useState(
    () => getMeasurementConsent()?.analytics ?? false,
  );
  const [advertising, setAdvertising] = useState(
    () => getMeasurementConsent()?.advertising ?? false,
  );

  function save(nextAnalytics: boolean, nextAdvertising: boolean) {
    saveMeasurementConsent(nextAnalytics, nextAdvertising);
    setAnalytics(nextAnalytics);
    setAdvertising(nextAdvertising);
    setOpen(false);
  }

  if (!open) {
    return (
      <div className='pointer-events-none fixed inset-x-0 bottom-4 z-[100] hidden justify-center md:flex'>
        <div className='cookies-tab flex w-[95%] max-w-page justify-start px-page-x'>
          <button
            type='button'
            onClick={() => setOpen(true)}
            className='pointer-events-auto rounded-lg bg-brand-light px-3 py-2 text-xs font-semibold text-ink-dark shadow-md'
          >
            Cookies
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className='pointer-events-none fixed inset-x-0 bottom-3 z-[100] flex justify-center md:bottom-4'>
      <div className='flex w-full max-w-page justify-start px-3 md:w-[95%] md:px-page-x'>
        <section
          id='aviso-cookies'
          tabIndex={-1}
          aria-label='Preferencias de cookies'
          className='pointer-events-auto w-full max-w-lg rounded-xl bg-brand-light p-4 text-sm leading-snug md:p-5 md:leading-normal text-ink-dark shadow-xl'
        >
          <h2 className='mb-1 text-base font-semibold md:mb-2'>Cookies</h2>
          <p className='inline md:block'>
            Usamos cookies para que la web funcione. Si nos das permiso, también
            para estadísticas y campañas.
          </p>{' '}
          <a
            href='/politica-de-cookies/'
            className='inline font-medium md:mt-2 md:inline-block underline underline-offset-4 hover:text-accent'
          >
            Política de cookies
          </a>
          <div className='my-2 flex flex-wrap gap-4 md:my-3'>
            <label className='flex items-center gap-2'>
              <input
                type='checkbox'
                className={checkboxClass}
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
              />
              Estadísticas
            </label>
            <label className='flex items-center gap-2'>
              <input
                type='checkbox'
                className={checkboxClass}
                checked={advertising}
                onChange={(e) => setAdvertising(e.target.checked)}
              />
              Campañas
            </label>
          </div>
          <div className='flex gap-2 md:flex-wrap'>
            <button
              type='button'
              className={`${actionClass} bg-white text-ink-dark`}
              onClick={() => save(false, false)}
            >
              Rechazar
            </button>
            <button
              type='button'
              className={`${actionClass} bg-white text-ink-dark`}
              onClick={() => save(analytics, advertising)}
            >
              Guardar
            </button>
            <button
              type='button'
              className={`${actionClass} bg-accent text-white`}
              onClick={() => save(true, true)}
            >
              Aceptar
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
