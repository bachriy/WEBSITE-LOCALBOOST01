import { useState, useEffect } from 'react';
import { X, ShieldCheck, Cookie } from 'lucide-react';
import type { Lang } from '../types/site';

export interface CookiePrefs {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  version: number;
  updatedAt: string;
}

interface CookieModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
}

interface CookieBannerProps {
  lang: Lang;
  onCustomize: () => void;
}

const STORAGE_KEY = 'localboost_cookie_prefs_v1';
const CONSENT_VERSION = 1;

export function getSavedCookiePrefs(): CookiePrefs | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePrefs>;
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.marketing !== 'boolean') {
      return null;
    }
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      marketing: Boolean(parsed.marketing),
      preferences: typeof parsed.preferences === 'boolean' ? parsed.preferences : true,
      version: typeof parsed.version === 'number' ? parsed.version : CONSENT_VERSION,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

function saveCookiePrefs(next: Omit<CookiePrefs, 'version' | 'updatedAt'>): CookiePrefs {
  const payload: CookiePrefs = {
    ...next,
    necessary: true,
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    window.dispatchEvent(new CustomEvent('localboost:cookie-consent-updated', { detail: payload }));
  } catch {
    // ignore storage errors
  }
  return payload;
}

const COPY = {
  bannerTitle: {
    en: 'We respect your privacy',
    fr: 'Nous respectons votre vie privée',
    es: 'Respetamos tu privacidad',
  },
  bannerDesc: {
    en: 'Necessary storage keeps sign-in, language, and security active. Optional analytics and marketing remain off unless you accept them.',
    fr: 'Les cookies nécessaires assurent votre session, la langue et la sécurité. Les cookies analytiques et marketing restent désactivés sans votre accord.',
    es: 'El almacenamiento necesario mantiene la sesión, el idioma y la seguridad. Analítica y marketing permanecen desactivados sin tu permiso.',
  },
  customize: { en: 'Customize', fr: 'Personnaliser', es: 'Personalizar' },
  title: { en: 'Cookie Preferences', fr: 'Préférences cookies', es: 'Preferencias de cookies' },
  desc: {
    en: 'Choose which storage categories you allow. Strictly necessary storage keeps language, authentication, and anti-abuse protection working.',
    fr: 'Choisissez les catégories autorisées. Les cookies strictement nécessaires assurent la langue, la connexion sécurisée et la protection anti-intrusion.',
    es: 'Elige las categorías permitidas. Las necesarias mantienen el idioma, la sesión y la protección de seguridad.',
  },
  necessary: {
    en: 'Necessary & Security (always active)',
    fr: 'Nécessaires & sécurité (toujours actifs)',
    es: 'Necesarias y seguridad (siempre activas)',
  },
  analytics: { en: 'Analytics', fr: 'Analytique', es: 'Analítica' },
  analyticsDesc: {
    en: 'Anonymous audience measurement to improve page quality.',
    fr: 'Mesure d’audience anonyme pour améliorer la qualité du site.',
    es: 'Medición anónima para mejorar el rendimiento del sitio.',
  },
  marketing: { en: 'Marketing', fr: 'Marketing', es: 'Marketing' },
  marketingDesc: {
    en: 'Campaign attribution and relevant local offers.',
    fr: 'Suivi des campagnes et offres locales pertinentes.',
    es: 'Seguimiento de campañas y ofertas relevantes.',
  },
  preferences: { en: 'Preferences', fr: 'Préférences', es: 'Preferencias' },
  preferencesDesc: {
    en: 'Theme (light/dark) and display conveniences.',
    fr: 'Mémorisation du thème (clair/sombre) et confort d’affichage.',
    es: 'Tema (claro/oscuro) y ajustes visuales.',
  },
  reject: { en: 'Reject Optional', fr: 'Tout refuser', es: 'Rechazar opcionales' },
  save: { en: 'Save Preferences', fr: 'Enregistrer', es: 'Guardar' },
  acceptAll: { en: 'Accept All', fr: 'Tout accepter', es: 'Aceptar todo' },
  lastUpdated: { en: 'Last saved:', fr: 'Dernier choix enregistré :', es: 'Última actualización:' },
};

export function CookieConsentBanner({ lang, onCustomize }: CookieBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getSavedCookiePrefs() === null);
    const onUpdate = () => setVisible(false);
    window.addEventListener('localboost:cookie-consent-updated', onUpdate);
    return () => window.removeEventListener('localboost:cookie-consent-updated', onUpdate);
  }, []);

  if (!visible) return null;

  const choose = (acceptAll: boolean) => {
    saveCookiePrefs({
      necessary: true,
      analytics: acceptAll,
      marketing: acceptAll,
      preferences: true,
    });
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label={COPY.bannerTitle[lang]}
      className="fixed bottom-4 left-4 right-4 sm:left-5 sm:right-auto sm:max-w-md z-40 rounded-2xl border border-[#E5EAF1] dark:border-white/15 bg-white/98 dark:bg-[#0B1426]/98 backdrop-blur-md p-4 shadow-2xl"
    >
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#E6F9F6] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF]">
          <Cookie className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="font-display text-sm font-bold text-[#14213D] dark:text-white">
            {COPY.bannerTitle[lang]}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-slate-300">
            {COPY.bannerDesc[lang]}
          </p>
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={onCustomize}
          className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:bg-[#F1F5F9] dark:hover:bg-white/10"
        >
          {COPY.customize[lang]}
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className="rounded-lg border border-[#DCE4EE] dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-white/10"
        >
          {COPY.reject[lang]}
        </button>
        <button
          type="button"
          onClick={() => choose(true)}
          className="rounded-lg bg-[#16B8A6] px-3.5 py-1.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8]"
        >
          {COPY.acceptAll[lang]}
        </button>
      </div>
    </div>
  );
}

export function CookiePreferencesModal({ lang, open, onClose }: CookieModalProps) {
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [preferences, setPreferences] = useState(true);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const saved = getSavedCookiePrefs();
    if (saved) {
      setAnalytics(saved.analytics);
      setMarketing(saved.marketing);
      setPreferences(saved.preferences);
      setSavedAt(saved.updatedAt);
    } else {
      setSavedAt(null);
    }
  }, [open]);

  if (!open) return null;

  const persist = (next: { analytics: boolean; marketing: boolean; preferences: boolean }) => {
    saveCookiePrefs({ necessary: true, ...next });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B1426]/65 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] p-6 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#16B8A6]" />
            <h2 className="text-lg font-bold text-[#14213D] dark:text-white">{COPY.title[lang]}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-white/10"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
          {COPY.desc[lang]}
        </p>

        <div className="mt-5 divide-y divide-[#E5EAF1] dark:divide-white/10 border-y border-[#E5EAF1] dark:border-white/10">
          <div className="flex items-center justify-between py-3 gap-4 text-sm">
            <div>
              <p className="font-semibold text-[#14213D] dark:text-white">{COPY.necessary[lang]}</p>
            </div>
            <input type="checkbox" checked disabled className="h-4 w-4 accent-[#16B8A6]" />
          </div>
          {(
            [
              { key: 'analytics', value: analytics, setter: setAnalytics, desc: COPY.analyticsDesc[lang] },
              { key: 'marketing', value: marketing, setter: setMarketing, desc: COPY.marketingDesc[lang] },
              { key: 'preferences', value: preferences, setter: setPreferences, desc: COPY.preferencesDesc[lang] },
            ] as const
          ).map((item) => (
            <label key={item.key} className="flex items-center justify-between py-3 gap-4 text-sm cursor-pointer">
              <div>
                <p className="font-semibold text-[#14213D] dark:text-white">{COPY[item.key][lang]}</p>
                <p className="text-xs text-[#64748B] dark:text-slate-400">{item.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={item.value}
                onChange={(e) => item.setter(e.target.checked)}
                className="h-4 w-4 shrink-0 accent-[#16B8A6]"
              />
            </label>
          ))}
        </div>

        {savedAt && (
          <p className="mt-3 text-[11px] text-[#64748B] dark:text-slate-400">
            {COPY.lastUpdated[lang]} {new Date(savedAt).toLocaleString()}
          </p>
        )}

        <div className="mt-5 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            onClick={() => persist({ analytics: false, marketing: false, preferences: false })}
            className="rounded-lg border border-[#E5EAF1] dark:border-white/15 px-4 py-2 text-xs font-semibold text-[#334155] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-white/10"
          >
            {COPY.reject[lang]}
          </button>
          <button
            type="button"
            onClick={() => persist({ analytics, marketing, preferences })}
            className="rounded-lg bg-[#14213D] dark:bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-[#1c2d52] dark:hover:bg-white/25"
          >
            {COPY.save[lang]}
          </button>
          <button
            type="button"
            onClick={() => persist({ analytics: true, marketing: true, preferences: true })}
            className="rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8]"
          >
            {COPY.acceptAll[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}
