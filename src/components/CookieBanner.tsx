import { useState, useEffect } from 'react';
import { X, ShieldCheck } from 'lucide-react';
import type { Lang } from '../types/site';

interface CookiePrefs {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
}

interface CookieModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
}

const STORAGE_KEY = 'localboost_cookie_prefs_v1';

const COPY = {
  title: { en: 'Cookie Preferences', fr: 'Préférences cookies', es: 'Preferencias de cookies' },
  desc: {
    en: 'Choose which storage categories you allow. Strictly necessary storage keeps language and session preferences working.',
    fr: 'Choisissez les catégories autorisées. Les cookies strictement nécessaires assurent la langue et vos réglages de base.',
    es: 'Elige las categorías permitidas. Las necesarias mantienen el idioma y ajustes básicos.',
  },
  necessary: { en: 'Necessary (always active)', fr: 'Nécessaires (toujours actifs)', es: 'Necesarias (siempre activas)' },
  analytics: { en: 'Analytics', fr: 'Analytique', es: 'Analítica' },
  marketing: { en: 'Marketing', fr: 'Marketing', es: 'Marketing' },
  preferences: { en: 'Preferences', fr: 'Préférences', es: 'Preferencias' },
  reject: { en: 'Necessary Only', fr: 'Refuser optionnels', es: 'Solo necesarias' },
  save: { en: 'Save Preferences', fr: 'Enregistrer', es: 'Guardar' },
  acceptAll: { en: 'Accept All', fr: 'Tout accepter', es: 'Aceptar todo' },
};

export function CookiePreferencesModal({ lang, open, onClose }: CookieModalProps) {
  const [prefs, setPrefs] = useState<CookiePrefs>({
    necessary: true,
    analytics: false,
    marketing: false,
    preferences: true,
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setPrefs(JSON.parse(saved) as CookiePrefs);
    } catch {
      // ignore storage errors
    }
  }, [open]);

  if (!open) return null;

  const persist = (next: CookiePrefs) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0B1426]/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-2xl border border-[#E5EAF1] bg-white p-6 shadow-2xl animate-fade-up">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#16B8A6]" />
            <h2 className="text-lg font-bold text-[#14213D]">{COPY.title[lang]}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#14213D]"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-2 text-sm text-[#64748B] leading-relaxed">{COPY.desc[lang]}</p>

        <div className="mt-5 divide-y divide-[#E5EAF1] border-y border-[#E5EAF1]">
          <div className="flex items-center justify-between py-3 text-sm">
            <span className="font-medium text-[#14213D]">{COPY.necessary[lang]}</span>
            <input type="checkbox" checked disabled className="h-4 w-4 accent-[#16B8A6]" />
          </div>
          {(['analytics', 'marketing', 'preferences'] as const).map((key) => (
            <label key={key} className="flex items-center justify-between py-3 text-sm cursor-pointer">
              <span className="font-medium text-[#14213D]">{COPY[key][lang]}</span>
              <input
                type="checkbox"
                checked={prefs[key]}
                onChange={(e) => setPrefs((prev) => ({ ...prev, [key]: e.target.checked }))}
                className="h-4 w-4 accent-[#16B8A6]"
              />
            </label>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            onClick={() => persist({ necessary: true, analytics: false, marketing: false, preferences: false })}
            className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-semibold text-[#334155] hover:bg-[#F7F9FC]"
          >
            {COPY.reject[lang]}
          </button>
          <button
            type="button"
            onClick={() => persist(prefs)}
            className="rounded-lg bg-[#14213D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1c2d52]"
          >
            {COPY.save[lang]}
          </button>
          <button
            type="button"
            onClick={() => persist({ necessary: true, analytics: true, marketing: true, preferences: true })}
            className="rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
          >
            {COPY.acceptAll[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}
