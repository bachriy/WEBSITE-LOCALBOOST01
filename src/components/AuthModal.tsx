import { useState, useEffect, type FormEvent } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Lang } from '../types/site';
import { BrandLogo } from './BrandLogo';

interface AuthModalProps {
  lang: Lang;
  open: boolean;
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onEnterDemoApp: (view: 'client' | 'admin') => void;
}

const COPY = {
  loginTitle: { en: 'Sign in to LocalBoost', fr: 'Connexion à LocalBoost', es: 'Inicia sesión en LocalBoost' },
  signupTitle: { en: 'Create your free account', fr: 'Créez votre compte gratuit', es: 'Crea tu cuenta gratuita' },
  resetTitle: { en: 'Recover your password', fr: 'Réinitialiser le mot de passe', es: 'Recuperar contraseña' },
  email: { en: 'Work email', fr: 'E-mail professionnel', es: 'Correo profesional' },
  password: { en: 'Password', fr: 'Mot de passe', es: 'Contraseña' },
  business: { en: 'Business name', fr: 'Nom de l’établissement', es: 'Nombre del negocio' },
  demoNotice: {
    en: 'Authentication is in preview mode. Submitting opens the interactive Demo Application workspace (Client & Admin views) with clearly labeled sample data.',
    fr: 'L’authentification est en mode aperçu. Valider ouvre l’espace applicatif de démonstration (vues Client et Administrateur).',
    es: 'Autenticación en modo vista previa. Al enviar se abre el panel de demostración (vistas Cliente y Admin).',
  },
  submitLogin: { en: 'Open Demo Workspace', fr: 'Ouvrir l’espace démo', es: 'Abrir panel demo' },
  submitSignup: { en: 'Start Free Preview', fr: 'Démarrer l’aperçu gratuit', es: 'Iniciar vista previa' },
  submitReset: { en: 'Send Recovery Link', fr: 'Envoyer le lien', es: 'Enviar enlace' },
  forgot: { en: 'Forgot password?', fr: 'Mot de passe oublié ?', es: '¿Olvidaste tu contraseña?' },
  switchSignup: { en: 'Need an account? Sign up', fr: 'Pas encore de compte ? S’inscrire', es: '¿No tienes cuenta? Regístrate' },
  switchLogin: { en: 'Already have an account? Login', fr: 'Déjà un compte ? Connexion', es: '¿Ya tienes cuenta? Inicia sesión' },
  resetSent: {
    en: 'Preview mode: no email was sent, as live SMTP is not yet connected.',
    fr: 'Mode aperçu : aucun e-mail réel envoyé car le serveur SMTP n’est pas encore connecté.',
    es: 'Modo vista previa: no se envió correo real (SMTP aún no conectado).',
  },
};

export function AuthModal({ lang, open, initialMode, onClose, onEnterDemoApp }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>(initialMode);
  const [email, setEmail] = useState('');
  const [business, setBusiness] = useState('');
  const [password, setPassword] = useState('');
  const [roleView, setRoleView] = useState<'client' | 'admin'>('client');
  const [error, setError] = useState('');
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError('');
      setResetDone(false);
    }
  }, [open, initialMode]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) {
      setError(
        lang === 'fr'
          ? 'Veuillez saisir une adresse e-mail valide.'
          : lang === 'es'
          ? 'Introduce un correo válido.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    if (mode === 'reset') {
      setResetDone(true);
      return;
    }
    onClose();
    onEnterDemoApp(roleView);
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
          {mode === 'login' ? COPY.loginTitle[lang] : mode === 'signup' ? COPY.signupTitle[lang] : COPY.resetTitle[lang]}
        </h2>

        <p className="mt-2 text-xs leading-relaxed text-[#64748B] rounded-lg bg-[#F7F9FC] border border-[#E5EAF1] p-3">
          {COPY.demoNotice[lang]}
        </p>

        {resetDone && mode === 'reset' ? (
          <div className="mt-5 rounded-xl bg-[#F0FDFA] border border-[#16B8A6]/30 p-4 text-sm text-[#0E7A6E] flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
            <span>{COPY.resetSent[lang]}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1.5">{COPY.business[lang]}</label>
                <input
                  type="text"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Salon Atelier Nord"
                  className="w-full rounded-lg border border-[#E5EAF1] bg-white px-3.5 py-2.5 text-sm text-[#14213D] focus:border-[#16B8A6] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#334155] mb-1.5">{COPY.email[lang]}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@business.com"
                required
                className="w-full rounded-lg border border-[#E5EAF1] bg-white px-3.5 py-2.5 text-sm text-[#14213D] focus:border-[#16B8A6] focus:outline-none"
              />
            </div>

            {mode !== 'reset' && (
              <div>
                <label className="block text-xs font-semibold text-[#334155] mb-1.5">{COPY.password[lang]}</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-[#E5EAF1] bg-white px-3.5 py-2.5 text-sm text-[#14213D] focus:border-[#16B8A6] focus:outline-none"
                />
              </div>
            )}

            {mode !== 'reset' && (
              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-xs font-medium text-[#64748B]">
                  {lang === 'fr' ? 'Ouvrir en tant que' : lang === 'es' ? 'Abrir vista' : 'Preview role'}
                </span>
                <div className="inline-flex rounded-lg bg-[#F7F9FC] p-1 border border-[#E5EAF1]">
                  <button
                    type="button"
                    onClick={() => setRoleView('client')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      roleView === 'client' ? 'bg-white text-[#14213D] shadow-sm' : 'text-[#64748B]'
                    }`}
                  >
                    Client
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoleView('admin')}
                    className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                      roleView === 'admin' ? 'bg-white text-[#14213D] shadow-sm' : 'text-[#64748B]'
                    }`}
                  >
                    Admin
                  </button>
                </div>
              </div>
            )}

            {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#14213D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1c2d52] transition-colors"
            >
              <span>
                {mode === 'login' ? COPY.submitLogin[lang] : mode === 'signup' ? COPY.submitSignup[lang] : COPY.submitReset[lang]}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        )}

        <div className="mt-5 flex items-center justify-between text-xs text-[#64748B] border-t border-[#E5EAF1] pt-4">
          <button
            type="button"
            onClick={() => {
              setResetDone(false);
              setMode(mode === 'login' ? 'signup' : 'login');
            }}
            className="font-medium text-[#14213D] hover:text-[#16B8A6]"
          >
            {mode === 'login' ? COPY.switchSignup[lang] : COPY.switchLogin[lang]}
          </button>
          {mode === 'login' && (
            <button type="button" onClick={() => setMode('reset')} className="hover:text-[#14213D]">
              {COPY.forgot[lang]}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
