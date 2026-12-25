import { useState, useEffect } from 'react';
import type { CheckoutSelection, Lang, RouteState } from './types/site';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookiePreferencesModal } from './components/CookieBanner';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { SolutionsPage } from './pages/SolutionsPage';
import { PricingPage } from './pages/PricingPage';
import { ToolsPage } from './pages/ToolsPage';
import { BlogPage } from './pages/BlogPage';
import { LegalPage } from './pages/LegalPage';
import { DemoAppPage } from './pages/DemoAppPage';
import { QrRedirectPage } from './pages/QrRedirectPage';
import { VCardPublicPage } from './pages/VCardPublicPage';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
import { pathToRoute, routeToPath } from './seo/seoConfig';
import { usePageSeo } from './seo/usePageSeo';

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
    );
  }

  if (vcardPublicCode) {
    return (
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
    );
  }

  if (route.page === 'demo-app') {
    return (
      <>
        <DemoAppPage
          lang={lang}
          initialView="client"
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onNavigate={navigate}
          onLangChange={setLang}
        />
        <OfflineIndicator lang={lang} />
      </>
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
        {route.page === 'home' && (
          <HomePage lang={lang} onNavigate={navigate} onOpenAuth={openAuth} />
        )}
        {route.page === 'service' &&
          (route.serviceId === 'qr-codes' || route.serviceId === 'vcard' ? (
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
      </main>

      <Footer
        lang={lang}
        onLangChange={setLang}
        onNavigate={navigate}
        onOpenCookiePrefs={() => setCookieOpen(true)}
      />

      <CookiePreferencesModal
        lang={lang}
        open={cookieOpen}
        onClose={() => setCookieOpen(false)}
      />

      <AuthModal
        lang={lang}
        open={authModal.open}
        initialMode={authModal.mode}
        selection={authModal.selection}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onEnterDemoApp={(view) => {
          navigate({ page: 'demo-app', view });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
      <OfflineIndicator lang={lang} />
    </div>
  );
}
