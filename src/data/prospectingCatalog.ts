import type {
  AuditFactorCategoryId,
  AuditFactorStatus,
  ContactRequirement,
  ProspectAuditCategoryScore,
  ProspectAuditFactor,
  ProspectCriteria,
  ProspectRecord,
  ProspectScenario,
  RankFilterMode,
  WebsiteFilterMode,
  WebsitePresence,
} from '../types/prospecting';

export const PROSPECT_COUNTRIES = [
  { code: 'US', label: 'États-Unis', flag: '🇺🇸', defaultCity: 'Austin, TX · South Congress, USA', lat: 30.2672, lng: -97.7431 },
  { code: 'CA', label: 'Canada', flag: '🇨🇦', defaultCity: 'Montréal, QC, Canada', lat: 45.5017, lng: -73.5673 },
  { code: 'FR', label: 'France', flag: '🇫🇷', defaultCity: 'Paris 8e, Île-de-France, France', lat: 48.8763, lng: 2.3183 },
  { code: 'BE', label: 'Belgique', flag: '🇧🇪', defaultCity: 'Bruxelles, Belgique', lat: 50.8503, lng: 4.3517 },
  { code: 'CH', label: 'Suisse', flag: '🇨🇭', defaultCity: 'Genève, Suisse', lat: 46.2044, lng: 6.1432 },
  { code: 'ES', label: 'Espagne', flag: '🇪🇸', defaultCity: 'Madrid, Espagne', lat: 40.4168, lng: -3.7038 },
  { code: 'MA', label: 'Maroc', flag: '🇲🇦', defaultCity: 'Casablanca, Maroc', lat: 33.5731, lng: -7.5898 },
] as const;

export const CITY_SUGGESTIONS: Record<string, Array<{ label: string; lat: number; lng: number }>> = {
  FR: [
    { label: 'Versailles, Yvelines, France', lat: 48.8049, lng: 2.1204 },
    { label: 'Paris 8e, Île-de-France, France', lat: 48.8763, lng: 2.3183 },
    { label: 'Lyon, Auvergne-Rhône-Alpes, France', lat: 45.764, lng: 4.8357 },
    { label: 'Bordeaux, Nouvelle-Aquitaine, France', lat: 44.8378, lng: -0.5792 },
    { label: 'Toulouse, Occitanie, France', lat: 43.6047, lng: 1.4442 },
    { label: 'Nantes, Pays de la Loire, France', lat: 47.2184, lng: -1.5536 },
    { label: 'Marseille, PACA, France', lat: 43.2965, lng: 5.3698 },
    { label: 'Nice, Alpes-Maritimes, France', lat: 43.7102, lng: 7.262 },
  ],
  BE: [
    { label: 'Bruxelles, Belgique', lat: 50.8503, lng: 4.3517 },
    { label: 'Liège, Belgique', lat: 50.6326, lng: 5.5797 },
  ],
  CH: [
    { label: 'Genève, Suisse', lat: 46.2044, lng: 6.1432 },
    { label: 'Lausanne, Suisse', lat: 46.5197, lng: 6.6323 },
  ],
  ES: [
    { label: 'Madrid, Espagne', lat: 40.4168, lng: -3.7038 },
    { label: 'Barcelone, Espagne', lat: 41.3874, lng: 2.1686 },
  ],
  US: [
    { label: 'Austin, TX · South Congress, USA', lat: 30.2496, lng: -97.7495 },
    { label: 'Miami, FL · Wynwood, USA', lat: 25.8007, lng: -80.1991 },
    { label: 'Miami, FL · Brickell, USA', lat: 25.7617, lng: -80.1918 },
    { label: 'Dallas, TX · Uptown, USA', lat: 32.8018, lng: -96.8012 },
    { label: 'Houston, TX · Montrose, USA', lat: 29.7445, lng: -95.3905 },
    { label: 'Los Angeles, CA · Silver Lake, USA', lat: 34.0869, lng: -118.2702 },
    { label: 'New York, NY · SoHo, USA', lat: 40.7233, lng: -74.003 },
    { label: 'New York, NY · Brooklyn Heights, USA', lat: 40.696, lng: -73.9933 },
    { label: 'Chicago, IL · Lincoln Park, USA', lat: 41.9214, lng: -87.6513 },
    { label: 'Atlanta, GA · Buckhead, USA', lat: 33.8384, lng: -84.3795 },
    { label: 'Denver, CO · LoDo, USA', lat: 39.7525, lng: -104.9995 },
    { label: 'Phoenix, AZ · Scottsdale, USA', lat: 33.4942, lng: -111.9261 },
    { label: 'Seattle, WA · Ballard, USA', lat: 47.6677, lng: -122.3849 },
    { label: 'Charlotte, NC · South End, USA', lat: 35.2116, lng: -80.858 },
  ],
  CA: [
    { label: 'Montréal, QC, Canada', lat: 45.5017, lng: -73.5673 },
    { label: 'Québec, QC, Canada', lat: 46.8139, lng: -71.208 },
  ],
  MA: [
    { label: 'Casablanca, Maroc', lat: 33.5731, lng: -7.5898 },
    { label: 'Rabat, Maroc', lat: 34.0209, lng: -6.8416 },
  ],
};

export const BEST_CONVERTING_CATEGORIES = [
  'Plombier',
  'Agence immobilière',
  'Restaurant',
  'Serrurier',
  'Électricien',
  'Dentiste',
];

export const PROSPECT_CATEGORY_OPTIONS = [
  'Abattoir',
  'Abbaye',
  'Académie de billard',
  'Accessoires mobiliers',
  'Agence de communication',
  'Agence immobilière',
  'Architecte',
  'Avocat',
  'Barbier',
  'Boulangerie',
  'Cabinet comptable',
  'Carrossier',
  'Célébrant de mariage',
  'Centre de contrôle technique',
  'Chapelle de mariage',
  'Chauffagiste',
  'Clinique vétérinaire',
  'Coach sportif',
  'Coiffeur',
  'Couvreur',
  'Déménageur',
  'Dentiste',
  'Électricien',
  'Esthéticienne',
  'Fleuriste',
  'Garagiste',
  'Hôtel',
  'Kinésithérapeute',
  'Lieu de mariage',
  'Menuisier',
  'Nettoyage professionnel',
  'Opticien',
  'Organisateur de mariages',
  'Ostéopathe',
  'Pâtissier spécialisé dans les gâteaux de mariage',
  'Paysagiste',
  'Peintre en bâtiment',
  'Photographe de mariage',
  'Plombier',
  'Restaurant',
  'Salle de sport',
  'Serrurier',
  'Traiteur',
];

export const DEFAULT_CRITERIA: ProspectCriteria = {
  scenario: 'local_seo',
  targetCount: 10,
  contactRequirement: 'phone_required',
  country: 'US',
  locations: ['Austin, TX · South Congress, USA'],
  categories: [],
  minRating: 3.8,
  minReviews: 10,
  maxReviews: null,
  rankFilter: 'outside_top_20',
  websiteFilter: 'all',
};

export const SCENARIO_META: Record<
  ProspectScenario,
  {
    label: string;
    shortLabel: string;
    badge: string;
    description: string;
    offerPitch: string;
  }
> = {
  local_seo: {
    label: 'SEO Local & Classement Google Maps',
    shortLabel: 'SEO Local',
    badge: 'Maps & Top 3',
    description:
      'Cible les commerces déjà actifs mais mal classés localement pour vendre une optimisation mensuelle de fiche Google & avis.',
    offerPitch: 'Optimisation SEO Local & Avis — 100 €/mois (3 ou 6 mois)',
  },
  no_website: {
    label: 'Comptes sans site web propre',
    shortLabel: 'Sans site web',
    badge: 'Création Web + SEO',
    description:
      'Cible exclusivement les établissements sans site internet ou utilisant uniquement un réseau social / annuaire (Facebook, Instagram, PagesJaunes, sous-domaine gratuit…).',
    offerPitch: 'Création WEB SITES SEO/GEO + Fiche Google — à partir de 139 €/mois',
  },
};

export const CONTACT_REQUIREMENT_LABELS: Record<ContactRequirement, string> = {
  email_or_phone: 'Email ou téléphone',
  phone_required: 'Téléphone obligatoire',
  mobile_required: 'Téléphone mobile obligatoire',
  email_required: 'Email obligatoire',
  email_and_phone: 'Email et téléphone obligatoires',
};

export const RANK_FILTER_LABELS: Record<RankFilterMode, string> = {
  outside_top_3: 'Hors du top 3',
  outside_top_10: 'Hors du top 10',
  outside_top_20: 'Hors du top 20',
  all: 'Tous les classements',
};

export const WEBSITE_FILTER_LABELS: Record<WebsiteFilterMode, string> = {
  all: 'Tous les profils',
  no_website: 'Aucun site web renseigné',
  no_own_domain: 'Sans site web propre (réseaux / annuaires exclus)',
  has_website: 'Avec site web propre',
};

export const WEBSITE_PRESENCE_META: Record<
  WebsitePresence,
  { label: string; tone: 'danger' | 'warn' | 'ok' }
> = {
  none: { label: 'Aucun site web', tone: 'danger' },
  social_only: { label: 'Réseau social seul', tone: 'danger' },
  directory_only: { label: 'Annuaire tiers seul', tone: 'warn' },
  free_subdomain: { label: 'Sous-domaine gratuit', tone: 'warn' },
  own_domain: { label: 'Domaine propre', tone: 'ok' },
};

const SOCIAL_HOSTS = [
  'facebook.com',
  'fb.com',
  'instagram.com',
  'tiktok.com',
  'linkedin.com',
  'twitter.com',
  'x.com',
  'youtube.com',
  'linktr.ee',
  'wa.me',
  'whatsapp.com',
];

const DIRECTORY_HOSTS = [
  'pagesjaunes.fr',
  'yelp.',
  'tripadvisor.',
  'planity.com',
  'doctolib.fr',
  'treatwell.',
  'google.com',
  'goo.gl',
  'thefork.',
  'lafourchette.',
  'ubereats.',
  'deliveroo.',
  'foursquare.com',
  'societe.com',
  'kompass.com',
  'annuaire',
];

const FREE_SUBDOMAIN_HOSTS = [
  'wixsite.com',
  'sites.google.com',
  'wordpress.com',
  'blogspot.',
  'weebly.com',
  'jimdosite.com',
  'jimdo.com',
  'sitew.com',
  'e-monsite.com',
  'business.site',
  'webflow.io',
  'vercel.app',
  'netlify.app',
  'github.io',
  'myshopify.com',
  'squarespace.com',
  'canva.site',
  'notion.site',
];

export function classifyWebsiteUrl(url?: string | null): {
  websitePresence: WebsitePresence;
  hasOwnWebsite: boolean;
} {
  const raw = (url || '').trim().toLowerCase();
  if (!raw) return { websitePresence: 'none', hasOwnWebsite: false };

  let hostname = raw;
  try {
    hostname = new URL(raw.startsWith('http') ? raw : `https://${raw}`).hostname.toLowerCase();
  } catch {
    hostname = raw.replace(/^https?:\/\//, '').split('/')[0] || '';
  }

  if (SOCIAL_HOSTS.some((d) => hostname.includes(d))) {
    return { websitePresence: 'social_only', hasOwnWebsite: false };
  }
  if (FREE_SUBDOMAIN_HOSTS.some((d) => hostname.includes(d))) {
    return { websitePresence: 'free_subdomain', hasOwnWebsite: false };
  }
  if (DIRECTORY_HOSTS.some((d) => hostname.includes(d))) {
    return { websitePresence: 'directory_only', hasOwnWebsite: false };
  }
  if (hostname.includes('.')) {
    return { websitePresence: 'own_domain', hasOwnWebsite: true };
  }
  return { websitePresence: 'none', hasOwnWebsite: false };
}

export const AUDIT_CATEGORY_META: Record<
  AuditFactorCategoryId,
  { label: string; localBoostGroup: string; accent: string }
> = {
  gbp_profile: { label: "Fiche d'établissement", localBoostGroup: 'categories / services', accent: '#16B8A6' },
  reviews: { label: 'Avis', localBoostGroup: 'reviews', accent: '#F59E0B' },
  photos_videos: { label: 'Photos & vidéos', localBoostGroup: 'photos', accent: '#8B5CF6' },
  google_posts: { label: 'Google Posts', localBoostGroup: 'posts', accent: '#3B82F6' },
  google_panel: { label: 'Panneau Google', localBoostGroup: 'qa / booking', accent: '#EF4444' },
  website_domain: { label: 'Site web & domaine propre', localBoostGroup: 'speed / schema', accent: '#0EA5E9' },
};

export function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

export function seededRand(seed: number, step: number): number {
  let x = (seed ^ Math.imul(step + 1, 0x9e3779b1)) >>> 0;
  x ^= x >>> 16;
  x = Math.imul(x, 0x85ebca6b) >>> 0;
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35) >>> 0;
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

export function generate25PointGrid(seedKey: string, baseRank: number): number[] {
  const seed = hashString(seedKey);
  const points: number[] = [];
  for (let i = 0; i < 25; i += 1) {
    const ringFactor = i === 0 ? 0 : i < 9 ? 0.65 : 1.35;
    const jitter = (seededRand(seed, i + 7) - 0.45) * 9;
    const rank = Math.max(1, Math.min(62, Math.round(baseRank + ringFactor * 3.8 + jitter)));
    points.push(rank);
  }
  return points;
}

export function buildProspectAuditFactors(params: {
  seedKey: string;
  businessName: string;
  category: string;
  hasOwnWebsite: boolean;
  websitePresence: WebsitePresence;
  reviewsCount: number;
  rating: number;
  photosCount: number;
  posts30d: number;
}): ProspectAuditFactor[] {
  const seed = hashString(params.seedKey);
  const r = (i: number) => seededRand(seed, i + 31);

  const compServices = 32 + Math.floor(r(1) * 18);
  const ownServices = Math.floor(r(2) * 8);
  const compCustom = 24 + Math.floor(r(3) * 20);
  const ownCustom = Math.floor(r(4) * 5);
  const compAttrs = 4 + Math.floor(r(5) * 5);
  const ownAttrs = Math.floor(r(6) * 2);
  const compPhotos = Math.max(8, params.photosCount + 6 + Math.floor(r(7) * 18));
  const compPosts = Math.max(4, params.posts30d + 3 + Math.floor(r(8) * 5));
  const compReviews = Math.max(params.reviewsCount + 35, 85 + Math.floor(r(9) * 140));

  const statusFor = (score: number): AuditFactorStatus =>
    score >= 80 ? 'ok' : score >= 45 ? 'improve' : 'failed';

  const factors: ProspectAuditFactor[] = [
    // Fiche d'établissement (10+)
    {
      id: 'f-predef-services',
      code: 22,
      title: 'Services prédéfinis présents',
      category: 'gbp_profile',
      localBoostAuditKey: 'services',
      status: statusFor(ownServices >= 10 ? 85 : ownServices > 0 ? 50 : 0),
      currentValue: `${ownServices} services prédéfinis`,
      targetValue: `~${compServices} (concurrent comparé)`,
      prospectScore: ownServices === 0 ? 0 : Math.min(95, ownServices * 10),
      competitorScore: 100,
      weight: 134,
      difficulty: 'easy',
      quickWin: ownServices < 10,
      actionSummary: `Activer tous les services prédéfinis pertinents pour « ${params.category} ».`,
    },
    {
      id: 'f-custom-services',
      code: 48,
      title: 'Services personnalisés présents',
      category: 'gbp_profile',
      localBoostAuditKey: 'services',
      status: statusFor(ownCustom >= 8 ? 85 : ownCustom > 0 ? 48 : 0),
      currentValue: `${ownCustom} services personnalisés`,
      targetValue: `~${compCustom} (concurrent comparé)`,
      prospectScore: ownCustom === 0 ? 0 : Math.min(90, ownCustom * 11),
      competitorScore: 100,
      weight: 106,
      difficulty: 'easy',
      quickWin: ownCustom < 8,
      actionSummary: 'Ajouter des services longue traîne avec descriptions et fourchettes de prix.',
    },
    {
      id: 'f-owner-attrs',
      code: 81,
      title: "Nombre d'attributs propriétaire",
      category: 'gbp_profile',
      localBoostAuditKey: 'categories',
      status: statusFor(ownAttrs >= 3 ? 80 : ownAttrs > 0 ? 52 : 0),
      currentValue: `${ownAttrs} attributs`,
      targetValue: `~${compAttrs} (concurrent comparé)`,
      prospectScore: ownAttrs === 0 ? 0 : Math.min(85, ownAttrs * 25),
      competitorScore: 100,
      weight: 92,
      difficulty: 'easy',
      quickWin: ownAttrs < 3,
      actionSummary: 'Renseigner accessibilité, moyens de paiement, rendez-vous en ligne et urgences.',
    },
    {
      id: 'f-owner-activity',
      code: 113,
      title: "Fréquence d'activité du propriétaire",
      category: 'gbp_profile',
      localBoostAuditKey: 'description',
      status: params.posts30d >= 4 ? 'ok' : params.posts30d >= 1 ? 'improve' : 'failed',
      currentValue: `${params.posts30d} actions / 30 jours`,
      targetValue: `~${compPosts + 2} (concurrent comparé)`,
      prospectScore: Math.min(100, params.posts30d * 20),
      competitorScore: 100,
      weight: 78,
      difficulty: 'easy',
      quickWin: params.posts30d < 4,
      actionSummary: 'Publier régulièrement des mises à jour, photos et réponses aux avis.',
    },
    {
      id: 'f-primary-cat',
      code: 12,
      title: 'Catégorie principale optimisée',
      category: 'gbp_profile',
      localBoostAuditKey: 'categories',
      status: 'ok',
      currentValue: params.category,
      targetValue: params.category,
      prospectScore: 100,
      competitorScore: 100,
      weight: 160,
      difficulty: 'easy',
      quickWin: false,
      actionSummary: 'Catégorie principale alignée avec le mot-clé cible.',
    },
    {
      id: 'f-secondary-cats',
      code: 18,
      title: 'Catégories secondaires complémentaires',
      category: 'gbp_profile',
      localBoostAuditKey: 'categories',
      status: r(10) > 0.55 ? 'improve' : 'failed',
      currentValue: `${r(10) > 0.55 ? 1 : 0} catégorie secondaire`,
      targetValue: '3 à 5 catégories secondaires',
      prospectScore: r(10) > 0.55 ? 50 : 20,
      competitorScore: 92,
      weight: 118,
      difficulty: 'easy',
      quickWin: true,
      actionSummary: 'Ajouter les sous-métiers recherchés localement pour capter plus de requêtes.',
    },
    {
      id: 'f-desc-keywords',
      code: 33,
      title: 'Description locale (750 car.)',
      category: 'gbp_profile',
      localBoostAuditKey: 'description',
      status: r(11) > 0.6 ? 'improve' : 'failed',
      currentValue: `${Math.floor(140 + r(11) * 260)} caractères`,
      targetValue: '650–750 caractères avec zone & services',
      prospectScore: Math.floor(30 + r(11) * 35),
      competitorScore: 88,
      weight: 85,
      difficulty: 'easy',
      quickWin: true,
      actionSummary: 'Rédiger une description orientée conversion citant ville, quartier et spécialités.',
    },
    {
      id: 'f-hours-special',
      code: 54,
      title: 'Horaires & jours fériés complets',
      category: 'gbp_profile',
      localBoostAuditKey: 'hours',
      status: r(12) > 0.35 ? 'ok' : 'improve',
      currentValue: r(12) > 0.35 ? 'Complets' : 'Jours fériés manquants',
      targetValue: 'Horaires + exceptionnels à jour',
      prospectScore: r(12) > 0.35 ? 95 : 62,
      competitorScore: 95,
      weight: 64,
      difficulty: 'easy',
      quickWin: false,
      actionSummary: 'Confirmer les horaires exceptionnels pour éviter la perte de confiance Maps.',
    },
    {
      id: 'f-booking-link',
      code: 66,
      title: 'Lien de réservation / devis direct',
      category: 'gbp_profile',
      localBoostAuditKey: 'booking',
      status: params.hasOwnWebsite && r(13) > 0.5 ? 'improve' : 'failed',
      currentValue: params.hasOwnWebsite ? 'Page contact générique' : 'Aucun lien de réservation',
      targetValue: 'Lien devis / RDV suivi avec UTM',
      prospectScore: params.hasOwnWebsite ? 40 : 0,
      competitorScore: 90,
      weight: 72,
      difficulty: 'medium',
      quickWin: false,
      actionSummary: 'Ajouter un lien direct prise de RDV ou formulaire devis mobile.',
    },
    {
      id: 'f-nap-consistency',
      code: 74,
      title: 'Cohérence NAP sur les annuaires locaux',
      category: 'gbp_profile',
      localBoostAuditKey: 'nap',
      status: r(14) > 0.45 ? 'improve' : 'failed',
      currentValue: `${Math.floor(42 + r(14) * 35)}% aligné`,
      targetValue: '100% aligné (20→120 annuaires)',
      prospectScore: Math.floor(42 + r(14) * 35),
      competitorScore: 92,
      weight: 98,
      difficulty: 'medium',
      quickWin: false,
      actionSummary: 'Harmoniser nom, adresse et téléphone sur Apple Maps, Bing, PagesJaunes, Yelp.',
    },

    // Photos & vidéos
    {
      id: 'f-photos-count',
      code: 96,
      title: 'Nombre de photos sur la fiche',
      category: 'photos_videos',
      localBoostAuditKey: 'photos',
      status: params.photosCount >= compPhotos * 0.7 ? 'ok' : params.photosCount >= 4 ? 'improve' : 'failed',
      currentValue: `${params.photosCount} photos`,
      targetValue: `~${compPhotos} (concurrent comparé)`,
      prospectScore: Math.min(100, Math.round((params.photosCount / Math.max(1, compPhotos)) * 100)),
      competitorScore: 100,
      weight: 84,
      difficulty: 'easy',
      quickWin: params.photosCount < compPhotos,
      actionSummary: 'Publier 3 photos réelles par semaine (façade, équipe, réalisations, avant/après).',
    },
    {
      id: 'f-video-clips',
      code: 102,
      title: 'Courtes vidéos (30 s) sur la fiche',
      category: 'photos_videos',
      localBoostAuditKey: 'photos',
      status: 'failed',
      currentValue: '0 vidéo',
      targetValue: '2+ vidéos récentes',
      prospectScore: 0,
      competitorScore: 70,
      weight: 56,
      difficulty: 'medium',
      quickWin: false,
      actionSummary: 'Ajouter une visite rapide de 20–30 s pour augmenter le temps passé sur la fiche.',
    },
    {
      id: 'f-cover-logo',
      code: 105,
      title: 'Photo de couverture & logo HD',
      category: 'photos_videos',
      localBoostAuditKey: 'photos',
      status: params.photosCount >= 2 ? 'ok' : 'improve',
      currentValue: params.photosCount >= 2 ? 'Présents' : 'Couverture à optimiser',
      targetValue: 'Format 16:9 HD + logo net',
      prospectScore: params.photosCount >= 2 ? 88 : 45,
      competitorScore: 95,
      weight: 52,
      difficulty: 'easy',
      quickWin: false,
      actionSummary: 'Mettre à jour la couverture et le logo pour améliorer le taux de clic.',
    },

    // Avis
    {
      id: 'f-review-velocity',
      code: 14,
      title: "Flux soutenu d'avis récents",
      category: 'reviews',
      localBoostAuditKey: 'reviews',
      status: params.reviewsCount >= compReviews * 0.6 ? 'ok' : params.reviewsCount >= 25 ? 'improve' : 'failed',
      currentValue: `${(params.reviewsCount / 365).toFixed(1)} / jour (${params.reviewsCount} avis)`,
      targetValue: `~${(compReviews / 180).toFixed(1)} / jour (${compReviews} avis)`,
      prospectScore: Math.min(100, Math.round((params.reviewsCount / Math.max(1, compReviews)) * 85)),
      competitorScore: 96,
      weight: 154,
      difficulty: 'medium',
      quickWin: false,
      actionSummary: 'Lancer une campagne SMS/WhatsApp/QR (300 invitations/mois) + relance anciens clients.',
    },
    {
      id: 'f-review-rating',
      code: 19,
      title: 'Note moyenne Google Maps',
      category: 'reviews',
      localBoostAuditKey: 'reviews',
      status: params.rating >= 4.6 ? 'ok' : params.rating >= 4.1 ? 'improve' : 'failed',
      currentValue: `${params.rating.toFixed(1)} ★`,
      targetValue: '4.6 ★ minimum',
      prospectScore: Math.round((params.rating / 5) * 100),
      competitorScore: 92,
      weight: 140,
      difficulty: 'medium',
      quickWin: false,
      actionSummary: 'Augmenter la proportion d’avis 5★ récents via invitation immédiate après prestation.',
    },
    {
      id: 'f-owner-replies-kw',
      code: 182,
      title: 'Mots-clés dans les réponses du propriétaire',
      category: 'reviews',
      localBoostAuditKey: 'reviews',
      status: r(15) > 0.7 ? 'improve' : 'failed',
      currentValue: `0 réponse optimisée`,
      targetValue: '1+ mot-clé local naturel par réponse',
      prospectScore: 15,
      competitorScore: 76,
      weight: 68,
      difficulty: 'easy',
      quickWin: true,
      actionSummary: 'Utiliser les réponses IA personnalisées citant le service rendu et la ville.',
    },
    {
      id: 'f-unanswered-reviews',
      code: 38,
      title: 'Taux de réponse aux avis (30j)',
      category: 'reviews',
      localBoostAuditKey: 'reviews',
      status: r(16) > 0.5 ? 'improve' : 'failed',
      currentValue: `${Math.floor(20 + r(16) * 40)}% répondus`,
      targetValue: '100% sous 48h',
      prospectScore: Math.floor(20 + r(16) * 40),
      competitorScore: 90,
      weight: 116,
      difficulty: 'easy',
      quickWin: true,
      actionSummary: 'Activer la réponse IA assistée pour ne laisser aucun avis sans réponse.',
    },

    // Google Posts
    {
      id: 'f-posts-freq',
      code: 148,
      title: 'Fréquence des posts Google',
      category: 'google_posts',
      localBoostAuditKey: 'posts',
      status: params.posts30d >= 6 ? 'ok' : params.posts30d >= 2 ? 'improve' : 'failed',
      currentValue: `${(params.posts30d / 4).toFixed(1)} posts / semaine`,
      targetValue: `~${(compPosts / 4).toFixed(1)} / semaine (concurrent)`,
      prospectScore: Math.min(100, Math.round((params.posts30d / Math.max(1, compPosts)) * 100)),
      competitorScore: 100,
      weight: 76,
      difficulty: 'easy',
      quickWin: params.posts30d < 4,
      actionSummary: 'Automatiser 3 Google Posts locaux par semaine (offres, réalisations, avis 5★).',
    },
    {
      id: 'f-posts-cta',
      code: 152,
      title: "Boutons d'action sur les posts",
      category: 'google_posts',
      localBoostAuditKey: 'posts',
      status: params.posts30d >= 3 ? 'improve' : 'failed',
      currentValue: params.posts30d >= 3 ? 'Inconstant' : 'Aucun post actif',
      targetValue: 'CTA Appeler / Devis sur 100% des posts',
      prospectScore: params.posts30d >= 3 ? 45 : 0,
      competitorScore: 90,
      weight: 48,
      difficulty: 'easy',
      quickWin: false,
      actionSummary: 'Ajouter un appel à l’action Appeler / Réserver sur chaque publication.',
    },

    // Panneau Google
    {
      id: 'f-qa-seeded',
      code: 191,
      title: 'Questions / Réponses pré-remplies',
      category: 'google_panel',
      localBoostAuditKey: 'qa',
      status: r(17) > 0.6 ? 'ok' : 'improve',
      currentValue: r(17) > 0.6 ? 'Présentes' : '0 Q&R officielle',
      targetValue: '5 Q&R stratégiques publiées',
      prospectScore: r(17) > 0.6 ? 100 : 35,
      competitorScore: 80,
      weight: 54,
      difficulty: 'easy',
      quickWin: r(17) <= 0.6,
      actionSummary: 'Publier 5 questions fréquentes (tarifs, délais, zone, urgence, garanties).',
    },

    // Site web & domaine propre (NO-WEBSITE SCENARIO INTEGRATION)
    {
      id: 'f-own-website',
      code: 120,
      title: 'Site web professionnel & domaine propre',
      category: 'website_domain',
      localBoostAuditKey: 'speed',
      status: params.hasOwnWebsite ? 'ok' : 'failed',
      currentValue: params.hasOwnWebsite
        ? 'Domaine propre détecté'
        : WEBSITE_PRESENCE_META[params.websitePresence].label,
      targetValue: 'Site rapide SEO/GEO sur nom de domaine propre',
      prospectScore: params.hasOwnWebsite ? 85 : 0,
      competitorScore: 100,
      weight: params.hasOwnWebsite ? 95 : 185,
      difficulty: params.hasOwnWebsite ? 'easy' : 'medium',
      quickWin: !params.hasOwnWebsite,
      actionSummary: params.hasOwnWebsite
        ? 'Vérifier la cohérence entre le site et la fiche Google Business.'
        : 'OPPORTUNITÉ WEB SITES : créer un site vitrine SEO/GEO/AEO rapide avec clic-appel et devis.',
    },
    {
      id: 'f-embedded-map',
      code: 125,
      title: 'Carte Google intégrée sur la page liée',
      category: 'website_domain',
      localBoostAuditKey: 'schema',
      status: params.hasOwnWebsite && r(18) > 0.6 ? 'ok' : 'failed',
      currentValue: params.hasOwnWebsite ? 'Aucune carte Google trouvée' : 'Impossible sans site propre',
      targetValue: 'Iframe Google Maps intégrée sur la page liée',
      prospectScore: params.hasOwnWebsite && r(18) > 0.6 ? 90 : 0,
      competitorScore: 85,
      weight: 69,
      difficulty: 'easy',
      quickWin: params.hasOwnWebsite,
      actionSummary: 'Intégrer la carte Google officielle en bas de la page contact/accueil.',
    },
    {
      id: 'f-home-faq',
      code: 134,
      title: "FAQ structurée sur la page d'accueil",
      category: 'website_domain',
      localBoostAuditKey: 'schema',
      status: params.hasOwnWebsite && r(19) > 0.7 ? 'improve' : 'failed',
      currentValue: params.hasOwnWebsite ? 'Aucune section FAQ trouvée' : 'Aucun site web propre',
      targetValue: 'Section FAQ + schéma JSON-LD FAQPage',
      prospectScore: params.hasOwnWebsite && r(19) > 0.7 ? 55 : 0,
      competitorScore: 78,
      weight: 65,
      difficulty: 'easy',
      quickWin: params.hasOwnWebsite,
      actionSummary: 'Ajouter 5 à 10 questions/réponses locales avec balisage FAQPage en JSON-LD.',
    },
    {
      id: 'f-img-alt-kw',
      code: 169,
      title: "Mots-clés dans les textes ALT d'images",
      category: 'website_domain',
      localBoostAuditKey: 'speed',
      status: params.hasOwnWebsite && r(20) > 0.5 ? 'improve' : 'failed',
      currentValue: params.hasOwnWebsite ? '3 textes ALT renseignés' : 'Pas de site web propre',
      targetValue: '~20 textes ALT descriptifs',
      prospectScore: params.hasOwnWebsite ? 30 : 0,
      competitorScore: 75,
      weight: 43,
      difficulty: 'easy',
      quickWin: params.hasOwnWebsite,
      actionSummary: 'Renommer les fichiers images et renseigner des attributs ALT géolocalisés.',
    },
  ];

  return factors.sort((a, b) => {
    const order = { failed: 0, improve: 1, ok: 2, fixed: 3 };
    if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
    return b.weight - a.weight;
  });
}

export function computeAuditScore(factors: ProspectAuditFactor[]): number {
  if (factors.length === 0) return 0;
  const totalWeight = factors.reduce((s, f) => s + f.weight, 0);
  const earned = factors.reduce((s, f) => {
    const val = f.status === 'fixed' ? 100 : f.status === 'ok' ? Math.max(85, f.prospectScore) : f.prospectScore;
    return s + val * f.weight;
  }, 0);
  return Math.round(earned / Math.max(1, totalWeight));
}

export function computeCategoryScores(factors: ProspectAuditFactor[]): ProspectAuditCategoryScore[] {
  const order: AuditFactorCategoryId[] = [
    'gbp_profile',
    'reviews',
    'photos_videos',
    'google_posts',
    'google_panel',
    'website_domain',
  ];
  return order.map((catId) => {
    const subset = factors.filter((f) => f.category === catId);
    const totalW = subset.reduce((s, f) => s + f.weight, 0) || 1;
    const score = Math.round(
      subset.reduce(
        (s, f) => s + (f.status === 'fixed' ? 100 : f.prospectScore) * f.weight,
        0,
      ) / totalW,
    );
    const compScore = Math.round(
      subset.reduce((s, f) => s + f.competitorScore * f.weight, 0) / totalW,
    );
    return {
      id: catId,
      label: AUDIT_CATEGORY_META[catId].label,
      factorCount: subset.length,
      score,
      competitorScore: compScore,
      deltaVsCompetitor: score - compScore,
      lastAuditedLabel: "à l'instant",
    };
  });
}

export function buildProspectPitchScript(prospect: ProspectRecord): string {
  const failed = prospect.auditFactors.filter((f) => f.status === 'failed').slice(0, 3);
  const topIssues = failed.map((f) => f.title).join(', ');
  const gap = (prospect.avgRank - prospect.competitor.avgRank).toFixed(1);

  if (!prospect.hasOwnWebsite || prospect.scenario === 'no_website') {
    return `Bonjour, je m'appelle [Prénom] de LocalBoost. En analysant les fiches Google de ${prospect.category.toLowerCase()} à ${prospect.city}, j'ai vu que ${prospect.name} a déjà ${prospect.reviewsCount} avis (${prospect.rating.toFixed(1)}★), mais aucun site web propre relié à sa fiche (${WEBSITE_PRESENCE_META[prospect.websitePresence].label.toLowerCase()}). Résultat : votre concurrent ${prospect.competitor.name} passe devant en position #${prospect.competitor.avgRank} contre #${prospect.avgRank} pour vous. Nous pouvons mettre en ligne un site rapide SEO/GEO relié à votre fiche Google pour capter ces appels et devis. Puis-je vous envoyer l'audit complet (2 min) ?`;
  }

  return `Bonjour, je m'appelle [Prénom] de LocalBoost. J'ai réalisé un audit de visibilité locale de ${prospect.name} sur « ${prospect.primaryKeyword} » à ${prospect.city}. Aujourd'hui vous êtes en moyenne #${prospect.avgRank}, soit ${gap} places derrière ${prospect.competitor.name} (#${prospect.competitor.avgRank}). Trois points rapides freinent votre fiche : ${topIssues || 'services, photos et posts hebdomadaires'}. Pour 100 €/mois (3 ou 6 mois), nous corrigeons tout et suivons votre montée dans le Top 3. Est-ce que je peux vous partager votre rapport PDF ?`;
}
