import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Camera,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  FileText,
  HelpCircle,
  History,
  Layers,
  Loader2,
  MapPin,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  Wrench,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import type {
  GmbBlueprintCompetitorInput,
  GmbBlueprintResult,
} from '../../types/gmbBlueprint';
import { buildYouAndCompetitors } from './localSeoIntelligenceData';

interface GmbProfileCreatorViewProps {
  lang: Lang;
  businessName: string;
  address: string;
  city: string;
  primaryKeyword: string;
  onAction?: (label: string, cat?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

type ResultTab = 'identity' | 'services_qa' | 'content_verify' | 'competitors_82';

const STORAGE_KEY = 'localboost_gmb_blueprints_v1';

function loadSavedBlueprints(): GmbBlueprintResult[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as GmbBlueprintResult[]) : [];
  } catch {
    return [];
  }
}

function formatDossierAsText(bp: GmbBlueprintResult): string {
  const lines: string[] = [
    `DOSSIER FICHE GOOGLE BUSINESS PROFILE — ${bp.businessName.toUpperCase()}`,
    `Ville : ${bp.city} | Mot-clé principal : ${bp.primaryKeyword}`,
    `Mode : ${bp.serviceMode === 'physical' ? 'Adresse physique visible' : bp.serviceMode === 'service_area' ? 'Zone de service' : 'Hybride'}`,
    `Score de préparation (82 facteurs) : ${bp.estimatedReadinessScore}/100`,
    '',
    '1. IDENTITÉ & CATÉGORIES',
    `Nom conforme Google : ${bp.optimizedTitle}`,
    `Note conformité : ${bp.titleComplianceNote}`,
    `Catégorie principale : ${bp.primaryCategory}`,
    `Justification : ${bp.primaryCategoryReason}`,
    `Catégories secondaires : ${bp.secondaryCategories.join(', ')}`,
    '',
    `2. DESCRIPTION (${bp.description.length}/750 car.)`,
    bp.description,
    '',
    '3. ATTRIBUTS & HORAIRES',
    `Attributs : ${bp.attributes.join(', ')}`,
    `Horaires recommandés : ${bp.hoursRecommendation}`,
    `Zones desservies : ${bp.serviceAreas.join(', ')}`,
    `Mots-clés prioritaires : ${bp.priorityKeywords.join(', ')}`,
    '',
    '4. SERVICES',
    ...bp.services.map((s, i) => `${i + 1}. ${s.name}${s.priceHint ? ` (${s.priceHint})` : ''} — ${s.description}`),
    '',
    '5. QUESTIONS / RÉPONSES (Q&R)',
    ...bp.qaItems.map((q, i) => `Q${i + 1} : ${q.question}\nR${i + 1} : ${q.answer}`),
    '',
    '6. PLAN PHOTOS',
    ...bp.photoPlan.map((p) => `- ${p.category} (${p.recommendedCount}) : ${p.guidance}`),
    '',
    '7. 3 GOOGLE POSTS DE LANCEMENT',
    ...bp.launchPosts.map((p, i) => `[Post ${i + 1} - ${p.type.toUpperCase()}] ${p.title}\n${p.body}\nCTA : ${p.ctaLabel}`),
    '',
    '8. ANALYSE TOP 3 CONCURRENTS',
    ...bp.competitorGaps.map((g) => `- ${g.competitorName} | Force : ${g.strength} | Opportunité : ${g.opportunityToBeat}`),
    '',
    '9. CHECKLIST 82 FACTEURS',
    ...bp.factorActions.map((f) => `- [${f.priority.toUpperCase()}] ${f.section} — ${f.factor} : ${f.action}`),
    '',
    '10. PRÉPARATION VÉRIFICATION GOOGLE',
    ...bp.verificationChecklist.map((v, i) => `${i + 1}. ${v}`),
  ];
  return lines.join('\n');
}

export function GmbProfileCreatorView({
  lang,
  businessName: initialName,
  address: initialAddress,
  city: initialCity,
  primaryKeyword: initialKeyword,
  onAction,
}: GmbProfileCreatorViewProps) {
  const defaultCompetitors = useMemo<GmbBlueprintCompetitorInput[]>(() => {
    const { competitors } = buildYouAndCompetitors(initialName, initialCity, initialKeyword);
    return competitors.slice(0, 3).map((c) => ({
      name: c.name,
      primaryCategory: c.primaryCategory,
      rating: String(c.rating),
      reviewsCount: String(c.reviews),
      notes: '',
    }));
  }, [initialName, initialCity, initialKeyword]);

  const [bizName, setBizName] = useState(initialName);
  const [bizAddress, setBizAddress] = useState(initialAddress);
  const [bizCity, setBizCity] = useState(initialCity);
  const [bizPhone, setBizPhone] = useState('');
  const [bizWebsite, setBizWebsite] = useState('');
  const [keyword, setKeyword] = useState(initialKeyword);
  const [serviceMode, setServiceMode] = useState<'physical' | 'service_area' | 'hybrid'>('physical');
  const [serviceAreas, setServiceAreas] = useState(initialCity);
  const [uniqueStrengths, setUniqueStrengths] = useState('');
  const [competitors, setCompetitors] = useState<GmbBlueprintCompetitorInput[]>(defaultCompetitors);

  const [saved, setSaved] = useState<GmbBlueprintResult[]>(() => loadSavedBlueprints());
  const [active, setActive] = useState<GmbBlueprintResult | null>(() => loadSavedBlueprints()[0] || null);
  const [activeTab, setActiveTab] = useState<ResultTab>('identity');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved.slice(0, 12)));
    } catch {
      // ignore storage quota errors
    }
  }, [saved]);

  const copyText = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
  };

  const downloadFile = (filename: string, content: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const updateCompetitor = (idx: number, field: keyof GmbBlueprintCompetitorInput, value: string) => {
    setCompetitors((prev) => prev.map((c, i) => (i === idx ? { ...c, [field]: value } : c)));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizName.trim() || !bizCity.trim() || !keyword.trim()) {
      setError(
        lang === 'fr'
          ? 'Veuillez renseigner le nom, la ville et le mot-clé principal.'
          : 'Please enter business name, city, and primary keyword.',
      );
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/gmb-blueprint/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          businessName: bizName.trim(),
          address: bizAddress.trim(),
          city: bizCity.trim(),
          phone: bizPhone.trim(),
          website: bizWebsite.trim(),
          primaryKeyword: keyword.trim(),
          serviceMode,
          serviceAreas: serviceAreas.trim(),
          uniqueStrengths: uniqueStrengths.trim(),
          lang,
          competitors,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; blueprint?: GmbBlueprintResult; error?: string };
      if (!res.ok || !data.ok || !data.blueprint) {
        setError(data.error || (lang === 'fr' ? 'Erreur lors de la génération.' : 'Generation failed.'));
        return;
      }
      setActive(data.blueprint);
      setSaved((prev) => [data.blueprint!, ...prev.filter((b) => b.id !== data.blueprint!.id)].slice(0, 12));
      setActiveTab('identity');
      onAction?.(
        lang === 'fr'
          ? `Dossier fiche GMB créé pour ${data.blueprint.businessName} (82 facteurs)`
          : `GBP blueprint created for ${data.blueprint.businessName} (82 factors)`,
        'SEO',
      );
    } catch {
      setError(
        lang === 'fr'
          ? 'Connexion impossible au serveur. Vérifiez votre session et réessayez.'
          : 'Unable to reach server. Check your session and try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSaved = (id: string) => {
    setSaved((prev) => {
      const next = prev.filter((item) => item.id !== id);
      if (active?.id === id) setActive(next[0] || null);
      return next;
    });
  };

  const slugName = (active?.businessName || 'fiche-gmb').toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#ECFDF5] dark:bg-[#072220] border border-[#16B8A6]/30 px-3 py-1 text-[11px] font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{lang === 'fr' ? 'Création A → Z · 82 facteurs + Top 3 concurrents' : 'A → Z Creation · 82 factors + Top 3 competitors'}</span>
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#14213D] dark:text-white tracking-tight">
            {lang === 'fr' ? 'Créateur de fiche Google Business Profile' : 'Google Business Profile Creator'}
          </h2>
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            {lang === 'fr'
              ? 'Générez un dossier complet prêt à publier (nom conforme, catégories, description ≤ 750 car., services, Q&R, photos, posts et checklist de vérification Google) à partir de vos 3 principaux concurrents.'
              : 'Generate a complete ready-to-publish GBP blueprint grounded in the 82 local SEO factors and your top 3 competitors.'}
          </p>
        </div>

        <div className="shrink-0 rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/80 dark:bg-amber-950/30 px-4 py-3 text-xs text-amber-900 dark:text-amber-200 max-w-xs space-y-1">
          <p className="font-bold flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>{lang === 'fr' ? 'Validation Google requise' : 'Google verification required'}</span>
          </p>
          <p className="leading-snug text-[11px] text-amber-800/90 dark:text-amber-200/80">
            {lang === 'fr'
              ? 'Dès votre accès API & OAuth approuvé par Google, ce dossier pourra être poussé directement sur la fiche.'
              : 'Once your Google Business Profile API & OAuth are approved, this dossier can be pushed directly.'}
          </p>
        </div>
      </div>

      {/* Main Split: Form + Generated Dossier */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Input Form */}
        <form
          onSubmit={handleGenerate}
          className="xl:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4"
        >
          <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white uppercase tracking-wider">
            {lang === 'fr' ? '1. Informations de l’établissement' : '1. Business details'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-[11px] font-bold text-[#475569] dark:text-slate-300">
                {lang === 'fr' ? 'Nom commercial *' : 'Business name *'}
              </span>
              <input
                type="text"
                value={bizName}
                onChange={(e) => setBizName(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0F1B33] px-3 py-2 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-bold text-[#475569] dark:text-slate-300">
                {lang === 'fr' ? 'Mot-clé principal *' : 'Primary keyword *'}
              </span>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                required
                placeholder="Ex. nettoyage de vitre versailles"
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0F1B33] px-3 py-2 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-bold text-[#475569] dark:text-slate-300">
                {lang === 'fr' ? 'Ville *' : 'City *'}
              </span>
              <input
                type="text"
                value={bizCity}
                onChange={(e) => setBizCity(e.target.value)}
                required
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0F1B33] px-3 py-2 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-bold text-[#475569] dark:text-slate-300">
                {lang === 'fr' ? 'Adresse' : 'Street address'}
              </span>
              <input
                type="text"
                value={bizAddress}
                onChange={(e) => setBizAddress(e.target.value)}
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0F1B33] px-3 py-2 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-bold text-[#475569] dark:text-slate-300">
                {lang === 'fr' ? 'Téléphone' : 'Phone'}
              </span>
              <input
                type="text"
                value={bizPhone}
                onChange={(e) => setBizPhone(e.target.value)}
                placeholder="+33 1 39 …"
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0F1B33] px-3 py-2 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-[11px] font-bold text-[#475569] dark:text-slate-300">
                {lang === 'fr' ? 'Site web' : 'Website'}
              </span>
              <input
                type="text"
                value={bizWebsite}
                onChange={(e) => setBizWebsite(e.target.value)}
                placeholder="https://…"
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0F1B33] px-3 py-2 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
              />
            </label>
          </div>

          {/* Service Mode */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold text-[#475569] dark:text-slate-300 block">
              {lang === 'fr' ? 'Mode de visibilité adresse' : 'Address visibility mode'}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  ['physical', lang === 'fr' ? 'Physique (Top)' : 'Physical'],
                  ['hybrid', lang === 'fr' ? 'Hybride' : 'Hybrid'],
                  ['service_area', lang === 'fr' ? 'Zone service' : 'Service area'],
                ] as const
              ).map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setServiceMode(val)}
                  className={`rounded-xl border px-2 py-2 text-[11px] font-bold transition-colors ${
                    serviceMode === val
                      ? 'border-[#0E7A6E] bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF]'
                      : 'border-[#E5EAF1] dark:border-white/10 text-[#64748B] dark:text-slate-300 hover:border-[#16B8A6]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <label className="block space-y-1">
            <span className="text-[11px] font-bold text-[#475569] dark:text-slate-300">
              {lang === 'fr' ? 'Zones desservies' : 'Service areas'}
            </span>
            <input
              type="text"
              value={serviceAreas}
              onChange={(e) => setServiceAreas(e.target.value)}
              placeholder="Ex. Versailles, Le Chesnay, Viroflay"
              className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0F1B33] px-3 py-2 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-[11px] font-bold text-[#475569] dark:text-slate-300">
              {lang === 'fr' ? 'Prestations & points forts' : 'Key services & strengths'}
            </span>
            <textarea
              rows={2}
              value={uniqueStrengths}
              onChange={(e) => setUniqueStrengths(e.target.value)}
              placeholder={lang === 'fr' ? 'Ex. Intervention 24h, devis gratuit, produits écologiques, garantie satisfaction…' : 'e.g. Same-day service, free quotes, 10 years experience…'}
              className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0F1B33] px-3 py-2 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
            />
          </label>

          {/* Top 3 Editable Competitors */}
          <div className="pt-2 border-t border-[#E5EAF1] dark:border-white/10 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-xs font-extrabold text-[#14213D] dark:text-white uppercase tracking-wider">
                {lang === 'fr' ? '2. Top 3 concurrents (modifiables)' : '2. Top 3 competitors (editable)'}
              </h3>
              <span className="text-[10px] text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? 'Collez les vrais noms Maps' : 'Paste real Maps data'}
              </span>
            </div>

            {competitors.map((comp, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#0F1B33]/60 p-3 space-y-2"
              >
                <div className="grid grid-cols-12 gap-2">
                  <input
                    type="text"
                    value={comp.name}
                    onChange={(e) => updateCompetitor(idx, 'name', e.target.value)}
                    placeholder={`Concurrent #${idx + 1}`}
                    className="col-span-6 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5 text-[11px] font-semibold text-[#14213D] dark:text-white"
                  />
                  <input
                    type="text"
                    value={comp.primaryCategory}
                    onChange={(e) => updateCompetitor(idx, 'primaryCategory', e.target.value)}
                    placeholder={lang === 'fr' ? 'Catégorie' : 'Category'}
                    className="col-span-4 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5 text-[11px] text-[#14213D] dark:text-white"
                  />
                  <input
                    type="text"
                    value={comp.reviewsCount}
                    onChange={(e) => updateCompetitor(idx, 'reviewsCount', e.target.value)}
                    placeholder="Avis"
                    className="col-span-2 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2 py-1.5 text-[11px] text-center text-[#14213D] dark:text-white"
                  />
                </div>
              </div>
            ))}
          </div>

          {error && (
            <div role="alert" className="rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-950/40 px-3 py-2.5 text-xs text-rose-700 dark:text-rose-200 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E7A6E] hover:bg-[#0b665c] disabled:opacity-60 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            <span>
              {loading
                ? lang === 'fr' ? 'Génération du dossier (82 facteurs)…' : 'Generating dossier (82 factors)…'
                : lang === 'fr' ? 'Générer la fiche complète' : 'Generate complete profile'}
            </span>
          </button>

          {/* Saved History */}
          {saved.length > 0 && (
            <div className="pt-3 border-t border-[#E5EAF1] dark:border-white/10 space-y-2">
              <p className="text-[11px] font-bold text-[#64748B] dark:text-slate-400 inline-flex items-center gap-1.5">
                <History className="h-3.5 w-3.5" />
                <span>{lang === 'fr' ? `Dossiers sauvegardés (${saved.length})` : `Saved dossiers (${saved.length})`}</span>
              </p>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {saved.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs transition-colors ${
                      active?.id === item.id
                        ? 'bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF] font-bold'
                        : 'text-[#334155] dark:text-slate-300 hover:bg-[#F7F9FC] dark:hover:bg-white/5'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(item)}
                      className="flex-1 text-left truncate"
                    >
                      {item.businessName} · <span className="font-normal opacity-75">{item.primaryKeyword}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(item.id)}
                      className="p-1 text-slate-400 hover:text-rose-500"
                      title={lang === 'fr' ? 'Supprimer' : 'Delete'}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>

        {/* Right: Generated Dossier */}
        <div className="xl:col-span-7 space-y-4">
          {!active ? (
            <div className="rounded-2xl border border-dashed border-[#CBD5E1] dark:border-white/15 bg-white dark:bg-[#0B1426] p-12 text-center space-y-3">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF] flex items-center justify-center">
                <FileText className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Aucun dossier généré pour le moment' : 'No blueprint generated yet'}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 max-w-md mx-auto">
                {lang === 'fr'
                  ? 'Renseignez les informations de votre client et ajustez éventuellement les 3 principaux concurrents à gauche, puis cliquez sur « Générer la fiche complète ».'
                  : 'Fill in the business details and optionally paste real competitor info on the left, then click Generate complete profile.'}
              </p>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] overflow-hidden">
              {/* Result Top Bar */}
              <div className="p-5 border-b border-[#E5EAF1] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white truncate">
                      {active.businessName}
                    </h3>
                    <span className="rounded-lg bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 px-2 py-0.5 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300 tabular-nums">
                      {active.estimatedReadinessScore}/100
                    </span>
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#0E7A6E]" />
                    <span>{active.city} · « {active.primaryKeyword} »</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyText('full', formatDossierAsText(active))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 hover:border-[#16B8A6] px-3 py-1.5 text-xs font-bold text-[#14213D] dark:text-white"
                  >
                    {copiedId === 'full' ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedId === 'full' ? (lang === 'fr' ? 'Copié' : 'Copied') : (lang === 'fr' ? 'Tout copier' : 'Copy all')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFile(`${slugName}-gmb.txt`, formatDossierAsText(active), 'text/plain;charset=utf-8')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 hover:border-[#16B8A6] px-3 py-1.5 text-xs font-bold text-[#14213D] dark:text-white"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>TXT</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadFile(`${slugName}-gmb.json`, JSON.stringify(active, null, 2), 'application/json;charset=utf-8')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-3 py-1.5 text-xs font-bold text-white dark:text-[#0B1426]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>JSON</span>
                  </button>
                </div>
              </div>

              {/* Section Tabs */}
              <div className="px-5 pt-3 border-b border-[#E5EAF1] dark:border-white/10 flex gap-1 overflow-x-auto">
                {(
                  [
                    ['identity', lang === 'fr' ? 'Identité & Catégories' : 'Identity & Categories', Layers],
                    ['services_qa', lang === 'fr' ? 'Services & Q&R' : 'Services & Q&A', Wrench],
                    ['content_verify', lang === 'fr' ? 'Photos, Posts & Vérif' : 'Photos, Posts & Verify', Camera],
                    ['competitors_82', lang === 'fr' ? 'Concurrents & 82 facteurs' : 'Competitors & 82 factors', Users],
                  ] as const
                ).map(([tabId, label, Icon]) => (
                  <button
                    key={tabId}
                    type="button"
                    onClick={() => setActiveTab(tabId)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tabId
                        ? 'border-[#0E7A6E] text-[#0E7A6E] dark:text-[#2DD4BF]'
                        : 'border-transparent text-[#64748B] dark:text-slate-400 hover:text-[#14213D] dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-5 space-y-5">
                {activeTab === 'identity' && (
                  <div className="space-y-4">
                    {/* Title + compliance */}
                    <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#0F1B33] p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                          {lang === 'fr' ? 'Nom d’établissement conforme' : 'Compliant business name'}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyText('title', active.optimizedTitle)}
                          className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] inline-flex items-center gap-1"
                        >
                          {copiedId === 'title' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                          <span>{copiedId === 'title' ? 'Copié' : 'Copier'}</span>
                        </button>
                      </div>
                      <p className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
                        {active.optimizedTitle}
                      </p>
                      <p className="text-[11px] text-amber-700 dark:text-amber-300 flex items-start gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                        <span>{active.titleComplianceNote}</span>
                      </p>
                    </div>

                    {/* Categories */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                          {lang === 'fr' ? 'Catégorie principale (Facteur #1)' : 'Primary category (Factor #1)'}
                        </span>
                        <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
                          {active.primaryCategory}
                        </p>
                        {active.primaryCategoryReason && (
                          <p className="text-[11px] text-[#334155] dark:text-slate-300 leading-snug">
                            {active.primaryCategoryReason}
                          </p>
                        )}
                      </div>
                      <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#0F1B33] p-4 space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 block">
                          {lang === 'fr' ? `Catégories secondaires (${active.secondaryCategories.length})` : `Secondary categories (${active.secondaryCategories.length})`}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {active.secondaryCategories.map((cat) => (
                            <span
                              key={cat}
                              className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1 text-[11px] font-semibold text-[#14213D] dark:text-slate-200"
                            >
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#0F1B33] p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                          {lang === 'fr' ? 'Description optimisée SEO' : 'SEO description'}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className={`font-mono-data text-[10px] font-bold ${active.description.length <= 750 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}`}>
                            {active.description.length} / 750
                          </span>
                          <button
                            type="button"
                            onClick={() => copyText('desc', active.description)}
                            className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] inline-flex items-center gap-1"
                          >
                            {copiedId === 'desc' ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                            <span>{copiedId === 'desc' ? 'Copié' : 'Copier'}</span>
                          </button>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-[#1E293B] dark:text-slate-200 whitespace-pre-wrap">
                        {active.description}
                      </p>
                      <div className="h-1.5 rounded-full bg-[#E5EAF1] dark:bg-white/10 overflow-hidden">
                        <div
                          className="h-full bg-[#0E7A6E] rounded-full"
                          style={{ width: `${Math.min(100, (active.description.length / 750) * 100)}%` }}
                        />
                      </div>
                    </div>

                    {/* Attributes & Keywords */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-4 space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 block">
                          {lang === 'fr' ? 'Attributs recommandés' : 'Recommended attributes'}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {active.attributes.map((a) => (
                            <span key={a} className="rounded-md bg-[#ECFDF5] dark:bg-[#072220] px-2 py-0.5 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-4 space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 block">
                          {lang === 'fr' ? 'Mots-clés prioritaires' : 'Priority keywords'}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {active.priorityKeywords.map((kw) => (
                            <span key={kw} className="rounded-md bg-[#F1F5F9] dark:bg-white/10 px-2 py-0.5 text-[11px] font-medium text-[#334155] dark:text-slate-200">
                              {kw}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {active.hoursRecommendation && (
                      <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-4 text-xs text-[#334155] dark:text-slate-300">
                        <strong className="text-[#14213D] dark:text-white">{lang === 'fr' ? 'Horaires recommandés : ' : 'Hours: '}</strong>
                        {active.hoursRecommendation}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'services_qa' && (
                  <div className="space-y-5">
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                        {lang === 'fr' ? `Catalogue de services (${active.services.length})` : `Services catalog (${active.services.length})`}
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {active.services.map((s, idx) => (
                          <div
                            key={`${s.name}-${idx}`}
                            className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#0F1B33] p-3.5 space-y-1"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs font-extrabold text-[#14213D] dark:text-white">{s.name}</p>
                              {s.priceHint && (
                                <span className="rounded bg-white dark:bg-[#0B1426] border border-[#E5EAF1] dark:border-white/10 px-1.5 py-0.5 font-mono-data text-[10px] font-bold text-[#0E7A6E] dark:text-[#2DD4BF] shrink-0">
                                  {s.priceHint}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#475569] dark:text-slate-300 leading-relaxed">{s.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] dark:text-slate-400 flex items-center gap-1.5">
                        <HelpCircle className="h-3.5 w-3.5" />
                        <span>{lang === 'fr' ? `Questions / Réponses prêtes (${active.qaItems.length})` : `Ready-to-post Q&A (${active.qaItems.length})`}</span>
                      </h4>
                      <div className="space-y-2">
                        {active.qaItems.map((q, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-3.5 space-y-1.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-xs font-bold text-[#14213D] dark:text-white">Q : {q.question}</p>
                              <button
                                type="button"
                                onClick={() => copyText(`qa-${idx}`, `Q : ${q.question}\nR : ${q.answer}`)}
                                className="text-[#0E7A6E] dark:text-[#2DD4BF] p-1 shrink-0"
                                title="Copier"
                              >
                                {copiedId === `qa-${idx}` ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                              </button>
                            </div>
                            <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">R : {q.answer}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'content_verify' && (
                  <div className="space-y-5">
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                        {lang === 'fr' ? 'Plan photos initial' : 'Launch photo plan'}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {active.photoPlan.map((p, idx) => (
                          <div key={idx} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#0F1B33] p-3.5 space-y-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="text-xs font-extrabold text-[#14213D] dark:text-white">{p.category}</p>
                              <span className="rounded-md bg-[#ECFDF5] dark:bg-[#072220] px-2 py-0.5 text-[10px] font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
                                {p.recommendedCount}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#475569] dark:text-slate-300">{p.guidance}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] dark:text-slate-400 flex items-center gap-1.5">
                        <Megaphone className="h-3.5 w-3.5" />
                        <span>{lang === 'fr' ? '3 Google Posts de lancement' : '3 Launch Google Posts'}</span>
                      </h4>
                      <div className="space-y-2.5">
                        {active.launchPosts.map((p, idx) => (
                          <div key={idx} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-4 space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="rounded bg-[#14213D] dark:bg-[#16B8A6] px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-white dark:text-[#0B1426]">
                                  {p.type}
                                </span>
                                <p className="text-xs font-extrabold text-[#14213D] dark:text-white">{p.title}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => copyText(`post-${idx}`, `${p.title}\n\n${p.body}\n\n[${p.ctaLabel}]`)}
                                className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] inline-flex items-center gap-1 shrink-0"
                              >
                                {copiedId === `post-${idx}` ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                                <span>Copier</span>
                              </button>
                            </div>
                            <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">{p.body}</p>
                            <p className="text-[10px] font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">CTA : {p.ctaLabel}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/25 p-4 space-y-2">
                      <h4 className="text-xs font-extrabold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                        <ClipboardCheck className="h-4 w-4" />
                        <span>{lang === 'fr' ? 'Checklist de validation vidéo / courrier Google' : 'Google verification checklist'}</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {active.verificationChecklist.map((v, idx) => (
                          <li key={idx} className="text-xs text-amber-900/90 dark:text-amber-100/90 flex items-start gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                            <span>{v}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'competitors_82' && (
                  <div className="space-y-5">
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                        {lang === 'fr' ? 'Stratégie face aux 3 principaux concurrents' : 'Strategy vs Top 3 competitors'}
                      </h4>
                      <div className="space-y-2.5">
                        {active.competitorGaps.map((g, idx) => (
                          <div key={idx} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#0F1B33] p-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                            <div>
                              <p className="text-[10px] font-bold uppercase text-[#64748B] dark:text-slate-400">Concurrent #{idx + 1}</p>
                              <p className="font-display font-extrabold text-[#14213D] dark:text-white mt-0.5">{g.competitorName}</p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase text-[#64748B] dark:text-slate-400">{lang === 'fr' ? 'Point fort' : 'Strength'}</p>
                              <p className="text-[#334155] dark:text-slate-300 mt-0.5">{g.strength}</p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase text-[#0E7A6E] dark:text-[#2DD4BF]">{lang === 'fr' ? 'Comment le dépasser' : 'How to beat'}</p>
                              <p className="text-[#14213D] dark:text-white font-medium mt-0.5">{g.opportunityToBeat}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                        {lang === 'fr' ? 'Plan prioritaire aligné sur les 82 facteurs' : 'Priority plan mapped to 82 factors'}
                      </h4>
                      <div className="space-y-2">
                        {active.factorActions.map((f, idx) => (
                          <div key={idx} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 p-3.5 flex items-start justify-between gap-3">
                            <div className="space-y-0.5 min-w-0">
                              <p className="text-[10px] font-bold uppercase text-[#64748B] dark:text-slate-400">{f.section}</p>
                              <p className="text-xs font-extrabold text-[#14213D] dark:text-white">{f.factor}</p>
                              <p className="text-[11px] text-[#475569] dark:text-slate-300">{f.action}</p>
                            </div>
                            <span
                              className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase ${
                                f.priority === 'critical'
                                  ? 'bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300'
                                  : f.priority === 'high'
                                  ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300'
                                  : 'bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {f.priority}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
