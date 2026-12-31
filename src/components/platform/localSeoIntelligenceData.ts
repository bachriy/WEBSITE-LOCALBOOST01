export type ScanFreq = 'daily' | 'weekly' | 'biweekly' | 'monthly' | 'custom' | 'paused';

export interface TrackedKeyword {
  id: string;
  keyword: string;
  rings: number; // 2..10
  spacingKm: number; // 0.1..30
  frequency: ScanFreq;
  customDays?: number;
  scanHour: string; // 'Auto' or '09:30'
  avgRank: number | null; // null if not scanned yet
  prevAvgRank: number | null;
  scansCount: number;
  lastScanLabel: string;
  nextScanLabel: string;
  trend: number[];
}

export interface CompetitorEventChip {
  label: string;
  kind: 'added' | 'removed' | 'neutral';
}

export interface CompetitorEvent {
  id: string;
  date: string;
  type: 'position' | 'reviews' | 'photos' | 'posts' | 'services' | 'attributes' | 'hours' | 'category' | 'rating';
  title: string;
  delta?: string;
  positive?: boolean;
  chips?: CompetitorEventChip[];
}

export interface CompetitorProfile {
  id: string;
  name: string;
  address: string;
  website: string;
  phone: string;
  primaryCategory: string;
  secondaryCategories: string[];
  services: Array<{ group: string; name: string }>;
  attributes: string[];
  avgRank: number;
  rankDelta: number;
  rating: number;
  ratingDelta: number;
  reviews: number;
  reviewsDelta: number;
  recent30d: number;
  velocityPerDay: number;
  photos: number;
  photosDelta: number;
  posts30d: number;
  postsDelta: number;
  postsPerWeek: number;
  lastPostLabel: string;
  localGuide30d: number;
  longReviews30d: number;
  weeklyHours: number;
  sparkline: number[];
  events: CompetitorEvent[];
  weakPointsAgainstYou: string[];
  rankSeries: number[];
  isTopCompetitor?: boolean;
  isYou?: boolean;
}

export interface AuditFactor {
  id: number;
  category: 'profil' | 'avis' | 'web';
  title: { fr: string; en: string; es: string };
  description: { fr: string; en: string; es: string };
  status: 'fail' | 'warn' | 'pass';
  weight: number;
  source: 'Auto' | 'IA' | 'Google';
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  yourScore: number | null;
  competitorAvgScore: number | null;
  yourValue: string;
  targetValue: string;
  mostCommonValue: string;
  competitorValues: Array<{ name: string; rank: number; value: string }>;
  aiFixGuide: string;
  aiWhyImportant: string;
}

export interface HistoryPoint {
  date: string;
  position: number;
  reviews: number;
  recent30d: number;
  velocity: number;
  reviewsWithPhotos: number;
  recentRating: number;
  rating: number;
  localGuide30d: number;
  ownerPhotos: number;
  posts30d: number;
}

export function hashSeed(input: string): number {
  let h = 2166136261;
  const s = (input || 'localboost').toLowerCase().trim();
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h >>> 0);
}

export function gridPointCount(rings: number): number {
  // Exact concentric square/hex-style count matching 2 rings = 25, 3 rings = 49, etc.
  return (rings * 2 + 1) * (rings * 2 + 1);
}

export function gridCreditCost(rings: number): number {
  if (rings <= 2) return 75;
  if (rings === 3) return 99;
  return 99 + (rings - 3) * 38;
}

export function buildInitialKeywords(baseKeyword: string): TrackedKeyword[] {
  const kw = baseKeyword?.trim() || 'plombier urgence';
  return [
    {
      id: 'kw-main',
      keyword: kw,
      rings: 3,
      spacingKm: 1.2,
      frequency: 'weekly',
      scanHour: '09:30',
      avgRank: 8.1,
      prevAvgRank: 5.4,
      scansCount: 104,
      lastScanLabel: 'il y a 17 h',
      nextScanLabel: 'dans 6 h 16 min',
      trend: [6.1, 5.8, 5.5, 5.4, 5.9, 6.8, 7.4, 8.1],
    },
    {
      id: 'kw-city',
      keyword: `${kw} centre-ville`,
      rings: 2,
      spacingKm: 0.3,
      frequency: 'paused',
      scanHour: 'Auto',
      avgRank: 1.0,
      prevAvgRank: 1.2,
      scansCount: 8,
      lastScanLabel: 'il y a 3 j',
      nextScanLabel: 'En pause',
      trend: [1.8, 1.5, 1.4, 1.2, 1.2, 1.1, 1.0, 1.0],
    },
    {
      id: 'kw-premium',
      keyword: `${kw} avis & devis`,
      rings: 2,
      spacingKm: 0.6,
      frequency: 'paused',
      scanHour: 'Auto',
      avgRank: null,
      prevAvgRank: null,
      scansCount: 0,
      lastScanLabel: 'Jamais scanné',
      nextScanLabel: 'En pause',
      trend: [],
    },
  ];
}

export function buildSuggestedKeywords(businessName: string, primaryKeyword: string): string[] {
  const base = primaryKeyword.trim() || 'service local';
  const short = businessName.split(' ')[0]?.toLowerCase() || 'local';
  return [
    `${base} urgence`,
    `${base} près de moi`,
    `${base} pas cher`,
    `meilleur ${base}`,
    `${base} devis gratuit`,
    `${base} 24h/24`,
    `entreprise ${base}`,
    `${base} ${short}`,
  ];
}

export function buildYouAndCompetitors(businessName: string, city: string, primaryKeyword: string): {
  you: CompetitorProfile;
  competitors: CompetitorProfile[];
} {
  const seed = hashSeed(`${businessName}|${city}|${primaryKeyword}`);
  const domain = businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'mon-entreprise';

  const you: CompetitorProfile = {
    id: 'you',
    name: businessName || 'Votre établissement',
    address: `412 Avenue Principale, ${city || 'Paris'}`,
    website: `http://www.${domain}.fr/`,
    phone: '+33 1 39 49 08 07',
    primaryCategory: 'Prestataire de services locaux',
    secondaryCategories: ['Dépannage à domicile', 'Service d’urgence'],
    services: [
      { group: 'SERVICES SUR PLACE', name: 'Intervention rapide' },
      { group: 'SERVICES SUR PLACE', name: 'Devis sur place' },
      { group: 'MAINTENANCE', name: 'Entretien annuel' },
      { group: 'MAINTENANCE', name: 'Diagnostic complet' },
    ],
    attributes: ['Cartes de crédit', 'Devis en ligne', 'Accessible en fauteuil roulant', 'Service en français'],
    avgRank: 8.1,
    rankDelta: -2.9,
    rating: 3.7,
    ratingDelta: 0,
    reviews: 3454 > 0 ? 128 + (seed % 45) : 128,
    reviewsDelta: 7,
    recent30d: 27,
    velocityPerDay: 0.9,
    photos: 15,
    photosDelta: 0,
    posts30d: 2,
    postsDelta: 0,
    postsPerWeek: 0.5,
    lastPostLabel: 'il y a 9 j',
    localGuide30d: 6,
    longReviews30d: 6,
    weeklyHours: 54,
    sparkline: [5.1, 4.7, 4.6, 5.2, 4.8, 4.5, 5.1, 7.4],
    rankSeries: [5.0, 4.8, 5.2, 5.6, 4.9, 5.1, 5.6, 8.1],
    isYou: true,
    events: [
      { id: 'ye1', date: '16 juil.', type: 'position', title: 'Position #5.1 → #7.4', delta: '-2.3', positive: false },
      { id: 'ye2', date: '16 juil.', type: 'reviews', title: 'Avis 154 → 155', delta: '+1', positive: true },
      { id: 'ye3', date: '15 juil.', type: 'position', title: 'Position #4.7 → #5.1', delta: '-0.4', positive: false },
      { id: 'ye4', date: '14 juil.', type: 'position', title: 'Position #4.6 → #4.7', delta: '-0.1', positive: false },
      { id: 'ye5', date: '14 juil.', type: 'reviews', title: 'Avis 153 → 154', delta: '+1', positive: true },
      { id: 'ye6', date: '13 juil.', type: 'position', title: 'Position #5.2 → #4.6', delta: '+0.6', positive: true },
      { id: 'ye7', date: '13 juil.', type: 'reviews', title: 'Avis 149 → 153', delta: '+4', positive: true },
      { id: 'ye8', date: '12 juil.', type: 'position', title: 'Position #4.8 → #5.2', delta: '-0.4', positive: false },
    ],
    weakPointsAgainstYou: [],
  };

  const competitors: CompetitorProfile[] = [
    {
      id: 'comp-1',
      name: 'Studio Central Pro',
      address: `28 Rue de la République, ${city || 'Paris'}`,
      website: 'https://www.studiocentral-pro.fr/',
      phone: '+33 1 42 55 18 90',
      primaryCategory: 'Expert services locaux certifié',
      secondaryCategories: ['Dépannage à domicile', 'Service d’urgence', 'Assistance 24h/24'],
      services: [
        { group: 'SERVICES SUR PLACE', name: 'Intervention rapide' },
        { group: 'SERVICES SUR PLACE', name: 'Devis sur place' },
        { group: 'SERVICES SUR PLACE', name: 'Garantie satisfaction' },
        { group: 'MAINTENANCE', name: 'Entretien annuel' },
        { group: 'MAINTENANCE', name: 'Diagnostic complet' },
        { group: 'OPTIONS PREMIUM', name: 'Intervention week-end' },
        { group: 'OPTIONS PREMIUM', name: 'Contrat pro multi-sites' },
      ],
      attributes: [
        'Cartes de crédit',
        'Cartes de débit',
        'Paiements mobiles NFC',
        'Parking gratuit',
        'Toilettes accessibles',
        'Devis en ligne',
        'Rendez-vous en ligne',
        'Service en français',
      ],
      avgRank: 1.9,
      rankDelta: 1.4,
      rating: 4.8,
      ratingDelta: 0.1,
      reviews: 312,
      reviewsDelta: 14,
      recent30d: 34,
      velocityPerDay: 1.2,
      photos: 58,
      photosDelta: 6,
      posts30d: 8,
      postsDelta: 2,
      postsPerWeek: 2.0,
      lastPostLabel: 'il y a 2 j',
      localGuide30d: 9,
      longReviews30d: 14,
      weeklyHours: 66,
      sparkline: [3.2, 2.9, 2.6, 2.4, 2.2, 2.1, 2.0, 1.9],
      rankSeries: [3.3, 3.0, 2.8, 2.5, 2.4, 2.1, 2.0, 1.9],
      isTopCompetitor: true,
      events: [
        { id: 'c1e1', date: '16 juil.', type: 'position', title: 'Position #3.3 → #1.9', delta: '+1.4', positive: true },
        { id: 'c1e2', date: '16 juil.', type: 'reviews', title: 'Avis 306 → 312', delta: '+6', positive: true },
        {
          id: 'c1e3',
          date: '14 juil.',
          type: 'services',
          title: 'Services modifiés',
          chips: [
            { label: 'Intervention week-end', kind: 'added' },
            { label: 'Garantie satisfaction', kind: 'added' },
            { label: 'Ancien forfait standard', kind: 'removed' },
          ],
        },
        {
          id: 'c1e4',
          date: '13 juil.',
          type: 'attributes',
          title: 'Attributs modifiés',
          chips: [
            { label: 'Paiements mobiles NFC', kind: 'added' },
            { label: 'Rendez-vous en ligne', kind: 'added' },
            { label: 'Parking gratuit', kind: 'added' },
          ],
        },
        { id: 'c1e5', date: '12 juil.', type: 'posts', title: '2 Google Posts publiés', delta: '+2', positive: true },
      ],
      weakPointsAgainstYou: [
        'Avis 312 vs vous ' + you.reviews,
        'Vélocité avis 1.2/j vs vous 0.9/j',
        '3 service(s) que vous n’avez pas',
        'Site en HTTPS avec lien de réservation direct',
      ],
    },
    {
      id: 'comp-2',
      name: 'Maison Excellence',
      address: `91 Boulevard Saint-Michel, ${city || 'Paris'}`,
      website: 'https://www.maison-excellence.fr/services',
      phone: '+33 1 43 21 09 44',
      primaryCategory: 'Prestataire de services locaux',
      secondaryCategories: ['Dépannage à domicile', 'Installation neuve'],
      services: [
        { group: 'SERVICES SUR PLACE', name: 'Intervention rapide' },
        { group: 'SERVICES SUR PLACE', name: 'Devis sur place' },
        { group: 'MAINTENANCE', name: 'Contrat pro multi-sites' },
        { group: 'MAINTENANCE', name: 'Diagnostic complet' },
      ],
      attributes: [
        'Cartes de crédit',
        'Paiements mobiles NFC',
        'Adapté aux familles',
        'Convient aux enfants',
        'Toilettes',
      ],
      avgRank: 5.6,
      rankDelta: -1.5,
      rating: 3.9,
      ratingDelta: 0,
      reviews: 248,
      reviewsDelta: 8,
      recent30d: 19,
      velocityPerDay: 0.7,
      photos: 32,
      photosDelta: 3,
      posts30d: 4,
      postsDelta: 1,
      postsPerWeek: 1.0,
      lastPostLabel: 'il y a 5 j',
      localGuide30d: 5,
      longReviews30d: 8,
      weeklyHours: 58,
      sparkline: [4.2, 4.1, 4.5, 4.7, 4.3, 4.5, 5.1, 5.6],
      rankSeries: [9.0, 9.2, 9.0, 9.8, 9.1, 9.4, 9.7, 6.9],
      events: [
        { id: 'c2e1', date: '16 juil.', type: 'position', title: 'Position #4.5 → #5.6', delta: '-1.1', positive: false },
        { id: 'c2e2', date: '16 juil.', type: 'reviews', title: 'Avis 246 → 248', delta: '+2', positive: true },
        {
          id: 'c2e3',
          date: '14 juil.',
          type: 'services',
          title: 'Services modifiés',
          chips: [
            { label: 'Services sur place', kind: 'added' },
            { label: 'Entrée accessible en fauteuil roulant', kind: 'removed' },
            { label: 'Parking accessible en fauteuil roulant', kind: 'removed' },
          ],
        },
        {
          id: 'c2e4',
          date: '14 juil.',
          type: 'attributes',
          title: 'Attributs modifiés',
          chips: [
            { label: 'Adapté aux familles', kind: 'added' },
            { label: 'Cartes de crédit', kind: 'added' },
            { label: 'Cartes de débit', kind: 'added' },
            { label: 'Paiements mobiles NFC', kind: 'added' },
            { label: 'Toilettes', kind: 'added' },
          ],
        },
        { id: 'c2e5', date: '13 juil.', type: 'position', title: 'Position #4.7 → #4.2', delta: '+0.5', positive: true },
      ],
      weakPointsAgainstYou: [
        'Avis 248 vs vous ' + you.reviews,
        '1 service(s) que vous n’avez pas',
      ],
    },
    {
      id: 'comp-3',
      name: 'Atelier du Parc',
      address: `14 Place des Fêtes, ${city || 'Paris'}`,
      website: 'https://atelier-du-parc.fr/',
      phone: '+33 1 40 12 77 31',
      primaryCategory: 'Prestataire de services locaux',
      secondaryCategories: ['Service d’urgence', 'Conseil technique'],
      services: [
        { group: 'SERVICES SUR PLACE', name: 'Intervention rapide' },
        { group: 'SERVICES SUR PLACE', name: 'Devis sur place' },
        { group: 'OPTIONS PREMIUM', name: 'Intervention week-end' },
        { group: 'OPTIONS PREMIUM', name: 'Service express 2h' },
      ],
      attributes: [
        'Cartes de crédit',
        'Cartes de débit',
        'Paiements mobiles NFC',
        'Parking payant dans la rue',
        'Sièges en gradins',
        'Toilettes',
      ],
      avgRank: 6.9,
      rankDelta: 2.2,
      rating: 4.1,
      ratingDelta: 0.1,
      reviews: 184,
      reviewsDelta: 11,
      recent30d: 21,
      velocityPerDay: 0.8,
      photos: 24,
      photosDelta: 4,
      posts30d: 3,
      postsDelta: 0,
      postsPerWeek: 0.8,
      lastPostLabel: 'il y a 7 j',
      localGuide30d: 4,
      longReviews30d: 7,
      weeklyHours: 60,
      sparkline: [9.8, 9.4, 9.1, 10.1, 9.4, 9.8, 8.2, 6.9],
      rankSeries: [9.8, 9.4, 9.1, 9.9, 9.4, 9.1, 8.1, 6.9],
      events: [
        { id: 'c3e1', date: '16 juil.', type: 'position', title: 'Position #9.8 → #6.9', delta: '+2.9', positive: true },
        { id: 'c3e2', date: '15 juil.', type: 'position', title: 'Position #9.4 → #9.8', delta: '-0.4', positive: false },
        { id: 'c3e3', date: '13 juil.', type: 'reviews', title: 'Avis 183 → 184', delta: '+1', positive: true },
        {
          id: 'c3e4',
          date: '13 juil.',
          type: 'attributes',
          title: 'Attributs modifiés',
          chips: [
            { label: 'Cartes de crédit', kind: 'added' },
            { label: 'Cartes de débit', kind: 'added' },
            { label: 'Paiements mobiles NFC', kind: 'added' },
            { label: 'Parking payant dans la rue', kind: 'added' },
            { label: 'Toilettes', kind: 'added' },
          ],
        },
        {
          id: 'c3e5',
          date: '12 juil.',
          type: 'attributes',
          title: 'Attributs modifiés',
          chips: [
            { label: 'Sièges en gradins', kind: 'removed' },
            { label: 'Toilettes', kind: 'removed' },
          ],
        },
      ],
      weakPointsAgainstYou: [
        '4 service(s) que vous n’avez pas',
      ],
    },
    {
      id: 'comp-4',
      name: 'Horizon Services Plus',
      address: `63 Avenue Jean Jaurès, ${city || 'Paris'}`,
      website: 'https://horizon-services-plus.fr/',
      phone: '+33 1 48 99 22 04',
      primaryCategory: 'Prestataire de services locaux',
      secondaryCategories: ['Dépannage à domicile'],
      services: [
        { group: 'SERVICES SUR PLACE', name: 'Intervention rapide' },
        { group: 'MAINTENANCE', name: 'Diagnostic complet' },
      ],
      attributes: ['Cartes de crédit', 'Toilettes', 'Rendez-vous en ligne'],
      avgRank: 8.7,
      rankDelta: -0.6,
      rating: 4.3,
      ratingDelta: 0,
      reviews: 112,
      reviewsDelta: 5,
      recent30d: 12,
      velocityPerDay: 0.4,
      photos: 19,
      photosDelta: 1,
      posts30d: 1,
      postsDelta: 0,
      postsPerWeek: 0.3,
      lastPostLabel: 'il y a 18 j',
      localGuide30d: 3,
      longReviews30d: 4,
      weeklyHours: 45,
      sparkline: [8.0, 8.1, 8.3, 8.4, 8.2, 8.5, 8.6, 8.7],
      rankSeries: [8.1, 8.3, 8.2, 8.5, 8.7, 8.6, 8.8, 8.7],
      events: [
        { id: 'c4e1', date: '15 juil.', type: 'position', title: 'Position #8.1 → #8.7', delta: '-0.6', positive: false },
        { id: 'c4e2', date: '14 juil.', type: 'reviews', title: 'Avis 107 → 112', delta: '+5', positive: true },
        { id: 'c4e3', date: '12 juil.', type: 'photos', title: '1 photo ajoutée', delta: '+1', positive: true },
      ],
      weakPointsAgainstYou: [
        'Note 4.3★ vs vous 3.7★',
      ],
    },
    {
      id: 'comp-5',
      name: 'Clean & Care Direct',
      address: `120 Rue de la Gare, ${city || 'Paris'}`,
      website: 'http://www.cleancare-direct.fr/',
      phone: '+33 1 44 10 35 66',
      primaryCategory: 'Expert services locaux certifié',
      secondaryCategories: ['Service d’urgence', 'Assistance 24h/24'],
      services: [
        { group: 'SERVICES SUR PLACE', name: 'Intervention rapide' },
        { group: 'SERVICES SUR PLACE', name: 'Garantie satisfaction' },
        { group: 'MAINTENANCE', name: 'Entretien annuel' },
      ],
      attributes: ['Cartes de crédit', 'Service en français', 'Parking gratuit'],
      avgRank: 11.4,
      rankDelta: 0.9,
      rating: 4.0,
      ratingDelta: 0,
      reviews: 89,
      reviewsDelta: 3,
      recent30d: 9,
      velocityPerDay: 0.3,
      photos: 11,
      photosDelta: 0,
      posts30d: 0,
      postsDelta: 0,
      postsPerWeek: 0,
      lastPostLabel: 'Aucun',
      localGuide30d: 2,
      longReviews30d: 2,
      weeklyHours: 40,
      sparkline: [12.3, 12.1, 11.9, 11.8, 11.7, 11.5, 11.5, 11.4],
      rankSeries: [12.5, 12.2, 12.0, 11.8, 11.7, 11.6, 11.5, 11.4],
      events: [
        { id: 'c5e1', date: '15 juil.', type: 'reviews', title: 'Avis 86 → 89', delta: '+3', positive: true },
        { id: 'c5e2', date: '13 juil.', type: 'position', title: 'Position #12.3 → #11.4', delta: '+0.9', positive: true },
      ],
      weakPointsAgainstYou: [
        '1 service(s) que vous n’avez pas',
      ],
    },
  ];

  return { you, competitors };
}

export function buildAuditFactors(businessName: string, primaryKeyword: string): AuditFactor[] {
  const domain = businessName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'mon-entreprise';
  const kw = primaryKeyword || 'services locaux';
  return [
    {
      id: 54,
      category: 'web',
      title: { fr: 'Site web HTTPS', en: 'HTTPS Website', es: 'Sitio web HTTPS' },
      description: {
        fr: 'Un site web sécurisé (dont l’adresse commence par « https:// ») est un signal de confiance de base pour Google et vos clients. Les sites non sécurisés peuvent être signalés par les navigateurs.',
        en: 'A secure website using https:// is a core trust signal for Google and visitors.',
        es: 'Un sitio seguro con https:// es una señal de confianza clave para Google.',
      },
      status: 'fail',
      weight: 94,
      source: 'Auto',
      difficulty: 'Facile',
      yourScore: 0,
      competitorAvgScore: 80,
      yourValue: `http://www.${domain}.fr/`,
      targetValue: `https://www.${domain}.fr/`,
      mostCommonValue: 'https:// (4/5 concurrents)',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: 'https://www.studiocentral-pro.fr/' },
        { name: 'Maison Excellence', rank: 5.6, value: 'https://www.maison-excellence.fr/services' },
        { name: 'Atelier du Parc', rank: 6.9, value: 'https://atelier-du-parc.fr/' },
        { name: 'Horizon Services Plus', rank: 8.7, value: 'https://horizon-services-plus.fr/' },
        { name: 'Clean & Care Direct', rank: 11.4, value: '—' },
      ],
      aiFixGuide:
        'Activez le certificat SSL gratuit (Let’s Encrypt) chez votre hébergeur, forcez la redirection 301 de HTTP vers HTTPS, puis mettez à jour l’URL de votre fiche Google Business Profile.',
      aiWhyImportant:
        '4 de vos 5 principaux concurrents utilisent HTTPS. Sans cadenas sécurisé, Chrome affiche « Non sécurisé » et fait chuter votre taux de clic local.',
    },
    {
      id: 12,
      category: 'avis',
      title: { fr: 'Nombre d’avis Local Guide', en: 'Local Guide Reviews Count', es: 'Reseñas de Local Guides' },
      description: {
        fr: 'Les avis laissés par des membres Local Guide pèsent plus lourd dans la crédibilité perçue par Google Maps.',
        en: 'Reviews from Google Local Guides carry strong local trust signals.',
        es: 'Las reseñas de Local Guides refuerzan la confianza local.',
      },
      status: 'fail',
      weight: 82,
      source: 'Auto',
      difficulty: 'Difficile',
      yourScore: 0,
      competitorAvgScore: 28,
      yourValue: '0 avis Local Guide',
      targetValue: '≥ 5 avis (top 5 concurrents)',
      mostCommonValue: '4 avis Local Guide',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: '9 avis' },
        { name: 'Maison Excellence', rank: 5.6, value: '5 avis' },
        { name: 'Atelier du Parc', rank: 6.9, value: '4 avis' },
        { name: 'Horizon Services Plus', rank: 8.7, value: '3 avis' },
        { name: 'Clean & Care Direct', rank: 11.4, value: '2 avis' },
      ],
      aiFixGuide:
        'Sollicitez vos clients les plus actifs sur Google après chaque prestation via QR Code ou SMS post-intervention. Ne demandez jamais explicitement un statut Local Guide.',
      aiWhyImportant:
        'Les avis détaillés issus de profils locaux vérifiés déclenchent plus facilement les badges de pertinence sur Google Maps.',
    },
    {
      id: 21,
      category: 'profil',
      title: { fr: 'Attributs participatifs', en: 'Contributory Attributes', es: 'Atributos participativos' },
      description: {
        fr: 'Des attributs d’accessibilité, paiement et services complets améliorent le filtrage vocal et mobile.',
        en: 'Complete attributes improve filtering on Google Maps and mobile search.',
        es: 'Los atributos completos mejoran el filtrado local.',
      },
      status: 'fail',
      weight: 79,
      source: 'Auto',
      difficulty: 'Difficile',
      yourScore: 0,
      competitorAvgScore: 20,
      yourValue: '0 attributs contributifs',
      targetValue: '≥ 3 attributs (top 5 concurrents)',
      mostCommonValue: 'Paiements NFC, Parking',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: '8 attributs' },
        { name: 'Maison Excellence', rank: 5.6, value: '5 attributs' },
        { name: 'Atelier du Parc', rank: 6.9, value: '6 attributs' },
        { name: 'Horizon Services Plus', rank: 8.7, value: '3 attributs' },
        { name: 'Clean & Care Direct', rank: 11.4, value: '3 attributs' },
      ],
      aiFixGuide:
        'Ouvrez votre fiche GBP → Éditer la fiche → Plus, et cochez tous les attributs réellement proposés (paiements, accessibilité, rendez-vous en ligne).',
      aiWhyImportant:
        'Les concurrents mettent à jour ces attributs chaque semaine pour apparaître sur les recherches filtrées (« paiement NFC », « ouvert le week-end »).',
    },
    {
      id: 37,
      category: 'web',
      title: { fr: 'NAP dans le Schema / JSON-LD', en: 'NAP in Schema JSON-LD', es: 'NAP en Schema JSON-LD' },
      description: {
        fr: 'Les données structurées LocalBusiness doivent refléter exactement le nom, l’adresse et le téléphone de votre fiche Google.',
        en: 'Structured LocalBusiness JSON-LD must match your Google Business Profile NAP exactly.',
        es: 'Los datos estructurados deben coincidir con tu ficha de Google.',
      },
      status: 'fail',
      weight: 73,
      source: 'IA',
      difficulty: 'Facile',
      yourScore: 0,
      competitorAvgScore: 40,
      yourValue: 'Aucun JSON-LD trouvé',
      targetValue: '3/3 champs NAP correspondants',
      mostCommonValue: 'LocalBusiness JSON-LD',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: '3/3 champs' },
        { name: 'Maison Excellence', rank: 5.6, value: '3/3 champs' },
        { name: 'Atelier du Parc', rank: 6.9, value: '2/3 champs' },
        { name: 'Horizon Services Plus', rank: 8.7, value: 'Aucun' },
        { name: 'Clean & Care Direct', rank: 11.4, value: 'Aucun' },
      ],
      aiFixGuide:
        'Copiez le bloc JSON-LD LocalBusiness généré dans l’onglet « Schema & Widget » de LocalBoost et collez-le dans la balise <head> de votre page d’accueil.',
      aiWhyImportant:
        'Aide Google et les moteurs IA (ChatGPT, Gemini, Perplexity) à confirmer vos coordonnées exactes sans ambiguïté.',
    },
    {
      id: 41,
      category: 'profil',
      title: { fr: 'Mots-clés dans les descriptions de services', en: 'Keywords in Service Descriptions', es: 'Palabras clave en servicios' },
      description: {
        fr: 'Chaque service listé sur votre fiche GBP doit inclure une courte description claire intégrant vos mots-clés locaux.',
        en: 'Each listed service should contain a clear description with local keywords.',
        es: 'Cada servicio debe incluir una descripción con palabras clave locales.',
      },
      status: 'fail',
      weight: 69,
      source: 'IA',
      difficulty: 'Facile',
      yourScore: 0,
      competitorAvgScore: 40,
      yourValue: '0 descriptions mentionnent le mot-clé',
      targetValue: '≥ 3 descriptions optimisées',
      mostCommonValue: '3 à 5 services détaillés',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: '6 services' },
        { name: 'Maison Excellence', rank: 5.6, value: '4 services' },
        { name: 'Atelier du Parc', rank: 6.9, value: '3 services' },
        { name: 'Horizon Services Plus', rank: 8.7, value: '2 services' },
        { name: 'Clean & Care Direct', rank: 11.4, value: '0 service' },
      ],
      aiFixGuide: `Rédigez une phrase naturelle de 150 à 250 caractères pour chaque service incluant « ${kw} » et votre ville principale.`,
      aiWhyImportant:
        'Google utilise directement les descriptions de services pour associer votre fiche aux requêtes précises des clients.',
    },
    {
      id: 45,
      category: 'web',
      title: { fr: 'Carte Google intégrée', en: 'Embedded Google Map', es: 'Mapa de Google incrustado' },
      description: {
        fr: 'Intégrer votre fiche Google Maps sur votre page Contact confirme votre ancrage géographique.',
        en: 'Embedding your Google Map pin reinforces local relevance.',
        es: 'Incrustar el mapa refuerza tu relevancia local.',
      },
      status: 'fail',
      weight: 69,
      source: 'Auto',
      difficulty: 'Facile',
      yourScore: 0,
      competitorAvgScore: 20,
      yourValue: 'Aucune carte Google trouvée',
      targetValue: 'Iframe Google Maps intégrée',
      mostCommonValue: 'Iframe présente',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: 'Présente' },
        { name: 'Maison Excellence', rank: 5.6, value: 'Absente' },
        { name: 'Atelier du Parc', rank: 6.9, value: 'Absente' },
        { name: 'Horizon Services Plus', rank: 8.7, value: 'Absente' },
        { name: 'Clean & Care Direct', rank: 11.4, value: 'Absente' },
      ],
      aiFixGuide:
        'Allez sur votre fiche Google Maps → Partager → Intégrer une carte → copiez l’iframe dans votre page Contact ou votre pied de page.',
      aiWhyImportant: 'Un gain rapide de pertinence géographique et d’ergonomie pour vos visiteurs mobiles.',
    },
    {
      id: 48,
      category: 'web',
      title: { fr: 'FAQ sur la page d’accueil', en: 'Homepage FAQ Section', es: 'Sección FAQ en portada' },
      description: {
        fr: 'Une section FAQ balisée FAQPage répond directement aux questions locales et alimente les réponses IA.',
        en: 'A structured FAQ section answers local intent queries and boosts AI citations.',
        es: 'Una sección FAQ responde dudas locales y mejora citas IA.',
      },
      status: 'fail',
      weight: 65,
      source: 'IA',
      difficulty: 'Facile',
      yourScore: 0,
      competitorAvgScore: 20,
      yourValue: 'Aucune section FAQ trouvée',
      targetValue: 'Section FAQ ou schéma FAQPage',
      mostCommonValue: '4–6 questions fréquentes',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: '6 questions' },
        { name: 'Maison Excellence', rank: 5.6, value: '0' },
        { name: 'Atelier du Parc', rank: 6.9, value: '0' },
        { name: 'Horizon Services Plus', rank: 8.7, value: '0' },
        { name: 'Clean & Care Direct', rank: 11.4, value: '0' },
      ],
      aiFixGuide:
        'Ajoutez 5 questions sur vos tarifs, délais d’intervention, zones couvertes et garanties en bas de page d’accueil.',
      aiWhyImportant: 'C’est l’un des signaux les plus simples pour apparaître sur les réponses IA et les résultats enrichis.',
    },
    {
      id: 50,
      category: 'profil',
      title: { fr: 'URL de prise de rendez-vous', en: 'Booking Link URL', es: 'Enlace de reservas' },
      description: {
        fr: 'Renseigner un lien direct vers la prise de devis ou de rendez-vous augmente fortement la conversion mobile.',
        en: 'Adding a direct booking or quote link improves mobile conversions.',
        es: 'Un enlace de reservas mejora las conversiones móviles.',
      },
      status: 'fail',
      weight: 56,
      source: 'Auto',
      difficulty: 'Facile',
      yourScore: 0,
      competitorAvgScore: 40,
      yourValue: 'aucun',
      targetValue: 'Lien de réservation précisé',
      mostCommonValue: '/devis ou /rdv',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: 'https://.../rdv' },
        { name: 'Maison Excellence', rank: 5.6, value: 'https://.../devis' },
        { name: 'Atelier du Parc', rank: 6.9, value: 'aucun' },
        { name: 'Horizon Services Plus', rank: 8.7, value: 'aucun' },
        { name: 'Clean & Care Direct', rank: 11.4, value: 'aucun' },
      ],
      aiFixGuide: 'Ajoutez votre lien de réservation / devis dans l’onglet « Réservation » de votre fiche Google Business Profile.',
      aiWhyImportant: 'Transforme les vues Google Maps en appels ou demandes qualifiées sans étape superflue.',
    },
    {
      id: 52,
      category: 'profil',
      title: { fr: 'Fréquence des posts Google', en: 'Google Posts Frequency', es: 'Frecuencia de Google Posts' },
      description: {
        fr: 'Publier régulièrement sur Google montre que votre établissement est actif et dynamique.',
        en: 'Consistent Google Posts show active business management.',
        es: 'Publicar regularmente demuestra actividad comercial.',
      },
      status: 'fail',
      weight: 56,
      source: 'Auto',
      difficulty: 'Facile',
      yourScore: 0,
      competitorAvgScore: 20,
      yourValue: '0.0 posts / semaine',
      targetValue: '≥ 1 à 3 posts / semaine',
      mostCommonValue: '1 post / semaine',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: '2.0/sem.' },
        { name: 'Maison Excellence', rank: 5.6, value: '1.0/sem.' },
        { name: 'Atelier du Parc', rank: 6.9, value: '0.8/sem.' },
        { name: 'Horizon Services Plus', rank: 8.7, value: '0.3/sem.' },
        { name: 'Clean & Care Direct', rank: 11.4, value: '0.0/sem.' },
      ],
      aiFixGuide: 'Planifiez 3 posts par semaine (Actualité, Offre, Avant/Après) avec une photo nette et un bouton d’action.',
      aiWhyImportant: 'Les fiches actives captent davantage de clics sur le Pack Local et rassurent les prospects.',
    },
    {
      id: 6,
      category: 'profil',
      title: { fr: 'Catégorie principale GBP', en: 'GBP Primary Category', es: 'Categoría principal GBP' },
      description: {
        fr: 'La catégorie principale est le facteur #1 d’adéquation sémantique sur Google Maps.',
        en: 'Primary category is the single strongest relevance factor on Google Maps.',
        es: 'La categoría principal es el factor más determinante en Maps.',
      },
      status: 'warn',
      weight: 227,
      source: 'Auto',
      difficulty: 'Facile',
      yourScore: 60,
      competitorAvgScore: 76,
      yourValue: 'Prestataire de services locaux',
      targetValue: 'Expert services locaux certifié',
      mostCommonValue: 'Expert services locaux certifié',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: 'Expert services locaux certifié' },
        { name: 'Maison Excellence', rank: 5.6, value: 'Prestataire de services locaux' },
        { name: 'Atelier du Parc', rank: 6.9, value: 'Prestataire de services locaux' },
        { name: 'Horizon Services Plus', rank: 8.7, value: 'Prestataire de services locaux' },
        { name: 'Clean & Care Direct', rank: 11.4, value: 'Expert services locaux certifié' },
      ],
      aiFixGuide: 'Alignez votre catégorie principale sur le métier exact recherché par vos meilleurs clients (ex. celle du #1 local).',
      aiWhyImportant: 'Un changement de catégorie principale mal ciblée peut vous faire perdre ou gagner 5 positions en quelques jours.',
    },
    {
      id: 9,
      category: 'avis',
      title: { fr: 'Notes élevées', en: 'High Average Rating', es: 'Valoración media alta' },
      description: {
        fr: 'Une note supérieure à 4.5★ maximise le taux de clic et la visibilité dans le top 3 local.',
        en: 'A rating above 4.5★ maximizes click-through rate and local pack strength.',
        es: 'Una media superior a 4.5★ maximiza clics y visibilidad.',
      },
      status: 'warn',
      weight: 181,
      source: 'Auto',
      difficulty: 'Difficile',
      yourScore: 40,
      competitorAvgScore: 52,
      yourValue: '3.7★',
      targetValue: '≥ 4.5★',
      mostCommonValue: '4.1★',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: '4.8★' },
        { name: 'Maison Excellence', rank: 5.6, value: '3.9★' },
        { name: 'Atelier du Parc', rank: 6.9, value: '4.1★' },
        { name: 'Horizon Services Plus', rank: 8.7, value: '4.3★' },
        { name: 'Clean & Care Direct', rank: 11.4, value: '4.0★' },
      ],
      aiFixGuide: 'Activez les demandes d’avis automatiques après chaque client satisfait et répondez avec empathie à tout avis inférieur à 4★.',
      aiWhyImportant: 'La note influence directement la décision de clic avant même que le client n’ouvre votre fiche.',
    },
    {
      id: 14,
      category: 'profil',
      title: { fr: 'Complétude du profil', en: 'Profile Completeness', es: 'Perfil completo' },
      description: {
        fr: 'Plus votre fiche GBP est complète (description, horaires, services, photos, liens), mieux elle convertit.',
        en: 'Complete GBP profiles earn stronger engagement and rankings.',
        es: 'Un perfil completo genera mayor interacción y posicionamiento.',
      },
      status: 'warn',
      weight: 147,
      source: 'Auto',
      difficulty: 'Facile',
      yourScore: 70,
      competitorAvgScore: 62,
      yourValue: '7 / 10',
      targetValue: '≥ 9 / 10',
      mostCommonValue: '7 / 10',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: '10 / 10' },
        { name: 'Maison Excellence', rank: 5.6, value: '8 / 10' },
        { name: 'Atelier du Parc', rank: 6.9, value: '7 / 10' },
        { name: 'Horizon Services Plus', rank: 8.7, value: '6 / 10' },
        { name: 'Clean & Care Direct', rank: 11.4, value: '5 / 10' },
      ],
      aiFixGuide: 'Complétez les champs manquants : date d’ouverture, lien de réservation, attributs et photos récentes.',
      aiWhyImportant: 'Atteindre 10/10 place votre fiche devant 80 % de vos concurrents locaux.',
    },
    {
      id: 18,
      category: 'web',
      title: { fr: 'Site web mobile-friendly', en: 'Mobile-friendly Website', es: 'Sitio optimizado móvil' },
      description: {
        fr: 'Plus de 75 % des clics Google Maps se font sur smartphone ; un bon score mobile est décisif.',
        en: 'Most Google Maps clicks happen on mobile devices.',
        es: 'La mayoría de clics en Maps ocurren en móviles.',
      },
      status: 'warn',
      weight: 101,
      source: 'Google',
      difficulty: 'Moyen',
      yourScore: 71,
      competitorAvgScore: 40,
      yourValue: '71 / 100',
      targetValue: 'Score mobile ≥ 90',
      mostCommonValue: '68 / 100',
      competitorValues: [
        { name: 'Studio Central Pro', rank: 1.9, value: '91 / 100' },
        { name: 'Maison Excellence', rank: 5.6, value: '68 / 100' },
        { name: 'Atelier du Parc', rank: 6.9, value: '64 / 100' },
        { name: 'Horizon Services Plus', rank: 8.7, value: '52 / 100' },
        { name: 'Clean & Care Direct', rank: 11.4, value: '48 / 100' },
      ],
      aiFixGuide: 'Compressez vos images en WebP, réduisez les scripts tiers et assurez des boutons tactiles larges au-dessus de la ligne de flottaison.',
      aiWhyImportant: 'Un chargement mobile lent fait perdre jusqu’à 40 % de demandes de devis.',
    },
    {
      id: 2,
      category: 'profil',
      title: { fr: 'Adresse visible sur la fiche', en: 'Visible Street Address', es: 'Dirección visible' },
      description: { fr: 'Adresse physique vérifiée et visible publiquement.', en: 'Verified physical address.', es: 'Dirección física verificada.' },
      status: 'pass',
      weight: 176,
      source: 'Auto',
      difficulty: 'Facile',
      yourScore: 100,
      competitorAvgScore: 80,
      yourValue: 'Adresse physique visible',
      targetValue: 'Adresse physique visible',
      mostCommonValue: 'Visible',
      competitorValues: [],
      aiFixGuide: 'Aucune action requise.',
      aiWhyImportant: 'Renforce la proximité géographique sur le centre de votre zone.',
    },
    {
      id: 3,
      category: 'profil',
      title: { fr: 'Catégories secondaires', en: 'Secondary Categories', es: 'Categorías secundarias' },
      description: { fr: 'Des catégories secondaires pertinentes élargissent votre portée sémantique.', en: 'Relevant secondary categories expand keyword coverage.', es: 'Amplían tu cobertura de búsqueda.' },
      status: 'pass',
      weight: 173,
      source: 'Auto',
      difficulty: 'Facile',
      yourScore: 100,
      competitorAvgScore: 60,
      yourValue: '2 catégories secondaires',
      targetValue: '≥ 1 (top 5 concurrents)',
      mostCommonValue: '2 catégories',
      competitorValues: [],
      aiFixGuide: 'Aucune action requise.',
      aiWhyImportant: 'Déjà bien configuré.',
    },
    {
      id: 5,
      category: 'profil',
      title: { fr: 'Placement du repère sur la carte', en: 'Map Pin Placement', es: 'Ubicación del pin' },
      description: { fr: 'Le repère GPS correspond précisément à l’entrée de votre local.', en: 'Exact GPS pin location.', es: 'Pin GPS exacto.' },
      status: 'pass',
      weight: 165,
      source: 'Auto',
      difficulty: 'Moyen',
      yourScore: 100,
      competitorAvgScore: 68,
      yourValue: 'Repère à 2 m',
      targetValue: '≤ 19 m',
      mostCommonValue: '12 m',
      competitorValues: [],
      aiFixGuide: 'Aucune action requise.',
      aiWhyImportant: 'Déjà optimal.',
    },
    {
      id: 7,
      category: 'web',
      title: { fr: 'NAP HTML correspondant à la GBP', en: 'HTML NAP Matching GBP', es: 'NAP HTML consistente' },
      description: { fr: 'Le nom, l’adresse et le téléphone affichés sur votre site correspondent à votre fiche Google.', en: 'Website NAP matches GBP.', es: 'El NAP web coincide con GBP.' },
      status: 'pass',
      weight: 153,
      source: 'IA',
      difficulty: 'Facile',
      yourScore: 100,
      competitorAvgScore: 40,
      yourValue: '3/3 champs NAP trouvés',
      targetValue: '3/3 champs NAP',
      mostCommonValue: '3/3 champs',
      competitorValues: [],
      aiFixGuide: 'Aucune action requise.',
      aiWhyImportant: 'Signal de confiance validé.',
    },
    {
      id: 11,
      category: 'profil',
      title: { fr: 'Horaires correctement renseignés', en: 'Business Hours Configured', es: 'Horarios configurados' },
      description: { fr: '7 jours sur 7 configurés avec horaires clairs.', en: 'All 7 days properly set.', es: '7/7 días configurados.' },
      status: 'pass',
      weight: 134,
      source: 'Auto',
      difficulty: 'Facile',
      yourScore: 100,
      competitorAvgScore: 80,
      yourValue: '7 / 7 jours configurés',
      targetValue: '7 / 7 jours',
      mostCommonValue: '7 / 7 jours',
      competitorValues: [],
      aiFixGuide: 'Aucune action requise.',
      aiWhyImportant: 'Évite les appels manqués et améliore la pertinence « ouvert maintenant ».',
    },
    {
      id: 19,
      category: 'web',
      title: { fr: 'Indicatif téléphonique local', en: 'Local Phone Area Code', es: 'Prefijo telefónico local' },
      description: { fr: 'Votre numéro utilise un indicatif local cohérent avec votre ville.', en: 'Matches local area code.', es: 'Coincide con el prefijo local.' },
      status: 'pass',
      weight: 76,
      source: 'Auto',
      difficulty: 'Moyen',
      yourScore: 100,
      competitorAvgScore: 10,
      yourValue: '+33 1 39 49 08 07 (local)',
      targetValue: 'Indicatif fixe local',
      mostCommonValue: 'Fixe local',
      competitorValues: [],
      aiFixGuide: 'Aucune action requise.',
      aiWhyImportant: 'Signal local positif.',
    },
  ];
}

export function buildHistorySeries(): HistoryPoint[] {
  const dates = [
    '23 févr.',
    '10 mars',
    '24 mars',
    '12 avr.',
    '28 avr.',
    '14 mai',
    '29 mai',
    '12 juin',
    '26 juin',
    '1 juil.',
    '9 juil.',
    '16 juil.',
  ];
  return [
    { date: dates[0], position: 11.4, reviews: 118, recent30d: 14, velocity: 0.45, reviewsWithPhotos: 1, recentRating: 2.9, rating: 3.7, localGuide30d: 11, ownerPhotos: 6, posts30d: 0 },
    { date: dates[1], position: 10.6, reviews: 120, recent30d: 12, velocity: 0.4, reviewsWithPhotos: 1, recentRating: 3.1, rating: 3.7, localGuide30d: 10, ownerPhotos: 7, posts30d: 1 },
    { date: dates[2], position: 6.1, reviews: 124, recent30d: 15, velocity: 0.5, reviewsWithPhotos: 1, recentRating: 2.8, rating: 3.7, localGuide30d: 9, ownerPhotos: 8, posts30d: 1 },
    { date: dates[3], position: 6.0, reviews: 128, recent30d: 14, velocity: 0.46, reviewsWithPhotos: 1, recentRating: 3.2, rating: 3.7, localGuide30d: 10, ownerPhotos: 9, posts30d: 2 },
    { date: dates[4], position: 5.9, reviews: 132, recent30d: 22, velocity: 0.72, reviewsWithPhotos: 5, recentRating: 2.7, rating: 3.7, localGuide30d: 9, ownerPhotos: 10, posts30d: 2 },
    { date: dates[5], position: 5.8, reviews: 136, recent30d: 20, velocity: 0.66, reviewsWithPhotos: 5, recentRating: 2.8, rating: 3.7, localGuide30d: 8, ownerPhotos: 11, posts30d: 2 },
    { date: dates[6], position: 5.7, reviews: 141, recent30d: 18, velocity: 0.6, reviewsWithPhotos: 4, recentRating: 3.1, rating: 3.7, localGuide30d: 7, ownerPhotos: 12, posts30d: 1 },
    { date: dates[7], position: 5.5, reviews: 144, recent30d: 16, velocity: 0.52, reviewsWithPhotos: 2, recentRating: 3.4, rating: 3.7, localGuide30d: 11, ownerPhotos: 13, posts30d: 1 },
    { date: dates[8], position: 5.6, reviews: 147, recent30d: 20, velocity: 0.68, reviewsWithPhotos: 1, recentRating: 3.6, rating: 3.7, localGuide30d: 8, ownerPhotos: 14, posts30d: 2 },
    { date: dates[9], position: 5.4, reviews: 150, recent30d: 24, velocity: 0.8, reviewsWithPhotos: 1, recentRating: 3.0, rating: 3.7, localGuide30d: 6, ownerPhotos: 14, posts30d: 2 },
    { date: dates[10], position: 6.2, reviews: 153, recent30d: 26, velocity: 0.86, reviewsWithPhotos: 2, recentRating: 2.9, rating: 3.7, localGuide30d: 6, ownerPhotos: 15, posts30d: 2 },
    { date: dates[11], position: 8.1, reviews: 155, recent30d: 27, velocity: 0.9, reviewsWithPhotos: 1, recentRating: 3.1, rating: 3.7, localGuide30d: 6, ownerPhotos: 15, posts30d: 2 },
  ];
}
