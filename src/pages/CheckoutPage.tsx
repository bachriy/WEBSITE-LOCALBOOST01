import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CreditCard,
  FileText,
  Info,
  Lock,
  Minus,
  Plus,
  Printer,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import type { Lang, RouteState } from '../types/site';
import { t } from '../data/translations';
import {
  PAYMENT_METHODS,
  US_LLC_ENTITY,
  createInvoiceNumber,
  createOrderRef,
  formatUsd,
  getCheckoutPlans,
  getCycleTotal,
  getLocationDiscountPct,
  loadBillingProfile,
  loadDraftOrder,
  resolvePromoDiscountPct,
  saveBillingProfile,
  saveDraftOrder,
  saveInvoiceRecord,
  type BillingCycleId,
  type BillingProfile,
  type PaymentMethodId,
  type PreviewOrderRecord,
} from '../data/billingData';
import {
  AmexBadge,
  ApplePayBadge,
  GooglePayBadge,
  MastercardBadge,
  PayPalBadge,
  PaymentIconsStrip,
  StripeBadge,
  VisaBadge,
  WiseBadge,
} from '../components/PaymentMethodIcons';

interface CheckoutPageProps {
  lang: Lang;
  initialPlanId?: string;
  initialBilling?: BillingCycleId;
  onNavigate: (r: RouteState) => void;
}

interface OrderStepPageProps {
  lang: Lang;
  orderRef?: string;
  onNavigate: (r: RouteState) => void;
}

function cycleLabel(cycle: BillingCycleId, lang: Lang): string {
  if (cycle === 'quarterly') return lang === 'fr' ? '3 mois' : lang === 'es' ? '3 meses' : 'Quarterly (3 mo)';
  if (cycle === 'annual') return lang === 'fr' ? 'Annuel (12 mois)' : lang === 'es' ? 'Anual (12 meses)' : 'Annual (12 mo)';
  if (cycle === 'buyout') return lang === 'fr' ? 'Achat unique' : lang === 'es' ? 'Compra única' : 'One-time buyout';
  return lang === 'fr' ? 'Mensuel' : lang === 'es' ? 'Mensual' : 'Monthly';
}

function MethodMiniIcons({ id }: { id: PaymentMethodId }) {
  if (id === 'stripe_card') {
    return (
      <div className="flex items-center gap-1">
        <VisaBadge />
        <MastercardBadge />
        <AmexBadge />
        <StripeBadge />
      </div>
    );
  }
  if (id === 'paypal') return <PayPalBadge />;
  if (id === 'google_pay') return <GooglePayBadge />;
  if (id === 'apple_pay') return <ApplePayBadge />;
  return <WiseBadge />;
}

function CheckoutProgress({ step, lang }: { step: 1 | 2 | 3; lang: Lang }) {
  const steps = [
    { num: 1 as const, label: lang === 'fr' ? 'Paiement & offre' : lang === 'es' ? 'Plan y pago' : 'Plan & Checkout' },
    { num: 2 as const, label: lang === 'fr' ? 'Confirmation' : lang === 'es' ? 'Confirmación' : 'Confirmation' },
    { num: 3 as const, label: lang === 'fr' ? 'Merci & reçu' : lang === 'es' ? 'Gracias y recibo' : 'Thank You' },
  ];
  return (
    <ol className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs font-semibold">
      {steps.map((s, i) => {
        const done = step > s.num;
        const active = step === s.num;
        return (
          <li key={s.num} className="flex items-center gap-2">
            <span
              className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                done || active
                  ? 'bg-[#16B8A6] text-[#0B1426]'
                  : 'bg-white/10 text-slate-400 border border-white/15'
              }`}
            >
              {done ? <Check className="h-3.5 w-3.5" /> : s.num}
            </span>
            <span className={active ? 'text-white' : done ? 'text-[#2DD4BF]' : 'text-slate-400'}>
              {s.label}
            </span>
            {i < steps.length - 1 && <span className="h-px w-6 bg-white/15 hidden sm:inline-block" />}
          </li>
        );
      })}
    </ol>
  );
}

export function CheckoutPage({ lang, initialPlanId, initialBilling, onNavigate }: CheckoutPageProps) {
  const plans = useMemo(() => getCheckoutPlans(), []);
  const defaultPlan = plans.find((p) => p.id === initialPlanId) ?? plans[0];

  const [selectedPlanId, setSelectedPlanId] = useState(defaultPlan.id);
  const activePlan = plans.find((p) => p.id === selectedPlanId) ?? plans[0];

  const availableCycles: BillingCycleId[] = useMemo(() => {
    const list: BillingCycleId[] = ['monthly'];
    if (activePlan.quarterly) list.push('quarterly');
    if (activePlan.annual) list.push('annual');
    if (activePlan.buyout) list.push('buyout');
    return list;
  }, [activePlan]);

  const [billingCycle, setBillingCycle] = useState<BillingCycleId>(() => {
    if (initialBilling && availableCycles.includes(initialBilling)) return initialBilling;
    if (activePlan.annual) return 'annual';
    return 'monthly';
  });
  const effectiveCycle = availableCycles.includes(billingCycle) ? billingCycle : availableCycles[0];

  const [locations, setLocations] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('stripe_card');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoMsg, setPromoMsg] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [profile, setProfile] = useState<BillingProfile>(() => loadBillingProfile());

  const unitPrice = getCycleTotal(activePlan, effectiveCycle);
  const qty = activePlan.supportsLocations ? locations : 1;
  const locationDiscountPct = activePlan.supportsLocations ? getLocationDiscountPct(qty) : 0;
  const subtotalBeforeDiscount = unitPrice * qty;
  const locationDiscountAmount = Math.round(subtotalBeforeDiscount * (locationDiscountPct / 100));
  const afterLocationTotal = subtotalBeforeDiscount - locationDiscountAmount;
  const promoPct = resolvePromoDiscountPct(appliedPromo);
  const promoDiscountAmount = Math.round(afterLocationTotal * (promoPct / 100));
  const totalDue = Math.max(0, afterLocationTotal - promoDiscountAmount);

  const handleApplyPromo = () => {
    const clean = promoInput.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!clean) {
      setAppliedPromo('');
      setPromoMsg(null);
      return;
    }
    const pct = resolvePromoDiscountPct(clean);
    if (pct > 0) {
      setAppliedPromo(clean);
      setPromoMsg(
        lang === 'fr'
          ? `Code ${clean} appliqué (-${pct}%).`
          : lang === 'es'
          ? `Código ${clean} aplicado (-${pct}%).`
          : `Code ${clean} applied (-${pct}%).`
      );
    } else {
      setAppliedPromo('');
      setPromoMsg(
        lang === 'fr'
          ? 'Code inconnu (essai : LAUNCH10 ou LOCAL15).'
          : lang === 'es'
          ? 'Código no válido (prueba LAUNCH10 o LOCAL15).'
          : 'Invalid code (try LAUNCH10 or LOCAL15).'
      );
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const fullName = profile.fullName.trim();
    const email = profile.email.trim();
    const company = profile.company.trim();

    if (fullName.length < 2) {
      setFormError(
        lang === 'fr'
          ? 'Veuillez saisir votre nom complet.'
          : lang === 'es'
          ? 'Por favor introduce tu nombre completo.'
          : 'Please enter your full name.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError(
        lang === 'fr'
          ? 'Veuillez saisir une adresse e-mail valide.'
          : lang === 'es'
          ? 'Por favor introduce un correo válido.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    if (company.length < 2) {
      setFormError(
        lang === 'fr'
          ? 'Veuillez indiquer le nom de votre entreprise.'
          : lang === 'es'
          ? 'Por favor indica el nombre de tu empresa.'
          : 'Please enter your business name.'
      );
      return;
    }

    setFormError(null);
    const cleanedProfile: BillingProfile = {
      ...profile,
      fullName: fullName.slice(0, 120),
      email: email.slice(0, 160),
      company: company.slice(0, 140),
      address: profile.address.trim().slice(0, 180),
      city: profile.city.trim().slice(0, 100),
      stateOrRegion: profile.stateOrRegion.trim().slice(0, 100),
      postalCode: profile.postalCode.trim().slice(0, 24),
      country: profile.country.trim().slice(0, 80) || 'United States',
      taxId: profile.taxId.trim().slice(0, 60),
    };
    saveBillingProfile(cleanedProfile);

    const orderRef = createOrderRef();
    const draft: PreviewOrderRecord = {
      orderRef,
      planId: activePlan.id,
      planName: t(activePlan.name, lang),
      billingCycle: effectiveCycle,
      locations: qty,
      paymentMethod,
      unitPrice,
      discountPct: locationDiscountPct,
      promoCode: appliedPromo,
      promoDiscountAmount,
      subtotal: subtotalBeforeDiscount,
      totalDue,
      currency: 'USD',
      status: 'pending_confirmation',
      createdAt: new Date().toISOString(),
      billing: cleanedProfile,
    };
    saveDraftOrder(draft);
    onNavigate({ page: 'checkout-confirmation', orderRef });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100 min-h-[80vh]">
      <section className="bg-[#070E1C] text-white border-b border-white/10 py-10">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'pricing' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-[#2DD4BF] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Retour aux tarifs' : lang === 'es' ? 'Volver a precios' : 'Back to pricing'}</span>
            </button>
            <CheckoutProgress step={1} lang={lang} />
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {lang === 'fr' ? 'Paiement sécurisé' : lang === 'es' ? 'Pago seguro' : 'Secure Checkout'}
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            {lang === 'fr'
              ? `Préparé pour ${US_LLC_ENTITY.legalName} — Stripe, PayPal, Wise, Google Pay et Apple Pay. Mode aperçu local : aucune carte réelle n’est débitée ni enregistrée.`
              : lang === 'es'
              ? `Preparado para ${US_LLC_ENTITY.legalName} — Stripe, PayPal, Wise, Google Pay y Apple Pay. Vista previa local: sin cobros reales.`
              : `Prepared for ${US_LLC_ENTITY.legalName} — Stripe, PayPal, Wise, Google Pay & Apple Pay. Local preview mode: no real card is charged or stored.`}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-10 lg:py-14">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Plan & Cycle */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] p-6 space-y-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-lg font-bold text-[#0B1426] dark:text-white">
                  1. {lang === 'fr' ? 'Formule & cycle' : lang === 'es' ? 'Plan y ciclo' : 'Plan & billing cycle'}
                </h2>
                <span className="font-mono-data text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">USD</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {plans.map((p) => {
                  const selected = p.id === activePlan.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPlanId(p.id)}
                      className={`text-left rounded-xl border p-4 transition-colors ${
                        selected
                          ? 'border-[#16B8A6] bg-[#16B8A6]/10 dark:bg-[#16B8A6]/15'
                          : 'border-[#E5EAF1] dark:border-[#1f2735] hover:border-[#16B8A6]/50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-sm font-bold text-[#0B1426] dark:text-white">
                          {t(p.name, lang)}
                        </p>
                        {selected && <CheckCircle2 className="h-4 w-4 text-[#16B8A6] shrink-0" />}
                      </div>
                      <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                        {formatUsd(p.monthly, lang)} / {lang === 'fr' ? 'mois' : lang === 'es' ? 'mes' : 'mo'}
                        {p.buyout
                          ? ` · ${lang === 'fr' ? 'ou' : lang === 'es' ? 'o' : 'or'} ${formatUsd(p.buyout, lang)}`
                          : ''}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E5EAF1] dark:border-white/10">
                <div className="inline-flex flex-wrap rounded-xl bg-[#F1F5F9] dark:bg-black border border-[#E5EAF1] dark:border-[#1f2735] p-1 gap-1">
                  {availableCycles.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setBillingCycle(c)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        effectiveCycle === c
                          ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                          : 'text-[#475569] dark:text-slate-300 hover:text-[#0B1426] dark:hover:text-white'
                      }`}
                    >
                      {cycleLabel(c, lang)}
                    </button>
                  ))}
                </div>

                {activePlan.supportsLocations && (
                  <div className="inline-flex items-center gap-2 rounded-xl bg-[#F1F5F9] dark:bg-black border border-[#E5EAF1] dark:border-[#1f2735] px-3 py-1.5 text-xs">
                    <span className="text-[#475569] dark:text-slate-300">
                      {lang === 'fr' ? 'Établissements :' : lang === 'es' ? 'Locales:' : 'Locations:'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLocations((v) => Math.max(1, v - 1))}
                      className="h-6 w-6 rounded bg-white dark:bg-white/10 flex items-center justify-center"
                      aria-label="Decrease locations"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-bold tabular-nums w-5 text-center">{locations}</span>
                    <button
                      type="button"
                      onClick={() => setLocations((v) => Math.min(50, v + 1))}
                      className="h-6 w-6 rounded bg-white dark:bg-white/10 flex items-center justify-center"
                      aria-label="Increase locations"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    {locationDiscountPct > 0 && (
                      <span className="font-mono-data text-[11px] font-bold text-[#0E7A6E] dark:text-[#2DD4BF]">
                        -{locationDiscountPct}%
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Billing Info */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0B1426] dark:text-white">
                2. {lang === 'fr' ? 'Coordonnées de facturation' : lang === 'es' ? 'Datos de facturación' : 'Billing details'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                  <span>{lang === 'fr' ? 'Nom complet *' : lang === 'es' ? 'Nombre completo *' : 'Full name *'}</span>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={profile.fullName}
                    onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Alex Martin"
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3.5 py-2.5 text-sm text-[#0B1426] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                  <span>{lang === 'fr' ? 'E-mail de facturation *' : lang === 'es' ? 'Correo de facturación *' : 'Billing email *'}</span>
                  <input
                    type="email"
                    required
                    maxLength={160}
                    value={profile.email}
                    onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3.5 py-2.5 text-sm text-[#0B1426] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                  <span>{lang === 'fr' ? 'Entreprise / Société *' : lang === 'es' ? 'Empresa *' : 'Company name *'}</span>
                  <input
                    type="text"
                    required
                    maxLength={140}
                    value={profile.company}
                    onChange={(e) => setProfile((p) => ({ ...p, company: e.target.value }))}
                    placeholder="Martin Local Services LLC"
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3.5 py-2.5 text-sm text-[#0B1426] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                  <span>{lang === 'fr' ? 'Pays' : lang === 'es' ? 'País' : 'Country'}</span>
                  <select
                    value={profile.country}
                    onChange={(e) => setProfile((p) => ({ ...p, country: e.target.value }))}
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3.5 py-2.5 text-sm text-[#0B1426] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  >
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                    <option value="France">France</option>
                    <option value="Belgium">Belgium</option>
                    <option value="Switzerland">Switzerland</option>
                    <option value="Spain">Spain</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Morocco">Morocco</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                <label className="block sm:col-span-2 space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                  <span>{lang === 'fr' ? 'Adresse postale' : lang === 'es' ? 'Dirección' : 'Street address'}</span>
                  <input
                    type="text"
                    maxLength={180}
                    value={profile.address}
                    onChange={(e) => setProfile((p) => ({ ...p, address: e.target.value }))}
                    placeholder="1209 Orange St"
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3.5 py-2.5 text-sm text-[#0B1426] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                  <span>{lang === 'fr' ? 'Ville' : lang === 'es' ? 'Ciudad' : 'City'}</span>
                  <input
                    type="text"
                    maxLength={100}
                    value={profile.city}
                    onChange={(e) => setProfile((p) => ({ ...p, city: e.target.value }))}
                    placeholder="Austin"
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3.5 py-2.5 text-sm text-[#0B1426] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                  <span>{lang === 'fr' ? 'État / Code postal' : lang === 'es' ? 'Estado / CP' : 'State / Postal code'}</span>
                  <input
                    type="text"
                    maxLength={40}
                    value={profile.postalCode}
                    onChange={(e) => setProfile((p) => ({ ...p, postalCode: e.target.value }))}
                    placeholder="TX 78701"
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3.5 py-2.5 text-sm text-[#0B1426] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </label>
                <label className="block sm:col-span-2 space-y-1 text-xs font-medium text-[#475569] dark:text-slate-300">
                  <span>{lang === 'fr' ? 'N° TVA / EIN (optionnel)' : lang === 'es' ? 'NIF / VAT / EIN (opcional)' : 'Tax ID / VAT / EIN (optional)'}</span>
                  <input
                    type="text"
                    maxLength={60}
                    value={profile.taxId}
                    onChange={(e) => setProfile((p) => ({ ...p, taxId: e.target.value }))}
                    placeholder="XX-XXXXXXX"
                    className="w-full rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-black px-3.5 py-2.5 text-sm text-[#0B1426] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                  />
                </label>
              </div>
            </div>

            {/* Step 3: Payment Method Selector (hosted gateways only — zero raw card fields) */}
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#0B1426] dark:text-white flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-[#16B8A6]" aria-hidden="true" />
                  <span>3. {lang === 'fr' ? 'Mode de paiement' : lang === 'es' ? 'Método de pago' : 'Payment method'}</span>
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  {lang === 'fr' ? 'Redirection chiffrée' : lang === 'es' ? 'Pago cifrado' : 'Hosted & encrypted'}
                </span>
              </div>

              <div className="space-y-2.5">
                {PAYMENT_METHODS.map((m) => {
                  const selected = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`w-full text-left rounded-xl border p-4 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                        selected
                          ? 'border-[#16B8A6] bg-[#16B8A6]/10 dark:bg-[#16B8A6]/15'
                          : 'border-[#E5EAF1] dark:border-[#1f2735] hover:border-[#16B8A6]/50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 inline-flex h-4 w-4 shrink-0 rounded-full border items-center justify-center ${
                            selected ? 'border-[#16B8A6] bg-[#16B8A6]' : 'border-slate-400'
                          }`}
                        >
                          {selected && <span className="h-1.5 w-1.5 rounded-full bg-[#0B1426]" />}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-[#0B1426] dark:text-white">{t(m.label, lang)}</p>
                          <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">{t(m.desc, lang)}</p>
                          <p className="text-[11px] font-medium text-[#0E7A6E] dark:text-[#2DD4BF] mt-1">
                            {t(m.timing, lang)} · {t(m.feeNote, lang)} · {m.currencies}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 pl-7 sm:pl-0">
                        <MethodMiniIcons id={m.id} />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl border border-[#16B8A6]/30 bg-[#E6F9F6]/70 dark:bg-[#092422]/60 p-4 flex items-start gap-3 text-xs text-[#0B1426] dark:text-slate-200">
                <Info className="h-4 w-4 text-[#0E7A6E] dark:text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  {lang === 'fr'
                    ? 'Aucun numéro de carte n’est saisi sur cette page : lors de l’activation de votre LLC américaine, chaque paiement s’effectuera directement sur la page hébergée officielle (Stripe, PayPal, Wise ou Google Pay / Apple Pay).'
                    : lang === 'es'
                    ? 'Aquí no se solicitan datos de tarjeta: al activar tu LLC estadounidense, cada pago se procesará directamente en la página oficial de Stripe, PayPal, Wise, Google Pay o Apple Pay.'
                    : 'No raw card numbers are collected on this page: once your US LLC gateways are connected, payments hand off directly to hosted Stripe, PayPal, Wise, Google Pay, or Apple Pay screens.'}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SUMMARY SIDEBAR */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-[#0B1426] text-white p-6 space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <p className="font-mono-data text-[11px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
                    {lang === 'fr' ? 'Récapitulatif' : lang === 'es' ? 'Resumen' : 'Order summary'}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-white">{t(activePlan.name, lang)}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {cycleLabel(effectiveCycle, lang)}
                    {qty > 1 ? ` · ${qty} ${lang === 'fr' ? 'fiches' : lang === 'es' ? 'locales' : 'locations'}` : ''}
                  </p>
                </div>
                <Building2 className="h-5 w-5 text-slate-400 shrink-0" aria-hidden="true" />
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                {activePlan.highlights.map((h) => (
                  <li key={h.en} className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{t(h, lang)}</span>
                  </li>
                ))}
              </ul>

              {/* Promo code */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Code promo' : lang === 'es' ? 'Código promocional' : 'Promo code'}</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={24}
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="LAUNCH10"
                    className="flex-1 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#16B8A6] focus:outline-none uppercase"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="rounded-lg border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    {lang === 'fr' ? 'Appliquer' : lang === 'es' ? 'Aplicar' : 'Apply'}
                  </button>
                </div>
                {promoMsg && <p className="text-[11px] text-[#2DD4BF]">{promoMsg}</p>}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>{lang === 'fr' ? 'Sous-total' : lang === 'es' ? 'Subtotal' : 'Subtotal'}</span>
                  <span className="tabular-nums">{formatUsd(subtotalBeforeDiscount, lang)}</span>
                </div>
                {locationDiscountAmount > 0 && (
                  <div className="flex justify-between text-[#2DD4BF]">
                    <span>
                      {lang === 'fr' ? `Remise multi-sites (-${locationDiscountPct}%)` : `Multi-location (-${locationDiscountPct}%)`}
                    </span>
                    <span className="tabular-nums">-{formatUsd(locationDiscountAmount, lang)}</span>
                  </div>
                )}
                {promoDiscountAmount > 0 && (
                  <div className="flex justify-between text-[#2DD4BF]">
                    <span>
                      {lang === 'fr' ? `Code ${appliedPromo} (-${promoPct}%)` : `Promo ${appliedPromo} (-${promoPct}%)`}
                    </span>
                    <span className="tabular-nums">-{formatUsd(promoDiscountAmount, lang)}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-white/10 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-white">
                    {lang === 'fr' ? 'Total dû (aperçu)' : lang === 'es' ? 'Total (vista previa)' : 'Total due (preview)'}
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#2DD4BF] tabular-nums">
                    {formatUsd(totalDue, lang)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  {lang === 'fr'
                    ? `Facturé par ${US_LLC_ENTITY.legalName} · Devise USD · Garantie 30 jours sur les offres éligibles.`
                    : `Billed by ${US_LLC_ENTITY.legalName} · USD currency · 30-day money-back guarantee on eligible plans.`}
                </p>
              </div>

              {formError && (
                <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-3.5 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
              >
                <span>
                  {lang === 'fr'
                    ? 'Vérifier et confirmer la commande'
                    : lang === 'es'
                    ? 'Revisar y confirmar pedido'
                    : 'Review & Continue to Confirmation'}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
                <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2DD4BF]" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Passerelles prêtes pour votre LLC US' : 'US LLC ready payment gateways'}</span>
                </p>
                <PaymentIconsStrip />
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}

export function CheckoutConfirmationPage({ lang, orderRef, onNavigate }: OrderStepPageProps) {
  const draft = useMemo(() => loadDraftOrder(), [orderRef]);
  const selectedMethod = PAYMENT_METHODS.find((m) => m.id === draft?.paymentMethod) ?? PAYMENT_METHODS[0];

  if (!draft) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center bg-[#F7F9FC] dark:bg-black px-5 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-[#0B1426] dark:text-white">
          {lang === 'fr' ? 'Aucune commande en cours' : lang === 'es' ? 'No hay pedido pendiente' : 'No pending order found'}
        </h1>
        <button
          type="button"
          onClick={() => onNavigate({ page: 'checkout' })}
          className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-2.5 text-sm font-semibold text-[#0B1426]"
        >
          <span>{lang === 'fr' ? 'Ouvrir la page de paiement' : lang === 'es' ? 'Ir al pago' : 'Open Checkout'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  const handleConfirm = () => {
    const confirmed: PreviewOrderRecord = { ...draft, status: 'confirmed_preview' };
    saveDraftOrder(confirmed);
    saveInvoiceRecord({
      invoiceNumber: createInvoiceNumber(draft.orderRef),
      orderRef: draft.orderRef,
      issuedAt: new Date().toISOString(),
      planName: draft.planName,
      billingCycle: draft.billingCycle,
      paymentMethod: draft.paymentMethod,
      amount: draft.totalDue,
      currency: 'USD',
      status: 'preview_issued',
      customerName: draft.billing.fullName,
      customerCompany: draft.billing.company,
      customerEmail: draft.billing.email,
    });
    onNavigate({ page: 'checkout-thank-you', orderRef: draft.orderRef });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100 min-h-[80vh]">
      <section className="bg-[#070E1C] text-white border-b border-white/10 py-10">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 space-y-4">
          <CheckoutProgress step={2} lang={lang} />
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
            {lang === 'fr' ? 'Confirmez votre commande' : lang === 'es' ? 'Confirma tu pedido' : 'Confirm your order'}
          </h1>
          <p className="text-sm text-slate-300">
            {lang === 'fr'
              ? `Référence ${draft.orderRef} — Vérifiez vos informations avant la validation en mode aperçu (aucun débit réel).`
              : `Reference ${draft.orderRef} — Review your details before confirming in preview mode (no real charge).`}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-5 sm:px-6 py-12 space-y-6">
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] p-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? 'Client & facturation' : lang === 'es' ? 'Cliente' : 'Billing contact'}
              </p>
              <p className="mt-2 font-bold text-[#0B1426] dark:text-white">{draft.billing.fullName}</p>
              <p className="text-[#475569] dark:text-slate-300">{draft.billing.company}</p>
              <p className="text-[#475569] dark:text-slate-300">{draft.billing.email}</p>
              {(draft.billing.address || draft.billing.city) && (
                <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                  {[draft.billing.address, draft.billing.city, draft.billing.postalCode, draft.billing.country].filter(Boolean).join(', ')}
                </p>
              )}
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? 'Passerelle sélectionnée' : lang === 'es' ? 'Pasarela elegida' : 'Selected gateway'}
              </p>
              <p className="mt-2 font-bold text-[#0B1426] dark:text-white">{t(selectedMethod.label, lang)}</p>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-0.5">{t(selectedMethod.timing, lang)}</p>
              <div className="mt-2.5">
                <MethodMiniIcons id={draft.paymentMethod} />
              </div>
            </div>
          </div>

          <div className="border-t border-[#E5EAF1] dark:border-white/10 pt-5 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-[#475569] dark:text-slate-300">
                {draft.planName} · {cycleLabel(draft.billingCycle, lang)}
                {draft.locations > 1 ? ` × ${draft.locations}` : ''}
              </span>
              <span className="font-semibold tabular-nums">{formatUsd(draft.subtotal, lang)}</span>
            </div>
            {draft.promoDiscountAmount > 0 && (
              <div className="flex justify-between text-[#0E7A6E] dark:text-[#2DD4BF]">
                <span>{lang === 'fr' ? `Remise promo (${draft.promoCode})` : `Promo (${draft.promoCode})`}</span>
                <span className="tabular-nums">-{formatUsd(draft.promoDiscountAmount, lang)}</span>
              </div>
            )}
            <div className="flex justify-between pt-3 border-t border-[#E5EAF1] dark:border-white/10 font-bold text-lg text-[#0B1426] dark:text-white">
              <span>{lang === 'fr' ? 'Total (mode aperçu)' : 'Total (preview)'}</span>
              <span className="tabular-nums text-[#0E7A6E] dark:text-[#2DD4BF]">{formatUsd(draft.totalDue, lang)}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'checkout', planId: draft.planId, billing: draft.billingCycle })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-[#14213D] dark:text-slate-200 hover:border-[#16B8A6]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{lang === 'fr' ? 'Modifier' : lang === 'es' ? 'Editar' : 'Edit details'}</span>
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-6 py-3 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
            >
              <span>
                {lang === 'fr'
                  ? 'Valider la confirmation (aperçu)'
                  : lang === 'es'
                  ? 'Confirmar pedido (vista previa)'
                  : 'Confirm Order (Preview)'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CheckoutThankYouPage({ lang, onNavigate }: OrderStepPageProps) {
  const draft = useMemo(() => loadDraftOrder(), []);
  const selectedMethod = PAYMENT_METHODS.find((m) => m.id === draft?.paymentMethod) ?? PAYMENT_METHODS[0];
  const invoiceNum = draft ? createInvoiceNumber(draft.orderRef) : 'INV-PREVIEW';

  return (
    <div className="bg-[#F7F9FC] dark:bg-black text-[#202B3C] dark:text-slate-100 min-h-[80vh]">
      <section className="bg-[#070E1C] text-white border-b border-white/10 py-10">
        <div className="mx-auto max-w-3xl px-5 sm:px-6 space-y-4">
          <CheckoutProgress step={3} lang={lang} />
          <div className="flex items-center gap-3 pt-2">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16B8A6]/20 text-[#2DD4BF]">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                {lang === 'fr' ? 'Merci pour votre commande !' : lang === 'es' ? '¡Gracias por tu pedido!' : 'Thank you for your order!'}
              </h1>
              <p className="text-sm text-slate-300 mt-1">
                {lang === 'fr'
                  ? 'Confirmation générée en mode aperçu — aucun paiement réel n’a été prélevé.'
                  : lang === 'es'
                  ? 'Confirmación generada en vista previa — sin cobros reales.'
                  : 'Confirmation generated in preview mode — no real payment was charged.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-5 sm:px-6 py-12 space-y-6">
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1f2735] bg-white dark:bg-[#0B0F16] p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5EAF1] dark:border-white/10">
            <div>
              <p className="text-xs text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? 'Numéro de commande / Facture' : 'Order / Invoice number'}
              </p>
              <p className="font-mono-data text-base font-bold text-[#0B1426] dark:text-white mt-0.5">
                {draft ? `${draft.orderRef} · ${invoiceNum}` : invoiceNum}
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-4 py-2 text-xs font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6] print:hidden"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Imprimer le reçu' : lang === 'es' ? 'Imprimir recibo' : 'Print receipt'}</span>
            </button>
          </div>

          {draft && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs text-[#64748B] dark:text-slate-400">{lang === 'fr' ? 'Formule' : 'Plan'}</p>
                <p className="font-bold mt-0.5 text-[#0B1426] dark:text-white">{draft.planName}</p>
                <p className="text-xs text-[#64748B] dark:text-slate-400">{cycleLabel(draft.billingCycle, lang)}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B] dark:text-slate-400">{lang === 'fr' ? 'Passerelle' : 'Gateway'}</p>
                <p className="font-bold mt-0.5 text-[#0B1426] dark:text-white">{selectedMethod.provider}</p>
                <p className="text-xs text-[#64748B] dark:text-slate-400">{US_LLC_ENTITY.legalName}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B] dark:text-slate-400">{lang === 'fr' ? 'Montant' : 'Amount'}</p>
                <p className="font-display text-xl font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF] tabular-nums">
                  {formatUsd(draft.totalDue, lang)}
                </p>
              </div>
            </div>
          )}

          <div className="rounded-xl bg-[#F7F9FC] dark:bg-black border border-[#E5EAF1] dark:border-[#1f2735] p-5 space-y-3">
            <h2 className="font-display text-sm font-bold text-[#0B1426] dark:text-white">
              {lang === 'fr' ? 'Prochaines étapes' : lang === 'es' ? 'Próximos pasos' : 'What happens next'}
            </h2>
            <ol className="space-y-2 text-xs text-[#475569] dark:text-slate-300 list-decimal list-inside">
              <li>
                {lang === 'fr'
                  ? 'Votre facture d’aperçu est disponible dans la page Facturation & Factures.'
                  : 'Your preview invoice is now saved in the Billing & Invoices page.'}
              </li>
              <li>
                {lang === 'fr'
                  ? 'Dès l’ouverture de votre LLC US et de vos comptes Stripe / PayPal / Wise, vous connecterez le paiement en direct côté serveur.'
                  : 'Once your US LLC and Stripe / PayPal / Wise accounts are live, server-side checkout sessions activate real billing.'}
              </li>
              <li>
                {lang === 'fr'
                  ? 'Explorez dès maintenant l’espace client interactif et les outils gratuits LocalBoost.'
                  : 'Explore the interactive workspace and free LocalBoost tools right away.'}
              </li>
            </ol>
          </div>

          <div className="flex flex-wrap gap-3 print:hidden">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'billing' })}
              className="inline-flex items-center gap-2 rounded-xl bg-[#16B8A6] px-5 py-3 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Voir ma facturation & factures' : lang === 'es' ? 'Ver facturación' : 'View Billing & Invoices'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'demo-app', view: 'client' })}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-slate-700 px-5 py-3 text-sm font-semibold text-[#14213D] dark:text-slate-100 hover:border-[#16B8A6]"
            >
              <span>{lang === 'fr' ? 'Ouvrir mon espace' : lang === 'es' ? 'Abrir panel' : 'Open Workspace'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
