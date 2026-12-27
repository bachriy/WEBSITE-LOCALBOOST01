import { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Check,
  FileText,
  Globe,
  Link2,
  MapPin,
  Settings,
} from 'lucide-react';
import type { Lang, LocalizedText, RouteState } from '../types/site';
import { t } from '../data/translations';
import {
  SectionBackdrop,
  SectionOrnament,
  useRevealOnScroll,
} from './SectionMotion';

interface SeoPillarsMapSectionProps {
  lang: Lang;
  onNavigate?: (r: RouteState) => void;
}

interface SeoPillar {
  id: 'content' | 'onpage' | 'technical' | 'offpage' | 'local' | 'ai';
  num: string;
  title: LocalizedText;
  summary: LocalizedText;
  items: LocalizedText[];
  route: RouteState;
  cta: LocalizedText;
  accent: string;
  icon: typeof FileText;
}

const SEO_PILLARS: SeoPillar[] = [
  {
    id: 'content',
    num: '01',
    title: {
      en: 'Content & Search Intent',
      fr: 'Contenu & Intention',
      es: 'Contenido e Intención',
    },
    summary: {
      en: 'Answer real buyer searches with helpful, regularly refreshed content.',
      fr: 'Répondez aux vraies recherches avec des contenus utiles et régulièrement mis à jour.',
      es: 'Responde búsquedas reales con contenido útil y actualizado con frecuencia.',
    },
    items: [
      { en: 'Keyword research', fr: 'Recherche de mots-clés', es: 'Investigación de palabras clave' },
      { en: 'Search intent alignment', fr: 'Intention de recherche', es: 'Intención de búsqueda' },
      { en: 'Helpful blog posts (26 guides)', fr: 'Articles de blog utiles (26 guides)', es: 'Artículos de blog útiles (26 guías)' },
      { en: 'Updating old pages', fr: 'Mise à jour des anciennes pages', es: 'Actualización de páginas antiguas' },
    ],
    route: { page: 'blog', articleSlug: 'complete-seo-local-geo-aeo-map' },
    cta: { en: 'Read the full guide', fr: 'Lire le guide complet', es: 'Leer la guía completa' },
    accent: '#F4B942',
    icon: FileText,
  },
  {
    id: 'onpage',
    num: '02',
    title: {
      en: 'On-Page SEO',
      fr: 'SEO On-Page',
      es: 'SEO On-Page',
    },
    summary: {
      en: 'Every title, heading, image, link, and URL clearly structured for Google.',
      fr: 'Chaque titre, balise, image, lien et URL structuré clairement pour Google.',
      es: 'Cada título, encabezado, imagen, enlace y URL estructurado para Google.',
    },
    items: [
      { en: 'Title tag optimization', fr: 'Optimisation des balises title', es: 'Optimización de etiquetas title' },
      { en: 'Meta descriptions', fr: 'Méta-descriptions incitatives', es: 'Metadescripciones efectivas' },
      { en: 'Header tags (H1, H2, H3)', fr: 'Hiérarchie des titres (H1, H2, H3)', es: 'Encabezados (H1, H2, H3)' },
      { en: 'Keyword placement', fr: 'Placement naturel des mots-clés', es: 'Ubicación de palabras clave' },
      { en: 'Descriptive image alt text', fr: 'Textes alt descriptifs des images', es: 'Texto alternativo (alt) de imágenes' },
      { en: 'Internal linking', fr: 'Maillage interne logique', es: 'Enlaces internos estratégicos' },
      { en: 'Clean URL structure', fr: 'Structure d’URL propre', es: 'Estructura clara de URLs' },
    ],
    route: { page: 'service', serviceId: 'websites' },
    cta: { en: 'Explore WEB SITES', fr: 'Découvrir WEB SITES', es: 'Explorar WEB SITES' },
    accent: '#16B8A6',
    icon: Globe,
  },
  {
    id: 'technical',
    num: '03',
    title: {
      en: 'Technical SEO',
      fr: 'SEO Technique',
      es: 'SEO Técnico',
    },
    summary: {
      en: 'Fast, mobile-ready, secure foundations built for effortless indexing.',
      fr: 'Des bases rapides, mobiles et sécurisées pour une indexation sans friction.',
      es: 'Bases rápidas, móviles y seguras para facilitar el rastreo e indexación.',
    },
    items: [
      { en: 'Site speed (Core Web Vitals)', fr: 'Vitesse du site (Core Web Vitals)', es: 'Velocidad (Core Web Vitals)' },
      { en: 'Mobile-friendliness', fr: 'Ergonomie mobile', es: 'Optimización móvil' },
      { en: 'XML Sitemap & robots.txt', fr: 'Sitemap XML & robots.txt', es: 'Sitemap XML y robots.txt' },
      { en: 'Canonical URLs', fr: 'URL canoniques', es: 'URLs canónicas' },
      { en: 'Schema markup (JSON-LD)', fr: 'Données structurées Schema (JSON-LD)', es: 'Etiquetas Schema (JSON-LD)' },
      { en: 'Crawling & indexing', fr: 'Exploration & indexation', es: 'Rastreo e indexación' },
      { en: 'HTTPS security', fr: 'Sécurité HTTPS', es: 'Seguridad HTTPS' },
    ],
    route: { page: 'features' },
    cta: { en: 'See technical features', fr: 'Voir les fonctionnalités', es: 'Ver funciones técnicas' },
    accent: '#618EFF',
    icon: Settings,
  },
  {
    id: 'offpage',
    num: '04',
    title: {
      en: 'Off-Page SEO',
      fr: 'SEO Off-Page',
      es: 'SEO Off-Page',
    },
    summary: {
      en: 'Earn external authority, mentions, and trust across the wider web.',
      fr: 'Renforcez votre autorité, vos mentions et votre crédibilité sur tout le web.',
      es: 'Gana autoridad externa, menciones y confianza en todo el ecosistema web.',
    },
    items: [
      { en: 'Backlink building', fr: 'Acquisition de backlinks', es: 'Construcción de backlinks' },
      { en: 'Digital PR', fr: 'Relations presse digitales', es: 'Relaciones públicas digitales' },
      { en: 'Guest posting', fr: 'Articles invités (guest posting)', es: 'Artículos invitados' },
      { en: 'Brand mentions', fr: 'Mentions de marque', es: 'Menciones de marca' },
      { en: 'Social signals', fr: 'Signaux sociaux', es: 'Señales sociales' },
      { en: 'Reddit & forums', fr: 'Reddit & forums spécialisés', es: 'Reddit y foros' },
    ],
    route: { page: 'blog', articleSlug: 'automatic-directory-submissions-annual-verification' },
    cta: { en: 'Learn about authority', fr: 'Découvrir notre approche', es: 'Conoce cómo construir autoridad' },
    accent: '#FF8A5B',
    icon: Link2,
  },
  {
    id: 'local',
    num: '05',
    title: {
      en: 'Local SEO',
      fr: 'SEO Local',
      es: 'SEO Local',
    },
    summary: {
      en: 'Show up first on Google Maps and convert nearby searches into calls.',
      fr: 'Apparaissez en tête sur Google Maps et convertissez les recherches locales en appels.',
      es: 'Aparece primero en Google Maps y convierte búsquedas locales en llamadas.',
    },
    items: [
      { en: 'Google Business Profile', fr: 'Fiche Google Business Profile', es: 'Perfil de Google Business' },
      { en: 'Local citations & directories', fr: 'Citations & annuaires locaux (20→120)', es: 'Citaciones y directorios (20→120)' },
      { en: 'NAP consistency', fr: 'Cohérence NAP (nom, adresse, tél.)', es: 'Coherencia NAP' },
      { en: 'Google reviews management', fr: 'Gestion des avis Google', es: 'Gestión de reseñas Google' },
      { en: 'Local landing & location pages', fr: 'Pages locales & par ville', es: 'Páginas locales y por ubicación' },
    ],
    route: { page: 'service', serviceId: 'local-seo-gmb' },
    cta: { en: 'Explore Local SEO', fr: 'Explorer SEO Local', es: 'Explorar SEO Local' },
    accent: '#2DD4BF',
    icon: MapPin,
  },
  {
    id: 'ai',
    num: '06',
    title: {
      en: 'AI Search (GEO & AEO)',
      fr: 'Recherche IA (GEO & AEO)',
      es: 'Búsqueda IA (GEO y AEO)',
    },
    summary: {
      en: 'Get cited and recommended inside ChatGPT, Gemini, Claude, and Perplexity.',
      fr: 'Soyez cité et recommandé dans ChatGPT, Gemini, Claude et Perplexity.',
      es: 'Consigue citas y recomendaciones en ChatGPT, Gemini, Claude y Perplexity.',
    },
    items: [
      { en: 'Recommended by AI assistants', fr: 'Recommandé par les assistants IA', es: 'Recomendado por asistentes IA' },
      { en: 'ChatGPT answers & visibility', fr: 'Réponses & visibilité ChatGPT', es: 'Respuestas y visibilidad ChatGPT' },
      { en: 'Gemini & Google AI Overviews', fr: 'Gemini & Google AI Overviews', es: 'Gemini y Google AI Overviews' },
      { en: 'Perplexity citations', fr: 'Citations sur Perplexity', es: 'Citas en Perplexity' },
      { en: 'Answer-ready content (AEO)', fr: 'Contenu prêt à répondre (AEO)', es: 'Contenido listo para responder (AEO)' },
      { en: 'Entity & brand signals', fr: 'Signaux d’entité et de marque', es: 'Señales de entidad y marca' },
      { en: 'AI crawler access (llms.txt)', fr: 'Accès robots IA (llms.txt)', es: 'Acceso rastreadores IA (llms.txt)' },
    ],
    route: { page: 'blog', articleSlug: 'ai-visibility-chatgpt-claude-perplexity-gemini' },
    cta: { en: 'Explore AI visibility', fr: 'Explorer la visibilité IA', es: 'Explorar visibilidad IA' },
    accent: '#A78BFA',
    icon: Bot,
  },
];

export function SeoPillarsMapSection({ lang, onNavigate }: SeoPillarsMapSectionProps) {
  const [activeId, setActiveId] = useState<SeoPillar['id']>('local');
  const reveal = useRevealOnScroll(0.08);
  const active = SEO_PILLARS.find((p) => p.id === activeId) ?? SEO_PILLARS[0];

  const handleGo = (route: RouteState) => {
    if (!onNavigate) return;
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      ref={reveal.ref}
      id="seo-complete-map"
      aria-labelledby="seo-complete-map-heading"
      className="relative overflow-hidden bg-white dark:bg-[#05080D] text-[#14213D] dark:text-white border-t border-[#E5EAF1] dark:border-white/10 py-20 lg:py-24"
    >
      <SectionBackdrop variant="canvas" />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionOrnament visible={reveal.visible} />
          <h2
            id="seo-complete-map-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.12] text-[#0B1426] dark:text-white"
          >
            {lang === 'fr' ? (
              <>
                Tout le SEO, Local & IA{' '}
                <span className="bg-gradient-to-r from-[#0E7A6E] via-[#16B8A6] to-[#3B6BFF] dark:from-[#2DD4BF] dark:via-[#618EFF] dark:to-[#2DD4BF] bg-clip-text text-transparent">
                  sur une seule carte.
                </span>
              </>
            ) : lang === 'es' ? (
              <>
                Todo el SEO, Local e IA{' '}
                <span className="bg-gradient-to-r from-[#0E7A6E] via-[#16B8A6] to-[#3B6BFF] dark:from-[#2DD4BF] dark:via-[#618EFF] dark:to-[#2DD4BF] bg-clip-text text-transparent">
                  en un solo mapa.
                </span>
              </>
            ) : (
              <>
                All of SEO, Local & AI Search{' '}
                <span className="bg-gradient-to-r from-[#0E7A6E] via-[#16B8A6] to-[#3B6BFF] dark:from-[#2DD4BF] dark:via-[#618EFF] dark:to-[#2DD4BF] bg-clip-text text-transparent">
                  in one clear map.
                </span>
              </>
            )}
          </h2>
          <p className="mt-3 text-base text-[#475569] dark:text-slate-300 leading-relaxed max-w-2xl">
            {lang === 'fr'
              ? 'Les 6 piliers réunis pour être trouvé sur Google, Google Maps, ChatGPT, Claude, Perplexity et Gemini — déjà intégrés dans l’architecture de LocalBoost.'
              : lang === 'es'
              ? 'Los 6 pilares reunidos para aparecer en Google, Google Maps, ChatGPT, Claude, Perplexity y Gemini — ya integrados en la arquitectura de LocalBoost.'
              : 'All 6 pillars that get your business found on Google, Google Maps, ChatGPT, Claude, Perplexity, and Gemini — built directly into LocalBoost.'}
          </p>
        </div>

        {/* Interactive Hub-and-Branch Map (Desktop) + Clean Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail: Central Node + 6 Selectable Branches */}
          <div className="lg:col-span-5 relative">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0B1426] dark:bg-[#16B8A6] text-white dark:text-[#0B1426] font-display text-xs font-extrabold tracking-tight shadow-md">
                SEO·IA
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0B1426] dark:text-white">
                  {lang === 'fr' ? 'Architecture complète' : lang === 'es' ? 'Arquitectura completa' : 'Complete Search Map'}
                </p>
                <p className="text-xs text-[#64748B] dark:text-slate-400">
                  {lang === 'fr'
                    ? 'Sélectionnez un pilier pour voir chaque levier'
                    : lang === 'es'
                    ? 'Selecciona un pilar para explorar cada factor'
                    : 'Select any pillar to inspect every factor'}
                </p>
              </div>
            </div>

            <div className="relative pl-6 border-l-2 border-dashed border-[#CBD5E1] dark:border-white/15 space-y-2.5">
              {SEO_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                const isActive = pillar.id === activeId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveId(pillar.id)}
                    onMouseEnter={() => setActiveId(pillar.id)}
                    aria-pressed={isActive}
                    className={`group relative w-full text-left flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 transition-all duration-200 ${
                      isActive
                        ? 'border-[#16B8A6] bg-[#F0FDFA] dark:bg-[#0D1A1F] shadow-sm'
                        : 'border-[#E5EAF1] dark:border-[#1D232D] bg-[#F7F9FC] dark:bg-[#0B0F16] hover:border-[#16B8A6]/50'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1/2 -translate-y-1/2 h-[2px] w-6 transition-colors"
                      style={{ backgroundColor: isActive ? pillar.accent : 'rgba(148,163,184,0.45)' }}
                    />
                    <span className="flex items-center gap-3 min-w-0">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                        style={{
                          backgroundColor: isActive ? pillar.accent : 'rgba(20,33,61,0.06)',
                          color: isActive ? '#0B1426' : '#64748B',
                        }}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-sm font-bold text-[#0B1426] dark:text-white truncate">
                          {pillar.num}. {t(pillar.title, lang)}
                        </span>
                        <span className="block text-[11px] text-[#64748B] dark:text-slate-400">
                          {pillar.items.length}{' '}
                          {lang === 'fr' ? 'leviers actifs' : lang === 'es' ? 'factores clave' : 'core factors'}
                        </span>
                      </span>
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        isActive ? 'text-[#0E7A6E] dark:text-[#2DD4BF] translate-x-0.5' : 'text-[#94A3B8]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Focused Pillar Breakdown + All 6 Overview Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-[#F7F9FC] dark:bg-[#0B0F16] p-6 sm:p-8 shadow-sm">
              <div className="flex items-start justify-between gap-4 border-b border-[#E5EAF1] dark:border-white/10 pb-5">
                <div>
                  <p className="font-mono-data text-xs font-bold" style={{ color: active.accent }}>
                    {active.num} / 06
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0B1426] dark:text-white">
                    {t(active.title, lang)}
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] dark:text-slate-300 leading-relaxed max-w-xl">
                    {t(active.summary, lang)}
                  </p>
                </div>
              </div>

              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {active.items.map((item) => (
                  <li
                    key={item.en}
                    className="flex items-start gap-2.5 rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#05080D] px-4 py-3 text-sm font-medium text-[#14213D] dark:text-slate-200"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 mt-0.5"
                      style={{ color: active.accent }}
                      aria-hidden="true"
                    />
                    <span>{t(item, lang)}</span>
                  </li>
                ))}
              </ul>

              {onNavigate && (
                <div className="mt-6 pt-5 border-t border-[#E5EAF1] dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => handleGo(active.route)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-4 py-2.5 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
                  >
                    <span>{t(active.cta, lang)}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Compact full-map index so crawlers & readers see all 6 pillars + items at once */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {SEO_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  onClick={() => setActiveId(pillar.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(pillar.id);
                    }
                  }}
                  className={`cursor-pointer rounded-xl border p-4 transition-colors ${
                    pillar.id === activeId
                      ? 'border-[#16B8A6] bg-[#F0FDFA]/70 dark:bg-[#0D1A1F]'
                      : 'border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] hover:border-[#16B8A6]/45'
                  }`}
                >
                  <p className="font-display text-xs font-bold text-[#0B1426] dark:text-white flex items-center gap-2">
                    <span
                      className="inline-block h-2 w-2 rounded-full shrink-0"
                      style={{ backgroundColor: pillar.accent }}
                      aria-hidden="true"
                    />
                    <span>{t(pillar.title, lang)}</span>
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#64748B] dark:text-slate-400">
                    {pillar.items.map((it) => t(it, lang)).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
