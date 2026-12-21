import { useState, type FormEvent } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Printer,
  ArrowRight,
  Download,
  CheckCircle2,
  DollarSign,
} from 'lucide-react';
import {
  type CrmCustomer,
  type CrmEstimate,
  type CrmInvoice,
  type CrmJob,
  type CrmLead,
  type CrmTeamMember,
  type CrmSettings,
  type EstimateStatus,
  type InvoiceStatus,
  type CurrencyCode,
  ESTIMATE_STATUSES,
  INVOICE_STATUSES,
  formatMoney,
  formatUsDate,
  calcDocumentTotal,
  todayIsoDate,
} from '../../types/crm';
import {
  CrmModal,
  SimpleBarChart,
  KpiStat,
  exportCsv,
  statusTextColor,
  crmInputClass,
  crmLabelClass,
} from './CrmShared';

// ── MODULE 11: ESTIMATES & QUOTES ───────────────────────────────────────────
export function CrmEstimatesView({
  estimates,
  customers,
  settings,
  onSave,
  onDelete,
  onConvertToInvoice,
  onConvertToJob,
  initialCustomerId,
  onClearInitial,
}: {
  estimates: CrmEstimate[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  onSave: (input: Omit<CrmEstimate, 'id' | 'ownerId' | 'total' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmEstimate>;
  onDelete: (id: string) => Promise<void>;
  onConvertToInvoice: (est: CrmEstimate) => Promise<void>;
  onConvertToJob: (est: CrmEstimate) => void;
  initialCustomerId?: string | null;
  onClearInitial?: () => void;
}) {
  const [modalOpen, setModalOpen] = useState(Boolean(initialCustomerId));
  const [editing, setEditing] = useState<CrmEstimate | null>(null);
  const [form, setForm] = useState({
    customerId: initialCustomerId || customers[0]?.id || '',
    number: `EST-${Math.floor(1000 + Math.random() * 9000)}`,
    title: '',
    lineSummary: '',
    subtotal: '500',
    discount: '0',
    taxRate: String(settings.taxRate),
    status: 'Draft' as EstimateStatus,
    notes: '',
  });

  const liveTotal = calcDocumentTotal(Number(form.subtotal) || 0, Number(form.discount) || 0, Number(form.taxRate) || 0);

  const openNew = () => {
    setEditing(null);
    setForm({
      customerId: customers[0]?.id || '',
      number: `EST-${Math.floor(1000 + Math.random() * 9000)}`,
      title: '',
      lineSummary: '',
      subtotal: '500',
      discount: '0',
      taxRate: String(settings.taxRate),
      status: 'Draft',
      notes: '',
    });
    setModalOpen(true);
  };

  const openEdit = (est: CrmEstimate) => {
    setEditing(est);
    setForm({
      customerId: est.customerId,
      number: est.number,
      title: est.title,
      lineSummary: est.lineSummary,
      subtotal: String(est.subtotal),
      discount: String(est.discount),
      taxRate: String(est.taxRate),
      status: est.status,
      notes: est.notes,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    onClearInitial?.();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === form.customerId);
    if (!cust || !form.title.trim()) return;
    await onSave(
      {
        customerId: cust.id,
        customerName: cust.name,
        number: form.number,
        title: form.title,
        lineSummary: form.lineSummary,
        subtotal: Number(form.subtotal) || 0,
        discount: Number(form.discount) || 0,
        taxRate: Number(form.taxRate) || 0,
        status: form.status,
        notes: form.notes,
      },
      editing?.id,
    );
    closeModal();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Estimates & Quotes</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Build itemized quotes with discounts & taxes, then convert approved estimates to jobs or invoices
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / PDF</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Estimate</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[760px]">
          <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
            <tr>
              <th className="py-2.5 px-5">Estimate #</th>
              <th className="py-2.5 px-4">Customer & Scope</th>
              <th className="py-2.5 px-4 text-right">Total</th>
              <th className="py-2.5 px-4">Status</th>
              <th className="py-2.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
            {estimates.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-xs text-[#64748B]">No estimates yet.</td>
              </tr>
            ) : (
              estimates.map((est) => (
                <tr key={est.id}>
                  <td className="py-3 px-5 font-mono-data text-xs font-semibold text-[#14213D] dark:text-white">{est.number}</td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-[#14213D] dark:text-white">{est.title}</p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">{est.customerName}</p>
                  </td>
                  <td className="py-3 px-4 text-right font-mono-data text-xs font-semibold tabular-nums text-[#14213D] dark:text-slate-100">
                    {formatMoney(est.total, settings.currency)}
                  </td>
                  <td className={`py-3 px-4 text-xs font-semibold ${statusTextColor(est.status)}`}>{est.status}</td>
                  <td className="py-3 px-5 text-right whitespace-nowrap space-x-2">
                    <button
                      type="button"
                      onClick={() => void onConvertToInvoice(est)}
                      className="text-xs font-semibold text-[#0E7A6E] dark:text-[#16B8A6] hover:underline"
                    >
                      → Invoice
                    </button>
                    <button
                      type="button"
                      onClick={() => onConvertToJob(est)}
                      className="text-xs font-semibold text-[#14213D] dark:text-slate-200 hover:underline"
                    >
                      → Job
                    </button>
                    <button type="button" onClick={() => openEdit(est)} className="text-[#64748B] hover:text-[#14213D] dark:hover:text-white">
                      <Edit3 className="h-3.5 w-3.5 inline" />
                    </button>
                    <button type="button" onClick={() => void onDelete(est.id)} className="text-[#64748B] hover:text-rose-600">
                      <Trash2 className="h-3.5 w-3.5 inline" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <CrmModal open={modalOpen} title={editing ? 'Edit Estimate' : 'Create Estimate'} onClose={closeModal}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={crmLabelClass}>Customer *</label>
              <select value={form.customerId} disabled={Boolean(editing)} onChange={(e) => setForm({ ...form, customerId: e.target.value })} className={crmInputClass} required>
                <option value="">Select customer...</option>
                {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Estimate #</label>
              <input value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} className={`${crmInputClass} font-mono-data`} />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Title *</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Whole-Home Filtration Install" className={crmInputClass} required />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Services & Materials Summary</label>
              <textarea rows={2} value={form.lineSummary} onChange={(e) => setForm({ ...form, lineSummary: e.target.value })} placeholder="Unit + labor + warranty items..." className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Subtotal ({settings.currency})</label>
              <input type="number" min="0" step="0.01" value={form.subtotal} onChange={(e) => setForm({ ...form, subtotal: e.target.value })} className={`${crmInputClass} tabular-nums`} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={crmLabelClass}>Discount</label>
                <input type="number" min="0" step="0.01" value={form.discount} onChange={(e) => setForm({ ...form, discount: e.target.value })} className={`${crmInputClass} tabular-nums`} />
              </div>
              <div>
                <label className={crmLabelClass}>Tax (%)</label>
                <input type="number" min="0" max="50" step="0.01" value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: e.target.value })} className={`${crmInputClass} tabular-nums`} />
              </div>
            </div>
            <div>
              <label className={crmLabelClass}>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as EstimateStatus })} className={crmInputClass}>
                {ESTIMATE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex items-end">
              <p className="text-sm font-bold text-[#14213D] dark:text-white tabular-nums">
                Total: {formatMoney(liveTotal, settings.currency)}
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={closeModal} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]">
              {editing ? 'Save Estimate' : 'Create Estimate'}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}

// ── MODULE 12: INVOICES & PAYMENTS ──────────────────────────────────────────
export function CrmInvoicesView({
  invoices,
  customers,
  settings,
  onSave,
  onDelete,
  initialCustomerId,
  onClearInitial,
}: {
  invoices: CrmInvoice[];
  customers: CrmCustomer[];
  settings: CrmSettings;
  onSave: (input: Omit<CrmInvoice, 'id' | 'ownerId' | 'total' | 'createdAtIso' | 'updatedAtIso'>, existingId?: string) => Promise<CrmInvoice>;
  onDelete: (id: string) => Promise<void>;
  initialCustomerId?: string | null;
  onClearInitial?: () => void;
}) {
  const [modalOpen, setModalOpen] = useState(Boolean(initialCustomerId));
  const [editing, setEditing] = useState<CrmInvoice | null>(null);
  const [form, setForm] = useState({
    customerId: initialCustomerId || customers[0]?.id || '',
    number: `INV-${Math.floor(2000 + Math.random() * 7999)}`,
    title: '',
    lineSummary: '',
    subtotal: '350',
    discount: '0',
    taxRate: String(settings.taxRate),
    amountPaid: '0',
    status: 'Sent' as InvoiceStatus,
    dueDate: todayIsoDate(14),
    notes: '',
  });

  const liveTotal = calcDocumentTotal(Number(form.subtotal) || 0, Number(form.discount) || 0, Number(form.taxRate) || 0);
  const totalCollected = invoices.reduce((s, i) => s + i.amountPaid, 0);
  const totalOutstanding = invoices.reduce((s, i) => s + Math.max(0, i.total - i.amountPaid), 0);

  const openNew = () => {
    setEditing(null);
    setForm({
      customerId: customers[0]?.id || '',
      number: `INV-${Math.floor(2000 + Math.random() * 7999)}`,
      title: '',
      lineSummary: '',
      subtotal: '350',
      discount: '0',
      taxRate: String(settings.taxRate),
      amountPaid: '0',
      status: 'Sent',
      dueDate: todayIsoDate(14),
      notes: '',
    });
    setModalOpen(true);
  };

  const openEdit = (inv: CrmInvoice) => {
    setEditing(inv);
    setForm({
      customerId: inv.customerId,
      number: inv.number,
      title: inv.title,
      lineSummary: inv.lineSummary,
      subtotal: String(inv.subtotal),
      discount: String(inv.discount),
      taxRate: String(inv.taxRate),
      amountPaid: String(inv.amountPaid),
      status: inv.status,
      dueDate: inv.dueDate,
      notes: inv.notes,
    });
    setModalOpen(true);
  };

  const markPaid = async (inv: CrmInvoice) => {
    const { id, ownerId: _o, total, createdAtIso: _c, updatedAtIso: _u, ...rest } = inv;
    await onSave({ ...rest, amountPaid: total, status: 'Paid' }, id);
  };

  const closeModal = () => {
    setModalOpen(false);
    onClearInitial?.();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cust = customers.find((c) => c.id === form.customerId);
    if (!cust || !form.title.trim()) return;
    await onSave(
      {
        customerId: cust.id,
        customerName: cust.name,
        number: form.number,
        title: form.title,
        lineSummary: form.lineSummary,
        subtotal: Number(form.subtotal) || 0,
        discount: Number(form.discount) || 0,
        taxRate: Number(form.taxRate) || 0,
        amountPaid: Number(form.amountPaid) || 0,
        status: form.status,
        dueDate: form.dueDate,
        notes: form.notes,
      },
      editing?.id,
    );
    closeModal();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Invoices & Payments</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400 tabular-nums">
            Collected: {formatMoney(totalCollected, settings.currency)} · Balance Due: {formatMoney(totalOutstanding, settings.currency)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print / PDF</span>
          </button>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>New Invoice</span>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[780px]">
          <thead className="bg-[#F7F9FC] dark:bg-slate-900 text-xs font-semibold text-[#475569] dark:text-slate-300 border-b border-[#E5EAF1] dark:border-slate-800">
            <tr>
              <th className="py-2.5 px-5">Invoice #</th>
              <th className="py-2.5 px-4">Customer & Service</th>
              <th className="py-2.5 px-4">Due Date</th>
              <th className="py-2.5 px-4 text-right">Total</th>
              <th className="py-2.5 px-4 text-right">Paid</th>
              <th className="py-2.5 px-4">Status</th>
              <th className="py-2.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF1] dark:divide-slate-800 tabular-nums">
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="py-3 px-5 font-mono-data text-xs font-semibold text-[#14213D] dark:text-white">{inv.number}</td>
                <td className="py-3 px-4">
                  <p className="font-semibold text-[#14213D] dark:text-white">{inv.title}</p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">{inv.customerName}</p>
                </td>
                <td className="py-3 px-4 text-xs font-mono-data text-[#475569] dark:text-slate-300">{formatUsDate(inv.dueDate)}</td>
                <td className="py-3 px-4 text-right font-mono-data text-xs text-[#14213D] dark:text-slate-100">
                  {formatMoney(inv.total, settings.currency)}
                </td>
                <td className="py-3 px-4 text-right font-mono-data text-xs text-emerald-700 dark:text-emerald-400">
                  {formatMoney(inv.amountPaid, settings.currency)}
                </td>
                <td className={`py-3 px-4 text-xs font-semibold ${statusTextColor(inv.status)}`}>{inv.status}</td>
                <td className="py-3 px-5 text-right whitespace-nowrap space-x-2">
                  {inv.status !== 'Paid' && (
                    <button
                      type="button"
                      onClick={() => void markPaid(inv)}
                      className="inline-flex items-center gap-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      <DollarSign className="h-3 w-3" />
                      <span>Mark Paid</span>
                    </button>
                  )}
                  <button type="button" onClick={() => openEdit(inv)} className="text-[#64748B] hover:text-[#14213D] dark:hover:text-white">
                    <Edit3 className="h-3.5 w-3.5 inline" />
                  </button>
                  <button type="button" onClick={() => void onDelete(inv.id)} className="text-[#64748B] hover:text-rose-600">
                    <Trash2 className="h-3.5 w-3.5 inline" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <CrmModal open={modalOpen} title={editing ? 'Edit Invoice' : 'Create Invoice'} onClose={closeModal}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className={crmLabelClass}>Customer *</label>
              <select value={form.customerId} disabled={Boolean(editing)} onChange={(e) => setForm({ ...form, customerId: e.target.value })} className={crmInputClass} required>
                <option value="">Select customer...</option>
                {customers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className={crmLabelClass}>Invoice #</label>
              <input value={form.number} onChange={(e) => setForm({ ...form, number: e.target.value })} className={`${crmInputClass} font-mono-data`} />
            </div>
            <div className="sm:col-span-2">
              <label className={crmLabelClass}>Title *</label>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Subtotal ({settings.currency})</label>
              <input type="number" min="0" step="0.01" value={form.subtotal} onChange={(e) => setForm({ ...form, subtotal: e.target.value })} className={`${crmInputClass} tabular-nums`} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={crmLabelClass}>Discount</label>
                <input type="number" min="0" step="0.01" value={form.discount} onChange={(e) => setForm({ ...form, discount: e.target.value })} className={`${crmInputClass} tabular-nums`} />
              </div>
              <div>
                <label className={crmLabelClass}>Tax (%)</label>
                <input type="number" min="0" max="50" step="0.01" value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: e.target.value })} className={`${crmInputClass} tabular-nums`} />
              </div>
            </div>
            <div>
              <label className={crmLabelClass}>Amount Paid ({settings.currency})</label>
              <input type="number" min="0" step="0.01" value={form.amountPaid} onChange={(e) => setForm({ ...form, amountPaid: e.target.value })} className={`${crmInputClass} tabular-nums`} />
            </div>
            <div>
              <label className={crmLabelClass}>Due Date</label>
              <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} className={crmInputClass} />
            </div>
            <div>
              <label className={crmLabelClass}>Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as InvoiceStatus })} className={crmInputClass}>
                {INVOICE_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="flex items-end">
              <p className="text-sm font-bold text-[#14213D] dark:text-white tabular-nums">
                Total: {formatMoney(liveTotal, settings.currency)}
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={closeModal} className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300">Cancel</button>
            <button type="submit" className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-4 py-2 text-xs font-semibold text-white dark:text-[#0B1426]">
              {editing ? 'Save Invoice' : 'Create Invoice'}
            </button>
          </div>
        </form>
      </CrmModal>
    </div>
  );
}

// ── MODULE 18: REPORTS & ANALYTICS ──────────────────────────────────────────
export function CrmReportsView({
  customers,
  leads,
  jobs,
  estimates,
  invoices,
  team,
  settings,
}: {
  customers: CrmCustomer[];
  leads: CrmLead[];
  jobs: CrmJob[];
  estimates: CrmEstimate[];
  invoices: CrmInvoice[];
  team: CrmTeamMember[];
  settings: CrmSettings;
}) {
  const collected = invoices.reduce((s, i) => s + i.amountPaid, 0);
  const invoiced = invoices.reduce((s, i) => s + i.total, 0);
  const estApproved = estimates.filter((e) => e.status === 'Approved').length;
  const jobDone = jobs.filter((j) => j.status === 'Completed').length;
  const completionRate = jobs.length > 0 ? Math.round((jobDone / jobs.length) * 100) : 0;

  const jobsByStatus = ['New', 'Scheduled', 'Dispatched', 'In Progress', 'Completed'].map((st) => ({
    label: st,
    value: jobs.filter((j) => j.status === st).length,
  }));

  const leadsBySourceMap = new Map<string, number>();
  leads.forEach((l) => {
    const k = l.source || 'Direct';
    leadsBySourceMap.set(k, (leadsBySourceMap.get(k) || 0) + 1);
  });
  const leadsBySource = Array.from(leadsBySourceMap.entries()).map(([label, value]) => ({ label, value }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">Reports & Analytics</h2>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Live revenue, lead sources, job completion, and team summaries
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            exportCsv(
              'crm-summary-report.csv',
              ['Metric', 'Value'],
              [
                ['Customers', customers.length],
                ['Leads', leads.length],
                ['Jobs Total', jobs.length],
                ['Jobs Completed', jobDone],
                ['Completion Rate %', completionRate],
                ['Estimates Approved', estApproved],
                ['Total Invoiced', invoiced.toFixed(2)],
                ['Total Collected', collected.toFixed(2)],
                ['Team Members', team.length],
              ],
            )
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-200"
        >
          <Download className="h-3.5 w-3.5" />
          <span>Export Report CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiStat label="Total Invoiced" value={formatMoney(invoiced, settings.currency)} />
        <KpiStat label="Collected Revenue" value={formatMoney(collected, settings.currency)} />
        <KpiStat label="Job Completion Rate" value={`${completionRate}%`} sub={`${jobDone} of ${jobs.length} jobs`} />
        <KpiStat label="Approved Estimates" value={estApproved} sub={`${estimates.length} total quotes`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6">
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white mb-2">
            Jobs by Status
          </h3>
          <SimpleBarChart data={jobsByStatus} accentColor="#14213D" />
        </div>
        <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6">
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white mb-2">
            Leads by Source
          </h3>
          {leadsBySource.length > 0 ? (
            <SimpleBarChart data={leadsBySource} accentColor="#16B8A6" />
          ) : (
            <p className="text-xs text-[#64748B] py-12 text-center">Add leads to visualize source attribution.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ── SETTINGS, DEFAULT MODULES, SUBSCRIPTION TIERS & INTEGRATIONS ────────────
export function CrmSettingsView({
  settings,
  onSave,
}: {
  settings: CrmSettings;
  onSave: (next: Omit<CrmSettings, 'ownerId' | 'updatedAtIso'>) => Promise<void>;
}) {
  const [form, setForm] = useState({
    companyName: settings.companyName,
    phone: settings.phone,
    email: settings.email,
    address: settings.address,
    city: settings.city,
    state: settings.state,
    postalCode: settings.postalCode,
    timezone: settings.timezone,
    currency: settings.currency as CurrencyCode,
    taxRate: String(settings.taxRate),
    enabledModules: settings.enabledModules,
  });
  const [savedMsg, setSavedMsg] = useState(false);

  const INTEGRATIONS = [
    { name: 'Firebase Auth & Firestore', scope: 'Multi-device sync & tenant isolation', status: 'Live' },
    { name: 'Google Maps Deep Links & GPS', scope: 'Customer pins & field directions', status: 'Live' },
    { name: 'Free QR Codes & vCard Studio', scope: 'Unlimited PNG/SVG & contact cards', status: 'Live' },
    { name: 'Google Business Profile API', scope: 'Live review sync & replies (Phase 3)', status: 'Requires API setup' },
    { name: 'Twilio SMS & Voice AI', scope: 'Missed-call SMS & 24/7 AI receptionist (Phase 2/3)', status: 'Requires API setup' },
    { name: 'ElevenLabs / Voice Clone API', scope: 'Consent-gated owner voice cloning', status: 'Requires API setup' },
    { name: 'Meta Graph API (FB / IG)', scope: 'Unified Social DMs & post publishing', status: 'Requires API setup' },
    { name: 'Stripe Payments & Billing', scope: 'Online invoice payments & subscriptions (Phase 2)', status: 'Requires API setup' },
    { name: 'Server-Side OCR Vision API', scope: 'Automated ID / business card parsing (Phase 4)', status: 'Requires API setup' },
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    await onSave({
      ...form,
      taxRate: Number(form.taxRate) || 0,
    });
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-2xl font-bold text-[#14213D] dark:text-white">CRM Settings & Integrations</h2>
        <p className="text-xs text-[#64748B] dark:text-slate-400">
          US currency defaults, company profile, default-enabled modules, and external integration status
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <label className={crmLabelClass}>Company Name</label>
            <input value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className={crmInputClass} required />
          </div>
          <div>
            <label className={crmLabelClass}>Phone (US)</label>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={crmInputClass} />
          </div>
          <div>
            <label className={crmLabelClass}>Dispatch Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={crmInputClass} />
          </div>
          <div className="sm:col-span-2">
            <label className={crmLabelClass}>Street Address</label>
            <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className={crmInputClass} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City" className={crmInputClass} />
            <input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} placeholder="ST" className={crmInputClass} />
            <input value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} placeholder="ZIP" className={crmInputClass} />
          </div>
          <div>
            <label className={crmLabelClass}>Currency</label>
            <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value as CurrencyCode })} className={crmInputClass}>
              <option value="USD">USD ($)</option>
              <option value="CAD">CAD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
          <div>
            <label className={crmLabelClass}>Default Sales Tax (%)</label>
            <input type="number" min="0" max="50" step="0.01" value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: e.target.value })} className={`${crmInputClass} tabular-nums`} />
          </div>
          <div>
            <label className={crmLabelClass}>Time Zone</label>
            <select value={form.timezone} onChange={(e) => setForm({ ...form, timezone: e.target.value })} className={crmInputClass}>
              <option value="America/New_York">Eastern (ET)</option>
              <option value="America/Chicago">Central (CT)</option>
              <option value="America/Denver">Mountain (MT)</option>
              <option value="America/Los_Angeles">Pacific (PT)</option>
            </select>
          </div>
        </div>

        <div className="border-t border-[#E5EAF1] dark:border-slate-800 pt-5 space-y-1.5">
          <p className="text-xs font-bold text-[#14213D] dark:text-white">Active Workspace Modules</p>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            <strong>Section 1 (Core Google Maps Reviews &amp; Communications)</strong> is always active. Optional <strong>Section 2 (Field Service CRM Suite)</strong> modules — Dashboard, Leads, Calendar, Jobs, Dispatch, Team, Estimates, Invoices, Portal, Automations, Assistant, and Reports — are managed exclusively by your Administrator.
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
            {savedMsg && (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Settings saved</span>
              </>
            )}
          </span>
          <button type="submit" className="rounded-lg bg-[#14213D] dark:bg-[#16B8A6] px-5 py-2 text-xs font-semibold text-white dark:text-[#0B1426]">
            Save Settings
          </button>
        </div>
      </form>

      {/* Integrations Status Board */}
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5EAF1] dark:border-slate-800">
          <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
            Integrations & Rollout Status
          </h3>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            External services requiring API credentials are transparently marked below.
          </p>
        </div>
        <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
          {INTEGRATIONS.map((item) => (
            <div key={item.name} className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-2 text-sm">
              <div>
                <p className="font-semibold text-[#14213D] dark:text-white">{item.name}</p>
                <p className="text-xs text-[#64748B] dark:text-slate-400">{item.scope}</p>
              </div>
              <span className={`text-xs font-semibold ${item.status === 'Live' ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SaaS Subscription Architecture Limits (configurable, no hardcoded prices) */}
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#E5EAF1] dark:border-slate-800 flex items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
              Subscription Plan Architecture (Configurable Limits)
            </h3>
            <p className="text-xs text-[#64748B] dark:text-slate-400">
              Pricing is intentionally un-hardcoded and managed per admin agreement.
            </p>
          </div>
          <ArrowRight className="h-4 w-4 text-[#64748B]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5EAF1] dark:divide-slate-800 text-xs">
          {[
            { name: 'Starter', desc: 'Solo & independent field pros', limits: '1–2 users · 500 customers · Core CRM, Jobs & Free QR/vCard' },
            { name: 'Professional', desc: 'Growing multi-truck teams', limits: 'Up to 10 users · 5,000 customers · Calendar, Team RBAC & SMS (Phase 2)' },
            { name: 'Business', desc: 'Larger service organizations', limits: 'Unlimited users · Custom limits · AI Voice, Routes & Reports (Phase 3–4)' },
          ].map((p) => (
            <div key={p.name} className="p-5 space-y-1.5">
              <p className="font-display text-base font-bold text-[#14213D] dark:text-white">{p.name}</p>
              <p className="text-[#64748B] dark:text-slate-400">{p.desc}</p>
              <p className="pt-1 text-[#334155] dark:text-slate-300 leading-relaxed">{p.limits}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
