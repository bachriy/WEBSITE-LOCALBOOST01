import { useState } from 'react';
import { ArrowRight, Check, PlugZap } from 'lucide-react';
import type { CheckoutSelection, Lang } from '../types/site';
import { t } from '../data/translations';
import { CRM_CHAPTERS, CRM_INTEGRATION_PARTNERS } from '../data/crmServicesGuideData';
import { RevealBlock, SectionBackdrop } from './SectionMotion';

interface CrmProPricingSectionProps {
  lang: Lang;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

type CrmBillingCycle = 'monthly' | 'quarterly' | 'annual';

const PRO_PRICING: Record<
  CrmBillingCycle,
  { monthlyRate: number; totalAmount: number; saveLabel: { en: string; fr: string; es: string } | null }
> = {
  monthly: {
    monthlyRate: 149,
    totalAmount: 149,
    saveLabel: null,
  },
  quarterly: {
    monthlyRate: 126,
    totalAmount: 378,
    saveLabel: {
      en: 'Save $69 / 3 mo',
      fr: 'Économisez 69 $ / 3 mois',
      es: 'Ahorra $69 / 3 meses',
    },
  },
  annual: {
    monthlyRate: 119,
    totalAmount: 1428,
    saveLabel: {
      en: 'Save $360 / yr',
      fr: 'Économisez 360 $ / an',
      es: 'Ahorra $360 / año',
    },
  },
};

export function CrmProPricingSection({ lang, onOpenAuth }: CrmProPricingSectionProps) {
  const [billing, setBilling] = useState<CrmBillingCycle>('annual');
  const activePrice = PRO_PRICING[billing];
  const totalServices = CRM_CHAPTERS.reduce((sum, ch) => sum + ch.services.length, 0);

  const cycleLabel = (cycle: CrmBillingCycle) => {
    if (cycle === 'monthly') {
      return lang === 'fr' ? 'Mensuel' : lang === 'es' ? 'Mensual' : 'Monthly';
    }
    if (cycle === 'quarterly') {
      return lang === 'fr' ? 'Engagement 3 mois' : lang === 'es' ? 'Compromiso 3 meses' : '3-month plan';
    }
    return lang === 'fr' ? 'Annuel' : lang === 'es' ? 'Anual' : 'Annual';
  };

  const formatRate = (amount: number) =>
    lang === 'fr' ? `${amount} $` : `$${amount}`;

  const billingSummaryNote = () => {
    if (billing === 'monthly') {
      return lang === 'fr'
        ? 'Facturé chaque mois · sans engagement longue durée.'
        : lang === 'es'
        ? 'Facturación mensual · sin permanencia.'
        : 'Billed monthly · flexible month-to-month access.';
    }
    if (billing === 'quarterly') {
      return lang === 'fr'
        ? `Soit ${activePrice.totalAmount} $ facturés tous les 3 mois (126 $/mois).`
        : lang === 'es'
        ? `${activePrice.totalAmount} $ facturados cada 3 meses ($126/mes).`
        : `Billed $${activePrice.totalAmount} every 3 months ($126/mo).`;
    }
    return lang === 'fr'
      ? `Soit ${activePrice.totalAmount.toLocaleString('fr-FR')} $ facturés par an (119 $/mois).`
      : lang === 'es'
      ? `$${activePrice.totalAmount.toLocaleString('en-US')} facturados al año ($119/mes).`
      : `Billed $${activePrice.totalAmount.toLocaleString('en-US')} annually ($119/mo).`;
  };

  return (
    <section
      id="service-pricing"
      className="relative overflow-hidden bg-[#070E1C] text-white py-20 lg:py-24 scroll-mt-20 border-b border-white/10"
    >
      <SectionBackdrop variant="dark" withBeams />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <RevealBlock variant="slide-right">
          <div className="max-w-2xl mx-auto text-center">
            <h2
              className="font-display font-extrabold tracking-tight text-white text-balance"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
            >
              {lang === 'fr'
                ? 'Une seule offre. Tout inclus.'
                : lang === 'es'
                ? 'Un solo plan. Todo incluido.'
                : 'One clear plan. Everything included.'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {lang === 'fr'
                ? `L’offre PRO réunit les ${totalServices} services CRM & IA ainsi que vos intégrations ServiceTitan, Jobber, Housecall Pro, Gingr et bien d’autres.`
                : lang === 'es'
                ? `El plan PRO reúne los ${totalServices} servicios CRM e IA junto con integraciones para ServiceTitan, Jobber, Housecall Pro, Gingr y más.`
                : `The PRO plan unlocks all ${totalServices} CRM & AI services plus integrations with ServiceTitan, Jobber, Housecall Pro, Gingr, and more.`}
            </p>
          </div>
        </RevealBlock>

        {/* Billing Cycle Selector */}
        <div className="mt-8 flex justify-center">
          <div
            role="tablist"
            aria-label={
              lang === 'fr'
                ? 'Période de facturation PRO'
                : lang === 'es'
                ? 'Periodo de facturación PRO'
                : 'PRO billing cycle'
            }
            className="inline-flex flex-wrap justify-center gap-1 rounded-xl bg-white/10 border border-white/15 p-1"
          >
            {(['monthly', 'quarterly', 'annual'] as const).map((cycle) => {
              const selected = billing === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setBilling(cycle)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-[#16B8A6] text-[#0B1426]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {cycleLabel(cycle)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Single PRO Offer Card + Full 25 Services & Integrations List */}
        <RevealBlock variant="depth" delayMs={80} className="mt-10">
          <div className="relative overflow-hidden rounded-3xl border border-[#16B8A6]/45 bg-[#0C1526] shadow-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#F4B942]"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Summary & Price Column */}
              <div className="lg:col-span-5 p-7 sm:p-9 lg:p-10 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-8">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                      PRO
                    </h3>
                    <span className="font-mono-data text-xs font-semibold text-[#2DD4BF]">
                      {lang === 'fr'
                        ? `${totalServices} services + intégrations`
                        : lang === 'es'
                        ? `${totalServices} servicios + integraciones`
                        : `${totalServices} services + integrations`}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-300">
                    {lang === 'fr'
                      ? 'Toute la suite CRM, IA vocale, réputation, planning social et connecteurs métiers sans option cachée.'
                      : lang === 'es'
                      ? 'Toda la suite CRM, voz IA, reputación, calendario social y conectores sin extras ocultos.'
                      : 'The full CRM, Voice AI, reputation, social planner, and field-software stack with no hidden add-ons.'}
                  </p>

                  <div className="mt-7">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="font-display text-5xl sm:text-6xl font-extrabold text-white">
                        {formatRate(activePrice.monthlyRate)}
                      </span>
                      <span className="text-sm font-medium text-slate-300">
                        {lang === 'fr' ? '/ mois' : lang === 'es' ? '/ mes' : '/ month'}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-300">{billingSummaryNote()}</p>
                    {activePrice.saveLabel && (
                      <p className="mt-1.5 text-xs font-semibold text-[#F4B942]">
                        {t(activePrice.saveLabel, lang)}
                      </p>
                    )}
                  </div>

                  {/* Quick 3-Rate Comparison Strip */}
                  <div className="mt-7 divide-y divide-white/10 border-y border-white/10 text-xs">
                    {(['monthly', 'quarterly', 'annual'] as const).map((cycle) => {
                      const row = PRO_PRICING[cycle];
                      const isCurrent = billing === cycle;
                      return (
                        <button
                          key={cycle}
                          type="button"
                          onClick={() => setBilling(cycle)}
                          className={`w-full flex items-center justify-between py-3 px-2 text-left transition-colors ${
                            isCurrent
                              ? 'text-[#2DD4BF] font-semibold'
                              : 'text-slate-300 hover:text-white'
                          }`}
                        >
                          <span>{cycleLabel(cycle)}</span>
                          <span className="font-mono-data tabular-nums">
                            {formatRate(row.monthlyRate)}
                            {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenAuth('signup', {
                        source: 'saas-plan',
                        planId: 'pro',
                        billing,
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#16B8A6] px-6 py-3.5 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
                  >
                    <span>
                      {lang === 'fr'
                        ? 'Choisir l’offre PRO'
                        : lang === 'es'
                        ? 'Elegir el plan PRO'
                        : 'Start with PRO'}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <p className="text-[11px] text-center text-slate-400">
                    {lang === 'fr'
                      ? 'Aucun paiement réel n’est activé dans cet aperçu.'
                      : lang === 'es'
                      ? 'No se procesan pagos reales en esta vista previa.'
                      : 'No live billing is charged in this preview.'}
                  </p>
                </div>
              </div>

              {/* Right Column: Complete 25 Services + Field Integrations */}
              <div className="lg:col-span-7 p-7 sm:p-9 lg:p-10 bg-[#08101E]/60">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {lang === 'fr'
                    ? `Tout ce qui est inclus dans l’offre PRO (${totalServices} services + intégrations)`
                    : lang === 'es'
                    ? `Todo lo incluido en el plan PRO (${totalServices} servicios + integraciones)`
                    : `Included in the PRO plan (${totalServices} services + integrations)`}
                </p>

                {/* Highlighted Integrations Row */}
                <div className="mt-4 rounded-2xl border border-[#16B8A6]/35 bg-[#0F2429]/60 p-4">
                  <div className="flex items-start gap-3">
                    <PlugZap className="h-4 w-4 text-[#2DD4BF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white">
                        {lang === 'fr'
                          ? 'Intégrations logiciels métiers incluses'
                          : lang === 'es'
                          ? 'Integraciones de software incluidas'
                          : 'Field-Service Software Integrations Included'}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200">
                        {CRM_INTEGRATION_PARTNERS.map((p) => p.name).join(', ')}{' '}
                        {lang === 'fr'
                          ? 'et bien d’autres — synchronisez clients, interventions et déclencheurs d’avis.'
                          : lang === 'es'
                          ? 'y muchos más — sincroniza clientes, trabajos y solicitudes de reseñas.'
                          : '& many more — sync customers, completed jobs, and review triggers.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* All 25 Services Grouped by Chapter */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
                  {CRM_CHAPTERS.map((chapter) => (
                    <div key={chapter.id} className="space-y-2.5">
                      <p
                        className="font-mono-data text-[11px] font-bold tracking-wide"
                        style={{ color: chapter.accent }}
                      >
                        {chapter.order}. {t(chapter.navLabel, lang)}
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-200">
                        {chapter.services.map((srv) => (
                          <li key={srv.num} className="flex items-start gap-2">
                            <Check
                              className="h-3.5 w-3.5 shrink-0 mt-0.5"
                              style={{ color: chapter.accent }}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">
                              <span className="font-mono-data text-[11px] text-slate-400 mr-1.5">
                                {srv.num}
                              </span>
                              {t(srv.title, lang)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
