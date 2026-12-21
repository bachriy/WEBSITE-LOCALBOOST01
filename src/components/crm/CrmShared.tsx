import type { ReactNode } from 'react';
import { X } from 'lucide-react';

export function exportCsv(filename: string, headers: string[], rows: Array<Array<string | number>>) {
  const esc = (v: string | number) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function statusTextColor(status: string): string {
  switch (status) {
    case 'active':
    case 'Completed':
    case 'Approved':
    case 'Paid':
    case 'Won':
      return 'text-emerald-700 dark:text-emerald-400';
    case 'Overdue':
    case 'Cancelled':
    case 'Declined':
    case 'Lost':
      return 'text-rose-700 dark:text-rose-400';
    case 'In Progress':
    case 'Dispatched':
    case 'Estimate Sent':
    case 'Negotiation':
    case 'Sent':
      return 'text-amber-700 dark:text-amber-400';
    default:
      return 'text-slate-600 dark:text-slate-300';
  }
}

export function KpiStat({
  label,
  value,
  sub,
}: {
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <div className="border-t border-[#E5EAF1] dark:border-slate-800 pt-3.5 pb-1">
      <p className="text-xs font-medium text-[#64748B] dark:text-slate-400">{label}</p>
      <p className="mt-1 font-display text-2xl font-extrabold text-[#14213D] dark:text-white tabular-nums tracking-tight">
        {value}
      </p>
      {sub && <p className="mt-0.5 text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">{sub}</p>}
    </div>
  );
}

export function SimpleBarChart({
  data,
  formatVal,
  accentColor = '#16B8A6',
}: {
  data: Array<{ label: string; value: number }>;
  formatVal?: (n: number) => string;
  accentColor?: string;
}) {
  const maxVal = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[320px] h-48 flex items-end gap-3 pt-6 pb-2 border-b border-[#E5EAF1] dark:border-slate-800">
        {data.map((d) => {
          const pct = Math.max(4, Math.round((d.value / maxVal) * 100));
          return (
            <div key={d.label} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5 min-w-0">
              <span className="text-[10px] font-mono-data text-[#475569] dark:text-slate-300 tabular-nums truncate max-w-full">
                {formatVal ? formatVal(d.value) : d.value}
              </span>
              <div className="w-full flex-1 flex items-end">
                <div
                  className="w-full rounded-t-md transition-all duration-200"
                  style={{ height: `${pct}%`, backgroundColor: accentColor }}
                  title={`${d.label}: ${formatVal ? formatVal(d.value) : d.value}`}
                />
              </div>
              <span className="text-[11px] font-medium text-[#64748B] dark:text-slate-400 truncate max-w-full">
                {d.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CrmModal({
  open,
  title,
  subtitle,
  onClose,
  children,
  maxWidth = 'max-w-xl',
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`w-full ${maxWidth} max-h-[90vh] flex flex-col rounded-2xl border border-[#E5EAF1] dark:border-slate-700 bg-white dark:bg-[#0D1117] shadow-2xl overflow-hidden`}>
        <div className="px-6 py-4 border-b border-[#E5EAF1] dark:border-slate-800 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white truncate">{title}</h3>
            {subtitle && <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F7F9FC] dark:hover:bg-slate-800 hover:text-[#14213D] dark:hover:text-white shrink-0"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

export const crmInputClass =
  'w-full rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#111827] px-3 py-2 text-sm text-[#14213D] dark:text-slate-100 placeholder:text-[#94A3B8] focus:border-[#16B8A6] focus:outline-none';

export const crmLabelClass = 'block text-xs font-semibold text-[#334155] dark:text-slate-300 mb-1';
