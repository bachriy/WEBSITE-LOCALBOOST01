import { ArrowRight, Check } from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import { t } from '../data/translations';
import {
  SectionBackdrop,
  SectionOrnament,
  useRevealOnScroll,
} from '../components/SectionMotion';
import { SeoPillarsMapSection } from '../components/SeoPillarsMapSection';

interface FeaturesPageProps {
  lang: Lang;
  onNavigate: (r: RouteState) => void;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

const CATEGORIES = [
  {
    num: '01',
    title: { en: 'Local Rank Tracking', fr: 'Suivi de classement local', es: 'Seguimiento de ranking local' },
    desc: {
      en: 'Track your exact Google Maps position street by street across your neighborhood.',
      fr: 'Suivez votre position Google Maps quartier par quartier autour de votre établissement.',
      es: 'Sigue tu posición exacta en Google Maps barrio por barrio.',
    },
    items: [
      { en: 'Google Maps ranking tracker', fr: 'Suivi de classement Google Maps', es: 'Rastreador en Google Maps' },
      { en: '49-point local geographic grid', fr: 'Grille géographique locale (49 points)', es: 'Cuadrícula geográfica de 49 puntos' },
      { en: 'Keyword position history', fr: 'Historique de position par mot-clé', es: 'Historial de posiciones' },
      { en: 'Competitor positions at every pin', fr: 'Concurrents visibles à chaque point', es: 'Competidores en cada punto' },
      { en: 'Daily and weekly tracking options', fr: 'Suivi quotidien et hebdomadaire', es: 'Seguimiento diario o semanal' },
    ],
  },
  {
    num: '02',
    title: { en: 'Local SEO Audit (116 Factors)', fr: 'Audit SEO local (116 facteurs)', es: 'Auditoría SEO Local (116 factores)' },
    desc: {
      en: 'Complete diagnostic across 9 ranking categories with prioritized fixes.',
      fr: 'Diagnostic complet sur 9 catégories de classement avec corrections priorisées.',
      es: 'Diagnóstico en 9 categorías con prioridades claras.',
    },
    items: [
      { en: 'Google Business Profile audit', fr: 'Audit fiche Google Business Profile', es: 'Auditoría de perfil Google' },
      { en: 'Website SEO & crawl checks', fr: 'Audit technique site web & crawl', es: 'Auditoría técnica web' },
      { en: 'NAP consistency & local citations', fr: 'Cohérence NAP & citations locales', es: 'Consistencia NAP y citaciones' },
      { en: 'Categories, services & attributes', fr: 'Catégories, services et attributs', es: 'Categorías, servicios y atributos' },
      { en: 'Backlink & local SERP benchmarks', fr: 'Analyse backlinks & SERP locale', es: 'Backlinks y comparativa SERP' },
    ],
  },
  {
    num: '03',
    title: { en: 'Competitor Intelligence', fr: 'Veille concurrentielle', es: 'Inteligencia competitiva' },
    desc: {
      en: 'Detect every move nearby rivals make before it affects your calls.',
      fr: 'Détectez chaque mouvement des concurrents locaux en temps utile.',
      es: 'Detecta cada movimiento de tus competidores locales.',
    },
    items: [
      { en: 'Identify true local competitors', fr: 'Identification des vrais concurrents locaux', es: 'Identificación de competidores' },
      { en: 'Profile-to-profile comparison', fr: 'Comparaison fiche à fiche', es: 'Comparativa perfil a perfil' },
      { en: 'Review & photo velocity tracking', fr: 'Suivi vélocité avis et photos', es: 'Ritmo de reseñas y fotos' },
      { en: 'Category & service shift alerts', fr: 'Alertes nouvelles catégories/services', es: 'Alertas de cambios' },
    ],
  },
  {
    num: '04',
    title: { en: 'Reviews Management', fr: 'Gestion des avis', es: 'Gestión de reseñas' },
    desc: {
      en: 'Automate outreach, replies, dispute handling, and social proof widgets.',
      fr: 'Automatisez collecte, réponses IA, contestations et widgets d’avis.',
      es: 'Automatiza solicitudes, respuestas IA, disputas y widgets.',
    },
    items: [
      { en: 'Automated AI review replies', fr: 'Réponses IA au ton naturel', es: 'Respuestas IA naturales' },
      { en: 'Past-client review reactivation', fr: 'Réactivation anciens clients', es: 'Reactivación de clientes' },
      { en: 'Custom image review requests', fr: 'Demandes avec image personnalisée', es: 'Solicitudes con imagen personalizada' },
      { en: 'Negative review dispute workflow', fr: 'Gestion & contestation avis négatifs', es: 'Disputa de reseñas negativas' },
      { en: 'Review-to-social posts & widgets', fr: 'Publication réseaux & widgets site', es: 'Posts sociales y widgets web' },
    ],
  },
  {
    num: '05',
    title: { en: 'AI Visibility Monitoring', fr: 'Visibilité dans les IA', es: 'Visibilidad en IA' },
    desc: {
      en: 'Track whether ChatGPT, Claude, Perplexity, and Gemini recommend your business.',
      fr: 'Mesurez votre présence dans les réponses de ChatGPT, Claude, Perplexity et Gemini.',
      es: 'Mide si ChatGPT, Claude, Perplexity y Gemini recomiendan tu negocio.',
    },
    items: [
      { en: 'Brand mentions & frequency', fr: 'Mentions de marque et fréquence', es: 'Menciones y frecuencia' },
      { en: 'Position inside generated answers', fr: 'Position dans les réponses générées', es: 'Posición en respuestas IA' },
      { en: 'Custom local intent prompts', fr: 'Prompts locaux personnalisés', es: 'Prompts personalizados' },
      { en: 'API-gated authorized architecture', fr: 'Architecture API sécurisée (démo ici)', es: 'Arquitectura lista para API' },
    ],
  },
  {
    num: '06',
    title: { en: 'GBP Management & Posts', fr: 'Gestion fiche Google & Posts', es: 'Gestión de perfil y Posts' },
    desc: {
      en: 'Weekly active management that keeps your profile ahead of stale listings.',
      fr: 'Une animation hebdomadaire pour devancer les fiches laissées à l’abandon.',
      es: 'Gestión semanal activa para superar perfiles inactivos.',
    },
    items: [
      { en: 'One-time deep profile rebuild', fr: 'Optimisation initiale en profondeur', es: 'Optimización profunda inicial' },
      { en: 'AI-written Google Posts (up to 50)', fr: 'Google Posts générés par IA (jusqu’à 50)', es: 'Hasta 50 posts programables' },
      { en: 'Publication calendar & social planner', fr: 'Calendrier éditorial & planificateur social', es: 'Calendario editorial' },
      { en: 'Weekly logs & monthly reports', fr: 'Rapports hebdomadaires et mensuels', es: 'Informes semanales y mensuales' },
    ],
  },
  {
    num: '07',
    title: { en: 'Photo Intelligence', fr: 'Analyse qualité des photos', es: 'Inteligencia fotográfica' },
    desc: {
      en: 'Compare owner vs. customer imagery and keep visual quality sharp.',
      fr: 'Comparez photos propriétaire/clients et améliorez l’impact visuel de votre fiche.',
      es: 'Compara fotos y prioriza mejoras visuales frente a la competencia.',
    },
    items: [
      { en: 'AI photo quality recommendations', fr: 'Recommandations qualité photo IA', es: 'Recomendaciones de calidad IA' },
      { en: 'Owner vs. customer photo ratio', fr: 'Ratio photos propriétaire vs clients', es: 'Proporción de fotos' },
      { en: 'Category coverage checklist', fr: 'Couverture par catégories visuelles', es: 'Categorías visuales' },
      { en: 'Top 10 local photo benchmark', fr: 'Comparatif face au top 10 local', es: 'Comparativa con el top 10' },
    ],
  },
  {
    num: '08',
    title: { en: 'AI SEO & Marketing Assistant', fr: 'Assistant IA SEO & marketing', es: 'Asistente IA de SEO y marketing' },
    desc: {
      en: 'Action-by-action prioritization backed by your audit, ranking, and review data.',
      fr: 'Des priorités concrètes action par action croisant audit, positions et avis.',
      es: 'Acciones priorizadas basadas en tus datos reales.',
    },
    items: [
      { en: 'Explains 116-factor audit findings', fr: 'Explique clairement chaque facteur d’audit', es: 'Explica cada hallazgo' },
      { en: 'Suggests target local keywords', fr: 'Propose des mots-clés locaux porteurs', es: 'Sugiere palabras clave locales' },
      { en: 'Drafts posts, replies & action plans', fr: 'Prépare posts, réponses et plans d’action', es: 'Redacta contenido y planes' },
      { en: 'Human approval before execution', fr: 'Validation humaine avant toute action', es: 'Aprobación humana previa' },
    ],
  },
];

export function FeaturesPage({ lang, onNavigate, onOpenAuth }: FeaturesPageProps) {
  const gridReveal = useRevealOnScroll(0.1);
  return (
    <div className="bg-[#F7F9FC] dark:bg-[#05080D] text-[#202B3C] dark:text-slate-200">
      <section className="relative overflow-hidden bg-[#0B1426] text-white py-20 border-b border-white/10">
        <SectionBackdrop variant="dark" withBeams />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <SectionOrnament visible dark />
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl lb-headline-enter-right">
            {lang === 'fr' ? (
              <>
                8 catégories de fonctionnalités pour{' '}
                <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                  dominer votre marché local.
                </span>
              </>
            ) : lang === 'es' ? (
              <>
                8 categorías de funciones para{' '}
                <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                  dominar tu mercado local.
                </span>
              </>
            ) : (
              <>
                8 feature categories built to{' '}
                <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                  own your local market.
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 text-base text-slate-300 max-w-2xl leading-relaxed animate-fade-up">
            {lang === 'fr'
              ? 'Du suivi Google Maps à l’IA vocale, en passant par le CRM & Tools, les sites PRO & 3D et nos outils gratuits (Codes QR, Scanner de cartes, vCard, Signatures e-mail & Logo Studio).'
              : lang === 'es'
              ? 'Desde seguimiento en Google Maps hasta IA de voz, CRM & Tools, webs PRO y 3D y herramientas gratuitas (Códigos QR, Escáner, vCard, Firmas y Logo Studio).'
              : 'From Google Maps geo-grids and AI visibility to Voice AI, conversion websites, CRM & Tools, and free QR Codes, Card Scanner, vCard, Email Signatures & Logo Studio.'}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth('signup')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-3 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-all hover:-translate-y-0.5 shadow-[0_0_24px_rgba(22,184,166,0.28)]"
            >
              <span>{lang === 'fr' ? 'Créer un compte' : lang === 'es' ? 'Crear cuenta' : 'Create Account'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate({ page: 'pricing' });
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              {lang === 'fr' ? 'Voir les tarifs' : lang === 'es' ? 'Ver precios' : 'View Pricing'}
            </button>
          </div>
        </div>
      </section>

      <section ref={gridReveal.ref} className="relative overflow-hidden bg-[#F7F9FC] dark:bg-[#05080D]">
        <SectionBackdrop variant="canvas" />
        <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8 py-20">
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            style={{ perspective: '1400px' }}
          >
            {CATEGORIES.map((cat, idx) => {
              const barColor =
                idx % 3 === 0
                  ? 'from-[#16B8A6] via-[#2DD4BF] to-[#3B6BFF]'
                  : idx % 3 === 1
                  ? 'from-[#3B6BFF] via-[#618EFF] to-[#16B8A6]'
                  : 'from-[#F4B942] via-[#16B8A6] to-[#618EFF]';
              return (
                <div
                  key={cat.num}
                  style={{ animationDelay: `${80 + idx * 100}ms` }}
                  className={`group relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16B8A6]/55 hover:shadow-[0_22px_50px_rgba(20,33,61,0.12)] dark:hover:shadow-[0_22px_55px_rgba(0,0,0,0.65)] ${
                    gridReveal.visible ? 'lb-depth-emerge' : 'opacity-0'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                  >
                    <div className={`h-full w-full bg-gradient-to-r ${barColor} opacity-75 group-hover:opacity-100 transition-opacity`} />
                  </div>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-4 font-display text-5xl font-extrabold tracking-tight text-[#14213D]/[0.05] dark:text-white/[0.06] select-none"
                  >
                    {cat.num}
                  </span>
                  <div className="relative">
                    <span className="font-mono-data text-sm font-bold text-[#16B8A6]">{cat.num}.</span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#14213D] dark:text-white">{t(cat.title, lang)}</h2>
                    <p className="mt-2 text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">{t(cat.desc, lang)}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#E5EAF1] dark:border-[#1D232D] pt-4 text-sm text-[#334155] dark:text-slate-300">
                      {cat.items.map((item) => (
                        <li key={item.en} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                          <span>{t(item, lang)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <SeoPillarsMapSection lang={lang} onNavigate={onNavigate} />
    </div>
  );
}
