import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Circle,
  CreditCard,
  Lock,
  Check,
  Building2,
  Eye,
  EyeOff,
} from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import { PRICING_TIERS, WEBSITE_PLANS } from '../data/contentData';
import { t } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { HumanCaptcha } from './HumanCaptcha';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  lang: Lang;
  open: boolean;
  initialMode: 'login' | 'signup';
  selection?: CheckoutSelection;
  onClose: () => void;
  onEnterDemoApp: (view: 'client') => void;
  onNavigate?: (route: RouteState) => void;
}

type PlanFamily = 'website' | 'saas';
type BillingCycle = 'monthly' | 'quarterly' | 'annual' | 'buyout';

const COPY = {
  panelTagline: {
    fr: 'Simplifiez votre SEO local grâce à des actions guidées qui vous font gagner du temps.',
    en: 'Simplify your local SEO with guided actions that save you time every week.',
    es: 'Simplifica tu SEO local con acciones guiadas que te ahorran tiempo.',
  },
  loginTitle: {
    fr: 'Se connecter',
    en: 'Sign In',
    es: 'Iniciar sesión',
  },
  signupTitle: {
    fr: 'Démarrez votre essai gratuit de 14 jours',
    en: 'Start your 14-day free trial',
    es: 'Comienza tu prueba gratuita de 14 días',
  },
  planTitle: {
    en: 'Select your plan',
    fr: 'Choisissez votre formule',
    es: 'Elige tu plan',
  },
  step1: {
    en: '1. Plan & Checkout',
    fr: '1. Formule & paiement',
    es: '1. Plan y pago',
  },
  step2: {
    en: '2. Account',
    fr: '2. Compte',
    es: '2. Cuenta',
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
  emailPlaceholder: {
    fr: 'vous@votre-entreprise.fr',
    en: 'you@yourbusiness.com',
    es: 'tu@tunegocio.com',
  },
  loginEmailPlaceholder: {
    fr: 'Saisissez une adresse e-mail',
    en: 'Enter your email address',
    es: 'Introduce una dirección de correo',
  },
  passwordPlaceholder: {
    fr: 'Votre mot de passe',
    en: 'Your password',
    es: 'Tu contraseña',
  },
  loginPasswordPlaceholder: {
    fr: 'Saisissez votre mot de passe',
    en: 'Enter your password',
    es: 'Introduce tu contraseña',
  },
  pwHeading: {
    fr: 'Le mot de passe doit inclure :',
    en: 'Password must include:',
    es: 'La contraseña debe incluir:',
  },
  pwMin8: {
    fr: 'Minimum 8 caractères',
    en: 'At least 8 characters',
    es: 'Mínimo 8 caracteres',
  },
  pwCase: {
    fr: 'Contient une lettre minuscule et une lettre majuscule',
    en: 'One lowercase and one uppercase letter',
    es: 'Una letra minúscula y una mayúscula',
  },
  pwDigit: {
    fr: 'Min. 1 chiffre',
    en: 'At least 1 number',
    es: 'Mín. 1 número',
  },
  pwSpecial: {
    fr: '1 caractère spécial autorisé (! @ # $ % & + - ?)',
    en: '1 allowed special character (! @ # $ % & + - ?)',
    es: '1 carácter especial permitido (! @ # $ % & + - ?)',
  },
  pwStrongError: {
    fr: 'Veuillez respecter tous les critères du mot de passe ci-dessus.',
    en: 'Please meet all password requirements listed above.',
    es: 'Cumple todos los requisitos de contraseña indicados.',
  },
  forgotPassword: {
    fr: 'Mot de passe oublié ?',
    en: 'Forgot password?',
    es: '¿Olvidaste tu contraseña?',
  },
  resetSent: {
    fr: 'Si un compte correspond à cet e-mail, les instructions de réinitialisation ont été enregistrées.',
    en: 'If an account matches this email, reset instructions have been recorded.',
    es: 'Si existe una cuenta con este correo, se han registrado las instrucciones.',
  },
  signInSubmit: {
    fr: 'Se connecter',
    en: 'Sign In',
    es: 'Iniciar sesión',
  },
  signUpSubmit: {
    fr: 'Démarrer gratuitement',
    en: 'Start for free',
    es: 'Empezar gratis',
  },
  termsPrefix: {
    fr: 'En vous inscrivant, vous acceptez nos ',
    en: 'By signing up, you agree to our ',
    es: 'Al registrarte, aceptas nuestros ',
  },
  termsLink: {
    fr: 'conditions d’utilisation',
    en: 'terms of use',
    es: 'términos de uso',
  },
  termsAnd: {
    fr: ' et notre ',
    en: ' and ',
    es: ' y nuestra ',
  },
  privacyLink: {
    fr: 'politique de confidentialité',
    en: 'privacy policy',
    es: 'política de privacidad',
  },
  haveAccount: {
    fr: 'Vous avez déjà un compte ? ',
    en: 'Already have an account? ',
    es: '¿Ya tienes una cuenta? ',
  },
  switchToLogin: {
    fr: 'Se connecter',
    en: 'Sign in',
    es: 'Iniciar sesión',
  },
  noAccount: {
    fr: 'Vous n’avez pas encore de compte ? ',
    en: "Don't have an account yet? ",
    es: '¿Aún no tienes cuenta? ',
  },
  switchToSignup: {
    fr: 'S’inscrire',
    en: 'Sign up',
    es: 'Regístrate',
  },
  ratingText: {
    fr: '4,9 sur 5',
    en: '4.9 out of 5',
    es: '4,9 de 5',
  },
  paymentTitle: {
    en: 'Payment method (Stripe / WooCommerce ready)',
    fr: 'Paiement sécurisé (Stripe / WooCommerce prêt)',
    es: 'Método de pago (Stripe / WooCommerce)',
  },
  paymentNote: {
    en: 'Preview mode: no real card charge is processed here.',
    fr: 'Mode aperçu : aucun débit bancaire réel n’est effectué ici.',
    es: 'Modo vista previa: no se realiza ningún cargo real.',
  },
  continueToSignup: {
    en: 'Continue to account',
    fr: 'Continuer vers mon compte',
    es: 'Continuar a mi cuenta',
  },
  backToPlan: {
    en: 'Change plan',
    fr: 'Modifier la formule',
    es: 'Cambiar plan',
  },
  signingIn: {
    en: 'Please wait...',
    fr: 'Connexion en cours...',
    es: 'Conectando...',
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
    en: 'Access level: Client Portal (results, services & subscription tracking)',
    fr: 'Accès inclus : Espace Client (résultats, services et abonnement)',
    es: 'Nivel de acceso: Portal Cliente (resultados, servicios y suscripción)',
  },
  adminScope: {
    en: 'Verified role: Administrator (full workspace & settings access)',
    fr: 'Rôle vérifié : Administrateur (accès complet à l’application et aux paramètres)',
    es: 'Rol verificado: Administrador (acceso completo a la aplicación y ajustes)',
  },
  captchaRequired: {
    en: 'Please complete the human verification (CAPTCHA) first.',
    fr: 'Veuillez d’abord valider la vérification anti-robot (CAPTCHA).',
    es: 'Completa primero la verificación anti-bot (CAPTCHA).',
  },
};

function mapAuthError(code: string | undefined, lang: Lang): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return lang === 'fr'
        ? 'Cette adresse e-mail est déjà utilisée. Passez sur Connexion.'
        : lang === 'es'
        ? 'Este correo ya está registrado. Cambia a Iniciar sesión.'
        : 'This email is already in use. Please switch to Sign In.';
    case 'auth/invalid-credential':
      return lang === 'fr'
        ? 'E-mail ou mot de passe incorrect.'
        : lang === 'es'
        ? 'Correo o contraseña incorrectos.'
        : 'Incorrect email or password.';
    case 'auth/weak-password':
      return COPY.pwStrongError[lang];
    case 'auth/invalid-email':
      return lang === 'fr'
        ? 'Veuillez saisir une adresse e-mail valide.'
        : lang === 'es'
        ? 'Introduce una dirección de correo válida.'
        : 'Please enter a valid email address.';
    case 'auth/captcha-required':
      return COPY.captchaRequired[lang];
    case 'auth/too-many-requests':
      return lang === 'fr'
        ? 'Trop de tentatives. Patientez quelques instants puis réessayez.'
        : lang === 'es'
        ? 'Demasiados intentos. Espera un momento y vuelve a intentarlo.'
        : 'Too many attempts. Please wait a moment and try again.';
    default:
      return lang === 'fr'
        ? 'Connexion impossible. Vérifiez vos identifiants et réessayez.'
        : lang === 'es'
        ? 'No se pudo iniciar sesión. Revisa tus datos.'
        : 'Unable to sign in. Please check your details and try again.';
  }
}

function LocalBoostVisualPanel({ lang }: { lang: Lang }) {
  return (
    <div className="relative hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-[#34D8C4] via-[#16B8A6] to-[#0E7A6E] p-9 text-[#071D1B] overflow-hidden select-none">
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -right-24 h-72 w-72 rounded-full bg-[#064E46]/35 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative w-full max-w-[330px]">
        <svg
          viewBox="0 0 360 280"
          className="w-full h-auto drop-shadow-[0_18px_36px_rgba(7,29,27,0.18)]"
          aria-hidden="true"
        >
          <circle
            cx="195"
            cy="126"
            r="92"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeDasharray="4 6"
          />
          <rect
            x="110"
            y="84"
            width="174"
            height="122"
            rx="14"
            fill="#FFFFFF"
            fillOpacity="0.24"
          />
          <rect x="100" y="72" width="184" height="122" rx="14" fill="#FFFFFF" />
          <line x1="116" y1="92" x2="268" y2="92" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="116" y1="126" x2="268" y2="126" stroke="#F1F5F9" strokeWidth="1.5" />
          <line x1="116" y1="160" x2="268" y2="160" stroke="#F1F5F9" strokeWidth="1.5" />
          <path
            d="M116 144 C138 148, 152 124, 174 134 C196 144, 210 112, 232 122 C248 128, 256 116, 268 106 L268 172 L116 172 Z"
            fill="#16B8A6"
            fillOpacity="0.14"
          />
          <path
            d="M116 144 C138 148, 152 124, 174 134 C196 144, 210 112, 232 122 C248 128, 256 116, 268 106"
            fill="none"
            stroke="#0E7A6E"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M116 164 C144 160, 168 168, 196 154 C222 142, 244 150, 268 136"
            fill="none"
            stroke="#94A3B8"
            strokeOpacity="0.45"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="196" cy="130" r="7" fill="#16B8A6" fillOpacity="0.24" />
          <circle cx="196" cy="130" r="3.8" fill="#0E7A6E" stroke="#FFFFFF" strokeWidth="1.6" />
          <rect x="116" y="176" width="22" height="6" rx="3" fill="#CBD5E1" />
          <path d="M196 181 L204 175 L210 179 L218 172" fill="none" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

          <g>
            <rect x="44" y="54" width="102" height="82" rx="12" fill="#FFFFFF" />
            {[16, 26, 22, 34, 30, 44].map((h, i) => (
              <rect
                key={i}
                x={58 + i * 12}
                y={122 - h}
                width="7"
                height={h}
                rx="3"
                fill={i >= 4 ? '#16B8A6' : '#CBD5E1'}
              />
            ))}
            <path
              d="M58 94 L76 80 L94 86 L124 66"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M115 66 L125 65 L122 75"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          <g>
            <rect x="206" y="28" width="40" height="40" rx="11" fill="#FFFFFF" />
            <path
              d="M216 53 L224 44 L229 48 L236 39"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M231 39 L237 39 L236 45"
              fill="none"
              stroke="#10B981"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          <g>
            <rect x="292" y="102" width="38" height="38" rx="10" fill="#FFFFFF" />
            <rect x="302" y="122" width="4.5" height="9" rx="1.5" fill="#16B8A6" />
            <rect x="309" y="117" width="4.5" height="14" rx="1.5" fill="#0E7A6E" />
            <rect x="316" y="113" width="4.5" height="18" rx="1.5" fill="#10B981" />
          </g>

          <g>
            <rect x="166" y="204" width="128" height="22" rx="7" fill="#FFFFFF" fillOpacity="0.95" />
            <rect x="176" y="212" width="58" height="6" rx="3" fill="#E2E8F0" />
            <path d="M250 218 L256 211 L262 217 L268 209 L275 215" fill="none" stroke="#10B981" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />

            <rect x="166" y="232" width="128" height="22" rx="7" fill="#FFFFFF" fillOpacity="0.9" />
            <rect x="176" y="240" width="46" height="6" rx="3" fill="#E2E8F0" />
            <path d="M250 245 L257 239 L263 246 L270 238 L276 243" fill="none" stroke="#0E7A6E" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          <path d="M312 68 L315 76 L323 79 L315 82 L312 90 L309 82 L301 79 L309 76 Z" fill="#FFFFFF" fillOpacity="0.72" />
          <path d="M68 176 L70 182 L76 184 L70 186 L68 192 L66 186 L60 184 L66 182 Z" fill="#FFFFFF" fillOpacity="0.65" />
        </svg>
      </div>

      <p className="relative mt-6 max-w-[300px] text-center text-[15px] font-semibold leading-snug text-[#062421]">
        {COPY.panelTagline[lang]}
      </p>
    </div>
  );
}

export function AuthModal({
  lang,
  open,
  initialMode,
  selection,
  onClose,
  onEnterDemoApp,
  onNavigate,
}: AuthModalProps) {
  const {
    user,
    isAdmin,
    signInWithEmail,
    signUpWithEmail,
    resetPassword,
    logout,
  } = useAuth();

  const hasPlanSelection = Boolean(selection);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>(initialMode);
  const [step, setStep] = useState<'plan' | 'auth'>(
    initialMode === 'signup' && hasPlanSelection ? 'plan' : 'auth',
  );
  const [family, setFamily] = useState<PlanFamily>('website');
  const [selectedWebPlanId, setSelectedWebPlanId] = useState<string>('web-standard');
  const [selectedSaasPlanId, setSelectedSaasPlanId] = useState<string>('professional');
  const [billing, setBilling] = useState<BillingCycle>('monthly');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [paymentReadyAck, setPaymentReadyAck] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [captchaProof, setCaptchaProof] = useState<string | null>(null);
  const [captchaReset, setCaptchaReset] = useState(0);

  const handleCaptchaVerified = useCallback((proof: string | null) => {
    setCaptchaProof(proof);
  }, []);

  const pwChecks = useMemo(
    () => ({
      length: password.length >= 8,
      caseMix: /[a-z]/.test(password) && /[A-Z]/.test(password),
      digit: /\d/.test(password),
      special: /[!@#$%&+\-?]/.test(password),
    }),
    [password],
  );
  const allPwChecksPass =
    pwChecks.length && pwChecks.caseMix && pwChecks.digit && pwChecks.special;

  useEffect(() => {
    if (!open) return;
    setError('');
    setNotice('');
    setPassword('');
    setCaptchaProof(null);
    setAuthTab(initialMode);

    if (initialMode === 'login' || !selection) {
      setStep('auth');
      return;
    }

    setStep('plan');
    if (selection.source === 'website-plan') {
      setFamily('website');
      if (selection.planId && WEBSITE_PLANS.some((p) => p.id === selection.planId)) {
        setSelectedWebPlanId(selection.planId);
      }
      setBilling(selection.billing === 'buyout' ? 'buyout' : 'monthly');
    } else if (selection.source === 'saas-plan') {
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
    } else if (selection.serviceId === 'websites') {
      setFamily('website');
      setSelectedWebPlanId('web-standard');
      setBilling('monthly');
    } else if (selection.source === 'service') {
      setFamily('saas');
      setSelectedSaasPlanId('professional');
      setBilling('annual');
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
          ? lang === 'fr'
            ? '/fiche/trim.'
            : lang === 'es'
            ? '/local/trim.'
            : '/loc/qtr'
          : cycle === 'annual'
          ? lang === 'fr'
            ? '/fiche/an'
            : lang === 'es'
            ? '/local/año'
            : '/loc/yr'
          : lang === 'fr'
          ? '/fiche/mois'
          : lang === 'es'
          ? '/local/mes'
          : '/loc/mo',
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
          contactEmail: email.trim(),
          updatedAt: new Date().toISOString(),
        }),
      );
    } catch {
      // ignore storage errors
    }
  };

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setNotice('');

    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError(mapAuthError('auth/invalid-email', lang));
      return;
    }
    if (authTab === 'signup' && !allPwChecksPass) {
      setError(COPY.pwStrongError[lang]);
      return;
    }
    if (authTab === 'login' && password.length < 6) {
      setError(mapAuthError('auth/invalid-credential', lang));
      return;
    }
    if (!captchaProof) {
      setError(COPY.captchaRequired[lang]);
      return;
    }

    if (authTab === 'signup' && hasPlanSelection) persistPendingOrder();

    setBusy(true);
    const res =
      authTab === 'signup'
        ? await signUpWithEmail(businessName.trim(), cleanEmail, password, captchaProof)
        : await signInWithEmail(cleanEmail, password, captchaProof);
    setBusy(false);

    if (res.ok) {
      onClose();
      onEnterDemoApp('client');
    } else {
      setError(mapAuthError(res.code, lang));
      setCaptchaProof(null);
      setCaptchaReset((v) => v + 1);
    }
  };

  const handleForgotPassword = async () => {
    setError('');
    setNotice('');
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError(mapAuthError('auth/invalid-email', lang));
      return;
    }
    if (!captchaProof) {
      setError(COPY.captchaRequired[lang]);
      return;
    }
    setBusy(true);
    const res = await resetPassword(cleanEmail, captchaProof);
    setBusy(false);
    setCaptchaProof(null);
    setCaptchaReset((v) => v + 1);
    if (res.ok) {
      setNotice(COPY.resetSent[lang]);
    } else {
      setError(mapAuthError(res.code, lang));
    }
  };

  const handleProceedToAuth = () => {
    setError('');
    persistPendingOrder();
    setAuthTab('signup');
    setStep('auth');
  };

  const handleLegalClick = (legalId: 'terms' | 'privacy') => {
    onClose();
    if (onNavigate) {
      onNavigate({ page: 'legal', legalId });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const switchMode = (next: 'login' | 'signup') => {
    setAuthTab(next);
    setError('');
    setNotice('');
    setCaptchaProof(null);
    setCaptchaReset((v) => v + 1);
  };

  if (step === 'plan' && hasPlanSelection) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#070E1C]/75 backdrop-blur-sm p-4 overflow-y-auto"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-xl rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 sm:p-7 shadow-2xl animate-fade-up my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-lg p-1.5 text-[#64748B] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-white/10 hover:text-[#14213D] dark:hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="hidden dark:block">
            <BrandLogo variant="light" />
          </div>
          <div className="block dark:hidden">
            <BrandLogo variant="dark" />
          </div>

          <h2 className="mt-4 font-display text-2xl font-bold text-[#14213D] dark:text-white">
            {COPY.planTitle[lang]}
          </h2>

          <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
            <span className="rounded-lg px-3 py-1.5 bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]">
              {COPY.step1[lang]}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8]" />
            <button
              type="button"
              onClick={handleProceedToAuth}
              className="rounded-lg px-3 py-1.5 bg-[#F7F9FC] dark:bg-white/5 text-[#475569] dark:text-slate-300"
            >
              {COPY.step2[lang]}
            </button>
          </div>

          <div className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F7F9FC] dark:bg-white/5 border border-[#E5EAF1] dark:border-white/10 p-1">
              <button
                type="button"
                onClick={() => {
                  setFamily('website');
                  setBilling('monthly');
                }}
                className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                  family === 'website'
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                    : 'text-[#475569] dark:text-slate-300'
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
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                    : 'text-[#475569] dark:text-slate-300'
                }`}
              >
                {COPY.saasTab[lang]}
              </button>
            </div>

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
                            ? 'border-[#16B8A6] bg-[#F0FDFA] dark:bg-[#072220] ring-1 ring-[#16B8A6]'
                            : 'border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                            {t(plan.name, lang)}
                          </span>
                          {active && <Check className="h-4 w-4 text-[#0E7A6E] dark:text-[#2DD4BF] shrink-0" />}
                        </div>
                        <p className="mt-1 font-display text-xl font-extrabold text-[#14213D] dark:text-white tabular-nums">
                          ${price.toLocaleString()}
                          {billing !== 'buyout' && (
                            <span className="text-[11px] font-normal text-[#64748B] dark:text-slate-400">
                              {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-[11px] text-[#64748B] dark:text-slate-400 leading-snug">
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
                        ? '/trim.'
                        : cycle === 'annual'
                        ? lang === 'fr'
                          ? '/an'
                          : lang === 'es'
                          ? '/año'
                          : '/yr'
                        : lang === 'fr'
                        ? '/mois'
                        : lang === 'es'
                        ? '/mes'
                        : '/mo';
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedSaasPlanId(tier.id)}
                        className={`rounded-xl border p-3.5 text-left transition-all ${
                          active
                            ? 'border-[#16B8A6] bg-[#F0FDFA] dark:bg-[#072220] ring-1 ring-[#16B8A6]'
                            : 'border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-white/[0.03]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                            {t(tier.name, lang)}
                          </span>
                          {active && <Check className="h-4 w-4 text-[#0E7A6E] dark:text-[#2DD4BF] shrink-0" />}
                        </div>
                        <p className="mt-1 font-display text-xl font-extrabold text-[#14213D] dark:text-white tabular-nums">
                          ${tier[cycle].toLocaleString()}
                          <span className="text-[11px] font-normal text-[#64748B] dark:text-slate-400">
                            {shortSuffix}
                          </span>
                        </p>
                        <p className="mt-1 text-[11px] text-[#64748B] dark:text-slate-400 leading-snug">
                          {tier.locations} {lang === 'fr' ? 'fiche(s)' : lang === 'es' ? 'local(es)' : 'loc.'}
                        </p>
                      </button>
                    );
                  })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-lg bg-[#F7F9FC] dark:bg-white/5 border border-[#E5EAF1] dark:border-white/10 p-0.5 text-xs font-semibold">
                {family === 'website'
                  ? (['monthly', 'buyout'] as const).map((cycle) => (
                      <button
                        key={cycle}
                        type="button"
                        onClick={() => setBilling(cycle)}
                        className={`px-3 py-1.5 rounded-md transition-colors ${
                          billing === cycle
                            ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                            : 'text-[#475569] dark:text-slate-300'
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
                            ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                            : 'text-[#475569] dark:text-slate-300'
                        }`}
                      >
                        {COPY[cycle][lang]}
                      </button>
                    ))}
              </div>
              <span className="text-[11px] font-medium text-[#0E7A6E] dark:text-[#2DD4BF]">
                {COPY.noSetupFee[lang]}
              </span>
            </div>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-[#334155] dark:text-slate-300 inline-flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5 text-[#64748B]" />
                {COPY.companyLabel[lang]}
              </span>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder={COPY.companyPlaceholder[lang]}
                className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-white/5 px-3 py-2 text-xs text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
              />
            </label>

            <div className="rounded-xl bg-[#070E1C] border border-white/10 text-white p-4 space-y-3">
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
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#16B8A6] px-5 py-3 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
            >
              <Lock className="h-4 w-4" />
              <span>{COPY.continueToSignup[lang]}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070E1C]/80 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative grid w-full max-w-[880px] grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#111722] shadow-2xl animate-fade-up my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 z-10 rounded-full p-1.5 text-[#64748B] dark:text-slate-300 hover:bg-[#F1F5F9] dark:hover:bg-white/10 hover:text-[#14213D] dark:hover:text-white transition-colors"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <LocalBoostVisualPanel lang={lang} />

        <div className="flex flex-col justify-center px-6 py-7 sm:px-9 sm:py-8 max-h-[92vh] overflow-y-auto">
          <div className="mx-auto w-full max-w-[330px] space-y-4">
            <div className="flex justify-center">
              <div className="hidden dark:block">
                <BrandLogo variant="light" />
              </div>
              <div className="block dark:hidden">
                <BrandLogo variant="dark" />
              </div>
            </div>

            {hasPlanSelection && (
              <div className="rounded-xl border border-[#16B8A6]/35 bg-[#F0FDFA] dark:bg-[#072220] px-3 py-2 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <p className="font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] truncate">
                    {currentSummary.title}
                  </p>
                  <p className="font-bold text-[#14213D] dark:text-white tabular-nums">
                    {currentSummary.priceDisplay} {currentSummary.cycleSuffix}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('plan')}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline shrink-0"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>{COPY.backToPlan[lang]}</span>
                </button>
              </div>
            )}

            <h2
              className={`font-display text-[22px] sm:text-2xl font-extrabold leading-tight tracking-tight text-[#14213D] dark:text-white ${
                authTab === 'login' ? 'text-center' : ''
              }`}
            >
              {authTab === 'signup' ? COPY.signupTitle[lang] : COPY.loginTitle[lang]}
            </h2>

            {user ? (
              <div className="space-y-3 pt-1">
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs">
                  <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{COPY.signedInAs[lang]}</span>
                  </div>
                  <p className="mt-1 font-medium text-[#14213D] dark:text-white break-all">
                    {user.email}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                    {isAdmin ? COPY.adminScope[lang] : COPY.clientScope[lang]}
                  </p>
                </div>

                {hasPlanSelection && (
                  <label className="flex items-start gap-2 text-[11px] text-[#475569] dark:text-slate-300">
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
                  disabled={hasPlanSelection && !paymentReadyAck}
                  onClick={() => {
                    if (hasPlanSelection) persistPendingOrder();
                    onClose();
                    onEnterDemoApp('client');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#16B8A6] px-4 py-2.5 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors disabled:opacity-50"
                >
                  <span>{COPY.openWorkspace[lang]}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await logout();
                  }}
                  className="w-full rounded-full border border-[#DCE4EE] dark:border-white/15 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-white/5"
                >
                  {COPY.signOut[lang]}
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                <form onSubmit={handleEmailSubmit} className="space-y-3">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                      authTab === 'login' ? COPY.loginEmailPlaceholder[lang] : COPY.emailPlaceholder[lang]
                    }
                    aria-label={
                      authTab === 'login' ? COPY.loginEmailPlaceholder[lang] : COPY.emailPlaceholder[lang]
                    }
                    autoComplete="email"
                    className="w-full rounded-full border border-[#CBD5E1] dark:border-white/20 bg-[#F8FAFC] dark:bg-white/[0.06] px-4 py-2.5 text-sm text-[#14213D] dark:text-white placeholder:text-slate-400 focus:border-[#16B8A6] focus:outline-none transition-colors"
                  />

                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        authTab === 'login'
                          ? COPY.loginPasswordPlaceholder[lang]
                          : COPY.passwordPlaceholder[lang]
                      }
                      aria-label={
                        authTab === 'login'
                          ? COPY.loginPasswordPlaceholder[lang]
                          : COPY.passwordPlaceholder[lang]
                      }
                      autoComplete={authTab === 'signup' ? 'new-password' : 'current-password'}
                      className="w-full rounded-full border border-[#CBD5E1] dark:border-white/20 bg-[#F8FAFC] dark:bg-white/[0.06] pl-4 pr-11 py-2.5 text-sm text-[#14213D] dark:text-white placeholder:text-slate-400 focus:border-[#16B8A6] focus:outline-none transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#0E7A6E] dark:text-[#2DD4BF] hover:opacity-80"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>

                  {authTab === 'signup' && (
                    <div className="space-y-1.5 pt-0.5 text-[11px]">
                      <p className="font-semibold text-[#475569] dark:text-slate-300">
                        {COPY.pwHeading[lang]}
                      </p>
                      {(
                        [
                          { ok: pwChecks.length, label: COPY.pwMin8[lang] },
                          { ok: pwChecks.caseMix, label: COPY.pwCase[lang] },
                          { ok: pwChecks.digit, label: COPY.pwDigit[lang] },
                          { ok: pwChecks.special, label: COPY.pwSpecial[lang] },
                        ] as const
                      ).map((rule) => (
                        <div
                          key={rule.label}
                          className={`flex items-start gap-1.5 leading-tight transition-colors ${
                            rule.ok
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-[#64748B] dark:text-slate-400'
                          }`}
                        >
                          {rule.ok ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-[1px]" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 shrink-0 mt-[1px] opacity-60" />
                          )}
                          <span>{rule.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <HumanCaptcha
                    lang={lang}
                    onVerified={handleCaptchaVerified}
                    resetTrigger={captchaReset}
                  />

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full rounded-full bg-[#16B8A6] px-4 py-2.5 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors disabled:opacity-60 shadow-sm"
                  >
                    {busy
                      ? COPY.signingIn[lang]
                      : authTab === 'signup'
                      ? COPY.signUpSubmit[lang]
                      : COPY.signInSubmit[lang]}
                  </button>
                </form>

                {authTab === 'login' && (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
                    >
                      {COPY.forgotPassword[lang]}
                    </button>
                  </div>
                )}

                {error && (
                  <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-700 dark:text-rose-300">
                    {error}
                  </p>
                )}

                {notice && (
                  <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                    {notice}
                  </p>
                )}

                {authTab === 'signup' && (
                  <p className="text-[11px] leading-relaxed text-[#64748B] dark:text-slate-400">
                    {COPY.termsPrefix[lang]}
                    <button
                      type="button"
                      onClick={() => handleLegalClick('terms')}
                      className="font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
                    >
                      {COPY.termsLink[lang]}
                    </button>
                    {COPY.termsAnd[lang]}
                    <button
                      type="button"
                      onClick={() => handleLegalClick('privacy')}
                      className="font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
                    >
                      {COPY.privacyLink[lang]}
                    </button>
                    .
                  </p>
                )}

                <p className="text-center text-xs text-[#475569] dark:text-slate-300 pt-0.5">
                  {authTab === 'signup' ? COPY.haveAccount[lang] : COPY.noAccount[lang]}
                  <button
                    type="button"
                    onClick={() => switchMode(authTab === 'signup' ? 'login' : 'signup')}
                    className="font-bold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
                  >
                    {authTab === 'signup' ? COPY.switchToLogin[lang] : COPY.switchToSignup[lang]}
                  </button>
                </p>

                <div className="flex items-center justify-center gap-2 pt-1">
                  <svg viewBox="0 0 22 22" className="h-4 w-4 shrink-0" fill="none" aria-hidden="true">
                    <path
                      d="M14.8 7.2A5.8 5.8 0 1 0 16.8 11.5H11.5"
                      stroke="#16B8A6"
                      strokeWidth="2.8"
                      strokeLinecap="butt"
                    />
                  </svg>
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="#F59E0B">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.368-2.448a1 1 0 0 0-1.176 0l-3.368 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-xs font-bold text-[#14213D] dark:text-white tabular-nums">
                    {COPY.ratingText[lang]}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
