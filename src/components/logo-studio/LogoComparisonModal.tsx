import React from 'react';
import { Check, X } from 'lucide-react';
import type { Lang } from '../../types/site';
import { LIBRARY_CAT_I18N, STUDIO_COPY, tr } from './i18n';
import { LogoPreviewBox } from './LogoPreviewBox';
import type { BrandInfo, ColorPalette3, LogoConceptMeta, LogoCustomizations } from './types';

interface LogoComparisonModalProps {
  lang: Lang;
  concepts: LogoConceptMeta[];
  selectedConceptId: string;
  brand: BrandInfo;
  palette: ColorPalette3;
  custom: LogoCustomizations;
  onSelect: (concept: LogoConceptMeta) => void;
  onRemove: (id: string) => void;
  onClose: () => void;
}

export const LogoComparisonModal: React.FC<LogoComparisonModalProps> = ({
  lang,
  concepts,
  selectedConceptId,
  brand,
  palette,
  custom,
  onSelect,
  onRemove,
  onClose,
}) => {
  if (concepts.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={tr(STUDIO_COPY.compare.title, lang)}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#0D131C] shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-xl font-extrabold text-[#14213D] dark:text-white tracking-tight">
              {tr(STUDIO_COPY.compare.title, lang)} ({concepts.length}/3)
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              {tr(STUDIO_COPY.compare.sub, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label={tr(STUDIO_COPY.compare.close, lang)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          className={`mt-6 grid gap-5 ${
            concepts.length === 1
              ? 'grid-cols-1 max-w-md mx-auto'
              : concepts.length === 2
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {concepts.map((concept) => {
            const isActive = concept.id === selectedConceptId;
            return (
              <div
                key={concept.id}
                className={`rounded-2xl border p-4 flex flex-col gap-3 transition-colors ${
                  isActive
                    ? 'border-[#16B8A6] bg-[#16B8A6]/5'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-bold text-[#14213D] dark:text-white">{concept.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {concept.method === 'lettermark'
                        ? lang === 'fr' ? 'Monogramme' : lang === 'es' ? 'Monograma' : 'Lettermark'
                        : lang === 'fr' ? 'Symbole' : lang === 'es' ? 'Símbolo' : 'Symbol'}{' '}
                      · {tr(LIBRARY_CAT_I18N[concept.category], lang)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(concept.id)}
                    className="p-1.5 rounded-md text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                    title={tr(STUDIO_COPY.compare.remove, lang)}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white lb-keep-light p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    {tr(STUDIO_COPY.compare.lightH, lang)}
                  </div>
                  <LogoPreviewBox
                    brand={brand}
                    concept={concept}
                    palette={palette}
                    custom={custom}
                    layoutOverride="horizontal"
                    variation="full-color"
                    className="h-24"
                  />
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0B1426] p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    {tr(STUDIO_COPY.compare.darkH, lang)}
                  </div>
                  <LogoPreviewBox
                    brand={brand}
                    concept={concept}
                    palette={palette}
                    custom={custom}
                    layoutOverride="horizontal"
                    variation="white"
                    className="h-24"
                  />
                </div>

                <div className="rounded-xl border border-slate-200 bg-white lb-keep-light p-3">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                    {tr(STUDIO_COPY.compare.verticalMark, lang)}
                  </div>
                  <LogoPreviewBox
                    brand={brand}
                    concept={concept}
                    palette={palette}
                    custom={custom}
                    layoutOverride="vertical"
                    variation="full-color"
                    className="h-32"
                  />
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {concept.description}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    onSelect(concept);
                    onClose();
                  }}
                  className={`w-full py-2.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#16B8A6] text-white'
                      : 'bg-[#14213D] dark:bg-white text-white dark:text-[#0B1426] hover:opacity-90'
                  }`}
                >
                  {isActive && <Check className="w-4 h-4" />}
                  {isActive ? tr(STUDIO_COPY.compare.selected, lang) : tr(STUDIO_COPY.compare.selectThis, lang)}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
