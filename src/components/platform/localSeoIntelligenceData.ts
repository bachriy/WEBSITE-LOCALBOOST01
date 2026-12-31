import { buildAll81AuditFactors, type AuditSectionId } from './localSeo81Factors';
export { AUDIT_SECTIONS, type AuditSectionId } from './localSeo81Factors';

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
  section?: AuditSectionId;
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
  howTo?: string[];
  objective?: string;
  results?: string[];
  complianceNote?: string;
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
  return buildAll81AuditFactors(businessName, primaryKeyword);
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
