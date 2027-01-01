import { useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { FORM_CC_EMAIL, FORM_THANKS_PATH } from '../config/contact';
import { usePrefs } from '../redesign/prefs';
import {
  trackFormError,
  trackFormStart,
  trackFormSubmit,
  trackGa4FormSubmit,
  trackGoogleAdsFormConversion,
  unlockGoogleAdsFormConversion,
} from '../utils/analytics';
import { HOME } from './content';

const ORIGIN = 'Te llamamos (home)';

type Problem = 'phone' | 'consent' | 'send';

/** Un solo dato, el teléfono. Llega al mismo buzón que el formulario de contacto. */
export default function CallbackForm() {
  const { lang } = usePrefs();
  const c = HOME[lang].hero.callback;
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [sending, setSending] = useState(false);
  const started = useRef(false);
  const phoneRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (sending) return;
    const digits = phone.replace(/\D/g, '').length;
    if (digits < 9 || digits > 15) {
      setProblem('phone');
      phoneRef.current?.focus();
      trackFormError('validation_error');
      return;
    }
    if (!consent) {
      setProblem('consent');
      consentRef.current?.focus();
      trackFormError('validation_error');
      return;
    }
    unlockGoogleAdsFormConversion();
    setSending(true);
    setProblem(null);
    const submissionDate = new Date().toLocaleString('es-ES');
    try {
      const res = await fetch('https://formspree.io/f/movlevkj', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone,
          origen: ORIGIN,
          page: ORIGIN,
          pagina: window.location.pathname,
          consent,
          submissionDate,
          _subject: `[${ORIGIN}] Llamar al ${phone}`,
          _cc: FORM_CC_EMAIL,
          message: `Pide que le llamemos al ${phone}.\nIdioma: ${lang}\nFecha: ${submissionDate}`,
        }),
      });
      const out = await res.json().catch(() => null);
      if (!res.ok || out?.ok !== true) throw new Error(`Error ${res.status}`);
      trackFormSubmit(ORIGIN);
      trackGa4FormSubmit(ORIGIN);
      void trackGoogleAdsFormConversion({ phone });
      navigate(FORM_THANKS_PATH);
    } catch (err) {
      console.error('Error al pedir la llamada:', err);
      setProblem('send');
      trackFormError('submit_error');
    } finally {
      setSending(false);
    }
  };

  return (
    <form className='hm-callback' onSubmit={submit} noValidate>
      <label htmlFor='hm-phone'>{c.label}</label>
      <div className='hm-field'>
        <input
          ref={phoneRef}
          id='hm-phone'
          type='tel'
          name='phone'
          autoComplete='tel'
          placeholder={c.placeholder}
          value={phone}
          aria-invalid={problem === 'phone'}
          aria-describedby='hm-callback-note'
          onChange={(e) => {
            if (!started.current) {
              started.current = true;
              trackFormStart(ORIGIN);
            }
            setPhone(e.target.value);
            setProblem(null);
          }}
        />
        <button type='submit' className='hm-btn' disabled={sending}>
          {sending ? c.sending : c.button}
        </button>
      </div>
      <div className='hm-consent'>
        <label>
          <input
            ref={consentRef}
            type='checkbox'
            checked={consent}
            aria-invalid={problem === 'consent'}
            aria-describedby='hm-callback-note'
            onChange={(e) => {
              setConsent(e.target.checked);
              setProblem(null);
            }}
          />
          <span>{c.consent}</span>
        </label>{' '}
        <a href='/politica-de-privacidad/'>{c.privacy}</a>
      </div>
      <p id='hm-callback-note' className='hm-problem' role='alert'>
        {problem ? c.problems[problem] : null}
      </p>
    </form>
  );
}
