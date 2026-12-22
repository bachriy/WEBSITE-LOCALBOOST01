import { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  Maximize2,
  Minimize2,
  Undo2,
  Redo2,
  Save,
  Download,
  Sparkles,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Loader2,
  Check,
  AlertCircle,
  Code2,
  Palette,
  Search,
  Plug,
  FileText,
  Layers,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import type {
  WbExportFormat,
  WbSection,
  WbSectionType,
  WebsiteProject,
} from '../../types/websiteBuilder';
import { WB_GOOGLE_FONTS } from '../../data/websiteTemplates';
import {
  generateRobotsTxt,
  generateSitemapXml,
  renderPageHtml,
} from './siteRenderer';
import { exportWebsitePackage } from './exportEngine';

interface WebsiteVisualEditorProps {
  lang: Lang;
  project: WebsiteProject;
  onBack: () => void;
  onSaveProject: (updated: WebsiteProject) => Promise<void> | void;
  onRecordExport: (siteId: string, format: WbExportFormat, fileName: string) => void;
  onSaveAsTemplate: (project: WebsiteProject) => void;
}

type EditorTab = 'content' | 'sections' | 'design' | 'seo' | 'code' | 'integrations' | 'export';

export function WebsiteVisualEditor({
  project,
  onBack,
  onSaveProject,
  onRecordExport,
  onSaveAsTemplate,
}: WebsiteVisualEditorProps) {
  const [history, setHistory] = useState<WebsiteProject[]>([project]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const current = history[historyIdx];

  const [activeSlug, setActiveSlug] = useState(current.pages[0]?.slug || 'index');
  const [viewport, setViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [fullscreen, setFullscreen] = useState(false);
  const [tab, setTab] = useState<EditorTab>('sections');
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    current.pages[0]?.sections[0]?.id || ''
  );

  const [aiPrompt, setAiPrompt] = useState('');
  const [rewriting, setRewriting] = useState(false);
  const [exporting, setExporting] = useState<WbExportFormat | null>(null);
  const [saving, setSaving] = useState(false);
  const [banner, setBanner] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [newSectionType, setNewSectionType] = useState<WbSectionType>('features');

  const activePage = useMemo(
    () => current.pages.find((p) => p.slug === activeSlug) || current.pages[0],
    [current.pages, activeSlug]
  );

  const activeSection = useMemo(
    () => activePage?.sections.find((s) => s.id === selectedSectionId) || activePage?.sections[0] || null,
    [activePage, selectedSectionId]
  );

  const commit = (updater: (prev: WebsiteProject) => WebsiteProject) => {
    const next = updater(current);
    const updated: WebsiteProject = { ...next, updatedAt: new Date().toISOString() };
    const sliced = history.slice(0, historyIdx + 1);
    sliced.push(updated);
    setHistory(sliced.slice(-25));
    setHistoryIdx(Math.min(sliced.length - 1, 24));
  };

  const canUndo = historyIdx > 0;
  const canRedo = historyIdx < history.length - 1;

  const previewHtml = useMemo(() => {
    if (!activePage) return '';
    return renderPageHtml(current, activePage, { inlineAssets: true });
  }, [current, activePage]);

  const handleSave = async () => {
    setSaving(true);
    setBanner(null);
    try {
      await onSaveProject(current);
      setBanner({ kind: 'ok', text: 'Website changes saved.' });
    } catch {
      setBanner({ kind: 'err', text: 'Could not save to cloud — saved locally.' });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateSection = (secId: string, patch: Partial<WbSection>) => {
    commit((prev) => ({
      ...prev,
      pages: prev.pages.map((pg) =>
        pg.slug !== activePage.slug
          ? pg
          : {
              ...pg,
              sections: pg.sections.map((s) => (s.id === secId ? { ...s, ...patch } : s)),
            }
      ),
    }));
  };

  const handleMoveSection = (secId: string, delta: number) => {
    commit((prev) => ({
      ...prev,
      pages: prev.pages.map((pg) => {
        if (pg.slug !== activePage.slug) return pg;
        const idx = pg.sections.findIndex((s) => s.id === secId);
        const nextIdx = idx + delta;
        if (idx < 0 || nextIdx < 0 || nextIdx >= pg.sections.length) return pg;
        const copy = [...pg.sections];
        const [moved] = copy.splice(idx, 1);
        copy.splice(nextIdx, 0, moved);
        return { ...pg, sections: copy };
      }),
    }));
  };

  const handleAddSection = () => {
    const newSec: WbSection = {
      id: `sec-${Date.now().toString(36)}`,
      type: newSectionType,
      eyebrow: newSectionType.toUpperCase(),
      heading: `New ${newSectionType} section`,
      subheading: 'Edit this subtitle or click Regenerate with AI to tailor it to your business.',
      ctaLabel: 'Request Free Quote',
      ctaHref: 'contact.html',
      items:
        newSectionType === 'text' || newSectionType === 'cta' || newSectionType === 'contact'
          ? []
          : [
              { id: `it-${Date.now()}-1`, title: 'Item One', description: 'Short conversion-focused detail.' },
              { id: `it-${Date.now()}-2`, title: 'Item Two', description: 'Short conversion-focused detail.' },
              { id: `it-${Date.now()}-3`, title: 'Item Three', description: 'Short conversion-focused detail.' },
            ],
    };
    commit((prev) => ({
      ...prev,
      pages: prev.pages.map((pg) =>
        pg.slug !== activePage.slug ? pg : { ...pg, sections: [...pg.sections, newSec] }
      ),
    }));
    setSelectedSectionId(newSec.id);
    setTab('content');
  };

  const handleDeleteSection = (secId: string) => {
    commit((prev) => ({
      ...prev,
      pages: prev.pages.map((pg) =>
        pg.slug !== activePage.slug
          ? pg
          : { ...pg, sections: pg.sections.filter((s) => s.id !== secId) }
      ),
    }));
  };

  const handleAiRewriteSection = async () => {
    if (!activeSection || !aiPrompt.trim()) return;
    setRewriting(true);
    setBanner(null);
    try {
      const resp = await fetch('/api/website-builder/regenerate-section', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: current.business.businessName,
          category: current.business.category,
          language: current.business.preferredLanguage,
          instruction: aiPrompt.trim(),
          section: activeSection,
        }),
      });
      const json = (await resp.json()) as {
        error?: string;
        section?: {
          eyebrow?: string;
          heading?: string;
          subheading?: string;
          body?: string;
          ctaLabel?: string;
          secondaryCtaLabel?: string;
          items?: Array<{ title: string; description: string; meta?: string }>;
        };
      };
      if (!resp.ok || !json.section) {
        setBanner({ kind: 'err', text: json.error || 'AI rewrite failed.' });
        return;
      }
      handleUpdateSection(activeSection.id, {
        eyebrow: json.section.eyebrow ?? activeSection.eyebrow,
        heading: json.section.heading ?? activeSection.heading,
        subheading: json.section.subheading ?? activeSection.subheading,
        body: json.section.body ?? activeSection.body,
        ctaLabel: json.section.ctaLabel ?? activeSection.ctaLabel,
        secondaryCtaLabel: json.section.secondaryCtaLabel ?? activeSection.secondaryCtaLabel,
        items: Array.isArray(json.section.items) && json.section.items.length > 0
          ? json.section.items.map((it, i) => ({
              id: `it-ai-${Date.now()}-${i}`,
              title: it.title,
              description: it.description,
              meta: it.meta || '',
            }))
          : activeSection.items,
      });
      setAiPrompt('');
      setBanner({ kind: 'ok', text: 'Section rewritten with AI. Preview updated.' });
    } catch {
      setBanner({ kind: 'err', text: 'Network error during AI rewrite.' });
    } finally {
      setRewriting(false);
    }
  };

  const handleExport = async (format: WbExportFormat) => {
    setExporting(format);
    setBanner(null);
    try {
      const result = await exportWebsitePackage(current, format, activePage.slug);
      onRecordExport(current.id, format, result.fileName);
      setBanner({ kind: 'ok', text: `${result.summary} (${result.fileName})` });
    } catch {
      setBanner({ kind: 'err', text: 'Export failed. Please try again.' });
    } finally {
      setExporting(null);
    }
  };

  const seoChecks = [
    { label: 'Unique SEO title & meta description', ok: Boolean(activePage?.seoTitle && activePage?.metaDescription) },
    { label: 'Semantic HTML5 & single H1 heading', ok: Boolean(activePage?.h1) },
    { label: 'LocalBusiness + Breadcrumb JSON-LD schema', ok: Boolean(current.business.businessName) },
    { label: 'FAQPage schema ready for AI answer engines (AEO)', ok: activePage?.sections.some((s) => s.type === 'faq') || false },
    { label: 'Consistent NAP (Name, Address, Phone)', ok: Boolean(current.business.businessName && (current.business.primaryPhone || current.business.email)) },
    { label: 'sitemap.xml & robots.txt generated', ok: true },
  ];

  const previewWidthClass =
    viewport === 'mobile' ? 'max-w-[390px]' : viewport === 'tablet' ? 'max-w-[768px]' : 'max-w-full';

  return (
    <div className={fullscreen ? 'fixed inset-0 z-50 bg-[#F7F9FC] flex flex-col' : 'rounded-2xl border border-[#E5EAF1] bg-white overflow-hidden flex flex-col min-h-[780px]'}>
      {/* Top Toolbar */}
      <div className="px-4 py-3 bg-[#0B1426] text-white flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold hover:bg-white/10"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Sites
          </button>
          <div>
            <p className="font-display text-sm font-bold leading-tight">{current.business.businessName}</p>
            <p className="text-[11px] text-[#16B8A6]">
              {current.business.category} · {current.pages.length} pages · {current.generatedBy === 'gemini-helium' ? 'AI Generated' : 'Template Draft'}
            </p>
          </div>
        </div>

        {/* Viewport & Undo/Redo */}
        <div className="flex items-center gap-2">
          <select
            className="rounded-lg bg-[#14213D] border border-white/20 px-2.5 py-1.5 text-xs font-semibold text-white"
            value={activePage?.slug}
            onChange={(e) => {
              setActiveSlug(e.target.value);
              const pg = current.pages.find((p) => p.slug === e.target.value);
              setSelectedSectionId(pg?.sections[0]?.id || '');
            }}
          >
            {current.pages.map((p) => (
              <option key={p.slug} value={p.slug}>{p.title}</option>
            ))}
          </select>

          <div className="hidden sm:inline-flex rounded-lg bg-[#14213D] border border-white/15 p-0.5">
            <button type="button" onClick={() => setViewport('desktop')} className={`p-1.5 rounded ${viewport === 'desktop' ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-300'}`} aria-label="Desktop preview"><Monitor className="h-3.5 w-3.5" /></button>
            <button type="button" onClick={() => setViewport('tablet')} className={`p-1.5 rounded ${viewport === 'tablet' ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-300'}`} aria-label="Tablet preview"><Tablet className="h-3.5 w-3.5" /></button>
            <button type="button" onClick={() => setViewport('mobile')} className={`p-1.5 rounded ${viewport === 'mobile' ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-300'}`} aria-label="Mobile preview"><Smartphone className="h-3.5 w-3.5" /></button>
          </div>

          <button type="button" disabled={!canUndo} onClick={() => setHistoryIdx((i) => Math.max(0, i - 1))} className="p-1.5 rounded-lg border border-white/20 disabled:opacity-30" aria-label="Undo"><Undo2 className="h-3.5 w-3.5" /></button>
          <button type="button" disabled={!canRedo} onClick={() => setHistoryIdx((i) => Math.min(history.length - 1, i + 1))} className="p-1.5 rounded-lg border border-white/20 disabled:opacity-30" aria-label="Redo"><Redo2 className="h-3.5 w-3.5" /></button>
          <button type="button" onClick={() => setFullscreen((f) => !f)} className="p-1.5 rounded-lg border border-white/20" aria-label="Fullscreen">{fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}</button>

          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3.5 py-1.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            Save
          </button>
        </div>
      </div>

      {banner && (
        <div className={`px-4 py-2 text-xs flex items-center justify-between gap-2 border-b ${banner.kind === 'ok' ? 'bg-[#F0FDFA] text-[#0E7A6E] border-[#16B8A6]/30' : 'bg-red-50 text-red-800 border-red-200'}`}>
          <span className="inline-flex items-center gap-2">
            {banner.kind === 'ok' ? <Check className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
            {banner.text}
          </span>
          <button type="button" onClick={() => setBanner(null)} className="font-bold">×</button>
        </div>
      )}

      {/* Split Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
        {/* Left Control Rail */}
        <div className="lg:col-span-4 xl:col-span-4 border-r border-[#E5EAF1] bg-white flex flex-col">
          <div className="flex items-center gap-1 p-2 border-b border-[#E5EAF1] overflow-x-auto bg-[#F7F9FC]">
            {[
              { id: 'sections', icon: Layers, label: 'Sections' },
              { id: 'content', icon: FileText, label: 'Edit' },
              { id: 'design', icon: Palette, label: 'Design' },
              { id: 'seo', icon: Search, label: 'SEO/AEO' },
              { id: 'code', icon: Code2, label: 'Code' },
              { id: 'integrations', icon: Plug, label: 'Links' },
              { id: 'export', icon: Download, label: 'Export' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id as EditorTab)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                    tab === item.id ? 'bg-[#14213D] text-white' : 'text-[#475569] hover:bg-white'
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="p-4 overflow-y-auto flex-1 space-y-4 text-xs text-[#202B3C]">
            {tab === 'sections' && activePage && (
              <div className="space-y-3">
                <div className="flex gap-2">
                  <select className="flex-1 rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs bg-white" value={newSectionType} onChange={(e) => setNewSectionType(e.target.value as WbSectionType)}>
                    <option value="features">Features Grid</option>
                    <option value="services">Services Grid</option>
                    <option value="process">Process Steps</option>
                    <option value="faq">FAQ Accordion</option>
                    <option value="testimonials">Testimonials</option>
                    <option value="gallery">Gallery / Projects</option>
                    <option value="cta">CTA Banner</option>
                    <option value="text">Text Block</option>
                    <option value="contact">Contact Form</option>
                  </select>
                  <button type="button" onClick={handleAddSection} className="inline-flex items-center gap-1 rounded-lg bg-[#14213D] px-3 py-1.5 text-xs font-semibold text-white">
                    <Plus className="h-3.5 w-3.5" /> Add
                  </button>
                </div>

                <div className="space-y-2">
                  {activePage.sections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      onClick={() => setSelectedSectionId(sec.id)}
                      className={`rounded-lg border p-3 cursor-pointer flex items-center justify-between gap-2 ${
                        activeSection?.id === sec.id ? 'border-[#16B8A6] bg-[#F0FDFA]' : 'border-[#E5EAF1] bg-white hover:border-[#94A3B8]'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-[#0E7A6E] uppercase">{idx + 1}. {sec.type}</p>
                        <p className="font-semibold text-[#14213D] truncate">{sec.heading}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button type="button" onClick={(e) => { e.stopPropagation(); handleMoveSection(sec.id, -1); }} className="p-1 rounded hover:bg-black/5" aria-label="Up"><ArrowUp className="h-3 w-3" /></button>
                        <button type="button" onClick={(e) => { e.stopPropagation(); handleMoveSection(sec.id, 1); }} className="p-1 rounded hover:bg-black/5" aria-label="Down"><ArrowDown className="h-3 w-3" /></button>
                        <button type="button" onClick={(e) => { e.stopPropagation(); handleDeleteSection(sec.id); }} className="p-1 rounded text-red-600 hover:bg-red-50" aria-label="Delete"><Trash2 className="h-3 w-3" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'content' && activeSection && (
              <div className="space-y-3">
                <div className="rounded-lg bg-[#F0FDFA] border border-[#16B8A6]/30 p-3 space-y-2">
                  <label className="font-semibold text-[#0E7A6E] block">Regenerate this section with AI</label>
                  <div className="flex gap-2">
                    <input
                      className="flex-1 rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs"
                      placeholder="e.g. Make it more urgent & add 24/7 mention"
                      value={aiPrompt}
                      onChange={(e) => setAiPrompt(e.target.value)}
                    />
                    <button
                      type="button"
                      disabled={rewriting}
                      onClick={handleAiRewriteSection}
                      className="rounded-md bg-[#14213D] px-3 py-1.5 text-white font-semibold disabled:opacity-60"
                    >
                      {rewriting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5 text-[#16B8A6]" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-[#14213D] mb-1">Eyebrow</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5" value={activeSection.eyebrow || ''} onChange={(e) => handleUpdateSection(activeSection.id, { eyebrow: e.target.value })} />
                </div>
                <div>
                  <label className="block font-semibold text-[#14213D] mb-1">Heading</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 font-semibold" value={activeSection.heading} onChange={(e) => handleUpdateSection(activeSection.id, { heading: e.target.value })} />
                </div>
                <div>
                  <label className="block font-semibold text-[#14213D] mb-1">Subheading</label>
                  <textarea className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5" rows={2} value={activeSection.subheading} onChange={(e) => handleUpdateSection(activeSection.id, { subheading: e.target.value })} />
                </div>
                <div>
                  <label className="block font-semibold text-[#14213D] mb-1">CTA Button Label & Link</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input className="rounded-lg border border-[#CBD5E1] px-2.5 py-1.5" value={activeSection.ctaLabel || ''} onChange={(e) => handleUpdateSection(activeSection.id, { ctaLabel: e.target.value })} placeholder="Button text" />
                    <input className="rounded-lg border border-[#CBD5E1] px-2.5 py-1.5" value={activeSection.ctaHref || ''} onChange={(e) => handleUpdateSection(activeSection.id, { ctaHref: e.target.value })} placeholder="contact.html" />
                  </div>
                </div>
                {activeSection.type === 'hero' && (
                  <div>
                    <label className="block font-semibold text-[#14213D] mb-1">Hero image URL (optional)</label>
                    <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5" value={activeSection.imageUrl || ''} onChange={(e) => handleUpdateSection(activeSection.id, { imageUrl: e.target.value })} placeholder="https://..." />
                  </div>
                )}

                {activeSection.items.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-[#E5EAF1]">
                    <p className="font-semibold text-[#14213D]">Cards / Items ({activeSection.items.length})</p>
                    {activeSection.items.map((item, idx) => (
                      <div key={item.id} className="rounded-lg border border-[#E5EAF1] p-2.5 space-y-1.5 bg-[#F7F9FC]">
                        <input
                          className="w-full rounded border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-semibold"
                          value={item.title}
                          onChange={(e) => {
                            const items = activeSection.items.map((it, i) => (i === idx ? { ...it, title: e.target.value } : it));
                            handleUpdateSection(activeSection.id, { items });
                          }}
                        />
                        <textarea
                          className="w-full rounded border border-[#CBD5E1] bg-white px-2 py-1 text-xs"
                          rows={2}
                          value={item.description}
                          onChange={(e) => {
                            const items = activeSection.items.map((it, i) => (i === idx ? { ...it, description: e.target.value } : it));
                            handleUpdateSection(activeSection.id, { items });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'design' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2.5">
                  {(['primary', 'secondary', 'accent', 'background', 'text'] as const).map((key) => (
                    <label key={key} className="rounded-lg border border-[#E5EAF1] p-2 flex items-center gap-2">
                      <input
                        type="color"
                        value={current.design.palette[key]}
                        onChange={(e) =>
                          commit((prev) => ({
                            ...prev,
                            design: { ...prev.design, palette: { ...prev.design.palette, name: 'Custom', [key]: e.target.value } },
                          }))
                        }
                        className="h-6 w-6 cursor-pointer"
                      />
                      <span className="capitalize font-semibold">{key}</span>
                    </label>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold mb-1">Heading font</label>
                    <select className="w-full rounded-lg border border-[#CBD5E1] px-2 py-1.5 bg-white" value={current.design.headingFont} onChange={(e) => commit((p) => ({ ...p, design: { ...p.design, headingFont: e.target.value } }))}>
                      {WB_GOOGLE_FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold mb-1">Body font</label>
                    <select className="w-full rounded-lg border border-[#CBD5E1] px-2 py-1.5 bg-white" value={current.design.bodyFont} onChange={(e) => commit((p) => ({ ...p, design: { ...p.design, bodyFont: e.target.value } }))}>
                      {WB_GOOGLE_FONTS.map((f) => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Hero layout</label>
                  <select className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 bg-white" value={current.design.heroLayout} onChange={(e) => commit((p) => ({ ...p, design: { ...p.design, heroLayout: e.target.value as WebsiteProject['design']['heroLayout'] } }))}>
                    <option value="conversion-form">Quote form above the fold</option>
                    <option value="split">Split 2-column</option>
                    <option value="centered">Centered</option>
                    <option value="fullbleed">Full-width bold</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSaveAsTemplate(current);
                    setBanner({ kind: 'ok', text: 'Saved as a reusable custom template.' });
                  }}
                  className="w-full rounded-lg border border-[#14213D] px-3 py-2 font-semibold text-[#14213D] hover:bg-[#F7F9FC]"
                >
                  Save Design as Custom Template
                </button>
              </div>
            )}

            {tab === 'seo' && activePage && (
              <div className="space-y-3">
                <div>
                  <label className="block font-semibold mb-1">SEO Title ({activePage.seoTitle.length}/60)</label>
                  <input
                    className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5"
                    value={activePage.seoTitle}
                    onChange={(e) => commit((p) => ({ ...p, pages: p.pages.map((pg) => pg.slug === activePage.slug ? { ...pg, seoTitle: e.target.value } : pg) }))}
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Meta Description ({activePage.metaDescription.length}/160)</label>
                  <textarea
                    className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5"
                    rows={3}
                    value={activePage.metaDescription}
                    onChange={(e) => commit((p) => ({ ...p, pages: p.pages.map((pg) => pg.slug === activePage.slug ? { ...pg, metaDescription: e.target.value } : pg) }))}
                  />
                </div>
                <div className="rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] p-3 space-y-1.5">
                  <p className="font-semibold text-[#14213D]">SEO / GEO / AEO Checklist</p>
                  {seoChecks.map((c) => (
                    <div key={c.label} className="flex items-center gap-2 text-[11px]">
                      <Check className={`h-3.5 w-3.5 ${c.ok ? 'text-[#0E7A6E]' : 'text-amber-500'}`} />
                      <span>{c.label}</span>
                    </div>
                  ))}
                </div>
                <details className="rounded-lg border border-[#E5EAF1] p-2.5">
                  <summary className="font-semibold cursor-pointer">Preview sitemap.xml</summary>
                  <pre className="mt-2 text-[10px] overflow-x-auto bg-[#0B1426] text-slate-200 p-2 rounded">{generateSitemapXml(current)}</pre>
                </details>
                <details className="rounded-lg border border-[#E5EAF1] p-2.5">
                  <summary className="font-semibold cursor-pointer">Preview robots.txt</summary>
                  <pre className="mt-2 text-[10px] overflow-x-auto bg-[#0B1426] text-slate-200 p-2 rounded">{generateRobotsTxt(current)}</pre>
                </details>
              </div>
            )}

            {tab === 'code' && (
              <div className="space-y-3">
                <div>
                  <label className="block font-semibold mb-1">Custom CSS</label>
                  <textarea className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 font-mono-data text-[11px]" rows={5} value={current.customCode.css} onChange={(e) => commit((p) => ({ ...p, customCode: { ...p.customCode, css: e.target.value } }))} placeholder=".wb-hero h1 { letter-spacing: -0.03em; }" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Custom JS</label>
                  <textarea className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 font-mono-data text-[11px]" rows={4} value={current.customCode.js} onChange={(e) => commit((p) => ({ ...p, customCode: { ...p.customCode, js: e.target.value } }))} />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Custom Head HTML (analytics snippet, etc.)</label>
                  <textarea className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-2 font-mono-data text-[11px]" rows={4} value={current.customCode.htmlHead} onChange={(e) => commit((p) => ({ ...p, customCode: { ...p.customCode, htmlHead: e.target.value } }))} />
                </div>
              </div>
            )}

            {tab === 'integrations' && (
              <div className="space-y-3 text-[11px]">
                <div className="rounded-lg bg-[#F0FDFA] border border-[#16B8A6]/40 p-3 text-[#0E7A6E]">
                  <strong>Built-in vs. external setup:</strong> WhatsApp links, click-to-call, FAQ chatbot, SEO schema, 3D tilt/mesh, and honeypot forms run out of the box. Live webhook delivery, open-ended LLM chat, and member authentication require your external credentials or backend endpoint.
                </div>
                <div className="rounded-lg border border-[#E5EAF1] p-3 space-y-2">
                  <label className="flex items-center justify-between font-semibold text-[#14213D]">
                    <span>3D Experience</span>
                    <input type="checkbox" checked={current.features.experience3d.enabled} onChange={(e) => commit((p) => ({ ...p, features: { ...p.features, experience3d: { ...p.features.experience3d, enabled: e.target.checked } } }))} />
                  </label>
                  <label className="flex items-center justify-between font-semibold text-[#14213D]">
                    <span>Floating WhatsApp</span>
                    <input type="checkbox" checked={current.features.whatsapp.enabled} onChange={(e) => commit((p) => ({ ...p, features: { ...p.features, whatsapp: { ...p.features.whatsapp, enabled: e.target.checked } } }))} />
                  </label>
                  <label className="flex items-center justify-between font-semibold text-[#14213D]">
                    <span>Chatbot Widget (FAQ-grounded)</span>
                    <input type="checkbox" checked={current.features.chatbot.enabled} onChange={(e) => commit((p) => ({ ...p, features: { ...p.features, chatbot: { ...p.features.chatbot, enabled: e.target.checked } } }))} />
                  </label>
                  <label className="flex items-center justify-between font-semibold text-[#14213D]">
                    <span>Membership UI (account.html)</span>
                    <input type="checkbox" checked={current.features.membership.enabled} onChange={(e) => commit((p) => ({ ...p, features: { ...p.features, membership: { ...p.features.membership, enabled: e.target.checked } } }))} />
                  </label>
                </div>
                <div>
                  <label className="block font-semibold mb-1">CRM / Lead Webhook URL</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5" value={current.features.crm.webhookUrl} onChange={(e) => commit((p) => ({ ...p, features: { ...p.features, crm: { ...p.features.crm, webhookUrl: e.target.value } } }))} placeholder="https://your-crm-webhook.example/leads" />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Quotation Software URL</label>
                  <input className="w-full rounded-lg border border-[#CBD5E1] px-2.5 py-1.5" value={current.features.quotation.embedOrUrl} onChange={(e) => commit((p) => ({ ...p, features: { ...p.features, quotation: { ...p.features.quotation, mode: 'external-link', embedOrUrl: e.target.value } } }))} placeholder="https://quotes.example.com/client" />
                </div>
              </div>
            )}

            {tab === 'export' && (
              <div className="space-y-2.5">
                <p className="text-[11px] text-[#475569] leading-relaxed">
                  Every export generates real downloadable files directly in your browser. Elementor JSON templates use authentic Elementor v0.4 schema (distinct from static HTML).
                </p>
                {([
                  { fmt: 'static-zip', title: 'Complete Website ZIP', desc: 'HTML5, CSS, JS, sitemap, robots.txt, .htaccess & nginx config (Hostinger/cPanel ready).' },
                  { fmt: 'wordpress-zip', title: 'WordPress Theme Package ZIP', desc: 'Installable starter theme (style.css, functions.php, templates, README).' },
                  { fmt: 'elementor-zip', title: 'Elementor JSON Templates ZIP', desc: 'Authentic Elementor v0.4 container JSON per page + import guide.' },
                  { fmt: 'source-zip', title: 'Source Code + Manifest ZIP', desc: 'Modular source files plus project-manifest.json backup.' },
                  { fmt: 'single-html', title: 'Current Page Standalone HTML', desc: `Download ${activePage?.slug}.html with inlined styles & scripts.` },
                  { fmt: 'assets-zip', title: 'Selected Assets & SEO Files ZIP', desc: 'Uploaded media, stylesheet, sitemap.xml, and robots.txt.' },
                ] as const).map((item) => (
                  <button
                    key={item.fmt}
                    type="button"
                    disabled={exporting !== null}
                    onClick={() => handleExport(item.fmt)}
                    className="w-full rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-3 text-left hover:border-[#16B8A6] hover:bg-[#F0FDFA] transition-colors flex items-center justify-between gap-3 disabled:opacity-60"
                  >
                    <div>
                      <p className="font-semibold text-[#14213D]">{item.title}</p>
                      <p className="text-[11px] text-[#64748B]">{item.desc}</p>
                    </div>
                    {exporting === item.fmt ? (
                      <Loader2 className="h-4 w-4 animate-spin text-[#0E7A6E] shrink-0" />
                    ) : (
                      <Download className="h-4 w-4 text-[#0E7A6E] shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Live Preview Canvas */}
        <div className="lg:col-span-8 xl:col-span-8 bg-[#E5EAF1] p-4 flex flex-col items-center overflow-auto">
          <div className={`w-full ${previewWidthClass} bg-white rounded-xl border border-[#CBD5E1] overflow-hidden shadow-sm flex-1 min-h-[640px] flex flex-col`}>
            <div className="px-3 py-2 bg-[#F8FAFC] border-b border-[#E5EAF1] text-[11px] font-mono-data text-[#64748B] flex items-center justify-between">
              <span>https://{current.business.domain || 'preview.example'}/{activePage?.slug === 'index' ? '' : `${activePage?.slug}.html`}</span>
              <span>{viewport}</span>
            </div>
            <iframe
              title="Live Website Preview"
              sandbox="allow-scripts allow-forms"
              srcDoc={previewHtml}
              className="w-full flex-1 min-h-[600px] border-0 bg-white"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
