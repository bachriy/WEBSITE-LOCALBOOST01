import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState, ServiceId } from '../types/site';
import { SOLUTIONS_DATA } from '../data/contentData';
import { getServiceById } from '../data/servicesData';
import { t } from '../data/translations';

interface SolutionsPageProps {
  lang: Lang;
  initialSolutionId?: string;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

export function SolutionsPage({ lang, initialSolutionId, onNavigate, onOpenAuth }: SolutionsPageProps) {
  const [selectedId, setSelectedId] = useState(initialSolutionId || SOLUTIONS_DATA[0].id);
  const current = SOLUTIONS_DATA.find((s) => s.id === selectedId) ?? SOLUTIONS_DATA[0];

  return (
    <div className="bg-[#F7F9FC] text-[#202B3C]">
      <section className="bg-[#0B1426] text-white py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#16B8A6]">
            {lang === 'fr' ? 'Solutions par secteur' : lang === 'es' ? 'Soluciones por sector' : 'Industry Solutions'}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            {lang === 'fr'
              ? 'Des parcours adaptés à chaque commerce et agence locale.'
              : lang === 'es'
              ? 'Adaptado a cada negocio local y modelo de agencia.'
              : 'Tailored workflows for 8 local business & agency verticals.'}
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl">
            {lang === 'fr'
              ? 'Sélectionnez votre activité pour découvrir la combinaison de services recommandée.'
              : lang === 'es'
              ? 'Selecciona tu sector para descubrir la combinación de servicios recomendada.'
              : 'Choose your industry below to see the recommended LocalBoost service stack.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Selector List */}
          <div className="lg:col-span-4 space-y-1.5">
            {SOLUTIONS_DATA.map((sol) => (
              <button
                key={sol.id}
                type="button"
                onClick={() => setSelectedId(sol.id)}
                className={`w-full rounded-xl px-4 py-3.5 text-left transition-colors border ${
                  sol.id === current.id
                    ? 'bg-[#14213D] text-white border-[#14213D]'
                    : 'bg-white text-[#202B3C] border-[#E5EAF1] hover:border-[#16B8A6]'
                }`}
              >
                <p className="font-display font-bold text-sm">{t(sol.title, lang)}</p>
                <p className={`text-xs mt-0.5 ${sol.id === current.id ? 'text-slate-300' : 'text-[#64748B]'}`}>
                  {t(sol.subtitle, lang)}
                </p>
              </button>
            ))}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-8 rounded-2xl border border-[#E5EAF1] bg-white p-8 animate-fade-up">
            <p className="text-xs font-semibold text-[#0E7A6E]">{t(current.subtitle, lang)}</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#14213D]">{t(current.title, lang)}</h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">{t(current.description, lang)}</p>

            <div className="mt-8 pt-6 border-t border-[#E5EAF1]">
              <h3 className="text-sm font-bold text-[#14213D]">
                {lang === 'fr' ? 'Priorités clés' : lang === 'es' ? 'Prioridades clave' : 'Key outcomes'}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#334155]">
                {current.recommended.map((rec) => (
                  <li key={rec.en} className="flex items-start gap-2.5">
                    <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                    <span>{t(rec, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E5EAF1]">
              <h3 className="text-sm font-bold text-[#14213D] mb-4">
                {lang === 'fr' ? 'Services recommandés' : lang === 'es' ? 'Servicios recomendados' : 'Recommended services'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {current.focusServices.map((sid) => {
                  const s = getServiceById(sid as ServiceId);
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => {
                        onNavigate({ page: 'service', serviceId: s.id });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-4 text-left hover:border-[#16B8A6] transition-colors"
                    >
                      <span className="font-mono-data text-xs text-[#16B8A6]">{s.order}</span>
                      <p className="mt-1 text-sm font-bold text-[#14213D]">{t(s.navLabel, lang)}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8]"
              >
                <span>{lang === 'fr' ? 'Démarrer pour ce secteur' : lang === 'es' ? 'Empezar para este sector' : 'Start Free Account'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
