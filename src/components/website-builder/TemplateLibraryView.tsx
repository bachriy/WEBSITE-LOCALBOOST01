import { useState } from 'react';
import { Eye, Copy, Trash2, Sparkles, Search, X } from 'lucide-react';
import type { WbTemplateItem } from '../../types/websiteBuilder';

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
  const [previewTpl, setPreviewTpl] = useState<WbTemplateItem | null>(null);

  const styles = ['All', ...Array.from(new Set(templates.map((t) => t.style)))];
  const filtered = templates.filter((t) => {
    const matchesStyle = styleFilter === 'All' || t.style === styleFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      t.name.toLowerCase().includes(q) ||
      t.industry.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q);
    return matchesStyle && matchesQuery;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            className="w-full rounded-lg border border-[#CBD5E1] bg-white pl-9 pr-3 py-2 text-xs text-[#14213D]"
            placeholder="Search 19+ industry templates..."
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((tpl) => (
          <div
            key={tpl.id}
            className="rounded-2xl border border-[#E5EAF1] bg-white overflow-hidden flex flex-col justify-between hover:border-[#16B8A6] transition-colors"
          >
            <div>
              <div className="relative aspect-[16/10] bg-[#0B1426] overflow-hidden">
                <img
                  src={tpl.previewImage}
                  alt={tpl.industry}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1426]/85 via-transparent to-transparent p-3 flex flex-col justify-end">
                  <p className="text-[11px] font-semibold text-[#16B8A6]">
                    {tpl.industry}{tpl.isCustom ? ' · Custom' : ''}
                  </p>
                  <h3 className="font-display text-base font-bold text-white">{tpl.name}</h3>
                </div>
              </div>
              <div className="p-4 space-y-2.5">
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

      {previewTpl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/80 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewTpl(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white border border-[#E5EAF1] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 bg-[#0B1426] text-white flex items-center justify-between">
              <span className="font-display font-bold text-sm">{previewTpl.name} · {previewTpl.industry}</span>
              <button type="button" onClick={() => setPreviewTpl(null)} className="p-1 text-slate-300 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>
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
          </div>
        </div>
      )}
    </div>
  );
}
