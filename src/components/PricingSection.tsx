import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import { PRICING_TIERS, WEBSITE_PLANS } from '../data/contentData';
import { t } from '../data/translations';

interface PricingSectionProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

export function PricingSection({ lang, onNavigate, onOpenAuth }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'quarterly' | 'annual'>('monthly');
  const [locations, setLocations] = useState(1);

  const discountFactor = locations >= 11 ? 0.65 : locations >= 6 ? 0.72 : locations >= 2 ? 0.85 : 1;
  const discountLabel =
    locations >= 11 ? '-35%' : locations >= 6 ? '-28%' : locations >= 2 ? '-15%' : '';

  return (
    <div id="service-pricing" className="bg-[#F7F9FC] text-[#202B3C] scroll-mt-20">
      <section className="bg-[#0B1426] text-white py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-[#16B8A6]">
            {lang === 'fr' ? 'Tarification transparente' : lang === 'es' ? 'Precios transparentes' : 'Transparent SaaS Pricing'}
          </p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-2xl mx-auto">
            {lang === 'fr'
              ? 'Des forfaits simples qui évoluent avec vos établissements.'
              : lang === 'es'
              ? 'Planes simples que crecen con tus ubicaciones.'
              : 'Simple plans that scale with every location.'}
          </h2>
          <p className="mt-4 text-sm text-slate-300 max-w-xl mx-auto">
            {lang === 'fr'
              ? 'Aucun paiement réel n’est activé dans cet aperçu. Architecture prête pour Stripe et WooCommerce.'
              : lang === 'es'
              ? 'No se procesan pagos reales en esta vista previa. Preparado para Stripe.'
              : 'No live billing is active in this preview. Ready for Stripe or WooCommerce checkout once keys are connected.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <div className="inline-flex rounded-xl bg-white/10 border border-white/15 p-1">
              {(['monthly', 'quarterly', 'annual'] as const).map((cycle) => (
                <button
                  key={cycle}
                  type="button"
                  onClick={() => setBilling(cycle)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    billing === cycle ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {cycle === 'monthly'
                    ? lang === 'fr' ? 'Mensuel' : lang === 'es' ? 'Mensual' : 'Monthly'
                    : cycle === 'quarterly'
                    ? lang === 'fr' ? 'Trimestriel' : lang === 'es' ? 'Trimestral' : 'Quarterly'
                    : lang === 'fr' ? 'Annuel' : lang === 'es' ? 'Anual' : 'Annual'}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2 text-xs">
              <span className="text-slate-300">
                {lang === 'fr' ? 'Fiches :' : lang === 'es' ? 'Locales:' : 'Locations:'}
              </span>
              <button
                type="button"
                onClick={() => setLocations((v) => Math.max(1, v - 1))}
                className="h-6 w-6 rounded bg-white/10 hover:bg-white/20 font-bold"
              >
                -
              </button>
              <span className="font-mono-data font-bold w-5 text-center">{locations}</span>
              <button
                type="button"
                onClick={() => setLocations((v) => Math.min(30, v + 1))}
                className="h-6 w-6 rounded bg-white/10 hover:bg-white/20 font-bold"
              >
                +
              </button>
              {discountLabel && (
                <span className="text-[#F4B942] font-semibold ml-1">{discountLabel}</span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRICING_TIERS.map((tier) => {
            const perUnit = Math.round(tier[billing] * discountFactor);
            const total = perUnit * (tier.id === 'free' ? 1 : locations);
            const unitSuffix =
              billing === 'quarterly'
                ? lang === 'fr' ? '/fiche/trim.' : lang === 'es' ? '/local/trim.' : '/loc/qtr'
                : billing === 'annual'
                ? lang === 'fr' ? '/fiche/an' : lang === 'es' ? '/local/año' : '/loc/yr'
                : lang === 'fr' ? '/fiche/mois' : lang === 'es' ? '/local/mes' : '/loc/mo';
            const totalSuffix =
              billing === 'quarterly'
                ? lang === 'fr' ? 'trim.' : lang === 'es' ? 'trim.' : 'qtr'
                : billing === 'annual'
                ? lang === 'fr' ? 'an' : lang === 'es' ? 'año' : 'yr'
                : lang === 'fr' ? 'mois' : lang === 'es' ? 'mes' : 'mo';
            const equivMonthly =
              billing === 'quarterly'
                ? Math.round(perUnit / 3)
                : billing === 'annual'
                ? Math.round(perUnit / 12)
                : null;
            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 flex flex-col justify-between border ${
                  tier.highlight
                    ? 'bg-[#14213D] text-white border-[#14213D] shadow-xl'
                    : 'bg-white text-[#202B3C] border-[#E5EAF1]'
                }`}
              >
                <div>
                  <h3 className={`font-display text-xl font-bold ${tier.highlight ? 'text-white' : 'text-[#14213D]'}`}>
                    {t(tier.name, lang)}
                  </h3>
                  <p className={`mt-1 text-xs ${tier.highlight ? 'text-slate-300' : 'text-[#64748B]'}`}>
                    {t(tier.audience, lang)}
                  </p>
                  <div className="mt-5 tabular-nums">
                    <span className="font-display text-4xl font-extrabold">
                      ${perUnit.toLocaleString()}
                    </span>
                    <span className={`text-xs ml-1 ${tier.highlight ? 'text-slate-300' : 'text-[#64748B]'}`}>
                      {unitSuffix}
                    </span>
                    {tier.id !== 'free' && equivMonthly !== null && (
                      <p className={`text-[11px] mt-1 ${tier.highlight ? 'text-slate-300' : 'text-[#64748B]'}`}>
                        {lang === 'fr'
                          ? `Soit ~${equivMonthly} $/mois`
                          : lang === 'es'
                          ? `Equivale a ~${equivMonthly} $/mes`
                          : `About $${equivMonthly}/mo`}
                      </p>
                    )}
                    {tier.id !== 'free' && locations > 1 && (
                      <p className={`text-[11px] mt-1 ${tier.highlight ? 'text-[#16B8A6]' : 'text-[#0E7A6E]'}`}>
                        Total: ${total.toLocaleString()}/{totalSuffix} ({locations}×)
                      </p>
                    )}
                  </div>

                  <ul className={`mt-6 space-y-2.5 text-xs ${tier.highlight ? 'text-slate-200' : 'text-[#334155]'}`}>
                    {tier.features.map((f) => (
                      <li key={f.en} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                        <span>{t(f, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenAuth('signup', {
                      source: 'saas-plan',
                      planId: tier.id,
                      billing,
                    })
                  }
                  className={`mt-7 w-full rounded-lg px-4 py-2.5 text-xs font-semibold ${
                    tier.highlight ? 'bg-[#16B8A6] text-[#0B1426] hover:bg-[#19ccb8]' : 'bg-[#14213D] text-white hover:bg-[#1c2d52]'
                  }`}
                >
                  {t(tier.cta, lang)}
                </button>
              </div>
            );
          })}
        </div>

        {/* Comparison Table */}
        <div className="mt-16 overflow-x-auto rounded-2xl border border-[#E5EAF1] bg-white">
          <table className="w-full text-left text-sm min-w-[680px]">
            <thead className="border-b border-[#E5EAF1] bg-[#F7F9FC] text-xs font-semibold text-[#14213D]">
              <tr>
                <th className="py-4 px-5">{lang === 'fr' ? 'Quota / Limite' : lang === 'es' ? 'Límite' : 'Limit / Feature'}</th>
                {PRICING_TIERS.map((tier) => (
                  <th key={tier.id} className="py-4 px-4">{t(tier.name, lang)}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5EAF1] text-xs sm:text-sm tabular-nums">
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#334155]">{lang === 'fr' ? 'Fiches Google' : lang === 'es' ? 'Ubicaciones' : 'Business Locations'}</td>
                {PRICING_TIERS.map((tier) => <td key={tier.id} className="py-3.5 px-4">{tier.locations}</td>)}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#334155]">{lang === 'fr' ? 'Mots-clés suivis' : lang === 'es' ? 'Palabras clave' : 'Tracked Keywords'}</td>
                {PRICING_TIERS.map((tier) => <td key={tier.id} className="py-3.5 px-4">{tier.keywords}</td>)}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#334155]">{lang === 'fr' ? 'Audits 116 facteurs' : lang === 'es' ? 'Auditorías 116' : '116-Factor Audits'}</td>
                {PRICING_TIERS.map((tier) => <td key={tier.id} className="py-3.5 px-4">{tier.audits}</td>)}
              </tr>
              <tr>
                <td className="py-3.5 px-5 font-medium text-[#334155]">{lang === 'fr' ? 'Crédits IA / mois' : lang === 'es' ? 'Créditos IA / mes' : 'AI Credits / mo'}</td>
                {PRICING_TIERS.map((tier) => <td key={tier.id} className="py-3.5 px-4">{tier.aiCredits}</td>)}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Website Bundles Cross-link */}
        <div className="mt-16 rounded-2xl border border-[#E5EAF1] bg-white p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-[#0E7A6E]">
              {lang === 'fr' ? 'Service 02 · Sites Web PRO & 3D' : lang === 'es' ? 'Servicio 02 · Webs PRO y 3D' : 'Service 02 · PRO & 3D Websites'}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#14213D]">
              {lang === 'fr'
                ? 'Besoin également d’un site web orienté conversion ?'
                : lang === 'es'
                ? '¿También necesitas un sitio web orientado a reservas?'
                : 'Need a custom conversion website built for you?'}
            </h3>
            <p className="mt-2 text-sm text-[#64748B]">
              {WEBSITE_PLANS.map((w) => `${t(w.name, lang)} $${w.monthly}/mo`).join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'service', serviceId: 'websites' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#14213D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1c2d52] shrink-0"
          >
            <span>{lang === 'fr' ? 'Voir les formules web' : lang === 'es' ? 'Ver planes web' : 'Explore Website Plans'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
