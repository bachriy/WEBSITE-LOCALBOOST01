import { useEffect, useMemo, useState } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  CheckCircle2,
  CreditCard,
  Lock,
  Check,
  Building2,
} from 'lucide-react';
import type { CheckoutSelection, Lang } from '../types/site';
import { PRICING_TIERS, WEBSITE_PLANS } from '../data/contentData';
import { t } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  lang: Lang;
  open: boolean;
  initialMode: 'login' | 'signup';
  selection?: CheckoutSelection;
  onClose: () => void;
  onEnterDemoApp: (view: 'client') => void;
}

type PlanFamily = 'website' | 'saas';
type BillingCycle = 'monthly' | 'quarterly' | 'annual' | 'buyout';

const COPY = {
  loginTitle: {
    en: 'Sign in to LocalBoost',
    fr: 'Connexion sécurisée à LocalBoost',
    es: 'Inicia sesión en LocalBoost',
  },
  signupTitle: {
    en: 'Subscribe & create your account',
    fr: 'Souscrire & créer votre compte',
    es: 'Suscríbete y crea tu cuenta',
  },
  step1: {
    en: '1. Plan & Checkout',
    fr: '1. Formule & paiement',
    es: '1. Plan y pago',
  },
  step2: {
    en: '2. Account Signup',
    fr: '2. Inscription compte',
    es: '2. Registro',
  },
  websiteTab: {
    en: 'PRO & 3D Websites',
    fr: 'Sites Web PRO & 3D',
    es: 'Webs PRO y 3D',
  },
  saasTab: {
    en: 'LocalBoost Platform',
    fr: 'Plateforme LocalBoost',
    es: 'Plataforma LocalBoost',
  },
  monthly: { en: 'Monthly', fr: 'Mensuel', es: 'Mensual' },
  quarterly: { en: 'Quarterly', fr: 'Trimestriel', es: 'Trimestral' },
  annual: { en: 'Annual', fr: 'Annuel', es: 'Anual' },
  buyout: { en: 'One-time buyout', fr: 'Achat unique', es: 'Compra única' },
  companyLabel: {
    en: 'Business name',
    fr: 'Nom de votre entreprise',
    es: 'Nombre del negocio',
  },
  companyPlaceholder: {
    en: 'e.g. Martin Plumbing & Heating',
    fr: 'ex. Plomberie Martin & Fils',
    es: 'ej. Fontanería Martín',
  },
  emailLabel: {
    en: 'Work email',
    fr: 'E-mail professionnel',
    es: 'Correo profesional',
  },
  emailPlaceholder: {
    en: 'contact@yourbusiness.com',
    fr: 'contact@votre-entreprise.fr',
    es: 'contacto@tunegocio.com',
  },
  paymentTitle: {
    en: 'Payment method (Stripe / WooCommerce ready)',
    fr: 'Paiement sécurisé (Stripe / WooCommerce prêt)',
    es: 'Método de pago (Stripe / WooCommerce)',
  },
  paymentNote: {
    en: 'Preview mode: no real card charge is processed here. Your selected plan is prepared for checkout once live billing keys are connected.',
    fr: 'Mode aperçu : aucun débit bancaire réel n’est effectué ici. Votre formule est préparée pour le paiement dès l’activation des clés Stripe / WooCommerce.',
    es: 'Modo vista previa: no se realiza ningún cargo real. Tu plan queda preparado para el cobro cuando se conecte Stripe / WooCommerce.',
  },
  continueToSignup: {
    en: 'Continue to account signup',
    fr: 'Continuer vers l’inscription',
    es: 'Continuar al registro',
  },
  backToPlan: {
    en: 'Change plan',
    fr: 'Modifier la formule',
    es: 'Cambiar plan',
  },
  googleBtn: {
    en: 'Continue with Google',
    fr: 'Continuer avec Google',
    es: 'Continuar con Google',
  },
  signingIn: {
    en: 'Connecting securely...',
    fr: 'Connexion sécurisée en cours...',
    es: 'Conectando...',
  },
  securityNote: {
    en: 'Protected by Google Sign-In and server-verified role rules. Clients get their dedicated read/tracking portal (without settings); administrator controls activate strictly for verified admin accounts.',
    fr: 'Protégé par la connexion Google et des règles serveur strictes. Les clients accèdent à leur espace dédié de suivi (sans accès aux paramètres) ; les droits administrateur s’activent uniquement pour le compte vérifié autorisé.',
    es: 'Protegido por inicio de sesión con Google y reglas verificadas en el servidor. Los clientes acceden a su portal de seguimiento (sin ajustes); el control de administrador solo se activa para la cuenta verificada.',
  },
  signedInAs: { en: 'Signed in as', fr: 'Connecté en tant que', es: 'Conectado como' },
  openWorkspace: { en: 'Open Workspace', fr: 'Ouvrir mon espace', es: 'Abrir mi espacio' },
  signOut: { en: 'Sign out', fr: 'Se déconnecter', es: 'Cerrar sesión' },
  totalDue: { en: 'Selected total', fr: 'Total sélectionné', es: 'Total seleccionado' },
  noSetupFee: {
    en: 'Zero setup fee · 30-day guarantee',
    fr: '0 $ de frais de mise en place · Garantie 30 jours',
    es: 'Sin cuota de alta · Garantía 30 días',
  },
  clientScope: {
    en: 'Access level: Client Portal (results, services & subscription tracking — no technical settings)',
    fr: 'Accès inclus : Espace Client (suivi des résultats, services et abonnement — sans paramètres techniques)',
    es: 'Nivel de acceso: Portal Cliente (resultados, servicios y suscripción — sin ajustes técnicos)',
  },
  adminScope: {
    en: 'Verified role: Administrator (full workspace & settings access)',
    fr: 'Rôle vérifié : Administrateur (accès complet à l’application et aux paramètres)',
    es: 'Rol verificado: Administrador (acceso completo a la aplicación y ajustes)',
  },
};

export function AuthModal({
  lang,
  open,
  initialMode,
  selection,
  onClose,
  onEnterDemoApp,
}: AuthModalProps) {
  const { user, isAdmin, signInWithGoogle, logout } = useAuth();
  const [step, setStep] = useState<'plan' | 'auth'>(initialMode === 'signup' ? 'plan' : 'auth');
  const [family, setFamily] = useState<PlanFamily>('website');
  const [selectedWebPlanId, setSelectedWebPlanId] = useState<string>('web-standard');
  const [selectedSaasPlanId, setSelectedSaasPlanId] = useState<string>('professional');
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [businessName, setBusinessName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [paymentReadyAck, setPaymentReadyAck] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setError('');

    if (initialMode === 'login') {
      setStep('auth');
      return;
    }

    setStep('plan');
    if (selection?.source === 'website-plan') {
      setFamily('website');
      if (selection.planId && WEBSITE_PLANS.some((p) => p.id === selection.planId)) {
        setSelectedWebPlanId(selection.planId);
      }
      setBilling(selection.billing === 'buyout' ? 'buyout' : 'monthly');
    } else if (selection?.source === 'saas-plan') {
      setFamily('saas');
      const paidTier =
        selection.planId && PRICING_TIERS.some((p) => p.id === selection.planId && p.id !== 'free')
          ? selection.planId
          : 'professional';
      setSelectedSaasPlanId(paidTier);
      setBilling(
        selection.billing === 'quarterly' || selection.billing === 'annual'
          ? selection.billing
          : 'annual',
      );
    } else if (selection?.serviceId === 'websites') {
      setFamily('website');
      setSelectedWebPlanId('web-standard');
      setBilling('monthly');
    } else if (selection?.source === 'service') {
      setFamily('saas');
      setSelectedSaasPlanId('professional');
      setBilling('annual');
    } else {
      setFamily('website');
      setSelectedWebPlanId('web-standard');
      setBilling('monthly');
    }
  }, [open, initialMode, selection]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const paidSaasTiers = useMemo(() => PRICING_TIERS.filter((tier) => tier.id !== 'free'), []);

  const currentSummary = useMemo(() => {
    if (family === 'website') {
      const plan = WEBSITE_PLANS.find((p) => p.id === selectedWebPlanId) ?? WEBSITE_PLANS[1];
      const baseAmount = billing === 'buyout' ? plan.buyout : plan.monthly;
      const isBuyout = billing === 'buyout';
      return {
        title: `${lang === 'fr' ? 'Site Web' : lang === 'es' ? 'Web' : 'Website'} ${t(plan.name, lang)}`,
        subtitle: t(plan.pages, lang),
        priceDisplay: `$${baseAmount.toLocaleString()}`,
        cycleSuffix: isBuyout
          ? lang === 'fr'
            ? 'paiement unique'
            : lang === 'es'
            ? 'pago único'
            : 'one-time'
          : lang === 'fr'
          ? '/mois'
          : lang === 'es'
          ? '/mes'
          : '/mo',
      };
    }

    const tier = paidSaasTiers.find((p) => p.id === selectedSaasPlanId) ?? paidSaasTiers[1];
    const cycle: 'monthly' | 'quarterly' | 'annual' =
      billing === 'quarterly' || billing === 'annual' ? billing : 'monthly';
    return {
      title: `LocalBoost ${t(tier.name, lang)}`,
      subtitle: t(tier.audience, lang),
      priceDisplay: `$${tier[cycle].toLocaleString()}`,
      cycleSuffix:
        cycle === 'quarterly'
          ? lang === 'fr' ? '/fiche/trim.' : lang === 'es' ? '/local/trim.' : '/loc/qtr'
          : cycle === 'annual'
          ? lang === 'fr' ? '/fiche/an' : lang === 'es' ? '/local/año' : '/loc/yr'
          : lang === 'fr' ? '/fiche/mois' : lang === 'es' ? '/local/mes' : '/loc/mo',
    };
  }, [family, selectedWebPlanId, selectedSaasPlanId, billing, lang, paidSaasTiers]);

  if (!open) return null;

  const persistPendingOrder = () => {
    try {
      localStorage.setItem(
        'localboost_pending_subscription',
        JSON.stringify({
          family,
          planId: family === 'website' ? selectedWebPlanId : selectedSaasPlanId,
          billing,
          businessName: businessName.trim(),
          contactEmail: contactEmail.trim(),
          updatedAt: new Date().toISOString(),
        }),
      );
    } catch {
      // ignore storage errors
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    if (initialMode === 'signup') persistPendingOrder();
    setBusy(true);
    const res = await signInWithGoogle();
    setBusy(false);
    if (res.ok) {
      onClose();
      onEnterDemoApp('client');
    } else if (res.error) {
      setError(
        lang === 'fr'
          ? 'La connexion Google a été annulée ou bloquée par le navigateur.'
          : lang === 'es'
          ? 'El inicio de sesión con Google fue cancelado o bloqueado.'
          : 'Google sign-in was cancelled or blocked by the browser.',
      );
    }
  };

  const handleProceedToAuth = () => {
    setError('');
    persistPendingOrder();
    setStep('auth');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/70 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className={`relative w-full ${
          step === 'plan' ? 'max-w-xl' : 'max-w-md'
        } rounded-2xl border border-[#E5EAF1] bg-white p-6 sm:p-7 shadow-2xl animate-fade-up my-auto`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#14213D]"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <BrandLogo variant="dark" />
        <h2 className="mt-4 font-display text-2xl font-bold text-[#14213D]">
          {initialMode === 'signup' ? COPY.signupTitle[lang] : COPY.loginTitle[lang]}
        </h2>

        {initialMode === 'signup' && (
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setStep('plan')}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                step === 'plan'
                  ? 'bg-[#14213D] text-white'
                  : 'bg-[#F7F9FC] text-[#475569] hover:text-[#14213D]'
              }`}
            >
              {COPY.step1[lang]}
            </button>
            <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8]" />
            <button
              type="button"
              onClick={() => {
                persistPendingOrder();
                setStep('auth');
              }}
              className={`rounded-lg px-3 py-1.5 transition-colors ${
                step === 'auth'
                  ? 'bg-[#14213D] text-white'
                  : 'bg-[#F7F9FC] text-[#475569] hover:text-[#14213D]'
              }`}
            >
              {COPY.step2[lang]}
            </button>
          </div>
        )}

        {step === 'plan' && initialMode === 'signup' ? (
          <div className="mt-5 space-y-4">
            {/* Family switch */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] p-1">
              <button
                type="button"
                onClick={() => {
                  setFamily('website');
                  setBilling('monthly');
                }}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                  family === 'website'
                    ? 'bg-[#14213D] text-white'
                    : 'text-[#475569] hover:text-[#14213D]'
                }`}
              >
                {COPY.websiteTab[lang]}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFamily('saas');
                  setBilling('annual');
                }}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                  family === 'saas'
                    ? 'bg-[#14213D] text-white'
                    : 'text-[#475569] hover:text-[#14213D]'
                }`}
              >
                {COPY.saasTab[lang]}
              </button>
            </div>

            {/* Plan cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {family === 'website'
                ? WEBSITE_PLANS.map((plan) => {
                    const active = selectedWebPlanId === plan.id;
                    const price = billing === 'buyout' ? plan.buyout : plan.monthly;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedWebPlanId(plan.id)}
                        className={`rounded-xl border p-3.5 text-left transition-all ${
                          active
                            ? 'border-[#16B8A6] bg-[#F0FDFA] ring-1 ring-[#16B8A6]'
                            : 'border-[#E5EAF1] bg-white hover:border-[#94A3B8]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display text-sm font-bold text-[#14213D]">
                            {t(plan.name, lang)}
                          </span>
                          {active && <Check className="h-4 w-4 text-[#0E7A6E] shrink-0" />}
                        </div>
                        <p className="mt-1 font-display text-xl font-extrabold text-[#14213D] tabular-nums">
                          ${price.toLocaleString()}
                          {billing !== 'buyout' && (
                            <span className="text-[11px] font-normal text-[#64748B]">
                              {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-[11px] text-[#64748B] leading-snug">
                          {t(plan.pages, lang)}
                        </p>
                      </button>
                    );
                  })
                : paidSaasTiers.map((tier) => {
                    const active = selectedSaasPlanId === tier.id;
                    const cycle: 'monthly' | 'quarterly' | 'annual' =
                      billing === 'quarterly' || billing === 'annual' ? billing : 'monthly';
                    const shortSuffix =
                      cycle === 'quarterly'
                        ? lang === 'fr' ? '/trim.' : lang === 'es' ? '/trim.' : '/qtr'
                        : cycle === 'annual'
                        ? lang === 'fr' ? '/an' : lang === 'es' ? '/año' : '/yr'
                        : lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo';
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedSaasPlanId(tier.id)}
                        className={`rounded-xl border p-3.5 text-left transition-all ${
                          active
                            ? 'border-[#16B8A6] bg-[#F0FDFA] ring-1 ring-[#16B8A6]'
                            : 'border-[#E5EAF1] bg-white hover:border-[#94A3B8]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display text-sm font-bold text-[#14213D]">
                            {t(tier.name, lang)}
                          </span>
                          {active && <Check className="h-4 w-4 text-[#0E7A6E] shrink-0" />}
                        </div>
                        <p className="mt-1 font-display text-xl font-extrabold text-[#14213D] tabular-nums">
                          ${tier[cycle].toLocaleString()}
                          <span className="text-[11px] font-normal text-[#64748B]">
                            {shortSuffix}
                          </span>
                        </p>
                        <p className="mt-1 text-[11px] text-[#64748B] leading-snug">
                          {tier.locations} {lang === 'fr' ? 'fiche(s)' : lang === 'es' ? 'local(es)' : 'loc.'}
                        </p>
                      </button>
                    );
                  })}
            </div>

            {/* Billing toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-lg bg-[#F7F9FC] border border-[#E5EAF1] p-0.5 text-xs font-semibold">
                {family === 'website'
                  ? (['monthly', 'buyout'] as const).map((cycle) => (
                      <button
                        key={cycle}
                        type="button"
                        onClick={() => setBilling(cycle)}
                        className={`px-3 py-1.5 rounded-md transition-colors ${
                          billing === cycle
                            ? 'bg-[#14213D] text-white'
                            : 'text-[#475569] hover:text-[#14213D]'
                        }`}
                      >
                        {COPY[cycle][lang]}
                      </button>
                    ))
                  : (['monthly', 'quarterly', 'annual'] as const).map((cycle) => (
                      <button
                        key={cycle}
                        type="button"
                        onClick={() => setBilling(cycle)}
                        className={`px-3 py-1.5 rounded-md transition-colors ${
                          billing === cycle
                            ? 'bg-[#14213D] text-white'
                            : 'text-[#475569] hover:text-[#14213D]'
                        }`}
                      >
                        {COPY[cycle][lang]}
                      </button>
                    ))}
              </div>
              <span className="text-[11px] font-medium text-[#0E7A6E]">{COPY.noSetupFee[lang]}</span>
            </div>

            {/* Business info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-[#334155] inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5 text-[#64748B]" />
                  {COPY.companyLabel[lang]}
                </span>
                <input
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={COPY.companyPlaceholder[lang]}
                  className="w-full rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs text-[#14213D] focus:border-[#16B8A6] focus:outline-none"
                />
              </label>
              <label className="space-y-1 text-xs">
                <span className="font-semibold text-[#334155]">{COPY.emailLabel[lang]}</span>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder={COPY.emailPlaceholder[lang]}
                  className="w-full rounded-lg border border-[#E5EAF1] bg-white px-3 py-2 text-xs text-[#14213D] focus:border-[#16B8A6] focus:outline-none"
                />
              </label>
            </div>

            {/* Order summary + Payment preview */}
            <div className="rounded-xl bg-[#0B1426] text-white p-4 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold text-[#16B8A6]">{COPY.totalDue[lang]}</p>
                  <p className="font-display text-base font-bold text-white">{currentSummary.title}</p>
                  <p className="text-[11px] text-slate-300">{currentSummary.subtitle}</p>
                </div>
                <div className="text-right tabular-nums shrink-0">
                  <p className="font-display text-2xl font-extrabold text-white">
                    {currentSummary.priceDisplay}
                  </p>
                  <p className="text-[11px] text-slate-300">{currentSummary.cycleSuffix}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-start gap-2.5 text-[11px] leading-relaxed text-slate-300">
                <CreditCard className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">{COPY.paymentTitle[lang]}</p>
                  <p className="mt-0.5">{COPY.paymentNote[lang]}</p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleProceedToAuth}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-3 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
            >
              <Lock className="h-4 w-4" />
              <span>{COPY.continueToSignup[lang]}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="text-[11px] text-[#64748B] leading-relaxed">{COPY.clientScope[lang]}</p>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {initialMode === 'signup' && (
              <div className="rounded-xl border border-[#16B8A6]/35 bg-[#F0FDFA] p-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold text-[#0E7A6E]">{currentSummary.title}</p>
                  <p className="text-xs font-bold text-[#14213D] tabular-nums">
                    {currentSummary.priceDisplay} {currentSummary.cycleSuffix}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('plan')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7A6E] hover:text-[#14213D] shrink-0"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>{COPY.backToPlan[lang]}</span>
                </button>
              </div>
            )}

            <div className="rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] p-3.5 flex items-start gap-2.5 text-xs leading-relaxed text-[#475569]">
              <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{COPY.securityNote[lang]}</span>
            </div>

            {user ? (
              <div className="space-y-3">
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{COPY.signedInAs[lang]}</span>
                  </div>
                  <p className="mt-1 font-medium text-[#14213D] break-all">{user.email}</p>
                  <p className="mt-1.5 text-[11px] font-semibold text-[#0E7A6E]">
                    {isAdmin ? COPY.adminScope[lang] : COPY.clientScope[lang]}
                  </p>
                </div>

                {initialMode === 'signup' && (
                  <label className="flex items-start gap-2 text-[11px] text-[#475569]">
                    <input
                      type="checkbox"
                      checked={paymentReadyAck}
                      onChange={(e) => setPaymentReadyAck(e.target.checked)}
                      className="mt-0.5 h-3.5 w-3.5 rounded accent-[#0E7A6E]"
                    />
                    <span>{COPY.paymentNote[lang]}</span>
                  </label>
                )}

                <button
                  type="button"
                  disabled={initialMode === 'signup' && !paymentReadyAck}
                  onClick={() => {
                    if (initialMode === 'signup') persistPendingOrder();
                    onClose();
                    onEnterDemoApp('client');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors disabled:opacity-50"
                >
                  <span>{COPY.openWorkspace[lang]}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await logout();
                  }}
                  className="w-full rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F7F9FC]"
                >
                  {COPY.signOut[lang]}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleGoogleSignIn}
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#14213D] px-4 py-3 text-sm font-semibold text-white hover:bg-[#1c2d52] transition-colors disabled:opacity-60"
                >
                  <img
                    src="/assets/aistudio/google-g-2025_d01e0a0e.png"
                    alt=""
                    className="h-4 w-4 rounded-sm bg-white p-0.5"
                  />
                  <span>{busy ? COPY.signingIn[lang] : COPY.googleBtn[lang]}</span>
                </button>

                {error && <p className="text-xs font-medium text-rose-600">{error}</p>}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
