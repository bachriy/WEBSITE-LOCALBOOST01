import { useEffect, useState } from 'react';
import { doc, getDoc, updateDoc, increment, serverTimestamp } from 'firebase/firestore';
import { ArrowRight, ExternalLink, QrCode, AlertTriangle } from 'lucide-react';
import type { Lang } from '../types/site';
import { db } from '../lib/firebase';
import { BrandLogo } from '../components/BrandLogo';
import { normalizeSafeHttpUrl } from '../components/RealQrCode';

interface QrRedirectPageProps {
  lang: Lang;
  shortCode: string;
  onExit: () => void;
}

type RedirectState =
  | { status: 'loading' }
  | { status: 'redirecting'; label: string; destination: string }
  | { status: 'inactive' }
  | { status: 'not_found' }
  | { status: 'error' };

export function QrRedirectPage({ lang, shortCode, onExit }: QrRedirectPageProps) {
  const [state, setState] = useState<RedirectState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    const resolveAndRedirect = async () => {
      if (!/^[a-zA-Z0-9_-]{1,32}$/.test(shortCode)) {
        setState({ status: 'not_found' });
        return;
      }

      try {
        const ref = doc(db, 'qrCodes', shortCode);
        const snap = await getDoc(ref);
        if (cancelled) return;

        if (!snap.exists()) {
          setState({ status: 'not_found' });
          return;
        }

        const data = snap.data();
        if (data.isActive !== true) {
          setState({ status: 'inactive' });
          return;
        }

        const safeUrl = normalizeSafeHttpUrl(String(data.destinationUrl || ''));
        if (!safeUrl) {
          setState({ status: 'not_found' });
          return;
        }

        // Best-effort atomic +1 scan increment (strictly allowed by firestore.rules).
        try {
          await updateDoc(ref, {
            scanCount: increment(1),
            updatedAt: serverTimestamp(),
          });
        } catch {
          // Never block the visitor redirect if counting fails due to offline/network rules.
        }

        if (cancelled) return;
        setState({
          status: 'redirecting',
          label: String(data.label || shortCode),
          destination: safeUrl,
        });

        window.location.replace(safeUrl);
      } catch {
        if (!cancelled) setState({ status: 'error' });
      }
    };

    void resolveAndRedirect();
    return () => {
      cancelled = true;
    };
  }, [shortCode]);

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-[#E5EAF1] bg-white p-8 text-center shadow-lg space-y-5">
        <div className="flex justify-center">
          <BrandLogo variant="dark" />
        </div>

        {state.status === 'loading' && (
          <>
            <div className="mx-auto h-12 w-12 rounded-xl bg-[#16B8A6]/15 text-[#0E7A6E] flex items-center justify-center">
              <QrCode className="h-6 w-6 animate-pulse" />
            </div>
            <h1 className="font-display text-xl font-bold text-[#14213D]">
              {lang === 'fr' ? 'Redirection en cours...' : lang === 'es' ? 'Redirigiendo...' : 'Redirecting...'}
            </h1>
            <p className="text-xs text-[#64748B]">
              {lang === 'fr'
                ? 'Vérification du lien dynamique.'
                : lang === 'es'
                ? 'Verificando el enlace dinámico.'
                : 'Resolving dynamic destination.'}
            </p>
          </>
        )}

        {state.status === 'redirecting' && (
          <>
            <div className="mx-auto h-12 w-12 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
              <ExternalLink className="h-6 w-6" />
            </div>
            <h1 className="font-display text-xl font-bold text-[#14213D]">{state.label}</h1>
            <p className="text-xs text-[#64748B] break-all">{state.destination}</p>
            <a
              href={state.destination}
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
            >
              <span>{lang === 'fr' ? 'Ouvrir le lien' : lang === 'es' ? 'Abrir enlace' : 'Continue to destination'}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </>
        )}

        {(state.status === 'inactive' || state.status === 'not_found' || state.status === 'error') && (
          <>
            <div className="mx-auto h-12 w-12 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="font-display text-xl font-bold text-[#14213D]">
              {state.status === 'inactive'
                ? lang === 'fr' ? 'Ce code QR est désactivé' : lang === 'es' ? 'Este código QR está pausado' : 'This QR code is paused'
                : lang === 'fr' ? 'Code QR introuvable' : lang === 'es' ? 'Código QR no encontrado' : 'QR code not found'}
            </h1>
            <p className="text-sm text-[#64748B]">
              {state.status === 'inactive'
                ? lang === 'fr'
                  ? 'Le propriétaire a temporairement suspendu ce lien dynamique.'
                  : 'The owner has temporarily paused this dynamic link.'
                : lang === 'fr'
                ? 'Vérifiez le lien ou contactez l’établissement concerné.'
                : 'Please check the link or contact the business.'}
            </p>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1c2d52] transition-colors"
            >
              <span>{lang === 'fr' ? 'Retour à LocalBoost' : lang === 'es' ? 'Volver a LocalBoost' : 'Back to LocalBoost'}</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
