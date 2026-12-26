import type { CheckoutSelection, LocalizedText, ServiceId } from '../types/site';

export interface OverviewPackage {
  id: string;
  highlight?: boolean;
  popularTag?: LocalizedText;
  quote: LocalizedText;
  title: LocalizedText;
  priceDisplay: LocalizedText;
  priceNote: LocalizedText;
  features: LocalizedText[];
  cta: LocalizedText;
  detailLabel: LocalizedText;
  anchorId: string;
  selection: CheckoutSelection;
}

export const OVERVIEW_PACKAGES: OverviewPackage[] = [
  {
    id: 'pkg-seo',
    quote: { en: '“Get found in Google Maps first.”', fr: '« Soyez visible en premier sur Maps. »', es: '«Destaca primero en Google Maps.»' },
    title: { en: 'Local SEO & Reviews', fr: 'SEO Local & Avis', es: 'SEO Local y Reseñas' },
    priceDisplay: { en: 'From $97/mo', fr: 'Dès $97/mois', es: 'Desde $97/mes' },
    priceNote: { en: 'Per location · cancel anytime', fr: 'Par fiche · sans engagement', es: 'Por sede · cancela cuando quieras' },
    features: [
      { en: '49-point geo-grid tracking', fr: 'Grille géo-locale 49 points', es: 'Mapa geo de 49 puntos' },
      { en: 'Automated review requests & replies', fr: 'Collecte & réponses aux avis IA', es: 'Reseñas y respuestas IA' },
      { en: 'Weekly Google Posts & alerts', fr: 'Posts Google & alertes avis', es: 'Posts semanales y alertas' },
    ],
    cta: { en: 'Start SEO & Reviews', fr: 'Démarrer SEO & Avis', es: 'Empezar SEO' },
    detailLabel: { en: 'See details', fr: 'Voir le détail', es: 'Ver detalles' },
    anchorId: 'pkg-seo-detail',
    selection: { source: 'saas-plan', planId: 'growth', billing: 'monthly' },
  },
  {
    id: 'pkg-web',
    quote: { en: '“Turn clicks into booked jobs.”', fr: '« Transformez vos visites en clients. »', es: '«Convierte visitas en reservas.»' },
    title: { en: 'Websites', fr: 'Sites Web', es: 'Sitios Web' },
    priceDisplay: { en: 'From $139/mo', fr: 'Dès $139/mois', es: 'Desde $139/mes' },
    priceNote: { en: 'Or one-time buyout from $2,490', fr: 'Ou achat unique dès $2 490', es: 'O compra única desde $2,490' },
    features: [
      { en: 'Custom SEO/GEO/AEO architecture', fr: 'Architecture SEO/GEO/AEO', es: 'Arquitectura SEO/GEO/AEO' },
      { en: 'Hosting, SSL & quick edits included', fr: 'Hébergement, SSL & retouches inclus', es: 'Hosting, SSL y cambios incluidos' },
      { en: 'WhatsApp, quote form & CRM sync', fr: 'WhatsApp, devis & connexion CRM', es: 'WhatsApp, formularios y CRM' },
    ],
    cta: { en: 'Start Website Plan', fr: 'Lancer mon site web', es: 'Empezar web' },
    detailLabel: { en: 'See details', fr: 'Voir le détail', es: 'Ver detalles' },
    anchorId: 'pkg-web-detail',
    selection: { source: 'website-plan', planId: 'web-launch', billing: 'monthly' },
  },
  {
    id: 'pkg-bundle',
    highlight: true,
    popularTag: { en: 'Most Popular', fr: 'Le plus choisi', es: 'Más popular' },
    quote: { en: '“The complete local growth engine.”', fr: '« Le moteur complet de croissance locale. »', es: '«El motor completo local.»' },
    title: { en: 'Growth + Website', fr: 'Growth + Site Web', es: 'Growth + Web' },
    priceDisplay: { en: '$283/mo', fr: '$283/mois', es: '$283/mes' },
    priceNote: { en: 'Bundle savings vs. separate plans', fr: 'Économie pack vs. formules séparées', es: 'Ahorro incluido en paquete' },
    features: [
      { en: 'Everything in Local SEO & Reviews', fr: 'Tout le SEO Local & Avis', es: 'Todo SEO Local y Reseñas' },
      { en: 'Growth Pro Website (up to 12 pages)', fr: 'Site Growth Pro (jusqu’à 12 pages)', es: 'Web Growth Pro (12 páginas)' },
      { en: 'Missed-call SMS & Field CRM', fr: 'SMS appel manqué & CRM terrain', es: 'SMS llamada perdida y CRM' },
      { en: 'Dynamic QR stands & vCards', fr: 'QR codes dynamiques & vCards', es: 'QR dinámicos y vCards' },
    ],
    cta: { en: 'Choose Growth Bundle', fr: 'Choisir le pack Growth', es: 'Elegir Growth + Web' },
    detailLabel: { en: 'See details', fr: 'Voir le détail', es: 'Ver detalles' },
    anchorId: 'pkg-bundle-detail',
    selection: { source: 'website-plan', planId: 'web-growth', billing: 'monthly' },
  },
  {
    id: 'pkg-pro',
    quote: { en: '“Scale across every location.”', fr: '« Pilotez tous vos établissements. »', es: '«Escala en todas tus sedes.»' },
    title: { en: 'Pro Multi-Site', fr: 'Pro Multi-Sites', es: 'Pro Multi-Sede' },
    priceDisplay: { en: '$169/mo', fr: '$169/mois', es: '$169/mes' },
    priceNote: { en: 'Up to 10 profiles · volume discounts', fr: 'Jusqu’à 10 fiches · remises volume', es: 'Hasta 10 sedes · descuentos' },
    features: [
      { en: 'Multi-location client portal', fr: 'Portail client multi-sites', es: 'Portal multi-sede' },
      { en: 'AI Voice Receptionist studio', fr: 'Studio IA Vocale intégré', es: 'Estudio IA de voz' },
      { en: 'Priority onboarding & exports', fr: 'Accompagnement prioritaire', es: 'Soporte prioritario' },
    ],
    cta: { en: 'Choose Pro Multi-Site', fr: 'Choisir Pro Multi-Sites', es: 'Elegir Pro' },
    detailLabel: { en: 'See details', fr: 'Voir le détail', es: 'Ver detalles' },
    anchorId: 'pkg-pro-detail',
    selection: { source: 'saas-plan', planId: 'pro', billing: 'monthly' },
  },
];

export const PLATFORM_HIGHLIGHTS = [
  {
    value: { en: '116 Checks', fr: '116 Critères', es: '116 Factores' },
    label: { en: 'Deep Google audit', fr: 'Audit Google complet', es: 'Auditoría Google' },
    detail: { en: 'Categories, NAP, reviews & citations', fr: 'Catégories, NAP, avis & annuaires', es: 'Categorías, NAP y reseñas' },
  },
  {
    value: { en: 'AI Assisted', fr: 'Assisté par IA', es: 'Asistido por IA' },
    label: { en: 'Replies, voice & copy', fr: 'Réponses, voix & contenus', es: 'Respuestas, voz y textos' },
    detail: { en: 'Always reviewable before sending', fr: 'Toujours validé par vos soins', es: 'Editable antes de publicar' },
  },
  {
    value: { en: 'Zero Lock-In', fr: 'Sans blocage', es: 'Sin ataduras' },
    label: { en: 'Export anytime', fr: 'Export libre', es: 'Exporta siempre' },
    detail: { en: 'QR, vCard .vcf & site ZIP ready', fr: 'QR, vCard .vcf & ZIP HTML', es: 'QR, vCard y ZIP HTML' },
  },
  {
    value: { en: 'EN · FR · ES', fr: 'FR · EN · ES', es: 'ES · EN · FR' },
    label: { en: 'Full multilingual UI', fr: 'Interface multilingue', es: 'Interfaz multilingüe' },
    detail: { en: 'Built for diverse local markets', fr: 'Idéal marchés locaux variés', es: 'Para mercados locales' },
  },
];

export interface PackageBreakdown {
  id: string;
  bandTone: 'white' | 'tinted';
  title: LocalizedText;
  priceHeadline: LocalizedText;
  priceBullets: LocalizedText[];
  bestFor: LocalizedText;
  primaryCta: LocalizedText;
  secondaryCta: LocalizedText;
  secondaryRoute: { type: 'tools' } | { type: 'service'; serviceId: ServiceId };
  selection: CheckoutSelection;
  intro: LocalizedText;
  panels: Array<{ tone: 'white' | 'tinted'; title: LocalizedText; items: LocalizedText[] }>;
  timeline: Array<{ step: LocalizedText; desc: LocalizedText }>;
}

export const PACKAGE_BREAKDOWNS: PackageBreakdown[] = [
  {
    id: 'pkg-seo-detail',
    bandTone: 'white',
    title: { en: 'Local SEO & Reviews', fr: 'SEO Local & Avis', es: 'SEO Local y Reseñas' },
    priceHeadline: { en: 'From $97/mo', fr: 'Dès $97/mois', es: 'Desde $97/mes' },
    priceBullets: [
      { en: 'Month-to-month flexibility', fr: 'Souplesse mensuelle', es: 'Flexibilidad mensual' },
      { en: 'Includes QR review studio', fr: 'Studio QR avis inclus', es: 'Incluye estudio QR' },
    ],
    bestFor: { en: 'Local businesses that already have a website and want more Google Maps calls.', fr: 'Pros locaux ayant déjà un site et visant plus d’appels Maps.', es: 'Negocios con web que buscan más llamadas en Maps.' },
    primaryCta: { en: 'Start SEO & Reviews', fr: 'Démarrer SEO & Avis', es: 'Empezar SEO' },
    secondaryCta: { en: 'Try free tools', fr: 'Outils gratuits', es: 'Herramientas gratis' },
    secondaryRoute: { type: 'tools' },
    selection: { source: 'saas-plan', planId: 'growth', billing: 'monthly' },
    intro: { en: 'Everything required to lift your Google Maps profile and build review trust week after week.', fr: 'Tout ce qu’il faut pour propulser votre fiche Google et récolter des avis régulièrement.', es: 'Todo lo necesario para subir en Google Maps y ganar reseñas cada semana.' },
    panels: [
      {
        tone: 'tinted',
        title: { en: 'Included visibility & review tools', fr: 'Outils visibilité & avis inclus', es: 'Herramientas incluidas' },
        items: [
          { en: '49-point geo-grid scan view', fr: 'Grille géo-locale 49 points', es: 'Mapa geo 49 puntos' },
          { en: 'AI review reply drafts', fr: 'Brouillons réponses avis IA', es: 'Borradores IA' },
          { en: 'Review-to-social graphic maker', fr: 'Studio avis vers visuel social', es: 'Reseña a post social' },
          { en: 'Google Posts monthly planner', fr: 'Calendrier Google Posts', es: 'Planificador Google Posts' },
        ],
      },
    ],
    timeline: [
      { step: { en: 'Week 1', fr: 'Semaine 1', es: 'Semana 1' }, desc: { en: 'Audit profile and launch review link + QR.', fr: 'Audit fiche & lancement lien/QR avis.', es: 'Auditoría y QR de reseñas.' } },
      { step: { en: 'Week 2–3', fr: 'Semaine 2–3', es: 'Semana 2–3' }, desc: { en: 'Publish optimized posts and invite past clients.', fr: 'Posts optimisés & campagne anciens clients.', es: 'Publicaciones y campaña.' } },
      { step: { en: 'Ongoing', fr: 'En continu', es: 'Continuo' }, desc: { en: 'Track geo-grid rankings and reply quickly.', fr: 'Suivi positions & réponses rapides.', es: 'Seguimiento y respuestas.' } },
    ],
  },
  {
    id: 'pkg-web-detail',
    bandTone: 'tinted',
    title: { en: 'Websites', fr: 'Sites Web PRO & 3D', es: 'Sitios Web PRO y 3D' },
    priceHeadline: { en: 'From $139/mo', fr: 'Dès $139/mois', es: 'Desde $139/mes' },
    priceBullets: [
      { en: 'Monthly plan or one-time buyout', fr: 'Abonnement ou achat unique', es: 'Plan mensual o compra única' },
      { en: 'Export clean HTML/ZIP anytime', fr: 'Export HTML/ZIP libre', es: 'Exporta HTML/ZIP siempre' },
    ],
    bestFor: { en: 'Pros who want a modern, mobile-fast site that actually drives phone calls and quote requests.', fr: 'Pros cherchant un site rapide générant des appels et devis.', es: 'Negocios que quieren una web rápida orientada a clientes.' },
    primaryCta: { en: 'Start Website Plan', fr: 'Lancer mon site', es: 'Empezar web' },
    secondaryCta: { en: 'Explore Website Studio', fr: 'Voir le studio web', es: 'Ver estudio web' },
    secondaryRoute: { type: 'service', serviceId: 'websites' },
    selection: { source: 'website-plan', planId: 'web-launch', billing: 'monthly' },
    intro: { en: 'Clean conversion layouts tailored to home services, healthcare, retail, hospitality, and local agencies.', fr: 'Modèles pensés pour les services à domicile, santé, commerces et agences locales.', es: 'Plantillas rápidas para servicios, salud, comercios y agencias.' },
    panels: [
      {
        tone: 'white',
        title: { en: 'Built for conversion & search', fr: 'Conçu pour convertir & ranker', es: 'Hecho para convertir y posicionar' },
        items: [
          { en: 'Mobile-first responsive design', fr: 'Design 100 % mobile-first', es: 'Diseño 100% responsive' },
          { en: 'Structured local SEO schema', fr: 'Schema SEO local intégré', es: 'Schema SEO local' },
          { en: 'Click-to-call & WhatsApp button', fr: 'Appel direct & WhatsApp', es: 'Llamada y WhatsApp' },
          { en: 'Visual editor & ZIP exports', fr: 'Éditeur visuel & export ZIP', es: 'Editor visual y ZIP' },
        ],
      },
    ],
    timeline: [
      { step: { en: 'Day 1', fr: 'Jour 1', es: 'Día 1' }, desc: { en: 'Choose layout, palette, and services.', fr: 'Choix modèle, palette et services.', es: 'Elige diseño y colores.' } },
      { step: { en: 'Week 1', fr: 'Semaine 1', es: 'Semana 1' }, desc: { en: 'Review live desktop & mobile preview.', fr: 'Validation aperçu mobile et bureau.', es: 'Revisión móvil y escritorio.' } },
      { step: { en: 'Launch', fr: 'Mise en ligne', es: 'Lanzamiento' }, desc: { en: 'Connect domain or export ZIP.', fr: 'Connexion domaine ou export ZIP.', es: 'Conecta dominio o exporta.' } },
    ],
  },
  {
    id: 'pkg-bundle-detail',
    bandTone: 'white',
    title: { en: 'Growth + Website', fr: 'Growth + Site Web', es: 'Growth + Web' },
    priceHeadline: { en: '$283/mo', fr: '$283/mois', es: '$283/mes' },
    priceBullets: [
      { en: 'Best value for growing local pros', fr: 'Meilleur rapport valeur/croissance', es: 'Mejor relación valor/crecimiento' },
      { en: 'CRM, reviews & site unified', fr: 'CRM, avis & site unifiés', es: 'CRM, reseñas y web unidos' },
    ],
    bestFor: { en: 'Teams ready to dominate Google Maps, capture missed calls, and convert visitors on one system.', fr: 'Équipes voulant dominer Maps, capter les appels et convertir sur une seule suite.', es: 'Equipos listos para dominar Google Maps y convertir en una sola suite.' },
    primaryCta: { en: 'Choose Growth Bundle', fr: 'Choisir le pack Growth', es: 'Elegir pack Growth' },
    secondaryCta: { en: 'Explore CRM', fr: 'Découvrir le CRM', es: 'Ver CRM' },
    secondaryRoute: { type: 'service', serviceId: 'crm' },
    selection: { source: 'website-plan', planId: 'web-growth', billing: 'monthly' },
    intro: { en: 'Pair our full Growth Local SEO suite with a custom Growth Pro website for maximum local momentum.', fr: 'Associez la suite SEO Growth complète à un site Growth Pro sur mesure.', es: 'Combina la suite SEO Growth completa con una web Growth Pro.' },
    panels: [
      {
        tone: 'tinted',
        title: { en: 'Complete local stack included', fr: 'Suite locale complète incluse', es: 'Suite local completa' },
        items: [
          { en: 'Up to 12 custom website pages', fr: 'Jusqu’à 12 pages web', es: 'Hasta 12 páginas web' },
          { en: 'Automated review & SMS recovery', fr: 'Avis auto & SMS appel manqué', es: 'Reseñas y SMS auto' },
          { en: 'Field CRM & business card scanner', fr: 'CRM terrain & scanner cartes', es: 'CRM y escáner de tarjetas' },
          { en: 'QR stand studio & vCards', fr: 'Studio QR & vCards digitales', es: 'QR y vCards digitales' },
        ],
      },
    ],
    timeline: [
      { step: { en: 'Week 1', fr: 'Semaine 1', es: 'Semana 1' }, desc: { en: 'Onboard profile, CRM, and web draft.', fr: 'Initialisation fiche, CRM et site.', es: 'Configuración inicial.' } },
      { step: { en: 'Week 2', fr: 'Semaine 2', es: 'Semana 2' }, desc: { en: 'Enable review flows and QR prints.', fr: 'Activation avis et supports QR.', es: 'Activa reseñas y QR.' } },
      { step: { en: 'Month 1+', fr: 'Mois 1+', es: 'Mes 1+' }, desc: { en: 'Track rankings, calls, and reviews together.', fr: 'Suivi unifié positions, appels et avis.', es: 'Sigue métricas unificadas.' } },
    ],
  },
  {
    id: 'pkg-pro-detail',
    bandTone: 'tinted',
    title: { en: 'Pro Multi-Site', fr: 'Pro Multi-Sites', es: 'Pro Multi-Sede' },
    priceHeadline: { en: '$169/mo', fr: '$169/mois', es: 'Desde $169/mes' },
    priceBullets: [
      { en: 'Up to 10 business locations', fr: 'Jusqu’à 10 établissements', es: 'Hasta 10 ubicaciones' },
      { en: 'Includes AI Voice Studio', fr: 'Studio IA Vocale inclus', es: 'Incluye Estudio IA de Voz' },
    ],
    bestFor: { en: 'Multi-location businesses, franchises, and local marketing agencies.', fr: 'Entreprises multi-sites, franchises et agences locales.', es: 'Empresas multi-sede, franquicias y agencias.' },
    primaryCta: { en: 'Choose Pro Multi-Site', fr: 'Choisir Pro', es: 'Elegir Pro' },
    secondaryCta: { en: 'Explore AI Voice', fr: 'Voir IA Vocale', es: 'Ver IA de Voz' },
    secondaryRoute: { type: 'service', serviceId: 'ai-communication' },
    selection: { source: 'saas-plan', planId: 'pro', billing: 'monthly' },
    intro: { en: 'Centralized oversight for multi-site visibility, reviews, AI voice reception, and client reporting.', fr: 'Pilotage centralisé pour la visibilité, les avis, l’IA vocale et les portails clients.', es: 'Control centralizado para visibilidad, reseñas, voz IA y clientes.' },
    panels: [
      {
        tone: 'white',
        title: { en: 'Scale tools included', fr: 'Outils multi-sites inclus', es: 'Herramientas incluidas' },
        items: [
          { en: 'Client-facing portal views', fr: 'Vues portail client', es: 'Vistas portal cliente' },
          { en: '2,000 monthly AI credits', fr: '2 000 crédits IA / mois', es: '2,000 créditos IA / mes' },
          { en: 'Voice receptionist preview studio', fr: 'Studio vocal multilingue', es: 'Estudio vocal multilingüe' },
          { en: 'Reusable site template library', fr: 'Modèles web réutilisables', es: 'Plantillas reutilizables' },
        ],
      },
    ],
    timeline: [
      { step: { en: 'Setup', fr: 'Configuration', es: 'Configuración' }, desc: { en: 'Add locations & team roles.', fr: 'Ajoutez fiches et accès.', es: 'Añade sedes y accesos.' } },
      { step: { en: 'Standardize', fr: 'Standardisation', es: 'Estandarización' }, desc: { en: 'Apply shared templates & SMS flows.', fr: 'Déployez vos modèles communs.', es: 'Aplica plantillas comunes.' } },
      { step: { en: 'Scale', fr: 'Déploiement', es: 'Escala' }, desc: { en: 'Monitor all sites from one calm view.', fr: 'Suivez tous vos sites depuis un seul écran.', es: 'Controla todo desde un panel.' } },
    ],
  },
];

export const COMPARISON_MATRIX: Array<{
  label: LocalizedText;
  seo: string | boolean;
  websites: string | boolean;
  growthBundle: string | boolean;
  pro: string | boolean;
}> = [
  { label: { en: '49-point geo-grid ranking tracker', fr: 'Grille géo-locale 49 points', es: 'Mapa geo 49 puntos' }, seo: true, websites: false, growthBundle: true, pro: true },
  { label: { en: 'Automated review requests & AI replies', fr: 'Demandes d’avis & réponses IA', es: 'Reseñas y respuestas IA' }, seo: true, websites: false, growthBundle: true, pro: true },
  { label: { en: 'Custom SEO/GEO/AEO website', fr: 'Site web SEO/GEO/AEO', es: 'Sitio web SEO/GEO/AEO' }, seo: false, websites: '5–12 pages', growthBundle: 'Up to 12 pages', pro: 'Optional' },
  { label: { en: 'Missed-call SMS & Field CRM', fr: 'SMS appel manqué & CRM', es: 'SMS y CRM de campo' }, seo: true, websites: false, growthBundle: true, pro: true },
  { label: { en: 'Dynamic QR Codes & Digital vCards', fr: 'QR Codes dynamiques & vCards', es: 'QR dinámicos y vCards' }, seo: true, websites: true, growthBundle: true, pro: true },
  { label: { en: 'AI Voice Receptionist studio', fr: 'Studio IA Vocale', es: 'Estudio IA de Voz' }, seo: false, websites: false, growthBundle: 'Optional', pro: true },
  { label: { en: 'Locations included', fr: 'Établissements inclus', es: 'Sedes incluidas' }, seo: '1–3', websites: '1', growthBundle: 'Up to 3', pro: 'Up to 10' },
];

export const BUSINESS_SCENARIOS: Array<{
  tone: 'navy' | 'teal' | 'white' | 'soft';
  sector: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  outcomeLabel: LocalizedText;
}> = [
  {
    tone: 'navy',
    sector: { en: 'Plumbing & HVAC', fr: 'Plomberie & CVC', es: 'Fontanería y Clima' },
    headline: { en: 'Stop losing urgent calls while working on site', fr: 'Ne perdez plus les appels urgents en chantier', es: 'No pierdas llamadas urgentes en obra' },
    summary: { en: 'Pair missed-call SMS recovery with a local service website and steady weekly review invites.', fr: 'Combinez SMS sur appel manqué, site local et invitations d’avis.', es: 'Combina SMS automático, web local y reseñas.' },
    outcomeLabel: { en: 'Recommended: Growth + Website', fr: 'Recommandé : Growth + Site', es: 'Recomendado: Growth + Web' },
  },
  {
    tone: 'teal',
    sector: { en: 'Dental & Wellness', fr: 'Santé & Bien-être', es: 'Salud y Bienestar' },
    headline: { en: 'Turn reception visits into steady 5★ reviews', fr: 'Transformez vos visites en avis 5★ réguliers', es: 'Convierte visitas en reseñas 5★' },
    summary: { en: 'Use desk QR stands, empathetic AI replies, and a clean booking link on Google Maps.', fr: 'Chevalet QR à l’accueil, réponses IA empathiques et lien RDV.', es: 'Soporte QR, respuestas IA y enlace de citas.' },
    outcomeLabel: { en: 'Recommended: Local SEO & Reviews', fr: 'Recommandé : SEO Local & Avis', es: 'Recomendado: SEO Local' },
  },
  {
    tone: 'white',
    sector: { en: 'Cafés & Hospitality', fr: 'Restaurants & Cafés', es: 'Hostelería' },
    headline: { en: 'One QR for menu, Wi-Fi, and Google reviews', fr: 'Un QR pour menu, Wi-Fi et avis Google', es: 'Un QR para menú, Wi-Fi y reseñas' },
    summary: { en: 'Update dishes anytime without reprinting table tents and showcase top reviews on Instagram.', fr: 'Modifiez votre carte sans réimprimer et partagez vos avis.', es: 'Actualiza tu carta sin reimprimir.' },
    outcomeLabel: { en: 'Recommended: Free Tools + SEO', fr: 'Recommandé : Outils + SEO', es: 'Recomendado: Gratis + SEO' },
  },
  {
    tone: 'soft',
    sector: { en: 'Agencies & Networks', fr: 'Agences & Réseaux', es: 'Agencias y Redes' },
    headline: { en: 'Manage multiple client locations calmly', fr: 'Pilotez plusieurs fiches clients sereinement', es: 'Gestiona múltiples sedes fácilmente' },
    summary: { en: 'Reuse website templates, monitor review alerts, and share clear client portal summaries.', fr: 'Réutilisez vos modèles, suivez les alertes et partagez le portail.', es: 'Reutiliza plantillas y comparte resultados.' },
    outcomeLabel: { en: 'Recommended: Pro Multi-Site', fr: 'Recommandé : Pro Multi-Sites', es: 'Recomendado: Pro' },
  },
];

export const PRICING_FAQS: Array<{ q: LocalizedText; a: LocalizedText }> = [
  {
    q: { en: 'Is real billing active in this preview?', fr: 'La facturation réelle est-elle active ?', es: '¿Hay cobros reales en esta vista previa?' },
    a: { en: 'No. You can explore every plan, tool, and preview workflow without any card charge.', fr: 'Non. Vous pouvez tout tester sans aucun prélèvement.', es: 'No. Puedes probar todas las funciones sin cargos.' },
  },
  {
    q: { en: 'Can I buy a website outright instead of monthly?', fr: 'Puis-je acheter mon site en une fois ?', es: '¿Puedo comprar la web en un pago único?' },
    a: { en: 'Yes. Every website plan includes a one-time buyout option with full source ownership.', fr: 'Oui. Chaque formule web propose une option d’achat unique.', es: 'Sí. Cada plan web tiene opción de compra única.' },
  },
  {
    q: { en: 'Are QR codes and vCards included?', fr: 'Les codes QR et vCards sont-ils inclus ?', es: '¿Están incluidos los QR y vCards?' },
    a: { en: 'Yes. Both studios are available on the Free tier and included across every paid plan.', fr: 'Oui. Les deux studios sont gratuits et inclus dans toutes les offres.', es: 'Sí. Ambos estudios están incluidos en todos los planes.' },
  },
];
