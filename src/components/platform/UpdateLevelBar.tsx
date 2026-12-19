import { CheckCircle2, ArrowUpCircle } from 'lucide-react';
import type { Lang } from '../../types/site';

interface UpdateLevelBarProps {
  lang: Lang;
  level: number;
  count: number;
  justUpdated: boolean;
  lastUpdateLabel?: string;
  compact?: boolean;
}

export function UpdateLevelBar({
  lang,
  level,
  count,
  justUpdated,
  lastUpdateLabel,
  compact = false,
}: UpdateLevelBarProps) {
  const progressInLevel = ((count % 5) / 5) * 100;
  const displayPercent = count > 0 && progressInLevel === 0 ? 100 : progressInLevel;
  const isGreen = count > 0 || justUpdated;

  const levelWord = lang === 'fr' ? 'Niveau' : lang === 'es' ? 'Nivel' : 'Level';
  const statusText = isGreen
    ? lang === 'fr'
      ? 'Mise à jour active'
      : lang === 'es'
      ? 'Actualización activa'
      : 'Update active'
    : lang === 'fr'
    ? 'En attente d’action'
    : lang === 'es'
    ? 'Esperando acción'
    : 'Ready for action';

  if (compact) {
    return (
      <div
        className={`inline-flex items-center gap-2.5 rounded-lg border px-3 py-1.5 text-xs transition-all duration-300 ${
          isGreen
            ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
            : 'border-[#E5EAF1] bg-[#F7F9FC] text-[#475569]'
        } ${justUpdated ? 'ring-2 ring-emerald-500/40' : ''}`}
        title={lastUpdateLabel || statusText}
      >
        {isGreen ? (
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
        ) : (
          <ArrowUpCircle className="h-3.5 w-3.5 text-[#64748B] shrink-0" />
        )}
        <span className="font-mono-data font-bold whitespace-nowrap">
          {levelWord} {level}
        </span>
        <span className="hidden sm:block h-1.5 w-14 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
          <span
            className={`block h-full rounded-full transition-all duration-500 ${
              isGreen ? 'bg-emerald-500' : 'bg-[#64748B]/40'
            }`}
            style={{ width: `${Math.max(isGreen ? 18 : 6, displayPercent)}%` }}
          />
        </span>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border p-4 transition-all duration-300 ${
        isGreen
          ? 'border-emerald-500/40 bg-emerald-500/8'
          : 'border-[#E5EAF1] bg-white'
      } ${justUpdated ? 'ring-2 ring-emerald-500/35' : ''}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {isGreen ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
          ) : (
            <ArrowUpCircle className="h-4 w-4 text-[#64748B] shrink-0" />
          )}
          <span
            className={`font-display text-sm font-bold ${
              isGreen ? 'text-emerald-700 dark:text-emerald-300' : 'text-[#14213D]'
            }`}
          >
            {levelWord} {level} — {statusText}
          </span>
        </div>
        <span
          className={`font-mono-data text-xs font-semibold ${
            isGreen ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#64748B]'
          }`}
        >
          {count} {lang === 'fr' ? 'MAJ' : lang === 'es' ? 'act.' : 'updates'}
        </span>
      </div>

      <div className="mt-3 h-2 w-full rounded-full bg-black/8 dark:bg-white/10 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isGreen ? 'bg-emerald-500' : 'bg-[#64748B]/35'
          }`}
          style={{ width: `${Math.max(isGreen ? 14 : 0, displayPercent)}%` }}
        />
      </div>

      {lastUpdateLabel && (
        <p className="mt-2 text-xs text-[#64748B]">
          {lang === 'fr' ? 'Dernière validation : ' : lang === 'es' ? 'Última validación: ' : 'Latest action: '}
          <span className={isGreen ? 'font-medium text-emerald-700 dark:text-emerald-300' : ''}>
            {lastUpdateLabel}
          </span>
        </p>
      )}
    </div>
  );
}
