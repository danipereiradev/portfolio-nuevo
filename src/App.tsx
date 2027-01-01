import Breadcrumbs from './components/Breadcrumbs';
import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useScrollToHash } from './hooks/useScrollToHash';
import { useLandingScrollDepth } from './hooks/useLandingScrollDepth';
import { LanguageProvider } from './contexts/LanguageContext';
import { ContactModalProvider, useContactModal } from './contexts/ContactModalContext';
import Header from './redesign/SiteHeader';
import './redesign/redesign.css';
import './home/home.css';
import './home/pages.css';
import HomeHeader from './home/HomeHeader';
import HomeFooter from './home/HomeFooter';
import { PrefsProvider } from './redesign/prefs';
import Footer from './redesign/SiteFooter';
import MeasurementConsent from './components/MeasurementConsent';
import BackToTopButton from './components/BackToTopButton';
import WhatsAppButton from './components/WhatsAppButton';
import {
  isMaintenanceActive,
  isMaintenancePreviewPath,
} from './config/maintenance';
import {
  ABOUT_PATH,
  CONTACT_PATH,
  FORM_THANKS_PATH,
  SITE_MAINTENANCE_PATH,
  SITE_SHOP_PATH,
  SITE_APPS_PATH,
  SITE_WEB_PATH,
  SITE_WEB_PATH_N,
  PORTFOLIO_PATH,
  TALENT_PATH,
} from './config/contact';
import { BLOG_PATH } from './blog/posts';
import {
  isPaymentOrThankYouPath,
  THANK_YOU_PAGES,
  type ThankYouVariant,
} from './config/payments';

const TranquilidadCondiciones = lazy(() => import("./pages/TranquilidadCondiciones"));
const Home = lazy(() => import('./home/HomePage'));
const AboutV2 = lazy(() => import('./redesign/AboutV2'));
const ContactV2 = lazy(() => import('./redesign/ContactV2'));
const CasePage = lazy(() => import('./redesign/CasePages'));
const CasesIndex = lazy(() =>
  import('./redesign/CasePages').then((m) => ({ default: m.CasesIndex })),
);
const ServicePageV2 = lazy(() => import('./redesign/ServicePageV2'));
const ServicesIndex = lazy(() =>
  import('./redesign/ServicePageV2').then((m) => ({ default: m.ServicesIndex })),
);
const Blog = lazy(() =>
  import('./redesign/BlogV2').then((m) => ({ default: m.BlogIndex })),
);
const BlogPost = lazy(() => import('./redesign/BlogV2'));
const CondicionesDelProyecto = lazy(
  () => import('./pages/CondicionesDelProyecto'),
);
const LegalDocument = lazy(() => import('./redesign/LegalV2'));
const TrabajaConNosotros = lazy(() => import('./pages/TrabajaConNosotros'));
const PortfolioPage = lazy(() => import('./redesign/PortfolioV2'));
const ContactFormModal = lazy(() => import('./components/ContactFormModal'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Gracias = lazy(() => import('./pages/Gracias'));
const Maintenance = lazy(() => import('./pages/Maintenance'));
const Pago = lazy(() => import('./pages/Pago'));
const PagoGracias = lazy(() => import('./pages/PagoGracias'));
const SuscripcionGracias = lazy(() => import('./pages/SuscripcionGracias'));

const hasVisibleLaunchBootHero = () =>
  typeof document !== 'undefined' &&
  Boolean(document.querySelector('[data-lcp-boot-hero]:not([hidden])'));

const PageFallback = () => (
  <main
    className={`${
      hasVisibleLaunchBootHero()
        ? 'min-h-0'
        : 'min-h-[calc(100svh-var(--site-header-h))]'
    } bg-surface-base`}
    aria-busy='true'
    aria-live='polite'
  />
);

function AppContent() {
  useScrollToHash();
  useLandingScrollDepth();
  const { pathname } = useLocation();
  const { isOpen } = useContactModal();
  // Las condiciones del proyecto siguen como estaban: esa página no se toca.
  const isOldPage = pathname.startsWith('/condiciones-del-proyecto');

  if (isPaymentOrThankYouPath(pathname)) {
    return (
      <>
        <Header hideNav />
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path='/pago/gracias/tranquilidad-digital' element={<SuscripcionGracias />} />
            {(Object.keys(THANK_YOU_PAGES) as ThankYouVariant[]).map(
              (variant) => (
                <Route
                  key={variant}
                  path={THANK_YOU_PAGES[variant].path}
                  element={<PagoGracias variant={variant} />}
                />
              ),
            )}
            <Route path='/pago/tranquilidad-digital' element={<TranquilidadCondiciones />} />
            <Route path='/pago/:id' element={<Pago />} />
            <Route path='*' element={<Pago />} />
          </Routes>
        </Suspense>
      </>
    );
  }

  return (
    <>
      <div
        className={`relative bg-surface-base ${
          hasVisibleLaunchBootHero() ? '' : 'min-h-svh'
        }`}
      >
        {isOldPage ? <Header /> : <HomeHeader />}
        <Breadcrumbs />

        <div className='overflow-x-clip'>
          <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/servicios' element={<ServicesIndex />} />
            <Route path='/casos-de-exito' element={<CasesIndex />} />
            <Route path='/casos-de-exito/:slug' element={<CasePage />} />
            <Route path='/servicios/:slug' element={<ServicePageV2 />} />
            <Route path='/tranquilidad-digital' element={<ServicePageV2 slug='tranquilidad-digital' />} />
            <Route path={ABOUT_PATH} element={<AboutV2 />} />
            <Route path='/sobre-36web' element={<Navigate to='/' replace />} />
            <Route path={SITE_WEB_PATH} element={<ServicePageV2 slug='diseno-web' />} />
            <Route
              path={SITE_WEB_PATH_N}
              element={<Navigate to={SITE_WEB_PATH} replace />}
            />
            <Route path={SITE_SHOP_PATH} element={<ServicePageV2 slug='ecommerce' />} />
            <Route path={SITE_APPS_PATH} element={<ServicePageV2 slug='aplicaciones' />} />
            <Route
              path='/tienda-online'
              element={<Navigate to={SITE_SHOP_PATH} replace />}
            />
            <Route path={SITE_MAINTENANCE_PATH} element={<ServicePageV2 slug='mantenimiento-web' />} />
            <Route path={BLOG_PATH} element={<Blog />} />
            <Route path={`${BLOG_PATH}/:slug`} element={<BlogPost />} />
            {/* Landings de anuncios retiradas: redirigen al servicio equivalente. */}
            {[
              ['/landing-diseno-web', SITE_WEB_PATH],
              ['/landing-diseño-web', SITE_WEB_PATH],
              ['/landing-web-a-medida', SITE_WEB_PATH],
              ['/landing-web-psicologos', SITE_WEB_PATH],
              ['/landing-web-profesional', SITE_WEB_PATH],
              ['/landing-web-profesional-inmobiliarias', SITE_WEB_PATH],
              ['/landing-tiendas-online', SITE_SHOP_PATH],
              ['/landing-tienda-online', SITE_SHOP_PATH],
              ['/landing-mantenimiento-web', SITE_MAINTENANCE_PATH],
              ['/landing-mantenimiento-infra', SITE_MAINTENANCE_PATH],
              ['/landing-google-ads', '/servicios/sem'],
              ['/landing-tranquilidad-digital', '/tranquilidad-digital'],
            ].map(([from, to]) => (
              <Route key={from} path={from} element={<Navigate to={to} replace />} />
            ))}
            <Route
              path='/condiciones-del-proyecto'
              element={<CondicionesDelProyecto />}
            />
            <Route
              path='/politica-de-privacidad'
              element={
                <LegalDocument page='privacy' path='/politica-de-privacidad' />
              }
            />
            <Route
              path='/terminos-y-condiciones'
              element={
                <LegalDocument page='terms' path='/terminos-y-condiciones' />
              }
            />
            <Route
              path='/politica-de-cookies'
              element={<LegalDocument page='cookies' path='/politica-de-cookies' />}
            />
            <Route
              path='/aviso-legal'
              element={<LegalDocument page='legal' path='/aviso-legal' />}
            />
            <Route path={TALENT_PATH} element={<TrabajaConNosotros />} />
            <Route path={PORTFOLIO_PATH} element={<PortfolioPage />} />
            <Route path={CONTACT_PATH} element={<ContactV2 />} />
            <Route path={FORM_THANKS_PATH} element={<Gracias />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </Suspense>

        {isOldPage ? <Footer /> : <HomeFooter />}
      </div>
      {isOpen ? (
        <Suspense fallback={null}>
          <ContactFormModal />
        </Suspense>
      ) : null}
      <BackToTopButton />
      <WhatsAppButton />
    </div>
    </>
  );
}

function App() {
  const { pathname } = useLocation();

  if (isMaintenanceActive || isMaintenancePreviewPath(pathname)) {
    return (
      <Suspense
        fallback={
          <main className='min-h-screen bg-ink-dark' aria-busy='true' />
        }
      >
        <Maintenance />
      </Suspense>
    );
  }

  return (
    <LanguageProvider>
      <PrefsProvider>
        <ContactModalProvider>
          <AppContent />
          <MeasurementConsent />
        </ContactModalProvider>
      </PrefsProvider>
    </LanguageProvider>
  );
}

export default App;
