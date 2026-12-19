import { useState, useEffect } from 'react';
import type { Lang, RouteState } from './types/site';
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

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [route, setRoute] = useState<RouteState>({ page: 'home' });
  const [cookieOpen, setCookieOpen] = useState(false);
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'login' | 'signup' }>({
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

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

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
  const openAuth = (mode: 'login' | 'signup') => setAuthModal({ open: true, mode });

  if (route.page === 'demo-app') {
    return (
      <DemoAppPage
        lang={lang}
        initialView={route.view}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        onNavigate={setRoute}
        onLangChange={setLang}
      />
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
        onNavigate={setRoute}
        onOpenAuth={openAuth}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage lang={lang} onNavigate={setRoute} onOpenAuth={openAuth} />
        )}
        {route.page === 'service' && (
          <ServiceDetailPage
            lang={lang}
            serviceId={route.serviceId}
            onNavigate={setRoute}
            onOpenAuth={openAuth}
          />
        )}
        {route.page === 'features' && (
          <FeaturesPage lang={lang} onNavigate={setRoute} onOpenAuth={openAuth} />
        )}
        {route.page === 'solutions' && (
          <SolutionsPage
            lang={lang}
            initialSolutionId={route.solutionId}
            onNavigate={setRoute}
            onOpenAuth={openAuth}
          />
        )}
        {route.page === 'pricing' && (
          <PricingPage lang={lang} onNavigate={setRoute} onOpenAuth={openAuth} />
        )}
        {route.page === 'tools' && (
          <ToolsPage lang={lang} initialToolId={route.toolId} />
        )}
        {route.page === 'blog' && (
          <BlogPage lang={lang} initialSlug={route.articleSlug} />
        )}
        {route.page === 'legal' && (
          <LegalPage lang={lang} legalId={route.legalId} onNavigate={setRoute} />
        )}
      </main>

      <Footer
        lang={lang}
        onLangChange={setLang}
        onNavigate={setRoute}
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
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onEnterDemoApp={(view) => {
          setRoute({ page: 'demo-app', view });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
