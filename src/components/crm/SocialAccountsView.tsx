import { useMemo, useState, type FormEvent } from 'react';
import {
  Globe,
  Plus,
  Pencil,
  Trash2,
  Copy,
  Check,
  ExternalLink,
  CalendarDays,
  Info,
  Loader2,
  CheckCircle2,
  Clock,
  Unlink,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  type CrmSocialAccount,
  type CrmCampaign,
  type CrmSection,
  type SocialAccountPlatform,
  type SocialAccountStatus,
  SOCIAL_ACCOUNT_PLATFORMS,
  SOCIAL_ACCOUNT_STATUSES,
  SOCIAL_ACCOUNT_LIMITS,
} from '../../types/crm';
import { KpiStat, CrmModal, crmInputClass, crmLabelClass } from './CrmShared';

interface SocialAccountsViewProps {
  lang: Lang;
  accounts: CrmSocialAccount[];
  campaigns: CrmCampaign[];
  onSaveAccount: (
    input: Omit<CrmSocialAccount, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>,
    existingId?: string,
  ) => Promise<CrmSocialAccount>;
  onDeleteAccount: (id: string) => Promise<void>;
  onNavigate: (view: CrmSection) => void;
}

const PLATFORM_META: Record<
  SocialAccountPlatform,
  { label: string; badge: string; short: string }
> = {
  google: {
    label: 'Google Business Profile',
    badge: 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
    short: 'GBP',
  },
  facebook: {
    label: 'Facebook',
    badge: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300',
    short: 'FB',
  },
  instagram: {
    label: 'Instagram',
    badge: 'bg-pink-100 text-pink-800 dark:bg-pink-950/60 dark:text-pink-300',
    short: 'IG',
  },
  tiktok: {
    label: 'TikTok',
    badge: 'bg-slate-200 text-slate-900 dark:bg-slate-800 dark:text-slate-100',
    short: 'TT',
  },
  linkedin: {
    label: 'LinkedIn',
    badge: 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300',
    short: 'IN',
  },
  youtube: {
    label: 'YouTube',
    badge: 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
    short: 'YT',
  },
  x: {
    label: 'X / Twitter',
    badge: 'bg-neutral-200 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100',
    short: 'X',
  },
};

const COPY = {
  fr: {
    eyebrow: 'Service n° 25 · Réseaux sociaux',
    title: 'Gestionnaire de comptes sociaux',
    subtitle:
      'Centralisez tous vos profils (Google, Facebook, Instagram, TikTok, LinkedIn, YouTube, X), vos identifiants, liens officiels et objectifs hebdomadaires de publication.',
    transparencyNote:
      'Cette page enregistre vos fiches de comptes, vos liens et vos préférences dans votre CRM. La connexion automatique OAuth (Google / Meta / TikTok) s’activera lorsque les clés officielles de chaque plateforme seront branchées.',
    addBtn: 'Ajouter un compte',
    plannerBtn: 'Ouvrir Planificateur social',
    kpiTotal: 'Comptes suivis',
    kpiTotalSub: 'Plateformes enregistrées',
    kpiConnected: 'Prêts / connectés',
    kpiConnectedSub: 'Statut actif',
    kpiGoal: 'Objectif hebdo',
    kpiGoalSub: 'Posts prévus / semaine',
    kpiPending: 'En attente OAuth',
    kpiPendingSub: 'Connexion API à finaliser',
    statusLabels: {
      not_connected: 'Non connecté',
      pending_oauth: 'En attente OAuth',
      connected: 'Connecté',
    } as Record<SocialAccountStatus, string>,
    crosspostOn: 'Cross-post souhaité',
    crosspostOff: 'Manuel',
    perWeek: (n: number) => `${n} post${n > 1 ? 's' : ''} / sem.`,
    openLinkBtn: 'Ouvrir',
    copyHandleBtn: 'Copier',
    copiedBtn: 'Copié !',
    editBtn: 'Modifier',
    deleteBtn: 'Supprimer',
    confirmDeleteBtn: 'Confirmer',
    cancelBtn: 'Annuler',
    emptyState: 'Aucun compte enregistré pour l’instant. Cliquez sur « Ajouter un compte ».',
    checklistTitle: 'Vérification rapide avant connexion officielle',
    checkHandle: 'Identifiant (@handle) renseigné',
    checkUrl: 'Lien officiel HTTPS renseigné',
    checkGoal: 'Objectif hebdomadaire défini',
    modalNewTitle: 'Ajouter un compte social',
    modalEditTitle: 'Modifier le compte social',
    modalSubtitle: 'Enregistrez le profil officiel, son statut et sa fréquence de publication.',
    platformLabel: 'Plateforme',
    displayNameLabel: 'Nom affiché',
    displayNamePlaceholder: 'ex. Page Facebook officielle',
    handleLabel: 'Identifiant (@handle)',
    handlePlaceholder: 'ex. @monentreprise',
    urlLabel: 'Lien public du profil (https://…)',
    urlPlaceholder: 'https://instagram.com/monentreprise',
    statusLabel: 'Statut de connexion',
    targetLabel: 'Objectif posts / semaine (0–21)',
    crosspostToggle: 'Inclure dans le partage multi-réseaux (cross-post)',
    notesLabel: 'Notes internes (optionnel)',
    notesPlaceholder: 'ex. Format idéal : photos avant/après le vendredi matin.',
    saveBtn: 'Enregistrer',
    savingBtn: 'Enregistrement…',
    errorName: 'Indiquez un nom affiché.',
    errorUrl: 'Le lien doit commencer par https:// ou http://',
  },
  en: {
    eyebrow: 'Service #25 · Social Media',
    title: 'Social Accounts Manager',
    subtitle:
      'Keep all your business profiles (Google, Facebook, Instagram, TikTok, LinkedIn, YouTube, X), handles, links, and weekly posting goals organized in one place.',
    transparencyNote:
      'This view stores your profile details, links, and posting preferences in your CRM. Automatic OAuth syncing (Google / Meta / TikTok) activates once official API keys are configured.',
    addBtn: 'Add account',
    plannerBtn: 'Open Social Planner',
    kpiTotal: 'Tracked Accounts',
    kpiTotalSub: 'Registered platforms',
    kpiConnected: 'Ready / Connected',
    kpiConnectedSub: 'Active status',
    kpiGoal: 'Weekly Goal',
    kpiGoalSub: 'Planned posts / week',
    kpiPending: 'Pending OAuth',
    kpiPendingSub: 'API setup remaining',
    statusLabels: {
      not_connected: 'Not connected',
      pending_oauth: 'Pending OAuth',
      connected: 'Connected',
    } as Record<SocialAccountStatus, string>,
    crosspostOn: 'Cross-post enabled',
    crosspostOff: 'Manual',
    perWeek: (n: number) => `${n} post${n === 1 ? '' : 's'} / wk`,
    openLinkBtn: 'Open',
    copyHandleBtn: 'Copy',
    copiedBtn: 'Copied!',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    confirmDeleteBtn: 'Confirm',
    cancelBtn: 'Cancel',
    emptyState: 'No social accounts yet. Click "Add account" to get started.',
    checklistTitle: 'Quick readiness checklist',
    checkHandle: 'Handle (@username) added',
    checkUrl: 'Official HTTPS URL added',
    checkGoal: 'Weekly target set',
    modalNewTitle: 'Add social account',
    modalEditTitle: 'Edit social account',
    modalSubtitle: 'Save your official profile details, status, and posting cadence.',
    platformLabel: 'Platform',
    displayNameLabel: 'Display name',
    displayNamePlaceholder: 'e.g. Official Facebook Page',
    handleLabel: 'Handle (@username)',
    handlePlaceholder: 'e.g. @mybusiness',
    urlLabel: 'Public profile URL (https://…)',
    urlPlaceholder: 'https://instagram.com/mybusiness',
    statusLabel: 'Connection status',
    targetLabel: 'Target posts / week (0–21)',
    crosspostToggle: 'Include in multi-network cross-posting',
    notesLabel: 'Internal notes (optional)',
    notesPlaceholder: 'e.g. Best format: before/after photos on Friday mornings.',
    saveBtn: 'Save account',
    savingBtn: 'Saving…',
    errorName: 'Please enter a display name.',
    errorUrl: 'URL must start with https:// or http://',
  },
  es: {
    eyebrow: 'Servicio n° 25 · Redes sociales',
    title: 'Gestor de cuentas sociales',
    subtitle:
      'Centraliza todos tus perfiles (Google, Facebook, Instagram, TikTok, LinkedIn, YouTube, X), usuarios, enlaces oficiales y objetivos semanales.',
    transparencyNote:
      'Esta vista guarda tus perfiles, enlaces y preferencias en tu CRM. La conexión OAuth automática se activará al configurar las API oficiales.',
    addBtn: 'Añadir cuenta',
    plannerBtn: 'Abrir Planificador',
    kpiTotal: 'Cuentas seguidas',
    kpiTotalSub: 'Plataformas registradas',
    kpiConnected: 'Listas / conectadas',
    kpiConnectedSub: 'Estado activo',
    kpiGoal: 'Objetivo semanal',
    kpiGoalSub: 'Posts previstos / semana',
    kpiPending: 'Pendiente OAuth',
    kpiPendingSub: 'Conexión API pendiente',
    statusLabels: {
      not_connected: 'Sin conectar',
      pending_oauth: 'Pendiente OAuth',
      connected: 'Conectada',
    } as Record<SocialAccountStatus, string>,
    crosspostOn: 'Cross-post activo',
    crosspostOff: 'Manual',
    perWeek: (n: number) => `${n} post${n === 1 ? '' : 's'} / sem.`,
    openLinkBtn: 'Abrir',
    copyHandleBtn: 'Copiar',
    copiedBtn: '¡Copiado!',
    editBtn: 'Editar',
    deleteBtn: 'Eliminar',
    confirmDeleteBtn: 'Confirmar',
    cancelBtn: 'Cancelar',
    emptyState: 'Aún no hay cuentas guardadas. Pulsa "Añadir cuenta".',
    checklistTitle: 'Lista rápida de preparación',
    checkHandle: 'Usuario (@handle) guardado',
    checkUrl: 'Enlace HTTPS oficial guardado',
    checkGoal: 'Objetivo semanal definido',
    modalNewTitle: 'Añadir cuenta social',
    modalEditTitle: 'Editar cuenta social',
    modalSubtitle: 'Guarda los datos del perfil, estado y frecuencia.',
    platformLabel: 'Plataforma',
    displayNameLabel: 'Nombre mostrado',
    displayNamePlaceholder: 'ej. Página oficial de Facebook',
    handleLabel: 'Usuario (@handle)',
    handlePlaceholder: 'ej. @minegocio',
    urlLabel: 'Enlace público (https://…)',
    urlPlaceholder: 'https://instagram.com/minegocio',
    statusLabel: 'Estado de conexión',
    targetLabel: 'Objetivo posts / semana (0–21)',
    crosspostToggle: 'Incluir en publicación multi-red',
    notesLabel: 'Notas internas (opcional)',
    notesPlaceholder: 'ej. Ideal: fotos de antes y después los viernes.',
    saveBtn: 'Guardar',
    savingBtn: 'Guardando…',
    errorName: 'Indica un nombre mostrado.',
    errorUrl: 'El enlace debe empezar por https:// o http://',
  },
};

export function SocialAccountsView({
  lang,
  accounts,
  campaigns,
  onSaveAccount,
  onDeleteAccount,
  onNavigate,
}: SocialAccountsViewProps) {
  const c = COPY[lang] || COPY.fr;
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [platform, setPlatform] = useState<SocialAccountPlatform>('instagram');
  const [displayName, setDisplayName] = useState('');
  const [handle, setHandle] = useState('');
  const [profileUrl, setProfileUrl] = useState('');
  const [status, setStatus] = useState<SocialAccountStatus>('pending_oauth');
  const [postsPerWeekTarget, setPostsPerWeekTarget] = useState(2);
  const [autoCrosspostEnabled, setAutoCrosspostEnabled] = useState(false);
  const [notes, setNotes] = useState('');
  const [formErr, setFormErr] = useState('');
  const [saving, setSaving] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const connectedCount = accounts.filter((a) => a.status === 'connected').length;
  const pendingCount = accounts.filter((a) => a.status === 'pending_oauth').length;
  const weeklyGoal = accounts.reduce((sum, a) => sum + (a.postsPerWeekTarget || 0), 0);

  const readyHandles = accounts.filter((a) => a.handle.trim()).length;
  const readyUrls = accounts.filter((a) => a.profileUrl.trim()).length;
  const readyGoals = accounts.filter((a) => a.postsPerWeekTarget > 0).length;

  const scheduledByPlatform = useMemo(() => {
    const map: Record<string, number> = {};
    for (const camp of campaigns) {
      if (camp.status === 'Draft') continue;
      const ch = camp.channel.toLowerCase();
      if (ch.includes('google')) map.google = (map.google || 0) + 1;
      if (ch.includes('facebook')) map.facebook = (map.facebook || 0) + 1;
      if (ch.includes('instagram')) map.instagram = (map.instagram || 0) + 1;
    }
    return map;
  }, [campaigns]);

  const openNew = () => {
    setEditingId(null);
    setPlatform('instagram');
    setDisplayName('');
    setHandle('');
    setProfileUrl('');
    setStatus('not_connected');
    setPostsPerWeekTarget(2);
    setAutoCrosspostEnabled(false);
    setNotes('');
    setFormErr('');
    setModalOpen(true);
  };

  const openEdit = (acc: CrmSocialAccount) => {
    setEditingId(acc.id);
    setPlatform(acc.platform);
    setDisplayName(acc.displayName);
    setHandle(acc.handle);
    setProfileUrl(acc.profileUrl);
    setStatus(acc.status);
    setPostsPerWeekTarget(acc.postsPerWeekTarget);
    setAutoCrosspostEnabled(acc.autoCrosspostEnabled);
    setNotes(acc.notes);
    setFormErr('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setFormErr(c.errorName);
      return;
    }
    const cleanUrl = profileUrl.trim();
    if (cleanUrl && !/^https?:\/\//i.test(cleanUrl)) {
      setFormErr(c.errorUrl);
      return;
    }
    setSaving(true);
    setFormErr('');
    try {
      await onSaveAccount(
        {
          platform,
          displayName: displayName.trim().slice(0, SOCIAL_ACCOUNT_LIMITS.displayName),
          handle: handle.trim().slice(0, SOCIAL_ACCOUNT_LIMITS.handle),
          profileUrl: cleanUrl.slice(0, SOCIAL_ACCOUNT_LIMITS.profileUrl),
          status,
          postsPerWeekTarget: Math.max(0, Math.min(21, Math.round(postsPerWeekTarget))),
          autoCrosspostEnabled,
          notes: notes.trim().slice(0, SOCIAL_ACCOUNT_LIMITS.notes),
        },
        editingId || undefined,
      );
      setModalOpen(false);
    } catch (err) {
      setFormErr(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = async (acc: CrmSocialAccount) => {
    const val = acc.profileUrl || acc.handle || acc.displayName;
    if (!val) return;
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(acc.id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard blocked
    }
  };

  const handleStatusChange = async (acc: CrmSocialAccount, nextStatus: SocialAccountStatus) => {
    await onSaveAccount(
      {
        platform: acc.platform,
        displayName: acc.displayName,
        handle: acc.handle,
        profileUrl: acc.profileUrl,
        status: nextStatus,
        postsPerWeekTarget: acc.postsPerWeekTarget,
        autoCrosspostEnabled: acc.autoCrosspostEnabled,
        notes: acc.notes,
      },
      acc.id,
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#16B8A6]">
            {c.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D] dark:text-white mt-1">
            {c.title}
          </h2>
          <p className="text-sm text-[#475569] dark:text-slate-300 mt-1 max-w-2xl">
            {c.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('social-planner')}
            className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-3.5 py-2.5 text-sm font-semibold text-[#14213D] dark:text-white hover:bg-[#F4F7FB] dark:hover:bg-slate-800"
          >
            <CalendarDays className="h-4 w-4 text-[#16B8A6]" />
            {c.plannerBtn}
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#139E8F]"
          >
            <Plus className="h-4 w-4" />
            {c.addBtn}
          </button>
        </div>
      </div>

      {/* Transparency notice */}
      <div className="flex items-start gap-3 rounded-2xl border border-[#16B8A6]/30 bg-[#16B8A6]/5 px-4 py-3 text-sm text-[#14213D] dark:text-slate-200">
        <Info className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <p>{c.transparencyNote}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <KpiStat label={c.kpiTotal} value={accounts.length} sub={c.kpiTotalSub} />
        <KpiStat label={c.kpiConnected} value={connectedCount} sub={c.kpiConnectedSub} />
        <KpiStat label={c.kpiGoal} value={`${weeklyGoal}/sem.`} sub={c.kpiGoalSub} />
        <KpiStat label={c.kpiPending} value={pendingCount} sub={c.kpiPendingSub} />
      </div>

      {/* Readiness Checklist */}
      {accounts.length > 0 && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5">
          <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white mb-3">
            {c.checklistTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-[#F4F7FB] dark:bg-slate-900 px-3.5 py-2.5">
              <span className="text-[#334155] dark:text-slate-300">{c.checkHandle}</span>
              <span className="font-bold text-[#14213D] dark:text-white">
                {readyHandles}/{accounts.length}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#F4F7FB] dark:bg-slate-900 px-3.5 py-2.5">
              <span className="text-[#334155] dark:text-slate-300">{c.checkUrl}</span>
              <span className="font-bold text-[#14213D] dark:text-white">
                {readyUrls}/{accounts.length}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#F4F7FB] dark:bg-slate-900 px-3.5 py-2.5">
              <span className="text-[#334155] dark:text-slate-300">{c.checkGoal}</span>
              <span className="font-bold text-[#14213D] dark:text-white">
                {readyGoals}/{accounts.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Accounts Grid */}
      {accounts.length === 0 ? (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-10 text-center space-y-2">
          <Globe className="h-8 w-8 text-slate-400 mx-auto" />
          <p className="text-sm text-[#64748B] dark:text-slate-400">{c.emptyState}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {accounts.map((acc) => {
            const meta = PLATFORM_META[acc.platform];
            const statusIcon =
              acc.status === 'connected' ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              ) : acc.status === 'pending_oauth' ? (
                <Clock className="h-3.5 w-3.5 text-amber-600" />
              ) : (
                <Unlink className="h-3.5 w-3.5 text-slate-400" />
              );
            const activePosts = scheduledByPlatform[acc.platform] || 0;
            return (
              <div
                key={acc.id}
                className="rounded-2xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`h-10 w-10 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 ${meta.badge}`}
                      >
                        {meta.short}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-[#14213D] dark:text-white truncate">
                          {acc.displayName}
                        </h3>
                        <p className="text-xs text-[#64748B] dark:text-slate-400 truncate">
                          {acc.handle || meta.label}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {statusIcon}
                      <select
                        value={acc.status}
                        onChange={(e) =>
                          void handleStatusChange(acc, e.target.value as SocialAccountStatus)
                        }
                        className="rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-transparent px-2 py-1 text-xs font-semibold text-[#14213D] dark:text-slate-200"
                      >
                        {SOCIAL_ACCOUNT_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {c.statusLabels[st]}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-[#F4F7FB] dark:bg-slate-800 px-2 py-1 font-semibold text-[#334155] dark:text-slate-200">
                      {c.perWeek(acc.postsPerWeekTarget)}
                    </span>
                    <span className="rounded-md bg-[#F4F7FB] dark:bg-slate-800 px-2 py-1 font-medium text-[#64748B] dark:text-slate-300">
                      {acc.autoCrosspostEnabled ? c.crosspostOn : c.crosspostOff}
                    </span>
                    {activePosts > 0 && (
                      <span className="rounded-md bg-[#16B8A6]/10 px-2 py-1 font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
                        {activePosts} {lang === 'fr' ? 'dans le planning' : 'in planner'}
                      </span>
                    )}
                  </div>

                  {acc.notes && (
                    <p className="text-xs text-[#475569] dark:text-slate-400">{acc.notes}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E5EAF1] dark:border-slate-800">
                  {acc.profileUrl && (
                    <a
                      href={acc.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white hover:bg-[#F4F7FB] dark:hover:bg-slate-800"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {c.openLinkBtn}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => void handleCopy(acc)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200"
                  >
                    {copiedId === acc.id ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedId === acc.id ? c.copiedBtn : c.copyHandleBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(acc)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300 ml-auto"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {c.editBtn}
                  </button>
                  {deleteConfirmId === acc.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          void onDeleteAccount(acc.id);
                          setDeleteConfirmId(null);
                        }}
                        className="rounded-lg bg-rose-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                      >
                        {c.confirmDeleteBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(null)}
                        className="rounded-lg border border-[#CBD5E1] dark:border-slate-700 px-2 py-1.5 text-xs text-[#475569] dark:text-slate-300"
                      >
                        {c.cancelBtn}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(acc.id)}
                      className="inline-flex items-center rounded-lg border border-rose-200 dark:border-rose-900/60 p-1.5 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                      aria-label={c.deleteBtn}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      <CrmModal
        open={modalOpen}
        title={editingId ? c.modalEditTitle : c.modalNewTitle}
        subtitle={c.modalSubtitle}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={crmLabelClass}>{c.platformLabel}</label>
              <select
                value={platform}
                onChange={(e) => {
                  const p = e.target.value as SocialAccountPlatform;
                  setPlatform(p);
                  if (!displayName.trim()) setDisplayName(PLATFORM_META[p].label);
                }}
                className={crmInputClass}
              >
                {SOCIAL_ACCOUNT_PLATFORMS.map((p) => (
                  <option key={p} value={p}>
                    {PLATFORM_META[p].label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{c.statusLabel}</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as SocialAccountStatus)}
                className={crmInputClass}
              >
                {SOCIAL_ACCOUNT_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {c.statusLabels[st]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={crmLabelClass}>{c.displayNameLabel}</label>
              <input
                type="text"
                required
                maxLength={SOCIAL_ACCOUNT_LIMITS.displayName}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={c.displayNamePlaceholder}
                className={crmInputClass}
              />
            </div>
            <div>
              <label className={crmLabelClass}>{c.handleLabel}</label>
              <input
                type="text"
                maxLength={SOCIAL_ACCOUNT_LIMITS.handle}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder={c.handlePlaceholder}
                className={crmInputClass}
              />
            </div>
          </div>

          <div>
            <label className={crmLabelClass}>{c.urlLabel}</label>
            <input
              type="url"
              maxLength={SOCIAL_ACCOUNT_LIMITS.profileUrl}
              value={profileUrl}
              onChange={(e) => setProfileUrl(e.target.value)}
              placeholder={c.urlPlaceholder}
              className={crmInputClass}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
            <div>
              <label className={crmLabelClass}>{c.targetLabel}</label>
              <input
                type="number"
                min={0}
                max={21}
                value={postsPerWeekTarget}
                onChange={(e) =>
                  setPostsPerWeekTarget(Math.max(0, Math.min(21, Number(e.target.value) || 0)))
                }
                className={crmInputClass}
              />
            </div>
            <label className="flex items-center gap-2.5 text-sm text-[#334155] dark:text-slate-200 cursor-pointer pt-5">
              <input
                type="checkbox"
                checked={autoCrosspostEnabled}
                onChange={(e) => setAutoCrosspostEnabled(e.target.checked)}
                className="h-4 w-4 rounded text-[#16B8A6]"
              />
              {c.crosspostToggle}
            </label>
          </div>

          <div>
            <label className={crmLabelClass}>{c.notesLabel}</label>
            <textarea
              rows={2}
              maxLength={SOCIAL_ACCOUNT_LIMITS.notes}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={c.notesPlaceholder}
              className={crmInputClass}
            />
          </div>

          {formErr && <p className="text-xs text-rose-600 dark:text-rose-400">{formErr}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-4 py-2 text-sm font-semibold text-[#475569] dark:text-slate-300"
            >
              {c.cancelBtn}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#139E8F] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {saving ? c.savingBtn : c.saveBtn}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
