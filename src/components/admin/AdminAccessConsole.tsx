import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  KeyRound,
  Lock,
  Plus,
  RefreshCw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Trash2,
  Unlock,
  UserPlus,
  Users,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import type {
  AccountStatus,
  EntitlementServiceId,
  ManagedUserSummary,
  PlanTierId,
  SecurityEvent,
  StaffPermissionId,
} from '../../types/rbac';
import {
  PLAN_DEFAULT_SERVICES,
  PLAN_LABELS,
  SERVICE_CATALOG,
  SERVICE_GROUP_LABELS,
  STAFF_PERMISSION_META,
  type ServiceGroupId,
} from '../../data/serviceCatalog';
import { useAuth } from '../../context/AuthContext';
import { CrmAdminModulesPanel } from '../crm/CrmAdminModulesPanel';

interface AdminAccessConsoleProps {
  lang: Lang;
  onInspectClientSeo?: (client: ManagedUserSummary) => void;
  onLog?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
}

type ConsoleTab = 'clients' | 'team' | 'security' | 'crm-modules';

const STRONG_PW_RE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%&+\-?]).{8,}$/;

export function AdminAccessConsole({ lang, onInspectClientSeo, onLog = () => {} }: AdminAccessConsoleProps) {
  const { user, isAdmin, hasPermission, authFetch } = useAuth();
  const canManageClients = isAdmin || hasPermission('manage_clients');
  const canManageEntitlements = isAdmin || hasPermission('manage_entitlements');
  const canViewSecurity = isAdmin || hasPermission('view_security_logs');

  const availableTabs = useMemo(() => {
    const tabs: Array<{ id: ConsoleTab; label: string; icon: typeof Users }> = [];
    if (canManageClients || canManageEntitlements) {
      tabs.push({
        id: 'clients',
        label: lang === 'fr' ? 'Clients & Services' : lang === 'es' ? 'Clientes y Servicios' : 'Clients & Services',
        icon: Users,
      });
    }
    if (isAdmin) {
      tabs.push({
        id: 'team',
        label: lang === 'fr' ? 'Équipe supervisée (RBAC)' : lang === 'es' ? 'Equipo supervisado' : 'Supervised Team',
        icon: ShieldCheck,
      });
    }
    if (canViewSecurity) {
      tabs.push({
        id: 'security',
        label: lang === 'fr' ? 'Sécurité & Intrusions' : lang === 'es' ? 'Seguridad' : 'Security Logs',
        icon: ShieldAlert,
      });
    }
    if (isAdmin || hasPermission('manage_crm')) {
      tabs.push({
        id: 'crm-modules',
        label: lang === 'fr' ? 'Modules CRM' : 'CRM Modules',
        icon: Sliders,
      });
    }
    return tabs;
  }, [canManageClients, canManageEntitlements, isAdmin, canViewSecurity, hasPermission, lang]);

  const [tab, setTab] = useState<ConsoleTab>(availableTabs[0]?.id ?? 'clients');
  const [users, setUsers] = useState<ManagedUserSummary[]>([]);
  const [events, setEvents] = useState<SecurityEvent[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [eventFilter, setEventFilter] = useState<string>('all');

  // Selected client editing state
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [draftPlan, setDraftPlan] = useState<PlanTierId>('growth');
  const [draftStatus, setDraftStatus] = useState<AccountStatus>('active');
  const [draftCompany, setDraftCompany] = useState('');
  const [draftCity, setDraftCity] = useState('');
  const [draftServices, setDraftServices] = useState<EntitlementServiceId[]>([]);
  const [savingClient, setSavingClient] = useState(false);

  // Create client form
  const [showNewClient, setShowNewClient] = useState(false);
  const [ncName, setNcName] = useState('');
  const [ncCompany, setNcCompany] = useState('');
  const [ncCity, setNcCity] = useState('');
  const [ncEmail, setNcEmail] = useState('');
  const [ncPassword, setNcPassword] = useState('');
  const [ncPlan, setNcPlan] = useState<PlanTierId>('growth');

  // Create team form
  const [showNewTeam, setShowNewTeam] = useState(false);
  const [ntName, setNtName] = useState('');
  const [ntEmail, setNtEmail] = useState('');
  const [ntPassword, setNtPassword] = useState('');
  const [ntPerms, setNtPerms] = useState<StaffPermissionId[]>(['manage_clients', 'manage_local_seo', 'manage_reviews']);

  const flash = useCallback((kind: 'ok' | 'err', text: string) => {
    setFeedback({ kind, text });
    setTimeout(() => setFeedback(null), 3500);
  }, []);

  const loadUsers = useCallback(async () => {
    if (!user || (!canManageClients && !canManageEntitlements && !isAdmin)) return;
    setLoadingUsers(true);
    try {
      const res = await authFetch('/api/admin/users');
      if (res.ok) {
        const data = (await res.json()) as { users?: ManagedUserSummary[] };
        setUsers(Array.isArray(data.users) ? data.users : []);
      }
    } catch {
      flash('err', lang === 'fr' ? 'Impossible de charger les comptes.' : 'Unable to load users.');
    } finally {
      setLoadingUsers(false);
    }
  }, [user, canManageClients, canManageEntitlements, isAdmin, authFetch, flash, lang]);

  const loadEvents = useCallback(async () => {
    if (!user || !canViewSecurity) return;
    setLoadingEvents(true);
    try {
      const res = await authFetch('/api/admin/security-events');
      if (res.ok) {
        const data = (await res.json()) as { events?: SecurityEvent[] };
        setEvents(Array.isArray(data.events) ? data.events : []);
      }
    } catch {
      flash('err', lang === 'fr' ? 'Impossible de charger le journal.' : 'Unable to load logs.');
    } finally {
      setLoadingEvents(false);
    }
  }, [user, canViewSecurity, authFetch, flash, lang]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  useEffect(() => {
    if (tab === 'security') void loadEvents();
  }, [tab, loadEvents]);

  const clients = useMemo(() => users.filter((u) => u.role === 'client'), [users]);
  const staffMembers = useMemo(() => users.filter((u) => u.role === 'staff'), [users]);
  const selectedClient = useMemo(
    () => clients.find((c) => c.uid === selectedClientId) ?? clients[0] ?? null,
    [clients, selectedClientId],
  );

  useEffect(() => {
    if (!selectedClient) return;
    setSelectedClientId(selectedClient.uid);
    setDraftPlan(selectedClient.planId);
    setDraftStatus(selectedClient.status);
    setDraftCompany(selectedClient.companyName || selectedClient.displayName);
    setDraftCity(selectedClient.city || '');
    setDraftServices(selectedClient.enabledServices || []);
  }, [selectedClient]);

  const serviceGroups = useMemo(() => {
    const groups: ServiceGroupId[] = ['local_seo', 'web_brand', 'crm_voice', 'free_tools'];
    return groups.map((g) => ({
      id: g,
      label: SERVICE_GROUP_LABELS[g][lang],
      items: SERVICE_CATALOG.filter((s) => s.group === g),
    }));
  }, [lang]);

  const toggleDraftService = (serviceId: EntitlementServiceId) => {
    setDraftServices((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId],
    );
    setDraftPlan('custom');
  };

  const applyPlanPreset = (plan: PlanTierId) => {
    setDraftPlan(plan);
    if (plan !== 'custom') {
      setDraftServices([...PLAN_DEFAULT_SERVICES[plan]]);
    }
  };

  const saveClientEntitlements = async (unlockAccount = false) => {
    if (!selectedClient) return;
    setSavingClient(true);
    try {
      const res = await authFetch(`/api/admin/clients/${encodeURIComponent(selectedClient.uid)}/entitlements`, {
        method: 'PATCH',
        body: JSON.stringify({
          planId: draftPlan,
          status: draftStatus,
          companyName: draftCompany.trim(),
          city: draftCity.trim(),
          enabledServices: draftServices,
          unlock: unlockAccount,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; user?: ManagedUserSummary; error?: string };
      if (res.ok && data.ok && data.user) {
        setUsers((prev) => prev.map((u) => (u.uid === data.user!.uid ? data.user! : u)));
        flash('ok', lang === 'fr' ? `Accès de ${data.user.displayName} mis à jour (${draftServices.length} services).` : `Updated access for ${data.user.displayName}.`);
        onLog(lang === 'fr' ? `Droits client mis à jour : ${data.user.email}` : `Client entitlements updated: ${data.user.email}`, 'Plateforme');
      } else {
        flash('err', data.error || 'Update failed.');
      }
    } catch {
      flash('err', 'Network error.');
    } finally {
      setSavingClient(false);
    }
  };

  const handleCreateClient = async (e: FormEvent) => {
    e.preventDefault();
    if (ncPassword && !STRONG_PW_RE.test(ncPassword)) {
      flash('err', lang === 'fr' ? 'Mot de passe trop faible (8+, maj/min, chiffre, spécial !@#$%&+-?).' : 'Use a strong password (8+, upper/lower, digit, special).');
      return;
    }
    try {
      const res = await authFetch('/api/admin/clients', {
        method: 'POST',
        body: JSON.stringify({
          displayName: ncName.trim(),
          companyName: ncCompany.trim() || ncName.trim(),
          city: ncCity.trim(),
          email: ncEmail.trim(),
          ...(ncPassword ? { password: ncPassword } : {}),
          planId: ncPlan,
          enabledServices: PLAN_DEFAULT_SERVICES[ncPlan],
        }),
      });
      const data = (await res.json()) as { ok?: boolean; user?: ManagedUserSummary; error?: string };
      if (res.ok && data.ok && data.user) {
        setUsers((prev) => [data.user!, ...prev]);
        setSelectedClientId(data.user.uid);
        setShowNewClient(false);
        setNcName('');
        setNcCompany('');
        setNcCity('');
        setNcEmail('');
        setNcPassword('');
        flash('ok', lang === 'fr' ? 'Compte client créé avec ses services autorisés.' : 'Client account created.');
        onLog(lang === 'fr' ? `Nouveau client créé : ${data.user.email}` : `Client created: ${data.user.email}`, 'Plateforme');
      } else {
        flash('err', data.error || 'Could not create client.');
      }
    } catch {
      flash('err', 'Network error.');
    }
  };

  const handleCreateTeam = async (e: FormEvent) => {
    e.preventDefault();
    if (ntPassword && !STRONG_PW_RE.test(ntPassword)) {
      flash('err', lang === 'fr' ? 'Mot de passe trop faible (8+, maj/min, chiffre, spécial).' : 'Use a strong password.');
      return;
    }
    try {
      const res = await authFetch('/api/admin/team', {
        method: 'POST',
        body: JSON.stringify({
          displayName: ntName.trim(),
          email: ntEmail.trim(),
          ...(ntPassword ? { password: ntPassword } : {}),
          permissions: ntPerms,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; user?: ManagedUserSummary; error?: string };
      if (res.ok && data.ok && data.user) {
        setUsers((prev) => [data.user!, ...prev]);
        setShowNewTeam(false);
        setNtName('');
        setNtEmail('');
        setNtPassword('');
        flash('ok', lang === 'fr' ? 'Utilisateur supervisé créé.' : 'Supervised team member created.');
        onLog(lang === 'fr' ? `Membre équipe créé : ${data.user.email}` : `Team member created: ${data.user.email}`, 'Plateforme');
      } else {
        flash('err', data.error || 'Could not create team member.');
      }
    } catch {
      flash('err', 'Network error.');
    }
  };

  const updateStaffMember = async (
    staff: ManagedUserSummary,
    patch: { permissions?: StaffPermissionId[]; status?: AccountStatus; unlock?: boolean },
  ) => {
    try {
      const res = await authFetch(`/api/admin/team/${encodeURIComponent(staff.uid)}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      const data = (await res.json()) as { ok?: boolean; user?: ManagedUserSummary; error?: string };
      if (res.ok && data.ok && data.user) {
        setUsers((prev) => prev.map((u) => (u.uid === data.user!.uid ? data.user! : u)));
        flash('ok', lang === 'fr' ? `Droits de ${staff.displayName} mis à jour.` : `Updated ${staff.displayName}.`);
      } else {
        flash('err', data.error || 'Update failed.');
      }
    } catch {
      flash('err', 'Network error.');
    }
  };

  const deleteUser = async (target: ManagedUserSummary) => {
    try {
      const res = await authFetch(`/api/admin/users/${encodeURIComponent(target.uid)}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setUsers((prev) => prev.filter((u) => u.uid !== target.uid));
        flash('ok', lang === 'fr' ? `Compte supprimé : ${target.email}` : `Deleted ${target.email}`);
      }
    } catch {
      flash('err', 'Delete failed.');
    }
  };

  const filteredEvents = useMemo(() => {
    if (eventFilter === 'all') return events;
    return events.filter((ev) => ev.type === eventFilter);
  }, [events, eventFilter]);

  if (availableTabs.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-8 text-center">
        <Lock className="h-8 w-8 mx-auto text-[#64748B]" />
        <p className="mt-3 text-sm font-semibold text-[#14213D] dark:text-white">
          {lang === 'fr' ? 'Accès restreint par votre administrateur.' : 'Access restricted by your administrator.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] overflow-hidden shadow-sm">
        <div className="h-1 w-full bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
        <div className="p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14213D] dark:bg-[#16B8A6]/20 px-2.5 py-0.5 text-[11px] font-bold text-white dark:text-[#2DD4BF]">
              <Shield className="h-3 w-3" />
              {isAdmin
                ? lang === 'fr' ? 'CONSOLE ADMINISTRATEUR' : 'ADMINISTRATION CONSOLE'
                : lang === 'fr' ? 'ESPACE ÉQUIPE SUPERVISÉE' : 'SUPERVISED TEAM CONSOLE'}
            </span>
            <h2 className="mt-2 font-display text-xl sm:text-2xl font-extrabold text-[#14213D] dark:text-white">
              {lang === 'fr'
                ? 'Gestion des clients, services & autorisations'
                : 'Clients, Entitlements & Team Security'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              void loadUsers();
              if (tab === 'security') void loadEvents();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingUsers || loadingEvents ? 'animate-spin' : ''}`} />
            <span>{lang === 'fr' ? 'Actualiser' : 'Refresh'}</span>
          </button>
        </div>

        <div className="border-t border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#081020] px-4 py-2 overflow-x-auto">
          <div className="flex items-center gap-1.5 min-w-max">
            {availableTabs.map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                      : 'text-[#475569] dark:text-slate-300 hover:bg-white dark:hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-xl border px-4 py-2.5 text-xs font-semibold flex items-center gap-2 ${
            feedback.kind === 'ok'
              ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
              : 'border-rose-500/35 bg-rose-500/10 text-rose-700 dark:text-rose-300'
          }`}
        >
          {feedback.kind === 'ok' ? <CheckCircle2 className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* ── TAB 1: CLIENTS & PER-SERVICE ENTITLEMENTS ───────────────────── */}
      {tab === 'clients' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Client list */}
          <div className="lg:col-span-4 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                {lang === 'fr' ? `Clients (${clients.length})` : `Clients (${clients.length})`}
              </h3>
              {canManageClients && (
                <button
                  type="button"
                  onClick={() => setShowNewClient((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#16B8A6] px-2.5 py-1.5 text-[11px] font-bold text-[#0B1426] hover:bg-[#19ccb8]"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>{lang === 'fr' ? 'Nouveau' : 'Add'}</span>
                </button>
              )}
            </div>

            {showNewClient && (
              <form onSubmit={handleCreateClient} className="rounded-xl border border-[#16B8A6]/40 bg-[#F0FDFA] dark:bg-[#072220] p-3 space-y-2 text-xs">
                <input required value={ncName} onChange={(e) => setNcName(e.target.value)} placeholder={lang === 'fr' ? 'Nom complet' : 'Full name'} className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5 text-[#14213D] dark:text-white" />
                <input value={ncCompany} onChange={(e) => setNcCompany(e.target.value)} placeholder={lang === 'fr' ? 'Entreprise' : 'Company'} className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5 text-[#14213D] dark:text-white" />
                <input value={ncCity} onChange={(e) => setNcCity(e.target.value)} placeholder={lang === 'fr' ? 'Ville' : 'City'} className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5 text-[#14213D] dark:text-white" />
                <input required type="email" value={ncEmail} onChange={(e) => setNcEmail(e.target.value)} placeholder={lang === 'fr' ? 'Adresse Google autorisée (ex. nom@gmail.com)' : 'Authorized Google email'} className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5 text-[#14213D] dark:text-white" />
                <input type="password" value={ncPassword} onChange={(e) => setNcPassword(e.target.value)} placeholder={lang === 'fr' ? 'Mot de passe (optionnel en mode Google)' : 'Password (optional in Google mode)'} className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5 text-[#14213D] dark:text-white" />
                <select value={ncPlan} onChange={(e) => setNcPlan(e.target.value as PlanTierId)} className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5 text-[#14213D] dark:text-white">
                  {(['free', 'growth', 'pro', 'websites', 'custom'] as PlanTierId[]).map((p) => (
                    <option key={p} value={p}>{PLAN_LABELS[p][lang]}</option>
                  ))}
                </select>
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] py-1.5 font-bold text-white dark:text-[#0B1426]">
                    {lang === 'fr' ? 'Créer' : 'Create'}
                  </button>
                  <button type="button" onClick={() => setShowNewClient(false)} className="rounded-lg border border-[#E5EAF1] px-2.5 py-1.5 text-[#64748B]">
                    ×
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-1.5 max-h-[540px] overflow-y-auto">
              {clients.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#64748B]">
                  {lang === 'fr' ? 'Aucun client enregistré pour le moment.' : 'No client accounts yet.'}
                </p>
              ) : (
                clients.map((client) => {
                  const active = selectedClient?.uid === client.uid;
                  const locked = Boolean(client.lockedUntil && new Date(client.lockedUntil).getTime() > Date.now());
                  return (
                    <button
                      key={client.uid}
                      type="button"
                      onClick={() => setSelectedClientId(client.uid)}
                      className={`w-full text-left rounded-xl border p-3 transition-colors ${
                        active
                          ? 'border-[#16B8A6] bg-[#F0FDFA] dark:bg-[#072220]'
                          : 'border-[#E5EAF1] dark:border-white/10 hover:bg-[#F7F9FC] dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[#14213D] dark:text-white truncate">
                            {client.companyName || client.displayName}
                          </p>
                          <p className="text-[11px] text-[#64748B] truncate">{client.email}</p>
                        </div>
                        <span
                          className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                            locked
                              ? 'bg-rose-500/15 text-rose-600'
                              : client.status === 'active'
                              ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                              : client.status === 'suspended'
                              ? 'bg-rose-500/15 text-rose-600'
                              : 'bg-amber-500/15 text-amber-700'
                          }`}
                        >
                          {locked ? 'LOCKED' : client.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[10px] font-mono-data text-[#0E7A6E] dark:text-[#2DD4BF]">
                        {client.planId.toUpperCase()} · {client.enabledServices.length}/{SERVICE_CATALOG.length}{' '}
                        {lang === 'fr' ? 'services' : 'services'}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Client Entitlements Editor */}
          <div className="lg:col-span-8 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-5">
            {!selectedClient ? (
              <div className="py-12 text-center text-xs text-[#64748B]">
                {lang === 'fr'
                  ? 'Créez ou sélectionnez un client à gauche pour autoriser précisément ses services.'
                  : 'Create or select a client on the left to configure exact service entitlements.'}
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
                      {selectedClient.companyName || selectedClient.displayName}
                    </h3>
                    <p className="text-xs text-[#64748B]">{selectedClient.email}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {onInspectClientSeo && (
                      <button
                        type="button"
                        onClick={() => onInspectClientSeo(selectedClient)}
                        className="rounded-lg border border-[#16B8A6]/40 bg-[#F0FDFA] dark:bg-[#072220] px-3 py-1.5 text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF]"
                      >
                        {lang === 'fr' ? 'Ouvrir SEO Local →' : 'Open Local SEO →'}
                      </button>
                    )}
                    {isAdmin && (
                      <button
                        type="button"
                        onClick={() => void deleteUser(selectedClient)}
                        className="rounded-lg border border-rose-500/30 p-1.5 text-rose-500 hover:bg-rose-500/10"
                        title={lang === 'fr' ? 'Supprimer ce client' : 'Delete client'}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Metadata + Plan presets */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                  <input value={draftCompany} onChange={(e) => setDraftCompany(e.target.value)} placeholder="Company" className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2 text-[#14213D] dark:text-white" />
                  <input value={draftCity} onChange={(e) => setDraftCity(e.target.value)} placeholder="City" className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2 text-[#14213D] dark:text-white" />
                  <select value={draftPlan} onChange={(e) => applyPlanPreset(e.target.value as PlanTierId)} className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2 text-[#14213D] dark:text-white">
                    {(['free', 'growth', 'pro', 'websites', 'custom'] as PlanTierId[]).map((p) => (
                      <option key={p} value={p}>{PLAN_LABELS[p][lang]}</option>
                    ))}
                  </select>
                  <select value={draftStatus} onChange={(e) => setDraftStatus(e.target.value as AccountStatus)} className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2 text-[#14213D] dark:text-white">
                    <option value="active">Active</option>
                    <option value="pending">Pending</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>

                {/* Granular service checklist */}
                <div className="space-y-4">
                  {serviceGroups.map((group) => (
                    <div key={group.id} className="space-y-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                        {group.label}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {group.items.map((service) => {
                          const enabled = draftServices.includes(service.id);
                          return (
                            <button
                              key={service.id}
                              type="button"
                              disabled={!canManageEntitlements}
                              onClick={() => toggleDraftService(service.id)}
                              className={`text-left rounded-xl border p-3 transition-colors flex items-start gap-2.5 disabled:opacity-60 ${
                                enabled
                                  ? 'border-[#16B8A6] bg-[#F0FDFA] dark:bg-[#072220]'
                                  : 'border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/[0.02]'
                              }`}
                            >
                              <span
                                className={`mt-0.5 h-4 w-4 shrink-0 rounded flex items-center justify-center border ${
                                  enabled
                                    ? 'bg-[#16B8A6] border-[#16B8A6] text-[#0B1426]'
                                    : 'border-[#CBD5E1] dark:border-white/25'
                                }`}
                              >
                                {enabled && <Check className="h-3 w-3 stroke-[3]" />}
                              </span>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#14213D] dark:text-white truncate">
                                  {service.title[lang]}
                                </p>
                                {service.quotaLabel && (
                                  <p className="text-[10px] font-mono-data text-[#0E7A6E] dark:text-[#2DD4BF]">
                                    {service.quotaLabel[lang]}
                                  </p>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-[#E5EAF1] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono-data text-[#64748B]">
                    {draftServices.length} / {SERVICE_CATALOG.length}{' '}
                    {lang === 'fr' ? 'services autorisés pour ce client' : 'authorized services'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={savingClient || !canManageEntitlements}
                      onClick={() => void saveClientEntitlements(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
                    >
                      <Unlock className="h-3.5 w-3.5" />
                      <span>{lang === 'fr' ? 'Déverrouiller' : 'Unlock'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={savingClient || !canManageEntitlements}
                      onClick={() => void saveClientEntitlements(false)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-bold text-white dark:text-[#0B1426] hover:opacity-90 disabled:opacity-50"
                    >
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>{lang === 'fr' ? 'Enregistrer les accès' : 'Save entitlements'}</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ── TAB 2: SUPERVISED TEAM (RBAC — ADMIN ONLY) ───────────────────── */}
      {tab === 'team' && isAdmin && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Utilisateurs supervisés & matrice d’autorisations' : 'Supervised Users & Permission Matrix'}
              </h3>
              <p className="text-xs text-[#64748B]">
                {lang === 'fr'
                  ? 'Accordez exactement les droits souhaités à chaque collaborateur placé sous votre supervision.'
                  : 'Grant granular module permissions to each supervised staff member.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowNewTeam((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3.5 py-2 text-xs font-bold text-[#0B1426]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{lang === 'fr' ? 'Ajouter un collaborateur' : 'Add team member'}</span>
            </button>
          </div>

          {showNewTeam && (
            <form onSubmit={handleCreateTeam} className="rounded-2xl border border-[#16B8A6]/40 bg-[#F0FDFA] dark:bg-[#072220] p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <input required value={ntName} onChange={(e) => setNtName(e.target.value)} placeholder={lang === 'fr' ? 'Nom complet' : 'Full name'} className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-[#14213D] dark:text-white" />
                <input required type="email" value={ntEmail} onChange={(e) => setNtEmail(e.target.value)} placeholder={lang === 'fr' ? 'Adresse Google du collaborateur' : 'Staff Google email'} className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-[#14213D] dark:text-white" />
                <input type="password" value={ntPassword} onChange={(e) => setNtPassword(e.target.value)} placeholder={lang === 'fr' ? 'Mot de passe (optionnel)' : 'Password (optional)'} className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-[#14213D] dark:text-white" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {STAFF_PERMISSION_META.map((perm) => {
                  const checked = ntPerms.includes(perm.id);
                  return (
                    <button
                      key={perm.id}
                      type="button"
                      onClick={() => setNtPerms((prev) => (checked ? prev.filter((p) => p !== perm.id) : [...prev, perm.id]))}
                      className={`text-left rounded-lg border p-2.5 text-xs flex items-start gap-2 ${
                        checked ? 'border-[#16B8A6] bg-white dark:bg-[#0B1426]' : 'border-[#E5EAF1] dark:border-white/10 opacity-75'
                      }`}
                    >
                      <span className={`mt-0.5 h-4 w-4 rounded flex items-center justify-center border ${checked ? 'bg-[#16B8A6] border-[#16B8A6] text-[#0B1426]' : 'border-[#CBD5E1]'}`}>
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <span>
                        <strong className="block text-[#14213D] dark:text-white">{perm.label[lang]}</strong>
                        <span className="text-[10px] text-[#64748B]">{perm.desc[lang]}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowNewTeam(false)} className="rounded-lg border border-[#E5EAF1] px-4 py-2 text-xs font-semibold text-[#64748B]">
                  {lang === 'fr' ? 'Annuler' : 'Cancel'}
                </button>
                <button type="submit" className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-bold text-white dark:text-[#0B1426]">
                  {lang === 'fr' ? 'Créer le compte supervisé' : 'Create staff account'}
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {staffMembers.length === 0 ? (
              <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-8 text-center text-xs text-[#64748B]">
                {lang === 'fr' ? 'Aucun utilisateur supervisé créé pour l’instant.' : 'No supervised staff members yet.'}
              </div>
            ) : (
              staffMembers.map((member) => (
                <div key={member.uid} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-sm font-bold text-[#14213D] dark:text-white">{member.displayName}</p>
                      <p className="text-xs text-[#64748B]">{member.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void updateStaffMember(member, { status: member.status === 'active' ? 'suspended' : 'active', unlock: true })}
                        className={`rounded-lg px-3 py-1 text-xs font-bold ${
                          member.status === 'active' ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-rose-500/15 text-rose-600'
                        }`}
                      >
                        {member.status === 'active' ? (lang === 'fr' ? 'Actif' : 'Active') : lang === 'fr' ? 'Suspendu' : 'Suspended'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void deleteUser(member)}
                        className="rounded-lg border border-rose-500/30 p-1.5 text-rose-500 hover:bg-rose-500/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {STAFF_PERMISSION_META.map((perm) => {
                      const has = member.permissions.includes(perm.id);
                      const nextPerms = has ? member.permissions.filter((p) => p !== perm.id) : [...member.permissions, perm.id];
                      return (
                        <button
                          key={perm.id}
                          type="button"
                          onClick={() => void updateStaffMember(member, { permissions: nextPerms })}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold border transition-colors ${
                            has
                              ? 'border-[#16B8A6] bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#2DD4BF]'
                              : 'border-[#E5EAF1] dark:border-white/15 text-[#64748B] hover:border-[#16B8A6]/50'
                          }`}
                        >
                          {has ? '✓ ' : '+ '}
                          {perm.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ── TAB 3: SECURITY & INTRUSION LOGS ─────────────────────────────── */}
      {tab === 'security' && canViewSecurity && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Journal de sécurité & détection d’intrusions' : 'Security & Intrusion Audit Log'}
              </h3>
              <p className="text-xs text-[#64748B]">
                {lang === 'fr'
                  ? 'Connexions, échecs, verrouillages automatiques (5 essais → 15 min) et accès refusés.'
                  : 'Sign-ins, failures, brute-force lockouts (5 attempts → 15 min), and blocked probes.'}
              </p>
            </div>
            <select
              value={eventFilter}
              onChange={(e) => setEventFilter(e.target.value)}
              className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-xs text-[#14213D] dark:text-white"
            >
              <option value="all">{lang === 'fr' ? 'Tous les événements' : 'All events'}</option>
              <option value="login_failed">login_failed</option>
              <option value="account_locked">account_locked</option>
              <option value="probe_blocked">probe_blocked</option>
              <option value="access_denied">access_denied</option>
              <option value="login_success">login_success</option>
              <option value="entitlements_updated">entitlements_updated</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[620px]">
              <thead className="border-b border-[#E5EAF1] dark:border-white/10 text-[10px] uppercase tracking-wider text-[#64748B]">
                <tr>
                  <th className="py-2 pr-3">{lang === 'fr' ? 'Date' : 'Time'}</th>
                  <th className="py-2 px-3">{lang === 'fr' ? 'Événement' : 'Event'}</th>
                  <th className="py-2 px-3">{lang === 'fr' ? 'Compte' : 'Actor / Target'}</th>
                  <th className="py-2 px-3">IP</th>
                  <th className="py-2 pl-3">{lang === 'fr' ? 'Détail' : 'Detail'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-white/10 font-mono-data">
                {filteredEvents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center font-sans text-[#64748B]">
                      {lang === 'fr' ? 'Aucun événement enregistré.' : 'No events recorded.'}
                    </td>
                  </tr>
                ) : (
                  filteredEvents.map((ev) => {
                    const danger = ev.type === 'account_locked' || ev.type === 'probe_blocked' || ev.type === 'access_denied' || ev.type === 'login_failed';
                    return (
                      <tr key={ev.id}>
                        <td className="py-2.5 pr-3 whitespace-nowrap text-[#64748B]">{new Date(ev.at).toLocaleString()}</td>
                        <td className="py-2.5 px-3">
                          <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${danger ? 'bg-rose-500/15 text-rose-600' : 'bg-[#16B8A6]/15 text-[#0E7A6E] dark:text-[#2DD4BF]'}`}>
                            {ev.type}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 text-[#14213D] dark:text-white">{ev.actorEmail || ev.targetEmail || '—'}</td>
                        <td className="py-2.5 px-3 text-[#64748B]">{ev.ip}</td>
                        <td className="py-2.5 pl-3 font-sans text-[#334155] dark:text-slate-300">{ev.detail}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── TAB 4: CRM MODULES ───────────────────────────────────────────── */}
      {tab === 'crm-modules' && (
        <CrmAdminModulesPanel onSaved={(msg) => onLog(msg, 'Plateforme')} />
      )}
    </div>
  );
}
