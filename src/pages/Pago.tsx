import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, Minus } from 'lucide-react';
import Button from '../components/Button';
import {
  formatEuro,
  formatEuroWithVat,
  getPaymentById,
  getPaymentTotals,
  getTotalsFromNet,
  GOOGLE_ADS_CHECKOUT_PATH,
  PAYMENT_ROBOTS,
  type PaymentConfig,
} from '../config/payments';

const SITE_URL = 'https://36web.es';

const Pago = () => {
  const { id } = useParams<{ id: string }>();
  const payment = getPaymentById(id);

  useEffect(() => {
    const title = payment
      ? `${payment.serviceName} | 36web`
      : 'Enlace de pago no disponible | 36web';
    const description = payment
      ? payment.description
      : 'Enlace de pago no disponible.';
    const canonicalPath = id ? `/pago/${id}` : '/pago';
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;

    document.title = title;

    const setMeta = (
      attr: 'name' | 'property',
      key: string,
      content: string,
    ) => {
      let tag = document.querySelector<HTMLMetaElement>(
        `meta[${attr}="${key}"]`,
      );
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('name', 'description', description);
    setMeta('name', 'robots', PAYMENT_ROBOTS);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);

    let canonicalLink = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    return () => {
      document.querySelector('meta[name="robots"]')?.remove();
    };
  }, [id, payment]);

  return (
    <main className='flex min-h-screen items-start justify-center bg-white px-4 pb-10 pt-[calc(var(--site-header-h)+2.5rem)] text-[#101010] md:px-6 md:pb-14'>
      <div className='w-full max-w-lg'>
        {payment ? (
          payment.pricingMode === 'setup_subscription' ? (
            <SetupSubscriptionCard payment={payment} />
          ) : (
            <PaymentCard payment={payment} />
          )
        ) : (
          <div>
            <h1
              className='text-2xl font-bold md:text-3xl'
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Enlace de pago no disponible.
            </h1>
          </div>
        )}
      </div>
    </main>
  );
};

const PaymentCard = ({ payment }: { payment: PaymentConfig }) => {
  const { total } = getPaymentTotals(payment);
  const isSubscription = payment.paymentType === 'subscription';
  const stripeLink = payment.stripePaymentLink.trim();
  const includes = payment.includes?.filter(Boolean) ?? [];
  const excludes = payment.excludes?.filter(Boolean) ?? [];
  const isNamedPage = !payment.clientName.trim();
  const ctaLabel =
    payment.cta?.trim() ||
    (isSubscription ? 'Activar pago mensual' : 'Pagar ahora');

  const amountLabel = isSubscription
    ? formatEuroWithVat(payment.amount, ' / mes')
    : formatEuroWithVat(payment.amount);

  const totalLabel = isSubscription
    ? `${formatEuro(total)} / mes`
    : formatEuro(total);

  return (
    <article>
      <h1
        className='text-2xl font-bold md:text-3xl'
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {isNamedPage ? payment.serviceName : 'Activación del servicio'}
      </h1>

      {isNamedPage ? null : (
        <dl className='mt-6 space-y-4'>
          {payment.clientName.trim() ? (
            <div>
              <dt className='text-sm text-[#6f6f6d]'>Cliente</dt>
              <dd className='mt-0.5 text-lg font-bold uppercase tracking-wide'>
                {payment.clientName}
              </dd>
            </div>
          ) : null}
          <div>
            <dt className='text-sm text-[#6f6f6d]'>Servicio</dt>
            <dd
              className='mt-0.5 text-lg font-bold'
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {payment.serviceName}
            </dd>
          </div>
        </dl>
      )}

      <p className='mt-4 text-base leading-relaxed text-[#4d4d4c]'>
        {payment.description}
      </p>

      <div className='mt-6 rounded-lg bg-[rgb(237,239,247)] px-5 py-5'>
        <p
          className='text-2xl font-bold md:text-3xl'
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {amountLabel}
        </p>

        <dl className='mt-4 space-y-2 text-sm'>
          <div className='flex justify-between gap-4 border-t border-[#3346C1]/15 pt-2 text-base'>
            <dt className='font-semibold'>
              {isSubscription ? 'Total mensual con IVA' : 'Total con IVA'}
            </dt>
            <dd className='font-bold'>{totalLabel}</dd>
          </div>
        </dl>
      </div>

      {includes.length > 0 ? (
        <section className='mt-6'>
          <h2
            className='text-base font-bold'
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Qué incluye
          </h2>
          <ul className='mt-3 space-y-2'>
            {includes.map((item) => (
              <li key={item} className='flex items-start gap-2 text-sm'>
                <Check
                  className='mt-0.5 h-4 w-4 shrink-0 text-[#3346C1]'
                  aria-hidden='true'
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {excludes.length > 0 ? (
        <section className='mt-6'>
          <h2
            className='text-base font-bold'
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Qué no incluye
          </h2>
          <ul className='mt-3 space-y-2'>
            {excludes.map((item) => (
              <li
                key={item}
                className='flex items-start gap-2 text-sm text-[#4d4d4c]'
              >
                <Minus
                  className='mt-0.5 h-4 w-4 shrink-0 text-[#6f6f6d]'
                  aria-hidden='true'
                />
                <span className='min-w-0'>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className='mt-8'>
        {stripeLink ? (
          <Button
            href={stripeLink}
            className='mt-0'
            rel='noopener noreferrer'
          >
            {ctaLabel}
          </Button>
        ) : (
          <p className='text-center text-sm text-[#6f6f6d]'>
            Enlace de pago pendiente de configuración.
          </p>
        )}
      </div>

      {payment.conditions ? (
        <p className='mt-4 text-center text-xs leading-relaxed text-[#6f6f6d] whitespace-pre-line'>
          {payment.conditions}
        </p>
      ) : null}
    </article>
  );
};

const IncludeList = ({ title, items }: { title: string; items: string[] }) => {
  if (items.length === 0) return null;

  return (
    <section className='mt-6'>
      <h2
        className='text-base font-bold'
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {title}
      </h2>
      <ul className='mt-3 space-y-2'>
        {items.map((item) => (
          <li key={item} className='flex items-start gap-2 text-sm'>
            <Check
              className='mt-0.5 h-4 w-4 shrink-0 text-[#3346C1]'
              aria-hidden='true'
            />
            <span className='min-w-0'>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

const SetupSubscriptionCard = ({ payment }: { payment: PaymentConfig }) => {
  const setupAmount = payment.setupAmount ?? 0;
  const monthlyAmount = payment.monthlyAmount ?? 0;
  const todayAmount = payment.amount;
  const { total } = getTotalsFromNet(todayAmount, payment.vatRate);
  const setupIncludes = payment.setupIncludes?.filter(Boolean) ?? [];
  const monthlyIncludes = payment.monthlyIncludes?.filter(Boolean) ?? [];
  const excludes = payment.excludes?.filter(Boolean) ?? [];
  const checkoutPath = payment.checkoutPath?.trim() || GOOGLE_ADS_CHECKOUT_PATH;
  const stripeLink = payment.stripePaymentLink.trim();
  const ctaLabel = payment.cta?.trim() || 'Pagar ahora';
  const [isStartingCheckout, setIsStartingCheckout] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');

  const startCheckout = async () => {
    setCheckoutError('');
    setIsStartingCheckout(true);
    try {
      const response = await fetch(checkoutPath, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const data = (await response.json().catch(() => ({}))) as {
        url?: string;
        error?: string;
      };
      if (!response.ok || !data.url) {
        throw new Error(data.error || 'No se pudo crear el pago.');
      }
      window.location.href = data.url;
    } catch (error) {
      setCheckoutError(
        error instanceof Error ? error.message : 'No se pudo crear el pago.',
      );
      setIsStartingCheckout(false);
    }
  };

  return (
    <article>
      <h1
        className='text-2xl font-bold md:text-3xl'
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {payment.serviceName}
      </h1>

      <p className='mt-4 text-base leading-relaxed text-[#4d4d4c]'>
        {payment.description}
      </p>

      <div className='mt-6 rounded-lg bg-[rgb(237,239,247)] px-5 py-5'>
        <p
          className='text-2xl font-bold md:text-3xl'
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Hoy: {formatEuroWithVat(todayAmount)}
        </p>
        {payment.scheduleNote ? (
          <p className='mt-2 text-base font-bold leading-relaxed text-[#101010]'>
            {payment.scheduleNote}
          </p>
        ) : null}
        <p className='mt-2 text-lg font-bold text-[#101010]'>
          {payment.afterPriceLabel || 'Después'}:{' '}
          {formatEuroWithVat(monthlyAmount, ' / mes')}
        </p>

        <dl className='mt-4 space-y-2 text-sm'>
          <div className='flex justify-between gap-4'>
            <dt className='text-[#6f6f6d]'>
              {payment.setupLabel || 'Setup inicial (pago único)'}
            </dt>
            <dd className='font-medium'>{formatEuroWithVat(setupAmount)}</dd>
          </div>
          <div className='flex justify-between gap-4'>
            <dt className='text-[#6f6f6d]'>
              {payment.monthlyLabel || 'Gestión mensual'}
            </dt>
            <dd className='font-medium'>{formatEuroWithVat(monthlyAmount, ' / mes')}</dd>
          </div>
          <div className='flex justify-between gap-4 border-t border-[#3346C1]/15 pt-2 text-base'>
            <dt className='font-semibold'>Total hoy con IVA</dt>
            <dd className='font-bold'>{formatEuro(total)}</dd>
          </div>
        </dl>
      </div>

      <IncludeList
        title={
          payment.setupLabel
            ? 'Qué incluye la puesta en marcha'
            : 'Qué incluye el setup'
        }
        items={setupIncludes}
      />
      <IncludeList
        title={
          payment.monthlyLabel
            ? 'Qué incluye el mantenimiento mensual'
            : 'Qué incluye la gestión mensual'
        }
        items={monthlyIncludes}
      />

      {excludes.length > 0 ? (
        <section className='mt-6'>
          <h2
            className='text-base font-bold'
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Qué no incluye
          </h2>
          <ul className='mt-3 space-y-2'>
            {excludes.map((item) => (
              <li
                key={item}
                className='flex items-start gap-2 text-sm text-[#4d4d4c]'
              >
                <Minus
                  className='mt-0.5 h-4 w-4 shrink-0 text-[#6f6f6d]'
                  aria-hidden='true'
                />
                <span className='min-w-0'>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <div className='mt-8'>
        {stripeLink ? (
          <Button
            href={stripeLink}
            className='mt-0 !mx-0'
            rel='noopener noreferrer'
          >
            {ctaLabel}
          </Button>
        ) : (
          <>
            <Button
              className='mt-0 !mx-0'
              onClick={() => {
                void startCheckout();
              }}
              disabled={isStartingCheckout}
              isLoading={isStartingCheckout}
            >
              {ctaLabel}
            </Button>
            {checkoutError ? (
              <p className='mt-3 text-left text-sm text-accent'>
                {checkoutError}
              </p>
            ) : null}
          </>
        )}
      </div>

      {payment.conditions ? (
        <p className='mt-4 text-left text-xs leading-relaxed text-[#6f6f6d] whitespace-pre-line'>
          {payment.conditions}
        </p>
      ) : null}
    </article>
  );
};

export default Pago;
