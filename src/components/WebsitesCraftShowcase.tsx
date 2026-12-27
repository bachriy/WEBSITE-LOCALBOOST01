import { useState } from 'react';
import { Check, Code2, Layers, Sparkles } from 'lucide-react';
import { ASSETS } from '../data/assets';
import type { Lang, LocalizedText } from '../types/site';
import type { StructurePreviewId } from '../types/websiteBuilder';
import { t } from '../data/translations';
import { RevealBlock } from './SectionMotion';

export type CraftStructureId =
  | 'chene-07'
  | 'solenne-05'
  | 'celeste-13'
  | 'moreau-11'
  | 'clearsmile-04'
  | 'lame-08'
  | 'craftline-06';

interface WebsitesCraftShowcaseProps {
  lang: Lang;
  onOpenStructure: (id: StructurePreviewId) => void;
}

interface FanSiteItem {
  id: CraftStructureId;
  name: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  image: string;
  accent: string;
  cardBg: string;
  cardText: string;
  isDark: boolean;
  ctaLabel: LocalizedText;
  stats?: { value: string; label: LocalizedText }[];
}

const FAN_SITES: FanSiteItem[] = [
  {
    id: 'chene-07',
    name: 'Chêne & Atelier',
    title: {
      en: 'Crafted Interior Woodwork',
      fr: 'Menuiserie & mobilier sur mesure',
      es: 'Carpintería y muebles a medida',
    },
    subtitle: {
      en: 'Warm showroom gallery with quote requests',
      fr: 'Galerie chaleureuse avec demande de devis',
      es: 'Galería cálida con solicitud de presupuesto',
    },
    image: ASSETS.structWoodwork07,
    accent: '#D97706',
    cardBg: '#FFFFFF',
    cardText: '#14213D',
    isDark: false,
    ctaLabel: { en: 'View collection', fr: 'Voir la collection', es: 'Ver colección' },
  },
  {
    id: 'solenne-05',
    name: 'Solenne Skin',
    title: {
      en: 'New Signature Collection',
      fr: 'Nouvelle collection boutique',
      es: 'Nueva colección de tienda',
    },
    subtitle: {
      en: 'Clean product cards and express checkout',
      fr: 'Fiches produits claires et commande rapide',
      es: 'Fichas de producto y compra rápida',
    },
    image: ASSETS.structSkincare05,
    accent: '#E11D48',
    cardBg: '#FFFFFF',
    cardText: '#14213D',
    isDark: false,
    ctaLabel: { en: 'Explore packs', fr: 'Explorer les packs', es: 'Explorar packs' },
  },
  {
    id: 'celeste-13',
    name: 'Maison Céleste',
    title: {
      en: 'Your Celebration Starts Here',
      fr: 'Votre événement commence ici',
      es: 'Tu celebración empieza aquí',
    },
    subtitle: {
      en: 'Editorial layout for planners & venues',
      fr: 'Mise en page éditoriale pour créateurs',
      es: 'Diseño editorial para organizadores',
    },
    image: ASSETS.structWedding13,
    accent: '#B45309',
    cardBg: '#FAF8F5',
    cardText: '#1F2937',
    isDark: false,
    ctaLabel: { en: 'See packages', fr: 'Voir les formules', es: 'Ver paquetes' },
  },
  {
    id: 'moreau-11',
    name: 'Moreau & Associés',
    title: {
      en: 'A trusted partner for your growth',
      fr: 'Un partenaire fiable pour votre entreprise',
      es: 'Un aliado de confianza para tu negocio',
    },
    subtitle: {
      en: 'High-trust homepage with video, proof metrics and direct booking.',
      fr: 'Page d’accueil à forte confiance avec vidéo, chiffres clés et prise de rendez-vous.',
      es: 'Portada de confianza con vídeo, métricas clave y reserva directa.',
    },
    image: ASSETS.structLawyer11,
    accent: '#2563EB',
    cardBg: '#FFFFFF',
    cardText: '#0F172A',
    isDark: false,
    ctaLabel: { en: 'Learn more', fr: 'Découvrir', es: 'Saber más' },
    stats: [
      { value: '15+', label: { en: 'Years experience', fr: 'Ans d’expérience', es: 'Años experiencia' } },
      { value: '3k+', label: { en: 'Clients served', fr: 'Clients accompagnés', es: 'Clientes' } },
      { value: '99%', label: { en: 'Satisfaction', fr: 'Satisfaction', es: 'Satisfacción' } },
    ],
  },
  {
    id: 'clearsmile-04',
    name: 'ClearSmile Dental',
    title: {
      en: 'Modern Patient Care',
      fr: 'Soins & rendez-vous en ligne',
      es: 'Atención y citas en línea',
    },
    subtitle: {
      en: 'Clear rates, emergency banner and booking',
      fr: 'Tarifs clairs, urgences et réservation',
      es: 'Tarifas claras, urgencias y reserva',
    },
    image: ASSETS.structDentist04,
    accent: '#0E7A6E',
    cardBg: '#0F172A',
    cardText: '#FFFFFF',
    isDark: true,
    ctaLabel: { en: 'Book visit', fr: 'Prendre RDV', es: 'Pedir cita' },
  },
  {
    id: 'lame-08',
    name: 'Atelier Lame & Fils',
    title: {
      en: 'Precision Cuts & Grooming',
      fr: 'Salon & réservations express',
      es: 'Salón y reservas rápidas',
    },
    subtitle: {
      en: 'Moody portrait hero with live slot picker',
      fr: 'Portrait signature et réservation rapide',
      es: 'Retrato editorial y cita rápida',
    },
    image: ASSETS.artisanBarberBusy,
    accent: '#EA580C',
    cardBg: '#121214',
    cardText: '#FFFFFF',
    isDark: true,
    ctaLabel: { en: 'View services', fr: 'Voir les soins', es: 'Ver servicios' },
  },
  {
    id: 'craftline-06',
    name: 'CraftLine Rénovation',
    title: {
      en: 'Smart Renovations for Local Homes',
      fr: 'Rénovation & devis instantanés',
      es: 'Reformas y presupuestos rápidos',
    },
    subtitle: {
      en: 'Bright service tiles for local contractors',
      fr: 'Blocs services clairs pour artisans locaux',
      es: 'Bloques claros para profesionales locales',
    },
    image: ASSETS.structRenovInterior06,
    accent: '#0284C7',
    cardBg: '#FFFFFF',
    cardText: '#14213D',
    isDark: false,
    ctaLabel: { en: 'Get quote', fr: 'Demander un devis', es: 'Pedir presupuesto' },
  },
];

interface EditorItem {
  id: string;
  name: string;
  summary: LocalizedText;
}

const EDITORS: EditorItem[] = [
  {
    id: 'gutenberg',
    name: 'Gutenberg',
    summary: {
      en: 'Lightweight native editor so your team edits headlines, rates, and photos in seconds without breaking layouts.',
      fr: 'Éditeur natif ultra-léger pour modifier vos titres, tarifs et photos en quelques secondes sans jamais casser la mise en page.',
      es: 'Editor nativo ligero para actualizar textos, tarifas y fotos en segundos sin alterar el diseño.',
    },
  },
  {
    id: 'elementor',
    name: 'Elementor',
    summary: {
      en: 'Flexible drag-and-drop sections pre-configured with your LocalBoost brand kit, fonts, and conversion blocks.',
      fr: 'Sections visuelles glisser-déposer préconfigurées avec votre charte LocalBoost, vos typographies et vos blocs de conversion.',
      es: 'Secciones visuales listas con tu identidad de marca, tipografías y bloques de conversión.',
    },
  },
  {
    id: 'woocommerce',
    name: 'WooCommerce',
    summary: {
      en: 'Ready for online bookings, service packages, gift cards, and secure checkout integrated directly with your shop.',
      fr: 'Prêt pour vos packs de services, cartes cadeaux, réservations et paiements en ligne reliés à votre boutique.',
      es: 'Listo para packs de servicios, tarjetas regalo, reservas y pagos seguros en tu tienda.',
    },
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    summary: {
      en: 'Full ownership and easy daily publishing for new articles, local city pages, and customer reviews.',
      fr: 'Propriété complète et publication autonome pour vos nouveaux articles, pages locales et avis clients.',
      es: 'Propiedad total y publicación sencilla para tus artículos, páginas locales y reseñas.',
    },
  },
];

const CUSTOMIZER_PALETTES = [
  { id: 'teal', name: { en: 'LocalBoost Teal', fr: 'Turquoise LocalBoost', es: 'Turquesa' }, primary: '#0E7A6E', accent: '#16B8A6', soft: '#E6F7F5', blobA: '#5EEAD4', blobB: '#0E7A6E' },
  { id: 'sunset', name: { en: 'Warm Coral', fr: 'Corail chaleureux', es: 'Coral cálido' }, primary: '#E15A47', accent: '#FDBA74', soft: '#FFF4ED', blobA: '#FDBA74', blobB: '#F472B6' },
  { id: 'cobalt', name: { en: 'Studio Cobalt', fr: 'Cobalt studio', es: 'Cobalto' }, primary: '#1D4ED8', accent: '#38BDF8', soft: '#EFF6FF', blobA: '#93C5FD', blobB: '#1D4ED8' },
  { id: 'emerald', name: { en: 'Fresh Sage', fr: 'Sauge naturelle', es: 'Salvia' }, primary: '#047857', accent: '#34D399', soft: '#ECFDF5', blobA: '#6EE7B7', blobB: '#065F46' },
  { id: 'navy', name: { en: 'Executive Navy', fr: 'Marine prestige', es: 'Marino' }, primary: '#14213D', accent: '#64748B', soft: '#F1F5F9', blobA: '#94A3B8', blobB: '#1E3A8A' },
];

const CUSTOMIZER_IMAGES = [
  { id: 'clinic', label: { en: 'Studio', fr: 'Studio', es: 'Estudio' }, src: ASSETS.structClinicRoom04 },
  { id: 'interior', label: { en: 'Interior', fr: 'Intérieur', es: 'Interior' }, src: ASSETS.structRenovInterior06 },
  { id: 'storefront', label: { en: 'Shop', fr: 'Boutique', es: 'Tienda' }, src: ASSETS.blogStreetfront },
];

const CUSTOMIZER_PATTERNS = [
  { id: 'dots' as const, label: { en: 'Dots', fr: 'Points', es: 'Puntos' } },
  { id: 'grid' as const, label: { en: 'Grid', fr: 'Grille', es: 'Cuadrícula' } },
  { id: 'diagonal' as const, label: { en: 'Lines', fr: 'Lignes', es: 'Líneas' } },
];

function EditorMark({ id }: { id: string }) {
  if (id === 'gutenberg') {
    return (
      <div className="h-12 w-12 rounded-xl border-2 border-[#14213D] flex items-center justify-center bg-[#F8FAFC]">
        <span className="font-serif text-2xl font-bold text-[#14213D] leading-none">G</span>
      </div>
    );
  }
  if (id === 'elementor') {
    return (
      <div className="h-12 w-12 rounded-full bg-[#14213D] flex items-center justify-center">
        <div className="flex items-center gap-1">
          <span className="block h-5 w-1 bg-white rounded-[1px]" />
          <div className="flex flex-col gap-1">
            <span className="block h-1 w-2.5 bg-white rounded-[1px]" />
            <span className="block h-1 w-2.5 bg-white rounded-[1px]" />
            <span className="block h-1 w-2.5 bg-white rounded-[1px]" />
          </div>
        </div>
      </div>
    );
  }
  if (id === 'woocommerce') {
    return (
      <div className="h-12 w-12 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] flex items-center justify-center">
        <svg viewBox="0 0 28 20" className="h-5 w-7 text-[#4F46E5]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 4h3l3 10h12l3-7H7" />
          <circle cx="10" cy="17" r="1.5" fill="currentColor" stroke="none" />
          <circle cx="19" cy="17" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      </div>
    );
  }
  return (
    <div className="h-12 w-12 rounded-full border-2 border-[#0E7A6E] flex items-center justify-center bg-[#F0FDFA]">
      <span className="font-serif text-xl font-bold text-[#0E7A6E] leading-none">W</span>
    </div>
  );
}

export function ShowcaseFanSection({ lang, onOpenStructure }: WebsitesCraftShowcaseProps) {
  const [focusedFanId, setFocusedFanId] = useState<CraftStructureId>('moreau-11');

  return (
      <section className="rounded-2xl overflow-hidden border border-[#1E293B] bg-[#060E33] relative text-white">
        {/* Vertical ribbed architectural backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(90deg, #041E72 0%, #07195A 8%, #041245 16%, #07133B 25%, #050B26 42%, #070C22 50%, #050B26 58%, #07133B 75%, #041245 84%, #07195A 92%, #041E72 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(59,130,246,0.18) 0px, rgba(59,130,246,0.03) 1px, transparent 2px, transparent 64px)',
          }}
        />

        <div className="relative z-10 px-6 pt-12 sm:px-10 sm:pt-14 text-center space-y-3 max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-balance lb-headline-enter-right">
            {lang === 'fr'
              ? 'Une architecture pensée pour convaincre, quel que soit votre secteur.'
              : lang === 'es'
              ? 'Una arquitectura pensada para convertir en cualquier sector.'
              : 'A tailored storefront layout designed to win clients in any industry.'}
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {lang === 'fr'
              ? 'Artisans, boutiques locales, cabinets ou studios : chaque modèle associe identité visuelle soignée, lecture mobile fluide et appel à l’action direct.'
              : lang === 'es'
              ? 'Desde comercios locales hasta estudios y clínicas: cada modelo combina imagen profesional y conversión directa.'
              : 'From local shops and clinics to trades and studios, every template pairs sharp visual trust with direct quote and booking flows.'}
          </p>
        </div>

        {/* 7 Fanned mini-site frames ascending toward center */}
        <div className="relative z-10 mt-10 px-3 sm:px-6">
          <div className="flex items-end justify-center max-w-[1160px] mx-auto overflow-hidden pb-0">
            {FAN_SITES.map((site, idx) => {
              const dist = Math.abs(idx - 3);
              const isCenter = idx === 3;
              const isFocused = site.id === focusedFanId;
              const widthClass =
                dist === 0
                  ? 'w-[210px] sm:w-[270px] lg:w-[310px]'
                  : dist === 1
                  ? 'w-[140px] sm:w-[190px] lg:w-[225px]'
                  : dist === 2
                  ? 'hidden sm:block sm:w-[145px] lg:w-[185px]'
                  : 'hidden lg:block lg:w-[155px]';
              const heightClass =
                dist === 0
                  ? 'h-[310px] sm:h-[385px]'
                  : dist === 1
                  ? 'h-[245px] sm:h-[310px]'
                  : dist === 2
                  ? 'h-[205px] sm:h-[255px]'
                  : 'h-[195px]';
              const overlapClass =
                idx === 0
                  ? ''
                  : idx <= 3
                  ? '-ml-6 sm:-ml-10 lg:-ml-12'
                  : '-ml-6 sm:-ml-10 lg:-ml-12';
              const zIndex = isFocused ? 40 : 30 - dist * 5;

              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => {
                    if (isFocused) {
                      onOpenStructure(site.id);
                    } else {
                      setFocusedFanId(site.id);
                    }
                  }}
                  style={{
                    zIndex,
                    backgroundColor: site.cardBg,
                    color: site.cardText,
                  }}
                  className={`lb-keep-light group relative shrink-0 rounded-t-lg shadow-2xl border overflow-hidden text-left transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] ${widthClass} ${heightClass} ${overlapClass} ${
                    isFocused
                      ? 'border-[#16B8A6] -translate-y-2'
                      : 'border-white/15 hover:-translate-y-1.5'
                  }`}
                >
                  {/* Tiny simulated site header */}
                  <div
                    className={`flex items-center justify-between px-3 py-2 text-[9px] border-b ${
                      site.isDark || isCenter
                        ? 'bg-[#0F172A] text-white/90 border-white/10'
                        : 'bg-white text-slate-600 border-slate-100'
                    }`}
                  >
                    <span className="font-bold truncate max-w-[100px]">{site.name}</span>
                    <span
                      className="rounded px-1.5 py-0.5 text-[8px] font-semibold text-white shrink-0"
                      style={{ backgroundColor: site.accent }}
                    >
                      {t(site.ctaLabel, lang)}
                    </span>
                  </div>

                  {/* Mini hero section */}
                  {isCenter ? (
                    <div className="flex flex-col h-full">
                      <div className="bg-[#111C35] text-white px-4 pt-4 pb-3 space-y-2">
                        <p className="font-display text-sm sm:text-base font-extrabold leading-tight">
                          {t(site.title, lang)}
                        </p>
                        <div className="relative h-24 sm:h-32 rounded-md overflow-hidden border border-white/15 mt-2">
                          <img
                            src={site.image}
                            alt={site.name}
                            referrerPolicy="no-referrer"
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                            <span className="h-7 w-7 rounded-full bg-white text-[#111C35] flex items-center justify-center shadow">
                              <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 ml-0.5" fill="currentColor">
                                <polygon points="2,1 11,6 2,11" />
                              </svg>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="p-4 flex-1 bg-white text-[#0F172A] space-y-3">
                        <p className="font-display text-xs font-bold leading-snug">
                          {lang === 'fr'
                            ? 'L’essentiel sur votre savoir-faire'
                            : lang === 'es'
                            ? 'Lo esencial de nuestro trabajo'
                            : 'Built to earn local trust'}
                        </p>
                        <p className="text-[10px] text-slate-500 leading-relaxed line-clamp-3">
                          {t(site.subtitle, lang)}
                        </p>
                        {site.stats && (
                          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                            {site.stats.map((st) => (
                              <div key={st.value}>
                                <p className="font-display text-sm font-extrabold text-[#14213D] tabular-nums">
                                  {st.value}
                                </p>
                                <p className="text-[8px] text-slate-500 leading-tight">{t(st.label, lang)}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col h-full">
                      <div className="relative h-[58%] overflow-hidden">
                        <img
                          src={site.image}
                          alt={site.name}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex flex-col justify-end p-2.5">
                          <p className="font-display text-[11px] font-bold text-white leading-tight line-clamp-2">
                            {t(site.title, lang)}
                          </p>
                        </div>
                      </div>
                      <div className="p-2.5 space-y-1.5 flex-1">
                        <p className={`text-[9px] leading-snug line-clamp-2 ${site.isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                          {t(site.subtitle, lang)}
                        </p>
                        <span
                          className="inline-block h-1.5 w-10 rounded-full"
                          style={{ backgroundColor: site.accent }}
                        />
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>
  );
}

export function CompatibleEditorsSection({ lang }: { lang: Lang }) {
  const [activeEditorId, setActiveEditorId] = useState<string>('gutenberg');
  const activeEditor = EDITORS.find((e) => e.id === activeEditorId) ?? EDITORS[0];

  return (
      <section className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] px-6 py-12 sm:p-14 text-center space-y-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]"
        />
        <RevealBlock variant="slide-right" className="max-w-xl mx-auto space-y-2.5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white text-balance">
            <span className="font-normal block text-xl sm:text-2xl text-[#475569] dark:text-slate-400 mb-1">
              {lang === 'fr'
                ? 'Conçu pour fonctionner avec'
                : lang === 'es'
                ? 'Diseñado para funcionar con'
                : 'Built to work with'}
            </span>
            {lang === 'fr'
              ? 'Vos éditeurs de pages préférés'
              : lang === 'es'
              ? 'Tus editores visuales favoritos'
              : 'Your favorite page builders'}
          </h2>
          <p className="text-sm text-[#64748B] leading-relaxed">
            {lang === 'fr'
              ? 'Nos boutiques et sites vitrines sont prêts pour les outils WordPress les plus reconnus — vous gardez la liberté de faire évoluer chaque page à tout moment.'
              : lang === 'es'
              ? 'Nuestros sitios funcionan con los principales editores para que gestiones cada página con total libertad.'
              : 'Our storefronts and service sites are structured around the most trusted editors, so your team can publish ambitious updates anytime.'}
          </p>
        </RevealBlock>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-4xl mx-auto">
          {EDITORS.map((editor, idx) => {
            const isSelected = editor.id === activeEditorId;
            return (
              <RevealBlock key={editor.id} variant="depth" delayMs={idx * 70}>
                <button
                  type="button"
                  onClick={() => setActiveEditorId(editor.id)}
                  className={`w-full rounded-2xl border p-6 sm:p-8 flex flex-col items-center justify-center gap-3.5 transition-all duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16B8A6] ${
                    isSelected
                      ? 'bg-[#F0FDFA] dark:bg-[#072220] border-[#16B8A6] -translate-y-0.5 shadow-lg shadow-[#16B8A6]/10'
                      : 'bg-white dark:bg-[#0D121A] border-[#E5EAF1] dark:border-[#1F2735] hover:border-[#16B8A6]/60'
                  }`}
                >
                  <EditorMark id={editor.id} />
                  <span className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                    {editor.name}
                  </span>
                </button>
              </RevealBlock>
            );
          })}
        </div>

        <p className="text-sm text-[#475569] dark:text-slate-300 max-w-2xl mx-auto leading-relaxed pt-1">
          <span className="font-semibold text-[#14213D] dark:text-white">{activeEditor.name} · </span>
          {t(activeEditor.summary, lang)}
        </p>
      </section>
  );
}

export function ColorCustomizerSection({ lang }: { lang: Lang }) {
  const [inspectorTab, setInspectorTab] = useState<'color' | 'pattern' | 'image'>('image');
  const [paletteId, setPaletteId] = useState<string>('sunset');
  const [patternId, setPatternId] = useState<'dots' | 'grid' | 'diagonal'>('dots');
  const [imageId, setImageId] = useState<string>('clinic');
  const [bgRepeat, setBgRepeat] = useState<'no-repeat' | 'repeat'>('no-repeat');
  const [bgSize, setBgSize] = useState<'auto' | 'cover' | 'contain'>('cover');
  const [bgAttach, setBgAttach] = useState<'scroll' | 'fixed'>('scroll');

  const activePalette = CUSTOMIZER_PALETTES.find((p) => p.id === paletteId) ?? CUSTOMIZER_PALETTES[1];
  const activeImage = CUSTOMIZER_IMAGES.find((img) => img.id === imageId) ?? CUSTOMIZER_IMAGES[0];

  const getPatternBackground = (): string => {
    if (patternId === 'grid') {
      return `linear-gradient(to right, ${activePalette.primary}22 1px, transparent 1px), linear-gradient(to bottom, ${activePalette.primary}22 1px, transparent 1px)`;
    }
    if (patternId === 'diagonal') {
      return `repeating-linear-gradient(45deg, ${activePalette.primary}20 0px, ${activePalette.primary}20 2px, transparent 2px, transparent 14px)`;
    }
    return `radial-gradient(${activePalette.primary}38 1.5px, transparent 1.5px)`;
  };

  return (
      <section className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-12 items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]"
        />
        <div className="lg:col-span-5 space-y-6">
          <RevealBlock variant="slide-right" className="space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white text-balance leading-tight">
              {lang === 'fr'
                ? 'Couleurs et arrière-plans sur mesure'
                : lang === 'es'
                ? 'Colores y fondos a medida'
                : 'Colors and backgrounds tailored to you'}
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              {lang === 'fr'
                ? 'Testez vos ambiances en direct : nous vous offrons un contrôle clair sur vos palettes, motifs et arrière-plans photo sur l’ensemble de votre boutique.'
                : lang === 'es'
                ? 'Gestiona y personaliza tus paletas de colores, tramas e imágenes de fondo allí donde lo necesites.'
                : 'Preview palettes, patterns, and background imagery live — giving you clear control over your brand look right where you need it.'}
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#E5EAF1] dark:border-[#1D232D]">
            <div className="space-y-1.5 pt-4">
              <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Palettes harmonisées' : lang === 'es' ? 'Paletas globales' : 'Color palettes'}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                {lang === 'fr'
                  ? 'Partez de nos combinaisons équilibrées ou appliquez vos propres couleurs de marque.'
                  : lang === 'es'
                  ? 'Elige entre paletas predefinidas o aplica tus propios colores de marca.'
                  : 'Choose from curated palettes or lock in your own official brand colors.'}
              </p>
            </div>
            <div className="space-y-1.5 pt-4">
              <h3 className="font-display text-sm font-bold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Global ou par section' : lang === 'es' ? 'Global o por sección' : 'Global or local'}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 leading-relaxed">
                {lang === 'fr'
                  ? 'Ajustez l’apparence globale en un clic ou personnalisez une section clé localement.'
                  : lang === 'es'
                  ? 'Cambia el estilo globalmente o adapta cada bloque de forma independiente.'
                  : 'Update styles across every page at once, or tailor any single section locally.'}
              </p>
            </div>
          </div>
        </div>

        {/* Right: interactive canvas + floating inspector card */}
        <div
          className="lg:col-span-7 relative rounded-2xl border border-[#E5EAF1] p-6 sm:p-10 min-h-[410px] flex items-center justify-center overflow-hidden transition-colors duration-300"
          style={{
            backgroundColor: activePalette.soft,
            backgroundImage: inspectorTab === 'pattern' ? getPatternBackground() : undefined,
            backgroundSize: patternId === 'dots' ? '22px 22px' : patternId === 'grid' ? '32px 32px' : undefined,
          }}
        >
          {/* Decorative organic color orbs reflecting selected palette */}
          <div
            aria-hidden="true"
            className="h-36 w-36 rounded-full absolute -top-6 left-6 opacity-80 transition-colors duration-300"
            style={{ background: `linear-gradient(135deg, ${activePalette.blobA}, ${activePalette.blobB})` }}
          />
          <div
            aria-hidden="true"
            className="h-24 w-24 rounded-full absolute bottom-8 left-12 opacity-75 transition-colors duration-300"
            style={{ background: `linear-gradient(135deg, ${activePalette.accent}, ${activePalette.primary})` }}
          />
          <div
            aria-hidden="true"
            className="h-28 w-28 rounded-full absolute -bottom-8 right-10 opacity-70 blur-xl transition-colors duration-300"
            style={{ backgroundColor: activePalette.blobB }}
          />
          <div
            aria-hidden="true"
            className="hidden sm:block h-14 w-14 rounded-full absolute top-10 right-10 border-4 border-white overflow-hidden shadow-md"
          >
            <img
              src={activeImage.src}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Floating inspector card */}
          <div className="relative z-10 w-full max-w-[300px] rounded-xl bg-white border border-[#E5EAF1] shadow-xl overflow-hidden text-[#14213D]">
            {/* Tabs: Color / Pattern / Image */}
            <div className="grid grid-cols-3 border-b border-[#E5EAF1] text-xs font-semibold">
              {[
                { id: 'color' as const, label: lang === 'fr' ? 'Couleur' : lang === 'es' ? 'Color' : 'Color' },
                { id: 'pattern' as const, label: lang === 'fr' ? 'Motif' : lang === 'es' ? 'Trama' : 'Pattern' },
                { id: 'image' as const, label: lang === 'fr' ? 'Image' : lang === 'es' ? 'Imagen' : 'Image' },
              ].map((tab) => {
                const isActive = inspectorTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setInspectorTab(tab.id)}
                    className={`py-2.5 transition-colors border-b-2 ${
                      isActive
                        ? 'text-[#14213D] border-[#2563EB]'
                        : 'text-[#64748B] border-transparent hover:text-[#14213D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="p-4 space-y-4">
              {inspectorTab === 'color' && (
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold text-[#64748B]">
                    {lang === 'fr' ? 'Palettes actives' : lang === 'es' ? 'Paletas activas' : 'Active palettes'}
                  </p>
                  <div className="space-y-2">
                    {CUSTOMIZER_PALETTES.map((pal) => {
                      const active = pal.id === paletteId;
                      return (
                        <button
                          key={pal.id}
                          type="button"
                          onClick={() => setPaletteId(pal.id)}
                          className={`w-full flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#2563EB] bg-[#EFF6FF] text-[#14213D]'
                              : 'border-[#E5EAF1] text-[#475569] hover:border-[#94A3B8]'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="flex -space-x-1">
                              <span className="h-3.5 w-3.5 rounded-full border border-white" style={{ backgroundColor: pal.primary }} />
                              <span className="h-3.5 w-3.5 rounded-full border border-white" style={{ backgroundColor: pal.accent }} />
                            </span>
                            <span>{t(pal.name, lang)}</span>
                          </span>
                          {active && <Check className="h-3.5 w-3.5 text-[#2563EB]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {inspectorTab === 'pattern' && (
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold text-[#64748B]">
                    {lang === 'fr' ? 'Style de motif' : lang === 'es' ? 'Estilo de trama' : 'Pattern texture'}
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {CUSTOMIZER_PATTERNS.map((pat) => (
                      <button
                        key={pat.id}
                        type="button"
                        onClick={() => setPatternId(pat.id)}
                        className={`rounded-lg border py-2 text-xs font-semibold transition-colors ${
                          patternId === pat.id
                            ? 'bg-[#2563EB] text-white border-[#2563EB]'
                            : 'bg-white text-[#475569] border-[#E5EAF1] hover:border-[#94A3B8]'
                        }`}
                      >
                        {t(pat.label, lang)}
                      </button>
                    ))}
                  </div>
                  <div className="pt-2 space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#64748B]">
                      {lang === 'fr' ? 'Teinte principale' : lang === 'es' ? 'Color base' : 'Accent tint'}
                    </p>
                    <div className="flex items-center gap-2">
                      {CUSTOMIZER_PALETTES.map((pal) => (
                        <button
                          key={pal.id}
                          type="button"
                          onClick={() => setPaletteId(pal.id)}
                          aria-label={t(pal.name, lang)}
                          className={`h-6 w-6 rounded-full border-2 transition-transform ${
                            paletteId === pal.id ? 'border-[#14213D] scale-110' : 'border-white'
                          }`}
                          style={{ backgroundColor: pal.primary }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {inspectorTab === 'image' && (
                <div className="space-y-3.5">
                  <div className="h-24 rounded-lg overflow-hidden border border-[#E5EAF1] bg-[#F8FAFC] relative">
                    <div
                      className="h-full w-full transition-all duration-300"
                      style={{
                        backgroundImage: `url(${activeImage.src})`,
                        backgroundRepeat: bgRepeat,
                        backgroundSize: bgSize === 'cover' ? 'cover' : bgSize === 'contain' ? 'contain' : 'auto',
                        backgroundPosition: 'center',
                        transform: bgAttach === 'fixed' ? 'scale(1.12)' : 'scale(1)',
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    {CUSTOMIZER_IMAGES.map((img) => (
                      <button
                        key={img.id}
                        type="button"
                        onClick={() => setImageId(img.id)}
                        className={`rounded-md border py-1.5 text-[11px] font-semibold transition-colors ${
                          img.id === imageId
                            ? 'border-[#2563EB] bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'border-[#E5EAF1] text-[#64748B] hover:text-[#14213D]'
                        }`}
                      >
                        {t(img.label, lang)}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#64748B]">
                      {lang === 'fr' ? 'Répétition' : lang === 'es' ? 'Repetición' : 'Background repeat'}
                    </p>
                    <div className="grid grid-cols-2 rounded-lg border border-[#E5EAF1] overflow-hidden text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setBgRepeat('no-repeat')}
                        className={`py-1.5 ${bgRepeat === 'no-repeat' ? 'bg-[#2563EB] text-white' : 'text-[#475569]'}`}
                      >
                        {lang === 'fr' ? 'Non' : 'No Repeat'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBgRepeat('repeat')}
                        className={`py-1.5 border-l border-[#E5EAF1] ${bgRepeat === 'repeat' ? 'bg-[#2563EB] text-white' : 'text-[#475569]'}`}
                      >
                        {lang === 'fr' ? 'Répéter' : 'Repeat'}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#64748B]">
                      {lang === 'fr' ? 'Taille d’affichage' : lang === 'es' ? 'Tamaño' : 'Background size'}
                    </p>
                    <div className="grid grid-cols-3 rounded-lg border border-[#E5EAF1] overflow-hidden text-[11px] font-semibold">
                      {[
                        { id: 'auto' as const, label: 'Auto' },
                        { id: 'cover' as const, label: lang === 'fr' ? 'Couvrir' : lang === 'es' ? 'Cubrir' : 'Cover' },
                        { id: 'contain' as const, label: lang === 'fr' ? 'Contenir' : lang === 'es' ? 'Ajustar' : 'Contain' },
                      ].map((opt, idx) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setBgSize(opt.id)}
                          className={`py-1.5 ${idx > 0 ? 'border-l border-[#E5EAF1]' : ''} ${
                            bgSize === opt.id ? 'bg-[#2563EB] text-white' : 'text-[#475569]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold text-[#64748B]">
                      {lang === 'fr' ? 'Comportement' : lang === 'es' ? 'Fijación' : 'Attachment'}
                    </p>
                    <div className="grid grid-cols-2 rounded-lg border border-[#E5EAF1] overflow-hidden text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setBgAttach('scroll')}
                        className={`py-1.5 ${bgAttach === 'scroll' ? 'bg-[#2563EB] text-white' : 'text-[#475569]'}`}
                      >
                        {lang === 'fr' ? 'Défilement' : lang === 'es' ? 'Scroll' : 'Scroll'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setBgAttach('fixed')}
                        className={`py-1.5 border-l border-[#E5EAF1] ${bgAttach === 'fixed' ? 'bg-[#2563EB] text-white' : 'text-[#475569]'}`}
                      >
                        {lang === 'fr' ? 'Fixe' : lang === 'es' ? 'Fijo' : 'Fixed'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
  );
}

export function ModernWebTechSection({ lang }: { lang: Lang }) {
  return (
      <section className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] px-6 py-12 sm:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]"
        />
        {/* Subtle concentric rings mirroring reference 8.png */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 500"
          className="absolute inset-0 h-full w-full pointer-events-none opacity-60 dark:opacity-20"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="400" cy="250" r="160" fill="none" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="400" cy="250" r="245" fill="none" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="400" cy="250" r="330" fill="none" stroke="#EEF2F6" strokeWidth="1" />
        </svg>

        <div className="relative z-10 space-y-10 max-w-5xl mx-auto">
          <RevealBlock variant="slide-right" className="text-center max-w-2xl mx-auto space-y-2.5">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white text-balance">
              <span className="font-normal block text-xl sm:text-2xl text-[#475569] dark:text-slate-400 mb-1">
                {lang === 'fr'
                  ? 'Construit avec les'
                  : lang === 'es'
                  ? 'Construido con las'
                  : 'Built with the'}
              </span>
              {lang === 'fr'
                ? 'Dernières technologies web'
                : lang === 'es'
                ? 'Últimas tecnologías web'
                : 'Latest web technologies'}
            </h2>
            <p className="text-sm text-[#64748B] leading-relaxed">
              {lang === 'fr'
                ? 'Nous utilisons exclusivement des technologies éprouvées et maintenues à jour pour offrir vitesse, fiabilité et pérennité à votre boutique.'
                : lang === 'es'
                ? 'Trabajamos solo con tecnologías probadas y actualizadas para lograr los mejores resultados.'
                : 'We rely exclusively on modern, proven web standards so your site stays fast, secure, and effortless to scale.'}
            </p>
          </RevealBlock>

          {/* Top 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5" style={{ perspective: '1400px' }}>
            <RevealBlock variant="depth" delayMs={0}>
              <div className="relative overflow-hidden h-full rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0D121A] p-7 text-center space-y-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
                <div className="mx-auto h-11 w-11 rounded-xl bg-[#EFF6FF] dark:bg-[#16B8A6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#2DD4BF]">
                  <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <circle cx="14" cy="14" r="2.2" fill="currentColor" stroke="none" />
                    <ellipse cx="14" cy="14" rx="11" ry="4.2" />
                    <ellipse cx="14" cy="14" rx="11" ry="4.2" transform="rotate(60 14 14)" />
                    <ellipse cx="14" cy="14" rx="11" ry="4.2" transform="rotate(120 14 14)" />
                  </svg>
                </div>
                <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">React</h3>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {lang === 'fr'
                    ? 'Nos modules interactifs, formulaires de devis et aperçus en direct sont développés avec React pour une fluidité constante.'
                    : lang === 'es'
                    ? 'Nuestros módulos interactivos y formularios están hechos con React para una fluidez constante.'
                    : 'Interactive quote forms, live previews, and customizer controls are built with React for snappy responsiveness.'}
                </p>
              </div>
            </RevealBlock>

            <RevealBlock variant="depth" delayMs={90}>
              <div className="relative overflow-hidden h-full rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0D121A] p-7 text-center space-y-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
                <div className="mx-auto h-11 w-11 rounded-xl bg-[#EFF6FF] dark:bg-[#16B8A6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#2DD4BF]">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Architecture modulaire' : lang === 'es' ? 'Arquitectura modular' : 'Modular bundling'}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {lang === 'fr'
                    ? 'Chaque page charge uniquement le code des fonctionnalités nécessaires, préservant des temps de chargement rapides sur mobile.'
                    : lang === 'es'
                    ? 'Cada página carga solo el código que necesita para mantener una velocidad excelente en móvil.'
                    : 'Only the code needed for each page is delivered to visitors, keeping mobile loading fast and lean.'}
                </p>
              </div>
            </RevealBlock>

            <RevealBlock variant="depth" delayMs={180}>
              <div className="relative overflow-hidden h-full rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0D121A] p-7 text-center space-y-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]" />
                <div className="mx-auto h-11 w-11 rounded-xl bg-[#EFF6FF] dark:bg-[#16B8A6]/15 flex items-center justify-center text-[#2563EB] dark:text-[#2DD4BF]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Compatibilité universelle' : lang === 'es' ? 'Compatibilidad total' : 'Universal support'}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 leading-relaxed">
                  {lang === 'fr'
                    ? 'Vos scripts modernes sont préparés automatiquement pour un rendu fiable sur l’ensemble des navigateurs récents et anciens.'
                    : lang === 'es'
                    ? 'Tu sitio emplea estándares modernos adaptados para funcionar en todos los navegadores.'
                    : 'Modern JavaScript is compiled cleanly so every interaction behaves consistently across all browsers.'}
                </p>
              </div>
            </RevealBlock>
          </div>

          {/* Bottom 2 centered cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto" style={{ perspective: '1400px' }}>
            <RevealBlock variant="depth" delayMs={240}>
              <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0D121A] px-6 py-5 flex items-center justify-center gap-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
                <span className="font-mono text-2xl font-extrabold italic tracking-tight text-[#475569] dark:text-[#2DD4BF]">
                  php
                </span>
                <div className="text-left">
                  <p className="font-display text-sm font-bold text-[#14213D] dark:text-white">PHP 8</p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    {lang === 'fr' ? 'Socle serveur rapide et sécurisé' : lang === 'es' ? 'Base rápida y segura' : 'Fast, secure backend'}
                  </p>
                </div>
              </div>
            </RevealBlock>

            <RevealBlock variant="depth" delayMs={320}>
              <div className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1F2735] bg-white dark:bg-[#0D121A] px-6 py-5 flex items-center justify-center gap-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60">
                <div className="h-9 w-9 rounded-lg bg-[#475569] dark:bg-[#16B8A6]/20 text-white dark:text-[#2DD4BF] flex items-center justify-center">
                  <Code2 className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="font-display text-sm font-bold text-[#14213D] dark:text-white">JavaScript moderne</p>
                  <p className="text-xs text-[#64748B] dark:text-slate-400">
                    {lang === 'fr' ? 'Interactions fluides & API CRM' : lang === 'es' ? 'Fluidez e integraciones CRM' : 'Smooth UX & CRM sync'}
                  </p>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>
  );
}
