import type { ReactNode } from 'react';
import { usePageMeta } from '../hooks/usePageMeta';
import { SpanishOnlyNotice } from '../redesign/prefs';
import { PageTop } from '../redesign/PageShell';
import {
  CONTACT_PATH,
  SITE_MAINTENANCE_PATH,
  SITE_SHOP_PATH,
  SITE_WEB_PATH,
  withSlash,
} from '../config/contact';
import {
  APP_MAINTENANCE_FROM,
  HOUR_PACKS,
  MAINTENANCE_PLANS,
  getHourPackPriceLabel,
  getHourPackRemainderCopy,
  getHourPackValidityCopy,
  getPlanPriceLabel,
} from '../config/maintenanceOffer';
import {
  formatEuro,
  GOOGLE_ADS_MONTHLY_AMOUNT,
  GOOGLE_ADS_SETUP_AMOUNT,
  GOOGLE_ADS_TODAY_AMOUNT,
} from '../config/payments';

const PROJECT_CONDITIONS_PATH = '/condiciones-del-proyecto';

const planWeb = MAINTENANCE_PLANS.find((plan) => plan.id === 'web');
const planNegocio = MAINTENANCE_PLANS.find((plan) => plan.id === 'negocio');
const planEcommerce = MAINTENANCE_PLANS.find((plan) => plan.id === 'ecommerce');

const ConditionList = ({ items }: { items: ReactNode[] }) => (
  <ul className='hm-terms'>
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);

const ConditionBlock = ({
  title,
  intro,
  href,
  hrefLabel,
  items,
}: {
  title: string;
  intro: ReactNode;
  href: string;
  hrefLabel: string;
  items: ReactNode[];
}) => (
  <article className='hm-terms-service hm-split'>
    <div>
      <h3>{title}</h3>
      <p>{intro}</p>
      <a href={href} className='hm-link'>
        {hrefLabel}
      </a>
    </div>
    <ConditionList items={items} />
  </article>
);

const CondicionesDelProyecto = () => {
  usePageMeta(PROJECT_CONDITIONS_PATH);

  return (
    <main className='hm hm-page'>
      <PageTop label='Condiciones del proyecto' title='Cómo se contrata y se paga.'>
        <p className='hm-lead'>
          Precio, plazos, qué entra y qué no: queda por escrito antes de empezar. Aquí tienes el resumen de cada servicio.
        </p>
        <div className='hm-actions'>
          <a href={withSlash(CONTACT_PATH)} className='hm-btn'>
            Pedir propuesta
          </a>
          <a href='/terminos-y-condiciones/' className='hm-link'>
            Términos y condiciones
          </a>
        </div>
      </PageTop>

      <section className='hm-bar hm-section'>
        <div className='hm-wrap hm-split'>
          <h2>Lo que aplica a todos</h2>
          <ConditionList
            items={[
              'El alcance, el precio y los plazos van por escrito en la propuesta o en la página de pago, antes de cobrar.',
              'Los precios se muestran sin IVA, salvo que se indique lo contrario. Se aplica el IVA vigente.',
              'Formas de pago: Stripe y transferencia bancaria, según el servicio.',
              'Si hace falta algo fuera de lo acordado, te damos precio antes de hacerlo.',
              'Los retrasos en enviarnos textos, fotos o accesos pueden mover la fecha prevista.',
              <>
                El marco legal de contratación está en los{' '}
                <a href='/terminos-y-condiciones/' className='hm-inline'>
                  términos y condiciones
                </a>
                .
              </>,
            ]}
          />
        </div>
      </section>

      <section className='hm-section hm-stone'>
        <div className='hm-wrap'>
          <h2>Condiciones por servicio</h2>
          <p className='hm-lead hm-under'>
            No todos se pagan igual. Elige el que te encaja y mira cómo funciona.
          </p>

          <div className='hm-terms-list'>
            <ConditionBlock
              title='Diseño web a medida'
              intro='Para un negocio que necesita una web propia, con precio y plazos en la propuesta.'
              href={withSlash(SITE_WEB_PATH)}
              hrefLabel='Ver diseño web'
              items={[
                'Garantía técnica de 60 días desde la publicación: corrección sin coste de fallos atribuibles a nuestra entrega dentro del alcance acordado. No incluye cambios de alcance, diseño o contenido, mantenimiento ni incidencias de terceros o servicios externos; no garantiza visitas, ventas o posicionamiento.',
                'Habitualmente: 50 % al empezar y 50 % antes de publicar. También se puede acordar otro fraccionamiento o pago único.',
                'Si llega el plazo estimado de la propuesta y aún no nos has enviado textos, fotos o accesos, el 50 % restante se cobra igual, aunque no se haya publicado. Cuando nos lleguen, estimamos una fecha nueva de entrega.',
                'Las rondas de cambios son las de la propuesta. Sirven para afinar lo acordado, no para añadir páginas o funciones nuevas.',
                'El plazo suele estar entre 1 y 3 semanas cuando tenemos textos y fotos, según la web. Cuenta desde el arranque pagado.',
                'El dominio es tuyo. Hosting para arrancar, confirmado en la propuesta.',
                'Tras el pago íntegro adquieres los derechos de uso. El mantenimiento mensual es opcional.',
              ]}
            />

            <ConditionBlock
              title='Tiendas online'
              intro='Catálogo, cobro y pedidos. El alcance concreto (productos, envíos, pasarela) va en la propuesta.'
              href={withSlash(SITE_SHOP_PATH)}
              hrefLabel='Ver tiendas online'
              items={[
                'Misma lógica de pago que una web a medida: 50 % al inicio y 50 % antes de publicar, salvo otro acuerdo.',
                'Si llega el plazo estimado de la propuesta y aún no nos has enviado textos, fotos o accesos, el 50 % restante se cobra igual, aunque no se haya publicado. Cuando nos lleguen, estimamos una fecha nueva de entrega.',
                'Plazo habitual: 2 a 4 semanas, según el catálogo y las funciones. Cuenta desde el arranque pagado.',
                'Incluye formación de 1 h para gestionar productos, pedidos y el día a día.',
                'El dominio es tuyo. Hosting para arrancar, confirmado en la propuesta.',
                'El mantenimiento de la tienda se valora aparte. No se activa solo por publicar.',
              ]}
            />

            <ConditionBlock
              title='Mantenimiento mensual'
              intro='Para dejar la web al día mes a mes. Los planes Web y Negocio se pagan por Stripe y no tienen permanencia. El hosting no está incluido.'
              href={`${SITE_MAINTENANCE_PATH}/#incluye`}
              hrefLabel='Ver mantenimiento'
              items={[
                planWeb
                  ? `Mantenimiento Web (Plan Base): ${getPlanPriceLabel(planWeb)}. Sin cambios de contenido incluidos. Respuesta laboral objetivo ≤ 48 h.`
                  : 'Mantenimiento Web (Plan Base): cuota mensual de mantenimiento técnico sin cambios de contenido.',
                planNegocio
                  ? `Mantenimiento Negocio: ${getPlanPriceLabel(planNegocio)}. Más prioridad y hasta 2 horas al mes. Respuesta laboral objetivo ≤ 24 h.`
                  : 'Mantenimiento Negocio: más prioridad y más horas al mes.',
                planEcommerce
                  ? `Mantenimiento Ecommerce: ${getPlanPriceLabel(planEcommerce)}. Antes revisamos la tienda para confirmar que el plan encaja. No se paga online hasta esa valoración.`
                  : 'Mantenimiento Ecommerce: se valora la tienda antes de aceptar el plan.',
                `Aplicaciones: desde ${formatEuro(APP_MAINTENANCE_FROM)} + IVA/mes, según arquitectura. Antes se revisa el stack.`,
                'Las horas de ese mes no pasan al siguiente.',
                'Rediseños, nuevas funcionalidades, desarrollos grandes, licencias de terceros, hosting y migraciones complejas no están incluidos. El trabajo que pase del tiempo del plan se valora y se presupuesta antes.',
                'El dominio es tuyo. El hosting o la plataforma los pagas tú. Copias de seguridad cuando la infraestructura lo permite.',
                'Puedes cancelar. Te dejamos accesos y copias; la web sigue siendo tuya.',
                'Algunos mantenimientos de clientes ya existentes pueden tener permanencia mínima, si así se acordó por escrito.',
              ]}
            />

            <ConditionBlock
              title='Bonos técnicos'
              intro='Horas de trabajo para arreglar o mejorar tu web. Pago único. Las usamos cuando las necesites.'
              href={`${SITE_MAINTENANCE_PATH}/#incluye`}
              hrefLabel='Ver mantenimiento'
              items={[
                ...HOUR_PACKS.map(
                  (pack) =>
                    `${pack.name}: ${getHourPackPriceLabel(pack)} (${formatEuro(pack.hourlyRate)}/hora).`,
                ),
                'Pago único por Stripe en la página de pago del bono.',
                'Las horas se descuentan según el tiempo real trabajado.',
                getHourPackValidityCopy(),
                getHourPackRemainderCopy(),
                'No superamos el bono sin tu aprobación.',
                'Antes de empezar revisamos la tarea. Si el bono no encaja, te lo decimos.',
              ]}
            />

            <ConditionBlock
              title='Google Ads con 36web'
              intro={
                <>
                  Hoy {formatEuro(GOOGLE_ADS_TODAY_AMOUNT)} + IVA (setup{' '}
                  {formatEuro(GOOGLE_ADS_SETUP_AMOUNT)} y primer mes{' '}
                  {formatEuro(GOOGLE_ADS_MONTHLY_AMOUNT)}). Después{' '}
                  {formatEuro(GOOGLE_ADS_MONTHLY_AMOUNT)} + IVA/mes.
                </>
              }
              href='/servicios/sem/'
              hrefLabel='Ver Google Ads'
              items={[
                'El pago se hace por Stripe: setup único y gestión mensual en el mismo checkout.',
                'Sin permanencia. Puedes cancelar.',
                'La inversión publicitaria en Google no está incluida. La pagas tú directamente a Google.',
                'Setup: configuración de cuenta y campaña, tracking básico, estructura, keywords, anuncios, lanzamiento y creación de landing page.',
                'Gestión mensual: revisión, optimización, palabras clave negativas, pujas y presupuesto, anuncios, informe básico y modificación de landing page para mejorar.',
              ]}
            />
          </div>
        </div>
      </section>

      <section className='hm-section'>
        <div className='hm-wrap hm-split'>
          <h2>Publicación, propiedad y garantía</h2>
          <ConditionList
            items={[
              'En un proyecto web o tienda, publicamos cuando validas la última revisión incluida y está el pago final.',
              'Con el pago íntegro adquieres los derechos de uso. El código y las metodologías de 36web siguen siendo de 36web, según los términos de contratación.',
              'Por defecto podemos mostrar el proyecto en el portfolio. Si necesitas confidencialidad, dilo antes de empezar.',
              'En proyectos web y tiendas entregados, 3 meses de garantía: corregimos gratis errores de programación de lo entregado. No incluye rediseños ni funciones nuevas.',
              'En mantenimiento y bonos, el trabajo se hace sobre las horas o el plan contratado. No sustituyen la garantía de un proyecto nuevo.',
            ]}
          />
        </div>
      </section>

      <section className='hm-section hm-close'>
        <div className='hm-wrap'>
          <h2>¿Dudas sobre cómo se paga tu caso?</h2>
          <p className='hm-lead hm-under'>
            Cuéntanos el servicio y te decimos por escrito qué entra, cuánto sale y cómo se cobra.
          </p>
          <div className='hm-actions'>
            <a href={withSlash(CONTACT_PATH)} className='hm-btn'>
              Pedir propuesta
            </a>
          </div>
        </div>
      </section>
      <SpanishOnlyNotice />
    </main>
  );
};

export default CondicionesDelProyecto;
