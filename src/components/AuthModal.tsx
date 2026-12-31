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
  ShieldCheck,
} from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import type { PlanTierId } from '../types/rbac';
import { PRICING_TIERS, WEBSITE_PLANS } from '../data/contentData';
import { t } from '../data/translations';
import { BrandLogo } from './BrandLogo';
import { HumanCaptcha } from './HumanCaptcha';
import { useAuth } from '../context/AuthContext';
import loginPanelVisual from '../assets/images/login_panel_visual_1798302405699.webp';
import signupPanelVisual from '../assets/images/signup_panel_visual_v2_1798302421444.webp';

interface AuthModalProps {
  lang: Lang;
  open: boolean;
  initialMode: 'login' | 'signup';
  selection?: CheckoutSelection;
  onClose: () => void;
  onEnterDemoApp: (view: 'client' | 'admin') => void;
  onNavigate?: (route: RouteState) => void;
}

type PlanFamily = 'website' | 'saas' | 'bundle';
type BillingCycle = 'monthly' | 'quarterly' | 'annual' | 'buyout';

const COPY = {
  panelEyebrowLogin: {
    fr: 'ESPACE LOCALBOOST',
    en: 'LOCALBOOST WORKSPACE',
    es: 'ESPACIO LOCALBOOST',
  },
  panelTaglineLogin: {
    fr: 'Pilotez vos positions Google Maps, vos avis 5 étoiles, vos appels et vos clients au même endroit.',
    en: 'Track your Google Maps rankings, 5-star reviews, calls, and clients in one place.',
    es: 'Controla tus posiciones en Google Maps, reseñas de 5 estrellas, llamadas y clientes en un solo lugar.',
  },
  panelEyebrowSignup: {
    fr: 'CROISSANCE LOCALE',
    en: 'LAUNCH & GROW LOCALLY',
    es: 'CRECIMIENTO LOCAL',
  },
  panelTaglineSignup: {
    fr: 'Transformez les recherches locales en rendez-vous réguliers et avis 5 étoiles dès le premier jour.',
    en: 'Turn local searches into steady bookings and verified 5-star reviews from day one.',
    es: 'Convierte búsquedas locales en reservas constantes y reseñas de 5 estrellas desde el primer día.',
  },
  panelAltLogin: {
    fr: 'Carte locale interactive avec repères lumineux pour le suivi SEO',
    en: 'Illuminated local map view representing LocalBoost workspace rankings',
    es: 'Mapa local iluminado del panel LocalBoost',
  },
  panelAltSignup: {
    fr: 'Commerçante locale souriante consultant son téléphone dans son établissement',
    en: 'Smiling local business owner inside her storefront checking her phone',
    es: 'Propietaria de negocio local sonriendo con su teléfono en su establecimiento',
  },
  loginTitle: {
    fr: 'Se connecter',
    en: 'Sign In',
    es: 'Iniciar sesión',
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
    en: 'WEB SITES',
    fr: 'WEB SITES',
    es: 'WEB SITES',
  },
  saasTab: {
    en: 'LocalBoost Platform',
    fr: 'Plateforme LocalBoost',
    es: 'Plataforma LocalBoost',
  },
  bundleTab: {
    en: 'System Pro',
    fr: 'System Pro',
    es: 'System Pro',
  },
  monthly: { en: 'Monthly', fr: 'Mensuel', es: 'Mensual' },
  quarterly: { en: '3 months', fr: '3 mois', es: '3 meses' },
  annual: { en: '12 months', fr: '12 mois', es: '12 meses' },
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
    en: 'Verified role: Administrator (full console, team & security access)',
    fr: 'Rôle vérifié : Administrateur (console complète, équipe et sécurité)',
    es: 'Rol verificado: Administrador (consola completa, equipo y seguridad)',
  },
  staffScope: {
    en: 'Verified role: Supervised Team (permissions set by Admin)',
    fr: 'Rôle vérifié : Équipe supervisée (droits définis par l’Administrateur)',
    es: 'Rol verificado: Equipo supervisado (permisos fijados por Admin)',
  },
  adminSetupTitle: {
    en: 'Initial Administrator Setup',
    fr: 'Configuration initiale Administrateur',
    es: 'Configuración inicial de Administrador',
  },
  adminSetupDesc: {
    en: 'No administrator exists yet. Create the master Admin account once to unlock team permissions and client service controls.',
    fr: 'Aucun administrateur n’est encore configuré. Créez le compte Administrateur principal pour gérer l’équipe et les accès clients.',
    es: 'Aún no hay administrador. Crea la cuenta principal para gestionar equipo y servicios.',
  },
  adminSetupBtn: {
    en: 'First-run Admin setup',
    fr: 'Configurer le compte Admin',
    es: 'Configurar cuenta Admin',
  },
  adminSetupSubmit: {
    en: 'Create Administrator Account',
    fr: 'Créer le compte Administrateur',
    es: 'Crear cuenta Administrador',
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
    case 'auth/account-locked':
      return lang === 'fr'
        ? 'Compte temporairement verrouillé suite à plusieurs tentatives infructueuses (15 min).'
        : lang === 'es'
        ? 'Cuenta bloqueada temporalmente tras varios intentos fallidos (15 min).'
        : 'Account temporarily locked after multiple failed attempts (15 min).';
    case 'auth/account-suspended':
      return lang === 'fr'
        ? 'Ce compte est suspendu. Contactez votre administrateur LocalBoost.'
        : lang === 'es'
        ? 'Esta cuenta está suspendida. Contacta al administrador de LocalBoost.'
        : 'This account is suspended. Please contact your LocalBoost administrator.';
    case 'auth/already-configured':
      return lang === 'fr'
        ? 'Le compte administrateur principal est déjà configuré. Utilisez Connexion.'
        : lang === 'es'
        ? 'El administrador principal ya está configurado. Usa Iniciar sesión.'
        : 'The primary administrator account is already configured. Please sign in.';
    case 'auth/not-authorized':
      return lang === 'fr'
        ? 'Accès refusé : ce compte Google n’est pas encore autorisé par l’administrateur.'
        : lang === 'es'
        ? 'Acceso denegado: esta cuenta de Google aún no está autorizada por el administrador.'
        : 'Access denied: this Google account has not been authorized by the administrator yet.';
    case 'auth/google-only':
      return lang === 'fr'
        ? 'L’accès est actuellement réservé aux comptes Google autorisés.'
        : lang === 'es'
        ? 'El acceso está reservado actualmente a cuentas de Google autorizadas.'
        : 'Access is currently reserved for authorized Google accounts.';
    case 'auth/popup-blocked':
      return lang === 'fr'
        ? 'La fenêtre Google a été bloquée par le navigateur. Autorisez les fenêtres pop-up puis réessayez.'
        : lang === 'es'
        ? 'El navegador bloqueó la ventana de Google. Permite las ventanas emergentes e inténtalo de nuevo.'
        : 'Pop-up blocked by browser. Please allow pop-ups and try again.';
    case 'auth/popup-closed-by-user':
      return lang === 'fr'
        ? 'La fenêtre de connexion Google a été fermée.'
        : lang === 'es'
        ? 'Se cerró la ventana de inicio de sesión de Google.'
        : 'The Google sign-in window was closed.';
    case 'auth/unauthorized-domain':
      return lang === 'fr'
        ? 'Ce domaine n’est pas encore autorisé dans Firebase Authentication. Ajoutez l’URL de cet aperçu dans la console Firebase (Authentication → Settings → Authorized domains).'
        : lang === 'es'
        ? 'Este dominio aún no está autorizado en Firebase Authentication. Añade la URL en la consola de Firebase (Authorized domains).'
        : 'This domain is not yet authorized in Firebase Authentication. Add this preview URL in Firebase Console (Authentication → Settings → Authorized domains).';
    case 'auth/operation-not-allowed':
      return lang === 'fr'
        ? 'La connexion Google n’est pas activée dans ce projet Firebase.'
        : lang === 'es'
        ? 'El inicio de sesión con Google no está habilitado en este proyecto de Firebase.'
        : 'Google sign-in is not enabled in this Firebase project.';
    case 'auth/network-request-failed':
      return lang === 'fr'
        ? 'Erreur réseau lors de la connexion à Google/Firebase. Réessayez dans un instant.'
        : lang === 'es'
        ? 'Error de red al conectar con Google/Firebase. Inténtalo de nuevo.'
        : 'Network error while connecting to Google/Firebase. Please try again.';
    default: {
      const suffix = code ? ` (${code})` : '';
      return lang === 'fr'
        ? `Connexion impossible. Vérifiez vos identifiants et réessayez.${suffix}`
        : lang === 'es'
        ? `No se pudo iniciar sesión. Revisa tus datos.${suffix}`
        : `Unable to sign in. Please check your details and try again.${suffix}`;
    }
  }
}

const LOGIN_PANEL_VISUAL = loginPanelVisual;
const SIGNUP_PANEL_VISUAL = signupPanelVisual;

function LocalBoostVisualPanel({ lang, mode }: { lang: Lang; mode: 'login' | 'signup' }) {
  const isLogin = mode === 'login';
  const imageSrc = isLogin ? LOGIN_PANEL_VISUAL : SIGNUP_PANEL_VISUAL;
  const imageAlt = isLogin ? COPY.panelAltLogin[lang] : COPY.panelAltSignup[lang];
  const eyebrow = isLogin ? COPY.panelEyebrowLogin[lang] : COPY.panelEyebrowSignup[lang];
  const tagline = isLogin ? COPY.panelTaglineLogin[lang] : COPY.panelTaglineSignup[lang];

  return (
    <div className="relative hidden md:flex flex-col justify-end min-h-[520px] bg-[#07111F] overflow-hidden select-none">
      <img
        key={mode}
        src={imageSrc}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover ${
          isLogin ? 'object-center' : 'object-[center_30%]'
        }`}
      />
      <div
        className={`pointer-events-none absolute inset-0 ${
          isLogin
            ? 'bg-gradient-to-b from-[#07111F]/10 via-[#07111F]/15 to-[#060D1A]/92'
            : 'bg-gradient-to-b from-[#07111F]/10 via-[#07111F]/22 to-[#060D1A]/92'
        }`}
        aria-hidden="true"
      />
      <div className="relative z-10 px-8 pb-8 pt-16 text-left">
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#2DD4BF] mb-2">
          {eyebrow}
        </p>
        <p className="max-w-[330px] text-[17px] font-semibold leading-snug text-white drop-shadow-sm">
          {tagline}
        </p>
      </div>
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
    isStaff,
    needsAdminSetup,
    googleOnlyAccess,
    bootstrapAdmin,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    resetPassword,
    logout,
  } = useAuth();

  const handleGoogleSignIn = async () => {
    setError('');
    setNotice('');
    setBusy(true);
    const res = await signInWithGoogle();
    setBusy(false);
    if (res.ok) {
      onClose();
      onEnterDemoApp(res.role === 'admin' || res.role === 'staff' ? 'admin' : 'client');
    } else {
      setError(mapAuthError(res.code, lang));
    }
  };

  const hasPlanSelection = Boolean(selection);
  const [authTab, setAuthTab] = useState<'login' | 'signup' | 'admin-setup'>(initialMode);
  const [step, setStep] = useState<'plan' | 'auth'>(
    initialMode === 'signup' && hasPlanSelection ? 'plan' : 'auth',
  );
  const [family, setFamily] = useState<PlanFamily>('website');
  const [selectedWebPlanId, setSelectedWebPlanId] = useState<string>('web-pro');
  const [selectedSaasPlanId, setSelectedSaasPlanId] = useState<string>('pro');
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
      } else {
        setSelectedWebPlanId('web-pro');
      }
      setBilling(selection.billing === 'buyout' ? 'buyout' : 'monthly');
    } else if (selection.source === 'saas-plan' && selection.planId === 'system-pro') {
      setFamily('bundle');
      setSelectedSaasPlanId('system-pro');
      setBilling(
        selection.billing === 'monthly' || selection.billing === 'quarterly' || selection.billing === 'annual'
          ? selection.billing
          : 'annual',
      );
    } else if (selection.source === 'saas-plan') {
      setFamily('saas');
      const paidTier =
        selection.planId && PRICING_TIERS.some((p) => p.id === selection.planId && p.id !== 'free')
          ? selection.planId
          : 'pro';
      setSelectedSaasPlanId(paidTier);
      setBilling(
        selection.billing === 'monthly' || selection.billing === 'quarterly' || selection.billing === 'annual'
          ? selection.billing
          : 'annual',
      );
    } else if (selection.serviceId === 'websites') {
      setFamily('website');
      setSelectedWebPlanId('web-pro');
      setBilling('monthly');
    } else if (selection.source === 'service') {
      setFamily('saas');
      setSelectedSaasPlanId('pro');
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

    if (family === 'bundle') {
      const systemTier = paidSaasTiers.find((p) => p.id === 'system-pro') ?? paidSaasTiers[paidSaasTiers.length - 1];
      const cycle: 'monthly' | 'quarterly' | 'annual' =
        billing === 'quarterly' || billing === 'annual' ? billing : 'monthly';
      const cycleMonths = cycle === 'annual' ? 12 : cycle === 'quarterly' ? 3 : 1;
      const monthlyRate = Math.round(systemTier[cycle] / cycleMonths);
      return {
        title: t(systemTier.name, lang),
        subtitle:
          cycle === 'monthly'
            ? lang === 'fr'
              ? 'SEO Local PRO + Sites Web PRO SEO + CRM PRO'
              : lang === 'es'
              ? 'SEO Local PRO + Web PRO SEO + CRM PRO'
              : 'Local SEO PRO + Website PRO SEO + CRM PRO'
            : lang === 'fr'
            ? `Soit ${monthlyRate} $/mois (${cycle === 'quarterly' ? 'engagement 3 mois' : 'engagement 12 mois'})`
            : lang === 'es'
            ? `Equivale a $${monthlyRate}/mes (${cycle === 'quarterly' ? '3 meses' : '12 meses'})`
            : `$${monthlyRate}/mo equiv. (${cycle === 'quarterly' ? '3-month plan' : '12-month plan'})`,
        priceDisplay: `$${systemTier[cycle].toLocaleString()}`,
        cycleSuffix:
          cycle === 'quarterly'
            ? lang === 'fr'
              ? '/ 3 mois'
              : lang === 'es'
              ? '/ 3 meses'
              : '/ 3 mo'
            : cycle === 'annual'
            ? lang === 'fr'
              ? '/ 12 mois'
              : lang === 'es'
              ? '/ 12 meses'
              : '/ 12 mo'
            : lang === 'fr'
            ? '/ mois'
            : lang === 'es'
            ? '/ mes'
            : '/ mo',
      };
    }

    const tier = paidSaasTiers.find((p) => p.id === selectedSaasPlanId) ?? paidSaasTiers[1];
    const cycle: 'monthly' | 'quarterly' | 'annual' =
      billing === 'quarterly' || billing === 'annual' ? billing : 'monthly';
    const isSystemPro = tier.id === 'system-pro';
    return {
      title: isSystemPro ? t(tier.name, lang) : `LocalBoost ${t(tier.name, lang)}`,
      subtitle: t(tier.audience, lang),
      priceDisplay: `$${tier[cycle].toLocaleString()}`,
      cycleSuffix:
        cycle === 'quarterly'
          ? lang === 'fr'
            ? '/trim.'
            : lang === 'es'
            ? '/trim.'
            : '/qtr'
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
          : '/mo',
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

  const resolveSignupPlanId = (): PlanTierId => {
    if (!hasPlanSelection) return 'free';
    if (family === 'website') return 'websites';
    if (family === 'bundle') return 'pro';
    if (selectedSaasPlanId === 'growth') return 'growth';
    if (selectedSaasPlanId === 'professional' || selectedSaasPlanId === 'pro' || selectedSaasPlanId === 'system-pro') return 'pro';
    return 'free';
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
    if ((authTab === 'signup' || authTab === 'admin-setup') && !allPwChecksPass) {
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
      authTab === 'admin-setup'
        ? await bootstrapAdmin(businessName.trim() || 'LocalBoost Admin', cleanEmail, password, captchaProof)
        : authTab === 'signup'
        ? await signUpWithEmail(businessName.trim(), cleanEmail, password, captchaProof, resolveSignupPlanId())
        : await signInWithEmail(cleanEmail, password, captchaProof);
    setBusy(false);

    if (res.ok) {
      onClose();
      onEnterDemoApp(res.role === 'admin' || res.role === 'staff' ? 'admin' : 'client');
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

  const switchMode = (next: 'login' | 'signup' | 'admin-setup') => {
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
            <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#F7F9FC] dark:bg-white/5 border border-[#E5EAF1] dark:border-white/10 p-1">
              <button
                type="button"
                onClick={() => {
                  setFamily('website');
                  setBilling('monthly');
                }}
                className={`rounded-lg py-2 px-1.5 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap ${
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
                  if (selectedSaasPlanId === 'system-pro') setSelectedSaasPlanId('pro');
                  setBilling('annual');
                }}
                className={`rounded-lg py-2 px-1.5 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap truncate ${
                  family === 'saas'
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                    : 'text-[#475569] dark:text-slate-300'
                }`}
              >
                {COPY.saasTab[lang]}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFamily('bundle');
                  setSelectedSaasPlanId('system-pro');
                  if (billing === 'buyout') setBilling('annual');
                }}
                className={`rounded-lg py-2 px-1.5 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap ${
                  family === 'bundle'
                    ? 'bg-[#F4B942] text-[#0B1426]'
                    : 'text-[#B45309] dark:text-[#F4B942]'
                }`}
              >
                {COPY.bundleTab[lang]}
              </button>
            </div>

            {family === 'bundle' ? (
              <div className="rounded-xl border border-[#F4B942]/55 bg-[#FFFBEB] dark:bg-[#19160A] p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#B45309] dark:text-[#F4B942]">
                      {lang === 'fr' ? 'Pack tout-en-un' : lang === 'es' ? 'Pack todo en uno' : 'All-in-one bundle'}
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
                      {lang === 'fr' ? 'Offre System Pro' : lang === 'es' ? 'Plan System Pro' : 'System Pro'}
                    </h3>
                  </div>
                  <div className="text-right tabular-nums shrink-0">
                    <p className="font-display text-2xl font-extrabold text-[#14213D] dark:text-white">
                      ${billing === 'quarterly' ? '249' : billing === 'annual' ? '237' : '297'}
                      <span className="text-[11px] font-normal text-[#64748B] dark:text-slate-400">
                        {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                      </span>
                    </p>
                    {billing !== 'monthly' && (
                      <p className="text-[10px] font-medium text-[#B45309] dark:text-[#F4B942]">
                        {billing === 'quarterly'
                          ? lang === 'fr' ? '747 $ / 3 mois' : lang === 'es' ? '$747 / 3 meses' : '$747 / 3 mo'
                          : lang === 'fr' ? '2 844 $ / 12 mois' : lang === 'es' ? '$2,844 / 12 meses' : '$2,844 / 12 mo'}
                      </p>
                    )}
                  </div>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-[#334155] dark:text-slate-200">
                  {[
                    { en: 'Local SEO & Reviews — PRO', fr: 'SEO Local & Avis — PRO', es: 'SEO Local y Reseñas — PRO' },
                    { en: 'Websites — PRO SEO (20 pages)', fr: 'Sites Web — PRO SEO (20 pages)', es: 'Sitios Web — PRO SEO (20 págs.)' },
                    { en: 'CRM & AI Tools — PRO (25 services)', fr: 'CRM & Outils IA — PRO (25 services)', es: 'CRM e IA — PRO (25 servicios)' },
                    { en: 'All free tools included', fr: 'Tous les outils gratuits inclus', es: 'Herramientas gratis incluidas' },
                  ].map((item) => (
                    <li key={item.en} className="flex items-start gap-1.5">
                      <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                      <span>{t(item, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="space-y-2.5">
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
                        const cycleMonths = cycle === 'annual' ? 12 : cycle === 'quarterly' ? 3 : 1;
                        const perMonth = Math.round(tier[cycle] / cycleMonths);
                        const isBundle = tier.id === 'system-pro';
                        return (
                          <button
                            key={tier.id}
                            type="button"
                            onClick={() => {
                              setSelectedSaasPlanId(tier.id);
                              if (tier.id === 'system-pro') setFamily('bundle');
                            }}
                            className={`rounded-xl border p-3.5 text-left transition-all ${
                              active
                                ? isBundle
                                  ? 'border-[#F4B942] bg-[#FFFBEB] dark:bg-[#19160A] ring-1 ring-[#F4B942]'
                                  : 'border-[#16B8A6] bg-[#F0FDFA] dark:bg-[#072220] ring-1 ring-[#16B8A6]'
                                : isBundle
                                ? 'border-[#F4B942]/45 bg-[#FFFBEB]/40 dark:bg-[#19160A]/50'
                                : 'border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-white/[0.03]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-display text-sm font-bold text-[#14213D] dark:text-white leading-tight">
                                {isBundle ? 'System Pro' : t(tier.name, lang)}
                              </span>
                              {active && (
                                <Check
                                  className={`h-4 w-4 shrink-0 ${
                                    isBundle ? 'text-[#B45309] dark:text-[#F4B942]' : 'text-[#0E7A6E] dark:text-[#2DD4BF]'
                                  }`}
                                />
                              )}
                            </div>
                            <p className="mt-1 font-display text-xl font-extrabold text-[#14213D] dark:text-white tabular-nums">
                              ${perMonth.toLocaleString()}
                              <span className="text-[11px] font-normal text-[#64748B] dark:text-slate-400">
                                {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                              </span>
                            </p>
                            <p className="mt-1 text-[11px] text-[#64748B] dark:text-slate-400 leading-snug">
                              {cycle === 'monthly'
                                ? `${tier.locations} ${lang === 'fr' ? 'fiche(s)' : lang === 'es' ? 'local(es)' : 'loc.'}`
                                : `$${tier[cycle].toLocaleString()}${cycle === 'quarterly' ? '/3m' : '/12m'}`}
                            </p>
                          </button>
                        );
                      })}
                </div>
                {family === 'website' && (
                  <button
                    type="button"
                    onClick={() => {
                      setFamily('bundle');
                      setSelectedSaasPlanId('system-pro');
                      setBilling('annual');
                    }}
                    className="w-full rounded-xl border border-[#F4B942]/40 bg-[#FFFBEB]/60 dark:bg-[#19160A]/60 px-3.5 py-2 text-left text-[11px] text-[#92400E] dark:text-[#FDE68A] hover:border-[#F4B942] transition-colors flex items-center justify-between gap-2"
                  >
                    <span>
                      {lang === 'fr'
                        ? 'Tout regrouper : Offre System Pro (Sites Web PRO SEO + SEO Local PRO + CRM PRO) dès 237 $/mois'
                        : lang === 'es'
                        ? 'Todo en uno: Plan System Pro (Web PRO SEO + SEO Local PRO + CRM PRO) desde $237/mes'
                        : 'Bundle all offers: System Pro (Website PRO SEO + Local SEO PRO + CRM PRO) from $237/mo'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                )}
              </div>
            )}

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

        <LocalBoostVisualPanel lang={lang} mode={authTab === 'login' ? 'login' : 'signup'} />

        <div className="flex flex-col px-6 py-7 sm:px-9 sm:py-8 max-h-[92vh] overflow-y-auto">
          <div className="mx-auto my-auto w-full max-w-[330px] space-y-4">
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

            {authTab === 'login' && (
              <h2 className="font-display text-[22px] sm:text-2xl font-extrabold leading-tight tracking-tight text-[#14213D] dark:text-white text-center">
                {googleOnlyAccess
                  ? lang === 'fr'
                    ? 'Accès Google autorisé'
                    : lang === 'es'
                    ? 'Acceso Google autorizado'
                    : 'Authorized Google Access'
                  : COPY.loginTitle[lang]}
              </h2>
            )}
            {authTab === 'admin-setup' && (
              <div className="rounded-xl border border-[#16B8A6]/40 bg-[#F0FDFA] dark:bg-[#072220] p-3 text-center">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{COPY.adminSetupTitle[lang]}</span>
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#475569] dark:text-slate-300">
                  {COPY.adminSetupDesc[lang]}
                </p>
              </div>
            )}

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
                    {isAdmin
                      ? COPY.adminScope[lang]
                      : isStaff
                      ? COPY.staffScope[lang]
                      : COPY.clientScope[lang]}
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
                    onEnterDemoApp(isAdmin || isStaff ? 'admin' : 'client');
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
                {googleOnlyAccess ? (
                  <div className="space-y-3.5">
                    <div className="rounded-xl border border-[#16B8A6]/35 bg-[#F0FDFA] dark:bg-[#072220] p-3.5 text-center space-y-1">
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
                        <ShieldCheck className="h-4 w-4" />
                        <span>
                          {lang === 'fr'
                            ? 'Accès réservé (phase de configuration)'
                            : lang === 'es'
                            ? 'Acceso restringido (configuración)'
                            : 'Restricted access (setup phase)'}
                        </span>
                      </p>
                      <p className="text-[11px] leading-relaxed text-[#475569] dark:text-slate-300">
                        {lang === 'fr'
                          ? 'La connexion est actuellement limitée au compte Google administrateur et aux utilisateurs autorisés. L’accès dédié Hostinger / WordPress sera branché une fois la plateforme finalisée.'
                          : lang === 'es'
                          ? 'El acceso está limitado actualmente a la cuenta Google administradora y a los usuarios autorizados antes de conectar Hostinger / WordPress.'
                          : 'Access is currently reserved for the administrator Google account and explicitly authorized users ahead of the Hostinger / WordPress login rollout.'}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={busy}
                      onClick={handleGoogleSignIn}
                      className="w-full inline-flex items-center justify-center gap-3 rounded-full border border-[#CBD5E1] dark:border-white/25 bg-white dark:bg-white/[0.06] px-4 py-3 text-sm font-semibold text-[#14213D] dark:text-white hover:bg-[#F8FAFC] dark:hover:bg-white/10 transition-colors shadow-xs disabled:opacity-60"
                    >
                      <svg viewBox="0 0 48 48" className="h-5 w-5 shrink-0" aria-hidden="true">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                      </svg>
                      <span>
                        {busy
                          ? COPY.signingIn[lang]
                          : lang === 'fr'
                          ? 'Continuer avec Google'
                          : lang === 'es'
                          ? 'Continuar con Google'
                          : 'Sign in with Google'}
                      </span>
                    </button>
                  </div>
                ) : (
                <>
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

                  {(authTab === 'signup' || authTab === 'admin-setup') && (
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder={
                        authTab === 'admin-setup'
                          ? lang === 'fr'
                            ? 'Nom complet de l’administrateur'
                            : lang === 'es'
                            ? 'Nombre del administrador'
                            : 'Administrator full name'
                          : COPY.companyPlaceholder[lang]
                      }
                      className="w-full rounded-full border border-[#CBD5E1] dark:border-white/20 bg-[#F8FAFC] dark:bg-white/[0.06] px-4 py-2.5 text-sm text-[#14213D] dark:text-white placeholder:text-slate-400 focus:border-[#16B8A6] focus:outline-none transition-colors"
                    />
                  )}

                  {(authTab === 'signup' || authTab === 'admin-setup') && (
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
                      : authTab === 'admin-setup'
                      ? COPY.adminSetupSubmit[lang]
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
                </>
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

                {!googleOnlyAccess && (
                  <p className="text-center text-xs text-[#475569] dark:text-slate-300 pt-0.5">
                    {authTab === 'login' ? COPY.noAccount[lang] : COPY.haveAccount[lang]}
                    <button
                      type="button"
                      onClick={() => switchMode(authTab === 'login' ? 'signup' : 'login')}
                      className="font-bold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
                    >
                      {authTab === 'login' ? COPY.switchToSignup[lang] : COPY.switchToLogin[lang]}
                    </button>
                  </p>
                )}

                {needsAdminSetup && authTab !== 'admin-setup' && (
                  <div className="pt-1 text-center">
                    <button
                      type="button"
                      onClick={() => switchMode('admin-setup')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#16B8A6]/40 bg-[#F0FDFA] dark:bg-[#072220] px-3 py-1 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:bg-[#16B8A6]/15 transition-colors"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>{COPY.adminSetupBtn[lang]}</span>
                    </button>
                  </div>
                )}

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
