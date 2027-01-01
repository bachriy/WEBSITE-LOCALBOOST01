import type {
  McpAutopilotState,
  McpManagedProfile,
  McpToolDefinition,
  McpToolName,
} from '../types/mcpAutopilot';

export const MCP_TOOLS_CATALOG: McpToolDefinition[] = [
  // 1. Mesurer
  {
    name: 'get_account_overview',
    label: 'Accès & fiche active',
    description: 'Lit vos fiches connectées, permissions actives et mode de sécurité sans rien modifier.',
    category: 'measure',
    access: 'read',
  },
  {
    name: 'audit_profile_116',
    label: 'Audit SEO local (82 facteurs)',
    description: 'Identifie les facteurs prioritaires à corriger, en commençant par la catégorie principale.',
    category: 'measure',
    access: 'read',
    impactRank: 'Priorité n°1',
  },
  {
    name: 'compare_top_competitors',
    label: 'Comparaison Top 3 concurrents',
    description: 'Compare catégories, services, avis, photos et posts face aux 3 leaders locaux.',
    category: 'measure',
    access: 'read',
  },
  {
    name: 'scan_geogrid_25',
    label: 'Scan de classement 25 points',
    description: 'Mesure la position moyenne locale et l’évolution 7 jours autour de l’adresse.',
    category: 'measure',
    access: 'read',
  },
  {
    name: 'check_ai_visibility',
    label: 'Visibilité dans les IA',
    description: 'Vérifie la présence et les citations de la fiche dans les réponses IA locales.',
    category: 'measure',
    access: 'read',
  },

  // 2. Modifier le profil GBP (action_write)
  {
    name: 'update_primary_category',
    label: 'Catégorie principale GBP',
    description: 'Aligne la catégorie principale sur la requête métier qui convertit le mieux (facteur n°1).',
    category: 'profile',
    access: 'write',
    impactRank: 'Facteur #1 (2026)',
  },
  {
    name: 'update_secondary_categories',
    label: 'Catégories secondaires',
    description: 'Nettoie les catégories inutiles et ajoute celles des leaders du Top 3 local.',
    category: 'profile',
    access: 'write',
    impactRank: 'Impact élevé',
  },
  {
    name: 'update_services_catalog',
    label: 'Catalogue des services',
    description: 'Ajoute les services structurés et descriptions locales ciblées.',
    category: 'profile',
    access: 'write',
    impactRank: 'Impact élevé',
  },
  {
    name: 'update_profile_basics',
    label: 'Description, horaires & attributs',
    description: 'Met à jour la description optimisée, les horaires spéciaux et les attributs de fiche.',
    category: 'profile',
    access: 'write',
  },

  // 3. Publier
  {
    name: 'publish_post_or_photo',
    label: 'Google Posts & photos programmées',
    description: 'Publie ou planifie des posts hebdomadaires et des photos géolocalisées.',
    category: 'publish',
    access: 'write',
  },

  // 4. Répondre
  {
    name: 'reply_to_reviews',
    label: 'Réponses aux avis clients',
    description: 'Rédige et publie des réponses personnalisées aux avis en attente.',
    category: 'reviews',
    access: 'write',
  },

  // 5. Rapport quotidien & email client
  {
    name: 'generate_daily_recap',
    label: 'Rapport quotidien Autopilote',
    description: 'Résume les évolutions de positions, causes probables et mouvements concurrents.',
    category: 'reporting',
    access: 'read',
  },
  {
    name: 'send_client_email_report',
    label: 'Envoi rapport client (Brevo / email)',
    description: 'Prépare ou envoie le récapitulatif au client via le connecteur e-mail serveur.',
    category: 'reporting',
    access: 'write',
    alwaysRequiresConfirmation: true,
  },
  {
    name: 'generate_gmb_profile_blueprint',
    label: 'Créateur de fiche GMB (82 facteurs)',
    description: 'Génère une fiche Google Business Profile complète prête à publier, basée sur les 82 facteurs et les 3 principaux concurrents.',
    category: 'profile',
    access: 'read',
    impactRank: 'Création A → Z',
  },
  {
    name: 'analyze_local_keywords',
    label: 'Analyse & mots-clés locaux',
    description: 'Classe les meilleurs mots-clés business locaux (intention, rentabilité, difficulté, catégorie Google recommandée) avec connecteurs prêts pour DataForSEO, Google Ads et Search Console.',
    category: 'measure',
    access: 'read',
    impactRank: 'Stratégie #1',
  },
  {
    name: 'check_profile_changes',
    label: 'Bouclier anti-modifications GMB',
    description: 'Vérifie si la fiche active présente des modifications imprévues (téléphone, horaires, catégorie, statut fermé) et prépare les alertes.',
    category: 'measure',
    access: 'read',
    impactRank: 'Sécurité #1',
  },
];

export const ALL_MCP_TOOL_NAMES: McpToolName[] = MCP_TOOLS_CATALOG.map((t) => t.name);

export const MCP_STARTER_PROMPTS: Array<{
  id: string;
  title: string;
  tag: string;
  mode: 'read' | 'write';
  prompt: string;
  toolName: McpToolName;
}> = [
  {
    id: 'test-access',
    title: 'Phase de test (sans rien modifier)',
    tag: 'Lecture seule',
    mode: 'read',
    toolName: 'get_account_overview',
    prompt:
      'Vérifie ma connexion LocalBoost MCP, affiche ma fiche active, mon mode de sécurité (lecture seule / action) et les outils autorisés sans effectuer aucune modification.',
  },
  {
    id: 'top3-plan',
    title: 'Stratégie face aux 3 concurrents',
    tag: 'Première requête recommandée',
    mode: 'read',
    toolName: 'compare_top_competitors',
    prompt:
      'Compare ma fiche Google à mes 3 principaux concurrents et propose un plan d’action prioritaire pour revenir dans le Top 3, en commençant par la catégorie principale, les catégories secondaires et les services.',
  },
  {
    id: 'fix-primary-cat',
    title: 'Corriger la catégorie principale (#1)',
    tag: 'Action prioritaire',
    mode: 'write',
    toolName: 'update_primary_category',
    prompt:
      'Mets à jour ma catégorie principale Google Business Profile vers la catégorie recommandée la plus performante, puis demande ma confirmation avant d’appliquer.',
  },
  {
    id: 'daily-recap',
    title: 'Récapitulatif quotidien Autopilote',
    tag: 'Suivi chaque matin',
    mode: 'read',
    toolName: 'generate_daily_recap',
    prompt:
      'Génère le rapport quotidien de ma fiche : variations de positions, pistes d’explication, actions réalisées pendant la nuit et mouvements de mes concurrents locaux.',
  },
  {
    id: 'reply-reviews',
    title: 'Répondre aux avis en attente',
    tag: 'Avis clients',
    mode: 'write',
    toolName: 'reply_to_reviews',
    prompt:
      'Prépare et publie des réponses personnalisées aux avis clients sans réponse avec un ton professionnel et les mots-clés locaux naturels.',
  },
  {
    id: 'publish-post',
    title: 'Publier un Google Post + photo',
    tag: 'Calendrier hebdomadaire',
    mode: 'write',
    toolName: 'publish_post_or_photo',
    prompt:
      'Planifie et publie un nouveau Google Post avec appel à l’action (appel / devis) et une photo récente adaptée à ma zone de service.',
  },
];

export const MCP_US_DEFAULT_PROFILES: McpManagedProfile[] = [
  {
    id: 'prof-austin-sign',
    name: 'South Congress 3D Signs & Graphics',
    neighborhood: 'South Congress',
    cityState: 'Austin, TX',
    primaryCategory: 'Imprimerie commerciale',
    recommendedPrimaryCategory: 'Fabricant d’enseignes',
    secondaryCategories: ['Imprimeur grand format', 'Agence de design graphique', 'Service de flocage'],
    recommendedSecondaryCategories: ['Service de néon & lettres 3D', 'Décoration vitrine commerciale', 'Habillage véhicule'],
    services: ['Cartes de visite', 'Affiches vitrine'],
    recommendedServices: ['Enseignes lumineuses 3D', 'Logo mural relief acrylique', 'Marquage façade LED', 'Lettrage véhicule utilitaire', 'Signalétique intérieure bureau'],
    description: 'Atelier spécialisé en enseignes commerciales, impression grand format et signalétique sur mesure à Austin (South Congress).',
    hoursSummary: 'Lun–Ven 8:30–18:00 · Sam 9:00–13:00',
    attributes: ['Devis sur place', 'Stationnement gratuit', 'Paiement carte'],
    avgRank: 8.6,
    previousAvgRank7d: 9.1,
    rankTrend7d: [9.4, 9.2, 9.1, 8.9, 8.8, 8.7, 8.6],
    healthScore: 54,
    rating: 4.5,
    reviewsCount: 38,
    photosCount: 11,
    posts30d: 1,
    aiVisibilityScore: 42,
    trackedKeywords: [
      { keyword: '3d logo sign austin', rank7dAgo: 10.2, currentRank: 8.6, top3Pct: 16 },
      { keyword: 'custom business signs soco', rank7dAgo: 8.8, currentRank: 7.4, top3Pct: 24 },
      { keyword: 'led storefront sign austin tx', rank7dAgo: 12.1, currentRank: 9.8, top3Pct: 12 },
      { keyword: 'acrylic lobby logo austin', rank7dAgo: 9.5, currentRank: 8.2, top3Pct: 20 },
      { keyword: 'vehicle wrap south austin', rank7dAgo: 11.4, currentRank: 10.1, top3Pct: 8 },
    ],
    competitors: [
      { name: 'ATX Sign Masters', primaryCategory: 'Fabricant d’enseignes', avgRank: 1.4, rating: 4.8, reviewsCount: 164, photosCount: 86, posts30d: 11, servicesCount: 18 },
      { name: 'Capital 3D Signage', primaryCategory: 'Fabricant d’enseignes', avgRank: 2.3, rating: 4.7, reviewsCount: 119, photosCount: 62, posts30d: 8, servicesCount: 14 },
      { name: 'Barton Creek Signs', primaryCategory: 'Fabricant d’enseignes', avgRank: 3.1, rating: 4.6, reviewsCount: 92, photosCount: 44, posts30d: 6, servicesCount: 11 },
    ],
    reviews: [
      {
        id: 'rev-au-1',
        author: 'Daniel M.',
        rating: 5,
        comment: 'Super rendu sur notre logo 3D en réception. Pose rapide et équipe très pro à South Congress !',
        createdAt: new Date(Date.now() - 18 * 3600 * 1000).toISOString(),
        suggestedReply:
          'Merci beaucoup Daniel ! Toute l’équipe de South Congress 3D Signs & Graphics est ravie de votre logo 3D en réception. Au plaisir pour vos prochains projets d’enseigne à Austin !',
        replied: false,
      },
      {
        id: 'rev-au-2',
        author: 'Rachel T.',
        rating: 4,
        comment: 'Très belle enseigne lumineuse extérieure, léger délai sur le devis mais qualité au top.',
        createdAt: new Date(Date.now() - 42 * 3600 * 1000).toISOString(),
        suggestedReply:
          'Merci Rachel pour votre retour transparent ! Nous sommes heureux que votre enseigne lumineuse vous plaise et nous raccourcissons encore nos délais de devis sur Austin.',
        replied: false,
      },
      {
        id: 'rev-au-3',
        author: 'Marcus L.',
        rating: 5,
        comment: 'Marquage de nos deux camionnettes impeccable, je recommande les yeux fermés.',
        createdAt: new Date(Date.now() - 68 * 3600 * 1000).toISOString(),
        suggestedReply:
          'Merci Marcus ! Ravi que le flocage de vos véhicules utilitaires vous donne satisfaction. À bientôt à Austin !',
        replied: false,
      },
    ],
    posts: [
      {
        id: 'post-au-1',
        type: 'post',
        title: 'Nouvelle enseigne 3D LED posée sur S Congress Ave',
        body: 'Découvrez notre dernière réalisation en lettres acryliques rétroéclairées pour une boutique locale. Devis gratuit sous 24h.',
        scheduledFor: new Date(Date.now() + 2 * 86400 * 1000).toISOString(),
        status: 'scheduled',
      },
    ],
    source: 'preview',
  },
  {
    id: 'prof-miami-plumbing',
    name: 'Wynwood RapidFlow Plumbing',
    neighborhood: 'Wynwood',
    cityState: 'Miami, FL',
    primaryCategory: 'Entrepreneur général',
    recommendedPrimaryCategory: 'Plombier',
    secondaryCategories: ['Maintenance bâtiment', 'Service d’urgence'],
    recommendedSecondaryCategories: ['Détection de fuites', 'Chauffe-eau & adoucisseur', 'Débouchage canalisation'],
    services: ['Dépannage fuite'],
    recommendedServices: ['Urgence plomberie 24/7 Miami', 'Réparation chauffe-eau sans réservoir', 'Inspection caméra canalisation', 'Débouchage hydrocurage', 'Installation robinetterie'],
    description: 'Interventions plomberie résidentielle et commerciale dans Wynwood, Midtown et Brickell.',
    hoursSummary: '24/7 urgences · Bureau 8:00–19:00',
    attributes: ['Intervention 24h/24', 'Devis gratuit', 'Bilingue EN/ES'],
    avgRank: 9.4,
    previousAvgRank7d: 9.6,
    rankTrend7d: [9.8, 9.7, 9.6, 9.6, 9.5, 9.5, 9.4],
    healthScore: 49,
    rating: 4.3,
    reviewsCount: 27,
    photosCount: 6,
    posts30d: 0,
    aiVisibilityScore: 34,
    trackedKeywords: [
      { keyword: 'emergency plumber wynwood', rank7dAgo: 11.1, currentRank: 9.4, top3Pct: 12 },
      { keyword: 'leak detection miami fl', rank7dAgo: 13.4, currentRank: 11.8, top3Pct: 4 },
      { keyword: 'tankless water heater miami', rank7dAgo: 10.7, currentRank: 9.9, top3Pct: 8 },
      { keyword: 'drain cleaning midtown miami', rank7dAgo: 9.2, currentRank: 8.1, top3Pct: 16 },
      { keyword: '24 hour plumber brickell', rank7dAgo: 12.6, currentRank: 11.2, top3Pct: 8 },
    ],
    competitors: [
      { name: 'Brickell Pipe Pros', primaryCategory: 'Plombier', avgRank: 1.9, rating: 4.8, reviewsCount: 210, photosCount: 74, posts30d: 9, servicesCount: 16 },
      { name: 'Miami Bay Plumbing', primaryCategory: 'Plombier', avgRank: 2.8, rating: 4.7, reviewsCount: 148, photosCount: 53, posts30d: 7, servicesCount: 13 },
      { name: 'Magic City Rooter', primaryCategory: 'Plombier', avgRank: 3.4, rating: 4.6, reviewsCount: 105, photosCount: 39, posts30d: 5, servicesCount: 10 },
    ],
    reviews: [
      {
        id: 'rev-mi-1',
        author: 'Sofia G.',
        rating: 5,
        comment: 'Came out at 9 PM for a kitchen pipe leak in Wynwood, fixed in 45 minutes!',
        createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString(),
        suggestedReply:
          'Thank you Sofia! We are proud to provide fast 24/7 emergency plumbing in Wynwood whenever you need us.',
        replied: false,
      },
      {
        id: 'rev-mi-2',
        author: 'Carlos V.',
        rating: 5,
        comment: 'Transparent pricing and spotless work on our water heater replacement.',
        createdAt: new Date(Date.now() - 50 * 3600 * 1000).toISOString(),
        suggestedReply:
          'Thanks Carlos! Clear upfront pricing and clean water heater installs across Miami are always our priority.',
        replied: false,
      },
    ],
    posts: [],
    source: 'preview',
  },
  {
    id: 'prof-dallas-dental',
    name: 'Uptown Smile Studio',
    neighborhood: 'Uptown',
    cityState: 'Dallas, TX',
    primaryCategory: 'Centre médical',
    recommendedPrimaryCategory: 'Dentiste',
    secondaryCategories: ['Clinique de santé'],
    recommendedSecondaryCategories: ['Dentiste esthétique', 'Orthodontiste', 'Urgences dentaires'],
    services: ['Consultation générale', 'Détartrage'],
    recommendedServices: ['Blanchiment dentaire LED', 'Aligneurs transparents', 'Implants dentaires', 'Facettes céramique', 'Urgence dentaire le jour même'],
    description: 'Cabinet dentaire moderne au cœur d’Uptown Dallas : soins préventifs, esthétique et urgences.',
    hoursSummary: 'Lun–Ven 8:00–17:30',
    attributes: ['Rendez-vous en ligne', 'Accès PMR', 'Assurances acceptées'],
    avgRank: 7.2,
    previousAvgRank7d: 7.5,
    rankTrend7d: [7.9, 7.8, 7.6, 7.5, 7.4, 7.3, 7.2],
    healthScore: 63,
    rating: 4.6,
    reviewsCount: 54,
    photosCount: 19,
    posts30d: 2,
    aiVisibilityScore: 51,
    trackedKeywords: [
      { keyword: 'dentist uptown dallas', rank7dAgo: 8.1, currentRank: 7.2, top3Pct: 24 },
      { keyword: 'teeth whitening dallas tx', rank7dAgo: 9.0, currentRank: 7.9, top3Pct: 20 },
      { keyword: 'cosmetic dentist mckinney ave', rank7dAgo: 7.4, currentRank: 6.1, top3Pct: 28 },
      { keyword: 'emergency dentist uptown dallas', rank7dAgo: 10.2, currentRank: 8.8, top3Pct: 12 },
      { keyword: 'clear aligners dallas', rank7dAgo: 8.9, currentRank: 7.7, top3Pct: 16 },
    ],
    competitors: [
      { name: 'Dallas Premier Dental', primaryCategory: 'Dentiste', avgRank: 1.6, rating: 4.9, reviewsCount: 285, photosCount: 92, posts30d: 12, servicesCount: 21 },
      { name: 'Highland Park Smiles', primaryCategory: 'Dentiste', avgRank: 2.5, rating: 4.8, reviewsCount: 198, photosCount: 70, posts30d: 8, servicesCount: 17 },
      { name: 'Victory Park Dental', primaryCategory: 'Dentiste', avgRank: 3.3, rating: 4.7, reviewsCount: 132, photosCount: 49, posts30d: 6, servicesCount: 14 },
    ],
    reviews: [
      {
        id: 'rev-da-1',
        author: 'Emily K.',
        rating: 5,
        comment: 'Warmest dental team in Uptown Dallas! Painless whitening session.',
        createdAt: new Date(Date.now() - 28 * 3600 * 1000).toISOString(),
        suggestedReply:
          'Thank you Emily! We love welcoming Uptown Dallas patients for gentle care and bright smiles.',
        replied: false,
      },
    ],
    posts: [
      {
        id: 'post-da-1',
        type: 'photo',
        title: 'Nouvel équipement scanner 3D en cabine',
        body: 'Photo ajoutée pour rassurer les nouveaux patients sur le confort et la précision de nos diagnostics.',
        scheduledFor: new Date(Date.now() - 86400 * 1000).toISOString(),
        status: 'published',
      },
    ],
    source: 'preview',
  },
];

export function createInitialMcpState(): McpAutopilotState {
  const defaultProfile = MCP_US_DEFAULT_PROFILES[0];
  return {
    config: {
      enabled: true,
      permissionMode: 'read_only', // Safe default: read first, then switch to action mode
      requireConfirmation: true, // Always ON by default per strategy
      activeProfileId: defaultProfile.id,
      enabledTools: [...ALL_MCP_TOOL_NAMES],
      brevoRecipientEmail: '',
      brevoSenderName: 'LocalBoost Autopilote',
      dailyRecapHour: '08:00',
      dailyRecapEnabled: true,
      tokenPrefix: null,
      tokenCreatedAt: null,
      lastTestAt: null,
      lastTestOk: null,
      lastSyncAt: new Date().toISOString(),
    },
    profiles: MCP_US_DEFAULT_PROFILES,
    pendingActions: [],
    activityLog: [
      {
        id: 'log-init-1',
        toolName: 'audit_profile_116',
        toolLabel: 'Audit SEO local (82 facteurs)',
        profileName: defaultProfile.name,
        mode: 'read',
        summary: `Catégorie principale détectée à corriger : "${defaultProfile.primaryCategory}" → "${defaultProfile.recommendedPrimaryCategory}".`,
        delta: 'Priorité #1',
        actor: 'LocalBoost Autopilote',
        at: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
      },
      {
        id: 'log-init-2',
        toolName: 'compare_top_competitors',
        toolLabel: 'Comparaison Top 3 concurrents',
        profileName: defaultProfile.name,
        mode: 'read',
        summary: 'Les 3 leaders (Austin, TX) utilisent tous "Fabricant d’enseignes" en catégorie principale (+12 services structurés en moyenne).',
        delta: 'Écart #8.6 vs #1.4',
        actor: 'LocalBoost Autopilote',
        at: new Date(Date.now() - 3600 * 1000).toISOString(),
      },
    ],
    latestRecap: null,
  };
}
