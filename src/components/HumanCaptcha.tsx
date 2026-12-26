import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Loader2, RefreshCw, ShieldCheck } from 'lucide-react';
import type { Lang } from '../types/site';

interface HumanCaptchaProps {
  lang: Lang;
  onVerified: (proof: string | null) => void;
  resetTrigger?: number;
}

const COPY = {
  label: {
    fr: 'Vérification anti-robot (CAPTCHA)',
    en: 'Human verification (CAPTCHA)',
    es: 'Verificación anti-bot (CAPTCHA)',
  },
  placeholder: {
    fr: 'Code à 5 caractères',
    en: '5-character code',
    es: 'Código de 5 caracteres',
  },
  verifyBtn: { fr: 'Valider', en: 'Verify', es: 'Validar' },
  refreshAria: {
    fr: 'Générer un nouveau code',
    en: 'Generate new code',
    es: 'Generar nuevo código',
  },
  verified: {
    fr: 'Vérification humaine confirmée',
    en: 'Human verification confirmed',
    es: 'Verificación humana confirmada',
  },
  invalid: {
    fr: 'Code incorrect ou expiré. Veuillez réessayer.',
    en: 'Incorrect or expired code. Please try again.',
    es: 'Código incorrecto o caducado. Inténtalo de nuevo.',
  },
  loadError: {
    fr: 'Impossible de charger le CAPTCHA.',
    en: 'Could not load CAPTCHA.',
    es: 'No se pudo cargar el CAPTCHA.',
  },
};

export function HumanCaptcha({ lang, onVerified, resetTrigger = 0 }: HumanCaptchaProps) {
  const [token, setToken] = useState('');
  const [svgDataUrl, setSvgDataUrl] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');

  const loadChallenge = useCallback(async () => {
    setLoading(true);
    setVerified(false);
    setAnswer('');
    setError('');
    onVerified(null);
    try {
      const res = await fetch('/api/captcha/challenge', {
        method: 'GET',
        headers: { Accept: 'application/json' },
        cache: 'no-store',
      });
      if (!res.ok) throw new Error('challenge_failed');
      const data = (await res.json()) as { token?: string; svg?: string };
      if (!data.token || !data.svg) throw new Error('invalid_payload');
      setToken(data.token);
      setSvgDataUrl(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(data.svg)}`);
    } catch {
      setError(COPY.loadError[lang]);
      setSvgDataUrl('');
      setToken('');
    } finally {
      setLoading(false);
    }
  }, [lang, onVerified]);

  useEffect(() => {
    void loadChallenge();
  }, [loadChallenge, resetTrigger]);

  const handleVerify = async () => {
    const clean = answer.trim();
    if (!token || clean.length < 4 || verifying) return;
    setVerifying(true);
    setError('');
    try {
      const res = await fetch('/api/captcha/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, answer: clean }),
      });
      const data = (await res.json()) as { ok?: boolean; proof?: string };
      if (res.ok && data.ok && data.proof) {
        setVerified(true);
        onVerified(data.proof);
      } else {
        setError(COPY.invalid[lang]);
        await loadChallenge();
      }
    } catch {
      setError(COPY.invalid[lang]);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="rounded-xl border border-[#DCE4EE] dark:border-white/15 bg-[#F8FAFC] dark:bg-white/[0.04] p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200">
          <ShieldCheck className="h-3.5 w-3.5 text-[#0E7A6E] dark:text-[#2DD4BF]" />
          {COPY.label[lang]}
        </span>
        {!verified && (
          <button
            type="button"
            onClick={() => void loadChallenge()}
            disabled={loading}
            aria-label={COPY.refreshAria[lang]}
            className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-[#64748B] dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/10 disabled:opacity-50"
          >
            <RefreshCw className={`h-3 w-3 ${loading ? 'animate-spin' : ''}`} />
          </button>
        )}
      </div>

      {verified ? (
        <div className="flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{COPY.verified[lang]}</span>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-2">
            <div className="h-11 w-36 shrink-0 rounded-lg border border-[#DCE4EE] dark:border-white/10 bg-[#F1F5F9] overflow-hidden flex items-center justify-center">
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#0E7A6E]" />
              ) : svgDataUrl ? (
                <img
                  src={svgDataUrl}
                  alt={COPY.label[lang]}
                  className="h-full w-full object-cover select-none"
                  draggable={false}
                />
              ) : null}
            </div>
            <input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value.toUpperCase().slice(0, 6))}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  void handleVerify();
                }
              }}
              placeholder={COPY.placeholder[lang]}
              aria-label={COPY.placeholder[lang]}
              autoComplete="off"
              spellCheck={false}
              className="flex-1 min-w-0 rounded-lg border border-[#DCE4EE] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-2 text-sm font-mono font-bold tracking-widest uppercase text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => void handleVerify()}
              disabled={verifying || loading || answer.trim().length < 4}
              className="shrink-0 rounded-lg bg-[#0E7A6E] px-3 py-2 text-xs font-bold text-white hover:bg-[#0b6359] transition-colors disabled:opacity-45"
            >
              {verifying ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : COPY.verifyBtn[lang]}
            </button>
          </div>
          {error && (
            <p className="text-[11px] font-medium text-rose-600 dark:text-rose-400">{error}</p>
          )}
        </>
      )}
    </div>
  );
}
