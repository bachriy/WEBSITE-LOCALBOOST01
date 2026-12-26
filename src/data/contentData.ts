import type { LegalPageId, LocalizedText, ServiceId } from '../types/site';

export interface PricingTier {
  id: 'free' | 'starter' | 'growth' | 'pro';
  name: LocalizedText;
  audience: LocalizedText;
  monthly: number;
  quarterly: number;
  annual: number;
  locations: string;
  keywords: string;
  audits: string;
  aiCredits: string;
  highlight?: boolean;
  features: LocalizedText[];
  cta: LocalizedText;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: { en: 'Free', fr: 'Gratuit', es: 'Gratis' },
    audience: { en: 'Try free tools & local SEO basics', fr: 'Testez les outils locaux gratuits', es: 'Prueba herramientas SEO gratis' },
    monthly: 0,
    quarterly: 0,
    annual: 0,
    locations: '1',
    keywords: '5',
    audits: '1 / mo',
    aiCredits: '25',
    features: [
      { en: 'Free QR Code & vCard Studio', fr: 'Studio QR Codes & vCard gratuit', es: 'Estudio QR y vCard gratis' },
      { en: 'Local SEO checklist & review link tool', fr: 'Checklist SEO & lien d’avis Google', es: 'Checklist SEO y enlace de reseñas' },
      { en: 'Basic dashboard preview', fr: 'Aperçu tableau de bord local', es: 'Vista previa del panel' },
    ],
    cta: { en: 'Start Free', fr: 'Démarrer gratuitement', es: 'Empezar gratis' },
  },
  {
    id: 'starter',
    name: { en: 'Starter', fr: 'Starter', es: 'Starter' },
    audience: { en: 'Solo pros building Google Maps momentum', fr: 'Indépendants lançant leur visibilité', es: 'Profesionales locales en crecimiento' },
    monthly: 59,
    quarterly: 159,
    annual: 588,
    locations: '1',
    keywords: '25',
    audits: '4 / mo',
    aiCredits: '150',
    features: [
      { en: 'Google Business Profile tracker', fr: 'Suivi Google Business Profile', es: 'Seguimiento de Google Business' },
      { en: 'Review request links & templates', fr: 'Demandes d’avis & modèles SMS', es: 'Solicitudes de reseñas y SMS' },
      { en: 'Dynamic QR codes & branded vCard', fr: 'QR dynamiques & vCard personnalisée', es: 'QR dinámicos y vCard con marca' },
    ],
    cta: { en: 'Choose Starter', fr: 'Choisir Starter', es: 'Elegir Starter' },
  },
  {
    id: 'growth',
    name: { en: 'Growth', fr: 'Growth', es: 'Growth' },
    audience: { en: 'Growing service teams needing steady leads', fr: 'Équipes locales en forte croissance', es: 'Equipos locales que buscan más clientes' },
    monthly: 97,
    quarterly: 261,
    annual: 948,
    locations: 'Up to 3',
    keywords: '75',
    audits: 'Unlimited',
    aiCredits: '500',
    highlight: true,
    features: [
      { en: '49-point geo-grid ranking tracker', fr: 'Grille géo-locale 49 points', es: 'Mapa de posiciones 49 puntos' },
      { en: 'Automated review reminders & AI replies', fr: 'Rappels d’avis & réponses IA', es: 'Recordatorios y respuestas IA' },
      { en: 'Missed-call SMS & Field Service CRM', fr: 'SMS appel manqué & CRM terrain', es: 'SMS llamada perdida y CRM' },
      { en: 'Google Posts & social planner', fr: 'Google Posts & calendrier social', es: 'Google Posts y planificador' },
    ],
    cta: { en: 'Choose Growth', fr: 'Choisir Growth', es: 'Elegir Growth' },
  },
  {
    id: 'pro',
    name: { en: 'Pro Multi-Site', fr: 'Pro Multi-Sites', es: 'Pro Multi-Sede' },
    audience: { en: 'Multi-location brands & local agencies', fr: 'Réseaux multi-agences & franchises', es: 'Marcas multi-sede y agencias' },
    monthly: 169,
    quarterly: 459,
    annual: 1668,
    locations: 'Up to 10',
    keywords: '250',
    audits: 'Unlimited',
    aiCredits: '2,000',
    features: [
      { en: 'Everything in Growth', fr: 'Tout ce qui est inclus dans Growth', es: 'Todo lo incluido en Growth' },
      { en: 'AI Voice Receptionist studio', fr: 'Studio Réceptionniste IA Vocale', es: 'Estudio de Recepcionista IA' },
      { en: 'Multi-location client portal', fr: 'Portail client multi-établissements', es: 'Portal cliente multi-sede' },
      { en: 'Priority onboarding & support', fr: 'Accompagnement & support prioritaire', es: 'Soporte y alta prioritaria' },
    ],
    cta: { en: 'Choose Pro', fr: 'Choisir Pro', es: 'Elegir Pro' },
  },
];

export interface WebsitePlan {
  id: string;
  name: LocalizedText;
  tagline: LocalizedText;
  pages: LocalizedText;
  monthly: number;
  buyout: number;
  savings: number;
  highlight?: boolean;
  features: LocalizedText[];
  cta: LocalizedText;
}

export const WEBSITE_PLANS: WebsitePlan[] = [
  {
    id: 'web-launch',
    name: { en: 'Essential Web', fr: 'Site Essentiel', es: 'Web Esencial' },
    tagline: { en: 'Fast local conversion site built to rank and capture calls.', fr: 'Site local rapide pensé pour convertir les appels.', es: 'Web local rápida orientada a conseguir llamadas.' },
    pages: { en: 'Up to 5 pages', fr: 'Jusqu’à 5 pages', es: 'Hasta 5 páginas' },
    monthly: 139,
    buyout: 2490,
    savings: 846,
    features: [
      { en: 'Custom SEO/GEO/AEO architecture', fr: 'Architecture SEO/GEO/AEO complète', es: 'Arquitectura SEO/GEO/AEO' },
      { en: 'Click-to-call, quote form & WhatsApp button', fr: 'Appel direct, devis & bouton WhatsApp', es: 'Llamada, presupuesto y WhatsApp' },
      { en: 'Hosting, SSL & edits included', fr: 'Hébergement, SSL & mises à jour inclus', es: 'Alojamiento, SSL y cambios incluidos' },
    ],
    cta: { en: 'Start Essential Web', fr: 'Lancer Site Essentiel', es: 'Elegir Web Esencial' },
  },
  {
    id: 'web-growth',
    name: { en: 'Growth Pro Web', fr: 'Site Growth Pro', es: 'Web Growth Pro' },
    tagline: { en: 'Full multi-page site with local landing pages, CRM & reviews sync.', fr: 'Site multi-pages avec pages locales, CRM et avis Google.', es: 'Web multipágina con páginas locales, CRM y reseñas.' },
    pages: { en: 'Up to 12 pages', fr: 'Jusqu’à 12 pages', es: 'Hasta 12 páginas' },
    monthly: 219,
    buyout: 3990,
    savings: 1266,
    highlight: true,
    features: [
      { en: 'Service-area & SEO landing pages', fr: 'Pages villes & services dédiées SEO', es: 'Páginas locales por servicio' },
      { en: 'Live Google reviews & QR integration', fr: 'Intégration avis Google & QR codes', es: 'Reseñas de Google y QR integrados' },
      { en: 'Built-in CRM lead sync & AI chatbot option', fr: 'Connexion CRM & option chatbot IA', es: 'Conexión CRM y opción chatbot IA' },
    ],
    cta: { en: 'Start Growth Pro Web', fr: 'Lancer Growth Pro', es: 'Elegir Growth Pro' },
  },
  {
    id: 'web-flagship',
    name: { en: 'Flagship 3D Web', fr: 'Site Flagship 3D', es: 'Web Flagship 3D' },
    tagline: { en: 'Bespoke editorial & interactive 3D showcase for standout local brands.', fr: 'Vitrine éditoriale & 3D sur mesure pour marques exigeantes.', es: 'Web editorial e interactiva 3D para marcas líderes.' },
    pages: { en: 'Unlimited core sections', fr: 'Sections illimitées', es: 'Secciones ilimitadas' },
    monthly: 329,
    buyout: 5990,
    savings: 1906,
    features: [
      { en: 'Interactive 3D hero & motion craft', fr: 'Scène 3D interactive & animations', es: 'Escena 3D interactiva y movimiento' },
      { en: 'AI voice widget & booking workflow', fr: 'Widget IA vocale & prise de RDV', es: 'Widget IA de voz y reservas' },
      { en: 'Full source export & ownership option', fr: 'Export code source & propriété complète', es: 'Exportación de código incluida' },
    ],
    cta: { en: 'Start Flagship 3D', fr: 'Lancer Flagship 3D', es: 'Elegir Flagship 3D' },
  },
];

export interface SolutionItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  recommended: LocalizedText[];
  focusServices: ServiceId[];
}

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: 'home-services',
    title: { en: 'Plumbers & HVAC', fr: 'Plombiers & Chauffagistes', es: 'Fontanería y Climatización' },
    subtitle: { en: 'Emergency & scheduled home calls', fr: 'Dépannages & chantiers locaux', es: 'Urgencias y trabajos locales' },
    description: {
      en: 'Show up first when homeowners search nearby, catch every urgent ring with instant missed-call SMS, and turn completed visits into 5-star Google reviews.',
      fr: 'Apparaissez en tête sur Google Maps, récupérez les appels urgents par SMS automatique et transformez chaque intervention en avis 5 étoiles.',
      es: 'Aparece primero en Google Maps, recupera llamadas urgentes por SMS y convierte cada visita en reseñas 5 estrellas.',
    },
    recommended: [
      { en: 'Instant missed-call text-back while on site', fr: 'SMS automatique dès un appel manqué', es: 'SMS automático ante llamadas perdidas' },
      { en: 'Service-area geo-grid ranking tracking', fr: 'Suivi de positions rue par rue', es: 'Seguimiento de posiciones por zona' },
      { en: 'Simple mobile CRM & quote follow-ups', fr: 'CRM mobile & relances de devis', es: 'CRM móvil y seguimiento de presupuestos' },
    ],
    focusServices: ['local-seo-gmb', 'ai-communication', 'crm'],
  },
  {
    id: 'dental-health',
    title: { en: 'Dental & Medical Clinics', fr: 'Cabinets Dentaires & Santé', es: 'Clínicas Dentales y Salud' },
    subtitle: { en: 'Trust, reviews & bookings', fr: 'Confiance, avis & rendez-vous', es: 'Confianza, reseñas y citas' },
    description: {
      en: 'Make it effortless for new patients to find your clinic, verify strong reviews, and book consultations directly from Google Maps.',
      fr: 'Facilitez la découverte de votre cabinet, renforcez votre réputation et simplifiez la prise de rendez-vous en ligne.',
      es: 'Facilita que nuevos pacientes encuentren tu clínica, confíen en tus reseñas y reserven cita.',
    },
    recommended: [
      { en: 'Reception desk QR review stand', fr: 'Chevalet QR avis à l’accueil', es: 'Soporte QR de reseñas en recepción' },
      { en: 'Warm empathetic AI review replies', fr: 'Réponses empathiques aux avis patients', es: 'Respuestas amables a reseñas' },
      { en: 'Fast accessible clinic website', fr: 'Site web médical rapide et clair', es: 'Web clínica rápida y accesible' },
    ],
    focusServices: ['local-seo-gmb', 'websites', 'qr-codes'],
  },
  {
    id: 'restaurants',
    title: { en: 'Restaurants & Cafés', fr: 'Restaurants & Cafés', es: 'Restaurantes y Cafeterías' },
    subtitle: { en: 'Menus, foot traffic & ratings', fr: 'Menus QR, trafic & note Google', es: 'Menús QR, tráfico y reseñas' },
    description: {
      en: 'Keep menus always up to date with dynamic QR codes, share weekly photos on Google Maps, and capture diner reviews before guests leave the table.',
      fr: 'Gardez vos menus à jour par QR code dynamique, publiez des photos chaque semaine et récoltez des avis dès la fin du repas.',
      es: 'Mantén tu menú siempre al día con QR dinámicos y consigue reseñas antes de que los clientes salgan.',
    },
    recommended: [
      { en: 'Dynamic table QR menu & Wi-Fi codes', fr: 'QR codes dynamiques menu & Wi-Fi', es: 'QR dinámicos de menú y Wi-Fi' },
      { en: '5★ review to Instagram/Google post studio', fr: 'Transformation avis 5★ en visuel social', es: 'Convierte reseñas 5★ en posts' },
      { en: 'Consistent hours & Google Posts updates', fr: 'Horaires & posts Google toujours à jour', es: 'Horarios y publicaciones actualizadas' },
    ],
    focusServices: ['qr-codes', 'local-seo-gmb', 'vcard'],
  },
  {
    id: 'salons-beauty',
    title: { en: 'Salons & Barbershops', fr: 'Salons & Coiffure', es: 'Salones y Barberías' },
    subtitle: { en: 'Repeat visits & social proof', fr: 'Fidélisation & preuve sociale', es: 'Fidelización y prueba social' },
    description: {
      en: 'Turn happy chair visits into Instagram followers, Google reviews, and recurring appointments with zero extra admin.',
      fr: 'Transformez chaque passage en avis Google, abonnés Instagram et prochains rendez-vous sans effort.',
      es: 'Convierte cada visita en seguidores, reseñas de Google y nuevas citas sin esfuerzo.',
    },
    recommended: [
      { en: 'Mirror-side review & booking QR codes', fr: 'QR codes miroir avis & réservation', es: 'QR de reseñas y reservas' },
      { en: 'Automated review reminders', fr: 'Rappels automatiques d’avis', es: 'Recordatorios automáticos' },
      { en: 'Stylist digital vCards', fr: 'Cartes vCard digitales équipe', es: 'vCards digitales del equipo' },
    ],
    focusServices: ['qr-codes', 'vcard', 'local-seo-gmb'],
  },
  {
    id: 'electricians',
    title: { en: 'Electricians & Roofers', fr: 'Électriciens & Couvreurs', es: 'Electricistas y Reformas' },
    subtitle: { en: 'High-ticket local quotes', fr: 'Devis locaux à forte valeur', es: 'Presupuestos locales de alto valor' },
    description: {
      en: 'Capture high-intent project leads with a structured quote site, instant business card scanning, and steady quote follow-up reminders.',
      fr: 'Captez des chantiers qualifiés grâce à un site de devis, le scan de cartes de visite et des relances organisées.',
      es: 'Capta proyectos cualificados con una web de presupuestos, escáner de tarjetas y seguimiento organizado.',
    },
    recommended: [
      { en: 'One-click business card scanner to CRM', fr: 'Scan de cartes de visite vers CRM', es: 'Escáner de tarjetas al CRM' },
      { en: 'Conversion-focused quote website', fr: 'Site web axé demandes de devis', es: 'Web enfocada en presupuestos' },
      { en: 'Before/after Google Maps photo cadence', fr: 'Publication régulière de photos chantiers', es: 'Fotos antes/después en Google Maps' },
    ],
    focusServices: ['websites', 'card-scanner', 'crm'],
  },
  {
    id: 'auto-services',
    title: { en: 'Auto Repair & Detailing', fr: 'Garages & Auto', es: 'Talleres y Automoción' },
    subtitle: { en: 'Calls, quotes & repeat service', fr: 'Appels, devis & entretien', es: 'Llamadas, presupuestos y visitas' },
    description: {
      en: 'Stay visible for urgent repairs nearby, answer calls even when the bay is loud, and bring past drivers back with friendly campaigns.',
      fr: 'Restez visible pour les réparations urgentes, ne manquez aucun appel et relancez vos anciens clients.',
      es: 'Destaca para reparaciones cercanas, atiende llamadas siempre y reactiva clientes anteriores.',
    },
    recommended: [
      { en: 'AI voice call handling & summaries', fr: 'Accueil téléphonique IA & résumés', es: 'Atención de llamadas con IA' },
      { en: 'Past-customer review campaigns', fr: 'Campagnes avis anciens clients', es: 'Campañas de reseñas a clientes' },
      { en: 'Simple customer vehicle history CRM', fr: 'Suivi clients simple dans le CRM', es: 'CRM sencillo de clientes' },
    ],
    focusServices: ['ai-communication', 'local-seo-gmb', 'crm'],
  },
  {
    id: 'real-estate',
    title: { en: 'Real Estate & Advisors', fr: 'Immobilier & Conseillers', es: 'Inmobiliarias y Asesores' },
    subtitle: { en: 'Personal branding & vCards', fr: 'Image de marque & vCards', es: 'Marca personal y vCards' },
    description: {
      en: 'Share polished digital business cards at open houses, scan prospect cards on the go, and rank locally for neighborhood searches.',
      fr: 'Partagez des cartes vCard élégantes en visite, scannez vos contacts terrain et dominez les recherches de quartier.',
      es: 'Comparte vCards elegantes en visitas, escanea contactos y posiciona tu agencia localmente.',
    },
    recommended: [
      { en: 'Branded editorial digital vCards', fr: 'Cartes de visite digitales éditoriales', es: 'vCards digitales profesionales' },
      { en: 'Business card OCR straight to CRM', fr: 'OCR cartes de visite vers CRM', es: 'OCR de tarjetas hacia el CRM' },
      { en: 'Neighborhood SEO landing pages', fr: 'Pages SEO locales par quartier', es: 'Páginas SEO por barrio' },
    ],
    focusServices: ['vcard', 'card-scanner', 'websites'],
  },
  {
    id: 'agencies',
    title: { en: 'Local Agencies & Networks', fr: 'Agences & Réseaux Multi-Sites', es: 'Agencias y Redes Multi-Sede' },
    subtitle: { en: 'Scale across client locations', fr: 'Gérez plusieurs établissements', es: 'Gestiona múltiples clientes' },
    description: {
      en: 'Manage multiple business profiles, website templates, review streams, and client portals from one calm control center.',
      fr: 'Pilotez plusieurs fiches Google, sites web, flux d’avis et portails clients depuis une console unifiée.',
      es: 'Administra múltiples perfiles, webs, reseñas y portales de cliente desde un solo panel.',
    },
    recommended: [
      { en: 'Multi-location volume pricing', fr: 'Tarifs dégressifs multi-fiches', es: 'Descuentos por volumen multi-sede' },
      { en: 'Reusable AI website templates', fr: 'Modèles de sites web réutilisables', es: 'Plantillas web reutilizables' },
      { en: 'Client-friendly reporting portal', fr: 'Portail client simple et clair', es: 'Portal de resultados para clientes' },
    ],
    focusServices: ['local-seo-gmb', 'websites', 'crm'],
  },
];

export interface LegalDoc {
  title: LocalizedText;
  summary: LocalizedText;
  sections: Array<{ heading: LocalizedText; body: LocalizedText }>;
}

export const LEGAL_DOCS: Record<Exclude<LegalPageId, 'contact'>, LegalDoc> = {
  privacy: {
    title: { en: 'Privacy Policy', fr: 'Politique de confidentialité', es: 'Política de privacidad' },
    summary: {
      en: 'How LocalBoost handles local preview data, user preferences, and authentication.',
      fr: 'Comment LocalBoost traite vos données locales, préférences et connexions.',
      es: 'Cómo LocalBoost gestiona los datos de vista previa, preferencias y cuentas.',
    },
    sections: [
      {
        heading: { en: 'Data storage in preview mode', fr: 'Stockage en mode aperçu', es: 'Almacenamiento en vista previa' },
        body: {
          en: 'Workspace records created inside this preview environment (such as CRM contacts, QR codes, vCards, and drafts) are stored locally in your browser unless connected to a production database.',
          fr: 'Les données créées dans cet aperçu (contacts CRM, QR codes, vCards, brouillons) sont enregistrées localement dans votre navigateur.',
          es: 'Los datos creados en esta vista previa se guardan localmente en tu navegador.',
        },
      },
      {
        heading: { en: 'Account authentication', fr: 'Authentification', es: 'Autenticación' },
        body: {
          en: 'Local sign-in credentials are salted and hashed server-side using scrypt and protected with HTTP-only session cookies.',
          fr: 'Les identifiants locaux sont hachés côté serveur avec scrypt et protégés par cookie HTTP-only.',
          es: 'Las credenciales locales se protegen con hash scrypt y cookies HTTP-only.',
        },
      },
    ],
  },
  terms: {
    title: { en: 'Terms & Conditions', fr: 'Conditions générales', es: 'Términos y condiciones' },
    summary: {
      en: 'Usage terms for the LocalBoost platform and local preview tools.',
      fr: 'Conditions d’utilisation de la plateforme LocalBoost.',
      es: 'Condiciones de uso de la plataforma LocalBoost.',
    },
    sections: [
      {
        heading: { en: 'Preview environment', fr: 'Environnement de démonstration', es: 'Entorno de demostración' },
        body: {
          en: 'No real payments or live billing charges are executed in this preview deployment. Pricing tables are displayed for planning and comparison.',
          fr: 'Aucun paiement réel n’est effectué dans cet aperçu. Les tarifs sont affichés à titre informatif.',
          es: 'No se procesan pagos reales en este entorno de vista previa.',
        },
      },
    ],
  },
  cookies: {
    title: { en: 'Cookie Policy', fr: 'Politique de cookies', es: 'Política de cookies' },
    summary: {
      en: 'Only essential session, theme, and preference cookies or storage keys are used by default.',
      fr: 'Seuls les stockages essentiels de session, thème et langue sont utilisés par défaut.',
      es: 'Solo se utilizan cookies y almacenamiento esencial de sesión, tema e idioma.',
    },
    sections: [
      {
        heading: { en: 'Managing preferences', fr: 'Gestion des préférences', es: 'Gestión de preferencias' },
        body: {
          en: 'You can update or reset your cookie preferences anytime using the Cookie Preferences link in the footer.',
          fr: 'Vous pouvez modifier vos préférences à tout moment via le lien dédié en pied de page.',
          es: 'Puedes cambiar tus preferencias en cualquier momento desde el pie de página.',
        },
      },
    ],
  },
  gdpr: {
    title: { en: 'GDPR Compliance', fr: 'Conformité RGPD', es: 'Cumplimiento RGPD' },
    summary: {
      en: 'Respect for privacy-by-design, minimal data collection, and easy data clearing.',
      fr: 'Respect du principe de minimisation des données et maîtrise complète par l’utilisateur.',
      es: 'Respeto por la privacidad desde el diseño y control total de tus datos.',
    },
    sections: [
      {
        heading: { en: 'Your rights', fr: 'Vos droits', es: 'Tus derechos' },
        body: {
          en: 'You can inspect, export, or delete local workspace records at any time from your browser settings or CRM controls.',
          fr: 'Vous pouvez consulter, exporter ou effacer vos données locales à tout moment.',
          es: 'Puedes consultar, exportar o eliminar tus datos locales en cualquier momento.',
        },
      },
    ],
  },
  refunds: {
    title: { en: 'Refund Policy', fr: 'Politique de remboursement', es: 'Política de reembolsos' },
    summary: {
      en: 'Clear, no-surprise billing guidance for when live subscriptions are activated.',
      fr: 'Conditions transparentes pour les abonnements actifs.',
      es: 'Condiciones claras para suscripciones activas.',
    },
    sections: [
      {
        heading: { en: 'Flexible cancellation', fr: 'Résiliation flexible', es: 'Cancelación flexible' },
        body: {
          en: 'Subscriptions can be upgraded, downgraded, or canceled prior to the next renewal cycle. No live charges occur in preview mode.',
          fr: 'Les abonnements sont modifiables ou résiliables avant chaque renouvellement.',
          es: 'Las suscripciones pueden cancelarse antes de la próxima renovación.',
        },
      },
    ],
  },
  disclaimer: {
    title: { en: 'Disclaimer', fr: 'Avertissement', es: 'Aviso legal' },
    summary: {
      en: 'Ranking outcomes depend on local competition, business category, and consistency.',
      fr: 'Les résultats SEO locaux dépendent de votre marché et de votre régularité.',
      es: 'Los resultados locales dependen del sector, competencia y constancia.',
    },
    sections: [
      {
        heading: { en: 'Illustrative examples', fr: 'Exemples illustratifs', es: 'Ejemplos ilustrativos' },
        body: {
          en: 'Dashboard metrics, monthly trend previews, and scenario cards are illustrative examples to demonstrate platform workflows.',
          fr: 'Les métriques de démonstration et scénarios sont fournis à titre illustratif.',
          es: 'Las métricas de demostración se muestran con fines ilustrativos.',
        },
      },
    ],
  },
};
