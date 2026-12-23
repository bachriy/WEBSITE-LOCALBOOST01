import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  MapPin,
  CheckCircle2,
  Circle,
  ExternalLink,
  Save,
  Check,
  Info,
  RefreshCw,
  Star,
  Globe,
  Phone,
  Clock,
  Link2,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmConfig,
  type CrmGbpProfile,
  type CrmReputationEntry,
  type CrmSettings,
  type GbpConnectionStatus,
  GBP_LIMITS,
} from '../../types/crm';
import { normalizeSafeUrl } from './cardOcr';
import { KpiStat, crmInputClass, crmLabelClass } from './CrmShared';

interface GbpIntegrationViewProps {
  lang: Lang;
  profile: CrmGbpProfile;
  settings: CrmSettings;
  config: CrmConfig;
  reputationEntries: CrmReputationEntry[];
  onSaveProfile: (next: Omit<CrmGbpProfile, 'ownerId' | 'updatedAtIso'>) => Promise<CrmGbpProfile>;
  onSaveConfig: (next: Omit<CrmConfig, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
}

const STATUS_BADGE: Record<
  GbpConnectionStatus,
  { fr: string; en: string; es: string; cls: string }
> = {
  not_connected: {
    fr: 'Non relié',
    en: 'Not connected',
    es: 'No conectado',
    cls: 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300',
  },
  pending_verification: {
    fr: 'En vérification',
    en: 'Pending verification',
    es: 'En verificación',
    cls: 'bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300',
  },
  connected: {
    fr: 'Relié',
    en: 'Connected',
    es: 'Conectado',
    cls: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300',
  },
};

const COPY = {
  fr: {
    title: 'Intégration Google Business Profile',
    subtitle: 'Préparez, optimisez et synchronisez les informations de votre fiche Google pour attirer plus d’appels et d’avis locaux.',
    openManager: 'Ouvrir Google Business',
    notice: 'Vos informations de fiche, votre liste d’optimisation et vos préférences de synchronisation sont sauvegardées en direct. La synchronisation automatique bidirectionnelle avec Google s’activera dès que votre compte Google Business Profile officiel sera autorisé et relié.',
    kpiScore: 'Complétude de la fiche',
    kpiScoreSub: (done: number, total: number) => `${done} / ${total} éléments prêts`,
    kpiStatus: 'Statut Google',
    kpiStatusSub: 'Compte officiel GBP',
    kpiSync: 'Modules cochés',
    kpiSyncSub: 'Prêts pour la synchro',
    kpiReviews: 'Avis Google suivis',
    kpiReviewsSub: 'Depuis Réputation',
    formTitle: 'Informations de votre fiche Google',
    fName: 'Nom commercial exact *',
    fCat: 'Catégorie principale',
    fPhone: 'Téléphone public',
    fAddress: 'Adresse / zone d’intervention',
    fHours: 'Horaires d’ouverture',
    fWebsite: 'Site web (https://...)',
    fReviewUrl: 'Lien direct d’avis Google (https://g.page/r/...)',
    fMapsUrl: 'Lien fiche Google Maps (https://maps.google.com/...)',
    fDesc: 'Description de l’entreprise (max 750 caractères)',
    descCount: (n: number) => `${n} / 750`,
    syncTitle: 'Modules à synchroniser',
    syncDesc: 'Choisissez les éléments que vous souhaitez connecter automatiquement lorsque votre compte Google sera relié.',
    sReviews: 'Avis clients & réponses',
    sReviewsSub: 'Centraliser les nouveaux avis Google et préparer les réponses.',
    sPosts: 'Publications Google Posts',
    sPostsSub: 'Publier vos actualités, offres et avis 5★ sur votre fiche.',
    sQa: 'Questions / Réponses (Q&A)',
    sQaSub: 'Suivre les questions posées par les visiteurs sur Google Maps.',
    sHours: 'Horaires & coordonnées',
    sHoursSub: 'Garder téléphone, horaires et lien web alignés partout.',
    saveBtn: 'Enregistrer la fiche',
    savingBtn: 'Enregistrement...',
    savedOk: 'Fiche enregistrée',
    errName: 'Le nom commercial est obligatoire.',
    errUrl: 'Chaque lien doit commencer par https:// ou http://',
    checklistTitle: 'Checklist d’optimisation locale',
    checklistSub: 'Complétez ces 9 points essentiels pour maximiser votre visibilité sur Google Maps.',
    cName: 'Nom commercial renseigné',
    cCat: 'Catégorie principale définie',
    cPhone: 'Téléphone public ajouté',
    cAddress: 'Adresse ou zone indiquée',
    cHours: 'Horaires d’ouverture prêts',
    cWebsite: 'Site web lié',
    cReviewUrl: 'Lien direct d’avis Google configuré',
    cMapsUrl: 'Lien Google Maps ajouté',
    cDesc: 'Description optimisée (≥ 100 car.)',
    quickLinks: 'Accès rapides',
    openMaps: 'Voir sur Google Maps',
    testReview: 'Tester le lien d’avis',
    prefillFromSettings: 'Importer depuis Réglages',
    syncStatusNote: 'En attente de liaison OAuth Google Business Profile officielle',
  },
  en: {
    title: 'Google Business Profile Integration',
    subtitle: 'Prepare, optimize, and configure sync settings for your Google listing to drive more local calls and reviews.',
    openManager: 'Open Google Business',
    notice: 'Your profile details, optimization checklist, and sync preferences persist live. Automatic two-way syncing with Google activates once your official Google Business Profile account is authorized and linked.',
    kpiScore: 'Profile Completeness',
    kpiScoreSub: (done: number, total: number) => `${done} / ${total} items ready`,
    kpiStatus: 'Google Status',
    kpiStatusSub: 'Official GBP account',
    kpiSync: 'Sync Modules',
    kpiSyncSub: 'Enabled for linking',
    kpiReviews: 'Google Reviews Tracked',
    kpiReviewsSub: 'From Reputation view',
    formTitle: 'Your Google Listing Details',
    fName: 'Exact Business Name *',
    fCat: 'Primary Category',
    fPhone: 'Public Phone',
    fAddress: 'Address / Service Area',
    fHours: 'Opening Hours',
    fWebsite: 'Website (https://...)',
    fReviewUrl: 'Direct Google Review Link (https://g.page/r/...)',
    fMapsUrl: 'Google Maps Listing URL (https://maps.google.com/...)',
    fDesc: 'Business Description (max 750 chars)',
    descCount: (n: number) => `${n} / 750`,
    syncTitle: 'Modules to Sync',
    syncDesc: 'Choose what you want synchronized automatically once your Google account is connected.',
    sReviews: 'Customer Reviews & Replies',
    sReviewsSub: 'Pull new Google reviews and stage replies from one place.',
    sPosts: 'Google Posts',
    sPostsSub: 'Publish offers, news, and 5-star review posts to your listing.',
    sQa: 'Questions & Answers (Q&A)',
    sQaSub: 'Track visitor questions posted on Google Maps.',
    sHours: 'Hours & Contact Info',
    sHoursSub: 'Keep phone, hours, and website aligned everywhere.',
    saveBtn: 'Save Profile',
    savingBtn: 'Saving...',
    savedOk: 'Saved',
    errName: 'Business name is required.',
    errUrl: 'Links must start with https:// or http://',
    checklistTitle: 'Local SEO Checklist',
    checklistSub: 'Complete these 9 essentials to boost your visibility on Google Maps.',
    cName: 'Business name added',
    cCat: 'Primary category set',
    cPhone: 'Public phone added',
    cAddress: 'Address or service area set',
    cHours: 'Opening hours ready',
    cWebsite: 'Website linked',
    cReviewUrl: 'Direct review URL configured',
    cMapsUrl: 'Google Maps link added',
    cDesc: 'Optimized description (≥ 100 chars)',
    quickLinks: 'Quick Links',
    openMaps: 'View on Google Maps',
    testReview: 'Test Review Link',
    prefillFromSettings: 'Import from Settings',
    syncStatusNote: 'Awaiting official Google Business Profile authorization',
  },
  es: {
    title: 'Integración Google Business Profile',
    subtitle: 'Prepara, optimiza y configura la sincronización de tu ficha de Google para conseguir más llamadas y reseñas locales.',
    openManager: 'Abrir Google Business',
    notice: 'Tus datos, la lista de optimización y las preferencias de sincronización se guardan en tiempo real. La sincronización automática con Google se activará al vincular y autorizar tu cuenta oficial de Google Business Profile.',
    kpiScore: 'Completitud de ficha',
    kpiScoreSub: (done: number, total: number) => `${done} / ${total} listos`,
    kpiStatus: 'Estado en Google',
    kpiStatusSub: 'Cuenta oficial GBP',
    kpiSync: 'Módulos activos',
    kpiSyncSub: 'Listos para vincular',
    kpiReviews: 'Reseñas Google',
    kpiReviewsSub: 'Desde Reputación',
    formTitle: 'Datos de tu ficha de Google',
    fName: 'Nombre comercial exacto *',
    fCat: 'Categoría principal',
    fPhone: 'Teléfono público',
    fAddress: 'Dirección / zona de servicio',
    fHours: 'Horario de apertura',
    fWebsite: 'Sitio web (https://...)',
    fReviewUrl: 'Enlace directo de reseña (https://g.page/r/...)',
    fMapsUrl: 'Enlace de Google Maps (https://maps.google.com/...)',
    fDesc: 'Descripción del negocio (máx. 750 caracteres)',
    descCount: (n: number) => `${n} / 750`,
    syncTitle: 'Módulos para sincronizar',
    syncDesc: 'Elige qué elementos sincronizar automáticamente cuando vincules tu cuenta oficial de Google.',
    sReviews: 'Reseñas y respuestas',
    sReviewsSub: 'Centraliza nuevas reseñas de Google y prepara tus respuestas.',
    sPosts: 'Publicaciones Google Posts',
    sPostsSub: 'Publica ofertas, novedades y reseñas 5★ en tu ficha.',
    sQa: 'Preguntas y respuestas (Q&A)',
    sQaSub: 'Sigue las preguntas que dejan los usuarios en Google Maps.',
    sHours: 'Horarios y contacto',
    sHoursSub: 'Mantén teléfono, horario y web actualizados en todas partes.',
    saveBtn: 'Guardar ficha',
    savingBtn: 'Guardando...',
    savedOk: 'Guardado',
    errName: 'El nombre comercial es obligatorio.',
    errUrl: 'Cada enlace debe empezar por https:// o http://',
    checklistTitle: 'Lista de optimización local',
    checklistSub: 'Completa estos 9 puntos clave para destacar en Google Maps.',
    cName: 'Nombre comercial añadido',
    cCat: 'Categoría principal definida',
    cPhone: 'Teléfono público añadido',
    cAddress: 'Dirección o zona indicada',
    cHours: 'Horarios preparados',
    cWebsite: 'Sitio web enlazado',
    cReviewUrl: 'Enlace directo de reseñas listo',
    cMapsUrl: 'Enlace de Google Maps añadido',
    cDesc: 'Descripción optimizada (≥ 100 car.)',
    quickLinks: 'Accesos rápidos',
    openMaps: 'Ver en Google Maps',
    testReview: 'Probar enlace de reseña',
    prefillFromSettings: 'Importar desde Ajustes',
    syncStatusNote: 'En espera de autorización oficial de Google Business Profile',
  },
} as const;

export function GbpIntegrationView({
  lang,
  profile,
  settings,
  config,
  reputationEntries,
  onSaveProfile,
  onSaveConfig,
}: GbpIntegrationViewProps) {
  const c = COPY[lang];

  const [form, setForm] = useState({
    businessName: profile.businessName || settings.companyName || '',
    primaryCategory: profile.primaryCategory || '',
    phone: profile.phone || settings.phone || '',
    websiteUrl: profile.websiteUrl || '',
    reviewUrl: profile.reviewUrl || config.googleReviewUrl || '',
    mapsUrl: profile.mapsUrl || '',
    address: profile.address || '',
    openingHours: profile.openingHours || '',
    description: profile.description || '',
    syncReviewsEnabled: profile.syncReviewsEnabled,
    syncPostsEnabled: profile.syncPostsEnabled,
    syncQaEnabled: profile.syncQaEnabled,
    syncHoursEnabled: profile.syncHoursEnabled,
  });
  const [saving, setSaving] = useState(false);
  const [savedOk, setSavedOk] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setForm({
      businessName: profile.businessName || settings.companyName || '',
      primaryCategory: profile.primaryCategory || '',
      phone: profile.phone || settings.phone || '',
      websiteUrl: profile.websiteUrl || '',
      reviewUrl: profile.reviewUrl || config.googleReviewUrl || '',
      mapsUrl: profile.mapsUrl || '',
      address: profile.address || '',
      openingHours: profile.openingHours || '',
      description: profile.description || '',
      syncReviewsEnabled: profile.syncReviewsEnabled,
      syncPostsEnabled: profile.syncPostsEnabled,
      syncQaEnabled: profile.syncQaEnabled,
      syncHoursEnabled: profile.syncHoursEnabled,
    });
  }, [profile, settings.companyName, settings.phone, config.googleReviewUrl]);

  const checklist = useMemo(
    () => [
      { label: c.cName, done: form.businessName.trim().length > 0 },
      { label: c.cCat, done: form.primaryCategory.trim().length > 0 },
      { label: c.cPhone, done: form.phone.trim().length > 0 },
      { label: c.cAddress, done: form.address.trim().length > 0 },
      { label: c.cHours, done: form.openingHours.trim().length > 0 },
      { label: c.cWebsite, done: Boolean(normalizeSafeUrl(form.websiteUrl.trim())) },
      { label: c.cReviewUrl, done: Boolean(normalizeSafeUrl(form.reviewUrl.trim())) },
      { label: c.cMapsUrl, done: Boolean(normalizeSafeUrl(form.mapsUrl.trim())) },
      { label: c.cDesc, done: form.description.trim().length >= 100 },
    ],
    [c, form],
  );

  const doneCount = checklist.filter((i) => i.done).length;
  const completeness = Math.round((doneCount / checklist.length) * 100);
  const syncCount = [
    form.syncReviewsEnabled,
    form.syncPostsEnabled,
    form.syncQaEnabled,
    form.syncHoursEnabled,
  ].filter(Boolean).length;
  const googleReviewsCount = reputationEntries.filter((r) => r.platform === 'google').length;
  const stBadge = STATUS_BADGE[profile.connectionStatus] || STATUS_BADGE.not_connected;

  const safeMapsUrl = normalizeSafeUrl(form.mapsUrl.trim());
  const safeReviewUrl = normalizeSafeUrl(form.reviewUrl.trim());

  const handlePrefill = () => {
    const addr = [settings.address, settings.postalCode, settings.city, settings.state]
      .filter(Boolean)
      .join(', ');
    setForm((p) => ({
      ...p,
      businessName: settings.companyName || p.businessName,
      phone: settings.phone || p.phone,
      address: addr || p.address,
      reviewUrl: config.googleReviewUrl || p.reviewUrl,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.businessName.trim()) {
      setErrorMsg(c.errName);
      return;
    }
    const urlFields = [form.websiteUrl, form.reviewUrl, form.mapsUrl];
    if (urlFields.some((u) => u.trim() && !normalizeSafeUrl(u.trim()))) {
      setErrorMsg(c.errUrl);
      return;
    }
    setErrorMsg('');
    setSaving(true);
    try {
      const cleanReviewUrl = form.reviewUrl.trim() ? normalizeSafeUrl(form.reviewUrl.trim()) : '';
      await onSaveProfile({
        businessName: form.businessName.trim(),
        primaryCategory: form.primaryCategory.trim(),
        phone: form.phone.trim(),
        websiteUrl: form.websiteUrl.trim() ? normalizeSafeUrl(form.websiteUrl.trim()) : '',
        reviewUrl: cleanReviewUrl,
        mapsUrl: form.mapsUrl.trim() ? normalizeSafeUrl(form.mapsUrl.trim()) : '',
        address: form.address.trim(),
        openingHours: form.openingHours.trim(),
        description: form.description.trim(),
        connectionStatus: profile.connectionStatus,
        syncReviewsEnabled: form.syncReviewsEnabled,
        syncPostsEnabled: form.syncPostsEnabled,
        syncQaEnabled: form.syncQaEnabled,
        syncHoursEnabled: form.syncHoursEnabled,
      });
      if (cleanReviewUrl && cleanReviewUrl !== config.googleReviewUrl) {
        await onSaveConfig({ ...config, googleReviewUrl: cleanReviewUrl });
      }
      setSavedOk(true);
      window.setTimeout(() => setSavedOk(false), 2200);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white flex items-center gap-2.5">
            <MapPin className="h-6 w-6 text-[#16B8A6] shrink-0" />
            <span>{c.title}</span>
          </h2>
          <p className="mt-1 text-sm text-[#475569] dark:text-slate-300 max-w-2xl">
            {c.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrefill}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3.5 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{c.prefillFromSettings}</span>
          </button>
          <a
            href="https://business.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:opacity-95"
          >
            <span>{c.openManager}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Transparency banner */}
      <div className="flex items-start gap-2.5 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900/60 px-4 py-3 text-xs text-[#475569] dark:text-slate-300">
        <Info className="h-4 w-4 shrink-0 text-[#16B8A6] mt-0.5" />
        <span>{c.notice}</span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiStat
          label={c.kpiScore}
          value={`${completeness}%`}
          sub={c.kpiScoreSub(doneCount, checklist.length)}
        />
        <KpiStat label={c.kpiStatus} value={stBadge[lang]} sub={c.kpiStatusSub} />
        <KpiStat label={c.kpiSync} value={`${syncCount} / 4`} sub={c.kpiSyncSub} />
        <KpiStat label={c.kpiReviews} value={googleReviewsCount} sub={c.kpiReviewsSub} />
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Form (2 cols) */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
              {c.formTitle}
            </h3>
            <span className={`rounded-md px-2.5 py-1 text-[11px] font-bold ${stBadge.cls}`}>
              {stBadge[lang]}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fName}</label>
              <input
                value={form.businessName}
                maxLength={GBP_LIMITS.businessName}
                onChange={(e) => setForm((p) => ({ ...p, businessName: e.target.value }))}
                className={crmInputClass}
                required
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.fCat}</label>
              <input
                value={form.primaryCategory}
                maxLength={GBP_LIMITS.primaryCategory}
                onChange={(e) => setForm((p) => ({ ...p, primaryCategory: e.target.value }))}
                className={crmInputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fPhone}</label>
              <input
                value={form.phone}
                maxLength={GBP_LIMITS.phone}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.fHours}</label>
              <input
                value={form.openingHours}
                maxLength={GBP_LIMITS.openingHours}
                onChange={(e) => setForm((p) => ({ ...p, openingHours: e.target.value }))}
                className={crmInputClass}
              />
            </div>
          </div>

          <div>
            <label className={crmLabelClass}>{c.fAddress}</label>
            <input
              value={form.address}
              maxLength={GBP_LIMITS.address}
              onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={crmLabelClass}>{c.fWebsite}</label>
              <input
                type="url"
                value={form.websiteUrl}
                maxLength={GBP_LIMITS.url}
                placeholder="https://..."
                onChange={(e) => setForm((p) => ({ ...p, websiteUrl: e.target.value }))}
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.fMapsUrl}</label>
              <input
                type="url"
                value={form.mapsUrl}
                maxLength={GBP_LIMITS.url}
                placeholder="https://maps.google.com/..."
                onChange={(e) => setForm((p) => ({ ...p, mapsUrl: e.target.value }))}
                className={crmInputClass}
              />
            </div>
          </div>

          <div>
            <label className={crmLabelClass}>{c.fReviewUrl}</label>
            <input
              type="url"
              value={form.reviewUrl}
              maxLength={GBP_LIMITS.url}
              placeholder="https://g.page/r/..."
              onChange={(e) => setForm((p) => ({ ...p, reviewUrl: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label className={crmLabelClass}>{c.fDesc}</label>
              <span className="text-[11px] font-semibold text-[#64748B]">
                {c.descCount(form.description.length)}
              </span>
            </div>
            <textarea
              rows={4}
              maxLength={GBP_LIMITS.description}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className={crmInputClass}
            />
          </div>

          {/* Sync Preferences */}
          <div className="pt-4 border-t border-[#E5EAF1] dark:border-slate-800 space-y-3">
            <div>
              <h4 className="text-sm font-bold text-[#14213D] dark:text-white">{c.syncTitle}</h4>
              <p className="text-xs text-[#64748B] dark:text-slate-400">{c.syncDesc}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  ['syncReviewsEnabled', c.sReviews, c.sReviewsSub, Star],
                  ['syncPostsEnabled', c.sPosts, c.sPostsSub, Globe],
                  ['syncQaEnabled', c.sQa, c.sQaSub, Phone],
                  ['syncHoursEnabled', c.sHours, c.sHoursSub, Clock],
                ] as const
              ).map(([key, label, sub, Icon]) => (
                <label
                  key={key}
                  className="flex items-start gap-3 rounded-xl border border-[#E5EAF1] dark:border-slate-800 p-3.5 cursor-pointer hover:border-[#16B8A6]/60"
                >
                  <input
                    type="checkbox"
                    checked={form[key]}
                    onChange={(e) => setForm((p) => ({ ...p, [key]: e.target.checked }))}
                    className="mt-0.5 h-4 w-4 accent-[#16B8A6] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#14213D] dark:text-white flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5 text-[#16B8A6]" />
                      <span>{label}</span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#64748B] dark:text-slate-400">{sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {errorMsg && <p className="text-xs font-medium text-rose-600">{errorMsg}</p>}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="text-[11px] text-[#64748B] dark:text-slate-400">
              {c.syncStatusNote}
            </span>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-semibold text-[#0B1426] hover:opacity-95 disabled:opacity-60"
            >
              {savedOk ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
              <span>{saving ? c.savingBtn : savedOk ? c.savedOk : c.saveBtn}</span>
            </button>
          </div>
        </form>

        {/* Checklist & Quick Links */}
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-4">
            <div>
              <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                {c.checklistTitle}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400">{c.checklistSub}</p>
            </div>
            <div className="h-2 w-full rounded-full bg-[#EEF2F6] dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-[#16B8A6] transition-all duration-300"
                style={{ width: `${completeness}%` }}
              />
            </div>
            <ul className="space-y-2.5">
              {checklist.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 text-xs font-medium text-[#334155] dark:text-slate-200"
                >
                  {item.done ? (
                    <CheckCircle2 className="h-4 w-4 text-[#16B8A6] shrink-0" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 shrink-0" />
                  )}
                  <span className={item.done ? '' : 'text-[#64748B] dark:text-slate-400'}>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 space-y-3">
            <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
              <Link2 className="h-4 w-4 text-[#16B8A6]" />
              <span>{c.quickLinks}</span>
            </h3>
            <div className="flex flex-col gap-2">
              {safeMapsUrl && (
                <a
                  href={safeMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6]"
                >
                  <span>{c.openMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                </a>
              )}
              {safeReviewUrl && (
                <a
                  href={safeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
                >
                  <span>{c.testReview}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                </a>
              )}
              <a
                href="https://business.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6]"
              >
                <span>{c.openManager}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
