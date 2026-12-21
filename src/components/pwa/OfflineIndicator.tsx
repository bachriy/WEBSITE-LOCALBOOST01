import { WifiOff } from 'lucide-react';
import type { Lang } from '../../types/site';
import { useOnlineStatus } from './useOnlineStatus';

const COPY = {
  en: 'Offline — showing saved data. Changes sync when you reconnect.',
  fr: 'Hors ligne — données enregistrées affichées. Synchro automatique au retour du réseau.',
  es: 'Sin conexión — mostrando datos guardados. Se sincronizará al volver la red.',
};

export function OfflineIndicator({ lang = 'en' }: { lang?: Lang }) {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 right-4 sm:right-auto z-50 inline-flex items-center gap-2.5 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950 px-4 py-2.5 text-xs font-semibold text-amber-900 dark:text-amber-100 shadow-lg"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>{COPY[lang] || COPY.en}</span>
    </div>
  );
}
