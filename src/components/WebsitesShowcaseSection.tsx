import { useState } from 'react';
import {
  ArrowRight,
  Box,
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
  Cpu,
  Layers,
  Gauge,
} from 'lucide-react';
import type { Lang, RouteState } from '../types/site';
import type { StructurePreviewId, Wb3dPreset } from '../types/websiteBuilder';
import { WEBSITE_PLANS } from '../data/contentData';
import { ASSETS } from '../data/assets';
import { t } from '../data/translations';
import { Showcase3DCanvas } from './website-builder/Showcase3DCanvas';
import {
  FlagshipFullPagePreview,
  FLAGSHIP_IMAGES,
  type FlagshipPreviewId,
} from './website-builder/FlagshipFullPagePreview';
import { StructureTemplatesPreview } from './website-builder/StructureTemplatesPreview';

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
  is3d?: boolean;
  preset3d?: Wb3dPreset;
  benchmark?: { en: string; fr: string; es: string };
  highlights?: Array<{ en: string; fr: string; es: string }>;
}

const FLAGSHIP_3D_SHOWCASES: ShowcaseTrade[] = [
  {
    id: 'masterplan-3d',
    businessName: 'Horizon Tower 3D',
    trade: { en: 'Real Estate & Architecture', fr: 'Immobilier & architecture 3D', es: 'Inmobiliaria y arquitectura 3D' },
    city: 'WebGL · Masterplan',
    headline: {
      en: 'Interactive 3D building massing that books private tours.',
      fr: 'Maquette architecturale 3D interactive pour réserver des visites privées.',
      es: 'Maqueta arquitectónica 3D interactiva para reservar visitas privadas.',
    },
    cta: { en: 'Book Private Tour', fr: 'Réserver une visite privée', es: 'Reservar visita privada' },
    accent: '#16B8A6',
    image: ASSETS.heroStorefront,
    is3d: true,
    preset3d: 'masterplan',
    benchmark: {
      en: 'Interactive 3D Masterplan + Day/Night Lighting',
      fr: 'Standard marché : Masterplan 3D + mode Jour/Nuit',
      es: 'Estándar: Masterplan 3D + modo Día/Noche',
    },
    summary: {
      en: 'Stepped architectural tower with lit atrium core, reflective courtyard pool, instanced trees, and instant viewing booking.',
      fr: 'Tour étagée avec atrium lumineux, bassin miroir, arbres instanciés et prise de rendez-vous directement intégrée.',
      es: 'Torre escalonada con atrio iluminado, estanque reflectante, arbolado instanciado y reserva de visita.',
    },
    highlights: [
      { en: 'Day / Night ambient lighting toggle', fr: 'Bascule d’éclairage Jour / Nuit', es: 'Cambio de iluminación Día / Noche' },
      { en: '3 architectural finishes (Glass, Bronze, Slate)', fr: '3 finitions (Verre, Bronze, Ardoise)', es: '3 acabados (Cristal, Bronce, Pizarra)' },
      { en: 'Progressive HTML-first SEO + instant lead form', fr: 'HTML SEO immédiat + formulaire de visite', es: 'HTML SEO inmediato + formulario de visita' },
    ],
  },
  {
    id: 'saas-glass-3d',
    businessName: 'Aether Core SaaS',
    trade: { en: 'SaaS, AI & Tech Platforms', fr: 'SaaS, IA & plateformes tech', es: 'SaaS, IA y tecnología' },
    city: 'WebGL · Spatial Glass',
    headline: {
      en: 'Spatial glass & orbital nodes instead of flat screenshots.',
      fr: 'Prisme de verre spatial et nœuds orbitaux plutôt que de simples captures.',
      es: 'Cristal espacial y nodos orbitales en lugar de capturas planas.',
    },
    cta: { en: 'Request Live Demo', fr: 'Demander une démo', es: 'Solicitar demo' },
    accent: '#16B8A6',
    image: ASSETS.blogStreetfront,
    is3d: true,
    preset3d: 'saas-glass',
    benchmark: {
      en: 'Spatial Crystal + Bento Feature Grid',
      fr: 'Standard marché : Cristal spatial + grille Bento',
      es: 'Estándar: Cristal espacial + cuadrícula Bento',
    },
    summary: {
      en: 'Faceted metallic glass core with interlocking orbital gimbals and instanced particle constellation inspired by top Webflow & Framer tech launches.',
      fr: 'Cœur cristallin facetté, anneaux orbitaux métalliques et constellation de particules inspirés des lancements Webflow/Framer de référence.',
      es: 'Núcleo facetado con anillos orbitales metálicos y constelación de partículas inspirados en lanzamientos líderes.',
    },
    highlights: [
      { en: 'Zero external .glb download (instant boot)', fr: 'Zéro téléchargement .glb lourd (affichage instantané)', es: 'Sin descargas .glb pesadas (carga rápida)' },
      { en: '3 color ecosystems (Teal, Cobalt, Amber)', fr: '3 univers chromatiques (Teal, Cobalt, Ambre)', es: '3 ecosistemas de color (Teal, Cobalto, Ámbar)' },
      { en: 'Single focal CTA + Bento value matrix', fr: 'CTA unique fort + matrice Bento claire', es: 'CTA único + matriz de valor Bento' },
    ],
  },
  {
    id: 'luxury-product-3d',
    businessName: 'Chronos Atelier 3D',
    trade: { en: 'Luxury Retail & Configurator', fr: 'Luxe & configurateur produit 3D', es: 'Lujo y configurador 3D' },
    city: 'WebGL · PBR Studio',
    headline: {
      en: '360° studio product configurator with real metallic finishes.',
      fr: 'Configurateur produit 360° en éclairage studio avec finitions métalliques PBR.',
      es: 'Configurador de producto 360° con iluminación de estudio y acabados PBR.',
    },
    cta: { en: 'Reserve Edition', fr: 'Réserver en showroom', es: 'Reservar en boutique' },
    accent: '#C8A252',
    image: ASSETS.artisanBarberBusy,
    is3d: true,
    preset3d: 'luxury-product',
    benchmark: {
      en: 'Studio-Lit PBR Hardware Configurator',
      fr: 'Standard marché : Configurateur PBR studio',
      es: 'Estándar: Configurador PBR de estudio',
    },
    summary: {
      en: 'Precision multi-part chronometer with procedural CanvasTexture dial, sweeping seconds hand, brushed lugs, and live material switching.',
      fr: 'Chronographe multi-pièces avec cadran procédural haute définition, trotteuse animée, cornes brossées et changement de finition en direct.',
      es: 'Cronógrafo multipieza con esfera procedural, segundero animado y cambio de materiales en tiempo real.',
    },
    highlights: [
      { en: 'RoomEnvironment reflections for real metal', fr: 'Reflets studio RoomEnvironment réalistes', es: 'Reflejos de estudio RoomEnvironment' },
      { en: 'Brass, Titanium & Emerald dial options', fr: 'Finitions Laiton, Titane et Émeraude', es: 'Acabados Latón, Titanio y Esmeralda' },
      { en: '360° touch & mouse inspection', fr: 'Inspection fluide à 360° souris et tactile', es: 'Inspección 360° en ratón y móvil' },
    ],
  },
  {
    id: 'automotive-studio-3d',
    businessName: 'Veloce Aero Studio',
    trade: { en: 'Automotive & Precision Trades', fr: 'Auto, HVAC & industrie 3D', es: 'Automoción e industria 3D' },
    city: 'WebGL · Clearcoat',
    headline: {
      en: 'Showroom turntable showcasing engineering and clearcoat finishes.',
      fr: 'Plateau tournant showroom avec peinture vernie clearcoat et rotor animé.',
      es: 'Plataforma giratoria con acabado lacado clearcoat y turbina animada.',
    },
    cta: { en: 'Request Instant Quote', fr: 'Demander un devis technique', es: 'Pedir presupuesto técnico' },
    accent: '#16B8A6',
    image: ASSETS.artisanMechanicBusy,
    is3d: true,
    preset3d: 'automotive-studio',
    benchmark: {
      en: 'Showroom Turntable & Clearcoat Paint Swatches',
      fr: 'Standard marché : Turntable showroom & vernis clearcoat',
      es: 'Estándar: Showroom giratorio y lacado clearcoat',
    },
    summary: {
      en: 'Lathe-turned aerodynamic shroud, rotating 14-blade turbine rotor, chrome intake lip, and high-contrast glowing turntable rim.',
      fr: 'Carénage aérodynamique tourné, rotor 14 pales en rotation, entrée chromée et plateau lumineux haute précision.',
      es: 'Carenado aerodinámico, rotor giratorio de 14 álabes y plataforma iluminada.',
    },
    highlights: [
      { en: 'Clearcoat lacquer & anodized metal shaders', fr: 'Vernis clearcoat & métaux anodisés', es: 'Lacado clearcoat y metal anodizado' },
      { en: 'Ideal for auto, HVAC, solar & engineering', fr: 'Idéal auto, clim/PAC, solaire et industrie', es: 'Ideal para motor, clima, solar e industria' },
      { en: 'Direct quote & click-to-call drawer', fr: 'Devis technique et appel direct intégrés', es: 'Presupuesto y llamada directa integrados' },
    ],
  },
  {
    id: 'hospitality-3d',
    businessName: 'Solstice Pavilion',
    trade: { en: 'Hospitality & Boutique Spaces', fr: 'Hôtellerie, spa & lieux d’exception', es: 'Hotelería y espacios boutique' },
    city: 'WebGL · Architectural',
    headline: {
      en: 'Atmospheric spatial pavilion crafted to increase direct bookings.',
      fr: 'Pavillon architectural immersif conçu pour multiplier les réservations directes.',
      es: 'Pabellón arquitectónico inmersivo pensado para reservas directas.',
    },
    cta: { en: 'Check Availability', fr: 'Vérifier les disponibilités', es: 'Ver disponibilidad' },
    accent: '#16B8A6',
    image: ASSETS.heroStorefront,
    is3d: true,
    preset3d: 'hospitality',
    benchmark: {
      en: 'Warm Spatial Courtyard + Direct Booking Flow',
      fr: 'Standard marché : Cour spatiale chaleureuse & réservation',
      es: 'Estándar: Patio espacial cálido y reserva directa',
    },
    summary: {
      en: 'Travertine plinth, shallow infinity pool, cedar pergola lattice, and warm lantern bollards switching seamlessly between sunlit day and dusk.',
      fr: 'Socle en travertin, piscine miroir, pergola en cèdre et bornes lumineuses passant en douceur du jour ensoleillé au crépuscule.',
      es: 'Base de travertino, piscina reflectante, pérgola de cedro y transición día/atardecer.',
    },
    highlights: [
      { en: 'Warm timber, limestone & olive palettes', fr: 'Palettes Cèdre, Pierre et Méditerranée', es: 'Paletas Cedro, Piedra y Oliva' },
      { en: 'Dusk lantern glow for boutique ambiance', fr: 'Ambiance crépuscule à lanternes chaudes', es: 'Ambiente nocturno con iluminación cálida' },
      { en: 'Commission-free direct booking funnel', fr: 'Parcours de réservation directe sans commission', es: 'Reserva directa sin comisiones' },
    ],
  },
  {
    id: 'creative-kinetic-3d',
    businessName: 'Monolith Kinetic Lab',
    trade: { en: 'Creative Agencies & Studios', fr: 'Agences créatives & studios', es: 'Agencias creativas y estudios' },
    city: 'WebGL · Kinetic Art',
    headline: {
      en: 'Sculptural kinetic centerpiece paired with bold editorial typography.',
      fr: 'Sculpture cinétique temps réel associée à une typographie éditoriale forte.',
      es: 'Escultura cinética en tiempo real junto a tipografía editorial de impacto.',
    },
    cta: { en: 'Start a Project', fr: 'Lancer un projet', es: 'Iniciar un proyecto' },
    accent: '#16B8A6',
    image: ASSETS.artisanPainterBusy,
    is3d: true,
    preset3d: 'creative-kinetic',
    benchmark: {
      en: 'Kinetic WebGL Monolith (Spline / Awwwards Trend)',
      fr: 'Standard marché : Monolithe cinétique (tendance Awwwards / Spline)',
      es: 'Estándar: Monolito cinético (tendencia Awwwards / Spline)',
    },
    summary: {
      en: 'Twisted clearcoat torus-knot floating inside an obsidian gallery portal frame with counter-rotating gyroscopic metallic rings.',
      fr: 'Nœud sculptural en finition vernie suspendu dans un cadre galerie en obsidienne avec anneaux gyroscopiques contra-rotatifs.',
      es: 'Escultura torus-knot lacada flotando dentro de un marco galería con anillos giroscópicos.',
    },
    highlights: [
      { en: 'Smooth pause/resume & reduced-motion ready', fr: 'Pause/lecture fluide & respect de reduced-motion', es: 'Pausa/reanudar y soporte reduced-motion' },
      { en: 'Obsidian, Brass & Cobalt gallery themes', fr: 'Thèmes galerie Obsidienne, Laiton & Cobalt', es: 'Temas galería Obsidiana, Latón y Cobalto' },
      { en: 'Editorial case-study layout structure', fr: 'Structure éditoriale prête pour vos études de cas', es: 'Estructura editorial lista para casos de éxito' },
    ],
  },
];

const MARKET_PILLARS = [
  {
    icon: Cpu,
    title: {
      en: 'Procedural WebGL over heavy files',
      fr: '3D WebGL procédurale légère',
      es: 'WebGL procedural ligera',
    },
    desc: {
      en: 'Leading 3D sites avoid multi-megabyte .glb bottlenecks. Scenes render instantly using PBR shaders and Studio RoomEnvironment reflections.',
      fr: 'Les meilleurs sites 3D évitent les fichiers .glb trop lourds : les scènes s’affichent instantanément grâce aux matériaux PBR et reflets studio intégrés.',
      es: 'Las mejores webs 3D evitan archivos .glb pesados: se renderizan al instante con materiales PBR y reflejos de estudio.',
    },
  },
  {
    icon: Gauge,
    title: {
      en: 'HTML-first for SEO, GEO & AEO',
      fr: 'Performance & SEO / GEO / AEO intacts',
      es: 'SEO, GEO y AEO intactos',
    },
    desc: {
      en: 'Headlines, navigation, structured data, and CTAs stay semantic HTML so Google and AI assistants read 100% of your offer before 3D hydrates.',
      fr: 'Titres, menus, données structurées et boutons restent en vrai HTML sémantique : Google et les IA lisent 100 % de votre offre sans attendre la 3D.',
      es: 'Titulares, navegación y CTAs permanecen en HTML semántico para que Google e IA indexen toda tu oferta.',
    },
  },
  {
    icon: Layers,
    title: {
      en: 'Interactive storytelling that converts',
      fr: 'Interactivité 3D orientée conversion',
      es: 'Interactividad 3D orientada a ventas',
    },
    desc: {
      en: 'Inspired by top Spline, Webflow, and Framer launches: orbit inspection, live finish swatches, day/night toggles, paired with clear quote CTAs.',
      fr: 'Inspiré des références Spline, Webflow et Framer : rotation 360°, choix de finitions, mode jour/nuit et demande de devis toujours accessible.',
      es: 'Inspirado en referencias Spline, Webflow y Framer: rotación 360°, acabados, modo día/noche y CTA de presupuesto siempre visible.',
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

const SIGNATURE_SHOWCASES: Array<{
  id: FlagshipPreviewId;
  name: string;
  discipline: { en: string; fr: string; es: string };
  referenceNote: { en: string; fr: string; es: string };
  headline: { en: string; fr: string; es: string };
  summary: { en: string; fr: string; es: string };
  highlights: Array<{ en: string; fr: string; es: string }>;
  image: string;
  imageScaleClass?: string;
}> = [
  {
    id: 'threadlab',
    name: 'Atelier Loom 3D',
    discipline: {
      en: '3D Fashion & Product Configurator',
      fr: 'Mode 3D & configurateur produit',
      es: 'Moda 3D y configurador de producto',
    },
    referenceNote: {
      en: 'Inspired by ThreadLab studio workflows',
      fr: 'Inspiré de la direction produit ThreadLab',
      es: 'Inspirado en el flujo de estudio ThreadLab',
    },
    headline: {
      en: 'From sketch to photoreal 3D garment and live factory costing.',
      fr: 'Du croquis au vêtement 3D réaliste avec estimation usine en direct.',
      es: 'Del boceto a la prenda 3D realista con coste de producción en vivo.',
    },
    summary: {
      en: 'Switch wool, emerald silk, and stone linen swatches, toggle between studio render, macro weave, and interactive WebGL 3D, and estimate batch pricing live.',
      fr: 'Testez laine vierge, satin émeraude et lin sergé, basculez entre rendu studio, macro matière et scène WebGL 3D, et simulez vos tarifs par paliers.',
      es: 'Cambia entre lana, seda esmeralda y lino, alterna vista estudio/macro/WebGL y calcula costes por lote en tiempo real.',
    },
    highlights: [
      { en: 'Live textile & color switcher', fr: 'Sélecteur de matières & couleurs', es: 'Selector de tejidos y colores' },
      { en: 'Batch cost & lead-time calculator', fr: 'Simulateur de coûts & délais', es: 'Calculadora de costes y plazos' },
      { en: '4-stage sketch-to-production flow', fr: 'Parcours croquis → production en 4 étapes', es: 'Flujo boceto → producción en 4 pasos' },
    ],
    image: FLAGSHIP_IMAGES.threadlabHero,
  },
  {
    id: 'autopilot',
    name: 'StrataPilot',
    discipline: {
      en: 'Dark Fintech & SaaS Launch (10 Sections)',
      fr: 'SaaS & fintech dark mode (10 sections)',
      es: 'SaaS y fintech dark mode (10 secciones)',
    },
    referenceNote: {
      en: 'Inspired by Autopilot launch architecture',
      fr: 'Inspiré de l’architecture de lancement Autopilot',
      es: 'Inspirado en la arquitectura de Autopilot',
    },
    headline: {
      en: 'Complete 10-section dark editorial site ready for Hostinger ZIP export.',
      fr: 'Site éditorial sombre complet en 10 sections, exportable en ZIP Hostinger.',
      es: 'Sitio editorial oscuro de 10 secciones listo para exportar en ZIP Hostinger.',
    },
    summary: {
      en: 'Includes header, monumental hero, interactive 3-step onboarding, value storytelling, stories, animated counters, feature tabs, FAQ accordion, CTA, and legal footer.',
      fr: 'Inclut menu, hero monumental, 3 étapes interactives, proposition de valeur, études de cas, compteurs animés, fonctionnalités, FAQ accordéon, CTA et pied de page légal.',
      es: 'Incluye menú, hero impactante, 3 pasos interactivos, historias, contadores animados, funciones, FAQ, CTA final y pie legal.',
    },
    highlights: [
      { en: 'Live [MY BRAND NAME] placeholder mode', fr: 'Aperçu temps réel avec [MY BRAND NAME]', es: 'Vista previa con [MY BRAND NAME]' },
      { en: 'Animated counters & FAQ accordion', fr: 'Compteurs animés & FAQ accordéon', es: 'Contadores animados y FAQ acordeón' },
      { en: 'ZIP export + Hostinger .htaccess', fr: 'Export ZIP + .htaccess Hostinger', es: 'Exportación ZIP + .htaccess Hostinger' },
    ],
    image: FLAGSHIP_IMAGES.autopilotHero,
  },
  {
    id: 'editorial',
    name: 'Noir & Field',
    discipline: {
      en: 'Creative Agency & Cultural Intelligence',
      fr: 'Agence créative & studio culturel',
      es: 'Agencia creativa y estudio cultural',
    },
    referenceNote: {
      en: 'Inspired by The Future in Black art direction',
      fr: 'Inspiré de la direction artistique The Future in Black',
      es: 'Inspirado en la dirección de The Future in Black',
    },
    headline: {
      en: 'Obsidian contrast, warm travertine chapters, and surrealist storytelling.',
      fr: 'Contraste obsidienne, chapitres en travertin chaud et récit surréaliste.',
      es: 'Contraste obsidiana, travertino cálido y narrativa visual surrealista.',
    },
    summary: {
      en: 'Asymmetrical editorial showcase featuring Creative Practices, Visual Storytelling, filterable Selected Work, audience tracks, awards ledger, founder portrait, and inquiry form.',
      fr: 'Vitrine éditoriale asymétrique : disciplines créatives, storytelling visuel, portfolio filtrable, publics cibles, distinctions, portrait fondateur et formulaire de collaboration.',
      es: 'Vitrina editorial asimétrica con disciplinas creativas, storytelling, portfolio filtrable, audiencias, reconocimientos, retrato fundador y contacto.',
    },
    highlights: [
      { en: 'Filterable Selected Work portfolio', fr: 'Portfolio filtrable par discipline', es: 'Portfolio filtrable por categoría' },
      { en: 'Obsidian / travertine / emerald rhythm', fr: 'Rythme obsidienne / travertin / émeraude', es: 'Ritmo obsidiana / travertino / esmeralda' },
      { en: 'Asymmetric founder portrait & inquiry', fr: 'Portrait fondateur & brief projet', es: 'Retrato fundador y formulario' },
    ],
    image: FLAGSHIP_IMAGES.editorialHero,
    imageScaleClass: 'scale-[1.28] group-hover:scale-[1.33]',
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
  const [previewTrade, setPreviewTrade] = useState<ShowcaseTrade | null>(null);
  const [activeFlagshipModal, setActiveFlagshipModal] = useState<FlagshipPreviewId | null>(null);
  const [activeStructureModal, setActiveStructureModal] = useState<StructurePreviewId | null>(null);
  const [active3dId, setActive3dId] = useState<string>(FLAGSHIP_3D_SHOWCASES[0].id);
  const [structureFilter, setStructureFilter] = useState<'all' | 'preserved' | 'adapted'>('all');

  const active3d = FLAGSHIP_3D_SHOWCASES.find((s) => s.id === active3dId) || FLAGSHIP_3D_SHOWCASES[0];
  const visibleStructures = STRUCTURE_MODELS_01_06.filter((s) =>
    structureFilter === 'all' ? true : s.mode === structureFilter
  );

  return (
    <div className="space-y-20">
      {/* -1. SIGNATURE FULL-PAGE FLAGSHIP MODELS (USER-CURATED BENCHMARKS) */}
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7A6E]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>
                {lang === 'fr'
                  ? 'Modèles Signatures · Sites complets interactifs'
                  : lang === 'es'
                  ? 'Modelos Signature · Webs completas interactivas'
                  : 'Signature Collection · Full-Page Interactive Websites'}
              </span>
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] text-balance">
              {lang === 'fr'
                ? 'Trois références d’élite, prêtes à ouvrir page complète et à personnaliser.'
                : lang === 'es'
                ? 'Tres referencias de élite, listas para explorar a pantalla completa.'
                : 'Three signature flagship sites ready to explore full-page.'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              {lang === 'fr'
                ? 'Ouvrez chaque site complet en un clic pour tester ses interactions réelles (matières 3D, simulateur de coûts, compteurs animés, portfolio filtrable, FAQ et export ZIP). Identités 100 % originales inspirées de vos références.'
                : lang === 'es'
                ? 'Abre cada web completa para probar sus interacciones reales (tejidos 3D, costes en vivo, contadores animados, portfolio filtrable y exportación ZIP). Identidades 100 % originales.'
                : 'Open any showcase to scroll and interact with the real full-page experience — fabric switching, live costing, animated counters, filterable portfolios, and Hostinger-ready ZIP export. 100% original branding.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#14213D] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#1E3158] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>
              {lang === 'fr' ? 'Ouvrir l’AI Website Builder' : lang === 'es' ? 'Abrir generador IA' : 'Open AI Website Builder'}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#16B8A6]" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {SIGNATURE_SHOWCASES.map((item, idx) => (
            <div
              key={item.id}
              className="group rounded-2xl border border-[#E5EAF1] bg-[#0B1426] text-white overflow-hidden flex flex-col justify-between hover:border-[#16B8A6] transition-colors"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveFlagshipModal(item.id)}
                  className="block relative w-full aspect-[16/10] overflow-hidden bg-[#050806] text-left"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      item.imageScaleClass || 'group-hover:scale-[1.04]'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1426] via-[#0B1426]/30 to-transparent p-4 flex flex-col justify-between">
                    <div className="flex items-center justify-between text-[11px] font-medium text-slate-200">
                      <span>0{idx + 1}. {t(item.discipline, lang)}</span>
                    </div>
                    <h3 className="font-display text-2xl font-extrabold text-white tracking-tight">
                      {item.name}
                    </h3>
                  </div>
                </button>

                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-medium text-[#16B8A6]">
                      {t(item.referenceNote, lang)}
                    </p>
                    <p className="font-display text-base font-bold text-white leading-snug">
                      {t(item.headline, lang)}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {t(item.summary, lang)}
                    </p>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-200">
                    {item.highlights.map((h) => (
                      <li key={h.en} className="flex items-start gap-2">
                        <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                        <span>{t(h, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveFlagshipModal(item.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#16B8A6] px-4 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>
                    {lang === 'fr' ? 'Explorer le site complet' : lang === 'es' ? 'Explorar sitio completo' : 'Explore Full Site'}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 0. FLAGSHIP INTERACTIVE 3D STAGE */}
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7A6E]">
              <Box className="h-3.5 w-3.5" />
              <span>
                {lang === 'fr'
                  ? 'Sélection Flagship 3D · Inspirée des standards mondiaux du web'
                  : lang === 'es'
                  ? 'Selección Flagship 3D · Estándares líderes de la web'
                  : 'Flagship 3D Showcase · Inspired by Market-Leading Web Benchmarks'}
              </span>
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D]">
              {lang === 'fr'
                ? 'Explorez nos 6 architectures de sites 3D interactifs en temps réel.'
                : lang === 'es'
                ? 'Explora nuestras 6 arquitecturas web 3D interactivas en tiempo real.'
                : 'Test 6 real-time interactive 3D website archetypes right here.'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              {lang === 'fr'
                ? 'Faites pivoter chaque scène 3D WebGL ci-dessous, changez les finitions matériaux et basculez entre Jour et Nuit. Chaque modèle associe esthétique haut de gamme (tendances Awwwards, Spline, Webflow & Framer) et structure HTML optimisée pour convertir.'
                : lang === 'es'
                ? 'Rota cada escena 3D WebGL en vivo, cambia los acabados de materiales y alterna entre Día y Noche. Cada modelo combina diseño de vanguardia con estructura HTML optimizada para convertir.'
                : 'Drag to orbit each live WebGL scene, switch material finishes, and toggle Day/Night lighting. Every archetype pairs flagship aesthetics with SEO-first HTML conversion structure.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>
              {lang === 'fr'
                ? 'Créer mon site 3D avec l’IA'
                : lang === 'es'
                ? 'Crear mi web 3D con IA'
                : 'Build a 3D Site with AI'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Live 3D Stage + Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <Showcase3DCanvas
              preset={active3d.preset3d || 'saas-glass'}
              accentHex={active3d.accent}
              label={active3d.businessName}
              heightClass="h-[340px] sm:h-[430px]"
            />
            <div className="rounded-xl border border-[#E5EAF1] bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold text-[#0E7A6E]">
                  {active3d.benchmark ? t(active3d.benchmark, lang) : t(active3d.trade, lang)}
                </p>
                <h3 className="font-display text-lg font-bold text-[#14213D]">
                  {active3d.businessName} — {t(active3d.headline, lang)}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {t(active3d.summary, lang)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTrade(active3d)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E3158] transition-colors shrink-0 self-start sm:self-center whitespace-nowrap"
              >
                <Eye className="h-3.5 w-3.5 text-[#16B8A6]" />
                <span>{lang === 'fr' ? 'Plein écran' : lang === 'es' ? 'Ampliar' : 'Full preview'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {FLAGSHIP_3D_SHOWCASES.map((item, idx) => {
              const selected = item.id === active3d.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive3dId(item.id)}
                  className={`rounded-xl border p-4 text-left transition-colors flex items-start justify-between gap-3 ${
                    selected
                      ? 'bg-[#0B1426] text-white border-[#0B1426]'
                      : 'bg-white text-[#14213D] border-[#E5EAF1] hover:border-[#16B8A6]'
                  }`}
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-semibold">
                      <span className={selected ? 'text-[#16B8A6]' : 'text-[#0E7A6E]'}>
                        0{idx + 1} · {t(item.trade, lang)}
                      </span>
                    </div>
                    <p className={`font-display text-sm font-bold truncate ${selected ? 'text-white' : 'text-[#14213D]'}`}>
                      {item.businessName}
                    </p>
                    <p className={`text-xs leading-snug line-clamp-2 ${selected ? 'text-slate-300' : 'text-[#64748B]'}`}>
                      {t(item.headline, lang)}
                    </p>
                  </div>
                  <Box className={`h-4 w-4 shrink-0 mt-0.5 ${selected ? 'text-[#16B8A6]' : 'text-[#64748B]'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Market-Benchmark Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MARKET_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title.en}
                className="rounded-xl border border-[#E5EAF1] bg-[#F0FDFA] p-5 space-y-2"
              >
                <Icon className="h-5 w-5 text-[#0E7A6E]" />
                <h3 className="font-display text-sm font-bold text-[#14213D]">
                  {t(pillar.title, lang)}
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {t(pillar.desc, lang)}
                </p>
              </div>
            );
          })}
        </div>
      </div>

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

      {/* 3. COMPLETE CATALOG: NEW ANIMATED STRUCTURE MODELS (01–13) + LOCAL TRADES */}
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold text-[#0E7A6E]">
              {lang === 'fr'
                ? 'Collection complète · 13 structures animées (9 conservées + 4 adaptées)'
                : lang === 'es'
                ? 'Colección completa · 13 estructuras animadas'
                : 'Complete Collection · 13 Animated Website Structures'}
            </p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#14213D] text-balance">
              {lang === 'fr'
                ? '13 structures vivantes et colorées inspirées de vos références.'
                : lang === 'es'
                ? '13 estructuras vibrantes y animadas inspiradas en tus referencias.'
                : '13 vivid, animated website structures inspired by your benchmarks.'}
            </h2>
            <p className="mt-2 text-sm text-[#475569] leading-relaxed">
              {lang === 'fr'
                ? 'Modèles 04, 06, 07, 08, 09, 10, 11, 12 et 13 : structure d’activité conservée avec identité différenciée. Modèles 01, 02, 03 et 05 : adaptés aux services directs. Chaque aperçu intègre compteurs animés, couleurs vives et contrôles interactifs.'
                : lang === 'es'
                ? 'Modelos 04, 06 y 07–13: estructura conservada con identidad propia. Modelos 01, 02, 03 y 05: adaptados a servicios directos.'
                : 'Models 04, 06, and 07–13 preserve their activity structure with original branding; models 01, 02, 03, and 05 are adapted for direct-service businesses. Every preview includes animated counters, vivid colors, and live controls.'}
            </p>
          </div>
          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-white border border-[#E5EAF1] p-1 self-start shrink-0">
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
                  structureFilter === f.id ? 'bg-[#16B8A6] text-[#0B1426]' : 'text-[#475569] hover:text-[#14213D]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleStructures.map((item) => {
              const isDarkCard = item.textHex === '#FFFFFF';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveStructureModal(item.id)}
                  className="group rounded-2xl border border-[#E5EAF1] overflow-hidden text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#16B8A6] flex flex-col justify-between"
                  style={{ backgroundColor: item.bgHex, color: item.textHex }}
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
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
        <div className="rounded-2xl bg-[#0B1426] text-white border border-white/10 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold text-[#16B8A6]">
              {lang === 'fr'
                ? 'Nouvelle fonctionnalité · Générateur SaaS'
                : lang === 'es'
                ? 'Nueva función · Generador SaaS'
                : 'New Capability · SaaS Website Builder'}
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
              AI Design Style Transfer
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
              onClick={() => onOpenAuth('signup')}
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

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {STYLE_TRANSFER_DIMENSIONS.map((dim, idx) => (
              <div
                key={dim.en}
                className="rounded-xl bg-white/5 border border-white/10 p-4 space-y-1.5"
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

      {/* INTERACTIVE SHOWCASE PREVIEW MODAL (LIVE 3D FOR FLAGSHIP MODELS) */}
      {previewTrade && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1426]/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={previewTrade.businessName}
          onClick={() => setPreviewTrade(null)}
        >
          <div
            className="w-full max-w-4xl rounded-2xl bg-white text-[#202B3C] border border-[#E5EAF1] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Browser chrome */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0B1426] text-white border-b border-white/10">
              <div className="text-xs font-mono-data text-slate-300 truncate">
                https://{previewTrade.id}.localboost-preview.example{previewTrade.is3d ? ' · WebGL 3D Interactive' : ''}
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

            {previewTrade.is3d && previewTrade.preset3d ? (
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-8 bg-[#0B1426] p-3">
                  <Showcase3DCanvas
                    preset={previewTrade.preset3d}
                    accentHex={previewTrade.accent}
                    label={previewTrade.businessName}
                    heightClass="h-[340px] sm:h-[420px]"
                  />
                </div>
                <div className="lg:col-span-4 p-6 bg-[#F7F9FC] flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <p className="text-[11px] font-semibold text-[#0E7A6E]">
                      {previewTrade.benchmark ? t(previewTrade.benchmark, lang) : t(previewTrade.trade, lang)}
                    </p>
                    <h4 className="font-display text-xl font-extrabold text-[#14213D] leading-tight">
                      {previewTrade.businessName}
                    </h4>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {t(previewTrade.summary, lang)}
                    </p>
                    {previewTrade.highlights && (
                      <ul className="space-y-2 pt-2 text-xs text-[#334155]">
                        {previewTrade.highlights.map((h) => (
                          <li key={h.en} className="flex items-start gap-2">
                            <Check className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                            <span>{t(h, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewTrade(null);
                        onOpenAuth('signup');
                      }}
                      className="w-full rounded-lg bg-[#16B8A6] px-4 py-2.5 text-xs font-bold text-[#0B1426] hover:bg-[#19ccb8] transition-colors"
                    >
                      {lang === 'fr'
                        ? 'Personnaliser ce modèle 3D avec l’IA'
                        : lang === 'es'
                        ? 'Personalizar este modelo 3D con IA'
                        : 'Customize This 3D Template with AI'}
                    </button>
                    <p className="text-[11px] text-[#64748B] text-center">
                      {lang === 'fr' ? 'HTML sémantique SEO/GEO/AEO inclus' : 'SEO/GEO/AEO semantic HTML included'}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* Simulated above-the-fold conversion layout for local trades */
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
            )}
          </div>
        </div>
      )}
      {activeFlagshipModal && (
        <FlagshipFullPagePreview
          templateId={activeFlagshipModal}
          lang={lang}
          onClose={() => setActiveFlagshipModal(null)}
          onUseTemplate={() => {
            setActiveFlagshipModal(null);
            onOpenAuth('signup');
          }}
        />
      )}
      {activeStructureModal && (
        <StructureTemplatesPreview
          templateId={activeStructureModal}
          lang={lang}
          onClose={() => setActiveStructureModal(null)}
          onUseTemplate={() => {
            setActiveStructureModal(null);
            onOpenAuth('signup');
          }}
        />
      )}
    </div>
  );
}
