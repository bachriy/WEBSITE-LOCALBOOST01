import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  FileText,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { Lang, RouteState } from '../types/site';
import { t } from '../data/translations';
import {
  PAYMENT_METHODS,
  SAMPLE_PREVIEW_INVOICES,
  US_LLC_ENTITY,
  formatUsd,
  loadBillingProfile,
  loadInvoiceRecords,
  saveBillingProfile,
  type BillingProfile,
  type PreviewInvoiceRecord,
} from '../data/billingData';
import { PaymentIconsStrip } from '../components/PaymentMethodIcons';

interface BillingPageProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
}

export function BillingPage({ lang, onNavigate }: BillingPageProps) {
  const [storedInvoices] = useState<PreviewInvoiceRecord[]>(() => loadInvoiceRecords());
  const showingSampleInvoices = storedInvoices.length === 0;
  const invoices = showingSampleInvoices ? SAMPLE_PREVIEW_INVOICES : storedInvoices;
  const [profile, setProfile] = useState<BillingProfile>(() => loadBillingProfile());
  const [savedNotice, setSavedNotice] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<PreviewInvoiceRecord | null>(null);

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    saveBillingProfile({
      ...profile,
      fullName: profile.fullName.trim().slice(0, 120),
      email: profile.email.trim().slice(0, 160),
      company: profile.company.trim().slice(0, 140),
      address: profile.address.trim().slice(0, 180),
      city: profile.city.trim().slice(0, 100),
      postalCode: profile.postalCode.trim().slice(0, 24),
      country: profile.country.trim().slice(0, 80) || 'United States',
      taxId: profile.taxId.trim().slice(0, 60),
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <div className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100 min-h-[80vh]">
      <section className="bg-[#070E1C] text-white border-b border-white/10 py-12">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono-data text-xs font-bold uppercase tracking-wider text-[#2DD4BF]">
              {lang === 'fr' ? 'Espace Facturation' : lang === 'es' ? 'Centro de facturación' : 'Billing Portal'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              {lang === 'fr' ? 'Facturation, moyens de paiement & factures' : lang === 'es' ? 'Facturación, métodos de pago y facturas' : 'Billing, payment gateways & invoices'}
            </h1>
            <p className="text-sm text-slate-300">
              {lang === 'fr'
                ? `Structure préparée pour ${US_LLC_ENTITY.legalName} (${t(US_LLC_ENTITY.jurisdiction, lang)}). Les connexions API live (Stripe, PayPal, Wise) seront configurées côté serveur.`
                : `Prepared for ${US_LLC_ENTITY.legalName} (${t(US_LLC_ENTITY.jurisdiction, lang)}). Live gateway credentials (Stripe, PayPal, Wise) stay strictly on the server.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'checkout' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-3 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors shrink-0"
          >
            <span>{lang === 'fr' ? 'Ouvrir le paiement' : lang === 'es' ? 'Abrir pago' : 'Open Checkout'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-12 space-y-8">
        {/* Top Row: Gateway Readiness + Billing Profile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* US LLC Gateways */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#0B1426] dark:text-white flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-[#16B8A6]" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Passerelles US LLC' : lang === 'es' ? 'Pasarelas US LLC' : 'US LLC Payment Gateways'}</span>
                </h2>
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                  {lang === 'fr'
                    ? 'Aucune clé secrète ne transite dans le navigateur.'
                    : 'No secret keys are entered or stored in the browser.'}
                </p>
              </div>
              <ShieldCheck className="h-5 w-5 text-[#16B8A6] shrink-0" aria-hidden="true" />
            </div>

            <div className="divide-y divide-[#E5EAF1] dark:divide-white/10">
              {PAYMENT_METHODS.map((m) => (
                <div key={m.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-[#0B1426] dark:text-white">{t(m.label, lang)}</p>
                    <p className="text-xs text-[#64748B] dark:text-slate-400">{m.currencies} · {t(m.timing, lang)}</p>
                  </div>
                  <span className="shrink-0 font-mono-data text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                    {lang === 'fr' ? 'Prêt (serveur)' : lang === 'es' ? 'Listo (servidor)' : 'Ready (server)'}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E5EAF1] dark:border-white/10">
              <PaymentIconsStrip />
            </div>
          </div>

          {/* Billing Profile Editor */}
          <form
            onSubmit={handleSaveProfile}
            className="lg:col-span-6 rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#0B1426] dark:text-white flex items-center gap-2">
                <Building2 className="h-5 w-5 text-[#16B8A6]" aria-hidden="true" />
                <span>{lang === 'fr' ? 'Profil de facturation' : lang === 'es' ? 'Perfil fiscal' : 'Billing Profile'}</span>
              </h2>
              {savedNotice && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {lang === 'fr' ? 'Enregistré' : lang === 'es' ? 'Guardado' : 'Saved'}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                <span>{lang === 'fr' ? 'Nom' : lang === 'es' ? 'Nombre' : 'Full name'}</span>
                <input
                  type="text"
                  maxLength={120}
                  value={profile.fullName}
                  onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                  className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3 py-2 text-sm text-[#0B1426] dark:text-white"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                <span>{lang === 'fr' ? 'E-mail' : 'Email'}</span>
                <input
                  type="email"
                  maxLength={160}
                  value={profile.email}
                  onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                  className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3 py-2 text-sm text-[#0B1426] dark:text-white"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                <span>{lang === 'fr' ? 'Société' : lang === 'es' ? 'Empresa' : 'Company'}</span>
                <input
                  type="text"
                  maxLength={140}
                  value={profile.company}
                  onChange={(e) => setProfile((p) => ({ ...p, company: e.target.value }))}
                  className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3 py-2 text-sm text-[#0B1426] dark:text-white"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                <span>{lang === 'fr' ? 'N° TVA / EIN' : 'VAT / EIN'}</span>
                <input
                  type="text"
                  maxLength={60}
                  value={profile.taxId}
                  onChange={(e) => setProfile((p) => ({ ...p, taxId: e.target.value }))}
                  className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3 py-2 text-sm text-[#0B1426] dark:text-white"
                />
              </label>
              <label className="block sm:col-span-2 space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                <span>{lang === 'fr' ? 'Adresse' : lang === 'es' ? 'Dirección' : 'Address'}</span>
                <input
                  type="text"
                  maxLength={180}
                  value={profile.address}
                  onChange={(e) => setProfile((p) => ({ ...p, address: e.target.value }))}
                  className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3 py-2 text-sm text-[#0B1426] dark:text-white"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                <span>{lang === 'fr' ? 'Ville' : lang === 'es' ? 'Ciudad' : 'City'}</span>
                <input
                  type="text"
                  maxLength={100}
                  value={profile.city}
                  onChange={(e) => setProfile((p) => ({ ...p, city: e.target.value }))}
                  className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3 py-2 text-sm text-[#0B1426] dark:text-white"
                />
              </label>
              <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                <span>{lang === 'fr' ? 'Pays' : lang === 'es' ? 'País' : 'Country'}</span>
                <input
                  type="text"
                  maxLength={80}
                  value={profile.country}
                  onChange={(e) => setProfile((p) => ({ ...p, country: e.target.value }))}
                  className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3 py-2 text-sm text-[#0B1426] dark:text-white"
                />
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#14213D] dark:bg-[#16B8A6] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#0B1426] hover:bg-[#1c2d52] dark:hover:bg-[#19ccb8] transition-colors"
            >
              <span>{lang === 'fr' ? 'Enregistrer les coordonnées' : lang === 'es' ? 'Guardar datos' : 'Save billing profile'}</span>
            </button>
          </form>
        </div>

        {/* Invoices Table */}
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E5EAF1] dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B1426] dark:text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#16B8A6]" aria-hidden="true" />
                <span>{lang === 'fr' ? 'Historique des factures (aperçu)' : lang === 'es' ? 'Historial de facturas' : 'Invoice history (preview)'}</span>
              </h2>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">
                {showingSampleInvoices
                  ? lang === 'fr'
                    ? `Exemples d’aperçu affichés (aucune facture réelle). Émises sous ${US_LLC_ENTITY.descriptor} dès activation.`
                    : lang === 'es'
                    ? `Ejemplos de vista previa (sin facturas reales). Emitidas bajo ${US_LLC_ENTITY.descriptor} al activar.`
                    : `Showing sample preview invoices (no live charges). Issued under ${US_LLC_ENTITY.descriptor} once live.`
                  : lang === 'fr'
                  ? `Émises sous le libellé ${US_LLC_ENTITY.descriptor} dès que les passerelles live sont actives.`
                  : `Issued under ${US_LLC_ENTITY.descriptor} once live payment gateways are connected.`}
              </p>
            </div>
          </div>

          {invoices.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm text-[#475569] dark:text-slate-300">
                {lang === 'fr'
                  ? 'Aucune facture d’aperçu enregistrée pour l’instant. Testez le parcours de paiement pour en générer une.'
                  : 'No preview invoices yet. Complete a test checkout flow to generate a printable preview invoice.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'checkout', planId: 'system-pro', billing: 'annual' })}
                className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-4 py-2 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8]"
              >
                <span>{lang === 'fr' ? 'Simuler une commande' : lang === 'es' ? 'Simular pedido' : 'Preview Checkout Flow'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#F7F9FC] dark:bg-black text-[#64748B] dark:text-slate-400 border-b border-[#E5EAF1] dark:border-white/10">
                  <tr>
                    <th className="px-6 py-3 font-semibold">{lang === 'fr' ? 'Facture' : 'Invoice'}</th>
                    <th className="px-6 py-3 font-semibold">{lang === 'fr' ? 'Formule' : 'Plan'}</th>
                    <th className="px-6 py-3 font-semibold">{lang === 'fr' ? 'Date' : 'Date'}</th>
                    <th className="px-6 py-3 font-semibold">{lang === 'fr' ? 'Montant' : 'Amount'}</th>
                    <th className="px-6 py-3 font-semibold text-right">{lang === 'fr' ? 'Action' : 'Action'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF1] dark:divide-white/10">
                  {invoices.map((inv) => (
                    <tr key={inv.invoiceNumber}>
                      <td className="px-6 py-4 font-mono-data font-semibold text-[#0B1426] dark:text-white">
                        {inv.invoiceNumber}
                      </td>
                      <td className="px-6 py-4 text-[#475569] dark:text-slate-300">{inv.planName}</td>
                      <td className="px-6 py-4 text-[#64748B] dark:text-slate-400 tabular-nums">
                        {new Date(inv.issuedAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'en-US')}
                      </td>
                      <td className="px-6 py-4 font-bold tabular-nums text-[#0B1426] dark:text-white">
                        {formatUsd(inv.amount, lang)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedInvoice(inv)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline"
                        >
                          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'fr' ? 'Voir / Imprimer' : 'View / Print'}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Printable Invoice Modal (safe JSX bindings, zero dangerouslySetInnerHTML) */}
      {selectedInvoice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedInvoice.invoiceNumber}
        >
          <div className="w-full max-w-lg rounded-2xl bg-white text-[#0B1426] p-7 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#E5EAF1] pb-4">
              <div>
                <p className="font-mono-data text-xs font-bold text-[#0E7A6E]">{US_LLC_ENTITY.legalName}</p>
                <h3 className="font-display text-2xl font-extrabold mt-0.5">{selectedInvoice.invoiceNumber}</h3>
                <p className="text-xs text-[#64748B]">
                  {lang === 'fr' ? 'Facture d’aperçu — aucun débit réel' : 'Preview invoice — no real charge'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="h-8 w-8 rounded-lg border border-[#E5EAF1] flex items-center justify-center text-[#475569] hover:text-[#0B1426] print:hidden"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="font-semibold text-[#64748B]">{lang === 'fr' ? 'Facturé à' : 'Billed to'}</p>
                <p className="font-bold mt-1">{selectedInvoice.customerName}</p>
                <p>{selectedInvoice.customerCompany}</p>
                <p>{selectedInvoice.customerEmail}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-[#64748B]">{lang === 'fr' ? 'Référence' : 'Order ref'}</p>
                <p className="font-mono-data font-bold mt-1">{selectedInvoice.orderRef}</p>
                <p className="mt-1">{new Date(selectedInvoice.issuedAt).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US')}</p>
              </div>
            </div>
            <div className="border-y border-[#E5EAF1] py-4 flex items-center justify-between text-sm">
              <span>{selectedInvoice.planName}</span>
              <span className="font-extrabold tabular-nums">{formatUsd(selectedInvoice.amount, lang)}</span>
            </div>
            <div className="flex justify-end gap-2 print:hidden">
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="rounded-xl border border-[#CBD5E1] px-4 py-2 text-xs font-semibold"
              >
                {lang === 'fr' ? 'Fermer' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#14213D] px-4 py-2 text-xs font-semibold text-white"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>{lang === 'fr' ? 'Imprimer / PDF' : 'Print / PDF'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
