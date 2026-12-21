import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  getDocs,
  doc,
  setDoc,
  serverTimestamp,
  limit,
  query,
} from 'firebase/firestore';
import { ShieldCheck, Lock, CheckCircle2, RefreshCw } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { SECTION_2_SUITE_MODULES } from '../../types/crm';
import { crmInputClass, crmLabelClass } from './CrmShared';

interface TenantEntitlementRow {
  ownerId: string;
  displayName: string;
  role: string;
  suiteEnabled: boolean;
  enabledSuiteModules: string[];
}

export function CrmAdminModulesPanel({
  onSaved,
}: {
  onSaved?: (msg: string) => void;
}) {
  const { user, isAdmin } = useAuth();
  const [tenants, setTenants] = useState<TenantEntitlementRow[]>([]);
  const [selectedUid, setSelectedUid] = useState<string>('');
  const [manualUid, setManualUid] = useState('');
  const [suiteEnabled, setSuiteEnabled] = useState(false);
  const [modules, setModules] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadTenants = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    try {
      const [uSnap, eSnap] = await Promise.all([
        getDocs(query(collection(db, 'users'), limit(100))),
        getDocs(query(collection(db, 'crmEntitlements'), limit(100))),
      ]);
      const entMap = new Map<string, { suiteEnabled: boolean; enabledSuiteModules: string[] }>();
      eSnap.docs.forEach((d) => {
        const x = d.data();
        entMap.set(d.id, {
          suiteEnabled: Boolean(x.suiteEnabled),
          enabledSuiteModules: Array.isArray(x.enabledSuiteModules)
            ? x.enabledSuiteModules.map(String)
            : [],
        });
      });

      const rows: TenantEntitlementRow[] = uSnap.docs.map((d) => {
        const u = d.data();
        const ent = entMap.get(d.id);
        return {
          ownerId: d.id,
          displayName: String(u.displayName || d.id.slice(0, 10)),
          role: String(u.role || 'client'),
          suiteEnabled: ent ? ent.suiteEnabled : false,
          enabledSuiteModules: ent ? ent.enabledSuiteModules : [],
        };
      });

      // Include any entitlements whose user doc isn't listed yet
      entMap.forEach((ent, uid) => {
        if (!rows.some((r) => r.ownerId === uid)) {
          rows.push({
            ownerId: uid,
            displayName: uid.slice(0, 12),
            role: 'client',
            suiteEnabled: ent.suiteEnabled,
            enabledSuiteModules: ent.enabledSuiteModules,
          });
        }
      });

      setTenants(rows);
      if (rows.length > 0 && !selectedUid) {
        const first = rows[0];
        setSelectedUid(first.ownerId);
        setSuiteEnabled(first.suiteEnabled);
        setModules(first.enabledSuiteModules);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'crmEntitlements');
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin, selectedUid]);

  useEffect(() => {
    void loadTenants();
  }, [loadTenants]);

  if (!user || !isAdmin) {
    return (
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-8 text-center space-y-2">
        <Lock className="h-6 w-6 text-amber-500 mx-auto" />
        <h2 className="font-display text-lg font-bold text-[#14213D] dark:text-white">Administrator Access Only</h2>
        <p className="text-xs text-[#64748B] dark:text-slate-400">
          Section 2 Field Service CRM modules (Jobber / Housecall Pro / Sweep&Go suite) can only be enabled or disabled by an Administrator.
        </p>
      </div>
    );
  }

  const pickTenant = (row: TenantEntitlementRow) => {
    setSelectedUid(row.ownerId);
    setSuiteEnabled(row.suiteEnabled);
    setModules(row.enabledSuiteModules);
    setFeedback('');
  };

  const toggleMod = (id: string) => {
    setModules((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]));
  };

  const handleSave = async () => {
    const targetUid = (selectedUid || manualUid).trim();
    if (!targetUid) return;
    setSaving(true);
    setFeedback('');
    try {
      await setDoc(doc(db, 'crmEntitlements', targetUid), {
        ownerId: targetUid,
        suiteEnabled,
        enabledSuiteModules: suiteEnabled ? modules.slice(0, 20) : [],
        updatedAt: serverTimestamp(),
      });
      setTenants((prev) => {
        const exists = prev.some((r) => r.ownerId === targetUid);
        if (exists) {
          return prev.map((r) =>
            r.ownerId === targetUid
              ? { ...r, suiteEnabled, enabledSuiteModules: suiteEnabled ? modules : [] }
              : r,
          );
        }
        return [
          ...prev,
          { ownerId: targetUid, displayName: targetUid.slice(0, 12), role: 'client', suiteEnabled, enabledSuiteModules: suiteEnabled ? modules : [] },
        ];
      });
      setFeedback(`Updated Section 2 modules for ${targetUid}.`);
      onSaved?.(`Updated CRM modules for client ${targetUid.slice(0, 8)}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `crmEntitlements/${targetUid}`);
      setFeedback('Could not save entitlements. Check Admin permissions.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-lg font-bold text-[#14213D] dark:text-white flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#16B8A6]" />
            <span>Admin Control — Client CRM Modules (Section 2)</span>
          </h1>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Strictly separated from the client interface. Section 1 (Google Maps Reviews & Comms) is always active for all clients.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadTenants()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-2 text-xs font-semibold text-[#475569] dark:text-slate-300"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Clients</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-4 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Client Accounts</h2>
          <div className="divide-y divide-[#E5EAF1] dark:divide-slate-800">
            {tenants.length === 0 ? (
              <p className="text-xs text-[#64748B] py-4">No client records loaded yet.</p>
            ) : (
              tenants.map((t) => (
                <button
                  key={t.ownerId}
                  type="button"
                  onClick={() => pickTenant(t)}
                  className={`w-full text-left py-2.5 px-2 rounded-lg transition-colors ${
                    selectedUid === t.ownerId
                      ? 'bg-[#16B8A6]/15 text-[#14213D] dark:text-white'
                      : 'hover:bg-[#F7F9FC] dark:hover:bg-slate-800/60'
                  }`}
                >
                  <p className="text-xs font-bold truncate">{t.displayName}</p>
                  <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                    {t.role} · {t.suiteEnabled ? `${t.enabledSuiteModules.length} Suite modules ON` : 'Core Only'}
                  </p>
                </button>
              ))
            )}
          </div>
          <div className="pt-2 border-t border-[#E5EAF1] dark:border-slate-800">
            <label className={crmLabelClass}>Or target a Client UID</label>
            <input
              value={manualUid}
              onChange={(e) => {
                setManualUid(e.target.value);
                setSelectedUid('');
              }}
              placeholder="Paste Firebase UID..."
              className={`${crmInputClass} font-mono-data text-xs`}
            />
          </div>
        </div>

        <div className="lg:col-span-8 rounded-xl border border-[#E5EAF1] dark:border-slate-800 bg-white dark:bg-[#0D1117] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF1] dark:border-slate-800 pb-4">
            <div>
              <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                Section 2 — Field Service CRM Suite
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                Enable for clients who do NOT already use Jobber, Housecall Pro, or Sweep&Go
              </p>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#14213D] dark:text-white cursor-pointer">
              <input
                type="checkbox"
                checked={suiteEnabled}
                onChange={(e) => {
                  setSuiteEnabled(e.target.checked);
                  if (e.target.checked && modules.length === 0) {
                    setModules(SECTION_2_SUITE_MODULES.map((m) => m.id));
                  }
                }}
                className="h-4 w-4 accent-[#16B8A6]"
              />
              <span>{suiteEnabled ? 'Suite Enabled' : 'Core Only (Suite Off)'}</span>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SECTION_2_SUITE_MODULES.map((mod) => {
              const checked = suiteEnabled && modules.includes(mod.id);
              return (
                <label
                  key={mod.id}
                  className={`flex items-start gap-2.5 rounded-lg border p-3 cursor-pointer transition-colors ${
                    checked
                      ? 'border-[#16B8A6] bg-[#16B8A6]/10'
                      : 'border-[#E5EAF1] dark:border-slate-800'
                  } ${!suiteEnabled ? 'opacity-50 pointer-events-none' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleMod(mod.id)}
                    className="h-4 w-4 accent-[#16B8A6] mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#14213D] dark:text-white">{mod.label}</p>
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400">{mod.desc}</p>
                  </div>
                </label>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2">
              {suiteEnabled && (
                <button
                  type="button"
                  onClick={() => setModules(SECTION_2_SUITE_MODULES.map((m) => m.id))}
                  className="rounded-lg border border-[#D8E1EC] dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-slate-200"
                >
                  Enable All
                </button>
              )}
              <button
                type="button"
                disabled={saving || !(selectedUid || manualUid.trim())}
                onClick={() => void handleSave()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16B8A6] px-5 py-2 text-xs font-semibold text-[#0B1426] hover:bg-[#19ccb8] disabled:opacity-50"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{saving ? 'Saving...' : 'Save Client Access'}</span>
              </button>
            </div>
            {feedback && (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{feedback}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
