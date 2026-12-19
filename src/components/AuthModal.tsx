import { useState } from 'react';
import { X, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import type { Lang } from '../types/site';
import { BrandLogo } from './BrandLogo';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  lang: Lang;
  open: boolean;
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onEnterDemoApp: (view: 'client') => void;
}

const COPY = {
  loginTitle: {
    en: 'Sign in to LocalBoost',
    fr: 'Connexion sécurisée à LocalBoost',
    es: 'Inicia sesión en LocalBoost',
  },
  signupTitle: {
    en: 'Create your LocalBoost account',
    fr: 'Créez votre compte LocalBoost',
    es: 'Crea tu cuenta de LocalBoost',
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
  previewBtn: {
    en: 'Explore Client Demo Preview',
    fr: 'Explorer l’aperçu Client (démo)',
    es: 'Explorar vista Cliente (demo)',
  },
  securityNote: {
    en: 'Protected by Google Sign-In and server-verified role rules. Administrator access is never exposed as a public button and only activates for authorized verified accounts.',
    fr: 'Protégé par la connexion Google et des règles serveur strictes. L’accès administrateur n’est jamais exposé en bouton public et s’active uniquement pour les comptes vérifiés autorisés.',
    es: 'Protegido por inicio de sesión con Google y reglas verificadas en el servidor. El acceso de administrador solo se activa para cuentas verificadas autorizadas.',
  },
  orLabel: { en: 'or', fr: 'ou', es: 'o' },
  signedInAs: { en: 'Signed in as', fr: 'Connecté en tant que', es: 'Conectado como' },
  openWorkspace: { en: 'Open Workspace', fr: 'Ouvrir mon espace', es: 'Abrir mi espacio' },
  signOut: { en: 'Sign out', fr: 'Se déconnecter', es: 'Cerrar sesión' },
};

export function AuthModal({ lang, open, initialMode, onClose, onEnterDemoApp }: AuthModalProps) {
  const { user, isAdmin, signInWithGoogle, logout } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleGoogleSignIn = async () => {
    setError('');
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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/65 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-[#E5EAF1] bg-white p-7 shadow-2xl animate-fade-up">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#14213D]"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <BrandLogo variant="dark" />
        <h2 className="mt-5 font-display text-2xl font-bold text-[#14213D]">
          {initialMode === 'signup' ? COPY.signupTitle[lang] : COPY.loginTitle[lang]}
        </h2>

        <div className="mt-3 rounded-xl bg-[#F7F9FC] border border-[#E5EAF1] p-3.5 flex items-start gap-2.5 text-xs leading-relaxed text-[#475569]">
          <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
          <span>{COPY.securityNote[lang]}</span>
        </div>

        {user ? (
          <div className="mt-5 space-y-3">
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-xs">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-semibold">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{COPY.signedInAs[lang]}</span>
              </div>
              <p className="mt-1 font-medium text-[#14213D] break-all">{user.email}</p>
              {isAdmin && (
                <p className="mt-1 text-[11px] font-semibold text-[#0E7A6E]">
                  {lang === 'fr' ? 'Rôle vérifié : Administrateur' : 'Verified role: Administrator'}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnterDemoApp('client');
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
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
          <div className="mt-5 space-y-4">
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

            <div className="flex items-center gap-3 text-[11px] text-[#64748B]">
              <span className="h-px flex-1 bg-[#E5EAF1]" />
              <span>{COPY.orLabel[lang]}</span>
              <span className="h-px flex-1 bg-[#E5EAF1]" />
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onEnterDemoApp('client');
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF1] bg-white px-4 py-2.5 text-sm font-semibold text-[#334155] hover:bg-[#F7F9FC] transition-colors"
            >
              <span>{COPY.previewBtn[lang]}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
