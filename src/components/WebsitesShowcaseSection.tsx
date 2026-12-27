import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  ShieldCheck,
  Lock,
  RefreshCw,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import type { CheckoutSelection, Lang, RouteState } from '../types/site';
import type { StructurePreviewId } from '../types/websiteBuilder';
import { WEBSITE_PLANS } from '../data/contentData';
import { ASSETS } from '../data/assets';
import { t } from '../data/translations';
import { StructureTemplatesPreview } from './website-builder/StructureTemplatesPreview';
import {
  ShowcaseFanSection,
  ColorCustomizerSection,
  CompatibleEditorsSection,
  ModernWebTechSection,
} from './WebsitesCraftShowcase';
import { RevealBlock, SectionBackdrop } from './SectionMotion';

interface WebsitesShowcaseSectionProps {
  lang: Lang;
  onOpenAuth: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
  onNavigate: (r: RouteState) => void;
}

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
  {
    en: 'You lose ready-to-book customers whenever you are busy on a job, on a call, or closed.',
    fr: 'Vous perdez des clients dès que vous êtes en intervention, occupé ou fermé.',
    es: 'Pierdes clientes listos para reservar cuando estás ocupado, atendiendo o fuera de horario.',
  },
  {
    en: 'You want a distinctive design inspired by brands you admire — not a generic template every competitor uses.',
    fr: 'Vous voulez un design unique inspiré de vos références, pas un modèle identique à vos concurrents.',
    es: 'Quieres un diseño único inspirado en tus referencias, no una plantilla genérica igual a la competencia.',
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
  {
    complaint: {
      en: '"I miss calls and web inquiries while I am out on a job."',
      fr: '« Je rate des appels et des messages quand je travaille sur le terrain. »',
      es: '«Pierdo llamadas y mensajes mientras estoy atendiendo clientes.»',
    },
    title: {
      en: '24/7 AI Chatbot & Voice Receptionist synced to CRM',
      fr: 'Chatbot IA 24/7 & Accueil Vocal IA reliés au CRM',
      es: 'Chatbot IA 24/7 y Recepción de Voz IA conectados al CRM',
    },
    detail: {
      en: 'A custom chatbot replies instantly on your website while AI Voice answers inbound calls, schedules appointments, and logs every client record straight into your CRM.',
      fr: 'Un chatbot personnalisé répond instantanément sur votre site tandis que l’IA vocale décroche vos appels entrants, réserve les rendez-vous et enregistre chaque fiche client dans votre CRM.',
      es: 'Un chatbot personalizado responde al instante en tu web mientras la IA de voz atiende llamadas, agenda citas y guarda cada cliente en tu CRM.',
    },
  },
  {
    complaint: {
      en: '"Every competitor website looks identical and forgettable."',
      fr: '« Tous les sites de mon secteur se ressemblent et manquent d’identité. »',
      es: '«Todas las webs de mi sector parecen iguales y genéricas.»',
    },
    title: {
      en: 'AI Design Style Transfer from any reference',
      fr: 'AI Design Style Transfer à partir de vos références',
      es: 'AI Design Style Transfer desde cualquier referencia',
    },
    detail: {
      en: 'Share a reference URL or screenshots you love: AI extracts its palette, typography, layout rhythm, menus, and animations and applies them while preserving your own brand identity.',
      fr: 'Partagez l’URL ou des captures d’un site qui vous inspire : l’IA extrait ses couleurs, typographies, rythmes, menus et animations pour les adapter à votre marque tout en préservant votre identité.',
      es: 'Comparte una URL o capturas que te inspiren: la IA extrae colores, tipografías, menús y animaciones adaptándolos a tu propia identidad de marca.',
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

interface StructureShowcaseCard {
  id: StructurePreviewId;
  code: string;
  name: string;
  mode: 'preserved' | 'adapted';
  sector: { en: string; fr: string; es: string };
  headline: { en: string; fr: string; es: string };
  summary: { en: string; fr: string; es: string };
  image: string;
  bgHex: string;
  accentHex: string;
  textHex: string;
  metric: string;
  metricLabel: { en: string; fr: string; es: string };
}

const STRUCTURE_MODELS_01_06: StructureShowcaseCard[] = [
  {
    id: 'kinetik-01',
    code: '01',
    name: 'Kinetik Dev',
    mode: 'adapted',
    sector: { en: 'Direct B2B & Tech Services', fr: 'Services B2B & Tech', es: 'Servicios B2B y Tech' },
    headline: {
      en: 'Dark emerald bento grid with animated counters and live tabs.',
      fr: 'Bento émeraude sombre avec compteurs animés et onglets interactifs.',
      es: 'Bento esmeralda oscuro con contadores animados y pestañas en vivo.',
    },
    summary: {
      en: 'Adapted for direct service teams: mobile apps, CRM automation, billing, and 24/7 multilingual support banner.',
      fr: 'Adapté aux services directs : applications métiers, automatisation CRM, facturation et support 24/7.',
      es: 'Adaptado a servicios directos: apps, automatización CRM, facturación y soporte 24/7.',
    },
    image: ASSETS.structTech01,
    bgHex: '#060E09',
    accentHex: '#22C55E',
    textHex: '#FFFFFF',
    metric: '500+',
    metricLabel: { en: 'Projects delivered', fr: 'Projets livrés', es: 'Proyectos entregados' },
  },
  {
    id: 'folio-02',
    code: '02',
    name: 'Folio House',
    mode: 'adapted',
    sector: { en: 'Service Catalog & Packs', fr: 'Catalogue & packs services', es: 'Catálogo de servicios' },
    headline: {
      en: 'Editorial white & vivid orange catalog with quote-cart actions.',
      fr: 'Catalogue éditorial blanc & orange vif avec ajout au devis en un clic.',
      es: 'Catálogo editorial blanco y naranja vivo con carrito de presupuesto.',
    },
    summary: {
      en: 'Adapted for direct services: filterable packs, favorites toggle, asymmetric story hero, and oval founder spotlight.',
      fr: 'Adapté aux services directs : filtres par catégorie, favoris, cartes héro asymétriques et portrait ovale.',
      es: 'Adaptado a servicios directos: filtros, favoritos, hero asimétrico y retrato editorial.',
    },
    image: ASSETS.blogStreetfront,
    bgHex: '#FFFFFF',
    accentHex: '#F97316',
    textHex: '#0E1012',
    metric: '−15%',
    metricLabel: { en: 'First pack offer', fr: 'Offre 1er pack', es: 'Oferta 1er pack' },
  },
  {
    id: 'voltride-03',
    code: '03',
    name: 'VoltRide Studio',
    mode: 'adapted',
    sector: { en: 'Showroom & Installations', fr: 'Showroom & installations', es: 'Showroom e instalaciones' },
    headline: {
      en: 'Electric yellow & charcoal showroom with live color swatches.',
      fr: 'Showroom jaune électrique & anthracite avec nuancier interactif.',
      es: 'Showroom amarillo eléctrico y carbón con selector de acabados.',
    },
    summary: {
      en: 'Adapted for direct services: live finish & price switcher, animated KPIs, 3-pillar value strip, and test booking CTA.',
      fr: 'Adapté aux services directs : sélecteur de finitions & tarifs, KPI animés et prise de rendez-vous essai.',
      es: 'Adaptado a servicios directos: acabados y precios en vivo, KPIs animados y reservas.',
    },
    image: ASSETS.structEbike03,
    bgHex: '#121212',
    accentHex: '#FACC15',
    textHex: '#FFFFFF',
    metric: '47k',
    metricLabel: { en: 'Clients equipped', fr: 'Clients équipés', es: 'Clientes equipados' },
  },
  {
    id: 'clearsmile-04',
    code: '04',
    name: 'ClearSmile Dental',
    mode: 'preserved',
    sector: { en: 'Dentist & Dental Clinic', fr: 'Dentiste & clinique dentaire', es: 'Dentista y clínica dental' },
    headline: {
      en: 'Ice-blue, royal navy & peach frame tailored for patient trust.',
      fr: 'Cadre bleu glacé, marine & pêche pensé pour la confiance patient.',
      es: 'Marco azul hielo, marino y melocotón centrado en confianza.',
    },
    summary: {
      en: 'Dental clinic structure preserved with original identity: emergency 24/7, 3 price pills (150€/180€/220€), team reviews & stats.',
      fr: 'Structure dentiste conservée (identité différenciée) : urgences 24/7, tarifs (150€/180€/220€), équipe & stats.',
      es: 'Estructura dental conservada (identidad propia): urgencias, tarifas, equipo y métricas.',
    },
    image: ASSETS.structDentist04,
    bgHex: '#F3F7FB',
    accentHex: '#1E3A6E',
    textHex: '#1E3A6E',
    metric: '644+',
    metricLabel: { en: 'Implants & restorations', fr: 'Implants posés', es: 'Implantes' },
  },
  {
    id: 'solenne-05',
    code: '05',
    name: 'Solenne Skin',
    mode: 'adapted',
    sector: { en: 'Beauty & Wellness Institute', fr: 'Institut beauté & soins', es: 'Estética y bienestar' },
    headline: {
      en: 'Gallery stone & terracotta treatments with live duration chips.',
      fr: 'Soins pierre & terracotta avec sélecteur de durée et tarifs dynamiques.',
      es: 'Tratamientos piedra y terracota con selector de duración en vivo.',
    },
    summary: {
      en: 'Adapted for direct services: split editorial hero, animated counters, 30m/60m/Cure price switcher & gift banner.',
      fr: 'Adapté aux services directs : héro éditorial, compteurs animés, formats 30m/60m/Cure et bon découverte.',
      es: 'Adaptado a servicios directos: hero editorial, contadores y formatos 30m/60m/Bono.',
    },
    image: ASSETS.structSkincare05,
    bgHex: '#F5F5F4',
    accentHex: '#C9835E',
    textHex: '#111114',
    metric: '141+',
    metricLabel: { en: 'Returning clients', fr: 'Clientes fidèles', es: 'Clientes fieles' },
  },
  {
    id: 'craftline-06',
    code: '06',
    name: 'CraftLine Rénovation',
    mode: 'preserved',
    sector: { en: 'Interior Renovation & Building', fr: 'Rénovation intérieure & bâtiment', es: 'Reformas y obra' },
    headline: {
      en: 'Charcoal & construction orange trades with overlapping promise bar.',
      fr: 'Anthracite & orange chantier avec bandeau promesse chevauchant.',
      es: 'Antracita y naranja obra con barra de promesa superpuesta.',
    },
    summary: {
      en: 'Renovation structure preserved with original identity: team hero, 2×2 trade grid, 4 pillars & animated stats.',
      fr: 'Structure rénovation conservée (identité différenciée) : équipe, grille 2×2 métiers, 4 piliers & stats animées.',
      es: 'Estructura reformas conservada (identidad propia): equipo, grilla 2×2 y métricas.',
    },
    image: ASSETS.structRenovationTeam06,
    bgHex: '#FFFFFF',
    accentHex: '#EA580C',
    textHex: '#1F2937',
    metric: '98%',
    metricLabel: { en: 'Client recommendation', fr: 'Recommandation client', es: 'Recomendación' },
  },
  {
    id: 'chene-07',
    code: '07',
    name: 'Chêne & Atelier',
    mode: 'preserved',
    sector: { en: 'Carpentry & Woodworking', fr: 'Menuiserie & ébénisterie', es: 'Carpintería y ebanistería' },
    headline: {
      en: 'Espresso wood & burnt terracotta craft with essence swatches.',
      fr: 'Bois expresso & terre cuite avec sélecteur d’essences et vidéo.',
      es: 'Madera expreso y terracota con selector de acabados.',
    },
    summary: {
      en: 'Woodworking structure preserved with original identity: numbered services (01–03), wood swatches & animated stats.',
      fr: 'Structure menuiserie conservée (identité différenciée) : services 01–03, essences bois et compteurs animés.',
      es: 'Estructura carpintería conservada (identidad propia): servicios 01–03 y métricas animadas.',
    },
    image: ASSETS.structWoodwork07,
    bgHex: '#1A1412',
    accentHex: '#D96B27',
    textHex: '#FFFFFF',
    metric: '340+',
    metricLabel: { en: 'Custom pieces', fr: 'Pièces sur mesure', es: 'Piezas a medida' },
  },
  {
    id: 'lame-08',
    code: '08',
    name: 'Atelier Lame & Fils',
    mode: 'preserved',
    sector: { en: 'Barbershop & Grooming', fr: 'Barbier & grooming', es: 'Barbería y cuidado' },
    headline: {
      en: 'White, matte charcoal & copper-coral shop with live cart.',
      fr: 'Blanc, anthracite & cuivre avec boutique et panier interactif.',
      es: 'Blanco, carbón y cobre con tienda y carrito interactivo.',
    },
    summary: {
      en: 'Barbershop structure preserved with original identity: Express/Signature mode, 4 services, shop cart & −30% promo.',
      fr: 'Structure barbier conservée (identité différenciée) : mode Express/Signature, 4 services, boutique et −30%.',
      es: 'Estructura barbería conservada (identidad propia): modo Express/Signature, tienda y promo.',
    },
    image: ASSETS.artisanBarberBusy,
    bgHex: '#1A1A1D',
    accentHex: '#D96C4A',
    textHex: '#FFFFFF',
    metric: '−30%',
    metricLabel: { en: 'First visit offer', fr: 'Offre 1re visite', es: 'Oferta 1ª visita' },
  },
  {
    id: 'clarte-09',
    code: '09',
    name: 'Clarté Propre',
    mode: 'preserved',
    sector: { en: 'Residential & Pro Cleaning', fr: 'Nettoyage maison & pro', es: 'Limpieza hogar y pro' },
    headline: {
      en: 'Obsidian & sunshine yellow booking-first cleaning showcase.',
      fr: 'Noir & jaune vif avec barre de réservation intégrée et tarifs.',
      es: 'Obsidiana y amarillo vivo con barra de reserva y tarifas.',
    },
    summary: {
      en: 'Cleaning structure preserved with original identity: inline booking bar, weekly −15% toggle & animated counters.',
      fr: 'Structure nettoyage conservée (identité différenciée) : réservation en ligne, option hebdo −15% et KPI animés.',
      es: 'Estructura limpieza conservada (identidad propia): reserva rápida y descuento semanal.',
    },
    image: ASSETS.structCleaning09,
    bgHex: '#FFFFFF',
    accentHex: '#E0AE00',
    textHex: '#111110',
    metric: '99%',
    metricLabel: { en: 'Satisfaction rate', fr: 'Satisfaction client', es: 'Satisfacción' },
  },
  {
    id: 'patte-10',
    code: '10',
    name: 'Patte & Compagnie',
    mode: 'preserved',
    sector: { en: 'Pet Boutique & Care', fr: 'Animalerie & boutique animaux', es: 'Mascotas y cuidados' },
    headline: {
      en: 'Botanical teal & terracotta store with circular portrait hero.',
      fr: 'Vert pétrole & terracotta avec filtre boutique et panier.',
      es: 'Verde petróleo y terracota con filtro de tienda y carrito.',
    },
    summary: {
      en: 'Pet-store structure preserved with original identity: −20% banner, category filter, live cart & customer reviews.',
      fr: 'Structure animalerie conservée (identité différenciée) : promo −20%, filtres, panier actif et avis clients.',
      es: 'Estructura mascotas conservada (identidad propia): promo −20%, filtros y carrito.',
    },
    image: ASSETS.structPetDog10,
    bgHex: '#173439',
    accentHex: '#D07D5C',
    textHex: '#FFFFFF',
    metric: '4 500+',
    metricLabel: { en: 'Happy households', fr: 'Foyers équipés', es: 'Hogares felices' },
  },
  {
    id: 'moreau-11',
    code: '11',
    name: 'Moreau & Associés',
    mode: 'preserved',
    sector: { en: 'Law Firm & Advisory', fr: 'Cabinet d’avocats & droit', es: 'Despacho jurídico' },
    headline: {
      en: 'Bronze charcoal & warm gold firm with 3×3 practice selector.',
      fr: 'Anthracite bronze & or sobre avec grille 3×3 des domaines.',
      es: 'Carbón bronce y oro cálido con grilla 3×3 de áreas.',
    },
    summary: {
      en: 'Law-firm structure preserved with original identity: floating stats card, 9 practice areas & consultation form.',
      fr: 'Structure juridique conservée (identité différenciée) : chiffres flottants, 9 domaines et prise de RDV.',
      es: 'Estructura jurídica conservada (identidad propia): métricas, 9 áreas y consulta.',
    },
    image: ASSETS.structLawyer11,
    bgHex: '#24211E',
    accentHex: '#C2A47E',
    textHex: '#FFFFFF',
    metric: '95%',
    metricLabel: { en: 'Resolved cases', fr: 'Dossiers aboutis', es: 'Casos resueltos' },
  },
  {
    id: 'serenite-12',
    code: '12',
    name: 'Sérénité Studio',
    mode: 'preserved',
    sector: { en: 'Yoga & Wellness Studio', fr: 'Studio de yoga & bien-être', es: 'Estudio de yoga' },
    headline: {
      en: 'Mist white & calm sage studio with level filter and pricing.',
      fr: 'Blanc pur & sauge apaisante avec filtres de niveau et tarifs.',
      es: 'Blanco y verde salvia con filtros de nivel y precios.',
    },
    summary: {
      en: 'Yoga structure preserved with original identity: Doux/Dynamique filter, 3 passes & live studio stats.',
      fr: 'Structure yoga conservée (identité différenciée) : filtre Doux/Dynamique, 3 formules et chiffres animés.',
      es: 'Estructura yoga conservada (identidad propia): filtro de nivel, 3 planes y métricas.',
    },
    image: ASSETS.structYoga12,
    bgHex: '#FFFFFF',
    accentHex: '#5E7A78',
    textHex: '#1F2B2A',
    metric: '650+',
    metricLabel: { en: 'Active members', fr: 'Élèves actifs', es: 'Alumnos activos' },
  },
  {
    id: 'celeste-13',
    code: '13',
    name: 'Maison Céleste',
    mode: 'preserved',
    sector: { en: 'Wedding Planner & Events', fr: 'Wedding planner & mariages', es: 'Bodas y eventos' },
    headline: {
      en: 'Obsidian, white & blush planner with formula selector.',
      fr: 'Noir, blanc & pêche poudré avec sélecteur de formules.',
      es: 'Obsidiana, blanco y rubor con selector de paquetes.',
    },
    summary: {
      en: 'Wedding structure preserved with original identity: bouquet hero, 3 formulas & inquiry form.',
      fr: 'Structure mariage conservée (identité différenciée) : héro bouquet, 3 formules et formulaire dédié.',
      es: 'Estructura bodas conservada (identidad propia): hero floral, 3 fórmulas y contacto.',
    },
    image: ASSETS.structWedding13,
    bgHex: '#0F0F0F',
    accentHex: '#E8C4B4',
    textHex: '#FFFFFF',
    metric: '120+',
    metricLabel: { en: 'Events crafted', fr: 'Célébrations créées', es: 'Eventos creados' },
  },
];

const STYLE_TRANSFER_DIMENSIONS = [
  { en: 'Color palette', fr: 'Couleurs & contrastes', es: 'Paleta de colores' },
  { en: 'Typography & fonts', fr: 'Polices d’écriture', es: 'Tipografías y fuentes' },
  { en: 'Element layout', fr: 'Disposition des éléments', es: 'Disposición de elementos' },
  { en: 'Visual & imagery style', fr: 'Style des visuels', es: 'Estilo visual' },
  { en: 'Services presentation', fr: 'Présentation des services', es: 'Presentación de servicios' },
  { en: 'Menu & navigation', fr: 'Design des menus', es: 'Diseño de menús' },
  { en: 'Animation style', fr: 'Style des animations', es: 'Estilo de animaciones' },
  { en: 'Button design', fr: 'Design des boutons', es: 'Diseño de botones' },
  { en: 'Page organization', fr: 'Organisation des pages', es: 'Organización de páginas' },
];

export function WebsitesShowcaseSection({ lang, onOpenAuth, onNavigate }: WebsitesShowcaseSectionProps) {
  const [webBilling, setWebBilling] = useState<'monthly' | 'buyout'>('monthly');
  const [activeStructureModal, setActiveStructureModal] = useState<StructurePreviewId | null>(null);
  const [structureFilter, setStructureFilter] = useState<'all' | 'preserved' | 'adapted'>('all');

  const visibleStructures = STRUCTURE_MODELS_01_06.filter((s) =>
    structureFilter === 'all' ? true : s.mode === structureFilter
  );

  return (
    <div className="space-y-20">
      {/* 0. FANNED MULTI-SITE SHOWCASE BANNER */}
      <ShowcaseFanSection
        lang={lang}
        onOpenStructure={(id) => setActiveStructureModal(id)}
      />

      {/* 1. COMMON FRUSTRATIONS */}
      <div className="space-y-8">
        <RevealBlock variant="slide-right" className="max-w-3xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
            {lang === 'fr'
              ? 'Les 8 problèmes les plus fréquents des sites d’entreprises locales.'
              : lang === 'es'
              ? 'Los 8 problemas más habituales en webs de negocios locales.'
              : 'The 8 frustrations we hear most from local business owners.'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
            {lang === 'fr'
              ? 'Voici ce que nous corrigeons systématiquement avant la mise en ligne de chaque nouveau site LocalBoost.'
              : lang === 'es'
              ? 'Esto es lo que corregimos de serie antes de publicar cada nueva web LocalBoost.'
              : 'Every frustration below shaped the structure, conversion flow, and SEO foundation built into our websites.'}
          </p>
        </RevealBlock>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          style={{ perspective: '1400px' }}
        >
          {FRUSTRATIONS.map((item, idx) => (
            <RevealBlock
              key={item.en}
              variant="depth"
              delayMs={idx * 70}
              className="group relative overflow-hidden rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-[#F0FDFA] dark:bg-[#0B1219] p-5 flex flex-col gap-2 transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60 hover:shadow-[0_16px_36px_rgba(22,184,166,0.14)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF] opacity-75 group-hover:opacity-100 transition-opacity"
              />
              <span className="font-display text-2xl font-bold text-[#0E7A6E] dark:text-[#2DD4BF] leading-none" aria-hidden="true">
                «
              </span>
              <p className="text-sm font-semibold text-[#14213D] dark:text-slate-100 leading-snug">{t(item, lang)}</p>
            </RevealBlock>
          ))}
        </div>
      </div>

      {/* 2. EVERY COMPLAINT BECAME A FEATURE */}
      <RevealBlock
        variant="depth"
        className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 sm:p-10 space-y-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]"
        />
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
            {lang === 'fr'
              ? 'Chaque plainte est devenue une caractéristique.'
              : lang === 'es'
              ? 'Cada queja se convirtió en una función.'
              : 'Every complaint became a built-in feature.'}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
            {lang === 'fr'
              ? 'Un site web pensé pour les questions concrètes que se posent réellement les dirigeants d’entreprises locales.'
              : lang === 'es'
              ? 'Una web diseñada alrededor de las dudas reales que tienen los propietarios de negocios locales.'
              : 'Designed around the real obstacles that keep local service websites from generating calls and quotes.'}
          </p>
        </div>

        <div className="divide-y divide-[#E5EAF1] dark:divide-[#1D232D]">
          {COMPLAINT_TO_FEATURE.map((row) => (
            <div
              key={row.title.en}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start rounded-lg transition-colors hover:bg-[#F7F9FC]/60 dark:hover:bg-white/[0.02]"
            >
              <div className="md:col-span-5 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#16B8A6] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-400 line-through decoration-[#0E7A6E]/60 dark:decoration-[#2DD4BF]/60">
                  {t(row.complaint, lang)}
                </p>
              </div>
              <div className="md:col-span-7 space-y-1">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#14213D] dark:text-white">
                  {t(row.title, lang)}
                </h3>
                <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed">{t(row.detail, lang)}</p>
              </div>
            </div>
          ))}
        </div>
      </RevealBlock>

      {/* 2B. INTERACTIVE COLORS & BACKGROUNDS CUSTOMIZER */}
      <ColorCustomizerSection lang={lang} />

      {/* 3. COMPLETE CATALOG: NEW ANIMATED STRUCTURE MODELS (01–13) + LOCAL TRADES */}
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <RevealBlock variant="slide-right" className="max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white text-balance">
              {lang === 'fr'
                ? 'Quelques modèles de notre bibliothèque de structures vivantes et colorées.'
                : lang === 'es'
                ? 'Algunos modelos de nuestra biblioteca de estructuras vivas y coloridas.'
                : 'A selection from our library of vivid, animated website structures.'}
            </h2>
          </RevealBlock>
          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-white dark:bg-[#0B0F16] border border-[#E5EAF1] dark:border-[#1D232D] p-1 self-start shrink-0">
            {[
              { id: 'all' as const, label: lang === 'fr' ? 'Toutes (13)' : 'All (13)' },
              { id: 'preserved' as const, label: lang === 'fr' ? 'Professions conservées (9)' : 'Preserved (9)' },
              { id: 'adapted' as const, label: lang === 'fr' ? 'Adaptées services directs (4)' : 'Adapted (4)' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStructureFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  structureFilter === f.id ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          style={{ perspective: '1400px' }}
        >
          {visibleStructures.map((item, idx) => {
              const isDarkCard = item.textHex === '#FFFFFF';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveStructureModal(item.id)}
                  className="group rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] overflow-hidden text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16B8A6] hover:shadow-[0_22px_48px_rgba(20,33,61,0.16)] dark:hover:shadow-[0_22px_52px_rgba(0,0,0,0.65)] flex flex-col justify-between lb-depth-emerge"
                  style={{ backgroundColor: item.bgHex, color: item.textHex, animationDelay: `${Math.min(idx, 8) * 70}ms` }}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-4 flex flex-col justify-between">
                        <div className="flex items-center justify-between text-[11px] font-semibold text-white">
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ backgroundColor: item.accentHex }}
                              aria-hidden="true"
                            />
                            {item.code}. {t(item.sector, lang)}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded bg-black/70 px-2 py-1 text-[11px] text-white shrink-0">
                            <Eye className="h-3 w-3" style={{ color: item.accentHex }} />
                            {lang === 'fr' ? 'Ouvrir' : lang === 'es' ? 'Abrir' : 'Explore'}
                          </span>
                        </div>
                        <div className="flex items-end justify-between gap-3">
                          <p className="font-display text-lg font-extrabold text-white leading-tight">
                            {item.name}
                          </p>
                          <div className="text-right shrink-0">
                            <p
                              className="font-display text-xl font-extrabold leading-none tabular-nums"
                              style={{ color: item.accentHex }}
                            >
                              {item.metric}
                            </p>
                            <p className="text-[10px] text-slate-200 mt-0.5">
                              {t(item.metricLabel, lang)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <p
                        className="text-[11px] font-semibold"
                        style={{ color: item.accentHex === '#FDE6D4' ? '#1E3A6E' : item.accentHex }}
                      >
                        {item.mode === 'preserved'
                          ? lang === 'fr'
                            ? 'Structure d’activité conservée · Identité différenciée'
                            : lang === 'es'
                            ? 'Estructura conservada · Identidad propia'
                            : 'Activity structure preserved · Differentiated brand'
                          : lang === 'fr'
                          ? 'Adapté aux services directs'
                          : lang === 'es'
                          ? 'Adaptado a servicios directos'
                          : 'Adapted for direct services'}
                      </p>
                      <h3 className="font-display text-base font-bold leading-snug">
                        {t(item.headline, lang)}
                      </h3>
                      <p className={`text-xs leading-relaxed ${isDarkCard ? 'text-slate-300' : 'text-slate-600'}`}>
                        {t(item.summary, lang)}
                      </p>
                    </div>
                  </div>

                  <div className={`px-5 pb-5 pt-2 flex items-center justify-between text-xs font-semibold border-t ${isDarkCard ? 'border-white/10' : 'border-slate-200/70'}`}>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-3 w-5 rounded-sm border border-black/10" style={{ backgroundColor: item.accentHex }} />
                      <span className={isDarkCard ? 'text-slate-300' : 'text-slate-600'}>
                        {lang === 'fr' ? 'Aperçu animé plein écran' : 'Full-page animated preview'}
                      </span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </button>
              );
          })}
        </div>

        {/* AI Design Style Transfer Feature Callout */}
        <RevealBlock
          variant="depth"
          className="relative overflow-hidden rounded-2xl bg-[#0B1426] text-white border border-white/10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <SectionBackdrop variant="dark" withBeams />
          <div className="relative lg:col-span-5 space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
              <span className="bg-gradient-to-r from-[#2DD4BF] via-[#618EFF] to-[#2DD4BF] bg-[length:200%_auto] bg-clip-text text-transparent lb-gradient-flow">
                AI Design Style Transfer
              </span>
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {lang === 'fr'
                ? 'Fournissez l’URL d’un site de référence ou importez vos captures d’écran. L’IA extrait les 9 caractéristiques clés du design et les applique automatiquement au site de votre client tout en préservant son identité de marque.'
                : lang === 'es'
                ? 'Indica la URL de una web o sube capturas de pantalla. La IA extrae los 9 rasgos clave del diseño y los aplica manteniendo la identidad de tu cliente.'
                : 'Provide any reference website URL or upload inspiration screenshots. AI extracts all 9 design characteristics and applies them to your client site while preserving their own brand identity.'}
            </p>
            <button
              type="button"
              onClick={() => onOpenAuth('signup', { source: 'service', serviceId: 'websites' })}
              className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === 'fr'
                  ? 'Tester AI Design Style Transfer'
                  : lang === 'es'
                  ? 'Probar AI Design Style Transfer'
                  : 'Try AI Design Style Transfer'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="relative lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {STYLE_TRANSFER_DIMENSIONS.map((dim, idx) => (
              <div
                key={dim.en}
                className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-1.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16B8A6]/50 hover:bg-white/[0.08]"
              >
                <span className="font-mono text-[11px] font-semibold text-[#16B8A6] tabular-nums">
                  0{idx + 1}
                </span>
                <p className="text-xs font-semibold text-white leading-snug">
                  {t(dim, lang)}
                </p>
              </div>
            ))}
          </div>
        </RevealBlock>
      </div>

      {/* 3B. COMPATIBLE PAGE BUILDERS & EDITORS */}
      <CompatibleEditorsSection lang={lang} />

      {/* 4. PRICING */}
      <div id="service-pricing" className="space-y-8 scroll-mt-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <RevealBlock variant="slide-right" className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
              {lang === 'fr'
                ? 'Des sites à plus de 3 500 $, accessibles en paiement mensuel.'
                : lang === 'es'
                ? 'Webs de más de $3,500, disponibles en pago mensual.'
                : 'A $3,500+ website. Paid monthly with zero setup fee.'}
            </h2>
            <p className="mt-2.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
              {lang === 'fr'
                ? 'Nous concevons d’abord votre site de A à Z, sans frais d’installation. Vous pouvez aussi l’acheter directement pour économiser jusqu’à 1 557 $.'
                : lang === 'es'
                ? 'Creamos tu web completa primero, sin cuota de alta. También puedes comprarla directamente y ahorrar hasta $1,557.'
                : 'We build your site first with no upfront shock — or buy it outright and save up to $1,557.'}
            </p>
          </RevealBlock>
          <div className="inline-flex rounded-xl bg-white dark:bg-[#0B0F16] border border-[#E5EAF1] dark:border-[#1D232D] p-1 self-start shrink-0">
            <button
              type="button"
              onClick={() => setWebBilling('monthly')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                webBilling === 'monthly' ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]' : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
              }`}
            >
              {lang === 'fr' ? 'Paiement mensuel' : lang === 'es' ? 'Pago mensual' : 'Monthly'}
            </button>
            <button
              type="button"
              onClick={() => setWebBilling('buyout')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                webBilling === 'buyout' ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]' : 'text-[#475569] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
              }`}
            >
              {lang === 'fr'
                ? 'Achat unique · −1 557 $'
                : lang === 'es'
                ? 'Compra · Ahorra $1,557'
                : 'Buy Outright · Save $1,557'}
            </button>
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ perspective: '1400px' }}
        >
          {WEBSITE_PLANS.map((plan, idx) => (
            <RevealBlock
              key={plan.id}
              variant="depth"
              delayMs={idx * 130}
              className={`relative overflow-hidden rounded-2xl border p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                plan.highlight
                  ? 'bg-[#0B1426] dark:bg-[#0c1d21] text-white border-[#16B8A6] shadow-xl'
                  : 'bg-white dark:bg-[#0B0F16] text-[#202B3C] dark:text-slate-100 border-[#E5EAF1] dark:border-[#1D232D] hover:border-[#16B8A6]/60'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]"
              />
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className={`font-display text-xl font-bold ${plan.highlight ? 'text-white' : 'text-[#14213D] dark:text-white'}`}>
                    {t(plan.name, lang)}
                  </h3>
                  {plan.highlight && (
                    <span className="text-[11px] font-semibold text-[#16B8A6]">
                      {lang === 'fr' ? 'Le plus choisi' : lang === 'es' ? 'Más popular' : 'Most popular'}
                    </span>
                  )}
                </div>
                <p className={`text-xs mt-1.5 leading-relaxed ${plan.highlight ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'}`}>
                  {t(plan.tagline, lang)}
                </p>

                <div className="mt-5">
                  <p className="font-display text-4xl font-extrabold tabular-nums">
                    ${webBilling === 'monthly' ? plan.monthly : plan.buyout.toLocaleString()}
                    {webBilling === 'monthly' && (
                      <span className={`text-xs font-normal ml-1 ${plan.highlight ? 'text-slate-300' : 'text-[#64748B] dark:text-slate-400'}`}>
                        {lang === 'fr' ? '/mois' : lang === 'es' ? '/mes' : '/mo'}
                      </span>
                    )}
                  </p>
                  <p className={`mt-1 text-xs ${plan.highlight ? 'text-[#16B8A6]' : 'text-[#0E7A6E] dark:text-[#2DD4BF]'}`}>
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

                <ul className={`mt-6 space-y-2.5 text-sm ${plan.highlight ? 'text-slate-200' : 'text-[#334155] dark:text-slate-300'}`}>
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
                onClick={() =>
                  onOpenAuth('signup', {
                    source: 'website-plan',
                    serviceId: 'websites',
                    planId: plan.id,
                    billing: webBilling,
                  })
                }
                className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                  plan.highlight
                    ? 'bg-[#16B8A6] text-[#0B1426] hover:bg-[#19ccb8]'
                    : 'bg-[#14213D] text-white hover:bg-[#1E3158]'
                }`}
              >
                {t(plan.cta, lang)}
              </button>
            </RevealBlock>
          ))}
        </div>

        <p className="text-center text-xs text-[#64748B] max-w-2xl mx-auto leading-relaxed">
          {lang === 'fr'
            ? 'Le tarif mensuel est valable pour une durée de 24 mois et inclut les services d’hébergement et de sécurité, sans aucun frais supplémentaire. À l’issue de cette période, le site est intégralement payé et devient votre propriété ; le forfait passe alors à l’option « Hébergement seul », au tarif de 95 $ par mois. (Optionnel)'
            : lang === 'es'
            ? 'La cuota mensual es válida durante 24 meses e incluye alojamiento y seguridad sin costes adicionales. Al finalizar este periodo, la web queda totalmente pagada y pasa a ser tuya; el plan pasa entonces a la opción «Solo alojamiento» por $95 al mes. (Opcional)'
            : 'Monthly plans run for 24 months and include hosting and security at no extra cost. After this period, your website is paid in full and becomes yours; the plan then moves to the “Hosting Only” option at $95 per month. (Optional)'}
        </p>

        {/* 8 SHARED INCLUSIONS */}
        <RevealBlock
          variant="depth"
          className="relative overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-[#1D232D] bg-white dark:bg-[#0B0F16] p-6 sm:p-8 space-y-5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF]"
          />
          <h3 className="font-display text-lg font-bold text-[#14213D] dark:text-white">
            {lang === 'fr'
              ? 'Inclus dans chaque formule'
              : lang === 'es'
              ? 'Incluido en todos los planes'
              : 'Included with every website plan'}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm text-[#334155] dark:text-slate-300">
            {SHARED_INCLUSIONS.map((inc) => (
              <div key={inc.en} className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
                <span>{t(inc, lang)}</span>
              </div>
            ))}
          </div>
        </RevealBlock>

        {/* GUIDANCE CTA BAR */}
        <div className="relative overflow-hidden rounded-2xl bg-[#0B1426] text-white border border-white/10 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <SectionBackdrop variant="dark" withBeams />
          <div className="relative space-y-1">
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
            className="relative rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-all hover:-translate-y-0.5 shrink-0 self-start sm:self-auto whitespace-nowrap"
          >
            {lang === 'fr' ? 'Parler à l’équipe' : lang === 'es' ? 'Hablar con el equipo' : 'Book a Call'}
          </button>
        </div>
      </div>

      {/* 4B. MODERN WEB TECHNOLOGIES */}
      <ModernWebTechSection lang={lang} />

      {/* 5. ZERO-RISK PILLARS */}
      <div className="space-y-8">
        <RevealBlock variant="slide-right" className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] dark:text-white">
            {lang === 'fr'
              ? 'Vous ne prenez aucun risque. Nous assumons le lancement.'
              : lang === 'es'
              ? 'Sin riesgo inicial. Nosotros nos encargamos.'
              : 'Zero upfront risk. You stay in control.'}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
            {lang === 'fr'
              ? 'Nous bâtissons votre site complet avant tout engagement long terme. S’il ne vous convient pas, vous arrêtez librement.'
              : lang === 'es'
              ? 'Creamos tu web completa antes de cualquier compromiso largo. Si no te encaja, puedes detenerlo.'
              : 'We design the complete site before asking for a big commitment, backed by transparent monthly terms.'}
          </p>
        </RevealBlock>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          style={{ perspective: '1400px' }}
        >
          {ZERO_RISK_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <RevealBlock
                key={pillar.title.en}
                variant="depth"
                delayMs={idx * 110}
                className="group relative overflow-hidden rounded-xl border border-[#E5EAF1] dark:border-[#1D232D] bg-[#F0FDFA] dark:bg-[#0B1219] p-5 space-y-2.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#16B8A6]/60 hover:shadow-lg"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#16B8A6] via-[#618EFF] to-[#2DD4BF] opacity-80"
                />
                <Icon className="h-5 w-5 text-[#0E7A6E] dark:text-[#2DD4BF]" />
                <h3 className="font-display text-base font-bold text-[#14213D] dark:text-white">
                  {t(pillar.title, lang)}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  {t(pillar.desc, lang)}
                </p>
              </RevealBlock>
            );
          })}
        </div>
      </div>

      {/* 6. FINAL ROI BANNER */}
      <RevealBlock
        variant="depth"
        className="relative overflow-hidden rounded-2xl bg-[#0B1426] border border-white/10 text-white px-6 py-12 sm:p-14 text-center space-y-5"
      >
        <SectionBackdrop variant="dark" withBeams />
        <h2 className="relative font-display text-3xl sm:text-4xl font-extrabold tracking-tight max-w-2xl mx-auto leading-tight lb-headline-enter-right">
          {lang === 'fr'
            ? 'Un petit budget ne devrait jamais limiter vos grandes ambitions !'
            : lang === 'es'
            ? '¡Un presupuesto pequeño nunca debería limitar tus grandes ambiciones!'
            : 'A small budget should never limit your big ambitions!'}
        </h2>
        <p className="relative text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
          {lang === 'fr'
            ? 'Profitez de notre expertise en visibilité locale et en gestion des avis Google pour donner à votre entreprise un site web à la hauteur de son image.'
            : lang === 'es'
            ? 'Aprovecha nuestra experiencia en visibilidad local y gestión de reseñas de Google para darle a tu empresa un sitio web a la altura de su imagen.'
            : 'Take advantage of our expertise in local visibility and Google review management to give your business a website that matches its image.'}
        </p>
        <div className="relative flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onOpenAuth('signup', { source: 'service', serviceId: 'websites' })}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-6 py-3 text-sm font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-all hover:-translate-y-0.5 shadow-[0_0_28px_rgba(22,184,166,0.28)]"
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
        <p className="relative text-xs text-slate-400">
          {lang === 'fr'
            ? 'Sans contrat · Prix garanti · Satisfait ou remboursé 30 jours'
            : lang === 'es'
            ? 'Sin contrato · Precio fijo · Garantía de 30 días'
            : 'No contract · Rate locked · 30-day money-back guarantee'}
        </p>
      </RevealBlock>

      {activeStructureModal && (
        <StructureTemplatesPreview
          templateId={activeStructureModal}
          lang={lang}
          onClose={() => setActiveStructureModal(null)}
          onUseTemplate={() => {
            setActiveStructureModal(null);
            onOpenAuth('signup', { source: 'service', serviceId: 'websites' });
          }}
        />
      )}
    </div>
  );
}
