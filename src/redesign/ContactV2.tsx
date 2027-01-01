import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  BUSINESS_ADDRESS,
  BUSINESS_HOURS,
  CONTACT_EMAIL,
  CONTACT_PATH,
  CONTACT_PAGE_WHATSAPP_MESSAGE,
  FORM_CC_EMAIL,
  FORM_THANKS_PATH,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL_LINK,
  buildWhatsAppUrl,
} from '../config/contact';
import {
  trackEmailClick,
  trackFormError,
  trackFormStart,
  trackFormSubmit,
  trackGa4FormSubmit,
  trackGoogleAdsFormConversion,
  trackPhoneClick,
  trackWhatsAppClick,
  unlockGoogleAdsFormConversion,
} from '../utils/analytics';
import { usePrefs } from './prefs';
import { useServices } from './i18n/content';
import { PageTop } from './PageShell';

const FORM_ORIGIN = 'Página de contacto';

type Form = {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  message: string;
  web: string;
  consent: boolean;
};
const empty: Form = { name: '', email: '', company: '', phone: '', service: '', message: '', web: '', consent: false };

export default function ContactV2() {
  const { t } = usePrefs();
  const { all: ALL_SERVICES } = useServices();
  const OPTIONS = [...ALL_SERVICES.map((s) => s.name), t('No sé cuál necesito', 'I’m not sure yet')];
  usePageMeta(CONTACT_PATH);
  const navigate = useNavigate();
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    if (!started.current) {
      started.current = true;
      trackFormStart(FORM_ORIGIN);
    }
    setF((p) => ({ ...p, [k]: v }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (f.name.trim().length < 2) e.name = t('Dinos tu nombre', 'Tell us your name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = t('Introduce un email válido', 'Enter a valid email');
    if (f.phone.replace(/\D/g, '').length < 9) e.phone = t('Introduce un teléfono válido', 'Enter a valid phone number');
    if (!f.service) e.service = t('Elige un área', 'Choose an area');
    if (f.message.trim().length < 10) e.message = t('Cuéntanos un poco más', 'Tell us a bit more');
    if (!f.consent) e.consent = t('Acepta la política de privacidad', 'Please accept the privacy policy');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (sending) return;
    if (!validate()) {
      trackFormError('validation_error');
      return;
    }
    unlockGoogleAdsFormConversion();
    setSending(true);
    setFailed(false);
    const pagina = window.location.pathname;
    const fecha = new Date().toLocaleString('es-ES');
    try {
      const res = await fetch('https://formspree.io/f/movlevkj', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name,
          email: f.email,
          phone: f.phone,
          company: f.company,
          web: f.web,
          service: f.service,
          origen: FORM_ORIGIN,
          page: FORM_ORIGIN,
          pagina,
          consent: f.consent,
          submissionDate: fecha,
          _subject: `[${FORM_ORIGIN}] ${f.service} — ${f.name}`,
          _replyto: f.email.trim(),
          _cc: FORM_CC_EMAIL,
          message: `Origen: ${FORM_ORIGIN}\nPágina: ${pagina}\nNombre: ${f.name}\nEmpresa: ${f.company}\nEmail: ${f.email}\nTeléfono: ${f.phone}\nWeb: ${f.web}\nServicio: ${f.service}\n\nMensaje:\n${f.message}\n\nconsent: ${f.consent}\nFecha: ${fecha}`,
        }),
      });
      const out = await res.json().catch(() => null);
      if (!res.ok || !out || out.ok !== true) throw new Error(`Error ${res.status}`);
      trackFormSubmit(FORM_ORIGIN);
      trackGa4FormSubmit(FORM_ORIGIN);
      void trackGoogleAdsFormConversion({ email: f.email, phone: f.phone });
      navigate(FORM_THANKS_PATH);
    } catch (err) {
      console.error('Error al enviar formulario:', err);
      setFailed(true);
      trackFormError('submit_error');
    } finally {
      setSending(false);
    }
  };

  const err = (k: string) =>
    errors[k] ? (
      <p id={`c-${k}-error`} className='hm-error'>
        {errors[k]}
      </p>
    ) : null;
  const invalid = (k: string) =>
    errors[k] ? { 'aria-invalid': true, 'aria-describedby': `c-${k}-error` } : {};
  const wa = buildWhatsAppUrl(CONTACT_PAGE_WHATSAPP_MESSAGE);

  return (
    <main className='hm hm-page'>
      <PageTop
        label={t('Contacto', 'Contact')}
        title={t('¿Qué le falta a tu negocio?', 'What is your business missing?')}
      >
        <p className='hm-lead'>
          {t('Cuéntanos qué quieres conseguir, dónde estás ahora y qué te frena. Te respondemos el mismo día con próximos pasos claros. Sin compromiso.', 'Tell us what you want to achieve, where you are now and what’s holding you back. We reply the same day with clear next steps. No strings attached.')}
        </p>
      </PageTop>

      <section className='hm-bar hm-section'>
        <div className='hm-wrap hm-contact'>
          <aside>
            <p className='hm-label'>{t('Canales directos', 'Direct channels')}</p>
            <ul>
              <li>
                <a href={PHONE_TEL_LINK} onClick={() => trackPhoneClick('ContactPage')}>
                  <span>{t('Teléfono', 'Phone')}</span>
                  <strong className='hm-contact-phone'>{PHONE_DISPLAY}</strong>
                </a>
              </li>
              <li>
                <a href={wa} target='_blank' rel='noopener noreferrer' onClick={() => trackWhatsAppClick('ContactPage')}>
                  <span>WhatsApp</span>
                  <strong>{PHONE_DISPLAY}</strong>
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} onClick={() => trackEmailClick('ContactPage')}>
                  <span>Email</span>
                  <strong>{CONTACT_EMAIL}</strong>
                </a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target='_blank' rel='noopener noreferrer'>
                  <span>Instagram</span>
                  <strong>@36web.es</strong>
                </a>
              </li>
            </ul>
            <p>{BUSINESS_ADDRESS}</p>
            <p>{t(BUSINESS_HOURS, 'Mon–Fri 9:00–18:00 · Sat 9:00–14:00')}</p>
          </aside>

          <form onSubmit={submit} noValidate className='hm-form'>
            <p className='hm-form-title'>{t('Tu proyecto', 'Your project')}</p>
            <div className='hm-form-grid'>
              <div>
                <label htmlFor='c-name'>{t('Nombre', 'Name')}</label>
                <input id='c-name' placeholder={t('Tu nombre', 'Your name')} value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete='name' {...invalid('name')} />
                {err('name')}
              </div>
              <div>
                <label htmlFor='c-company'>{t('Empresa (opcional)', 'Company (optional)')}</label>
                <input id='c-company' placeholder={t('¿Desde qué negocio nos escribes?', 'Which business are you writing from?')} value={f.company} onChange={(e) => set('company', e.target.value)} autoComplete='organization' />
              </div>
              <div>
                <label htmlFor='c-email'>Email</label>
                <input id='c-email' type='email' placeholder={t('tu@negocio.com', 'you@business.com')} value={f.email} onChange={(e) => set('email', e.target.value)} autoComplete='email' {...invalid('email')} />
                {err('email')}
              </div>
              <div>
                <label htmlFor='c-phone'>{t('Teléfono', 'Phone')}</label>
                <input id='c-phone' type='tel' placeholder={t('Para llamarte si lo prefieres', 'So we can call you if you prefer')} value={f.phone} onChange={(e) => set('phone', e.target.value)} autoComplete='tel' {...invalid('phone')} />
                {err('phone')}
              </div>
              <div>
                <label htmlFor='c-service'>{t('¿Qué necesitas?', 'What do you need?')}</label>
                <select id='c-service' value={f.service} onChange={(e) => set('service', e.target.value)} {...invalid('service')}>
                  <option value=''>{t('Elige un área', 'Choose an area')}</option>
                  {OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                </select>
                {err('service')}
              </div>
              <div>
                <label htmlFor='c-web'>{t('Tu web (opcional)', 'Your website (optional)')}</label>
                <input id='c-web' placeholder={t('tunegocio.es', 'yourbusiness.com')} value={f.web} onChange={(e) => set('web', e.target.value)} autoComplete='url' />
              </div>
              <div className='hm-wide'>
                <label htmlFor='c-msg'>{t('Cuéntanos', 'Tell us more')}</label>
                <textarea id='c-msg' rows={5} placeholder={t('Qué quieres conseguir, qué tienes ahora y qué te frena.', 'What you want to achieve, what you have now and what’s holding you back.')} value={f.message} onChange={(e) => set('message', e.target.value)} maxLength={1000} {...invalid('message')} />
                {err('message')}
              </div>
            </div>
            <div className='hm-consent'>
              <label>
                <input type='checkbox' checked={f.consent} onChange={(e) => set('consent', e.target.checked)} {...invalid('consent')} />
                {t('He leído y acepto la', 'I have read and accept the')}
              </label>
              <a href='/politica-de-privacidad/'>{t('política de privacidad', 'privacy policy')}</a>
            </div>
            {err('consent')}
            {failed ? <p role='alert' className='hm-error'>{t('No se ha podido enviar. Prueba otra vez o escríbenos por WhatsApp.', 'We couldn’t send your message. Please try again or message us on WhatsApp.')}</p> : null}
            <button type='submit' disabled={sending} className='hm-btn'>
              {sending ? t('Enviando…', 'Sending…') : t('Enviar', 'Send')}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
