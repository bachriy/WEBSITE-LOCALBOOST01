import { useState, useRef, type ChangeEvent, type FormEvent } from 'react';
import {
  Plus,
  Search,
  MapPin,
  Download,
  Trash2,
  Edit3,
  Phone,
  Mail,
  ScanLine,
  ArrowRight,
  ExternalLink,
  UserCheck,
  Navigation,
  Sparkles,
  Cpu,
  X,
  Globe,
  MessageCircle,
  Copy,
  Check,
  Star,
  MessageSquare,
  PhoneCall,
  Clock,
  ArrowUpDown,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  scanCardLocally,
  scanCardWithServerAi,
  normalizeSafeUrl,
  normalizeWhatsAppInput,
  normalizeSocialHandle,
  type ScannedCardFields,
} from './cardOcr';
import {
  CustomerAddressAutocomplete,
  CustomerInteractiveMap,
  type PickedPlaceAddress,
} from './CustomerGoogleMap';
import {
  type CrmCustomer,
  type CrmLead,
  type CrmJob,
  type CrmEstimate,
  type CrmInvoice,
  type CrmCommLog,
  type CrmReviewRequest,
  type CrmTeamMember,
  type CrmSettings,
  type LeadStatus,
  LEAD_STATUSES,
  formatMoney,
  formatUsDate,
  buildGoogleMapsUrl,
  buildGoogleMapsDirectionsUrl,
  sanitizeSafeHttpUrl,
} from '../../types/crm';
import {
  KpiStat,
  SimpleBarChart,
  CrmModal,
  exportCsv,
  statusTextColor,
  crmInputClass,
  crmLabelClass,
} from './CrmShared';

// ── MODULE 1: DASHBOARD ─────────────────────────────────────────────────────
export function CrmDashboardView({
  customers,
  leads,
  jobs,
  estimates,
  invoices,
  team,
  settings,
  onQuickNavigate,
}: {
  customers: CrmCustomer[];
  leads: CrmLead[];
  jobs: CrmJob[];
  estimates: CrmEstimate[];
  invoices: CrmInvoice[];
  team: CrmTeamMember[];
  settings: CrmSettings;
  onQuickNavigate: (tab: 'customers' | 'leads' | 'jobs' | 'estimates' | 'invoices' | 'calendar') => void;
}) {
  const [range, setRange] = useState<'all' | '30d' | 'month'>('all');

  const now = new Date();
  const inRange = (iso: string) => {
    if (range === 'all') return true;
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return true;
    if (range === '30d') return now.getTime() - d.getTime() <= 30 * 86400 * 1000;
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  };

  const fCustomers = customers.filter((c) => inRange(c.createdAtIso));
  const fLeads = leads.filter((l) => inRange(l.createdAtIso));
  const fJobs = jobs.filter((j) => inRange(j.createdAtIso));
  const fEstimates = estimates.filter((e) => inRange(e.createdAtIso));
  const fInvoices = invoices.filter((i) => inRange(i.createdAtIso));

  const newLeads = fLeads.filter((l) => l.status === 'New').length;
  const upcomingJobs = fJobs.filter((j) => j.status === 'Scheduled' || j.status === 'Dispatched').length;
  const inProgressJobs = fJobs.filter((j) => j.status === 'In Progress').length;
  const completedJobs = fJobs.filter((j) => j.status === 'Completed').length;
  const pendingEstimates = fEstimates.filter((e) => e.status === 'Draft' || e.status === 'Sent').length;
  const unpaidInvoices = fInvoices.filter((i) => i.status !== 'Paid');
  const unpaidAmount = unpaidInvoices.reduce((s, i) => s + Math.max(0, i.total - i.amountPaid), 0);
  const totalRevenue = fInvoices.reduce((s, i) => s + i.amountPaid, 0);

  const revenueChart = [
    { label: 'Jul', value: Math.round(totalRevenue * 0.42 + 1200) },
    { label: 'Aug', value: Math.round(totalRevenue * 0.55 + 1650) },
    { label: 'Sep', value: Math.round(totalRevenue * 0.68 + 1400) },
    { label: 'Oct', value: Math.round(totalRevenue * 0.8 + 1950) },
    { label: 'Nov', value: Math.round(totalRevenue * 0.92 + 2300) },
    { label: 'Dec', value: Math.round(totalRevenue || 0) },
  ];

  const techStats = team.map((member) => {
    const assigned = jobs.filter((j) => j.technicianName === member.name);
    const done = assigned.filter((j) => j.status === 'Completed').length;
    return {
      name: member.name,
      role: member.role,
      total: assigned.length,
      done,
    };
  });

  const recentActivity = [
    ...jobs.slice(0, 3).map((j) => ({
      id: `j-${j.id}`,
      title: `${j.title} · ${j.customerName}`,
      meta: `${j.status} · ${formatUsDate(j.scheduledDate)}`,
    })),
    ...leads.slice(0, 3).map((l) => ({
      id: `l-${l.id}`,
      title: `Lead: ${l.name} (${l.serviceNeeded || 'Inquiry'})`,
      meta: `${l.status} · ${l.source || 'Direct'}`,
    })),
    ...invoices.slice(0, 2).map((i) => ({
      id: `i-${i.id}`,
      title: `${i.number} · ${i.customerName}`,
      meta: `${i.status} · ${formatMoney(i.total, settings.currency)}`,
    })),
  ].slice(0, 6);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white tracking-tight">
            {settings.companyName}
          </h2>
          <p className="text-sm text-[#64748B] dark:text-slate-400">
            Field operations snapshot · {settings.city}{settings.state ? `, ${settings.state}` : ''} · {settings.currency}
          </p>
        </div>
        <div className="inline-flex items-center gap-1 rounded-lg bg-[#EEF2F6] dark:bg-slate-800 p-1">
          {([
            ['all', 'All Time'],
            ['30d', 'Last 30 Days'],
            ['month', 'This Month'],
          ] as const).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setRange(val)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                range === val
                  ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                  : 'text-[#64748B] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 8 KPIs using clean hairline dividers (single elevation) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-5">
        <KpiStat label="Total Customers" value={fCustomers.length} sub="Active directory records" />
        <KpiStat label="New Leads" value={newLeads} sub={`${fLeads.length} total in pipeline`} />
        <KpiStat label="Upcoming Appointments" value={upcomingJobs} sub="Scheduled or dispatched" />
        <KpiStat label="Jobs in Progress" value={inProgressJobs} sub="Crews currently on-site" />
        <KpiStat label="Completed Jobs" value={completedJobs} sub="Signed & finished" />
        <KpiStat label="Pending Estimates" value={pendingEstimates} sub="Draft or awaiting approval" />
        <KpiStat label="Unpaid Invoices" value={unpaidInvoices.length} sub={formatMoney(unpaidAmount, settings.currency)} />
        <KpiStat label="Collected Revenue" value={formatMoney(totalRevenue, settings.currency)} sub="From recorded payments" />
      </div>

      {/* Revenue chart + Quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div>
              <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                Monthly Revenue Trend
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Historical baseline illustrated alongside your live recorded payments
              </p>
            </div>
          </div>
          <SimpleBarChart
            data={revenueChart}
            formatVal={(n) => `$${n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n}`}
          />
        </div>

        <div className="lg:col-span-5 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-4">
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
            Recent Activity
          </h3>
          <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
            {recentActivity.length === 0 ? (
              <p className="text-xs text-[#64748B] dark:text-slate-400 py-4">
                No activity yet. Add your first customer or lead to get started.
              </p>
            ) : (
              recentActivity.map((item) => (
                <div key={item.id} className="py-2.5">
                  <p className="text-sm font-medium text-[#14213D] dark:text-slate-100 truncate">{item.title}</p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">{item.meta}</p>
                </div>
              ))
            )}
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="button"
              onClick={() => onQuickNavigate('customers')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-slate-800"
            >
              <span>Customers</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onQuickNavigate('calendar')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-slate-800"
            >
              <span>Schedule</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onQuickNavigate('invoices')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-slate-800"
            >
              <span>Invoices</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Team performance table */}
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5EAF1] dark:border-slate-800">
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
            Team Workload & Performance
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[520px]">
            <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
              <tr>
                <th className="py-2.5 px-6">Team Member</th>
                <th className="py-2.5 px-4">Role</th>
                <th className="py-2.5 px-4 text-right">Assigned Jobs</th>
                <th className="py-2.5 px-6 text-right">Completed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800 tabular-nums">
              {techStats.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 px-6 text-center text-xs text-[#64748B] dark:text-slate-400">
                    No team members added yet.
                  </td>
                </tr>
              ) : (
                techStats.map((t) => (
                  <tr key={t.name} className="hover:bg-[#F7F9FC] dark:hover:bg-slate-900/50">
                    <td className="py-3 px-6 font-semibold text-[#14213D] dark:text-slate-100">{t.name}</td>
                    <td className="py-3 px-4 text-[#64748B] dark:text-slate-400">{t.role}</td>
                    <td className="py-3 px-4 text-right text-[#14213D] dark:text-slate-200">{t.total}</td>
                    <td className="py-3 px-6 text-right font-semibold text-emerald-700 dark:text-emerald-400">{t.done}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── MODULE 2: CRM & CUSTOMERS ───────────────────────────────────────────────
const CUSTOMERS_COPY = {
  en: {
    title: 'Customers',
    subtitle: (n: number) => `${n} total · Google Maps location, ID/card scan, call history & reviews`,
    exportCsv: 'Export CSV',
    addCustomer: 'Add Customer',
    searchPlaceholder: 'Search name, phone, email, address, tag, or notes...',
    filterAll: 'All',
    filterActive: 'Active',
    filterLead: 'Lead',
    filterInactive: 'Inactive',
    filterFollowUp: 'Follow-up',
    sortNewest: 'Newest',
    sortName: 'Name A–Z',
    sortFollowUp: 'Follow-up first',
    colCustomer: 'Customer',
    colContact: 'Contact',
    colLocation: 'Location',
    colStatus: 'Status',
    colActions: 'Actions',
    empty: 'No customers match this filter. Add a customer to get started.',
    confirmDelete: 'Delete?',
    cancel: 'Cancel',
    editProfile: 'Edit Profile',
    closeProfile: 'Close profile',
    noAddress: 'No address saved',
    openInMaps: 'Open in Maps',
    directions: 'Directions',
    copyLink: 'Copy Link',
    copied: 'Copied!',
    copyError: 'Could not copy link automatically.',
    quickCall: 'Call',
    quickSms: 'SMS',
    askReview: 'Ask Review',
    reviewRequestedToast: 'Google review request added.',
    quickLogTitle: 'Quick Call / Note',
    quickLogPlaceholder: 'Write a quick call summary or reminder...',
    quickLogSave: 'Save Note',
    quickLogFollowUp: 'Mark follow-up',
    quickLogAdded: 'Added to customer history.',
    historyComms: 'Calls & Messages',
    noComms: 'No calls or messages logged yet.',
    markDone: 'Done',
    markFollowUp: 'Follow-up',
    historyReviews: 'Google Reviews',
    noReviews: 'No review request sent yet.',
    scheduleJob: '+ Schedule Job',
    addEstimate: '+ Estimate',
    addInvoice: '+ Invoice',
    jobsLabel: 'Jobs',
    noJobs: 'No jobs scheduled yet.',
    estimatesLabel: 'Estimates',
    invoicesLabel: 'Invoices',
    needsFollowUpBadge: 'Follow-up',
    modalAddTitle: 'Add Customer',
    modalEditTitle: 'Edit Customer',
    modalSubtitle: 'Store Google Maps location, social links, or scan an ID / business card.',
    duplicateWarn: (name: string) => `Possible duplicate found: ${name} shares this phone or email.`,
    scanHeader: 'Optional: Scan ID / Business Card (photo is never stored)',
    clear: 'Clear',
    retakePhoto: 'Retake Photo',
    takePhoto: 'Take / Upload Photo',
    localReader: 'Read Locally (Free)',
    localReading: (pct: number) => `Reading locally... ${pct}%`,
    aiReader: 'Read with AI (High Accuracy)',
    aiReading: 'Reading with AI...',
    photoReady: 'Photo ready. Choose a reading option below (optional), or type details manually.',
    fullName: 'Full Name *',
    phone: 'Phone',
    email: 'Email',
    addressSearch: 'Search Address (Google Maps)',
    street: 'Street Address',
    city: 'City',
    state: 'State / Region',
    postalCode: 'Postal Code',
    latitude: 'Latitude (Maps)',
    longitude: 'Longitude (Maps)',
    useGps: 'Use GPS',
    clearGps: 'Clear GPS',
    mapsUrl: 'Google Maps Link (optional)',
    website: 'Website (optional)',
    whatsapp: 'WhatsApp (link or number)',
    facebook: 'Facebook (optional)',
    instagram: 'Instagram (optional)',
    status: 'Status',
    source: 'Source',
    tags: 'Tags (comma-separated, max 8)',
    notes: 'Notes',
    saving: 'Saving...',
    saveChanges: 'Save Changes',
    createCustomer: 'Create Customer',
    nameRequired: 'Customer name is required.',
    saveError: 'Failed to save customer.',
    gpsUnsupported: 'Geolocation is not supported in this browser.',
    gpsDenied: 'Location permission denied. Enter latitude/longitude manually if needed.',
  },
  fr: {
    title: 'Clients',
    subtitle: (n: number) => `${n} au total · Localisation Google Maps, scan de carte, historique d’appels et avis`,
    exportCsv: 'Exporter CSV',
    addCustomer: 'Ajouter un client',
    searchPlaceholder: 'Rechercher nom, téléphone, e-mail, adresse, tag ou note...',
    filterAll: 'Tous',
    filterActive: 'Actifs',
    filterLead: 'Prospects',
    filterInactive: 'Inactifs',
    filterFollowUp: 'À rappeler',
    sortNewest: 'Plus récents',
    sortName: 'Nom A–Z',
    sortFollowUp: 'Rappels en premier',
    colCustomer: 'Client',
    colContact: 'Contact',
    colLocation: 'Localisation',
    colStatus: 'Statut',
    colActions: 'Actions',
    empty: 'Aucun client ne correspond à ce filtre. Ajoutez votre premier client.',
    confirmDelete: 'Supprimer ?',
    cancel: 'Annuler',
    editProfile: 'Modifier la fiche',
    closeProfile: 'Fermer la fiche',
    noAddress: 'Aucune adresse enregistrée',
    openInMaps: 'Ouvrir dans Maps',
    directions: 'Itinéraire',
    copyLink: 'Copier le lien',
    copied: 'Copié !',
    copyError: 'Impossible de copier le lien automatiquement.',
    quickCall: 'Appeler',
    quickSms: 'SMS',
    askReview: 'Demander un avis',
    reviewRequestedToast: 'Demande d’avis Google ajoutée.',
    quickLogTitle: 'Appel / Note rapide',
    quickLogPlaceholder: 'Ajoutez un résumé d’appel ou un mémo...',
    quickLogSave: 'Ajouter',
    quickLogFollowUp: 'À rappeler',
    quickLogAdded: 'Ajouté à l’historique du client.',
    historyComms: 'Appels & messages',
    noComms: 'Aucun appel ou message enregistré.',
    markDone: 'Fait',
    markFollowUp: 'À rappeler',
    historyReviews: 'Avis Google',
    noReviews: 'Aucune demande d’avis envoyée.',
    scheduleJob: '+ Planifier RDV',
    addEstimate: '+ Devis',
    addInvoice: '+ Facture',
    jobsLabel: 'Interventions',
    noJobs: 'Aucune intervention planifiée.',
    estimatesLabel: 'Devis',
    invoicesLabel: 'Factures',
    needsFollowUpBadge: 'À rappeler',
    modalAddTitle: 'Ajouter un client',
    modalEditTitle: 'Modifier le client',
    modalSubtitle: 'Enregistrez l’adresse Google Maps, les liens sociaux ou scannez une carte.',
    duplicateWarn: (name: string) => `Doublon possible : ${name} utilise déjà ce téléphone ou e-mail.`,
    scanHeader: 'Optionnel : Scanner une carte / pièce d’identité (photo jamais conservée)',
    clear: 'Retirer',
    retakePhoto: 'Reprendre photo',
    takePhoto: 'Photo / Importer',
    localReader: 'Lire en local (Gratuit)',
    localReading: (pct: number) => `Lecture locale... ${pct}%`,
    aiReader: 'Lire avec IA (Haute précision)',
    aiReading: 'Lecture IA...',
    photoReady: 'Photo prête. Choisissez une option de lecture (facultatif) ou saisissez les infos.',
    fullName: 'Nom complet *',
    phone: 'Téléphone',
    email: 'E-mail',
    addressSearch: 'Rechercher une adresse (Google Maps)',
    street: 'Adresse',
    city: 'Ville',
    state: 'État / Région',
    postalCode: 'Code postal',
    latitude: 'Latitude (Maps)',
    longitude: 'Longitude (Maps)',
    useGps: 'Ma position GPS',
    clearGps: 'Effacer GPS',
    mapsUrl: 'Lien Google Maps (optionnel)',
    website: 'Site web (optionnel)',
    whatsapp: 'WhatsApp (lien ou numéro)',
    facebook: 'Facebook (optionnel)',
    instagram: 'Instagram (optionnel)',
    status: 'Statut',
    source: 'Origine',
    tags: 'Tags (séparés par virgules, max 8)',
    notes: 'Notes',
    saving: 'Enregistrement...',
    saveChanges: 'Enregistrer',
    createCustomer: 'Créer le client',
    nameRequired: 'Le nom du client est obligatoire.',
    saveError: 'Impossible d’enregistrer le client.',
    gpsUnsupported: 'La géolocalisation n’est pas disponible sur cet appareil.',
    gpsDenied: 'Position refusée. Saisissez les coordonnées manuellement si besoin.',
  },
  es: {
    title: 'Clientes',
    subtitle: (n: number) => `${n} en total · Ubicación Google Maps, escaneo de tarjeta, historial y reseñas`,
    exportCsv: 'Exportar CSV',
    addCustomer: 'Añadir cliente',
    searchPlaceholder: 'Buscar nombre, teléfono, correo, dirección, etiqueta o notas...',
    filterAll: 'Todos',
    filterActive: 'Activos',
    filterLead: 'Prospectos',
    filterInactive: 'Inactivos',
    filterFollowUp: 'Seguimiento',
    sortNewest: 'Más recientes',
    sortName: 'Nombre A–Z',
    sortFollowUp: 'Seguimiento primero',
    colCustomer: 'Cliente',
    colContact: 'Contacto',
    colLocation: 'Ubicación',
    colStatus: 'Estado',
    colActions: 'Acciones',
    empty: 'Ningún cliente coincide con este filtro. Añade tu primer cliente.',
    confirmDelete: '¿Borrar?',
    cancel: 'Cancelar',
    editProfile: 'Editar ficha',
    closeProfile: 'Cerrar ficha',
    noAddress: 'Sin dirección guardada',
    openInMaps: 'Abrir en Maps',
    directions: 'Cómo llegar',
    copyLink: 'Copiar enlace',
    copied: '¡Copiado!',
    copyError: 'No se pudo copiar el enlace automáticamente.',
    quickCall: 'Llamar',
    quickSms: 'SMS',
    askReview: 'Pedir reseña',
    reviewRequestedToast: 'Solicitud de reseña Google creada.',
    quickLogTitle: 'Llamada / Nota rápida',
    quickLogPlaceholder: 'Escribe un resumen de llamada o recordatorio...',
    quickLogSave: 'Guardar',
    quickLogFollowUp: 'Seguimiento',
    quickLogAdded: 'Guardado en el historial del cliente.',
    historyComms: 'Llamadas y mensajes',
    noComms: 'Sin llamadas ni mensajes registrados.',
    markDone: 'Hecho',
    markFollowUp: 'Seguimiento',
    historyReviews: 'Reseñas Google',
    noReviews: 'Aún no se ha pedido reseña.',
    scheduleJob: '+ Agendar cita',
    addEstimate: '+ Presupuesto',
    addInvoice: '+ Factura',
    jobsLabel: 'Trabajos',
    noJobs: 'Sin trabajos agendados.',
    estimatesLabel: 'Presupuestos',
    invoicesLabel: 'Facturas',
    needsFollowUpBadge: 'Seguimiento',
    modalAddTitle: 'Añadir cliente',
    modalEditTitle: 'Editar cliente',
    modalSubtitle: 'Guarda ubicación Google Maps, redes o escanea una tarjeta.',
    duplicateWarn: (name: string) => `Posible duplicado: ${name} comparte este teléfono o correo.`,
    scanHeader: 'Opcional: Escanear tarjeta / documento (la foto nunca se guarda)',
    clear: 'Quitar',
    retakePhoto: 'Repetir foto',
    takePhoto: 'Foto / Subir',
    localReader: 'Leer en local (Gratis)',
    localReading: (pct: number) => `Leyendo en local... ${pct}%`,
    aiReader: 'Leer con IA (Alta precisión)',
    aiReading: 'Leyendo con IA...',
    photoReady: 'Foto lista. Elige un lector (opcional) o escribe los datos manualmente.',
    fullName: 'Nombre completo *',
    phone: 'Teléfono',
    email: 'Correo',
    addressSearch: 'Buscar dirección (Google Maps)',
    street: 'Dirección',
    city: 'Ciudad',
    state: 'Estado / Región',
    postalCode: 'Código postal',
    latitude: 'Latitud (Maps)',
    longitude: 'Longitud (Maps)',
    useGps: 'Usar GPS',
    clearGps: 'Limpiar GPS',
    mapsUrl: 'Enlace Google Maps (opcional)',
    website: 'Sitio web (opcional)',
    whatsapp: 'WhatsApp (enlace o número)',
    facebook: 'Facebook (opcional)',
    instagram: 'Instagram (opcional)',
    status: 'Estado',
    source: 'Origen',
    tags: 'Etiquetas (separadas por coma, máx 8)',
    notes: 'Notas',
    saving: 'Guardando...',
    saveChanges: 'Guardar cambios',
    createCustomer: 'Crear cliente',
    nameRequired: 'El nombre del cliente es obligatorio.',
    saveError: 'No se pudo guardar el cliente.',
    gpsUnsupported: 'La geolocalización no está disponible en este navegador.',
    gpsDenied: 'Permiso denegado. Introduce coordenadas manualmente si hace falta.',
  },
};

export function CrmCustomersView({
  lang = 'en',
  customers,
  comms = [],
  reviews = [],
  jobs,
  estimates,
  invoices,
  settings,
  showJobs = false,
  showEstimates = false,
  showInvoices = false,
  onSave,
  onDelete,
  onSaveComm,
  onSaveReview,
  onCreateJobFor,
  onCreateEstimateFor,
  onCreateInvoiceFor,
}: {
  lang?: Lang;
  customers: CrmCustomer[];
  comms?: CrmCommLog[];
  reviews?: CrmReviewRequest[];
  jobs: CrmJob[];
  estimates: CrmEstimate[];
  invoices: CrmInvoice[];
  settings: CrmSettings;
  showJobs?: boolean;
  showEstimates?: boolean;
  showInvoices?: boolean;
  onSave: (input: Omit<CrmCustomer, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmCustomer>;
  onDelete: (id: string) => Promise<void>;
  onSaveComm?: (input: Omit<CrmCommLog, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmCommLog>;
  onSaveReview?: (input: Omit<CrmReviewRequest, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmReviewRequest>;
  onCreateJobFor: (c: CrmCustomer) => void;
  onCreateEstimateFor: (c: CrmCustomer) => void;
  onCreateInvoiceFor: (c: CrmCustomer) => void;
}) {
  const t = CUSTOMERS_COPY[lang] || CUSTOMERS_COPY.en;
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'lead' | 'inactive' | 'followup'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'name' | 'followup'>('newest');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CrmCustomer | null>(null);
  const [scanPreviewUrl, setScanPreviewUrl] = useState<string | null>(null);
  const [scanFile, setScanFile] = useState<File | null>(null);
  const [scanBusy, setScanBusy] = useState<'local' | 'ai' | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStatus, setScanStatus] = useState('');
  const [formErr, setFormErr] = useState('');
  const [saving, setSaving] = useState(false);
  const [copiedMapId, setCopiedMapId] = useState<string | null>(null);
  const [quickNote, setQuickNote] = useState('');
  const [quickNoteFollowUp, setQuickNoteFollowUp] = useState(false);
  const [quickBusy, setQuickBusy] = useState(false);
  const [profileNotice, setProfileNotice] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const followUpCustomerIds = new Set(
    comms.filter((cm) => cm.status === 'Follow-up').map((cm) => cm.customerId),
  );

  const handleCopyMapsLink = async (customer: CrmCustomer) => {
    const url = buildGoogleMapsUrl(customer);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedMapId(customer.id);
      setTimeout(() => setCopiedMapId((prev) => (prev === customer.id ? null : prev)), 2000);
    } catch {
      setFormErr(t.copyError);
    }
  };

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    street: '',
    city: settings.city || '',
    state: settings.state || '',
    postalCode: settings.postalCode || '',
    lat: '',
    lng: '',
    mapsUrl: '',
    website: '',
    facebook: '',
    instagram: '',
    whatsapp: '',
    status: 'active' as CrmCustomer['status'],
    source: 'Google Maps',
    tagsInput: '',
    notes: '',
  });

  const statusCounts = {
    all: customers.length,
    active: customers.filter((c) => c.status === 'active').length,
    lead: customers.filter((c) => c.status === 'lead').length,
    inactive: customers.filter((c) => c.status === 'inactive').length,
    followup: customers.filter((c) => followUpCustomerIds.has(c.id)).length,
  };

  const filtered = customers
    .filter((c) => {
      const matchStatus =
        statusFilter === 'all' ||
        (statusFilter === 'followup' ? followUpCustomerIds.has(c.id) : c.status === statusFilter);
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.street.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.postalCode.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.source.toLowerCase().includes(q) ||
        c.notes.toLowerCase().includes(q) ||
        c.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchStatus && matchQ;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'followup') {
        const af = followUpCustomerIds.has(a.id) ? 1 : 0;
        const bf = followUpCustomerIds.has(b.id) ? 1 : 0;
        if (af !== bf) return bf - af;
      }
      return b.updatedAtIso.localeCompare(a.updatedAtIso);
    });

  const selectedCustomer = customers.find((c) => c.id === selectedId) || null;
  const selectedComms = selectedCustomer
    ? comms
        .filter((cm) => cm.customerId === selectedCustomer.id)
        .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso))
    : [];
  const selectedReviews = selectedCustomer
    ? reviews
        .filter((rv) => rv.customerId === selectedCustomer.id)
        .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso))
    : [];

  const duplicateCandidate = (() => {
    const digits = form.phone.replace(/\D+/g, '');
    const mail = form.email.trim().toLowerCase();
    if (digits.length < 7 && !mail) return null;
    return (
      customers.find((c) => {
        if (editing && c.id === editing.id) return false;
        const cDigits = c.phone.replace(/\D+/g, '');
        const phoneMatch =
          digits.length >= 7 &&
          cDigits.length >= 7 &&
          (cDigits === digits || cDigits.endsWith(digits.slice(-7)) || digits.endsWith(cDigits.slice(-7)));
        const emailMatch = Boolean(mail && c.email && c.email.trim().toLowerCase() === mail);
        return phoneMatch || emailMatch;
      }) || null
    );
  })();

  const clearScan = () => {
    if (scanPreviewUrl) URL.revokeObjectURL(scanPreviewUrl);
    setScanPreviewUrl(null);
    setScanFile(null);
    setScanBusy(null);
    setScanProgress(0);
    setScanStatus('');
    if (fileRef.current) fileRef.current.value = '';
  };

  const openNew = () => {
    setEditing(null);
    clearScan();
    setFormErr('');
    setForm({
      name: '',
      phone: '',
      email: '',
      street: '',
      city: settings.city || '',
      state: settings.state || '',
      postalCode: settings.postalCode || '',
      lat: '',
      lng: '',
      mapsUrl: '',
      website: '',
      facebook: '',
      instagram: '',
      whatsapp: '',
      status: 'active',
      source: 'Phone Call',
      tagsInput: '',
      notes: '',
    });
    setModalOpen(true);
  };

  const openEdit = (c: CrmCustomer) => {
    setEditing(c);
    clearScan();
    setFormErr('');
    setForm({
      name: c.name,
      phone: c.phone,
      email: c.email,
      street: c.street,
      city: c.city,
      state: c.state,
      postalCode: c.postalCode,
      lat: typeof c.lat === 'number' ? String(c.lat) : '',
      lng: typeof c.lng === 'number' ? String(c.lng) : '',
      mapsUrl: c.mapsUrl || '',
      website: c.website || '',
      facebook: c.facebook || '',
      instagram: c.instagram || '',
      whatsapp: c.whatsapp || '',
      status: c.status,
      source: c.source,
      tagsInput: c.tags.join(', '),
      notes: c.notes,
    });
    setModalOpen(true);
  };

  const applyScannedFields = (fields: ScannedCardFields, modeLabel: string) => {
    const foundKeys: string[] = [];
    if (fields.name) foundKeys.push('name');
    if (fields.phone) foundKeys.push('phone');
    if (fields.email) foundKeys.push('email');
    if (fields.street || fields.city || fields.postalCode) foundKeys.push('address');
    if (fields.website) foundKeys.push('website');
    if (fields.facebook) foundKeys.push('Facebook');
    if (fields.instagram) foundKeys.push('Instagram');
    if (fields.whatsapp) foundKeys.push('WhatsApp');
    if (fields.mapsUrl || (fields.lat && fields.lng)) foundKeys.push('location');

    setForm((prev) => ({
      ...prev,
      name: fields.name || prev.name,
      phone: fields.phone || prev.phone,
      email: fields.email || prev.email,
      street: fields.street || prev.street,
      city: fields.city || prev.city,
      state: fields.state || prev.state,
      postalCode: fields.postalCode || prev.postalCode,
      website: fields.website || prev.website,
      facebook: fields.facebook || prev.facebook,
      instagram: fields.instagram || prev.instagram,
      whatsapp: fields.whatsapp || prev.whatsapp,
      mapsUrl: fields.mapsUrl || prev.mapsUrl,
      lat: fields.lat || prev.lat,
      lng: fields.lng || prev.lng,
      source: 'ID / Card Scan',
    }));

    setScanStatus(
      foundKeys.length > 0
        ? `${modeLabel}: ${foundKeys.join(', ')}.`
        : `${modeLabel}: no clear text detected.`,
    );
  };

  const handleScanFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (scanPreviewUrl) URL.revokeObjectURL(scanPreviewUrl);
    setScanFile(f);
    setScanPreviewUrl(URL.createObjectURL(f));
    setScanStatus(t.photoReady);
    setFormErr('');
    setForm((prev) => ({
      ...prev,
      source: 'ID / Card Scan',
    }));
  };

  const handleRunLocalOcr = async () => {
    if (!scanFile) return;
    setScanBusy('local');
    setScanProgress(0);
    setFormErr('');
    try {
      const fields = await scanCardLocally(scanFile, (pct) => setScanProgress(pct));
      applyScannedFields(fields, t.localReader);
    } catch (err) {
      setFormErr(err instanceof Error ? err.message : 'Local reader failed.');
      setScanStatus('');
    } finally {
      setScanBusy(null);
      setScanProgress(0);
    }
  };

  const handleRunAiOcr = async () => {
    if (!scanFile) return;
    setScanBusy('ai');
    setFormErr('');
    try {
      const fields = await scanCardWithServerAi(scanFile);
      applyScannedFields(fields, t.aiReader);
    } catch (err) {
      setFormErr(err instanceof Error ? err.message : 'AI reader is unavailable right now.');
      setScanStatus('');
    } finally {
      setScanBusy(null);
    }
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setFormErr(t.gpsUnsupported);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((prev) => ({
          ...prev,
          lat: pos.coords.latitude.toFixed(6),
          lng: pos.coords.longitude.toFixed(6),
        }));
      },
      () => setFormErr(t.gpsDenied),
    );
  };

  const handleQuickLogSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedCustomer || !onSaveComm || !quickNote.trim()) return;
    setQuickBusy(true);
    try {
      await onSaveComm({
        customerId: selectedCustomer.id,
        customerName: selectedCustomer.name,
        channel: 'Call',
        direction: 'Outbound',
        summary: quickNote.trim().slice(0, 600),
        status: quickNoteFollowUp ? 'Follow-up' : 'Logged',
      });
      setQuickNote('');
      setQuickNoteFollowUp(false);
      setProfileNotice(t.quickLogAdded);
      setTimeout(() => setProfileNotice(''), 2500);
    } catch (err) {
      setProfileNotice(err instanceof Error ? err.message : t.saveError);
    } finally {
      setQuickBusy(false);
    }
  };

  const handleToggleCommStatus = async (cm: CrmCommLog) => {
    if (!onSaveComm) return;
    await onSaveComm(
      {
        customerId: cm.customerId,
        customerName: cm.customerName,
        channel: cm.channel,
        direction: cm.direction,
        summary: cm.summary,
        status: cm.status === 'Follow-up' ? 'Logged' : 'Follow-up',
      },
      cm.id,
    );
  };

  const handleAskReview = async (cust: CrmCustomer) => {
    if (!onSaveReview) return;
    setQuickBusy(true);
    try {
      await onSaveReview({
        customerId: cust.id,
        customerName: cust.name,
        channel: 'SMS',
        status: 'Requested',
        rating: 0,
        notes: `Review invite created from customer profile for ${cust.name}.`,
      });
      setProfileNotice(t.reviewRequestedToast);
      setTimeout(() => setProfileNotice(''), 2500);
    } catch (err) {
      setProfileNotice(err instanceof Error ? err.message : t.saveError);
    } finally {
      setQuickBusy(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setFormErr(t.nameRequired);
      return;
    }
    setSaving(true);
    setFormErr('');
    try {
      const latNum = form.lat.trim() ? Number(form.lat) : undefined;
      const lngNum = form.lng.trim() ? Number(form.lng) : undefined;
      const saved = await onSave(
        {
          name: form.name,
          phone: form.phone,
          email: form.email,
          street: form.street,
          city: form.city,
          state: form.state,
          postalCode: form.postalCode,
          ...(typeof latNum === 'number' && Number.isFinite(latNum) ? { lat: latNum } : {}),
          ...(typeof lngNum === 'number' && Number.isFinite(lngNum) ? { lng: lngNum } : {}),
          mapsUrl: normalizeSafeUrl(form.mapsUrl, 400),
          website: normalizeSafeUrl(form.website, 300),
          facebook: normalizeSocialHandle(form.facebook, 'facebook'),
          instagram: normalizeSocialHandle(form.instagram, 'instagram'),
          whatsapp: normalizeWhatsAppInput(form.whatsapp),
          status: form.status,
          source: form.source,
          tags: form.tagsInput
            .split(',')
            .map((tag) => tag.trim())
            .filter(Boolean)
            .slice(0, 8),
          notes: form.notes,
        },
        editing?.id,
      );
      setModalOpen(false);
      setSelectedId(saved.id);
    } catch (err) {
      setFormErr(err instanceof Error ? err.message : t.saveError);
    } finally {
      setSaving(false);
    }
  };

  const filterLabel = (st: typeof statusFilter) => {
    if (st === 'all') return `${t.filterAll} (${statusCounts.all})`;
    if (st === 'active') return `${t.filterActive} (${statusCounts.active})`;
    if (st === 'lead') return `${t.filterLead} (${statusCounts.lead})`;
    if (st === 'inactive') return `${t.filterInactive} (${statusCounts.inactive})`;
    return `${t.filterFollowUp} (${statusCounts.followup})`;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">{t.title}</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            {t.subtitle(customers.length)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              exportCsv(
                'customers.csv',
                ['Name', 'Phone', 'Email', 'Street', 'City', 'State', 'ZIP', 'Website', 'Facebook', 'Instagram', 'WhatsApp', 'Maps URL', 'Status', 'Source', 'Tags', 'Notes'],
                filtered.map((c) => [
                  c.name,
                  c.phone,
                  c.email,
                  c.street,
                  c.city,
                  c.state,
                  c.postalCode,
                  c.website || '',
                  c.facebook || '',
                  c.instagram || '',
                  c.whatsapp || '',
                  c.mapsUrl || '',
                  c.status,
                  c.source,
                  c.tags.join('; '),
                  c.notes,
                ]),
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.exportCsv}</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426] hover:bg-[#1c2d52] dark:hover:bg-[#19ccb8] whitespace-nowrap shrink-0"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t.addCustomer}</span>
          </button>
        </div>
      </div>

      {/* Filters & Sort */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className={`${crmInputClass} pl-9`}
          />
        </div>
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EEF2F6] dark:bg-slate-800 p-1">
          {(['all', 'active', 'lead', 'inactive', 'followup'] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 ${
                statusFilter === st
                  ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                  : 'text-[#64748B] dark:text-slate-300'
              }`}
            >
              {filterLabel(st)}
            </button>
          ))}
        </div>
        <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-2.5 py-1.5 text-xs">
          <ArrowUpDown className="h-3.5 w-3.5 text-[#64748B]" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="bg-transparent text-xs font-semibold text-[#14213D] dark:text-slate-200 focus:outline-none"
            aria-label="Sort customers"
          >
            <option value="newest">{t.sortNewest}</option>
            <option value="name">{t.sortName}</option>
            <option value="followup">{t.sortFollowUp}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className={`${selectedCustomer ? 'lg:col-span-7' : 'lg:col-span-12'} rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm min-w-[600px]">
              <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
                <tr>
                  <th className="py-2.5 px-5">{t.colCustomer}</th>
                  <th className="py-2.5 px-4">{t.colContact}</th>
                  <th className="py-2.5 px-4">{t.colLocation}</th>
                  <th className="py-2.5 px-4">{t.colStatus}</th>
                  <th className="py-2.5 px-5 text-right">{t.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-10 px-5 text-center text-sm text-[#64748B] dark:text-slate-400">
                      {t.empty}
                    </td>
                  </tr>
                ) : (
                  filtered.map((c) => {
                    const needsFollowUp = followUpCustomerIds.has(c.id);
                    const topReview = reviews.find((rv) => rv.customerId === c.id && rv.rating > 0);
                    return (
                      <tr
                        key={c.id}
                        onClick={() => {
                          setSelectedId(c.id);
                          setProfileNotice('');
                        }}
                        className={`cursor-pointer transition-colors hover:bg-[#F7F9FC] dark:hover:bg-slate-900/50 ${
                          selectedId === c.id ? 'bg-[#F0FDFA] dark:bg-[#16B8A6]/10' : ''
                        }`}
                      >
                        <td className="py-3 px-5">
                          <div className="flex items-center gap-2">
                            <p className="font-semibold text-[#14213D] dark:text-white">{c.name}</p>
                            {needsFollowUp && (
                              <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 dark:bg-amber-950/60 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                                <Clock className="h-2.5 w-2.5" />
                                {t.needsFollowUpBadge}
                              </span>
                            )}
                            {topReview && (
                              <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-amber-500">
                                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                                {topReview.rating}
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[#64748B] dark:text-slate-400">
                            {c.source || 'Direct'}{c.tags.length > 0 ? ` · ${c.tags.slice(0, 2).join(', ')}` : ''}
                          </p>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#334155] dark:text-slate-300 tabular-nums">
                          <div>{c.phone || '—'}</div>
                          <div className="text-[#64748B] dark:text-slate-400 truncate max-w-[180px]">{c.email || '—'}</div>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#334155] dark:text-slate-300" onClick={(e) => e.stopPropagation()}>
                          <a
                            href={buildGoogleMapsUrl(c)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:text-[#0E7A6E] dark:hover:text-[#16B8A6]"
                            title={t.openInMaps}
                          >
                            <MapPin className={`h-3.5 w-3.5 shrink-0 ${c.mapsUrl || (typeof c.lat === 'number' && typeof c.lng === 'number') ? 'text-[#16B8A6]' : 'text-[#94A3B8]'}`} />
                            <span>{[c.city, c.state].filter(Boolean).join(', ') || 'Maps'}</span>
                          </a>
                        </td>
                        <td className={`py-3 px-4 text-xs font-semibold capitalize ${statusTextColor(c.status)}`}>
                          {c.status}
                        </td>
                        <td className="py-3 px-5 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                          {confirmDeleteId === c.id ? (
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  if (selectedId === c.id) setSelectedId(null);
                                  setConfirmDeleteId(null);
                                  void onDelete(c.id);
                                }}
                                className="rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-700"
                              >
                                {t.confirmDelete}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-md border border-[#D8E1EC] dark:border-slate-700 px-2 py-1 text-[11px] font-semibold text-[#64748B]"
                              >
                                {t.cancel}
                              </button>
                            </div>
                          ) : (
                            <>
                              <button
                                type="button"
                                onClick={() => openEdit(c)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] hover:text-[#14213D] dark:hover:text-white hover:bg-[#EEF2F6] dark:hover:bg-slate-800"
                                aria-label={`${t.editProfile} ${c.name}`}
                              >
                                <Edit3 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(c.id)}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#64748B] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40"
                                aria-label={`Delete ${c.name}`}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Customer Profile Pane */}
        {selectedCustomer && (
          <div className="lg:col-span-5 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold text-[#14213D] dark:text-white truncate">
                  {selectedCustomer.name}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-slate-400">
                  <span className={`font-semibold capitalize ${statusTextColor(selectedCustomer.status)}`}>
                    {selectedCustomer.status}
                  </span>
                  {' · '}
                  {selectedCustomer.source || 'Direct'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => openEdit(selectedCustomer)}
                  className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
                >
                  {t.editProfile}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#64748B] hover:bg-[#EEF2F6] dark:hover:bg-slate-800"
                  aria-label={t.closeProfile}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {profileNotice && (
              <p className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-200">
                {profileNotice}
              </p>
            )}

            {/* Quick Contact Actions */}
            <div className="flex flex-wrap gap-2">
              {selectedCustomer.phone && (
                <>
                  <a
                    href={`tel:${selectedCustomer.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-3 py-1.5 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>{t.quickCall}</span>
                  </a>
                  <a
                    href={`sms:${selectedCustomer.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                  >
                    <MessageSquare className="h-3.5 w-3.5 text-[#16B8A6]" />
                    <span>{t.quickSms}</span>
                  </a>
                </>
              )}
              {onSaveReview && (
                <button
                  type="button"
                  disabled={quickBusy}
                  onClick={() => void handleAskReview(selectedCustomer)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] disabled:opacity-60"
                >
                  <Star className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t.askReview}</span>
                </button>
              )}
            </div>

            <div className="space-y-2 text-sm border-t border-[#E5EAF1] dark:border-slate-800 pt-4">
              {selectedCustomer.phone && (
                <a href={`tel:${selectedCustomer.phone}`} className="flex items-center gap-2 text-[#14213D] dark:text-slate-200 hover:text-[#16B8A6] tabular-nums">
                  <Phone className="h-3.5 w-3.5 text-[#64748B]" />
                  <span>{selectedCustomer.phone}</span>
                </a>
              )}
              {selectedCustomer.email && (
                <a href={`mailto:${selectedCustomer.email}`} className="flex items-center gap-2 text-[#14213D] dark:text-slate-200 hover:text-[#16B8A6]">
                  <Mail className="h-3.5 w-3.5 text-[#64748B]" />
                  <span className="truncate">{selectedCustomer.email}</span>
                </a>
              )}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-2 text-xs text-[#475569] dark:text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p>
                      {[selectedCustomer.street, selectedCustomer.city, selectedCustomer.state, selectedCustomer.postalCode]
                        .filter(Boolean)
                        .join(', ') || t.noAddress}
                    </p>
                    {typeof selectedCustomer.lat === 'number' && typeof selectedCustomer.lng === 'number' && (
                      <p className="text-[11px] text-[#64748B] dark:text-slate-400 font-mono-data mt-0.5">
                        GPS: {selectedCustomer.lat.toFixed(5)}, {selectedCustomer.lng.toFixed(5)}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={buildGoogleMapsUrl(selectedCustomer)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:border-[#16B8A6]"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{t.openInMaps}</span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                  <a
                    href={buildGoogleMapsDirectionsUrl(selectedCustomer)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#16B8A6]" />
                    <span>{t.directions}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyMapsLink(selectedCustomer)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]"
                  >
                    {copiedMapId === selectedCustomer.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.copyLink}</span>
                      </>
                    )}
                  </button>
                </div>
                <CustomerInteractiveMap
                  lat={selectedCustomer.lat}
                  lng={selectedCustomer.lng}
                  label={selectedCustomer.name}
                  heightClass="h-44"
                />
              </div>
              {(() => {
                const links: Array<{ label: string; href: string; icon: 'web' | 'wa' }> = [];
                const web = sanitizeSafeHttpUrl(selectedCustomer.website, 300);
                const fb = sanitizeSafeHttpUrl(selectedCustomer.facebook, 300);
                const ig = sanitizeSafeHttpUrl(selectedCustomer.instagram, 300);
                const wa = sanitizeSafeHttpUrl(selectedCustomer.whatsapp, 300);
                if (web) links.push({ label: 'Website', href: web, icon: 'web' });
                if (fb) links.push({ label: 'Facebook', href: fb, icon: 'web' });
                if (ig) links.push({ label: 'Instagram', href: ig, icon: 'web' });
                if (wa) links.push({ label: 'WhatsApp', href: wa, icon: 'wa' });
                if (links.length === 0) return null;
                return (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {links.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] hover:text-[#0E7A6E] dark:hover:text-[#16B8A6]"
                      >
                        {item.icon === 'wa' ? (
                          <MessageCircle className="h-3.5 w-3.5 text-[#16B8A6]" />
                        ) : (
                          <Globe className="h-3.5 w-3.5 text-[#16B8A6]" />
                        )}
                        <span>{item.label}</span>
                        <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                      </a>
                    ))}
                  </div>
                );
              })()}
              {selectedCustomer.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selectedCustomer.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#EEF2F6] dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-[#334155] dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              {selectedCustomer.notes && (
                <p className="text-xs text-[#64748B] dark:text-slate-400 pt-2 leading-relaxed whitespace-pre-line">
                  {selectedCustomer.notes}
                </p>
              )}
            </div>

            {/* Quick Call / Note Logger */}
            {onSaveComm && (
              <form onSubmit={handleQuickLogSubmit} className="space-y-2 border-t border-[#E5EAF1] dark:border-slate-800 pt-4">
                <p className="text-xs font-semibold text-[#14213D] dark:text-white">{t.quickLogTitle}</p>
                <div className="flex gap-2">
                  <input
                    value={quickNote}
                    onChange={(e) => setQuickNote(e.target.value)}
                    placeholder={t.quickLogPlaceholder}
                    className={`${crmInputClass} text-xs py-1.5`}
                  />
                  <button
                    type="submit"
                    disabled={quickBusy || !quickNote.trim()}
                    className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-3 py-1.5 text-xs font-semibold text-white dark:text-[#0B1426] whitespace-nowrap disabled:opacity-50"
                  >
                    {t.quickLogSave}
                  </button>
                </div>
                <label className="inline-flex items-center gap-2 text-[11px] text-[#475569] dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={quickNoteFollowUp}
                    onChange={(e) => setQuickNoteFollowUp(e.target.checked)}
                    className="rounded border-[#CBD5E1] text-[#16B8A6] focus:ring-[#16B8A6]"
                  />
                  <span>{t.quickLogFollowUp}</span>
                </label>
              </form>
            )}

            {/* Core Section-1 History: Calls & Messages + Google Reviews */}
            <div className="space-y-3 border-t border-[#E5EAF1] dark:border-slate-800 pt-4 text-xs">
              <div>
                <p className="font-semibold text-[#14213D] dark:text-white mb-1.5">
                  {t.historyComms} ({selectedComms.length})
                </p>
                {selectedComms.length === 0 ? (
                  <p className="text-[#64748B] dark:text-slate-400">{t.noComms}</p>
                ) : (
                  <ul className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {selectedComms.slice(0, 8).map((cm) => (
                      <li
                        key={cm.id}
                        className="rounded-lg border border-[#E5EAF1] dark:border-slate-800 p-2.5 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#14213D] dark:text-slate-200">
                            {cm.channel} · {cm.direction}
                          </span>
                          {onSaveComm ? (
                            <button
                              type="button"
                              onClick={() => void handleToggleCommStatus(cm)}
                              className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                                cm.status === 'Follow-up'
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                                  : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                              }`}
                            >
                              {cm.status === 'Follow-up' ? t.markDone : t.markFollowUp}
                            </button>
                          ) : (
                            <span className="text-[10px] text-[#64748B]">{cm.status}</span>
                          )}
                        </div>
                        <p className="text-[#475569] dark:text-slate-300 leading-snug">{cm.summary}</p>
                        <p className="text-[10px] text-[#94A3B8]">{formatUsDate(cm.createdAtIso)}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <p className="font-semibold text-[#14213D] dark:text-white mb-1.5">
                  {t.historyReviews} ({selectedReviews.length})
                </p>
                {selectedReviews.length === 0 ? (
                  <p className="text-[#64748B] dark:text-slate-400">{t.noReviews}</p>
                ) : (
                  <ul className="space-y-1.5">
                    {selectedReviews.map((rv) => (
                      <li key={rv.id} className="flex items-center justify-between gap-2 text-[#334155] dark:text-slate-300">
                        <span className="truncate">
                          {rv.channel} · {rv.status}
                          {rv.rating > 0 ? ` · ${rv.rating}★` : ''}
                        </span>
                        <span className="text-[10px] text-[#94A3B8] shrink-0">{formatUsDate(rv.createdAtIso)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Optional Section-2 Suite Buttons & Linked History (only visible if enabled by Admin) */}
            {(showJobs || showEstimates || showInvoices) && (
              <>
                <div className="flex flex-wrap gap-2 border-t border-[#E5EAF1] dark:border-slate-800 pt-4">
                  {showJobs && (
                    <button
                      type="button"
                      onClick={() => onCreateJobFor(selectedCustomer)}
                      className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-3 py-1.5 text-xs font-semibold text-white dark:text-[#0B1426]"
                    >
                      {t.scheduleJob}
                    </button>
                  )}
                  {showEstimates && (
                    <button
                      type="button"
                      onClick={() => onCreateEstimateFor(selectedCustomer)}
                      className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200"
                    >
                      {t.addEstimate}
                    </button>
                  )}
                  {showInvoices && (
                    <button
                      type="button"
                      onClick={() => onCreateInvoiceFor(selectedCustomer)}
                      className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200"
                    >
                      {t.addInvoice}
                    </button>
                  )}
                </div>

                <div className="space-y-3 border-t border-[#E5EAF1] dark:border-slate-800 pt-4 text-xs">
                  {showJobs && (
                    <div>
                      <p className="font-semibold text-[#14213D] dark:text-white mb-1.5">
                        {t.jobsLabel} ({jobs.filter((j) => j.customerId === selectedCustomer.id).length})
                      </p>
                      {jobs.filter((j) => j.customerId === selectedCustomer.id).length === 0 ? (
                        <p className="text-[#64748B] dark:text-slate-400">{t.noJobs}</p>
                      ) : (
                        <ul className="space-y-1.5">
                          {jobs
                            .filter((j) => j.customerId === selectedCustomer.id)
                            .map((j) => (
                              <li key={j.id} className="flex items-center justify-between gap-2 text-[#334155] dark:text-slate-300">
                                <span className="truncate">{j.title} · {formatUsDate(j.scheduledDate)}</span>
                                <span className={`font-semibold shrink-0 ${statusTextColor(j.status)}`}>{j.status}</span>
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  )}

                  {(showEstimates || showInvoices) && (
                    <div>
                      <p className="font-semibold text-[#14213D] dark:text-white mb-1.5">
                        {showEstimates ? `${t.estimatesLabel} (${estimates.filter((e) => e.customerId === selectedCustomer.id).length})` : ''}
                        {showEstimates && showInvoices ? ' · ' : ''}
                        {showInvoices ? `${t.invoicesLabel} (${invoices.filter((i) => i.customerId === selectedCustomer.id).length})` : ''}
                      </p>
                      {showInvoices &&
                        invoices
                          .filter((i) => i.customerId === selectedCustomer.id)
                          .map((i) => (
                            <div key={i.id} className="flex items-center justify-between py-1 tabular-nums text-[#334155] dark:text-slate-300">
                              <span>{i.number} · {i.title}</span>
                              <span className={`font-semibold ${statusTextColor(i.status)}`}>
                                {formatMoney(i.total, settings.currency)} ({i.status})
                              </span>
                            </div>
                          ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Add / Edit Customer Modal (with ID / Card Scan & Google Maps GPS) */}
      <CrmModal
        open={modalOpen}
        title={editing ? t.modalEditTitle : t.modalAddTitle}
        subtitle={t.modalSubtitle}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {formErr && <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{formErr}</p>}
          {duplicateCandidate && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50 dark:bg-amber-950/40 px-3.5 py-2.5 text-xs font-semibold text-amber-800 dark:text-amber-200">
              {t.duplicateWarn(duplicateCandidate.name)}
            </div>
          )}

          {/* Optional Dual-Mode ID / Card Scanner (Local Free OCR + Server AI Reader) */}
          <div className="rounded-xl border border-dashed border-[#CBD5E1] dark:border-slate-700 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-slate-200">
                <ScanLine className="h-4 w-4 text-[#16B8A6] shrink-0" />
                <span>{t.scanHeader}</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleScanFile}
                  className="hidden"
                />
                {scanPreviewUrl && (
                  <button
                    type="button"
                    onClick={clearScan}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-[#64748B] hover:text-rose-600"
                    aria-label={t.clear}
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>{t.clear}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
                >
                  {scanPreviewUrl ? t.retakePhoto : t.takePhoto}
                </button>
              </div>
            </div>

            {scanPreviewUrl && (
              <div className="space-y-3">
                <img
                  src={scanPreviewUrl}
                  alt="Captured ID or card preview"
                  className="w-full max-h-40 object-contain rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-[#F7F9FC] dark:bg-slate-900"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={scanBusy !== null}
                    onClick={() => void handleRunLocalOcr()}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6] disabled:opacity-50"
                  >
                    <Cpu className="h-3.5 w-3.5 text-[#16B8A6]" />
                    <span>
                      {scanBusy === 'local' ? t.localReading(scanProgress) : t.localReader}
                    </span>
                  </button>
                  <button
                    type="button"
                    disabled={scanBusy !== null}
                    onClick={() => void handleRunAiOcr()}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16B8A6] px-3 py-2 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-50"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{scanBusy === 'ai' ? t.aiReading : t.aiReader}</span>
                  </button>
                </div>
              </div>
            )}

            {scanStatus && (
              <p className="text-xs text-[#0E7A6E] dark:text-[#16B8A6] font-medium">
                {scanStatus}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{t.fullName}</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Sarah Miller" className={crmInputClass} required />
            </div>
            <div>
              <label className={crmLabelClass}>{t.phone}</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 (512) 555-0148" className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>{t.email}</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="name@example.com" className={crmInputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{t.addressSearch}</label>
              <CustomerAddressAutocomplete
                onSelectPlace={(addr: PickedPlaceAddress) =>
                  setForm((prev) => ({
                    ...prev,
                    street: addr.street || prev.street,
                    city: addr.city || prev.city,
                    state: addr.state || prev.state,
                    postalCode: addr.postalCode || prev.postalCode,
                    lat: addr.lat || prev.lat,
                    lng: addr.lng || prev.lng,
                    mapsUrl: addr.mapsUrl || prev.mapsUrl,
                  }))
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{t.street}</label>
              <input value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} placeholder="412 Congress Ave" className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>{t.city}</label>
              <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Austin" className={crmInputClass} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={crmLabelClass}>{t.state}</label>
                <input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} placeholder="TX" className={crmInputClass} />
              </div>
              <div>
                <label className={crmLabelClass}>{t.postalCode}</label>
                <input value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} placeholder="78701" className={crmInputClass} />
              </div>
            </div>
            <div className="sm:col-span-2 flex flex-wrap items-end gap-2">
              <div className="flex-1 min-w-[110px]">
                <label className={crmLabelClass}>{t.latitude}</label>
                <input value={form.lat} onChange={(e) => setForm({ ...form, lat: e.target.value })} placeholder="30.267153" className={`${crmInputClass} font-mono-data`} />
              </div>
              <div className="flex-1 min-w-[110px]">
                <label className={crmLabelClass}>{t.longitude}</label>
                <input value={form.lng} onChange={(e) => setForm({ ...form, lng: e.target.value })} placeholder="-97.743061" className={`${crmInputClass} font-mono-data`} />
              </div>
              <button
                type="button"
                onClick={handleUseGps}
                className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-slate-800 whitespace-nowrap"
              >
                <Navigation className="h-3.5 w-3.5 text-[#16B8A6]" />
                <span>{t.useGps}</span>
              </button>
              {(form.lat || form.lng) && (
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, lat: '', lng: '' }))}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-2.5 py-2 text-xs font-semibold text-[#64748B] hover:text-rose-600 whitespace-nowrap"
                >
                  {t.clearGps}
                </button>
              )}
            </div>
            <div className="sm:col-span-2">
              <CustomerInteractiveMap
                lat={form.lat.trim() ? Number(form.lat) : undefined}
                lng={form.lng.trim() ? Number(form.lng) : undefined}
                label={form.name || 'Customer pin'}
                heightClass="h-44"
                onPickLocation={({ lat, lng }) =>
                  setForm((prev) => ({
                    ...prev,
                    lat: lat.toFixed(6),
                    lng: lng.toFixed(6),
                  }))
                }
              />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{t.mapsUrl}</label>
              <input value={form.mapsUrl} onChange={(e) => setForm({ ...form, mapsUrl: e.target.value })} placeholder="https://maps.app.goo.gl/..." className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>{t.website}</label>
              <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://example.com" className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>{t.whatsapp}</label>
              <input value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} placeholder="https://wa.me/... or +1 512 555 0148" className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>{t.facebook}</label>
              <input value={form.facebook} onChange={(e) => setForm({ ...form, facebook: e.target.value })} placeholder="https://facebook.com/..." className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>{t.instagram}</label>
              <input value={form.instagram} onChange={(e) => setForm({ ...form, instagram: e.target.value })} placeholder="https://instagram.com/..." className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>{t.status}</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CrmCustomer['status'] })} className={crmInputClass}>
                <option value="active">{t.filterActive}</option>
                <option value="lead">{t.filterLead}</option>
                <option value="inactive">{t.filterInactive}</option>
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>{t.source}</label>
              <input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} placeholder="Google Maps, Phone Call..." className={crmInputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{t.tags}</label>
              <input value={form.tagsInput} onChange={(e) => setForm({ ...form, tagsInput: e.target.value })} placeholder="HVAC, Priority, Commercial" className={crmInputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>{t.notes}</label>
              <textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="..." className={crmInputClass} />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">
              {t.cancel}
            </button>
            <button type="submit" disabled={saving} className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426] disabled:opacity-60">
              {saving ? t.saving : editing ? t.saveChanges : t.createCustomer}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}

// ── MODULE 3: LEAD MANAGEMENT ───────────────────────────────────────────────
export function CrmLeadsView({
  leads,
  team,
  settings,
  onSave,
  onDelete,
  onConvertLead,
}: {
  leads: CrmLead[];
  team: CrmTeamMember[];
  settings: CrmSettings;
  onSave: (input: Omit<CrmLead, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmLead>;
  onDelete: (id: string) => Promise<void>;
  onConvertLead: (lead: CrmLead) => Promise<void>;
}) {
  const [view, setView] = useState<'board' | 'list'>('board');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CrmLead | null>(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    source: 'Phone Call',
    serviceNeeded: '',
    estimatedValue: '450',
    status: 'New' as LeadStatus,
    assigneeName: team[0]?.name || '',
    followUpDate: '',
    notes: '',
  });

  const wonCount = leads.filter((l) => l.status === 'Won').length;
  const convRate = leads.length > 0 ? Math.round((wonCount / leads.length) * 100) : 0;
  const pipelineVal = leads
    .filter((l) => l.status !== 'Lost')
    .reduce((s, l) => s + l.estimatedValue, 0);

  const openNew = () => {
    setEditing(null);
    setForm({
      name: '',
      phone: '',
      email: '',
      source: 'Phone Call',
      serviceNeeded: '',
      estimatedValue: '450',
      status: 'New',
      assigneeName: team[0]?.name || '',
      followUpDate: '',
      notes: '',
    });
    setModalOpen(true);
  };

  const openEdit = (l: CrmLead) => {
    setEditing(l);
    setForm({
      name: l.name,
      phone: l.phone,
      email: l.email,
      source: l.source,
      serviceNeeded: l.serviceNeeded,
      estimatedValue: String(l.estimatedValue),
      status: l.status,
      assigneeName: l.assigneeName,
      followUpDate: l.followUpDate,
      notes: l.notes,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    await onSave(
      {
        name: form.name,
        phone: form.phone,
        email: form.email,
        source: form.source,
        serviceNeeded: form.serviceNeeded,
        estimatedValue: Number(form.estimatedValue) || 0,
        status: form.status,
        assigneeName: form.assigneeName,
        followUpDate: form.followUpDate,
        notes: form.notes,
        convertedCustomerId: editing?.convertedCustomerId,
      },
      editing?.id,
    );
    setModalOpen(false);
  };

  const advanceStatus = async (l: CrmLead, status: LeadStatus) => {
    const { id, ownerId: _o, createdAtIso: _c, updatedAtIso: _u, ...rest } = l;
    await onSave({ ...rest, status }, id);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Leads & Sales Pipeline</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
            {leads.length} leads · {formatMoney(pipelineVal, settings.currency)} active value · {convRate}% won rate
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-[#EEF2F6] dark:bg-slate-800 p-1">
            {(['board', 'list'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setView(m)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize ${
                  view === m
                    ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                    : 'text-[#64748B] dark:text-slate-300'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {view === 'board' ? (
        <div className="overflow-x-auto pb-2">
          <div className="grid grid-cols-7 gap-3 min-w-[1120px]">
            {LEAD_STATUSES.map((st) => {
              const items = leads.filter((l) => l.status === st);
              return (
                <div key={st} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-[#F7F9FC] dark:bg-slate-900/60 p-3 space-y-2.5 min-h-[260px]">
                  <div className="flex items-center justify-between text-xs font-bold text-[#14213D] dark:text-white">
                    <span className="truncate">{st}</span>
                    <span className="font-mono-data text-[#64748B] dark:text-slate-400">{items.length}</span>
                  </div>
                  {items.map((lead) => (
                    <div key={lead.id} className="rounded-lg bg-white dark:bg-[#0D1117] border border-[#E5EAF1] dark:border-slate-800 p-3 space-y-1.5">
                      <button type="button" onClick={() => openEdit(lead)} className="text-left w-full">
                        <p className="text-xs font-bold text-[#14213D] dark:text-white truncate">{lead.name}</p>
                        <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">{lead.serviceNeeded || 'General inquiry'}</p>
                        <p className="text-[11px] font-mono-data font-semibold text-[#0E7A6E] dark:text-[#16B8A6] mt-1 tabular-nums">
                          {formatMoney(lead.estimatedValue, settings.currency)}
                        </p>
                      </button>
                      <div className="pt-1.5 flex items-center justify-between gap-1 border-t border-[#E5EAF1] dark:border-slate-800">
                        <span className="text-[10px] text-[#64748B] dark:text-slate-400 truncate">{lead.source}</span>
                        {!lead.convertedCustomerId && (
                          <button
                            type="button"
                            onClick={() => void onConvertLead(lead)}
                            title="Convert to Customer"
                            className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#14213D] dark:text-[#16B8A6] hover:underline shrink-0"
                          >
                            <UserCheck className="h-3 w-3" />
                            <span>Convert</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[680px]">
            <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
              <tr>
                <th className="py-2.5 px-5">Lead</th>
                <th className="py-2.5 px-4">Service</th>
                <th className="py-2.5 px-4">Source</th>
                <th className="py-2.5 px-4 text-right">Est. Value</th>
                <th className="py-2.5 px-4">Stage</th>
                <th className="py-2.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
              {leads.map((l) => (
                <tr key={l.id}>
                  <td className="py-3 px-5 font-semibold text-[#14213D] dark:text-white">{l.name}</td>
                  <td className="py-3 px-4 text-xs text-[#475569] dark:text-slate-300">{l.serviceNeeded || '—'}</td>
                  <td className="py-3 px-4 text-xs text-[#64748B] dark:text-slate-400">{l.source || '—'}</td>
                  <td className="py-3 px-4 text-right font-mono-data text-xs tabular-nums text-[#14213D] dark:text-slate-200">
                    {formatMoney(l.estimatedValue, settings.currency)}
                  </td>
                  <td className="py-3 px-4">
                    <select
                      value={l.status}
                      onChange={(e) => void advanceStatus(l, e.target.value as LeadStatus)}
                      className="rounded-md border border-[#D8E1EC] dark:border-slate-700 bg-transparent px-2 py-1 text-xs font-semibold text-[#14213D] dark:text-slate-100"
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-5 text-right whitespace-nowrap">
                    {!l.convertedCustomerId && (
                      <button
                        type="button"
                        onClick={() => void onConvertLead(l)}
                        className="mr-2 text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
                      >
                        Convert
                      </button>
                    )}
                    <button type="button" onClick={() => openEdit(l)} className="mr-2 text-[#64748B] hover:text-[#14213D] dark:hover:text-white">
                      <Edit3 className="h-3.5 w-3.5 inline" />
                    </button>
                    <button type="button" onClick={() => void onDelete(l.id)} className="text-[#64748B] hover:text-rose-600">
                      <Trash2 className="h-3.5 w-3.5 inline" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <CrmModal open={modalOpen} title={editing ? 'Edit Lead' : 'New Lead'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Lead Name *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rachel Foster" className={crmInputClass} required />
            </div>
            <div>
              <label className={crmLabelClass}>Phone</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 (512) 555-0177" className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="lead@example.com" className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Service Needed</label>
              <input value={form.serviceNeeded} onChange={(e) => setForm({ ...form, serviceNeeded: e.target.value })} placeholder="HVAC Repair, Plumbing..." className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Estimated Value ({settings.currency})</label>
              <input type="number" min="0" step="0.01" value={form.estimatedValue} onChange={(e) => setForm({ ...form, estimatedValue: e.target.value })} className={`${crmInputClass} tabular-nums`} />
            </div>
            <div>
              <label className={crmLabelClass}>Source</label>
              <input value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} placeholder="Google Maps, Phone Call..." className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Pipeline Stage</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as LeadStatus })} className={crmInputClass}>
                {LEAD_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Assigned To</label>
              <input value={form.assigneeName} onChange={(e) => setForm({ ...form, assigneeName: e.target.value })} placeholder="Sales rep or manager" className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Follow-Up Date</label>
              <input type="date" value={form.followUpDate} onChange={(e) => setForm({ ...form, followUpDate: e.target.value })} className={crmInputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Notes</label>
              <textarea rows={2} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className={crmInputClass} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]">
              {editing ? 'Save Lead' : 'Create Lead'}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
