import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  Phone,
  ShieldCheck,
  Clock,
  Lock,
  RefreshCw,
  X,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import type { Lang, RouteState } from '../types/site';
import { WEBSITE_PLANS } from '../data/contentData';
import { ASSETS } from '../data/assets';
import { t } from '../data/translations';

interface WebsitesShowcaseSectionProps {
  lang: Lang;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onNavigate: (r: RouteState) => void;
}

interface ShowcaseTrade {
  id: string;
  businessName: string;
  trade: { en: string; fr: string; es: string };
  city: string;
  headline: { en: string; fr: string; es: string };
  cta: { en: string; fr: string; es: string };
  accent: string;
  image: string;
  summary: { en: string; fr: string; es: string };
}

const SHOWCASE_TRADES: ShowcaseTrade[] = [
  {
    id: 'plumbing',
    businessName: 'Harbor Flow Plumbing',
    trade: { en: 'Plumbing & Emergency', fr: 'Plomberie & dépannage', es: 'Fontanería y urgencias' },
    city: 'Lyon · FR',
    headline: {
      en: 'Fast local plumbing when minutes matter.',
      fr: 'Intervention plomberie rapide quand chaque minute compte.',
      es: 'Fontanería local rápida cuando cada minuto cuenta.',
    },
    cta: { en: 'Request Free Quote', fr: 'Demander un devis gratuit', es: 'Pedir presupuesto gratis' },
    accent: '#0E7A6E',
    image: ASSETS.artisanPlumberBusy,
    summary: {
      en: 'Above-the-fold emergency phone bar, instant quote form, and service-area SEO pages.',
      fr: 'Bandeau appel urgent visible dès l’ouverture, formulaire de devis et pages villes SEO.',
      es: 'Llamada de urgencia visible, formulario instantáneo y páginas SEO por ciudad.',
    },
  },
  {
    id: 'hvac',
    businessName: 'Northline Climate Care',
    trade: { en: 'HVAC & Heat Pumps', fr: 'Chauffage & climatisation', es: 'Climatización y calderas' },
    city: 'Austin · US',
    headline: {
      en: 'Year-round comfort installed by local pros.',
      fr: 'Votre confort thermique toute l’année par des experts locaux.',
      es: 'Confort térmico todo el año con instaladores locales.',
    },
    cta: { en: 'Book Inspection', fr: 'Planifier un diagnostic', es: 'Reservar revisión' },
    accent: '#14213D',
    image: ASSETS.artisanHvacBusy,
    summary: {
      en: 'Seasonal promo cards, financing callout, CRM estimate embed, and FAQ schema.',
      fr: 'Offres saisonnières, formulaire CRM intégré et données structurées FAQ pour Google.',
      es: 'Promociones de temporada, formulario CRM integrado y datos estructurados FAQ.',
    },
  },
  {
    id: 'electrical',
    businessName: 'Crestline Electric Co.',
    trade: { en: 'Electrical & EV Chargers', fr: 'Électricité & bornes IRVE', es: 'Electricidad y cargadores' },
    city: 'Madrid · ES',
    headline: {
      en: 'Licensed upgrades built to code and on time.',
      fr: 'Mises aux normes et installations certifiées dans les délais.',
      es: 'Instalaciones certificadas y reformas eléctricas a tiempo.',
    },
    cta: { en: 'Get an Estimate', fr: 'Obtenir une estimation', es: 'Solicitar presupuesto' },
    accent: '#0F4C81',
    image: ASSETS.artisanElectricianBusy,
    summary: {
      en: 'Individual pages for panels, EV chargers, lighting, and local commercial contracts.',
      fr: 'Pages dédiées tableaux électriques, bornes de recharge, éclairage et locaux pros.',
      es: 'Páginas individuales para cuadros, cargadores, iluminación y mantenimiento local.',
    },
  },
  {
    id: 'painting',
    businessName: 'Mercer & Sons Painting',
    trade: { en: 'Interior & Exterior Painting', fr: 'Peinture intérieure & façade', es: 'Pintura interior y exterior' },
    city: 'Bordeaux · FR',
    headline: {
      en: 'Clean finishes that transform every room.',
      fr: 'Des finitions impeccables qui transforment chaque espace.',
      es: 'Acabados limpios que transforman cada estancia.',
    },
    cta: { en: 'Book Color Visit', fr: 'Réserver une visite devis', es: 'Pedir visita gratis' },
    accent: '#2D6A4F',
    image: ASSETS.artisanPainterBusy,
    summary: {
      en: 'Before/after gallery, color consultation CTA, and click-to-WhatsApp estimate intake.',
      fr: 'Galerie avant/après, demande de devis rapide et bouton WhatsApp flottant.',
      es: 'Galería antes y después, solicitud de presupuesto y contacto directo por WhatsApp.',
    },
  },
  {
    id: 'auto',
    businessName: 'Bayview Auto Service',
    trade: { en: 'Auto Repair & Diagnostics', fr: 'Garage & mécanique auto', es: 'Taller y mecánica' },
    city: 'Miami · US',
    headline: {
      en: 'Honest diagnostics and same-day repairs.',
      fr: 'Diagnostics transparents et interventions dans la journée.',
      es: 'Diagnóstico claro y reparaciones en el mismo día.',
    },
    cta: { en: 'Schedule Service', fr: 'Prendre rendez-vous', es: 'Pedir cita' },
    accent: '#1E293B',
    image: ASSETS.artisanMechanicBusy,
    summary: {
      en: 'Direct click-to-call on mobile, service catalog, review highlights, and Google Maps pin.',
      fr: 'Clic-pour-appeler mobile, catalogue de prestations, avis vérifiés et carte Maps.',
      es: 'Clic para llamar en móvil, catálogo de servicios, reseñas y mapa de ubicación.',
    },
  },
  {
    id: 'salon',
    businessName: 'Atelier Marais Barber',
    trade: { en: 'Barber & Grooming Lounge', fr: 'Barbier & salon de coiffure', es: 'Barbería y cuidado personal' },
    city: 'Paris · FR',
    headline: {
      en: 'Precision cuts booked in two taps.',
      fr: 'Coupes soignées et réservations confirmées en deux clics.',
      es: 'Cortes de precisión reservados en dos clics.',
    },
    cta: { en: 'Book Chair Now', fr: 'Réserver un créneau', es: 'Reservar ahora' },
    accent: '#7C2D12',
    image: ASSETS.artisanBarberBusy,
    summary: {
      en: 'Menu of services, team showcase, direct booking link, and optional subtle 3D hero.',
      fr: 'Carte des prestations, équipe, lien de réservation directe et effet 3D léger en option.',
      es: 'Carta de servicios, equipo, reserva directa y opción visual 3D ligera.',
    },
  },
];

const FRUSTRATIONS = [
  {
    en: 'It is not optimized to convert visitors into booked jobs.',
    fr: 'Il n’est pas optimisé pour la conversion ni la prise de contact.',
    es: 'No está optimizada para convertir visitas en trabajos.',
  },
  {
    en: 'Hard to find on Google and invisible inside AI answer engines.',
    fr: 'Le site est mal référencé sur Google et absent des réponses IA.',
    es: 'Cuesta encontrarla en Google y no aparece en respuestas de IA.',
  },
  {
    en: 'Your web developer stops replying when you need a quick edit.',
    fr: 'Votre développeur ne répond plus dès qu’il faut modifier un texte.',
    es: 'El desarrollador tarda semanas en responder para un cambio sencillo.',
  },
  {
    en: 'It does not connect to your quotation software or CRM.',
    fr: 'Il ne se connecte pas à votre logiciel de devis ni à votre CRM.',
    es: 'No se conecta con tu programa de presupuestos ni con tu CRM.',
  },
  {
    en: 'Fear of feeling locked in or hit with surprise price increases.',
    fr: 'La crainte d’être bloqué par un contrat ou des hausses de tarif.',
    es: 'Miedo a quedar atado a un contrato o sufrir subidas de precio.',
  },
  {
    en: 'Visitors browse, hesitate, and leave without calling or booking.',
    fr: 'Les visiteurs consultent vos pages mais repartent sans demander de devis.',
    es: 'Los visitantes miran la web pero se marchan sin llamar ni reservar.',
  },
];

const COMPLAINT_TO_FEATURE = [
  {
    complaint: {
      en: '"My site does not turn visitors into customers."',
      fr: '« Mon site ne transforme pas les visiteurs en clients. »',
      es: '«Mi web no convierte visitantes en clientes.»',
    },
    title: {
      en: 'Built to book more jobs',
      fr: 'Conçu pour réserver des interventions',
      es: 'Diseñada para conseguir más trabajos',
    },
    detail: {
      en: 'Instant quote button, click-to-call phone link, and short lead form placed above the fold on every key page.',
      fr: 'Bouton de devis instantané, clic-pour-appeler et formulaire court placés dès le haut de chaque page clé.',
      es: 'Botón de presupuesto rápido, clic para llamar y formulario visible en la parte superior de cada página.',
    },
  },
  {
    complaint: {
      en: '"I am hard to find on Google."',
      fr: '« Je suis difficile à trouver sur Google. »',
      es: '«Es difícil encontrarme en Google.»',
    },
    title: {
      en: 'Structured for SEO, GEO & AEO',
      fr: 'Conçu pour le SEO, le GEO et l’AEO',
      es: 'Preparada para SEO, GEO y AEO',
    },
    detail: {
      en: 'Every page ships with clean semantic HTML5, local schema, sitemap, robots.txt, and copy built for Google, ChatGPT, and AI assistants.',
      fr: 'Chaque page intègre HTML5 sémantique, données structurées locales, sitemap et contenus adaptés à Google, ChatGPT et aux assistants IA.',
      es: 'Cada página incluye HTML5 semántico, schema local, sitemap y estructura preparada para Google y asistentes IA.',
    },
  },
  {
    complaint: {
      en: '"It does not connect to my quote software."',
      fr: '« Il ne se connecte pas à mon logiciel de devis. »',
      es: '«No se conecta con mi software de presupuestos.»',
    },
    title: {
      en: 'CRM & quotation ready',
      fr: 'Compatible avec votre CRM et vos devis',
      es: 'Compatible con tu CRM y presupuestos',
    },
    detail: {
      en: 'Embed your existing quotation forms or route every website lead straight into LocalBoost CRM or your webhook endpoint.',
      fr: 'Intégrez vos formulaires de devis existants ou envoyez automatiquement chaque prospect dans le CRM LocalBoost ou via webhook.',
      es: 'Integra tus formularios de presupuesto o envía automáticamente cada solicitud a LocalBoost CRM o mediante webhook.',
    },
  },
  {
    complaint: {
      en: '"My developer never answers me."',
      fr: '« Mon développeur web ne me répond jamais. »',
      es: '«Mi desarrollador nunca responde.»',
    },
    title: {
      en: 'Unlimited edits within 2 business days',
      fr: 'Révisions illimitées sous deux jours ouvrables',
      es: 'Revisiones ilimitadas en dos días laborables',
    },
    detail: {
      en: 'Photo swaps, wording updates, colors, or hours — send your request and it goes live within two business days.',
      fr: 'Changements de photos, textes, tarifs ou couleurs : envoyez votre demande, la mise à jour est effectuée sous deux jours ouvrables.',
      es: 'Cambios de fotos, textos, horarios o colores: envíanos tu solicitud y estará aplicada en dos días laborables.',
    },
  },
  {
    complaint: {
      en: '"I worry the monthly rate will creep up."',
      fr: '« Je crains que le prix n’augmente progressivement. »',
      es: '«Temo que el precio suba con el tiempo.»',
    },
    title: {
      en: 'Cancel anytime. Rate locked.',
      fr: 'Annulation possible à tout moment. Prix garanti.',
      es: 'Cancela cuando quieras. Tarifa fija.',
    },
    detail: {
      en: 'No long-term lock-in contract and no surprise renewals — your monthly rate remains unchanged.',
      fr: 'Sans engagement de durée ni frais cachés : votre tarif mensuel reste verrouillé.',
      es: 'Sin contratos de permanencia ni sorpresas: tu cuota mensual se mantiene invariable.',
    },
  },
  {
    complaint: {
      en: '"It should look like an established local leader."',
      fr: '« Cela doit ressembler à une vraie entreprise établie. »',
      es: '«Debe parecer una empresa consolidada en la ciudad.»',
    },
    title: {
      en: 'Refined design with optional lightweight 3D',
      fr: 'Image haut de gamme et 3D légère en option',
      es: 'Diseño premium con opción 3D ligera',
    },
    detail: {
      en: 'Tailored typography, photography, and optional interactive 3D hero elements calibrated to keep mobile loading fast.',
      fr: 'Identité visuelle sur mesure, photos professionnelles et touches 3D interactives optionnelles sans alourdir le chargement mobile.',
      es: 'Tipografía y fotografía a medida, más elementos 3D interactivos opcionales que no ralentizan la carga en móvil.',
    },
  },
];

const SHARED_INCLUSIONS = [
  {
    en: 'Custom review-collection layout',
    fr: 'Conception dédiée à la récolte d’avis',
    es: 'Diseño enfocado en captación de reseñas',
  },
  {
    en: 'Dedicated project manager',
    fr: 'Chef de projet dédié',
    es: 'Gestor de proyecto dedicado',
  },
  {
    en: 'Custom lead-generation forms',
    fr: 'Formulaires de prospects personnalisés',
    es: 'Formularios de captación a medida',
  },
  {
    en: 'Hosting & security included',
    fr: 'Hébergement et sécurité inclus',
    es: 'Alojamiento y seguridad incluidos',
  },
  {
    en: 'Submitted to Google Search Console',
    fr: 'Soumission Google Search Console',
    es: 'Envío a Google Search Console',
  },
  {
    en: 'Traffic & lead analytics dashboard',
    fr: 'Tableau de bord trafic et prospects',
    es: 'Panel de analítica de visitas y leads',
  },
  {
    en: 'Locked-rate guarantee',
    fr: 'Garantie de prix fixe',
    es: 'Garantía de precio fijo',
  },
  {
    en: '30-day money-back guarantee',
    fr: 'Garantie satisfait ou remboursé 30 jours',
    es: 'Garantía de reembolso de 30 días',
  },
];

const ZERO_RISK_PILLARS = [
  {
    icon: Sparkles,
    title: { en: 'We build first', fr: 'Nous construisons d’abord', es: 'Construimos primero' },
    desc: {
      en: 'Your full website is designed up front before you commit past the first month.',
      fr: 'Votre site est intégralement conçu en amont ; votre premier règlement se limite à un mois.',
      es: 'Diseñamos tu web completa antes de comprometerte más allá del primer mes.',
    },
  },
  {
    icon: ShieldCheck,
    title: { en: '30-day refund', fr: 'Remboursement sous 30 jours', es: 'Reembolso en 30 días' },
    desc: {
      en: 'Not satisfied in the first 30 days? Request a full refund with zero friction.',
      fr: 'Pas convaincu durant les 30 premiers jours ? Remboursement intégral sans discussion.',
      es: '¿No te convence en los primeros 30 días? Reembolso íntegro sin complicaciones.',
    },
  },
  {
    icon: RefreshCw,
    title: { en: 'Cancel anytime', fr: 'Annuler à tout moment', es: 'Cancela cuando quieras' },
    desc: {
      en: 'No long-term contract and no cancellation fees if your needs change.',
      fr: 'Sans contrat bloquant ni frais de résiliation si vos besoins évoluent.',
      es: 'Sin contrato de permanencia ni penalizaciones si cambian tus necesidades.',
    },
  },
  {
    icon: Lock,
    title: { en: 'Locked price', fr: 'Prix verrouillé', es: 'Precio bloqueado' },
    desc: {
      en: 'Your monthly rate never climbs at month 12 or month 24.',
      fr: 'Votre tarif mensuel reste inchangé au 12e comme au 24e mois.',
      es: 'Tu tarifa mensual no sube ni en el mes 12 ni en el mes 24.',
    },
  },
];

export function WebsitesShowcaseSection({ lang, onOpenAuth, onNavigate }: WebsitesShowcaseSectionProps) {
  const [webBilling, setWebBilling] = useState<'monthly' | 'buyout'>('monthly');
  const [previewTrade, setPreviewTrade] = useState<ShowcaseTrade | null>(null);

  return (
    <div className="space-y-20">
      {/* 1. COMMON FRUSTRATIONS */}
      <div className="space-y-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-[#0E7A6E]">
            {lang === 'fr'
              ? 'Pourquoi la plupart des sites locaux ne rapportent pas assez'
              : lang === 'es'
              ? 'Por qué muchas webs locales no generan suficientes clientes'
              : 'Why most local business websites underperform'}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D]">
            {lang === 'fr'
              ? 'Les 6 problèmes les plus fréquents des sites d’entreprises locales.'
              : lang === 'es'
              ? 'Los 6 problemas más habituales en webs de negocios locales.'
              : 'The 6 frustrations we hear most from local business owners.'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
            {lang === 'fr'
              ? 'Voici ce que nous corrigeons systématiquement avant la mise en ligne de chaque nouveau site LocalBoost.'
              : lang === 'es'
              ? 'Esto es lo que corregimos de serie antes de publicar cada nueva web LocalBoost.'
              : 'Every frustration below shaped the structure, conversion flow, and SEO foundation built into our websites.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FRUSTRATIONS.map((item) => (
            <div
              key={item.en}
              className="rounded-xl border border-[#E5EAF1] bg-[#F0FDFA] p-5 flex flex-col gap-2"
            >
              <span className="font-display text-2xl font-bold text-[#0E7A6E] leading-none" aria-hidden="true">
                «
              </span>
              <p className="text-sm font-semibold text-[#14213D] leading-snug">{t(item, lang)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. EVERY COMPLAINT BECAME A FEATURE */}
      <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 sm:p-10 space-y-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D]">
            {lang === 'fr'
              ? 'Chaque plainte est devenue une caractéristique.'
              : lang === 'es'
              ? 'Cada queja se convirtió en una función.'
              : 'Every complaint became a built-in feature.'}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
            {lang === 'fr'
              ? 'Un site web pensé pour les questions concrètes que se posent réellement les dirigeants d’entreprises locales.'
              : lang === 'es'
              ? 'Una web diseñada alrededor de las dudas reales que tienen los propietarios de negocios locales.'
              : 'Designed around the real obstacles that keep local service websites from generating calls and quotes.'}
          </p>
        </div>

        <div className="divide-y divide-[#E5EAF1]">
          {COMPLAINT_TO_FEATURE.map((row) => (
            <div
              key={row.title.en}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
            >
              <div className="md:col-span-5 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#16B8A6] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#64748B] line-through decoration-[#0E7A6E]/60">
                  {t(row.complaint, lang)}
                </p>
              </div>
              <div className="md:col-span-7 space-y-1">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#14213D]">
                  {t(row.title, lang)}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{t(row.detail, lang)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE LOCAL TRADE SHOWCASE */}
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0E7A6E]">
              {lang === 'fr' ? 'Exemples sectoriels LocalBoost' : lang === 'es' ? 'Ejemplos por sector' : 'Industry Layout Previews'}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D]">
              {lang === 'fr'
                ? 'Des maquettes pensées pour votre métier.'
                : lang === 'es'
                ? 'Diseños pensados para tu sector.'
                : 'Conversion layouts tailored to local trades.'}
            </h2>
            <p className="mt-2 text-sm text-[#475569]">
              {lang === 'fr'
                ? 'Cliquez sur un modèle pour prévisualiser sa structure de conversion avant personnalisation.'
                : lang === 'es'
                ? 'Pulsa cualquier ejemplo para ver su estructura de conversión antes de personalizarla.'
                : 'Click any concept below to inspect its above-the-fold quote and click-to-call structure.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#14213D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E3158] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>
              {lang === 'fr'
                ? 'Tester le générateur IA'
                : lang === 'es'
                ? 'Probar generador IA'
                : 'Open AI Website Builder'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SHOWCASE_TRADES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPreviewTrade(item)}
              className="group rounded-2xl border border-[#E5EAF1] bg-white overflow-hidden text-left hover:border-[#16B8A6] transition-colors flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1426]">
                <img
                  src={item.image}
                  alt={t(item.trade, lang)}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1426]/85 via-[#0B1426]/30 to-transparent p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-white/90">
                    <span>{item.businessName}</span>
                    <span className="inline-flex items-center gap-1 bg-[#0B1426]/70 px-2 py-1 rounded text-white">
                      <Eye className="h-3 w-3 text-[#16B8A6]" />
                      {lang === 'fr' ? 'Aperçu' : lang === 'es' ? 'Vista' : 'Preview'}
                    </span>
                  </div>
                  <p className="font-display text-base font-bold text-white leading-snug max-w-[90%]">
                    {t(item.headline, lang)}
                  </p>
                </div>
              </div>
              <div className="p-4 space-y-1 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-[#14213D]">
                    {item.businessName}
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    {t(item.trade, lang)} · {item.city}
                  </p>
                </div>
                <p className="pt-2 text-xs text-[#475569] leading-relaxed">
                  {t(item.summary, lang)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 4. PRICING */}
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0E7A6E]">
              {lang === 'fr' ? 'Tarification transparente' : lang === 'es' ? 'Precios claros' : 'Transparent Pricing'}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D]">
              {lang === 'fr'
                ? 'Des sites à plus de 3 000 $, accessibles en paiement mensuel.'
                : lang === 'es'
                ? 'Webs de más de $3,000, disponibles en pago mensual.'
                : 'A $3,000+ website. Paid monthly with zero setup fee.'}
            </h2>
            <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
              {lang === 'fr'
                ? 'Nous concevons d’abord votre site de A à Z, sans frais d’installation. Vous pouvez aussi l’acheter directement pour économiser jusqu’à 2 181 $.'
                : lang === 'es'
                ? 'Creamos tu web completa primero, sin cuota de alta. También puedes comprarla directamente y ahorrar hasta $2,181.'
                : 'We build your site first with no upfront shock — or buy it outright and save up to $2,181.'}
            </p>
          </div>
          <div className="inline-flex rounded-xl bg-white border border-[#E5EAF1] p-1 self-start shrink-0">
            <button
              type="button"
              onClick={() => setWebBilling('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                webBilling === 'monthly' ? 'bg-[#14213D] text-white' : 'text-[#475569] hover:text-[#14213D]'
              }`}
            >
              {lang === 'fr' ? 'Paiement mensuel' : lang === 'es' ? 'Pago mensual' : 'Monthly'}
            </button>
            <button
              type="button"
              onClick={() => setWebBilling('buyout')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                webBilling === 'buyout' ? 'bg-[#14213D] text-white' : 'text-[#475569] hover:text-[#14213D]'
              }`}
            >
              {lang === 'fr'
                ? 'Achat unique · −2 181 $'
                : lang === 'es'
                ? 'Compra · Ahorra $2,181'
                : 'Buy Outright · Save $2,181'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WEBSITE_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl border p-7 flex flex-col justify-between ${
                plan.highlight
                  ? 'bg-[#0B1426] text-white border-[#0B1426]'
                  : 'bg-white text-[#202B3C] border-[#E5EAF1]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`font-display text-xl font-bold ${plan.highlight ? 'text-white' : 'text-[#14213D]'}`}>
                    {t(plan.name, lang)}
                  </h3>
                  {plan.highlight && (
                    <span className="text-[11px] font-semibold text-[#16B8A6]">
                      {lang === 'fr' ? 'Le plus choisi' : lang === 'es' ? 'Más popular' : 'Most popular'}
                    </span>
                  )}
                </div>
                <p className={`text-xs mt-1.5 leading-relaxed ${plan.highlight ? 'text-slate-300' : 'text-[#64748B]'}`}>
                  {t(plan.tagline, lang)}
                </p>

                <div className="mt-5">
                  <p className="font-display text-4xl font-extrabold tabular-nums">
                    ${webBilling === 'monthly' ? plan.monthly : plan.buyout.toLocaleString()}
                    {webBilling === 'monthly' && (
                      <span className={`text-xs font-normal ml-1 ${plan.highlight ? 'text-slate-300' : 'text-[#64748B]'}`}>
                        {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                      </span>
                    )}
                  </p>
                  <p className={`mt-1 text-xs ${plan.highlight ? 'text-[#16B8A6]' : 'text-[#0E7A6E]'}`}>
                    {webBilling === 'monthly'
                      ? lang === 'fr'
                        ? `Ou achat unique : ${plan.buyout.toLocaleString()} $ (économisez ${plan.savings.toLocaleString()} $)`
                        : lang === 'es'
                        ? `O compra única: $${plan.buyout.toLocaleString()} (ahorra $${plan.savings.toLocaleString()})`
                        : `Or buy outright for $${plan.buyout.toLocaleString()} (save $${plan.savings.toLocaleString()})`
                      : lang === 'fr'
                      ? `Économie directe de ${plan.savings.toLocaleString()} $ · Site acquis dès le 1er jour`
                      : lang === 'es'
                      ? `Ahorro directo de $${plan.savings.toLocaleString()} · Propiedad desde el día 1`
                      : `Save $${plan.savings.toLocaleString()} vs. 24 monthly payments · Full ownership`}
                  </p>
                </div>

                <ul className={`mt-6 space-y-2.5 text-sm ${plan.highlight ? 'text-slate-200' : 'text-[#334155]'}`}>
                  {plan.features.map((f) => (
                    <li key={f.en} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                      <span>{t(f, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  plan.highlight
                    ? 'bg-[#16B8A6] text-[#0B1426] hover:bg-[#19ccb8]'
                    : 'bg-[#14213D] text-white hover:bg-[#1E3158]'
                }`}
              >
                {t(plan.cta, lang)}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-[#64748B] max-w-2xl mx-auto leading-relaxed">
          {lang === 'fr'
            ? 'Le tarif mensuel est valable 24 mois et inclut l’hébergement et la sécurité sans supplément. Après 24 mois, le site est intégralement payé et vous appartient, puis bascule sur l’option hébergement seul à 99 $/mois.'
            : lang === 'es'
            ? 'La cuota mensual cubre 24 meses con alojamiento y seguridad incluidos. Al finalizar, la web es totalmente tuya y pasa opcionalmente a solo alojamiento por $99/mes.'
            : 'Monthly plans run 24 months with hosting and security included. After 24 months your site is paid off and yours to keep, moving to $99/mo hosting-only if you stay with us.'}
        </p>

        {/* SITE BOOSTER ADD-ON */}
        <div className="rounded-2xl border border-[#16B8A6]/40 bg-[#F0FDFA] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-[#0E7A6E]">
              {lang === 'fr'
                ? 'Module complémentaire · Site Booster · 199 $/mois'
                : lang === 'es'
                ? 'Complemento · Site Booster · $199/mes'
                : 'Optional Add-On · Site Booster · $199/mo'}
            </p>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#14213D]">
              {lang === 'fr'
                ? 'Deux nouvelles pages optimisées SEO chaque mois (valeur 300 $)'
                : lang === 'es'
                ? 'Dos nuevas páginas optimizadas para SEO cada mes (valor $300)'
                : 'Two new SEO-optimized service or city pages every month ($300 value)'}
            </h3>
            <p className="text-sm text-[#475569]">
              {lang === 'fr'
                ? 'Articles originaux et pages dédiées à votre zone de chalandise pour élargir votre présence locale mois après mois (au lieu de 150 $ par page).'
                : lang === 'es'
                ? 'Contenido inédito y páginas locales por zona para ampliar tu presencia mes a mes (normalmente $150 por página).'
                : 'Fresh localized content and service-area pages added continuously so your organic coverage keeps growing.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="rounded-lg bg-[#14213D] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1E3158] transition-colors shrink-0 self-start lg:self-auto whitespace-nowrap"
          >
            {lang === 'fr' ? 'Ajouter Site Booster' : lang === 'es' ? 'Añadir Site Booster' : 'Add Site Booster'}
          </button>
        </div>

        {/* 8 SHARED INCLUSIONS */}
        <div className="rounded-2xl border border-[#E5EAF1] bg-white p-6 sm:p-8 space-y-5">
          <h3 className="font-display text-lg font-bold text-[#14213D]">
            {lang === 'fr'
              ? 'Inclus dans chaque formule'
              : lang === 'es'
              ? 'Incluido en todos los planes'
              : 'Included with every website plan'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm text-[#334155]">
            {SHARED_INCLUSIONS.map((inc) => (
              <div key={inc.en} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                <span>{t(inc, lang)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* GUIDANCE CTA BAR */}
        <div className="rounded-2xl bg-[#0B1426] text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-white">
              {lang === 'fr'
                ? 'Vous hésitez sur la formule adaptée ?'
                : lang === 'es'
                ? '¿No sabes qué plan encaja mejor?'
                : 'Not sure which website plan fits your business?'}
            </h3>
            <p className="text-sm text-slate-300">
              {lang === 'fr'
                ? 'Échangez avec nous : nous analysons votre site actuel et vos objectifs locaux sans engagement.'
                : lang === 'es'
                ? 'Revisamos tu web actual y te recomendamos la opción adecuada sin compromiso.'
                : 'We will review your current site and give you a straight recommendation with zero pressure.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'legal', legalId: 'contact' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors shrink-0 self-start sm:self-auto whitespace-nowrap"
          >
            {lang === 'fr' ? 'Parler à l’équipe' : lang === 'es' ? 'Hablar con el equipo' : 'Book a Call'}
          </button>
        </div>
      </div>

      {/* 5. ZERO-RISK PILLARS */}
      <div className="space-y-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D]">
            {lang === 'fr'
              ? 'Vous ne prenez aucun risque. Nous assumons le lancement.'
              : lang === 'es'
              ? 'Sin riesgo inicial. Nosotros nos encargamos.'
              : 'Zero upfront risk. You stay in control.'}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
            {lang === 'fr'
              ? 'Nous bâtissons votre site complet avant tout engagement long terme. S’il ne vous convient pas, vous arrêtez librement.'
              : lang === 'es'
              ? 'Creamos tu web completa antes de cualquier compromiso largo. Si no te encaja, puedes detenerlo.'
              : 'We design the complete site before asking for a big commitment, backed by transparent monthly terms.'}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ZERO_RISK_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title.en}
                className="rounded-xl border border-[#E5EAF1] bg-[#F0FDFA] p-5 space-y-2.5"
              >
                <Icon className="h-5 w-5 text-[#0E7A6E]" />
                <h3 className="font-display text-base font-bold text-[#14213D]">
                  {t(pillar.title, lang)}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {t(pillar.desc, lang)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. FINAL ROI BANNER */}
      <div className="rounded-2xl bg-[#14213D] text-white px-6 py-12 sm:p-14 text-center space-y-5">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl mx-auto leading-tight">
          {lang === 'fr'
            ? 'Un seul nouveau client suffit à rentabiliser l’investissement.'
            : lang === 'es'
            ? 'Un solo cliente nuevo puede amortizar tu inversión.'
            : 'One new customer can cover the investment. Everything else is upside.'}
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
          {lang === 'fr'
            ? 'Confiez la création de votre site à l’équipe qui pilote déjà votre visibilité locale et vos avis Google.'
            : lang === 'es'
            ? 'Confía tu web al equipo que ya impulsa tu posicionamiento local y tus reseñas en Google.'
            : 'Get a conversion-first website built by the same team powering your local visibility and reviews.'}
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-6 py-3 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
          >
            <span>{lang === 'fr' ? 'Commencer dès aujourd’hui' : lang === 'es' ? 'Empezar hoy' : 'Get Started Today'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              onNavigate({ page: 'legal', legalId: 'contact' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
          >
            {lang === 'fr' ? 'Réserver un échange' : lang === 'es' ? 'Solicitar llamada' : 'Book a Call'}
          </button>
        </div>
        <p className="text-xs text-slate-400">
          {lang === 'fr'
            ? 'Sans contrat · Prix garanti · Satisfait ou remboursé 30 jours'
            : lang === 'es'
            ? 'Sin contrato · Precio fijo · Garantía de 30 días'
            : 'No contract · Rate locked · 30-day money-back guarantee'}
        </p>
      </div>

      {/* INTERACTIVE SHOWCASE PREVIEW MODAL */}
      {previewTrade && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={previewTrade.businessName}
          onClick={() => setPreviewTrade(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-white text-[#202B3C] border border-[#E5EAF1] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Browser chrome */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0B1426] text-white border-b border-white/10">
              <div className="text-xs font-mono-data text-slate-300 truncate">
                https://{previewTrade.id}.localboost-preview.example
              </div>
              <button
                type="button"
                onClick={() => setPreviewTrade(null)}
                className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Simulated above-the-fold conversion layout */}
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 relative min-h-[280px] bg-[#0B1426]">
                <img
                  src={previewTrade.image}
                  alt={t(previewTrade.trade, lang)}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover opacity-55"
                />
                <div className="relative p-6 sm:p-8 flex flex-col justify-between h-full text-white space-y-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-display font-bold">{previewTrade.businessName}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#16B8A6] font-semibold">
                      <Phone className="h-3.5 w-3.5" />
                      (555) 014-8290
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-semibold text-[#16B8A6]">
                      {t(previewTrade.trade, lang)} · {previewTrade.city}
                    </p>
                    <h4 className="font-display text-2xl font-extrabold leading-tight">
                      {t(previewTrade.headline, lang)}
                    </h4>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {t(previewTrade.summary, lang)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[11px] text-slate-200">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#16B8A6]" />
                      {lang === 'fr' ? 'Réponse rapide' : lang === 'es' ? 'Respuesta rápida' : 'Fast response'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lang === 'fr' ? 'SEO / GEO / AEO prêt' : lang === 'es' ? 'SEO / GEO / AEO listo' : 'SEO / GEO / AEO ready'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 p-6 bg-[#F7F9FC] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="font-display text-base font-bold text-[#14213D]">
                    {t(previewTrade.cta, lang)}
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="rounded-lg bg-white border border-[#E5EAF1] px-3 py-2 text-[#64748B]">
                      {lang === 'fr' ? 'Nom complet' : lang === 'es' ? 'Nombre completo' : 'Full name'}
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] px-3 py-2 text-[#64748B]">
                      {lang === 'fr' ? 'Téléphone ou WhatsApp' : lang === 'es' ? 'Teléfono o WhatsApp' : 'Phone or WhatsApp'}
                    </div>
                    <div className="rounded-lg bg-white border border-[#E5EAF1] px-3 py-2 text-[#64748B]">
                      {lang === 'fr' ? 'Service souhaité' : lang === 'es' ? 'Servicio necesario' : 'Service needed'}
                    </div>
                  </div>
                  <p className="text-[11px] text-[#64748B] leading-relaxed">
                    {lang === 'fr'
                      ? 'Maquette conceptuelle illustrant la structure de conversion haut de page.'
                      : lang === 'es'
                      ? 'Maqueta conceptual que ilustra la estructura de conversión.'
                      : 'Conceptual preview illustrating the above-the-fold conversion layout.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPreviewTrade(null);
                    onOpenAuth('signup');
                  }}
                  className="w-full rounded-lg bg-[#14213D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1E3158] transition-colors"
                >
                  {lang === 'fr'
                    ? 'Créer un site similaire avec l’IA'
                    : lang === 'es'
                    ? 'Crear una web similar con IA'
                    : 'Build a similar site with AI'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
