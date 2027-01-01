import { useState, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Briefcase,
  CreditCard,
  ArrowLeft,
  ArrowRight,
  Menu,
  X,
  Moon,
  Sun,
  ChevronDown,
  CheckCircle2,
  Clock,
  PhoneCall,
  Star,
  CalendarCheck,
  Sparkles,
  LogOut,
  LogIn,
  ShieldCheck,
  Globe,
  Users,
  MapPin,
  Lock,
  Palette,
  QrCode,
  IdCard,
  ScanLine,
  Wrench,
  Mail,
} from 'lucide-react';
import { useAuth, type AppUser as User } from '../../context/AuthContext';
import type { Lang, RouteState } from '../../types/site';
import type { EntitlementServiceId } from '../../types/rbac';
import { PLAN_DEFAULT_SERVICES, PLAN_LABELS, SERVICE_CATALOG } from '../../data/serviceCatalog';
import { BrandLogo } from '../BrandLogo';
import { UI_COPY, t } from '../../data/translations';
import { PWAInstallButton } from '../pwa/PWAInstallButton';
import { LocalSeoSuite } from '../platform/LocalSeoSuite';
import { AiWebsiteBuilderApp } from '../website-builder/AiWebsiteBuilderApp';
import { FieldServiceCrmApp } from '../crm/FieldServiceCrmApp';
import { ConnectedVoiceAiStudio } from '../crm/VoiceAiStudioView';
import { CardScannerServiceView } from '../platform/CoreServicesModules';
import { DynamicQrStudio } from '../DynamicQrStudio';
import { VCardCreatorStudio } from '../vcard/VCardCreatorStudio';
import { LogoStudioApp } from '../logo-studio/LogoStudioApp';
import { FreeLocalSeoTools } from '../FreeLocalSeoTools';
import { EmailSignatureStudioView } from '../platform/EmailSignatureStudioView';

export interface ClientPortalLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  score: string;
  reviews: number;
  plan: string;
  status: 'active' | 'pending';
}

export interface ClientPortalUpdate {
  id: string;
  title: string;
  category: string;
  at: string;
}

interface ClientPortalViewProps {
  lang: Lang;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onLangChange: (l: Lang) => void;
  onNavigate: (r: RouteState) => void;
  user: User | null;
  displayName?: string;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  locations: ClientPortalLocation[];
  activeLoc: ClientPortalLocation;
  onSelectLocation: (id: string) => void;
  updates: ClientPortalUpdate[];
}

type ClientTab =
  | 'overview'
  | 'results'
  | 'services'
  | 'subscription'
  | 'local-seo'
  | 'websites'
  | 'crm'
  | 'ai-voice'
  | 'card-scanner'
  | 'qr-codes'
  | 'vcard-creator'
  | 'email-signature'
  | 'logo-studio'
  | 'seo-tools';

const MONTHLY_TREND = [
  { month: { en: 'Jul', fr: 'Juil', es: 'Jul' }, calls: 42, leads: 18, reviews: 4 },
  { month: { en: 'Aug', fr: 'Août', es: 'Ago' }, calls: 58, leads: 24, reviews: 7 },
  { month: { en: 'Sep', fr: 'Sep', es: 'Sep' }, calls: 71, leads: 31, reviews: 9 },
  { month: { en: 'Oct', fr: 'Oct', es: 'Oct' }, calls: 89, leads: 39, reviews: 12 },
  { month: { en: 'Nov', fr: 'Nov', es: 'Nov' }, calls: 108, leads: 47, reviews: 15 },
  { month: { en: 'Dec', fr: 'Déc', es: 'Dic' }, calls: 126, leads: 56, reviews: 19 },
];

const COPY = {
  portalBadge: {
    en: 'Client Portal',
    fr: 'Espace Client',
    es: 'Portal Cliente',
  },
  managedNote: {
    en: 'Fully managed by our team — no settings or technical work needed on your side.',
    fr: 'Entièrement géré par notre équipe — aucun réglage technique à effectuer de votre côté.',
    es: 'Gestionado íntegramente por nuestro equipo — sin ajustes técnicos de tu parte.',
  },
  tabs: {
    overview: { en: 'Account Overview', fr: 'Vue d’ensemble', es: 'Resumen' },
    results: { en: 'Progress & Results', fr: 'Évolution & Résultats', es: 'Evolución y Resultados' },
    services: { en: 'My Services', fr: 'Mes services', es: 'Mis servicios' },
    subscription: { en: 'My Subscription', fr: 'Mon abonnement', es: 'Mi suscripción' },
  },
  welcome: {
    en: 'Welcome back',
    fr: 'Bienvenue dans votre espace',
    es: 'Bienvenido a tu espacio',
  },
  welcomeSub: {
    en: 'Track your active services, your account growth, and the real results generated for your business.',
    fr: 'Suivez vos services actifs, l’évolution de votre compte et les résultats obtenus pour votre activité.',
    es: 'Sigue tus servicios activos, tu evolución y los resultados obtenidos para tu negocio.',
  },
  signInPromptTitle: {
    en: 'Sign in to view your personal account',
    fr: 'Connectez-vous pour consulter votre compte',
    es: 'Inicia sesión para ver tu cuenta personal',
  },
  signInPromptBody: {
    en: 'Access is currently reserved for the administrator and explicitly authorized Google accounts ahead of the Hostinger / WordPress login rollout.',
    fr: 'L’accès est actuellement réservé au compte Google administrateur et aux utilisateurs autorisés avant la mise en place de l’accès dédié Hostinger / WordPress.',
    es: 'El acceso está reservado actualmente a la cuenta Google administradora y a los usuarios autorizados.',
  },
  backToSite: {
    en: 'Back to Website',
    fr: 'Retour au site',
    es: 'Volver al sitio',
  },
  viewPricing: {
    en: 'View Plans & Pricing',
    fr: 'Voir les tarifs',
    es: 'Ver precios',
  },
  requestUpgrade: {
    en: 'Explore plans',
    fr: 'Découvrir les formules',
    es: 'Explorar planes',
  },
  teamUpdatesTitle: {
    en: 'Recent updates from our team',
    fr: 'Dernières actions de notre équipe',
    es: 'Últimas acciones de nuestro equipo',
  },
  teamUpdatesEmpty: {
    en: 'Our team keeps your account optimized behind the scenes. New milestones and improvements will appear here.',
    fr: 'Notre équipe veille quotidiennement sur votre compte. Vos prochaines avancées apparaîtront ici.',
    es: 'Nuestro equipo cuida tu cuenta cada día. Los próximos avances aparecerán aquí.',
  },
  sampleTag: {
    en: 'Illustrative preview',
    fr: 'Aperçu indicatif',
    es: 'Vista ilustrativa',
  },
  activeStatus: {
    en: 'Active',
    fr: 'Actif',
    es: 'Activo',
  },
  pendingStatus: {
    en: 'In progress',
    fr: 'En cours',
    es: 'En curso',
  },
  includedStatus: {
    en: 'Managed by us',
    fr: 'Géré par notre équipe',
    es: 'Gestionado por nosotros',
  },
  optionalStatus: {
    en: 'Available add-on',
    fr: 'En option',
    es: 'Opcional',
  },
};

export function ClientPortalView({
  lang,
  darkMode,
  onToggleDarkMode,
  onLangChange,
  onNavigate,
  user,
  displayName,
  onSignIn,
  onSignOut,
  locations,
  activeLoc,
  onSelectLocation,
  updates,
}: ClientPortalViewProps) {
  const [tab, setTab] = useState<ClientTab>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [locDropdownOpen, setLocDropdownOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  const locRef = useRef<HTMLDivElement>(null);
  const accRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (locRef.current && !locRef.current.contains(e.target as Node)) setLocDropdownOpen(false);
      if (accRef.current && !accRef.current.contains(e.target as Node)) setAccountOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const { needsAdminSetup } = useAuth();
  const authorizedServices: EntitlementServiceId[] = user
    ? user.enabledServices
    : PLAN_DEFAULT_SERVICES.growth;
  const hasSvc = (id: EntitlementServiceId) => authorizedServices.includes(id);
  const hasLocalSeo = authorizedServices.some(
    (id) => id.startsWith('local_seo_') || id === 'schema_review_widgets',
  );
  const activePlanLabel = user ? PLAN_LABELS[user.planId][lang] : activeLoc.plan;

  const navItems: Array<{ id: ClientTab; icon: typeof LayoutDashboard; label: string }> = [
    { id: 'overview', icon: LayoutDashboard, label: t(COPY.tabs.overview, lang) },
    ...(hasLocalSeo
      ? [{ id: 'local-seo' as ClientTab, icon: MapPin, label: lang === 'fr' ? 'SEO Local & Avis' : 'Local SEO & Reviews' }]
      : []),
    ...(hasSvc('websites_studio')
      ? [{ id: 'websites' as ClientTab, icon: Globe, label: 'WEB SITES' }]
      : []),
    ...(hasSvc('crm_field_suite')
      ? [{ id: 'crm' as ClientTab, icon: Users, label: 'CRM & Tools' }]
      : []),
    ...(hasSvc('ai_voice_studio')
      ? [{ id: 'ai-voice' as ClientTab, icon: PhoneCall, label: lang === 'fr' ? 'IA Vocale' : 'AI Voice' }]
      : []),
    ...(hasSvc('card_scanner')
      ? [{ id: 'card-scanner' as ClientTab, icon: ScanLine, label: lang === 'fr' ? 'Scanner Cartes' : 'Card Scanner' }]
      : []),
    ...(hasSvc('qr_codes_dynamic')
      ? [{ id: 'qr-codes' as ClientTab, icon: QrCode, label: lang === 'fr' ? 'Codes QR' : 'QR Codes' }]
      : []),
    ...(hasSvc('vcard_creator')
      ? [{ id: 'vcard-creator' as ClientTab, icon: IdCard, label: 'vCard' }]
      : []),
    { id: 'email-signature' as ClientTab, icon: Mail, label: lang === 'fr' ? 'Signatures e-mail' : lang === 'es' ? 'Firmas correo' : 'Email Signatures' },
    ...(hasSvc('logo_studio')
      ? [{ id: 'logo-studio' as ClientTab, icon: Palette, label: lang === 'fr' ? 'Logo Studio' : 'Logo Studio' }]
      : []),
    ...(hasSvc('free_seo_tools')
      ? [{ id: 'seo-tools' as ClientTab, icon: Wrench, label: lang === 'fr' ? '9 Outils SEO' : '9 SEO Tools' }]
      : []),
    { id: 'results', icon: TrendingUp, label: t(COPY.tabs.results, lang) },
    { id: 'services', icon: Briefcase, label: t(COPY.tabs.services, lang) },
    { id: 'subscription', icon: CreditCard, label: t(COPY.tabs.subscription, lang) },
  ];

  const resolveToolTab = (serviceId: EntitlementServiceId): ClientTab | null => {
    if (serviceId.startsWith('local_seo_') || serviceId === 'schema_review_widgets') return 'local-seo';
    if (serviceId === 'websites_studio') return 'websites';
    if (serviceId === 'crm_field_suite') return 'crm';
    if (serviceId === 'ai_voice_studio') return 'ai-voice';
    if (serviceId === 'card_scanner') return 'card-scanner';
    if (serviceId === 'qr_codes_dynamic') return 'qr-codes';
    if (serviceId === 'vcard_creator') return 'vcard-creator';
    if (serviceId === 'logo_studio') return 'logo-studio';
    if (serviceId === 'free_seo_tools') return 'seo-tools';
    return null;
  };

  const subscribedServices = SERVICE_CATALOG.map((entry) => ({
    id: entry.id,
    icon: entry.group === 'local_seo' ? MapPin : entry.group === 'web_brand' ? Globe : entry.group === 'crm_voice' ? Users : Sparkles,
    active: authorizedServices.includes(entry.id),
    name: entry.title,
    summary: entry.description,
    impact: entry.quotaLabel ?? { en: 'Authorized access', fr: 'Accès autorisé', es: 'Acceso autorizado' },
    toolTab: entry.id === 'logo_studio' ? ('logo-studio' as ClientTab) : resolveToolTab(entry.id),
  }));

  const maxCalls = Math.max(...MONTHLY_TREND.map((m) => m.calls));

  const goPricing = () => {
    onNavigate({ page: 'pricing' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSidebar = () => (
    <div className="flex flex-col h-full">
      <div className="px-5 h-16 border-b border-white/10 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="LocalBoost Home"
        >
          <BrandLogo variant="light" />
        </button>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-300 hover:bg-white/10"
          aria-label="Close navigation"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Location selector (only if client has locations) */}
      <div className="p-3.5 border-b border-white/10 shrink-0 space-y-2.5">
        <div className="flex items-center gap-2 px-1 text-[11px] font-semibold text-[#16B8A6]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
          <span>{t(COPY.portalBadge, lang)}</span>
        </div>

        <div className="relative" ref={locRef}>
          <button
            type="button"
            onClick={() => locations.length > 1 && setLocDropdownOpen((v) => !v)}
            className="w-full flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] px-3 py-2 text-left transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="h-7 w-7 rounded-md bg-[#16B8A6]/18 text-[#16B8A6] font-display text-xs font-bold flex items-center justify-center shrink-0">
                {activeLoc.name.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white truncate">{activeLoc.name}</p>
                <p className="text-[11px] text-slate-400 truncate">{activeLoc.city}</p>
              </div>
            </div>
            {locations.length > 1 && (
              <ChevronDown className={`h-3.5 w-3.5 text-slate-400 shrink-0 transition-transform ${locDropdownOpen ? 'rotate-180' : ''}`} />
            )}
          </button>

          {locDropdownOpen && locations.length > 1 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 z-30 rounded-xl border border-white/12 bg-[#0F1B33] p-1.5 shadow-2xl space-y-0.5">
              {locations.map((loc) => (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => {
                    onSelectLocation(loc.id);
                    setLocDropdownOpen(false);
                  }}
                  className={`w-full flex items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                    loc.id === activeLoc.id ? 'bg-[#16B8A6]/20 text-white' : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{loc.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{loc.city} · {loc.plan}</p>
                  </div>
                  {loc.id === activeLoc.id && <CheckCircle2 className="h-3.5 w-3.5 text-[#16B8A6] shrink-0" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Simple, calm Client Navigation — zero settings or technical items */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setTab(item.id);
                setMobileNavOpen(false);
              }}
              className={`w-full flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors ${
                active
                  ? 'bg-[#16B8A6]/15 text-white border border-[#16B8A6]/35'
                  : 'text-slate-400 border border-transparent hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#16B8A6]' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}

        <div className="pt-4 mt-4 border-t border-white/10 px-2">
          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 space-y-2">
            <p className="text-[11px] font-semibold text-white">
              {lang === 'fr' ? 'Accompagnement dédié' : lang === 'es' ? 'Soporte dedicado' : 'Dedicated Care'}
            </p>
            <p className="text-[11px] leading-relaxed text-slate-400">
              {t(COPY.managedNote, lang)}
            </p>
          </div>
        </div>
      </nav>

      {/* Bottom controls */}
      <div className="p-3.5 border-t border-white/10 space-y-2.5 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-xs">
            {(['en', 'fr', 'es'] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLangChange(code)}
                className={`px-2 py-1 rounded uppercase font-semibold transition-colors ${
                  lang === code ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-pressed={darkMode}
            aria-label={darkMode ? t(UI_COPY.nav.lightMode, lang) : t(UI_COPY.nav.darkMode, lang)}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 transition-colors ${
              darkMode ? 'bg-white/10 text-[#F4B942]' : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
        </div>

        <PWAInstallButton lang={lang} variant="sidebar" />

        <button
          type="button"
          onClick={() => {
            onNavigate({ page: 'home' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t(COPY.backToSite, lang)}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#202B3C] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 bg-[#0B1426] text-slate-300 shrink-0 sticky top-0 h-screen border-r border-white/10">
        {renderSidebar()}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[82vw] bg-[#0B1426] text-slate-300 h-full shadow-2xl">
            {renderSidebar()}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E5EAF1] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5EAF1] text-[#14213D]"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-lg font-bold text-[#14213D] truncate">
                {navItems.find((item) => item.id === tab)?.label ?? t(COPY.tabs.overview, lang)}
              </h1>
              <p className="hidden sm:block text-[11px] text-[#64748B] truncate">
                {activeLoc.name} · {activeLoc.city}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={goPricing}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3 py-1.5 text-xs font-semibold text-[#14213D] hover:border-[#16B8A6] transition-colors"
            >
              <span>{t(COPY.viewPricing, lang)}</span>
            </button>

            <div className="relative" ref={accRef}>
              <button
                type="button"
                onClick={() => setAccountOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5EAF1] bg-white px-2.5 py-1.5 text-xs hover:bg-[#F7F9FC] transition-colors"
              >
                <span className="h-6 w-6 rounded-md bg-[#14213D] text-[#16B8A6] font-display font-bold flex items-center justify-center text-[11px]">
                  {user ? (user.email?.charAt(0).toUpperCase() || 'C') : 'C'}
                </span>
                <span className="hidden sm:inline font-semibold text-[#14213D]">
                  {user ? (lang === 'fr' ? 'Mon compte' : lang === 'es' ? 'Mi cuenta' : 'My Account') : t(COPY.portalBadge, lang)}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 rounded-xl border border-[#E5EAF1] bg-white p-1.5 shadow-xl text-xs">
                  <div className="px-3 py-2 border-b border-[#E5EAF1]">
                    <p className="font-semibold text-[#14213D] truncate">
                      {user ? (displayName || activeLoc.name) : activeLoc.name}
                    </p>
                    <p className="text-[11px] text-[#64748B] mt-0.5 truncate">
                      {user ? (user.email || '') : t(COPY.sampleTag, lang)}
                    </p>
                  </div>

                  {user ? (
                    <button
                      type="button"
                      onClick={async () => {
                        setAccountOpen(false);
                        await onSignOut();
                      }}
                      className="w-full text-left rounded-lg px-3 py-2 font-medium text-rose-600 hover:bg-[#F7F9FC] flex items-center justify-between"
                    >
                      <span>{lang === 'fr' ? 'Déconnexion' : lang === 'es' ? 'Cerrar sesión' : 'Sign out'}</span>
                      <LogOut className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={async () => {
                        setAuthBusy(true);
                        await onSignIn();
                        setAuthBusy(false);
                        setAccountOpen(false);
                      }}
                      className="w-full text-left rounded-lg px-3 py-2 font-semibold text-[#0E7A6E] hover:bg-[#F7F9FC] flex items-center justify-between disabled:opacity-60"
                    >
                      <span>{authBusy ? '...' : (lang === 'fr' ? 'Connexion sécurisée' : lang === 'es' ? 'Acceso seguro' : 'Sign In')}</span>
                      <LogIn className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setAccountOpen(false);
                      goPricing();
                    }}
                    className="w-full text-left rounded-lg px-3 py-2 font-medium text-[#334155] hover:bg-[#F7F9FC] flex items-center justify-between"
                  >
                    <span>{t(COPY.viewPricing, lang)}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1220px] w-full mx-auto space-y-6">
          {/* Notice when not signed in */}
          {!user && (
            <div className="rounded-2xl border border-[#16B8A6]/35 bg-[#F0FDFA] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <p className="text-sm font-bold text-[#14213D]">{t(COPY.signInPromptTitle, lang)}</p>
                <p className="text-xs leading-relaxed text-[#334155]">{t(COPY.signInPromptBody, lang)}</p>
              </div>
              <button
                type="button"
                disabled={authBusy}
                onClick={async () => {
                  setAuthBusy(true);
                  await onSignIn();
                  setAuthBusy(false);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2.5 text-xs font-bold text-white dark:text-[#0B1426] hover:opacity-90 transition-colors shrink-0 disabled:opacity-60"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>
                  {needsAdminSetup
                    ? lang === 'fr' ? 'Connexion / Configurer Admin' : 'Sign in / Admin setup'
                    : lang === 'fr' ? 'Connexion sécurisée' : lang === 'es' ? 'Acceso seguro' : 'Secure Sign In'}
                </span>
              </button>
            </div>
          )}

          {/* OVERVIEW TAB */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="rounded-2xl bg-[#0B1426] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-semibold text-[#16B8A6]">
                    {t(COPY.portalBadge, lang)} · {activePlanLabel}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {t(COPY.welcome, lang)}{user && displayName ? `, ${displayName.split(' ')[0]}` : ''}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {t(COPY.welcomeSub, lang)}
                  </p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-4 lg:w-72 shrink-0 space-y-1.5">
                  <p className="text-xs font-semibold text-[#16B8A6]">
                    {lang === 'fr' ? 'Statut du compte' : lang === 'es' ? 'Estado de la cuenta' : 'Account status'}
                  </p>
                  <p className="text-sm font-bold text-white flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>
                      {activeLoc.status === 'active'
                        ? (lang === 'fr' ? 'Actif & suivi par notre équipe' : lang === 'es' ? 'Activo y cuidado por nuestro equipo' : 'Active & managed by our team')
                        : (lang === 'fr' ? 'Mise en place en cours' : lang === 'es' ? 'Configuración en curso' : 'Onboarding in progress')}
                    </span>
                  </p>
                </div>
              </div>

              {/* Results KPI row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 tabular-nums">
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#64748B]">
                      {lang === 'fr' ? 'Appels accueillis' : lang === 'es' ? 'Llamadas atendidas' : 'Calls Greeted'}
                    </span>
                    <PhoneCall className="h-4 w-4 text-[#16B8A6]" />
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-[#14213D]">126</p>
                  <p className="mt-1 text-xs font-medium text-emerald-600">+17% {lang === 'fr' ? 'ce mois' : lang === 'es' ? 'este mes' : 'this month'}</p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#64748B]">
                      {lang === 'fr' ? 'Demandes qualifiées' : lang === 'es' ? 'Solicitudes captadas' : 'New Requests'}
                    </span>
                    <CalendarCheck className="h-4 w-4 text-[#16B8A6]" />
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-[#14213D]">56</p>
                  <p className="mt-1 text-xs font-medium text-emerald-600">+19% {lang === 'fr' ? 'ce mois' : lang === 'es' ? 'este mes' : 'this month'}</p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#64748B]">
                      {lang === 'fr' ? 'Avis clients suivis' : lang === 'es' ? 'Reseñas seguidas' : 'Customer Reviews'}
                    </span>
                    <Star className="h-4 w-4 text-[#F4B942]" />
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-[#14213D]">{activeLoc.reviews}</p>
                  <p className="mt-1 text-xs font-medium text-emerald-600">+19 {lang === 'fr' ? 'récemment' : lang === 'es' ? 'recientes' : 'recently'}</p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#64748B]">
                      {lang === 'fr' ? 'Temps gagné estimé' : lang === 'es' ? 'Tiempo ahorrado' : 'Est. Time Saved'}
                    </span>
                    <Clock className="h-4 w-4 text-[#16B8A6]" />
                  </div>
                  <p className="mt-2 font-display text-3xl font-extrabold text-[#0E7A6E]">14h</p>
                  <p className="mt-1 text-xs text-[#64748B]">{lang === 'fr' ? 'sur les 30 derniers jours' : lang === 'es' ? 'últimos 30 días' : 'last 30 days'}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* 6-month trend */}
                <div className="lg:col-span-2 rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#14213D]">
                        {lang === 'fr' ? 'Votre évolution sur 6 mois' : lang === 'es' ? 'Tu evolución en 6 meses' : '6-Month Growth Trend'}
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        {lang === 'fr' ? 'Progression mensuelle des appels accueillis et des demandes reçues.' : lang === 'es' ? 'Progresión mensual de llamadas atendidas y solicitudes.' : 'Monthly progression of greeted calls and customer requests.'}
                      </p>
                    </div>
                    {!user && (
                      <span className="text-[11px] font-medium text-[#64748B]">{t(COPY.sampleTag, lang)}</span>
                    )}
                  </div>
                  <div className="grid grid-cols-6 gap-3 items-end h-44 pt-4">
                    {MONTHLY_TREND.map((row) => {
                      const pct = Math.max(18, Math.round((row.calls / maxCalls) * 100));
                      const leadPct = Math.max(10, Math.round((row.leads / maxCalls) * 100));
                      return (
                        <div key={row.month.en} className="flex flex-col items-center gap-2 h-full justify-end">
                          <span className="text-[11px] font-semibold text-[#14213D] tabular-nums">{row.calls}</span>
                          <div className="w-full max-w-[44px] h-full flex items-end justify-center gap-1">
                            <div
                              style={{ height: `${pct}%` }}
                              className="w-1/2 rounded-t-md bg-[#14213D]"
                              title={`${row.calls}`}
                            />
                            <div
                              style={{ height: `${leadPct}%` }}
                              className="w-1/2 rounded-t-md bg-[#16B8A6]"
                              title={`${row.leads}`}
                            />
                          </div>
                          <span className="text-[11px] text-[#64748B]">{t(row.month, lang)}</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap items-center gap-5 text-xs text-[#64748B] pt-1">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-xs bg-[#14213D]" />
                      {lang === 'fr' ? 'Appels accueillis' : lang === 'es' ? 'Llamadas atendidas' : 'Calls greeted'}
                    </span>
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-xs bg-[#16B8A6]" />
                      {lang === 'fr' ? 'Demandes reçues' : lang === 'es' ? 'Solicitudes recibidas' : 'New requests'}
                    </span>
                  </div>
                </div>

                {/* Team updates */}
                <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#16B8A6]" />
                    <h3 className="font-display text-base font-bold text-[#14213D]">
                      {t(COPY.teamUpdatesTitle, lang)}
                    </h3>
                  </div>
                  {updates.length === 0 ? (
                    <p className="text-xs leading-relaxed text-[#64748B]">
                      {t(COPY.teamUpdatesEmpty, lang)}
                    </p>
                  ) : (
                    <ul className="divide-y divide-[#E5EAF1]">
                      {updates.slice(0, 5).map((u) => (
                        <li key={u.id} className="py-2.5 flex items-start justify-between gap-2 text-xs">
                          <div className="flex items-start gap-2 min-w-0">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span className="text-[#202B3C] font-medium leading-snug">{u.title}</span>
                          </div>
                          <span className="text-[10px] text-[#64748B] shrink-0">{u.at}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <button
                    type="button"
                    onClick={() => setTab('services')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7A6E] hover:underline pt-1"
                  >
                    <span>{lang === 'fr' ? 'Voir mes services actifs' : lang === 'es' ? 'Ver mis servicios activos' : 'View my active services'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* RESULTS & EVOLUTION TAB */}
          {tab === 'results' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-2">
                <h2 className="font-display text-xl font-bold text-[#14213D]">
                  {lang === 'fr' ? 'Des résultats clairs et mesurables' : lang === 'es' ? 'Resultados claros y medibles' : 'Clear, measurable progress'}
                </h2>
                <p className="text-sm text-[#64748B] max-w-2xl">
                  {lang === 'fr'
                    ? 'Nous suivons l’impact concret de nos services sur votre activité : plus de clients accueillis sans effort, moins d’appels perdus et davantage de temps libre pour votre métier.'
                    : lang === 'es'
                      ? 'Medimos el impacto real en tu negocio: más clientes atendidos, menos llamadas perdidas y más tiempo libre.'
                      : 'We track the real impact on your business: more callers welcomed smoothly, fewer missed opportunities, and more time for your work.'}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5EAF1] bg-white overflow-x-auto">
                <table className="w-full text-left text-sm min-w-[540px]">
                  <thead className="border-b border-[#E5EAF1] bg-[#F7F9FC] text-xs font-semibold text-[#14213D]">
                    <tr>
                      <th className="py-3.5 px-5">{lang === 'fr' ? 'Période' : lang === 'es' ? 'Periodo' : 'Month'}</th>
                      <th className="py-3.5 px-4">{lang === 'fr' ? 'Appels accueillis' : lang === 'es' ? 'Llamadas atendidas' : 'Calls Greeted'}</th>
                      <th className="py-3.5 px-4">{lang === 'fr' ? 'Demandes enregistrées' : lang === 'es' ? 'Solicitudes' : 'Requests Saved'}</th>
                      <th className="py-3.5 px-5">{lang === 'fr' ? 'Nouveaux avis' : lang === 'es' ? 'Nuevas reseñas' : 'New Reviews'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5EAF1] text-xs sm:text-sm tabular-nums">
                    {[...MONTHLY_TREND].reverse().map((row) => (
                      <tr key={row.month.en} className="hover:bg-[#F7F9FC] transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-[#14213D]">{t(row.month, lang)} 2026</td>
                        <td className="py-3.5 px-4 text-[#202B3C]">{row.calls}</td>
                        <td className="py-3.5 px-4 text-[#0E7A6E] font-semibold">{row.leads}</td>
                        <td className="py-3.5 px-5 text-[#202B3C]">+{row.reviews}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 space-y-1.5">
                  <p className="text-xs font-semibold text-[#0E7A6E]">
                    {lang === 'fr' ? 'Score de visibilité' : lang === 'es' ? 'Nivel de visibilidad' : 'Visibility Score'}
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#14213D]">{activeLoc.score}</p>
                  <p className="text-xs text-[#64748B]">
                    {lang === 'fr' ? 'Suivi et amélioré chaque mois par notre équipe.' : lang === 'es' ? 'Supervisado y mejorado cada mes.' : 'Monitored and improved continuously by our team.'}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 space-y-1.5">
                  <p className="text-xs font-semibold text-[#0E7A6E]">
                    {lang === 'fr' ? 'Tranquillité d’esprit' : lang === 'es' ? 'Tranquilidad diaria' : 'Peace of Mind'}
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#14213D]">24/7</p>
                  <p className="text-xs text-[#64748B]">
                    {lang === 'fr' ? 'Chaque client reçoit une réponse chaleureuse même quand vous êtes occupé.' : lang === 'es' ? 'Cada cliente recibe atención incluso cuando estás ocupado.' : 'Every caller is greeted warmly even while you are busy.'}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5EAF1] bg-white p-5 space-y-1.5">
                  <p className="text-xs font-semibold text-[#0E7A6E]">
                    {lang === 'fr' ? 'Sérénité totale' : lang === 'es' ? 'Sin complicaciones' : 'Zero Hassle'}
                  </p>
                  <p className="font-display text-3xl font-extrabold text-[#14213D]">100%</p>
                  <p className="text-xs text-[#64748B]">
                    {lang === 'fr' ? 'Tous les réglages et optimisations sont pris en charge pour vous.' : lang === 'es' ? 'Nos encargamos de todos los ajustes por ti.' : 'Every adjustment and optimization is handled for you.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SUBSCRIBED SERVICES TAB */}
          {tab === 'services' && (
            <div className="space-y-6">
              <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#14213D]">
                    {lang === 'fr' ? 'Vos services & accompagnement' : lang === 'es' ? 'Tus servicios activos' : 'Your Services'}
                  </h2>
                  <p className="text-sm text-[#64748B] mt-1">
                    {t(COPY.managedNote, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={goPricing}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16B8A6] px-4 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors shrink-0"
                >
                  <span>{t(COPY.viewPricing, lang)}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {subscribedServices.map((srv) => {
                  const Icon = srv.icon;
                  return (
                    <div key={srv.id} className="rounded-2xl border border-[#E5EAF1] bg-white p-6 flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="h-10 w-10 rounded-xl bg-[#0B1426] text-[#16B8A6] flex items-center justify-center shrink-0">
                            <Icon className="h-5 w-5" />
                          </div>
                          <span
                            className={`text-xs font-semibold ${
                              srv.active ? 'text-emerald-600' : 'text-[#64748B]'
                            }`}
                          >
                            {srv.active ? t(COPY.activeStatus, lang) : t(COPY.optionalStatus, lang)}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#14213D]">{t(srv.name, lang)}</h3>
                          <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{t(srv.summary, lang)}</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-[#E5EAF1] flex items-center justify-between gap-3 text-xs">
                        {srv.active ? (
                          <>
                            <span className="font-medium text-[#14213D]">{t(srv.impact, lang)}</span>
                            {srv.toolTab ? (
                              <button
                                type="button"
                                onClick={() => setTab(srv.toolTab!)}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#16B8A6] px-3 py-1.5 font-bold text-[#0B1426] hover:bg-[#19ccb8]"
                              >
                                <span>{lang === 'fr' ? 'Ouvrir' : lang === 'es' ? 'Abrir' : 'Open'}</span>
                                <ArrowRight className="h-3 w-3" />
                              </button>
                            ) : (
                              <span className="text-[#0E7A6E] font-semibold">{t(COPY.includedStatus, lang)}</span>
                            )}
                          </>
                        ) : (
                          <>
                            <span className="text-[#64748B] inline-flex items-center gap-1">
                              <Lock className="h-3 w-3" />
                              {lang === 'fr' ? 'Non activé par l’administrateur' : 'Locked by administrator'}
                            </span>
                            <button
                              type="button"
                              onClick={goPricing}
                              className="font-semibold text-[#0E7A6E] hover:underline"
                            >
                              {t(COPY.requestUpgrade, lang)} →
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* AUTHORIZED TOOL WORKSPACES */}
          {tab === 'local-seo' && hasLocalSeo && (
            <LocalSeoSuite
              lang={lang}
              businessName={user?.companyName || activeLoc.name}
              allowedServices={authorizedServices}
              canEdit={Boolean(user)}
            />
          )}
          {tab === 'websites' && hasSvc('websites_studio') && (
            <AiWebsiteBuilderApp lang={lang} businessName={user?.companyName || activeLoc.name} onAction={() => {}} />
          )}
          {tab === 'crm' && hasSvc('crm_field_suite') && (
            <FieldServiceCrmApp lang={lang} onLog={() => {}} />
          )}
          {tab === 'ai-voice' && hasSvc('ai_voice_studio') && (
            <ConnectedVoiceAiStudio lang={lang} onLog={() => {}} />
          )}
          {tab === 'card-scanner' && hasSvc('card_scanner') && (
            <CardScannerServiceView lang={lang} businessName={user?.companyName || activeLoc.name} onAction={() => {}} />
          )}
          {tab === 'qr-codes' && hasSvc('qr_codes_dynamic') && (
            <DynamicQrStudio lang={lang} businessName={user?.companyName || activeLoc.name} locationId={activeLoc.id} locationPersisted={false} onAction={() => {}} compact />
          )}
          {tab === 'vcard-creator' && hasSvc('vcard_creator') && (
            <VCardCreatorStudio
              lang={lang}
              defaultCompany={user?.companyName || activeLoc.name}
              onSendToQrStep={() => setTab('qr-codes')}
              onAction={() => {}}
            />
          )}
          {tab === 'email-signature' && (
            <EmailSignatureStudioView
              lang={lang}
              businessName={user?.companyName || activeLoc.name}
              address={activeLoc.address || ''}
              city={activeLoc.city || ''}
              onAction={() => {}}
            />
          )}
          {tab === 'logo-studio' && hasSvc('logo_studio') && (
            <LogoStudioApp lang={lang} />
          )}
          {tab === 'seo-tools' && hasSvc('free_seo_tools') && (
            <FreeLocalSeoTools lang={lang} embedded />
          )}

          {/* SUBSCRIPTION TAB */}
          {tab === 'subscription' && (
            <div className="space-y-6 max-w-3xl">
              <div className="rounded-2xl bg-[#0B1426] text-white p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#16B8A6]">
                      {lang === 'fr' ? 'Formule actuelle' : lang === 'es' ? 'Plan actual' : 'Current Plan'}
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-extrabold">{activeLoc.plan}</h2>
                    <p className="mt-1 text-sm text-slate-300">
                      {activeLoc.name} · {activeLoc.city}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" />
                    {activeLoc.status === 'active' ? t(COPY.activeStatus, lang) : t(COPY.pendingStatus, lang)}
                  </span>
                </div>

                <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="text-slate-400">{lang === 'fr' ? 'Services actifs' : lang === 'es' ? 'Servicios activos' : 'Active services'}</p>
                    <p className="mt-1 text-base font-bold text-white">
                      {subscribedServices.filter((s) => s.active).length} / {subscribedServices.length}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">{lang === 'fr' ? 'Gestion technique' : lang === 'es' ? 'Gestión técnica' : 'Technical management'}</p>
                    <p className="mt-1 text-base font-bold text-white">
                      {lang === 'fr' ? 'Incluse' : lang === 'es' ? 'Incluida' : 'Included'}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400">{lang === 'fr' ? 'Suivi & rapport' : lang === 'es' ? 'Seguimiento' : 'Progress tracking'}</p>
                    <p className="mt-1 text-base font-bold text-white">
                      {lang === 'fr' ? 'En continu' : lang === 'es' ? 'Continuo' : 'Ongoing'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 space-y-4">
                <h3 className="font-display text-lg font-bold text-[#14213D]">
                  {lang === 'fr' ? 'Ce qui est pris en charge dans votre abonnement' : lang === 'es' ? 'Lo que incluye tu suscripción' : 'Included in your subscription'}
                </h3>
                <ul className="space-y-2.5 text-sm text-[#334155]">
                  {subscribedServices.filter((s) => s.active).map((srv) => (
                    <li key={srv.id} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-[#14213D]">{t(srv.name, lang)}</strong> — {t(srv.impact, lang)}
                      </span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                    <span>
                      {lang === 'fr'
                        ? 'Mises à jour, accompagnement et suivi régulier par notre équipe.'
                        : lang === 'es'
                          ? 'Actualizaciones, acompañamiento y seguimiento continuo por nuestro equipo.'
                          : 'Updates, ongoing care, and regular progress reviews by our team.'}
                    </span>
                  </li>
                </ul>

                <div className="pt-4 border-t border-[#E5EAF1] flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[#64748B]">
                    {lang === 'fr'
                      ? 'Vous souhaitez ajouter un service ou changer de formule ?'
                      : lang === 'es'
                        ? '¿Quieres añadir un servicio o cambiar de plan?'
                        : 'Looking to add a service or switch plans?'}
                  </p>
                  <button
                    type="button"
                    onClick={goPricing}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#14213D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1e3158] transition-colors"
                  >
                    <span>{t(COPY.viewPricing, lang)}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="border-t border-[#E5EAF1] bg-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#64748B]">
          <span>© {new Date().getFullYear()} LocalBoost · {t(COPY.portalBadge, lang)}</span>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={goPricing} className="hover:text-[#14213D]">
              {t(UI_COPY.nav.pricing, lang)}
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'legal', legalId: 'privacy' })} className="hover:text-[#14213D]">
              {lang === 'fr' ? 'Confidentialité' : 'Privacy'}
            </button>
            <button type="button" onClick={() => onNavigate({ page: 'legal', legalId: 'contact' })} className="hover:text-[#14213D]">
              Contact
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
