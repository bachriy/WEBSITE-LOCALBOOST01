import { useState } from 'react';
import { Box, Check, Eye, Copy, Trash2, Sparkles, Search, X } from 'lucide-react';
import type { WbTemplateItem } from '../../types/websiteBuilder';
import { Showcase3DCanvas } from './Showcase3DCanvas';
import { FlagshipFullPagePreview } from './FlagshipFullPagePreview';
import { StructureTemplatesPreview } from './StructureTemplatesPreview';

interface TemplateLibraryViewProps {
  templates: WbTemplateItem[];
  onUseTemplate: (tpl: WbTemplateItem) => void;
  onDuplicateTemplate: (tpl: WbTemplateItem) => void;
  onDeleteCustomTemplate: (id: string) => void;
}

export function TemplateLibraryView({
  templates,
  onUseTemplate,
  onDuplicateTemplate,
  onDeleteCustomTemplate,
}: TemplateLibraryViewProps) {
  const [query, setQuery] = useState('');
  const [styleFilter, setStyleFilter] = useState('All');
  const [tierFilter, setTierFilter] = useState<'all' | 'structures' | 'signatures' | '3d' | 'local'>('structures');
  const [previewTpl, setPreviewTpl] = useState<WbTemplateItem | null>(null);

  const countStructures = templates.filter((t) => Boolean(t.structurePreviewId)).length;
  const countSignatures = templates.filter((t) => Boolean(t.flagshipPreviewId)).length;
  const count3d = templates.filter((t) => t.is3dFeatured).length;
  const countLocal = templates.filter((t) => !t.is3dFeatured && !t.structurePreviewId).length;

  const styles = ['All', ...Array.from(new Set(templates.map((t) => t.style)))];
  const filtered = templates.filter((t) => {
    const matchesTier =
      tierFilter === 'all' ||
      (tierFilter === 'structures'
        ? Boolean(t.structurePreviewId)
        : tierFilter === 'signatures'
        ? Boolean(t.flagshipPreviewId)
        : tierFilter === '3d'
        ? Boolean(t.is3dFeatured)
        : !t.is3dFeatured && !t.structurePreviewId);
    const matchesStyle = styleFilter === 'All' || t.style === styleFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.industry.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      (t.benchmarkStyle || '').toLowerCase().includes(q);
    return matchesTier && matchesStyle && matchesQuery;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-white border border-[#E5EAF1] p-1 self-start shrink-0 overflow-x-auto max-w-full">
          {[
            { id: 'all' as const, label: `All (${templates.length})` },
            { id: 'structures' as const, label: `Structures 01–13 (${countStructures})` },
            { id: 'signatures' as const, label: `Signatures (${countSignatures})` },
            { id: '3d' as const, label: `3D (${count3d})` },
            { id: 'local' as const, label: `Local (${countLocal})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setTierFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                tierFilter === tab.id ? 'bg-[#14213D] text-white' : 'text-[#475569] hover:text-[#14213D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1 lg:justify-end">
          <div className="relative flex-1 max-w-sm">
            <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              className="w-full rounded-lg border border-[#CBD5E1] bg-white pl-9 pr-3 py-2 text-xs text-[#14213D]"
              placeholder={`Search ${templates.length} templates (3D, SaaS, trades)...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#14213D]"
            value={styleFilter}
            onChange={(e) => setStyleFilter(e.target.value)}
          >
            {styles.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((tpl) => (
          <div
            key={tpl.id}
            className={`rounded-2xl border bg-white overflow-hidden flex flex-col justify-between transition-colors ${
              tpl.is3dFeatured ? 'border-[#16B8A6]/50 hover:border-[#16B8A6]' : 'border-[#E5EAF1] hover:border-[#16B8A6]'
            }`}
          >
            <div>
              <div className="relative aspect-[16/10] bg-[#0B1426] overflow-hidden">
                <img
                  src={tpl.previewImage}
                  alt={tpl.industry}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1426]/90 via-[#0B1426]/20 to-transparent p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    {tpl.modelCode ? (
                      <span className="text-white/95 drop-shadow">
                        {tpl.modelCode} · {tpl.activityMode === 'preserved' ? 'Structure conservée' : 'Services directs'}
                      </span>
                    ) : tpl.is3dFeatured ? (
                      <span className="inline-flex items-center gap-1 rounded bg-[#0B1426]/90 px-2 py-0.5 text-[#16B8A6] border border-[#16B8A6]/40">
                        <Box className="h-3 w-3" />
                        3D WebGL
                      </span>
                    ) : <span />}
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#16B8A6]">
                      {tpl.industry}{tpl.isCustom ? ' · Custom' : ''}
                    </p>
                    <h3 className="font-display text-base font-bold text-white">{tpl.name}</h3>
                  </div>
                </div>
              </div>
              <div className="p-4 space-y-2.5">
                {tpl.benchmarkStyle && (
                  <p className="text-[11px] font-semibold text-[#0E7A6E]">{tpl.benchmarkStyle}</p>
                )}
                <p className="text-xs text-[#475569] leading-relaxed">{tpl.description}</p>
                <div className="flex items-center gap-1.5">
                  {[tpl.palette.primary, tpl.palette.secondary, tpl.palette.accent].map((c) => (
                    <span key={c} className="h-3.5 w-6 rounded border border-black/10" style={{ backgroundColor: c }} />
                  ))}
                  <span className="text-[11px] text-[#64748B] ml-1 truncate">
                    {tpl.headingFont} · {tpl.defaultPages.length} pages
                  </span>
                </div>
              </div>
            </div>

            <div className="px-4 pb-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onUseTemplate(tpl)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#14213D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1E3158]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#16B8A6]" />
                Use Template
              </button>
              <button
                type="button"
                onClick={() => setPreviewTpl(tpl)}
                className="rounded-lg border border-[#CBD5E1] p-2 text-[#475569] hover:text-[#14213D]"
                aria-label="Preview template"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDuplicateTemplate(tpl)}
                className="rounded-lg border border-[#CBD5E1] p-2 text-[#475569] hover:text-[#14213D]"
                aria-label="Duplicate template"
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
              {tpl.isCustom && (
                <button
                  type="button"
                  onClick={() => onDeleteCustomTemplate(tpl.id)}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                  aria-label="Delete custom template"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {previewTpl && previewTpl.flagshipPreviewId && (
        <FlagshipFullPagePreview
          templateId={previewTpl.flagshipPreviewId}
          lang="en"
          onClose={() => setPreviewTpl(null)}
          onUseTemplate={() => {
            const chosen = previewTpl;
            setPreviewTpl(null);
            onUseTemplate(chosen);
          }}
        />
      )}

      {previewTpl && previewTpl.structurePreviewId && (
        <StructureTemplatesPreview
          templateId={previewTpl.structurePreviewId}
          lang="fr"
          onClose={() => setPreviewTpl(null)}
          onUseTemplate={() => {
            const chosen = previewTpl;
            setPreviewTpl(null);
            onUseTemplate(chosen);
          }}
        />
      )}

      {previewTpl && !previewTpl.flagshipPreviewId && !previewTpl.structurePreviewId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/85 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewTpl(null)}
        >
          <div
            className={`w-full rounded-2xl bg-white border border-[#E5EAF1] overflow-hidden shadow-2xl ${
              previewTpl.scene3dPreset ? 'max-w-4xl' : 'max-w-2xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 bg-[#0B1426] text-white flex items-center justify-between">
              <span className="font-display font-bold text-sm">
                {previewTpl.name} · {previewTpl.industry}
                {previewTpl.is3dFeatured ? ' · 3D WebGL' : ''}
              </span>
              <button type="button" onClick={() => setPreviewTpl(null)} className="p-1 text-slate-300 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
            {previewTpl.scene3dPreset ? (
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 bg-[#0B1426] p-3">
                  <Showcase3DCanvas
                    preset={previewTpl.scene3dPreset}
                    accentHex={previewTpl.palette.accent}
                    label={previewTpl.name}
                    heightClass="h-[340px] sm:h-[390px]"
                  />
                </div>
                <div className="lg:col-span-5 p-5 flex flex-col justify-between gap-4 text-xs text-[#334155]">
                  <div className="space-y-3">
                    {previewTpl.benchmarkStyle && (
                      <p className="text-[11px] font-semibold text-[#0E7A6E]">{previewTpl.benchmarkStyle}</p>
                    )}
                    <p className="text-sm text-[#14213D] font-semibold">{previewTpl.description}</p>
                    {previewTpl.features3d && (
                      <ul className="space-y-1.5">
                        {previewTpl.features3d.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <p><strong>Style:</strong> {previewTpl.style} · <strong>Fonts:</strong> {previewTpl.headingFont} / {previewTpl.bodyFont}</p>
                    <p><strong>Best for:</strong> {previewTpl.bestFor || previewTpl.industry}</p>
                    <p><strong>Pages:</strong> {previewTpl.defaultPages.join(', ')}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const chosen = previewTpl;
                      setPreviewTpl(null);
                      onUseTemplate(chosen);
                    }}
                    className="w-full rounded-lg bg-[#16B8A6] px-4 py-2.5 font-bold text-[#0B1426] hover:bg-[#19ccb8]"
                  >
                    Create 3D Client Site from This Template
                  </button>
                </div>
              </div>
            ) : (
              <>
                <img src={previewTpl.previewImage} alt={previewTpl.name} className="w-full h-52 object-cover" />
                <div className="p-5 space-y-3 text-xs text-[#334155]">
                  <p className="text-sm text-[#14213D] font-semibold">{previewTpl.description}</p>
                  <p><strong>Style:</strong> {previewTpl.style} · <strong>Fonts:</strong> {previewTpl.headingFont} / {previewTpl.bodyFont}</p>
                  <p><strong>Main services:</strong> {previewTpl.mainServices}</p>
                  <p><strong>Default pages:</strong> {previewTpl.defaultPages.join(', ')}</p>
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        const chosen = previewTpl;
                        setPreviewTpl(null);
                        onUseTemplate(chosen);
                      }}
                      className="rounded-lg bg-[#16B8A6] px-4 py-2 font-bold text-[#0B1426]"
                    >
                      Create Client Site from This Template
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
