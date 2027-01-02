import { useState, useEffect, lazy, Suspense } from 'react';
import type { CheckoutSelection, Lang, RouteState } from './types/site';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
import { CookieConsentBanner, CookiePreferencesModal } from './components/CookieBanner';
import { pathToRoute, routeToPath } from './seo/seoConfig';
import { usePageSeo } from './seo/usePageSeo';

const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
const FeaturesPage = lazy(() =>
  import('./pages/FeaturesPage').then((m) => ({ default: m.FeaturesPage }))
);
const SolutionsPage = lazy(() =>
  import('./pages/SolutionsPage').then((m) => ({ default: m.SolutionsPage }))
);
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const ToolsPage = lazy(() =>
  import('./pages/ToolsPage').then((m) => ({ default: m.ToolsPage }))
);
const BlogPage = lazy(() =>
  import('./pages/BlogPage').then((m) => ({ default: m.BlogPage }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);
const DemoAppPage = lazy(() =>
  import('./pages/DemoAppPage').then((m) => ({ default: m.DemoAppPage }))
);
const QrRedirectPage = lazy(() =>
  import('./pages/QrRedirectPage').then((m) => ({ default: m.QrRedirectPage }))
);
const VCardPublicPage = lazy(() =>
  import('./pages/VCardPublicPage').then((m) => ({ default: m.VCardPublicPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const CheckoutConfirmationPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutConfirmationPage }))
);
const CheckoutThankYouPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutThankYouPage }))
);
const BillingPage = lazy(() =>
  import('./pages/BillingPage').then((m) => ({ default: m.BillingPage }))
);
const AuthModal = lazy(() =>
  import('./components/AuthModal').then((m) => ({ default: m.AuthModal }))
);

function PageFallback() {
  return (
    <div
      className="min-h-[60vh] flex items-center justify-center bg-[#F7F9FC]"
      role="status"
      aria-live="polite"
    >
      <div className="h-8 w-8 rounded-full border-2 border-[#16B8A6]/30 border-t-[#16B8A6] animate-spin" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
      if (q === 'fr' || q === 'es' || q === 'en') return q;
    } catch {
      // ignore
    }
    return 'en';
  });
  const [qrRedirectCode, setQrRedirectCode] = useState<string | null>(() => {
    try {
      const code = new URLSearchParams(window.location.search).get('qr');
      return code && /^[a-zA-Z0-9_-]{1,32}$/.test(code) ? code : null;
    } catch {
      return null;
    }
  });
  const [vcardPublicCode, setVcardPublicCode] = useState<string | null>(() => {
    try {
      const code = new URLSearchParams(window.location.search).get('vcard');
      return code && /^[a-zA-Z0-9_-]{1,32}$/.test(code) ? code : null;
    } catch {
      return null;
    }
  });
  const [route, setRouteState] = useState<RouteState>(() => {
    try {
      return pathToRoute(window.location.pathname);
    } catch {
      return { page: 'home' };
    }
  });
  const [cookieOpen, setCookieOpen] = useState(false);
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    mode: 'login' | 'signup';
    selection?: CheckoutSelection;
  }>({
    open: false,
    mode: 'signup',
  });
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('localboost_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const navigate = (nextRoute: RouteState) => {
    setRouteState(nextRoute);
    try {
      const targetPath = routeToPath(nextRoute);
      if (window.location.pathname !== targetPath) {
        const search = lang !== 'en' ? `?lang=${lang}` : '';
        window.history.pushState({}, '', `${targetPath}${search}`);
      }
    } catch {
      // ignore history errors inside restricted sandboxes
    }
  };

  useEffect(() => {
    const onPopState = () => {
      try {
        setRouteState(pathToRoute(window.location.pathname));
      } catch {
        // ignore
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  usePageSeo(
    route,
    lang,
    Boolean(qrRedirectCode || vcardPublicCode || route.page === 'demo-app')
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('localboost_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', darkMode ? '#000000' : '#14213D');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((v) => !v);
  const openAuth = (mode: 'login' | 'signup', selection?: CheckoutSelection) =>
    setAuthModal({ open: true, mode, selection });

  if (qrRedirectCode) {
    return (
      <Suspense fallback={<PageFallback />}>
        <QrRedirectPage
          lang={lang}
          shortCode={qrRedirectCode}
          onExit={() => {
            setQrRedirectCode(null);
            try {
              window.history.replaceState({}, '', '/');
            } catch {
              // ignore
            }
            setRouteState({ page: 'home' });
          }}
        />
      </Suspense>
    );
  }

  if (vcardPublicCode) {
    return (
      <Suspense fallback={<PageFallback />}>
        <VCardPublicPage
          lang={lang}
          shortCode={vcardPublicCode}
          onExit={() => {
            setVcardPublicCode(null);
            try {
              window.history.replaceState({}, '', '/');
            } catch {
              // ignore
            }
            setRouteState({ page: 'home' });
          }}
        />
      </Suspense>
    );
  }

  if (route.page === 'demo-app') {
    return (
      <Suspense fallback={<PageFallback />}>
        <DemoAppPage
          lang={lang}
          initialView={route.view === 'admin' ? 'admin' : 'client'}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onNavigate={navigate}
          onLangChange={setLang}
          onOpenAuth={(mode) => openAuth(mode)}
        />
        {authModal.open && (
          <AuthModal
            lang={lang}
            open={authModal.open}
            initialMode={authModal.mode}
            selection={authModal.selection}
            onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
            onNavigate={navigate}
            onEnterDemoApp={(view) => {
              navigate({ page: 'demo-app', view });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
        <OfflineIndicator lang={lang} />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FC] text-[#202B3C] transition-colors duration-200">
      <Navbar
        lang={lang}
        route={route}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        onLangChange={setLang}
        onNavigate={navigate}
        onOpenAuth={openAuth}
      />

      <main className="flex-1">
        {route.page === 'home' ? (
          <HomePage lang={lang} onNavigate={navigate} onOpenAuth={openAuth} />
        ) : (
          <Suspense fallback={<PageFallback />}>
            {route.page === 'service' &&
              (route.serviceId === 'qr-codes' ||
              route.serviceId === 'vcard' ||
              route.serviceId === 'logo-studio' ||
              route.serviceId === 'email-signature' ? (
                <ToolsPage lang={lang} initialToolId={route.serviceId} onOpenAuth={openAuth} />
              ) : (
                <ServiceDetailPage
                  lang={lang}
                  serviceId={route.serviceId}
                  onNavigate={navigate}
                  onOpenAuth={openAuth}
                />
              ))}
            {route.page === 'features' && (
              <FeaturesPage lang={lang} onNavigate={navigate} onOpenAuth={openAuth} />
            )}
            {route.page === 'solutions' && (
              <SolutionsPage
                lang={lang}
                initialSolutionId={route.solutionId}
                onNavigate={navigate}
                onOpenAuth={openAuth}
              />
            )}
            {route.page === 'pricing' && (
              <PricingPage lang={lang} onNavigate={navigate} onOpenAuth={openAuth} />
            )}
            {route.page === 'tools' && (
              <ToolsPage lang={lang} initialToolId={route.toolId} onOpenAuth={openAuth} />
            )}
            {route.page === 'blog' && (
              <BlogPage lang={lang} initialSlug={route.articleSlug} onNavigate={navigate} />
            )}
            {route.page === 'legal' && (
              <LegalPage lang={lang} legalId={route.legalId} onNavigate={navigate} />
            )}
            {route.page === 'about' && (
              <AboutPage lang={lang} onNavigate={navigate} />
            )}
            {route.page === 'checkout' && (
              <CheckoutPage
                lang={lang}
                initialPlanId={route.planId}
                initialBilling={route.billing}
                onNavigate={navigate}
              />
            )}
            {route.page === 'checkout-confirmation' && (
              <CheckoutConfirmationPage
                lang={lang}
                orderRef={route.orderRef}
                onNavigate={navigate}
              />
            )}
            {route.page === 'checkout-thank-you' && (
              <CheckoutThankYouPage
                lang={lang}
                orderRef={route.orderRef}
                onNavigate={navigate}
              />
            )}
            {route.page === 'billing' && (
              <BillingPage lang={lang} onNavigate={navigate} />
            )}
          </Suspense>
        )}
      </main>

      <Footer
        lang={lang}
        onLangChange={setLang}
        onNavigate={navigate}
        onOpenCookiePrefs={() => setCookieOpen(true)}
      />

      <CookieConsentBanner lang={lang} onCustomize={() => setCookieOpen(true)} />

      {cookieOpen && (
        <Suspense fallback={null}>
          <CookiePreferencesModal
            lang={lang}
            open={cookieOpen}
            onClose={() => setCookieOpen(false)}
          />
        </Suspense>
      )}

      {authModal.open && (
        <Suspense fallback={null}>
          <AuthModal
            lang={lang}
            open={authModal.open}
            initialMode={authModal.mode}
            selection={authModal.selection}
            onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
            onNavigate={navigate}
            onEnterDemoApp={(view) => {
              navigate({ page: 'demo-app', view });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </Suspense>
      )}
      <OfflineIndicator lang={lang} />
    </div>
  );
}
