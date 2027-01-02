import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Globe, Menu, X, ArrowRight, Moon, Sun } from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import { SERVICES_DATA } from '../data/servicesData';
import { UI_COPY, t } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  lang: Lang;
  route: RouteState;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onLangChange: (l: Lang) => void;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

const LANG_OPTIONS: Array<{ code: Lang; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'es', label: 'ES' },
];

export function Navbar({ lang, route, darkMode, onToggleDarkMode, onLangChange, onNavigate, onOpenAuth }: NavbarProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (toolsRef.current && !toolsRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const hrefFor = (next: RouteState) => {
    const base =
      next.page === 'home'
        ? '/'
        : next.page === 'features'
        ? '/features'
        : next.page === 'pricing'
        ? '/pricing'
        : next.page === 'blog'
        ? '/blog'
        : '/';
    return lang !== 'en' ? `${base}?lang=${lang}` : base;
  };
  const navLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, next: RouteState) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navGo(next);
  };
  const navGo = (next: RouteState) => {
    onNavigate(next);
    setServicesOpen(false);
    setToolsOpen(false);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const HIDDEN_SERVICE_IDS = ['card-scanner', 'qr-codes', 'vcard', 'logo-studio', 'email-signature'];
  const NAV_SERVICES = SERVICES_DATA.filter((service) => !HIDDEN_SERVICE_IDS.includes(service.id));

  const getServiceItem = (id: 'qr-codes' | 'card-scanner' | 'vcard' | 'logo-studio' | 'email-signature') =>
    SERVICES_DATA.find((service) => service.id === id)!;

  const FREE_TOOLS_ITEMS: Array<{
    id: 'qr-codes' | 'card-scanner' | 'vcard' | 'email-signature' | 'logo-studio';
    label: { en: string; fr: string; es: string };
    desc: { en: string; fr: string; es: string };
    route: RouteState;
  }> = [
    {
      id: 'qr-codes',
      label: getServiceItem('qr-codes').navLabel,
      desc: getServiceItem('qr-codes').subheadline,
      route: { page: 'tools', toolId: 'qr-codes' },
    },
    {
      id: 'card-scanner',
      label: getServiceItem('card-scanner').navLabel,
      desc: getServiceItem('card-scanner').subheadline,
      route: { page: 'service', serviceId: 'card-scanner' },
    },
    {
      id: 'vcard',
      label: getServiceItem('vcard').navLabel,
      desc: getServiceItem('vcard').subheadline,
      route: { page: 'tools', toolId: 'vcard' },
    },
    {
      id: 'email-signature',
      label: getServiceItem('email-signature').navLabel,
      desc: getServiceItem('email-signature').subheadline,
      route: { page: 'tools', toolId: 'email-signature' },
    },
    {
      id: 'logo-studio',
      label: getServiceItem('logo-studio').navLabel,
      desc: getServiceItem('logo-studio').subheadline,
      route: { page: 'tools', toolId: 'logo-studio' },
    },
  ];

  const isDarkHero = darkMode || (route.page === 'home' && !scrolled);
  const themeLabel = darkMode ? t(UI_COPY.nav.lightMode, lang) : t(UI_COPY.nav.darkMode, lang);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        darkMode
          ? 'bg-black/95 backdrop-blur-md border-b border-white/10'
          : isDarkHero
          ? 'bg-[#0B1426]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-white/95 backdrop-blur-md border-b border-[#E5EAF1]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href={hrefFor({ page: 'home' })}
          onClick={(e) => navLinkClick(e, { page: 'home' })}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#16B8A6] rounded-md"
          aria-label="LocalBoost Home"
        >
          <BrandLogo variant={isDarkHero ? 'light' : 'dark'} />
        </a>

        {/* Zone 2: Primary nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium" aria-label="Primary Navigation">
          <div className="relative" ref={servicesRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((v) => !v)}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                route.page === 'service'
                  ? 'text-[#16B8A6]'
                  : isDarkHero
                  ? 'text-slate-200 hover:text-white'
                  : 'text-[#334155] hover:text-[#14213D]'
              }`}
              aria-expanded={servicesOpen}
            >
              <span>{t(UI_COPY.nav.services, lang)}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-3 w-[560px] rounded-xl border border-[#E5EAF1] bg-white p-3 shadow-xl text-[#202B3C] animate-fade-up">
                <div className="grid grid-cols-2 gap-1">
                  {NAV_SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => navGo({ page: 'service', serviceId: service.id })}
                      className={`group flex flex-col items-start rounded-lg px-3.5 py-3 text-left transition-colors hover:bg-[#F7F9FC] ${
                        route.page === 'service' && route.serviceId === service.id ? 'bg-[#F0FDFA]' : ''
                      }`}
                    >
                      <span className="text-[11px] font-semibold text-[#0E7A6E] tabular-nums flex items-center gap-2">
                        <span>{t(service.navLabel, lang)}</span>
                      </span>
                      <span className="mt-0.5 text-xs leading-snug text-[#64748B] line-clamp-2">
                        {t(service.subheadline, lang)}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-[#E5EAF1] px-3 pt-2.5 text-xs">
                  <button
                    type="button"
                    onClick={() => navGo({ page: 'features' })}
                    className="inline-flex items-center gap-1 font-semibold text-[#14213D] hover:text-[#0E7A6E]"
                  >
                    {t(UI_COPY.nav.features, lang)}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navGo({ page: 'solutions' })}
                    className="text-[#64748B] hover:text-[#14213D]"
                  >
                    {t(UI_COPY.nav.solutions, lang)}
                  </button>
                </div>
              </div>
            )}
          </div>

          <a
            href={hrefFor({ page: 'features' })}
            onClick={(e) => navLinkClick(e, { page: 'features' })}
            className={`whitespace-nowrap shrink-0 transition-colors ${
              route.page === 'features'
                ? 'text-[#16B8A6]'
                : isDarkHero
                ? 'text-slate-200 hover:text-white'
                : 'text-[#334155] hover:text-[#14213D]'
            }`}
          >
            {t(UI_COPY.nav.features, lang)}
          </a>

          <a
            href={hrefFor({ page: 'pricing' })}
            onClick={(e) => navLinkClick(e, { page: 'pricing' })}
            className={`whitespace-nowrap shrink-0 transition-colors ${
              route.page === 'pricing'
                ? 'text-[#16B8A6]'
                : isDarkHero
                ? 'text-slate-200 hover:text-white'
                : 'text-[#334155] hover:text-[#14213D]'
            }`}
          >
            {t(UI_COPY.nav.pricing, lang)}
          </a>

          <div className="relative" ref={toolsRef}>
            <button
              type="button"
              onClick={() => setToolsOpen((v) => !v)}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                route.page === 'tools'
                  ? 'text-[#16B8A6]'
                  : isDarkHero
                  ? 'text-slate-200 hover:text-white'
                  : 'text-[#334155] hover:text-[#14213D]'
              }`}
              aria-expanded={toolsOpen}
            >
              <span>{t(UI_COPY.nav.tools, lang)}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`} />
            </button>

            {toolsOpen && (
              <div className="absolute left-0 top-full mt-3 w-[360px] rounded-xl border border-[#E5EAF1] bg-white p-3 shadow-xl text-[#202B3C] animate-fade-up">
                <div className="space-y-1">
                  {FREE_TOOLS_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navGo(item.route)}
                      className={`group flex w-full flex-col items-start rounded-lg px-3.5 py-3 text-left transition-colors hover:bg-[#F7F9FC] ${
                        (route.page === 'tools' && route.toolId === item.id) ||
                        (route.page === 'service' && route.serviceId === item.id)
                          ? 'bg-[#F0FDFA]'
                          : ''
                      }`}
                    >
                      <span className="text-[11px] font-semibold text-[#0E7A6E] flex items-center gap-2">
                        <span>{t(item.label, lang)}</span>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#0E7A6E]">
                          {lang === 'fr' ? '· Gratuit' : lang === 'es' ? '· Gratis' : '· Free'}
                        </span>
                      </span>
                      <span className="mt-0.5 text-xs leading-snug text-[#64748B] line-clamp-2">
                        {t(item.desc, lang)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href={hrefFor({ page: 'blog' })}
            onClick={(e) => navLinkClick(e, { page: 'blog' })}
            className={`whitespace-nowrap shrink-0 transition-colors ${
              route.page === 'blog'
                ? 'text-[#16B8A6]'
                : isDarkHero
                ? 'text-slate-200 hover:text-white'
                : 'text-[#334155] hover:text-[#14213D]'
            }`}
          >
            {t(UI_COPY.nav.blog, lang)}
          </a>
        </nav>

        {/* Zone 3: Language + Login + Primary Action */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={themeLabel}
            aria-pressed={darkMode}
            title={themeLabel}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors shrink-0 ${
              darkMode
                ? 'border-white/15 bg-white/5 text-[#F4B942] hover:bg-white/10'
                : isDarkHero
                ? 'border-white/15 text-slate-200 hover:bg-white/10 hover:text-white'
                : 'border-[#E5EAF1] text-[#334155] hover:bg-[#F7F9FC] hover:text-[#14213D]'
            }`}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide whitespace-nowrap shrink-0 px-2 py-1.5 rounded-md transition-colors ${
                isDarkHero ? 'text-slate-300 hover:text-white hover:bg-white/10' : 'text-[#475569] hover:text-[#14213D] hover:bg-[#F7F9FC]'
              }`}
              aria-label="Select Language"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang.toUpperCase()}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 w-24 rounded-lg border border-[#E5EAF1] bg-white p-1 shadow-lg">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => {
                      onLangChange(opt.code);
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-md px-3 py-1.5 text-xs font-medium ${
                      lang === opt.code ? 'bg-[#F0FDFA] text-[#0E7A6E]' : 'text-[#334155] hover:bg-[#F7F9FC]'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {lang === opt.code && <span>•</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className={`text-sm font-semibold whitespace-nowrap shrink-0 px-3 py-2 rounded-lg transition-colors ${
              isDarkHero
                ? 'text-slate-100 hover:bg-white/10 hover:text-white'
                : 'text-[#14213D] hover:bg-[#F7F9FC]'
            }`}
          >
            {lang === 'fr' ? 'Connexion' : lang === 'es' ? 'Iniciar sesión' : 'Sign In'}
          </button>

          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'fr' ? 'Inscription' : lang === 'es' ? 'Registrarse' : 'Sign Up'}
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label={themeLabel}
            aria-pressed={darkMode}
            title={themeLabel}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors ${
              darkMode
                ? 'border-white/15 bg-white/5 text-[#F4B942]'
                : isDarkHero
                ? 'border-white/15 text-slate-200 hover:bg-white/10'
                : 'border-[#E5EAF1] text-[#334155] hover:bg-[#F7F9FC]'
            }`}
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <div className="flex items-center rounded-md border border-current/15 overflow-hidden text-[11px] font-semibold">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLangChange(opt.code)}
                className={`px-2 py-1 transition-colors ${
                  lang === opt.code
                    ? 'bg-[#16B8A6] text-[#0B1426]'
                    : isDarkHero
                    ? 'text-slate-300'
                    : 'text-[#475569]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
              isDarkHero ? 'text-white hover:bg-white/10' : 'text-[#14213D] hover:bg-[#F7F9FC]'
            }`}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5EAF1] bg-white px-5 py-5 text-[#202B3C] shadow-lg max-h-[82vh] overflow-y-auto">
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-[#64748B] mb-2">{t(UI_COPY.nav.services, lang)}</p>
              <div className="grid grid-cols-1 gap-1">
                {NAV_SERVICES.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => navGo({ page: 'service', serviceId: service.id })}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#14213D] hover:bg-[#F7F9FC]"
                  >
                    <span>
                      {t(service.navLabel, lang)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#16B8A6]" />
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[#E5EAF1] pt-3">
              <p className="text-xs font-semibold text-[#64748B] mb-2">{t(UI_COPY.nav.tools, lang)}</p>
              <div className="grid grid-cols-1 gap-1">
                {FREE_TOOLS_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navGo(item.route)}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-[#14213D] hover:bg-[#F7F9FC]"
                  >
                    <span>{t(item.label, lang)}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0E7A6E]">
                      {lang === 'fr' ? 'Gratuit' : lang === 'es' ? 'Gratis' : 'Free'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-[#E5EAF1] pt-3 grid grid-cols-2 gap-2 text-sm font-medium">
              <button type="button" onClick={() => navGo({ page: 'features' })} className="rounded-lg px-3 py-2 text-left hover:bg-[#F7F9FC]">
                {t(UI_COPY.nav.features, lang)}
              </button>
              <button type="button" onClick={() => navGo({ page: 'solutions' })} className="rounded-lg px-3 py-2 text-left hover:bg-[#F7F9FC]">
                {t(UI_COPY.nav.solutions, lang)}
              </button>
              <button type="button" onClick={() => navGo({ page: 'pricing' })} className="rounded-lg px-3 py-2 text-left hover:bg-[#F7F9FC]">
                {t(UI_COPY.nav.pricing, lang)}
              </button>
              <button type="button" onClick={() => navGo({ page: 'blog' })} className="rounded-lg px-3 py-2 text-left hover:bg-[#F7F9FC]">
                {t(UI_COPY.nav.blog, lang)}
              </button>
            </div>

            <div className="border-t border-[#E5EAF1] pt-4 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('login');
                }}
                className="flex-1 rounded-lg border border-[#E5EAF1] px-4 py-2.5 text-sm font-semibold text-[#14213D]"
              >
                {lang === 'fr' ? 'Connexion' : lang === 'es' ? 'Iniciar sesión' : 'Sign In'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth('signup');
                }}
                className="flex-1 rounded-lg bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-[#0B1426]"
              >
                {lang === 'fr' ? 'Inscription' : lang === 'es' ? 'Registrarse' : 'Sign Up'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
