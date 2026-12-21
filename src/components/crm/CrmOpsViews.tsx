import { useState, type FormEvent } from 'react';
import {
  Plus,
  Calendar as CalendarIcon,
  Edit3,
  Trash2,
  CheckSquare,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import {
  type CrmCustomer,
  type CrmJob,
  type CrmTeamMember,
  type CrmSettings,
  type JobStatus,
  type TeamRole,
  JOB_STATUSES,
  TEAM_ROLES,
  ROLE_PERMISSIONS_MATRIX,
  formatMoney,
  formatUsDate,
  todayIsoDate,
} from '../../types/crm';
import {
  CrmModal,
  statusTextColor,
  crmInputClass,
  crmLabelClass,
} from './CrmShared';

// ── MODULE 4: SCHEDULING & CALENDAR ─────────────────────────────────────────
export function CrmCalendarView({
  jobs,
  team,
  onBookNew,
  onSelectJob,
}: {
  jobs: CrmJob[];
  team: CrmTeamMember[];
  onBookNew: (presetDate: string) => void;
  onSelectJob: (job: CrmJob) => void;
}) {
  const [mode, setMode] = useState<'day' | 'week' | 'month'>('week');
  const [techFilter, setTechFilter] = useState<string>('all');
  const [anchorDate, setAnchorDate] = useState<string>(todayIsoDate(0));

  const filteredJobs = jobs.filter((j) => techFilter === 'all' || j.technicianName === techFilter);

  const getWeekDates = (baseIso: string): string[] => {
    const base = new Date(`${baseIso}T12:00:00`);
    const day = base.getDay();
    const start = new Date(base);
    start.setDate(base.getDate() - day);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    });
  };

  const getMonthDates = (baseIso: string): string[] => {
    const base = new Date(`${baseIso}T12:00:00`);
    const y = base.getFullYear();
    const m = base.getMonth();
    const lastDay = new Date(y, m + 1, 0).getDate();
    return Array.from({ length: lastDay }, (_, i) => {
      const d = i + 1;
      return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    });
  };

  const weekDates = getWeekDates(anchorDate);
  const monthDates = getMonthDates(anchorDate);
  const dayJobs = filteredJobs
    .filter((j) => j.scheduledDate === anchorDate)
    .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Scheduling & Calendar</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Daily, weekly, and monthly crew schedule synced with Jobs
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={anchorDate}
            onChange={(e) => setAnchorDate(e.target.value)}
            className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#14213D] dark:text-slate-100"
          />
          <select
            value={techFilter}
            onChange={(e) => setTechFilter(e.target.value)}
            className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#14213D] dark:text-slate-100"
          >
            <option value="all">All Technicians</option>
            {team.map((t) => (
              <option key={t.id} value={t.name}>{t.name}</option>
            ))}
          </select>
          <div className="inline-flex rounded-lg bg-[#EEF2F6] dark:bg-slate-800 p-1">
            {(['day', 'week', 'month'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`px-3 py-1 rounded-md text-xs font-semibold capitalize ${
                  mode === m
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
            onClick={() => onBookNew(anchorDate)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Book Appointment</span>
          </button>
        </div>
      </div>

      {mode === 'day' && (
        <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-3">
          <p className="text-sm font-bold text-[#14213D] dark:text-white flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 text-[#16B8A6]" />
            <span>{formatUsDate(anchorDate)}</span>
          </p>
          {dayJobs.length === 0 ? (
            <p className="text-sm text-[#64748B] dark:text-slate-400 py-8 text-center">
              No appointments scheduled for {formatUsDate(anchorDate)}.
            </p>
          ) : (
            <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
              {dayJobs.map((j) => (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => onSelectJob(j)}
                  className="w-full py-3.5 flex flex-wrap items-center justify-between gap-3 text-left hover:bg-[#F7F9FC] dark:hover:bg-slate-900/50 px-2 rounded-lg"
                >
                  <div>
                    <p className="font-semibold text-sm text-[#14213D] dark:text-white">
                      {j.scheduledTime} · {j.title}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      {j.customerName} · {j.technicianName || 'Unassigned'} · {j.durationMins} min
                    </p>
                  </div>
                  <span className={`text-xs font-semibold ${statusTextColor(j.status)}`}>{j.status}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {mode === 'week' && (
        <div className="overflow-x-auto pb-2">
          <div className="grid grid-cols-7 gap-3 min-w-[980px]">
            {weekDates.map((iso) => {
              const items = filteredJobs.filter((j) => j.scheduledDate === iso);
              const dObj = new Date(`${iso}T12:00:00`);
              const label = dObj.toLocaleDateString('en-US', { weekday: 'short', month: 'numeric', day: 'numeric' });
              const isToday = iso === todayIsoDate(0);
              return (
                <div
                  key={iso}
                  className={`rounded-xl border p-3 min-h-[220px] space-y-2 ${
                    isToday
                      ? 'border-[#16B8A6] bg-[#F0FDFA]/50 dark:bg-[#16B8A6]/10'
                      : 'border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#14213D] dark:text-white">{label}</span>
                    <button
                      type="button"
                      onClick={() => onBookNew(iso)}
                      className="text-xs text-[#0E7A6E] dark:text-[#16B8A6] font-bold hover:underline"
                      title={`Book on ${label}`}
                    >
                      +
                    </button>
                  </div>
                  {items.map((j) => (
                    <button
                      key={j.id}
                      type="button"
                      onClick={() => onSelectJob(j)}
                      className="w-full text-left rounded-lg border border-[#E5EAF1] dark:border-slate-700 bg-[#F7F9FC] dark:bg-slate-900 p-2 hover:border-[#16B8A6]"
                    >
                      <p className="text-[11px] font-bold text-[#14213D] dark:text-white truncate">{j.scheduledTime} {j.title}</p>
                      <p className="text-[10px] text-[#64748B] dark:text-slate-400 truncate">{j.customerName}</p>
                      <p className={`text-[10px] font-semibold mt-0.5 ${statusTextColor(j.status)}`}>{j.status}</p>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {mode === 'month' && (
        <div className="overflow-x-auto pb-2">
          <div className="grid grid-cols-7 gap-2 min-w-[780px]">
            {monthDates.map((iso) => {
              const items = filteredJobs.filter((j) => j.scheduledDate === iso);
              const dayNum = Number(iso.split('-')[2]);
              return (
                <div
                  key={iso}
                  className="rounded-lg border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-2 min-h-[90px] space-y-1"
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono-data font-semibold text-[#475569] dark:text-slate-300">{dayNum}</span>
                    <button type="button" onClick={() => onBookNew(iso)} className="text-[#16B8A6] font-bold">+</button>
                  </div>
                  {items.slice(0, 2).map((j) => (
                    <button
                      key={j.id}
                      type="button"
                      onClick={() => onSelectJob(j)}
                      className="block w-full text-left truncate text-[10px] font-medium text-[#14213D] dark:text-slate-200 hover:text-[#16B8A6]"
                    >
                      {j.scheduledTime} {j.title}
                    </button>
                  ))}
                  {items.length > 2 && (
                    <p className="text-[10px] text-[#64748B] dark:text-slate-400">+{items.length - 2} more</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ── MODULE 5: JOB MANAGEMENT ────────────────────────────────────────────────
export function CrmJobsView({
  jobs,
  customers,
  team,
  settings,
  onSave,
  onDelete,
  initialModalJob,
  onClearInitialModal,
}: {
  jobs: CrmJob[];
  customers: CrmCustomer[];
  team: CrmTeamMember[];
  settings: CrmSettings;
  onSave: (input: Omit<CrmJob, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmJob>;
  onDelete: (id: string) => Promise<void>;
  initialModalJob?: { customerId?: string; customerName?: string; scheduledDate?: string; existing?: CrmJob } | null;
  onClearInitialModal?: () => void;
}) {
  const [statusFilter, setStatusFilter] = useState<'all' | JobStatus>('all');
  const [modalOpen, setModalOpen] = useState(Boolean(initialModalJob));
  const [editing, setEditing] = useState<CrmJob | null>(initialModalJob?.existing || null);
  const [formErr, setFormErr] = useState('');

  const defaultCustomer =
    customers.find((c) => c.id === initialModalJob?.customerId) || customers[0];

  const [form, setForm] = useState({
    customerId: initialModalJob?.existing?.customerId || defaultCustomer?.id || '',
    title: initialModalJob?.existing?.title || '',
    description: initialModalJob?.existing?.description || '',
    address:
      initialModalJob?.existing?.address ||
      (defaultCustomer ? `${defaultCustomer.street}, ${defaultCustomer.city}, ${defaultCustomer.state}` : ''),
    technicianName: initialModalJob?.existing?.technicianName || team[0]?.name || '',
    scheduledDate: initialModalJob?.existing?.scheduledDate || initialModalJob?.scheduledDate || todayIsoDate(0),
    scheduledTime: initialModalJob?.existing?.scheduledTime || '09:00',
    durationMins: String(initialModalJob?.existing?.durationMins || 90),
    status: (initialModalJob?.existing?.status || 'Scheduled') as JobStatus,
    laborCost: String(initialModalJob?.existing?.laborCost ?? 150),
    materialsCost: String(initialModalJob?.existing?.materialsCost ?? 0),
    notes: initialModalJob?.existing?.notes || '',
    signedBy: initialModalJob?.existing?.signedBy || '',
  });

  const filtered = jobs.filter((j) => statusFilter === 'all' || j.status === statusFilter);

  const openNew = () => {
    setEditing(null);
    setFormErr('');
    const c = customers[0];
    setForm({
      customerId: c?.id || '',
      title: '',
      description: '',
      address: c ? `${c.street}, ${c.city}, ${c.state}` : '',
      technicianName: team[0]?.name || '',
      scheduledDate: todayIsoDate(0),
      scheduledTime: '09:00',
      durationMins: '90',
      status: 'Scheduled',
      laborCost: '150',
      materialsCost: '0',
      notes: '',
      signedBy: '',
    });
    setModalOpen(true);
  };

  const openEdit = (j: CrmJob) => {
    setEditing(j);
    setFormErr('');
    setForm({
      customerId: j.customerId,
      title: j.title,
      description: j.description,
      address: j.address,
      technicianName: j.technicianName,
      scheduledDate: j.scheduledDate,
      scheduledTime: j.scheduledTime,
      durationMins: String(j.durationMins),
      status: j.status,
      laborCost: String(j.laborCost),
      materialsCost: String(j.materialsCost),
      notes: j.notes,
      signedBy: j.signedBy,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    onClearInitialModal?.();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === form.customerId);
    if (!cust) {
      setFormErr('Please create or select a customer first.');
      return;
    }
    if (!form.title.trim()) {
      setFormErr('Job title is required.');
      return;
    }
    await onSave(
      {
        customerId: cust.id,
        customerName: cust.name,
        title: form.title,
        description: form.description,
        address: form.address,
        technicianName: form.technicianName,
        scheduledDate: form.scheduledDate,
        scheduledTime: form.scheduledTime,
        durationMins: Number(form.durationMins) || 60,
        status: form.status,
        laborCost: Number(form.laborCost) || 0,
        materialsCost: Number(form.materialsCost) || 0,
        notes: form.notes,
        signedBy: form.signedBy,
      },
      editing?.id,
    );
    closeModal();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Field Service Jobs</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Track dispatch, labor & materials, job notes, and customer sign-off
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Create Job</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-1 rounded-lg bg-[#EEF2F6] dark:bg-slate-800 p-1 w-fit">
        {(['all', ...JOB_STATUSES] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap ${
              statusFilter === st
                ? 'bg-white dark:bg-[#0D1117] text-[#14213D] dark:text-white shadow-sm'
                : 'text-[#64748B] dark:text-slate-300'
            }`}
          >
            {st === 'all' ? 'All' : st}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[740px]">
          <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
            <tr>
              <th className="py-2.5 px-5">Job & Customer</th>
              <th className="py-2.5 px-4">Technician</th>
              <th className="py-2.5 px-4">Scheduled</th>
              <th className="py-2.5 px-4 text-right">Est. Cost</th>
              <th className="py-2.5 px-4">Status</th>
              <th className="py-2.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-center text-xs text-[#64748B] dark:text-slate-400">
                  No jobs found for this status.
                </td>
              </tr>
            ) : (
              filtered.map((j) => (
                <tr key={j.id} className="hover:bg-[#F7F9FC] dark:hover:bg-slate-900/50">
                  <td className="py-3 px-5">
                    <p className="font-semibold text-[#14213D] dark:text-white">{j.title}</p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400 flex items-center gap-1">
                      <span>{j.customerName}</span>
                      {j.address && (
                        <>
                          <span>·</span>
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span className="truncate max-w-[200px]">{j.address}</span>
                        </>
                      )}
                    </p>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#334155] dark:text-slate-300">{j.technicianName || 'Unassigned'}</td>
                  <td className="py-3 px-4 text-xs font-mono-data text-[#334155] dark:text-slate-300 tabular-nums">
                    {formatUsDate(j.scheduledDate)} · {j.scheduledTime}
                  </td>
                  <td className="py-3 px-4 text-right text-xs font-mono-data tabular-nums text-[#14213D] dark:text-slate-100">
                    {formatMoney(j.laborCost + j.materialsCost, settings.currency)}
                  </td>
                  <td className={`py-3 px-4 text-xs font-semibold ${statusTextColor(j.status)}`}>
                    {j.status}
                    {j.signedBy && <span className="block text-[10px] text-[#64748B] font-normal">Signed: {j.signedBy}</span>}
                  </td>
                  <td className="py-3 px-5 text-right whitespace-nowrap">
                    <button type="button" onClick={() => openEdit(j)} className="mr-2 text-[#64748B] hover:text-[#14213D] dark:hover:text-white">
                      <Edit3 className="h-3.5 w-3.5 inline" />
                    </button>
                    <button type="button" onClick={() => void onDelete(j.id)} className="text-[#64748B] hover:text-rose-600">
                      <Trash2 className="h-3.5 w-3.5 inline" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <CrmModal open={modalOpen} title={editing ? 'Edit Job' : 'Create Field Service Job'} onClose={closeModal}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {formErr && <p className="text-xs font-semibold text-rose-600">{formErr}</p>}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Customer *</label>
              <select
                value={form.customerId}
                disabled={Boolean(editing)}
                onChange={(e) => {
                  const c = customers.find((x) => x.id === e.target.value);
                  setForm({
                    ...form,
                    customerId: e.target.value,
                    address: c ? `${c.street}, ${c.city}, ${c.state} ${c.postalCode}` : form.address,
                  });
                }}
                className={crmInputClass}
                required
              >
                <option value="">Select a customer...</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>{c.name} ({c.city})</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Job Title *</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. AC Condenser Inspection" className={crmInputClass} required />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Service Address</label>
              <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Date</label>
              <input type="date" value={form.scheduledDate} onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })} className={crmInputClass} required />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={crmLabelClass}>Time</label>
                <input type="time" value={form.scheduledTime} onChange={(e) => setForm({ ...form, scheduledTime: e.target.value })} className={crmInputClass} />
              </div>
              <div>
                <label className={crmLabelClass}>Duration (m)</label>
                <input type="number" min="15" max="1440" value={form.durationMins} onChange={(e) => setForm({ ...form, durationMins: e.target.value })} className={crmInputClass} />
              </div>
            </div>
            <div>
              <label className={crmLabelClass}>Technician</label>
              <select value={form.technicianName} onChange={(e) => setForm({ ...form, technicianName: e.target.value })} className={crmInputClass}>
                <option value="">Unassigned</option>
                {team.map((t) => (
                  <option key={t.id} value={t.name}>{t.name} ({t.role})</option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as JobStatus })} className={crmInputClass}>
                {JOB_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Labor Cost ({settings.currency})</label>
              <input type="number" min="0" step="0.01" value={form.laborCost} onChange={(e) => setForm({ ...form, laborCost: e.target.value })} className={`${crmInputClass} tabular-nums`} />
            </div>
            <div>
              <label className={crmLabelClass}>Materials Cost ({settings.currency})</label>
              <input type="number" min="0" step="0.01" value={form.materialsCost} onChange={(e) => setForm({ ...form, materialsCost: e.target.value })} className={`${crmInputClass} tabular-nums`} />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Description & Checklist</label>
              <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Inspect unit, test pressure, clean work area..." className={crmInputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Customer Sign-Off Name (completion confirmation)</label>
              <input value={form.signedBy} onChange={(e) => setForm({ ...form, signedBy: e.target.value })} placeholder="Full name upon completion" className={crmInputClass} />
            </div>
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-[#64748B] flex items-center gap-1">
              <CheckSquare className="h-3.5 w-3.5 text-[#16B8A6]" />
              <span>Total: {formatMoney((Number(form.laborCost) || 0) + (Number(form.materialsCost) || 0), settings.currency)}</span>
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={closeModal} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
              <button type="submit" className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]">
                {editing ? 'Save Job' : 'Create Job'}
              </button>
            </div>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}

// ── MODULE 6: TEAM MANAGEMENT & RBAC ────────────────────────────────────────
export function CrmTeamView({
  team,
  jobs,
  onSave,
  onDelete,
}: {
  team: CrmTeamMember[];
  jobs: CrmJob[];
  onSave: (input: Omit<CrmTeamMember, 'id' | 'ownerId' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmTeamMember>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<CrmTeamMember | null>(null);
  const [form, setForm] = useState({
    name: '',
    role: 'Technician' as TeamRole,
    phone: '',
    email: '',
    specialty: '',
    status: 'active' as 'active' | 'off',
  });

  const openNew = () => {
    setEditing(null);
    setForm({ name: '', role: 'Technician', phone: '', email: '', specialty: '', status: 'active' });
    setModalOpen(true);
  };

  const openEdit = (m: CrmTeamMember) => {
    setEditing(m);
    setForm({
      name: m.name,
      role: m.role,
      phone: m.phone,
      email: m.email,
      specialty: m.specialty,
      status: m.status,
    });
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    await onSave(form, editing?.id);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Team & Roles</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Manage technicians, dispatchers, sales reps, and role-based permissions
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Team Member</span>
        </button>
      </div>

      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[640px]">
          <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
            <tr>
              <th className="py-2.5 px-5">Name</th>
              <th className="py-2.5 px-4">Role</th>
              <th className="py-2.5 px-4">Specialty</th>
              <th className="py-2.5 px-4">Contact</th>
              <th className="py-2.5 px-4 text-right">Jobs</th>
              <th className="py-2.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
            {team.map((m) => (
              <tr key={m.id}>
                <td className="py-3 px-5 font-semibold text-[#14213D] dark:text-white">
                  {m.name}
                  <span className={`ml-2 text-[11px] font-medium ${m.status === 'active' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-500'}`}>
                    · {m.status === 'active' ? 'Active' : 'Off duty'}
                  </span>
                </td>
                <td className="py-3 px-4 text-xs text-[#334155] dark:text-slate-300">{m.role}</td>
                <td className="py-3 px-4 text-xs text-[#64748B] dark:text-slate-400">{m.specialty || '—'}</td>
                <td className="py-3 px-4 text-xs text-[#64748B] dark:text-slate-400 tabular-nums">{m.phone || m.email || '—'}</td>
                <td className="py-3 px-4 text-right font-mono-data text-xs tabular-nums text-[#14213D] dark:text-slate-200">
                  {jobs.filter((j) => j.technicianName === m.name).length}
                </td>
                <td className="py-3 px-5 text-right whitespace-nowrap">
                  <button type="button" onClick={() => openEdit(m)} className="mr-2 text-[#64748B] hover:text-[#14213D] dark:hover:text-white">
                    <Edit3 className="h-3.5 w-3.5 inline" />
                  </button>
                  <button type="button" onClick={() => void onDelete(m.id)} className="text-[#64748B] hover:text-rose-600">
                    <Trash2 className="h-3.5 w-3.5 inline" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RBAC Permissions Matrix */}
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5EAF1] dark:border-slate-800 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#16B8A6]" />
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
            Role-Based Permissions Blueprint
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[640px]">
            <thead className="bg-[#F7F9FC] dark:bg-slate-900 font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
              <tr>
                <th className="py-2.5 px-6">Role</th>
                <th className="py-2.5 px-3">Customers</th>
                <th className="py-2.5 px-3">Leads</th>
                <th className="py-2.5 px-3">Schedule</th>
                <th className="py-2.5 px-3">Jobs</th>
                <th className="py-2.5 px-3">Billing</th>
                <th className="py-2.5 px-6">Settings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800 text-[#334155] dark:text-slate-300">
              {ROLE_PERMISSIONS_MATRIX.map((r) => (
                <tr key={r.role}>
                  <td className="py-2.5 px-6 font-semibold text-[#14213D] dark:text-white">{r.role}</td>
                  <td className="py-2.5 px-3">{r.customers}</td>
                  <td className="py-2.5 px-3">{r.leads}</td>
                  <td className="py-2.5 px-3">{r.schedule}</td>
                  <td className="py-2.5 px-3">{r.jobs}</td>
                  <td className="py-2.5 px-3">{r.billing}</td>
                  <td className="py-2.5 px-6">{r.settings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CrmModal open={modalOpen} title={editing ? 'Edit Team Member' : 'Add Team Member'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Full Name *</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Role</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as TeamRole })} className={crmInputClass}>
                {TEAM_ROLES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Availability</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as 'active' | 'off' })} className={crmInputClass}>
                <option value="active">Active</option>
                <option value="off">Off duty</option>
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Phone (US)</label>
              <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 (512) 555-0114" className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={crmInputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Specialty</label>
              <input value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} placeholder="HVAC, Plumbing, Electrical..." className={crmInputClass} />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]">
              {editing ? 'Save Member' : 'Add Member'}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}
