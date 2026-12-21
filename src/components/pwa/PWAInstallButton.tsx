import { useState } from 'react';
import { Smartphone, Download, Share, X } from 'lucide-react';
import type { Lang } from '../../types/site';
import { usePWAInstall } from './usePWAInstall';

const COPY = {
  en: {
    installBtn: 'Install App',
    iosBtn: 'Add to Phone',
    guideTitle: 'Install on your phone or computer',
    guideIosStep1: '1. Tap the Share button in Safari.',
    guideIosStep2: '2. Scroll down and tap "Add to Home Screen".',
    guideDesktopStep:
      'In Chrome or Edge, click the Install icon on the right side of the address bar, or open the menu and choose "Install LocalBoost".',
    close: 'Close',
  },
  fr: {
    installBtn: 'Installer l’appli',
    iosBtn: 'Mettre sur téléphone',
    guideTitle: 'Ajouter sur votre téléphone',
    guideIosStep1: '1. Appuyez sur le bouton Partager en bas de Safari.',
    guideIosStep2: '2. Choisissez « Sur l’écran d’accueil ».',
    guideDesktopStep:
      'Sur Chrome / Edge (Android ou ordinateur), ouvrez le menu puis choisissez « Installer l’application ».',
    close: 'Fermer',
  },
  es: {
    installBtn: 'Instalar app',
    iosBtn: 'Añadir al móvil',
    guideTitle: 'Añadir a tu teléfono',
    guideIosStep1: '1. Pulsa el botón Compartir en Safari.',
    guideIosStep2: '2. Pulsa «Añadir a pantalla de inicio».',
    guideDesktopStep:
      'En Chrome o Edge, abre el menú y elige «Instalar aplicación».',
    close: 'Cerrar',
  },
};

export function PWAInstallButton({
  lang = 'en',
  variant = 'outline',
}: {
  lang?: Lang;
  variant?: 'outline' | 'sidebar';
}) {
  const c = COPY[lang] || COPY.en;
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const btnClass =
    variant === 'sidebar'
      ? 'w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#16B8A6]/40 bg-[#16B8A6]/12 px-3 py-2 text-xs font-semibold text-[#16B8A6] hover:bg-[#16B8A6]/20 transition-colors whitespace-nowrap'
      : 'inline-flex items-center gap-2 rounded-xl border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-4 py-2.5 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] transition-colors whitespace-nowrap';

  const handleClick = () => {
    if (isInstallable) {
      void install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button type="button" onClick={handleClick} className={btnClass}>
        {isInstallable ? (
          <Download className="h-4 w-4 shrink-0" />
        ) : (
          <Smartphone className="h-4 w-4 shrink-0" />
        )}
        <span>{isInstallable ? c.installBtn : c.iosBtn}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-[#0D1117] p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
                {c.guideTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="text-[#64748B] hover:text-[#14213D] dark:hover:text-white"
                aria-label={c.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="space-y-2 text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                <p className="flex items-center gap-2">
                  <Share className="h-4 w-4 text-[#16B8A6] shrink-0" />
                  <span>{c.guideIosStep1}</span>
                </p>
                <p>{c.guideIosStep2}</p>
              </div>
            ) : (
              <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed">
                {c.guideDesktopStep}
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full rounded-xl bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
            >
              {c.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
