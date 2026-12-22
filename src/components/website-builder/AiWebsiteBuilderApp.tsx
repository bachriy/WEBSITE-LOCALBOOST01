import { useEffect, useState } from 'react';
import {
  Plus,
  Search,
  Eye,
  Edit3,
  Copy,
  Download,
  Trash2,
  Globe,
  Sparkles,
  LayoutTemplate,
  Layers,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  setDoc,
  deleteDoc,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import type { Lang } from '../../types/site';
import type {
  WbExportFormat,
  WbTemplateItem,
  WebsiteProject,
} from '../../types/websiteBuilder';
import { WB_INDUSTRY_TEMPLATES } from '../../data/websiteTemplates';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { WebsiteWizardModal } from './WebsiteWizardModal';
import { WebsiteVisualEditor } from './WebsiteVisualEditor';
import { TemplateLibraryView } from './TemplateLibraryView';
import { exportWebsitePackage } from './exportEngine';

interface AiWebsiteBuilderAppProps {
  lang: Lang;
  businessName: string;
  onAction?: (title: string, category: 'SEO' | 'Posts' | 'Plateforme') => void;
}

const LOCAL_SITES_KEY = 'localboost_wb_sites_v1';
const LOCAL_TEMPLATES_KEY = 'localboost_wb_templates_v1';

function stripMediaForFirestore(project: WebsiteProject): string {
  const clean = {
    ...project,
    logoDataUrl: undefined,
    galleryAssets: undefined,
    exports: project.exports.slice(0, 20),
  };
  return JSON.stringify(clean).slice(0, 118000);
}

function readLocalSites(): WebsiteProject[] {
  try {
    const raw = localStorage.getItem(LOCAL_SITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as WebsiteProject[]) : [];
  } catch {
    return [];
  }
}

function writeLocalSites(sites: WebsiteProject[]) {
  try {
    localStorage.setItem(LOCAL_SITES_KEY, JSON.stringify(sites.slice(0, 25)));
  } catch {
    // Ignore storage quota issues with large embedded images.
    try {
      const compact = sites.slice(0, 25).map((s) => ({ ...s, galleryAssets: undefined }));
      localStorage.setItem(LOCAL_SITES_KEY, JSON.stringify(compact));
    } catch {
      // ignore
    }
  }
}

function readLocalTemplates(): WbTemplateItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_TEMPLATES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as WbTemplateItem[]) : [];
  } catch {
    return [];
  }
}

export function AiWebsiteBuilderApp({ lang, businessName, onAction }: AiWebsiteBuilderAppProps) {
  const { user } = useAuth();
  const ownerId = user?.uid || 'local-admin';

  const [view, setView] = useState<'sites' | 'templates'>('sites');
  const [sites, setSites] = useState<WebsiteProject[]>(() => readLocalSites());
  const [customTemplates, setCustomTemplates] = useState<WbTemplateItem[]>(() => readLocalTemplates());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [notice, setNotice] = useState('');

  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardInitialStep, setWizardInitialStep] = useState<number>(1);
  const [wizardTemplate, setWizardTemplate] = useState<WbTemplateItem | null>(null);
  const [wizardEditing, setWizardEditing] = useState<WebsiteProject | null>(null);
  const [activeEditorSite, setActiveEditorSite] = useState<WebsiteProject | null>(null);

  // Sync saved projects from Firestore when authenticated
  useEffect(() => {
    if (!user?.uid) return;
    let active = true;
    const loadCloud = async () => {
      try {
        const q = query(collection(db, 'wbSites'), where('ownerId', '==', user.uid));
        const snap = await getDocs(q);
        if (!active || snap.empty) return;
        const cloudSites: WebsiteProject[] = [];
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.configJson === 'string') {
            try {
              cloudSites.push(JSON.parse(data.configJson) as WebsiteProject);
            } catch {
              // ignore malformed doc
            }
          }
        });
        if (cloudSites.length > 0) {
          cloudSites.sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''));
          setSites(cloudSites);
          writeLocalSites(cloudSites);
        }
      } catch (err) {
        // Non-blocking fallback to localStorage if rules aren't deployed yet
        console.warn('WB Firestore read skipped:', err instanceof Error ? err.message : err);
      }
    };
    void loadCloud();
    return () => {
      active = false;
    };
  }, [user?.uid]);

  const persistSite = async (project: WebsiteProject) => {
    const nextList = [project, ...sites.filter((s) => s.id !== project.id)];
    setSites(nextList);
    writeLocalSites(nextList);

    if (!user?.uid) return;
    try {
      const ref = doc(db, 'wbSites', project.id);
      const flags: string[] = [];
      if (project.features.experience3d.enabled) flags.push('3d');
      if (project.features.chatbot.enabled) flags.push('chatbot');
      if (project.features.whatsapp.enabled) flags.push('whatsapp');
      if (project.features.membership.enabled) flags.push('membership');
      if (project.features.crm.enabled) flags.push('crm');
      if (project.features.quotation.enabled) flags.push('quotes');

      const exists = sites.some((s) => s.id === project.id);
      await setDoc(
        ref,
        {
          ownerId: user.uid,
          clientName: project.business.businessName.slice(0, 120),
          category: project.business.category.slice(0, 80),
          domain: (project.business.domain || '').slice(0, 160),
          status: project.status,
          templateName: (project.templateName || '').slice(0, 100),
          seoReady: project.pages.every((p) => Boolean(p.seoTitle && p.metaDescription)),
          pageCount: project.pages.length,
          exportCount: project.exports.length,
          featureFlags: flags.slice(0, 12),
          configJson: stripMediaForFirestore(project),
          ...(exists ? {} : { createdAt: serverTimestamp() }),
          updatedAt: serverTimestamp(),
        },
        { merge: exists }
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `wbSites/${project.id}`);
    }
  };

  const handleWizardComplete = async (project: WebsiteProject) => {
    setWizardOpen(false);
    setWizardTemplate(null);
    setWizardEditing(null);
    setActiveEditorSite(project);
    try {
      await persistSite(project);
    } catch {
      setNotice('Website created locally. Sign in with verified admin rules deployed to sync across devices.');
    }
    onAction?.(`Website built: ${project.business.businessName}`, 'Plateforme');
  };

  const handleDeleteSite = async (siteId: string) => {
    const next = sites.filter((s) => s.id !== siteId);
    setSites(next);
    writeLocalSites(next);
    if (user?.uid) {
      try {
        await deleteDoc(doc(db, 'wbSites', siteId));
      } catch {
        // ignore if local-only
      }
    }
    setNotice('Client website removed.');
  };

  const handleDuplicateSite = async (site: WebsiteProject) => {
    const now = new Date().toISOString();
    const copy: WebsiteProject = {
      ...site,
      id: `site-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      ownerId,
      status: 'draft',
      createdAt: now,
      updatedAt: now,
      exports: [],
      business: {
        ...site.business,
        businessName: `${site.business.businessName} (Copy)`,
      },
    };
    try {
      await persistSite(copy);
    } catch {
      // local state already saved
    }
    setNotice(`Duplicated "${site.business.businessName}".`);
  };

  const handleRecordExport = (siteId: string, format: WbExportFormat, fileName: string) => {
    const target = sites.find((s) => s.id === siteId) || activeEditorSite;
    if (!target) return;
    const record = {
      id: `exp-${Date.now().toString(36)}`,
      format,
      fileName,
      createdAt: new Date().toISOString(),
    };
    const updated: WebsiteProject = {
      ...target,
      status: 'ready',
      exports: [record, ...target.exports],
      updatedAt: new Date().toISOString(),
    };
    setActiveEditorSite((prev) => (prev?.id === siteId ? updated : prev));
    void persistSite(updated).catch(() => undefined);
    if (user?.uid) {
      void addDoc(collection(db, 'wbSites', siteId, 'exports'), {
        ownerId: user.uid,
        siteId,
        format,
        fileName: fileName.slice(0, 160),
        createdAt: serverTimestamp(),
      }).catch(() => undefined);
    }
  };

  const handleQuickExport = async (site: WebsiteProject) => {
    try {
      const res = await exportWebsitePackage(site, 'static-zip');
      handleRecordExport(site.id, 'static-zip', res.fileName);
      setNotice(`${res.summary}`);
    } catch {
      setNotice('Could not generate the export ZIP.');
    }
  };

  const handleSaveAsTemplate = (project: WebsiteProject) => {
    const newTpl: WbTemplateItem = {
      id: `tpl-custom-${Date.now().toString(36)}`,
      name: `${project.business.businessName} Style`,
      industry: project.business.category,
      description: `Custom template saved from ${project.business.businessName} (${project.pages.length} pages).`,
      style: project.design.style,
      previewImage: WB_INDUSTRY_TEMPLATES[0].previewImage,
      palette: { ...project.design.palette },
      headingFont: project.design.headingFont,
      bodyFont: project.design.bodyFont,
      heroLayout: project.design.heroLayout,
      defaultPages: project.pages.map((p) => p.slug),
      mainServices: project.business.mainServices,
      secondaryServices: project.business.secondaryServices,
      isCustom: true,
    };
    const next = [newTpl, ...customTemplates];
    setCustomTemplates(next);
    try {
      localStorage.setItem(LOCAL_TEMPLATES_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleDuplicateTemplate = (tpl: WbTemplateItem) => {
    const copy: WbTemplateItem = {
      ...tpl,
      id: `tpl-custom-${Date.now().toString(36)}`,
      name: `${tpl.name} (Copy)`,
      isCustom: true,
    };
    const next = [copy, ...customTemplates];
    setCustomTemplates(next);
    try {
      localStorage.setItem(LOCAL_TEMPLATES_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setNotice(`Duplicated template "${tpl.name}".`);
  };

  const handleDeleteCustomTemplate = (id: string) => {
    const next = customTemplates.filter((t) => t.id !== id);
    setCustomTemplates(next);
    try {
      localStorage.setItem(LOCAL_TEMPLATES_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const allTemplates = [...customTemplates, ...WB_INDUSTRY_TEMPLATES];
  const filteredSites = sites.filter((s) => {
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      s.business.businessName.toLowerCase().includes(q) ||
      s.business.category.toLowerCase().includes(q) ||
      (s.business.domain || '').toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  if (activeEditorSite) {
    return (
      <WebsiteVisualEditor
        lang={lang}
        project={activeEditorSite}
        onBack={() => setActiveEditorSite(null)}
        onSaveProject={persistSite}
        onRecordExport={handleRecordExport}
        onSaveAsTemplate={handleSaveAsTemplate}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#0E7A6E]">
            {lang === 'fr' ? 'Module SaaS multi-clients · LocalBoost' : 'Multi-Client SaaS Module · LocalBoost'}
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#14213D]">
            {lang === 'fr' ? 'AI Website Builder & Générateur PRO' : 'AI Website Builder & PRO Generator'}
          </h1>
          <p className="mt-1 text-sm text-[#475569] max-w-2xl">
            {lang === 'fr'
              ? `Créez, personnalisez, prévisualisez et exportez des sites complets optimisés SEO/GEO/AEO pour vos clients (espace actif : ${businessName}).`
              : `Create, customize, preview, and export conversion-ready SEO/GEO/AEO client websites (active workspace: ${businessName}).`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start md:self-auto">
          <button
            type="button"
            onClick={() => {
              setWizardTemplate(null);
              setWizardEditing(null);
              setWizardInitialStep(3);
              setWizardOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#14213D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3158] transition-colors whitespace-nowrap"
          >
            <Sparkles className="h-4 w-4 text-[#16B8A6]" />
            <span>AI Design Style Transfer</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setWizardTemplate(null);
              setWizardEditing(null);
              setWizardInitialStep(1);
              setWizardOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>Create New Website</span>
          </button>
        </div>
      </div>

      {/* Real KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Client Websites', value: String(sites.length), icon: Globe },
          { label: 'AI Generated', value: String(sites.filter((s) => s.generatedBy === 'gemini-helium').length), icon: Sparkles },
          { label: 'Exported Packages', value: String(sites.reduce((acc, s) => acc + s.exports.length, 0)), icon: Download },
          { label: 'Industry Templates', value: String(allTemplates.length), icon: LayoutTemplate },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="rounded-xl border border-[#E5EAF1] bg-white p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#64748B]">{kpi.label}</p>
                <p className="font-display text-2xl font-extrabold text-[#14213D] tabular-nums">{kpi.value}</p>
              </div>
              <Icon className="h-5 w-5 text-[#16B8A6] shrink-0" />
            </div>
          );
        })}
      </div>

      {notice && (
        <div className="rounded-lg border border-[#16B8A6]/40 bg-[#F0FDFA] px-4 py-2.5 text-xs text-[#0E7A6E] flex items-center justify-between">
          <span className="inline-flex items-center gap-2"><AlertCircle className="h-4 w-4" />{notice}</span>
          <button type="button" onClick={() => setNotice('')} className="font-bold">×</button>
        </div>
      )}

      {/* Navigation Switch */}
      <div className="flex items-center gap-2 border-b border-[#E5EAF1] pb-3">
        <button
          type="button"
          onClick={() => setView('sites')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
            view === 'sites' ? 'bg-[#14213D] text-white' : 'text-[#475569] hover:bg-white'
          }`}
        >
          <Layers className="h-3.5 w-3.5" /> Client Websites ({sites.length})
        </button>
        <button
          type="button"
          onClick={() => setView('templates')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold ${
            view === 'templates' ? 'bg-[#14213D] text-white' : 'text-[#475569] hover:bg-white'
          }`}
        >
          <LayoutTemplate className="h-3.5 w-3.5" /> Template Library ({allTemplates.length})
        </button>
      </div>

      {view === 'templates' ? (
        <TemplateLibraryView
          templates={allTemplates}
          onUseTemplate={(tpl) => {
            setWizardTemplate(tpl);
            setWizardEditing(null);
            setWizardInitialStep(1);
            setWizardOpen(true);
          }}
          onDuplicateTemplate={handleDuplicateTemplate}
          onDeleteCustomTemplate={handleDeleteCustomTemplate}
        />
      ) : (
        <div className="space-y-4">
          {/* Search & filter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="h-4 w-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                className="w-full rounded-lg border border-[#CBD5E1] bg-white pl-9 pr-3 py-2 text-xs"
                placeholder="Search by client name, activity, or domain..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <select
              className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#14213D]"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All statuses</option>
              <option value="draft">Draft</option>
              <option value="generated">AI Generated</option>
              <option value="ready">Exported / Ready</option>
            </select>
          </div>

          {filteredSites.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center space-y-4">
              <Globe className="h-8 w-8 text-[#16B8A6] mx-auto" />
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-[#14213D]">No client websites yet</h3>
                <p className="text-xs text-[#64748B] max-w-md mx-auto">
                  Launch the 5-step AI Website Creation Wizard or pick from {allTemplates.length} templates (6 Flagship 3D WebGL + 19 local business trades) to generate a complete, exportable client site.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setWizardTemplate(null);
                    setWizardEditing(null);
                    setWizardOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] px-4 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> Create New Website
                </button>
                <button
                  type="button"
                  onClick={() => setView('templates')}
                  className="rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#14213D]"
                >
                  Browse {allTemplates.length} Templates
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E5EAF1] bg-white overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[820px]">
                <thead className="bg-[#F7F9FC] border-b border-[#E5EAF1] text-[#64748B]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Client & Activity</th>
                    <th className="px-4 py-3 font-semibold">Domain</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Template & Features</th>
                    <th className="px-4 py-3 font-semibold">SEO / Exports</th>
                    <th className="px-4 py-3 font-semibold">Updated</th>
                    <th className="px-4 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF1]">
                  {filteredSites.map((site) => {
                    const activeFeats = [
                      site.features.experience3d.enabled && '3D',
                      site.features.chatbot.enabled && 'Chat',
                      site.features.whatsapp.enabled && 'WA',
                      site.features.membership.enabled && 'Portal',
                      site.features.crm.enabled && 'CRM',
                    ].filter(Boolean) as string[];
                    return (
                      <tr key={site.id} className="hover:bg-[#F7F9FC]/60">
                        <td className="px-4 py-3">
                          <p className="font-bold text-[#14213D]">{site.business.businessName}</p>
                          <p className="text-[11px] text-[#64748B]">{site.business.category}</p>
                        </td>
                        <td className="px-4 py-3 font-mono-data text-[11px] text-[#475569]">
                          {site.business.domain || '—'}
                        </td>
                        <td className="px-4 py-3 capitalize font-semibold text-[#0E7A6E]">
                          {site.status}
                        </td>
                        <td className="px-4 py-3 text-[11px] text-[#475569]">
                          <p className="font-semibold text-[#14213D]">{site.templateName}</p>
                          <p>{activeFeats.length ? activeFeats.join(' · ') : 'Core'}</p>
                        </td>
                        <td className="px-4 py-3 text-[11px] text-[#475569]">
                          {site.pages.length} pages · {site.exports.length} export(s)
                        </td>
                        <td className="px-4 py-3 text-[11px] text-[#64748B]">
                          {site.updatedAt ? new Date(site.updatedAt).toLocaleDateString() : '—'}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center justify-end gap-1">
                            <button type="button" onClick={() => setActiveEditorSite(site)} className="p-1.5 rounded hover:bg-[#E5EAF1]" title="Preview & Edit"><Eye className="h-3.5 w-3.5 text-[#14213D]" /></button>
                            <button type="button" onClick={() => setActiveEditorSite(site)} className="p-1.5 rounded hover:bg-[#E5EAF1]" title="Edit"><Edit3 className="h-3.5 w-3.5 text-[#14213D]" /></button>
                            <button type="button" onClick={() => { setWizardEditing(site); setWizardTemplate(null); setWizardOpen(true); }} className="p-1.5 rounded hover:bg-[#E5EAF1]" title="Regenerate / Client Info"><RefreshCw className="h-3.5 w-3.5 text-[#0E7A6E]" /></button>
                            <button type="button" onClick={() => handleDuplicateSite(site)} className="p-1.5 rounded hover:bg-[#E5EAF1]" title="Duplicate"><Copy className="h-3.5 w-3.5 text-[#475569]" /></button>
                            <button type="button" onClick={() => handleQuickExport(site)} className="p-1.5 rounded hover:bg-[#E5EAF1]" title="Export ZIP"><Download className="h-3.5 w-3.5 text-[#0E7A6E]" /></button>
                            <button type="button" onClick={() => handleDeleteSite(site.id)} className="p-1.5 rounded hover:bg-red-50" title="Delete"><Trash2 className="h-3.5 w-3.5 text-red-600" /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Honest architecture note */}
          <p className="text-[11px] text-[#64748B] leading-relaxed">
            Built-in: 5-step wizard, server-side Gemini generation & reference screenshot analysis, live responsive preview, SEO/GEO/AEO schema + sitemap/robots, FAQ chatbot widget, WhatsApp click-to-chat, lightweight 3D tilt/mesh, and real JSZip exports (Static HTML, WordPress theme, Elementor v0.4 JSON). External setup required for: live form/CRM webhook delivery, open-ended LLM visitor chat, and live customer authentication on account.html.
          </p>
        </div>
      )}

      {wizardOpen && (
        <WebsiteWizardModal
          lang={lang}
          ownerId={ownerId}
          initialTemplate={wizardTemplate}
          editingProject={wizardEditing}
          initialStep={wizardInitialStep}
          onClose={() => {
            setWizardOpen(false);
            setWizardTemplate(null);
            setWizardEditing(null);
            setWizardInitialStep(1);
          }}
          onComplete={handleWizardComplete}
        />
      )}
    </div>
  );
}
