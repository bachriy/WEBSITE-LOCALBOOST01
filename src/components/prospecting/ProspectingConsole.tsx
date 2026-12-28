import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  Archive,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Globe,
  LayoutDashboard,
  Loader2,
  MapPin,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Settings2,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type {
  ContactRequirement,
  ProspectActivityItem,
  ProspectAuditFactor,
  ProspectBatch,
  ProspectCriteria,
  ProspectPitchStatus,
  ProspectRecord,
  ProspectScenario,
  RankFilterMode,
  WebsiteFilterMode,
} from '../../types/prospecting';
import {
  BEST_CONVERTING_CATEGORIES,
  CITY_SUGGESTIONS,
  CONTACT_REQUIREMENT_LABELS,
  DEFAULT_CRITERIA,
  PROSPECT_CATEGORY_OPTIONS,
  PROSPECT_COUNTRIES,
  RANK_FILTER_LABELS,
  SCENARIO_META,
  WEBSITE_FILTER_LABELS,
  WEBSITE_PRESENCE_META,
  buildProspectAuditFactors,
  buildProspectPitchScript,
  classifyWebsiteUrl,
  computeAuditScore,
  generate25PointGrid,
  hashString,
  seededRand,
} from '../../data/prospectingCatalog';
import { useAuth } from '../../context/AuthContext';
import { ProspectDiscoveryMap } from './ProspectDiscoveryMap';
import { ProspectReportModal } from './ProspectReportModal';
import { ProspectAssistantDrawer } from './ProspectAssistantDrawer';

interface ProspectingConsoleProps {
  onLog?: (label: string, category?: 'SEO' | 'Posts' | 'Plateforme') => void;
  onCreateClientFromProspect?: (prospect: ProspectRecord) => void;
}

const LOCAL_STORAGE_KEY = 'localboost_prospecting_v2';

const DEMO_NAME_TEMPLATES: Record<string, string[]> = {
  Plombier: ['Lone Star Drain & Pipe', 'South Congress Plumbing Co.', 'RapidFlow Plumbing 24/7', 'Hill Country Rooter', 'Bayou City Pipe Pros', 'Capital City Plumbing'],
  'Agence immobilière': ['Congress Ave Realty Group', 'Barton Creek Properties', 'Wynwood Urban Living', 'Silver Lake Estates', 'Metro Skyline Realty', 'Harborview Home Advisors'],
  Restaurant: ['Oak & Ember Kitchen', 'Southside Taco Social', 'Biscuit & Bourbon Bistro', 'Coastal Table Grill', 'Brickell Courtyard Kitchen', 'Redwood Coffee & Eatery'],
  Serrurier: ['24/7 Metro Lock & Key', 'SwiftEntry Locksmiths', 'Downtown Safe & Lock'],
  Électricien: ['Sunbelt Electric Services', 'VoltCraft Home Electric', 'CurrentLine Contractors'],
  Dentiste: ['SoCo Family Dental', 'Bayfront Smile Studio', 'ClearView Dental Care'],
  'Organisateur de mariages': ['Golden Hour Weddings', 'Magnolia & Lace Events', 'Starlight Soirées'],
  Coiffeur: ['Velvet & Mane Studio', 'Breeze Hair Lounge', 'The Loft Salon'],
  Barbier: ['Heritage Barber Co.', 'Southside Fade Club', 'Ironwood Barbershop'],
};

const DEMO_STREETS = [
  '1412 S Congress Ave',
  '2840 NW 2nd Ave',
  '720 Brickell Ave',
  '3518 Sunset Blvd',
  '419 Broadway',
  '2105 N Clark St',
  '1804 McKinney Ave',
  '1622 Westheimer Rd',
  '3055 Peachtree Rd NE',
  '1540 Blake St',
];

const DEMO_COMPETITORS = [
  'Summit Local Leaders',
  'Premier Metro Group',
  'Apex Neighborhood Pros',
  'Benchmark City Services',
  'Crown Point Specialists',
];

function buildDemoProspectsForBatch(batchId: string, criteria: ProspectCriteria, centerLat: number, centerLng: number): {
  prospects: ProspectRecord[];
  rejected: ProspectActivityItem[];
} {
  const cats = criteria.categories.length > 0 ? criteria.categories : BEST_CONVERTING_CATEGORIES;
  const loc = criteria.locations[0] || 'Austin, TX · South Congress, USA';
  const count = Math.min(25, Math.max(1, criteria.targetCount));
  const prospects: ProspectRecord[] = [];
  const rejected: ProspectActivityItem[] = [];
  const nowIso = new Date().toISOString();
  const reservedIso = new Date(Date.now() + 30 * 86400 * 1000).toISOString();
  const batchSeed = hashString(`${batchId}|${loc}|${criteria.scenario}`);
  const usAreaCodes = ['512', '305', '214', '713', '310', '212', '312', '404', '303', '206'];

  for (let i = 0; i < count; i += 1) {
    const cat = cats[i % cats.length] || 'Plombier';
    const pool = DEMO_NAME_TEMPLATES[cat] || [`${cat} Studio`, `${cat} Express`, `${cat} Downtown`, `Metro ${cat}`, `${cat} Pro Local`];
    const name = `${pool[Math.floor(i / cats.length) % pool.length]}${i >= pool.length * cats.length ? ` #${i + 1}` : ''}`;
    const r = (k: number) => seededRand(batchSeed + i * 97, k);
    const street = DEMO_STREETS[i % DEMO_STREETS.length];
    const cityShort = loc.split('·')[0]?.trim() || loc.split(',')[0]?.trim() || 'Austin, TX';
    const areaLabel = loc.replace(/,\s*USA$/i, '').trim() || 'Austin, TX · South Congress';
    const isNoWebScenario = criteria.scenario === 'no_website' || criteria.websiteFilter === 'no_website' || criteria.websiteFilter === 'no_own_domain';

    const websitePresence = isNoWebScenario
      ? (criteria.websiteFilter === 'no_website'
          ? 'none'
          : (['none', 'social_only', 'directory_only', 'free_subdomain'] as const)[i % 4])
      : r(1) > 0.65
      ? 'social_only'
      : 'own_domain';

    const hasOwnWebsite = websitePresence === 'own_domain';
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const websiteUrl =
      websitePresence === 'none'
        ? undefined
        : websitePresence === 'social_only'
        ? `https://facebook.com/${slug}`
        : websitePresence === 'directory_only'
        ? `https://yelp.com/biz/${slug}`
        : websitePresence === 'free_subdomain'
        ? `https://${slug}.wixsite.com/home`
        : `https://www.${slug}.com`;

    const rating = Number(Math.max(criteria.minRating, Math.min(4.9, criteria.minRating + r(2) * 0.8)).toFixed(1));
    const reviewsCount = Math.max(criteria.minReviews, Math.round(criteria.minReviews + r(3) * 85));
    const photosCount = Math.max(1, Math.round(1 + r(4) * 6));
    const posts30d = Math.floor(r(5) * 3);
    const avgRank = Number((criteria.rankFilter === 'outside_top_20' ? 9.5 + r(6) * 8.5 : 6.2 + r(6) * 9.5).toFixed(1));
    const grid25 = generate25PointGrid(`${batchId}-${name}`, avgRank);
    const top3Pct = Math.round((grid25.filter((v) => v <= 3).length / 25) * 100);
    const top10Pct = Math.round((grid25.filter((v) => v <= 10).length / 25) * 100);

    const compRank = Number(Math.max(1.8, avgRank - (2.1 + r(7) * 4.2)).toFixed(1));
    const compGrid = generate25PointGrid(`${batchId}-comp-${i}`, compRank);
    const auditFactors = buildProspectAuditFactors({
      seedKey: `${batchId}|${name}|${cat}`,
      businessName: name,
      category: cat,
      hasOwnWebsite,
      websitePresence,
      reviewsCount,
      rating,
      photosCount,
      posts30d,
    });
    const healthScore = computeAuditScore(auditFactors);
    const compHealth = Math.min(94, Math.max(healthScore + 18, 72 + Math.floor(r(8) * 18)));
    const isMobile = criteria.contactRequirement === 'mobile_required' || r(9) > 0.45;
    const areaCode = usAreaCodes[hashString(loc + i) % usAreaCodes.length];
    const phone = `+1 (${areaCode}) ${String(200 + ((i * 37) % 700))}-${String(1000 + ((i * 419) % 8900))}`;
    const email = `hello@${slug.slice(0, 18)}.com`;

    prospects.push({
      id: `pr-${batchId}-${i}`,
      batchId,
      scenario: criteria.scenario,
      name,
      category: cat,
      address: `${street}, ${areaLabel}, USA`,
      city: cityShort,
      lat: centerLat + (r(10) - 0.5) * 0.028,
      lng: centerLng + (r(11) - 0.5) * 0.036,
      phone,
      isMobile,
      email,
      websiteUrl,
      websitePresence,
      hasOwnWebsite,
      rating,
      reviewsCount,
      photosCount,
      posts30d,
      avgRank,
      outsideTopPoints: grid25.filter((v) => v > (criteria.rankFilter === 'outside_top_3' ? 3 : criteria.rankFilter === 'outside_top_10' ? 10 : 20)).length,
      primaryKeyword: cat.toLowerCase(),
      gridPoints25: grid25,
      top3Pct,
      top10Pct,
      healthScore,
      competitorHealthScore: compHealth,
      competitor: {
        name: DEMO_COMPETITORS[i % DEMO_COMPETITORS.length],
        category: cat,
        avgRank: compRank,
        reviewsCount: Math.max(reviewsCount + 45, 92 + Math.floor(r(12) * 140)),
        rating: Number(Math.min(4.9, Math.max(rating + 0.1, 4.4)).toFixed(1)),
        photosCount: photosCount + 6 + Math.floor(r(13) * 14),
        posts30d: posts30d + 4 + Math.floor(r(14) * 5),
        healthScore: compHealth,
        gridPoints25: compGrid,
        top3Pct: Math.round((compGrid.filter((v) => v <= 3).length / 25) * 100),
        top10Pct: Math.round((compGrid.filter((v) => v <= 10).length / 25) * 100),
      },
      auditStatus: 'ready',
      sourceTag: 'demo_preview',
      reservedUntil: reservedIso,
      foundAt: nowIso,
      auditFactors,
      pitchStatus: 'new',
      notes: '',
    });

    if (i % 3 === 1) {
      rejected.push({
        id: `rej-${batchId}-${i}`,
        category: cat,
        businessName: `${cat} Hors Critères`,
        statusText: isNoWebScenario ? 'Non retenu · domaine propre existant' : 'Non retenu · classement trop élevé',
        kind: 'rejected',
        elapsedSec: 4 + i * 2,
        reason: isNoWebScenario ? 'Possède déjà un site web' : 'Critères non remplis',
        at: nowIso,
      });
    }
  }

  return { prospects, rejected };
}

function createInitialSeed(): { batches: ProspectBatch[]; prospects: ProspectRecord[] } {
  const b1Id = 'batch-austin-seo';
  const b2Id = 'batch-miami-noweb';
  const c1: ProspectCriteria = {
    ...DEFAULT_CRITERIA,
    scenario: 'local_seo',
    targetCount: 6,
    country: 'US',
    locations: ['Austin, TX · South Congress, USA'],
  };
  const c2: ProspectCriteria = {
    ...DEFAULT_CRITERIA,
    scenario: 'no_website',
    websiteFilter: 'no_own_domain',
    targetCount: 4,
    country: 'US',
    categories: ['Plombier', 'Coiffeur', 'Organisateur de mariages'],
    locations: ['Miami, FL · Wynwood, USA'],
  };
  const s1 = buildDemoProspectsForBatch(b1Id, c1, 30.2496, -97.7495);
  const s2 = buildDemoProspectsForBatch(b2Id, c2, 25.8007, -80.1991);

  return {
    batches: [
      {
        id: b1Id,
        name: 'Recherche de prospects · Austin, TX · South Congress',
        createdAt: new Date(Date.now() - 3600 * 1000).toISOString(),
        archived: false,
        criteria: c1,
        status: 'completed',
        source: 'demo_preview',
        examinedCount: 28,
        qualifyingCount: 0,
        auditingCount: 0,
        deliveredCount: s1.prospects.length,
        rejectedCount: s1.rejected.length,
        failedAuditCount: 0,
        activities: [
          ...s1.prospects.slice(0, 4).map((p, idx) => ({
            id: `act1-${idx}`,
            category: p.category,
            businessName: p.name,
            statusText: 'Prospect livré',
            kind: 'delivered' as const,
            elapsedSec: 12 + idx * 3,
            gridProgress: '25/25',
            at: p.foundAt,
          })),
          ...s1.rejected.slice(0, 2),
        ],
        centerLat: 30.2496,
        centerLng: -97.7495,
      },
      {
        id: b2Id,
        name: 'Sans site web propre · Miami, FL · Wynwood',
        createdAt: new Date(Date.now() - 86400 * 1000).toISOString(),
        archived: false,
        criteria: c2,
        status: 'completed',
        source: 'demo_preview',
        examinedCount: 22,
        qualifyingCount: 0,
        auditingCount: 0,
        deliveredCount: s2.prospects.length,
        rejectedCount: s2.rejected.length,
        failedAuditCount: 0,
        activities: s2.prospects.map((p, idx) => ({
          id: `act2-${idx}`,
          category: p.category,
          businessName: p.name,
          statusText: `Sans site propre · ${WEBSITE_PRESENCE_META[p.websitePresence].label}`,
          kind: 'delivered' as const,
          elapsedSec: 8 + idx * 2,
          gridProgress: '25/25',
          at: p.foundAt,
        })),
        centerLat: 25.8007,
        centerLng: -80.1991,
      },
    ],
    prospects: [...s1.prospects, ...s2.prospects],
  };
}

export function ProspectingConsole({
  onLog = () => {},
  onCreateClientFromProspect,
}: ProspectingConsoleProps) {
  const { user, authFetch } = useAuth();
  const agencyName = 'LocalBoost';
  const [batches, setBatches] = useState<ProspectBatch[]>([]);
  const [prospects, setProspects] = useState<ProspectRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [mapsKeyAvailable, setMapsKeyAvailable] = useState(false);
  const [geminiAvailable, setGeminiAvailable] = useState(false);

  // Main sub-view inside Prospecting
  const [view, setView] = useState<'list' | 'wizard' | 'report' | 'dashboard'>('list');
  const [wizardStep, setWizardStep] = useState<1 | 2>(1);
  const [criteria, setCriteria] = useState<ProspectCriteria>(DEFAULT_CRITERIA);
  const [showAdvanced, setShowAdvanced] = useState(true);
  const [cityInput, setCityInput] = useState('');
  const [catOpen, setCatOpen] = useState(false);
  const [catSearch, setCatSearch] = useState('');
  const [launching, setLaunching] = useState(false);

  // List filters
  const [archiveTab, setArchiveTab] = useState<'active' | 'archived'>('active');
  const [activeBatchId, setActiveBatchId] = useState<string>('all');
  const [scenarioFilter, setScenarioFilter] = useState<'all' | ProspectScenario>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showLiveMap, setShowLiveMap] = useState(true);
  const [followActivity, setFollowActivity] = useState(true);
  const [inspectActivityId, setInspectActivityId] = useState<string>('all');
  const [exportOpen, setExportOpen] = useState(false);

  // Modals / Drawers
  const [reportProspectId, setReportProspectId] = useState<string | null>(null);
  const [dashboardProspectId, setDashboardProspectId] = useState<string | null>(null);
  const [settingsProspectId, setSettingsProspectId] = useState<string | null>(null);
  const [manualModalOpen, setManualModalOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantProspectId, setAssistantProspectId] = useState<string | null>(null);
  const [assistantFactor, setAssistantFactor] = useState<ProspectAuditFactor | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  // Manual audit form
  const [mName, setMName] = useState('');
  const [mCategory, setMCategory] = useState('Plombier');
  const [mCity, setMCity] = useState('Austin, TX · South Congress, USA');
  const [mPhone, setMPhone] = useState('');
  const [mWebsite, setMWebsite] = useState('');

  const simTimerRef = useRef<number | null>(null);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  // Load state from server (with localStorage cache fallback)
  useEffect(() => {
    let active = true;
    const init = async () => {
      if (user) {
        try {
          const res = await authFetch('/api/prospecting/state');
          if (res.ok) {
            const data = (await res.json()) as {
              state?: { agencyName?: string; batches?: ProspectBatch[]; prospects?: ProspectRecord[] } | null;
              mapsKeyAvailable?: boolean;
              geminiAvailable?: boolean;
            };
            if (active) {
              setMapsKeyAvailable(Boolean(data.mapsKeyAvailable));
              setGeminiAvailable(Boolean(data.geminiAvailable));
              if (data.state && Array.isArray(data.state.batches) && data.state.batches.length > 0) {
                const onlyOldSeed = data.state.batches.every(
                  (b) => b.id === 'batch-versailles-seo' || b.id === 'batch-versailles-noweb',
                );
                if (!onlyOldSeed) {
                  setBatches(data.state.batches);
                  setProspects(Array.isArray(data.state.prospects) ? data.state.prospects : []);
                  setHydrated(true);
                  return;
                }
              }
            }
          }
        } catch {
          // fallback below
        }
      }
      try {
        const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as { agencyName?: string; batches?: ProspectBatch[]; prospects?: ProspectRecord[] };
          if (Array.isArray(parsed.batches) && parsed.batches.length > 0) {
            if (active) {
              setBatches(parsed.batches);
              setProspects(Array.isArray(parsed.prospects) ? parsed.prospects : []);
              setHydrated(true);
            }
            return;
          }
        }
      } catch {
        // ignore
      }
      if (active) {
        const seed = createInitialSeed();
        setBatches(seed.batches);
        setProspects(seed.prospects);
        setHydrated(true);
      }
    };
    void init();
    return () => {
      active = false;
      if (simTimerRef.current) window.clearInterval(simTimerRef.current);
    };
  }, [user, authFetch]);

  // Persist changes
  const persist = useCallback(
    (nextAgency: string, nextBatches: ProspectBatch[], nextProspects: ProspectRecord[]) => {
      const payload = {
        agencyName: nextAgency,
        batches: nextBatches,
        prospects: nextProspects,
        updatedAt: new Date().toISOString(),
      };
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // ignore quota
      }
      if (user) {
        void authFetch('/api/prospecting/state', {
          method: 'PUT',
          body: JSON.stringify({ state: payload }),
        }).catch(() => {});
      }
    },
    [user, authFetch],
  );

  useEffect(() => {
    if (!hydrated) return;
    const t = window.setTimeout(() => {
      persist(agencyName, batches, prospects);
    }, 350);
    return () => window.clearTimeout(t);
  }, [agencyName, batches, prospects, hydrated, persist]);

  const visibleBatches = useMemo(
    () => batches.filter((b) => (archiveTab === 'active' ? !b.archived : b.archived)),
    [batches, archiveTab],
  );

  const selectedBatch = useMemo(() => {
    if (activeBatchId !== 'all') return batches.find((b) => b.id === activeBatchId) || null;
    return batches.find((b) => b.status === 'running') || visibleBatches[0] || null;
  }, [activeBatchId, batches, visibleBatches]);

  const filteredProspects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return prospects.filter((p) => {
      const parentBatch = batches.find((b) => b.id === p.batchId);
      if (archiveTab === 'active' && parentBatch?.archived) return false;
      if (archiveTab === 'archived' && !parentBatch?.archived) return false;
      if (activeBatchId !== 'all' && p.batchId !== activeBatchId) return false;
      if (scenarioFilter === 'no_website' && p.hasOwnWebsite) return false;
      if (scenarioFilter === 'local_seo' && p.scenario !== 'local_seo') return false;
      if (q && !`${p.name} ${p.category} ${p.city} ${p.address}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [prospects, batches, archiveTab, activeBatchId, scenarioFilter, searchQuery]);

  const filteredCategories = useMemo(() => {
    const q = catSearch.trim().toLowerCase();
    if (!q) return PROSPECT_CATEGORY_OPTIONS;
    return PROSPECT_CATEGORY_OPTIONS.filter((c) => c.toLowerCase().includes(q));
  }, [catSearch]);

  const selectScenario = (sc: ProspectScenario) => {
    setCriteria((prev) => ({
      ...prev,
      scenario: sc,
      websiteFilter: sc === 'no_website' ? 'no_own_domain' : prev.websiteFilter === 'no_own_domain' ? 'all' : prev.websiteFilter,
    }));
  };

  const addLocationChip = (label: string) => {
    const clean = label.trim();
    if (!clean) return;
    setCriteria((prev) => (prev.locations.includes(clean) ? prev : { ...prev, locations: [...prev.locations, clean] }));
    setCityInput('');
  };

  const launchDiscovery = async () => {
    if (launching) return;
    setLaunching(true);
    const batchId = `b-${Date.now()}`;
    const countryObj = PROSPECT_COUNTRIES.find((c) => c.code === criteria.country) || PROSPECT_COUNTRIES[0];
    const cityEntry = (CITY_SUGGESTIONS[criteria.country] || []).find((c) =>
      criteria.locations[0]?.toLowerCase().includes(c.label.split(',')[0].toLowerCase()),
    );
    const centerLat = cityEntry?.lat ?? countryObj.lat;
    const centerLng = cityEntry?.lng ?? countryObj.lng;

    // 1. Ask backend (uses live Google Places API (New) when server key exists)
    let source: 'google_places_live' | 'demo_preview' = 'demo_preview';
    let liveProspects: ProspectRecord[] = [];
    let rejectedItems: ProspectActivityItem[] = [];
    let notice = '';

    try {
      const res = await authFetch('/api/prospecting/discover', {
        method: 'POST',
        body: JSON.stringify({ criteria }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          source?: 'google_places_live' | 'demo_preview';
          note?: string;
          candidates?: Array<{
            placeId: string;
            name: string;
            category: string;
            address: string;
            city: string;
            lat: number;
            lng: number;
            phone?: string;
            websiteUrl?: string;
            websitePresence: ProspectRecord['websitePresence'];
            hasOwnWebsite: boolean;
            rating: number;
            reviewsCount: number;
            photosCount: number;
            mapsUri?: string;
          }>;
          rejected?: Array<{ name: string; category: string; reason: string; lat?: number; lng?: number }>;
        };
        if (data.source === 'google_places_live' && Array.isArray(data.candidates) && data.candidates.length > 0) {
          source = 'google_places_live';
          notice = data.note || '';
          const nowIso = new Date().toISOString();
          const reservedIso = new Date(Date.now() + 30 * 86400 * 1000).toISOString();
          liveProspects = data.candidates.map((c, idx) => {
            const avgRank = Number((8.4 + seededRand(hashString(c.placeId), 1) * 9.5).toFixed(1));
            const grid25 = generate25PointGrid(c.placeId, avgRank);
            const compRank = Number(Math.max(2.1, avgRank - 3.2).toFixed(1));
            const compGrid = generate25PointGrid(`${c.placeId}-comp`, compRank);
            const auditFactors = buildProspectAuditFactors({
              seedKey: c.placeId,
              businessName: c.name,
              category: c.category,
              hasOwnWebsite: c.hasOwnWebsite,
              websitePresence: c.websitePresence,
              reviewsCount: c.reviewsCount,
              rating: c.rating,
              photosCount: c.photosCount,
              posts30d: 0,
            });
            const healthScore = computeAuditScore(auditFactors);
            return {
              id: `pr-${batchId}-${idx}`,
              batchId,
              scenario: criteria.scenario,
              name: c.name,
              category: c.category,
              address: c.address,
              city: c.city,
              lat: c.lat,
              lng: c.lng,
              phone: c.phone,
              websiteUrl: c.websiteUrl,
              websitePresence: c.websitePresence,
              hasOwnWebsite: c.hasOwnWebsite,
              rating: c.rating,
              reviewsCount: c.reviewsCount,
              photosCount: c.photosCount,
              posts30d: 0,
              avgRank,
              outsideTopPoints: 16,
              primaryKeyword: c.category.toLowerCase(),
              gridPoints25: grid25,
              top3Pct: Math.round((grid25.filter((v) => v <= 3).length / 25) * 100),
              top10Pct: Math.round((grid25.filter((v) => v <= 10).length / 25) * 100),
              healthScore,
              competitorHealthScore: Math.min(94, healthScore + 26),
              competitor: {
                name: DEMO_COMPETITORS[idx % DEMO_COMPETITORS.length],
                category: c.category,
                avgRank: compRank,
                reviewsCount: c.reviewsCount + 52,
                rating: 4.5,
                photosCount: c.photosCount + 8,
                posts30d: 6,
                healthScore: Math.min(94, healthScore + 26),
                gridPoints25: compGrid,
                top3Pct: Math.round((compGrid.filter((v) => v <= 3).length / 25) * 100),
                top10Pct: Math.round((compGrid.filter((v) => v <= 10).length / 25) * 100),
              },
              auditStatus: 'ready',
              sourceTag: 'google_places_live',
              reservedUntil: reservedIso,
              foundAt: nowIso,
              auditFactors,
              pitchStatus: 'new',
              notes: '',
              placeId: c.placeId,
              mapsUri: c.mapsUri,
            };
          });
          rejectedItems = (data.rejected || []).map((r, i) => ({
            id: `rej-live-${batchId}-${i}`,
            category: r.category,
            businessName: r.name,
            statusText: `Non retenu · ${r.reason}`,
            kind: 'rejected',
            elapsedSec: 3 + i,
            reason: r.reason,
            at: nowIso,
          }));
        } else {
          notice = data.note || '';
        }
      }
    } catch {
      // Fallback transparently to demo preview
    }

    const demoData = liveProspects.length === 0 ? buildDemoProspectsForBatch(batchId, criteria, centerLat, centerLng) : null;
    const allNewProspects = liveProspects.length > 0 ? liveProspects : demoData!.prospects;
    const allRejected = liveProspects.length > 0 ? rejectedItems : demoData!.rejected;

    const locTitle = criteria.locations[0] || countryObj.defaultCity;
    const newBatch: ProspectBatch = {
      id: batchId,
      name: `${criteria.scenario === 'no_website' ? 'Sans site web propre' : 'Recherche de prospects'} · ${locTitle}`,
      createdAt: new Date().toISOString(),
      archived: false,
      criteria: { ...criteria },
      status: 'running',
      source,
      examinedCount: 0,
      qualifyingCount: allNewProspects.length,
      auditingCount: 1,
      deliveredCount: 0,
      rejectedCount: 0,
      failedAuditCount: 0,
      activities: [
        {
          id: `start-${batchId}`,
          category: criteria.categories[0] || 'Exploration',
          statusText: 'Exploration de zone · 0/25',
          kind: 'scanning',
          elapsedSec: 1,
          gridProgress: '1/25',
          at: new Date().toISOString(),
        },
      ],
      centerLat,
      centerLng,
      notice,
    };

    setBatches((prev) => [newBatch, ...prev]);
    setActiveBatchId(batchId);
    setView('list');
    setShowLiveMap(true);
    setLaunching(false);
    onLog(`Prospection lancée : ${allNewProspects.length} prospects (${SCENARIO_META[criteria.scenario].shortLabel})`, 'SEO');

    // Progressive live animation (simulates real 2-part discovery -> 25-pt audit delivery)
    let cursor = 0;
    if (simTimerRef.current) window.clearInterval(simTimerRef.current);
    simTimerRef.current = window.setInterval(() => {
      cursor += 1;
      const doneCount = Math.min(allNewProspects.length, cursor);
      const currentProspect = allNewProspects[doneCount - 1];
      if (currentProspect) {
        setProspects((prev) => (prev.some((x) => x.id === currentProspect.id) ? prev : [currentProspect, ...prev]));
      }
      const isDone = doneCount >= allNewProspects.length;
      const rejSlice = allRejected.slice(0, Math.min(allRejected.length, Math.floor(cursor / 2)));

      setBatches((prev) =>
        prev.map((b) => {
          if (b.id !== batchId) return b;
          const nextActs: ProspectActivityItem[] = [
            ...(currentProspect
              ? [
                  {
                    id: `act-${batchId}-${doneCount}`,
                    category: currentProspect.category,
                    businessName: currentProspect.name,
                    statusText: isDone ? 'Prospect livré' : 'Positions individuelles · audit en cours',
                    kind: (isDone ? 'delivered' : 'auditing') as ProspectActivityItem['kind'],
                    elapsedSec: cursor * 2,
                    gridProgress: `${Math.min(25, Math.round((doneCount / allNewProspects.length) * 25))}/25`,
                    at: new Date().toISOString(),
                  },
                ]
              : []),
            ...rejSlice.slice(-1),
            ...b.activities.slice(0, 12),
          ];
          return {
            ...b,
            status: isDone ? 'completed' : 'running',
            examinedCount: Math.min(allNewProspects.length * 4 + rejSlice.length, cursor * 5 + 3),
            qualifyingCount: Math.max(0, allNewProspects.length - doneCount),
            auditingCount: isDone ? 0 : 1,
            deliveredCount: doneCount,
            rejectedCount: rejSlice.length,
            activities: nextActs,
          };
        }),
      );

      if (isDone && simTimerRef.current) {
        window.clearInterval(simTimerRef.current);
        simTimerRef.current = null;
        flash(`${allNewProspects.length} prospects audités et prêts à contacter !`);
      }
    }, 650);
  };

  const handleManualAuditSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!mName.trim()) return;
    const targetBatchId = activeBatchId !== 'all' ? activeBatchId : batches[0]?.id || `manual-${Date.now()}`;
    const web = classifyWebsiteUrl(mWebsite);
    const seedKey = `manual-${mName}-${mCity}`;
    const avgRank = 11.4;
    const grid25 = generate25PointGrid(seedKey, avgRank);
    const compGrid = generate25PointGrid(`${seedKey}-c`, 6.8);
    const factors = buildProspectAuditFactors({
      seedKey,
      businessName: mName.trim(),
      category: mCategory,
      hasOwnWebsite: web.hasOwnWebsite,
      websitePresence: web.websitePresence,
      reviewsCount: 28,
      rating: 4.1,
      photosCount: 3,
      posts30d: 0,
    });
    const score = computeAuditScore(factors);

    const newProspect: ProspectRecord = {
      id: `pm-${Date.now()}`,
      batchId: targetBatchId,
      scenario: web.hasOwnWebsite ? 'local_seo' : 'no_website',
      name: mName.trim(),
      category: mCategory,
      address: mCity.trim() || 'Austin, TX · South Congress, USA',
      city: mCity.split('·')[0]?.trim() || mCity.split(',')[0]?.trim() || 'Austin, TX',
      lat: 30.2496,
      lng: -97.7495,
      phone: mPhone.trim() || undefined,
      websiteUrl: mWebsite.trim() || undefined,
      websitePresence: web.websitePresence,
      hasOwnWebsite: web.hasOwnWebsite,
      rating: 4.1,
      reviewsCount: 28,
      photosCount: 3,
      posts30d: 0,
      avgRank,
      outsideTopPoints: 18,
      primaryKeyword: mCategory.toLowerCase(),
      gridPoints25: grid25,
      top3Pct: Math.round((grid25.filter((v) => v <= 3).length / 25) * 100),
      top10Pct: Math.round((grid25.filter((v) => v <= 10).length / 25) * 100),
      healthScore: score,
      competitorHealthScore: Math.min(93, score + 28),
      competitor: {
        name: 'Leader Local Comparé',
        category: mCategory,
        avgRank: 6.8,
        reviewsCount: 112,
        rating: 4.6,
        photosCount: 14,
        posts30d: 5,
        healthScore: Math.min(93, score + 28),
        gridPoints25: compGrid,
        top3Pct: Math.round((compGrid.filter((v) => v <= 3).length / 25) * 100),
        top10Pct: Math.round((compGrid.filter((v) => v <= 10).length / 25) * 100),
      },
      auditStatus: 'ready',
      sourceTag: 'manual',
      reservedUntil: new Date(Date.now() + 30 * 86400 * 1000).toISOString(),
      foundAt: new Date().toISOString(),
      auditFactors: factors,
      pitchStatus: 'new',
      notes: '',
    };

    if (!batches.some((b) => b.id === targetBatchId)) {
      setBatches((prev) => [
        {
          id: targetBatchId,
          name: `Audits manuels · ${mCity.split('·')[0]?.trim() || mCity.split(',')[0]?.trim() || 'USA'}`,
          createdAt: new Date().toISOString(),
          archived: false,
          criteria: { ...DEFAULT_CRITERIA },
          status: 'completed',
          source: 'manual',
          examinedCount: 1,
          qualifyingCount: 0,
          auditingCount: 0,
          deliveredCount: 1,
          rejectedCount: 0,
          failedAuditCount: 0,
          activities: [],
          centerLat: 30.2496,
          centerLng: -97.7495,
        },
        ...prev,
      ]);
    }

    setProspects((prev) => [newProspect, ...prev]);
    setManualModalOpen(false);
    setMName('');
    setMPhone('');
    setMWebsite('');
    setReportProspectId(newProspect.id);
    setView('report');
    flash(`Audit prêt pour « ${newProspect.name} »`);
  };

  const handleMarkFactorFixed = (prospectId: string, factorId: string) => {
    setProspects((prev) =>
      prev.map((p) => {
        if (p.id !== prospectId) return p;
        const nextFactors = p.auditFactors.map((f) =>
          f.id === factorId ? { ...f, status: 'fixed' as const, prospectScore: 100 } : f,
        );
        return { ...p, auditFactors: nextFactors, healthScore: computeAuditScore(nextFactors) };
      }),
    );
    flash('Point marqué comme corrigé · score mis à jour !');
  };

  const handleExport = (format: 'csv' | 'json' | 'contacts') => {
    const list = selectedIds.length > 0 ? filteredProspects.filter((p) => selectedIds.includes(p.id)) : filteredProspects;
    if (format === 'contacts') {
      const lines = list.map((p) => `${p.name} | ${p.phone || '—'} | ${p.email || '—'} | ${WEBSITE_PRESENCE_META[p.websitePresence].label}`).join('\n');
      navigator.clipboard?.writeText(lines).catch(() => {});
      flash(`${list.length} contacts copiés dans le presse-papiers.`);
      setExportOpen(false);
      return;
    }
    const blob =
      format === 'json'
        ? new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' })
        : new Blob(
            [
              [
                'Nom,Categorie,Ville,Telephone,Email,Note,Avis,RangMoyen,SiteWeb,StatutSite,ScoreAudit,Scenario',
                ...list.map((p) =>
                  [
                    p.name, p.category, p.city, p.phone || '', p.email || '',
                    p.rating, p.reviewsCount, p.avgRank, p.websiteUrl || '',
                    WEBSITE_PRESENCE_META[p.websitePresence].label, p.healthScore, p.scenario,
                  ]
                    .map((v) => `"${String(v).replace(/"/g, '""')}"`)
                    .join(','),
                ),
              ].join('\n'),
            ],
            { type: 'text/csv;charset=utf-8' },
          );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `localboost-prospects.${format}`;
    a.click();
    URL.revokeObjectURL(url);
    setExportOpen(false);
    flash(`Export ${format.toUpperCase()} généré (${list.length} prospects).`);
  };

  const reportProspect = prospects.find((p) => p.id === reportProspectId) || null;
  const dashboardProspect = prospects.find((p) => p.id === dashboardProspectId) || null;
  const settingsProspect = prospects.find((p) => p.id === settingsProspectId) || null;
  const assistantProspect = prospects.find((p) => p.id === assistantProspectId) || null;

  const noWebsiteCount = prospects.filter((p) => !p.hasOwnWebsite).length;

  return (
    <div className="space-y-5">
      {/* Feedback toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[95] rounded-xl border border-[#16B8A6]/40 bg-[#071F1C] px-4 py-2.5 text-xs font-bold text-white shadow-xl flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#2DD4BF]" />
          <span>{toast}</span>
        </div>
      )}

      {/* ── REPORT VIEW ──────────────────────────────────────────────────── */}
      {view === 'report' && reportProspect && (
        <ProspectReportModal
          prospect={reportProspect}
          agencyName={agencyName}
          onBack={() => setView('list')}
          onOpenAssistant={(p, f) => {
            setAssistantProspectId(p.id);
            setAssistantFactor(f);
            setAssistantOpen(true);
          }}
          onMarkFactorFixed={handleMarkFactorFixed}
          onOpenDashboard={(p) => {
            setDashboardProspectId(p.id);
            setView('dashboard');
          }}
        />
      )}

      {/* ── PROSPECT DASHBOARD VIEW (Screenshots 36-38) ──────────────────── */}
      {view === 'dashboard' && dashboardProspect && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setView('list')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#14213D] dark:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Prospects</span>
              </button>
              <div>
                <h2 className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">
                  {dashboardProspect.name}
                </h2>
                <p className="text-xs text-[#64748B]">{dashboardProspect.address} · {dashboardProspect.primaryKeyword}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setReportProspectId(dashboardProspect.id);
                  setView('report');
                }}
                className="rounded-lg border border-[#16B8A6]/40 bg-[#F0FDFA] px-3 py-2 text-xs font-bold text-[#0E7A6E]"
              >
                Ouvrir l&apos;audit complet
              </button>
              {onCreateClientFromProspect && (
                <button
                  type="button"
                  onClick={() => {
                    onCreateClientFromProspect(dashboardProspect);
                    flash(`« ${dashboardProspect.name} » prêt dans l’espace Client LocalBoost.`);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E7A6E] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0b665c]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Convertir en client LocalBoost</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 tabular-nums">
            {[
              { label: 'Santé profil', val: `${computeAuditScore(dashboardProspect.auditFactors)}/100`, sub: `Top ${dashboardProspect.competitorHealthScore}` },
              { label: 'Rang moyen', val: `#${dashboardProspect.avgRank.toFixed(1)}`, sub: `Conc. #${dashboardProspect.competitor.avgRank.toFixed(1)}` },
              { label: 'Avis', val: `${dashboardProspect.reviewsCount}`, sub: `Note ${dashboardProspect.rating.toFixed(1)}★` },
              { label: 'Photos', val: `${dashboardProspect.photosCount}`, sub: `Posts 30j: ${dashboardProspect.posts30d}` },
              { label: 'Site web', val: dashboardProspect.hasOwnWebsite ? 'Propre' : 'Aucun', sub: WEBSITE_PRESENCE_META[dashboardProspect.websitePresence].label },
            ].map((k) => (
              <div key={k.label} className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">{k.label}</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#14213D] dark:text-white">{k.val}</p>
                <p className="text-[11px] text-[#64748B]">{k.sub}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-3">
            <h3 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
              Suivi des mots-clés & planification hebdomadaire
            </h3>
            <div className="divide-y divide-[#E5EAF1] dark:divide-white/10 text-xs">
              {[
                { kw: dashboardProspect.primaryKeyword, rank: dashboardProspect.avgRank, delta: '+2.4', freq: 'Hebdomadaire' },
                { kw: `${dashboardProspect.primaryKeyword} ${dashboardProspect.city}`, rank: Math.max(2, dashboardProspect.avgRank - 1.3), delta: '+3.1', freq: 'Hebdomadaire' },
                { kw: `meilleur ${dashboardProspect.primaryKeyword}`, rank: dashboardProspect.avgRank + 2.2, delta: '-0.4', freq: 'Quotidien' },
              ].map((row) => (
                <div key={row.kw} className="py-3 flex flex-wrap items-center justify-between gap-3 tabular-nums">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#0E7A6E]" />
                    <strong className="text-[#14213D] dark:text-white">{row.kw}</strong>
                    <span className="rounded bg-[#F1F5F9] dark:bg-white/10 px-2 py-0.5 text-[10px] text-[#64748B]">2 anneaux · 500m</span>
                  </div>
                  <div className="flex items-center gap-5">
                    <span className="font-mono-data font-bold">#{row.rank.toFixed(1)}</span>
                    <span className={`font-mono-data font-bold ${row.delta.startsWith('+') ? 'text-emerald-600' : 'text-rose-500'}`}>{row.delta}</span>
                    <span className="text-[11px] font-semibold text-[#0E7A6E]">{row.freq}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── WIZARD VIEW (Steps 1 Critères & 2 Audit) ─────────────────────── */}
      {view === 'wizard' && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 sm:p-6 shadow-xs space-y-6">
          {/* Wizard Stepper Header */}
          <div className="flex items-center justify-between border-b border-[#E5EAF1] dark:border-white/10 pb-4">
            <div className="flex items-center gap-4 text-xs font-bold">
              <button
                type="button"
                onClick={() => setWizardStep(1)}
                className={`inline-flex items-center gap-2 ${wizardStep === 1 ? 'text-[#0E7A6E]' : 'text-[#64748B]'}`}
              >
                <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] ${wizardStep === 1 ? 'bg-[#0E7A6E] text-white' : 'bg-[#E5EAF1] text-[#334155]'}`}>
                  1
                </span>
                <span>Critères</span>
              </button>
              <span className="h-px w-8 bg-[#E5EAF1]" />
              <button
                type="button"
                onClick={() => setWizardStep(2)}
                className={`inline-flex items-center gap-2 ${wizardStep === 2 ? 'text-[#0E7A6E]' : 'text-[#64748B]'}`}
              >
                <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] ${wizardStep === 2 ? 'bg-[#0E7A6E] text-white' : 'bg-[#E5EAF1] text-[#334155]'}`}>
                  2
                </span>
                <span>Audit</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => setView('list')}
              className="rounded-lg border border-[#E5EAF1] dark:border-white/15 p-1.5 text-[#64748B] hover:text-[#14213D]"
              aria-label="Fermer l'assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {wizardStep === 1 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left form */}
              <div className="lg:col-span-8 space-y-5">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">
                    Quels prospects souhaitez-vous trouver ?
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    Trouvez des établissements correspondant à vos critères et recevez leurs coordonnées avec notre audit de prospection.
                  </p>
                </div>

                {/* NEW REQUIRED: Scenario Picker */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-[#14213D] dark:text-white">Scénario de prospection</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(['local_seo', 'no_website'] as ProspectScenario[]).map((sc) => {
                      const meta = SCENARIO_META[sc];
                      const active = criteria.scenario === sc;
                      return (
                        <button
                          key={sc}
                          type="button"
                          onClick={() => selectScenario(sc)}
                          className={`rounded-xl border p-3.5 text-left transition-all ${
                            active
                              ? sc === 'no_website'
                                ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/30 ring-1 ring-amber-400/40'
                                : 'border-[#0E7A6E] bg-[#F0FDFA] dark:bg-[#072220] ring-1 ring-[#16B8A6]/30'
                              : 'border-[#E5EAF1] dark:border-white/15 hover:border-[#16B8A6]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#14213D] dark:text-white">
                              {sc === 'no_website' ? <Globe className="h-3.5 w-3.5 text-amber-600" /> : <MapPin className="h-3.5 w-3.5 text-[#0E7A6E]" />}
                              {meta.shortLabel}
                            </span>
                            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${sc === 'no_website' ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300' : 'bg-[#16B8A6]/20 text-[#0E7A6E]'}`}>
                              {meta.badge}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[11px] leading-snug text-[#475569] dark:text-slate-300">
                            {meta.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Preset banner */}
                <div className="rounded-xl border border-[#16B8A6]/35 bg-[#ECFDF5] dark:bg-[#072220] px-4 py-3 text-xs text-[#0E7A6E] dark:text-[#2DD4BF]">
                  <p className="font-bold">Paramètres optimisés</p>
                  <p className="mt-0.5 opacity-90">
                    Par défaut, le ciblage est basé sur les profils locaux qui convertissent le mieux.
                  </p>
                </div>

                {/* Target count */}
                <div>
                  <label className="block text-xs font-bold text-[#14213D] dark:text-white mb-1.5">
                    Nombre de prospects (1–1 000)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={1000}
                    value={criteria.targetCount}
                    onChange={(e) => setCriteria((prev) => ({ ...prev, targetCount: Math.max(1, Math.min(1000, Number(e.target.value) || 1)) }))}
                    className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3.5 py-2.5 text-sm font-mono-data font-bold text-[#14213D] dark:text-white"
                  />
                </div>

                {/* 5 Contact requirements cards matching screenshots 5-7 */}
                <div>
                  <label className="block text-xs font-bold text-[#14213D] dark:text-white mb-2">
                    Coordonnées obligatoires
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(Object.keys(CONTACT_REQUIREMENT_LABELS) as ContactRequirement[]).map((opt) => {
                      const active = criteria.contactRequirement === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setCriteria((prev) => ({ ...prev, contactRequirement: opt }))}
                          className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold text-left transition-colors ${
                            active
                              ? 'border-[#0E7A6E] bg-[#F0FDFA] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF]'
                              : 'border-[#E5EAF1] dark:border-white/15 text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]'
                          }`}
                        >
                          <span className={`h-4 w-4 rounded-full border-2 flex items-center justify-center ${active ? 'border-[#0E7A6E]' : 'border-[#CBD5E1]'}`}>
                            {active && <span className="h-2 w-2 rounded-full bg-[#0E7A6E]" />}
                          </span>
                          <span>{CONTACT_REQUIREMENT_LABELS[opt]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Collapsible 6 Advanced settings */}
                <button
                  type="button"
                  onClick={() => setShowAdvanced((v) => !v)}
                  className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 py-2.5 text-xs font-bold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Paramètres avancés</span>
                  {showAdvanced ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>

                {showAdvanced && (
                  <div className="rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#FAFCFB] dark:bg-white/[0.02] p-4 space-y-4">
                    {/* Country + Locations */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#14213D] dark:text-white mb-1">Pays</label>
                        <select
                          value={criteria.country}
                          onChange={(e) => {
                            const nextCountry = e.target.value;
                            const found = PROSPECT_COUNTRIES.find((c) => c.code === nextCountry);
                            setCriteria((prev) => ({
                              ...prev,
                              country: nextCountry,
                              locations: found ? [found.defaultCity] : prev.locations,
                            }));
                          }}
                          className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs text-[#14213D] dark:text-white"
                        >
                          {PROSPECT_COUNTRIES.map((c) => (
                            <option key={c.code} value={c.code}>{c.flag} {c.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#14213D] dark:text-white mb-1">Localisations</label>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={cityInput}
                            onChange={(e) => setCityInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                addLocationChip(cityInput);
                              }
                            }}
                            placeholder="Ville, État ou quartier (ex. Austin, TX · SoCo)…"
                            className="flex-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs text-[#14213D] dark:text-white"
                          />
                          <button
                            type="button"
                            onClick={() => addLocationChip(cityInput)}
                            className="rounded-lg bg-[#0E7A6E] px-2.5 text-xs font-bold text-white"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Selected city chips + suggestions */}
                    <div className="flex flex-wrap gap-1.5">
                      {criteria.locations.map((loc) => (
                        <span key={loc} className="inline-flex items-center gap-1 rounded-full bg-[#D1FAE5] text-[#065F46] px-2.5 py-1 text-[11px] font-bold">
                          {loc}
                          <button type="button" onClick={() => setCriteria((prev) => ({ ...prev, locations: prev.locations.filter((x) => x !== loc) }))}>
                            ×
                          </button>
                        </span>
                      ))}
                      {(CITY_SUGGESTIONS[criteria.country] || [])
                        .filter((s) => !criteria.locations.includes(s.label))
                        .slice(0, 4)
                        .map((s) => (
                          <button
                            key={s.label}
                            type="button"
                            onClick={() => addLocationChip(s.label)}
                            className="rounded-full border border-dashed border-[#CBD5E1] px-2.5 py-1 text-[10px] font-semibold text-[#64748B] hover:border-[#0E7A6E] hover:text-[#0E7A6E]"
                          >
                            + {s.label.split(',')[0]}
                          </button>
                        ))}
                    </div>

                    {/* Searchable categories dropdown (Screenshots 9-11) */}
                    <div className="relative">
                      <label className="block text-[11px] font-bold text-[#14213D] dark:text-white mb-1">Catégories principales</label>
                      <button
                        type="button"
                        onClick={() => setCatOpen((v) => !v)}
                        className="w-full flex items-center justify-between rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs text-[#14213D] dark:text-white"
                      >
                        <span>
                          {criteria.categories.length === 0
                            ? 'Catégories qui convertissent le mieux'
                            : `${criteria.categories.length} catégorie${criteria.categories.length > 1 ? 's' : ''} sélectionnée${criteria.categories.length > 1 ? 's' : ''}`}
                        </span>
                        <ChevronDown className="h-4 w-4 text-[#64748B]" />
                      </button>

                      {catOpen && (
                        <div className="mt-1.5 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] p-3 shadow-lg space-y-2 z-30 relative">
                          <input
                            type="text"
                            value={catSearch}
                            onChange={(e) => setCatSearch(e.target.value)}
                            placeholder="Rechercher une catégorie (ex. mariage, plombier…)"
                            className="w-full rounded-lg border border-[#0E7A6E]/40 bg-[#F7F9FC] dark:bg-white/5 px-3 py-1.5 text-xs text-[#14213D] dark:text-white focus:outline-none"
                          />
                          <div className="max-h-48 overflow-y-auto space-y-1">
                            {filteredCategories.map((cat) => {
                              const checked = criteria.categories.includes(cat);
                              return (
                                <button
                                  key={cat}
                                  type="button"
                                  onClick={() =>
                                    setCriteria((prev) => ({
                                      ...prev,
                                      categories: checked ? prev.categories.filter((x) => x !== cat) : [...prev.categories, cat],
                                    }))
                                  }
                                  className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-left ${
                                    checked ? 'bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] font-bold' : 'hover:bg-[#F7F9FC] dark:hover:bg-white/5'
                                  }`}
                                >
                                  <span className={`h-4 w-4 rounded border flex items-center justify-center ${checked ? 'border-[#0E7A6E] bg-[#0E7A6E] text-white' : 'border-[#CBD5E1]'}`}>
                                    {checked && <Check className="h-3 w-3 stroke-[3]" />}
                                  </span>
                                  <span>{cat}</span>
                                </button>
                              );
                            })}
                          </div>
                          <div className="flex items-center justify-between pt-2 border-t border-[#E5EAF1] dark:border-white/10">
                            <button
                              type="button"
                              onClick={() => setCriteria((prev) => ({ ...prev, categories: [] }))}
                              className="text-[11px] font-semibold text-[#64748B] hover:text-rose-600"
                            >
                              Tout effacer
                            </button>
                            <button
                              type="button"
                              onClick={() => setCatOpen(false)}
                              className="rounded-lg bg-[#0E7A6E] px-3 py-1 text-[11px] font-bold text-white"
                            >
                              Terminé
                            </button>
                          </div>
                        </div>
                      )}

                      {criteria.categories.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {criteria.categories.map((c) => (
                            <span key={c} className="inline-flex items-center gap-1 rounded-full bg-[#D1FAE5] text-[#065F46] px-2.5 py-0.5 text-[11px] font-bold">
                              {c}
                              <button type="button" onClick={() => setCriteria((prev) => ({ ...prev, categories: prev.categories.filter((x) => x !== c) }))}>×</button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Rating, Min/Max Reviews */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#14213D] dark:text-white mb-1">Note minimale</label>
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="5"
                          value={criteria.minRating}
                          onChange={(e) => setCriteria((prev) => ({ ...prev, minRating: Math.max(1, Math.min(5, Number(e.target.value) || 3.8)) }))}
                          className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs font-mono-data"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#14213D] dark:text-white mb-1">Avis minimum</label>
                        <input
                          type="number"
                          min="0"
                          value={criteria.minReviews}
                          onChange={(e) => setCriteria((prev) => ({ ...prev, minReviews: Math.max(0, Number(e.target.value) || 0) }))}
                          className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs font-mono-data"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#14213D] dark:text-white mb-1">Avis maximum</label>
                        <input
                          type="number"
                          min="0"
                          placeholder="Sans maximum"
                          value={criteria.maxReviews ?? ''}
                          onChange={(e) => setCriteria((prev) => ({ ...prev, maxReviews: e.target.value === '' ? null : Number(e.target.value) }))}
                          className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs font-mono-data"
                        />
                      </div>
                    </div>

                    {/* Rank Filter + Website Filter */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-[#14213D] dark:text-white mb-1">Classement local</label>
                        <select
                          value={criteria.rankFilter}
                          onChange={(e) => setCriteria((prev) => ({ ...prev, rankFilter: e.target.value as RankFilterMode }))}
                          className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs"
                        >
                          {(Object.keys(RANK_FILTER_LABELS) as RankFilterMode[]).map((k) => (
                            <option key={k} value={k}>{RANK_FILTER_LABELS[k]}</option>
                          ))}
                        </select>
                        <p className="mt-1 text-[10px] text-[#64748B]">
                          Le prospect doit être hors du top choisi sur au moins 13 des 25 points.
                        </p>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-[#14213D] dark:text-white mb-1">Présence d&apos;un site web</label>
                        <select
                          value={criteria.websiteFilter}
                          onChange={(e) => setCriteria((prev) => ({ ...prev, websiteFilter: e.target.value as WebsiteFilterMode }))}
                          className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs"
                        >
                          {(Object.keys(WEBSITE_FILTER_LABELS) as WebsiteFilterMode[]).map((k) => (
                            <option key={k} value={k}>{WEBSITE_FILTER_LABELS[k]}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setWizardStep(2)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0E7A6E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0b665c]"
                  >
                    <span>Configurer le lot</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right sticky summary card */}
              <div className="lg:col-span-4 space-y-4">
                <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/15 bg-[#FAFCFB] dark:bg-white/[0.03] p-5 space-y-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">Votre recherche</h4>
                    <span className="rounded-full bg-[#D1FAE5] px-2.5 py-0.5 text-[11px] font-bold text-[#065F46]">
                      {criteria.targetCount} prospects
                    </span>
                  </div>
                  {[
                    { k: 'Scénario', v: SCENARIO_META[criteria.scenario].shortLabel },
                    { k: 'Localisations', v: criteria.locations.join(', ') || 'États-Unis' },
                    { k: 'Catégories principales', v: criteria.categories.length > 0 ? criteria.categories.join(', ') : 'Catégories qui convertissent le mieux' },
                    { k: 'Note et avis', v: `${criteria.minRating.toFixed(1)}★ · ${criteria.minReviews} avis min.` },
                    { k: 'Classement local', v: RANK_FILTER_LABELS[criteria.rankFilter] },
                    { k: 'Site web', v: WEBSITE_FILTER_LABELS[criteria.websiteFilter] },
                    { k: 'Coordonnées obligatoires', v: CONTACT_REQUIREMENT_LABELS[criteria.contactRequirement] },
                    { k: 'Audit inclus', v: 'Des facteurs à corriger pour chaque prospect' },
                  ].map((item) => (
                    <div key={item.k} className="border-b border-[#E5EAF1] dark:border-white/10 pb-2 last:border-0 last:pb-0">
                      <p className="text-[10px] font-semibold text-[#64748B]">{item.k}</p>
                      <p className="mt-0.5 font-bold text-[#14213D] dark:text-white">{item.v}</p>
                    </div>
                  ))}
                  <div className="rounded-xl border border-[#16B8A6]/35 bg-[#ECFDF5] dark:bg-[#072220] p-3 text-[#065F46] dark:text-[#2DD4BF]">
                    <p className="font-bold">✓ Prospects réservés pendant 1 mois</p>
                    <p className="mt-0.5 text-[11px] opacity-90">
                      À compter de leur réception, ces prospects ne seront proposés à aucun autre utilisateur pendant 1 mois.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Step 2: Configurer le lot (Screenshots 13-14) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#14213D] dark:text-white">Configurer le lot</h2>
                  <p className="text-xs text-[#64748B]">{criteria.targetCount} prospects à trouver et auditer</p>
                </div>

                <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] p-5 space-y-4">
                  <h4 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">Inclus dans le lot</h4>
                  <div className="flex items-center justify-between text-xs border-b border-[#E5EAF1] dark:border-white/10 pb-3">
                    <div>
                      <p className="font-bold text-[#14213D] dark:text-white">Découverte locale & filtrage</p>
                      <p className="text-[#64748B]">Jusqu’à {criteria.targetCount} établissements vérifiés selon vos critères</p>
                    </div>
                    <span className="rounded-full bg-[#D1FAE5] px-2.5 py-0.5 text-[11px] font-bold text-[#065F46]">Inclus</span>
                  </div>
                  <div className="flex items-center justify-between text-xs border-b border-[#E5EAF1] dark:border-white/10 pb-3">
                    <div>
                      <p className="font-bold text-[#14213D] dark:text-white">Audits complets & grille 25 points</p>
                      <p className="text-[#64748B]">Facteurs SEO local + comparaison concurrentielle + script commercial</p>
                    </div>
                    <span className="rounded-full bg-[#D1FAE5] px-2.5 py-0.5 text-[11px] font-bold text-[#065F46]">Inclus</span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF]">
                    <span>Accès administrateur</span>
                    <span>Illimité</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setWizardStep(1)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E7A6E] hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Modifier les paramètres</span>
                  </button>
                  <button
                    type="button"
                    disabled={launching}
                    onClick={() => void launchDiscovery()}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0E7A6E] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#0b665c] disabled:opacity-50"
                  >
                    {launching ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
                    <span>Trouver et auditer {criteria.targetCount} prospects</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-white/15 bg-[#FAFCFB] dark:bg-white/[0.03] p-5 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">Votre recherche</h4>
                  <span className="rounded-full bg-[#D1FAE5] px-2.5 py-0.5 font-bold text-[#065F46]">
                    {SCENARIO_META[criteria.scenario].shortLabel}
                  </span>
                </div>
                <p className="text-[#475569] dark:text-slate-300"><strong>Zone :</strong> {criteria.locations.join(', ')}</p>
                <p className="text-[#475569] dark:text-slate-300"><strong>Catégories :</strong> {criteria.categories.length > 0 ? criteria.categories.join(', ') : 'Meilleure conversion'}</p>
                <p className="text-[#475569] dark:text-slate-300"><strong>Note & avis :</strong> {criteria.minRating.toFixed(1)}★ · {criteria.minReviews} avis min.</p>
                <p className="text-[#475569] dark:text-slate-300"><strong>Classement :</strong> {RANK_FILTER_LABELS[criteria.rankFilter]}</p>
                <p className="text-[#475569] dark:text-slate-300"><strong>Site web :</strong> {WEBSITE_FILTER_LABELS[criteria.websiteFilter]}</p>
                <div className="rounded-xl border border-[#16B8A6]/35 bg-[#ECFDF5] dark:bg-[#072220] p-3 text-[#065F46] dark:text-[#2DD4BF] mt-2">
                  <p className="font-bold">Source de recherche :</p>
                  <p className="text-[11px] mt-0.5">
                    {mapsKeyAvailable
                      ? 'Google Places API (New) en temps réel activée côté serveur.'
                      : 'Aperçu interactif de démonstration prêt (connectez la clé Google Maps Platform pour des fiches temps réel).'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── MAIN LIST & LIVE DISCOVERY VIEW ──────────────────────────────── */}
      {view === 'list' && (
        <div className="space-y-5">
          {/* Top Header matching Screenshots 1, 3, 4 */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 text-[#0E7A6E]">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="rounded bg-[#0E7A6E] px-2 py-0.5 text-[10px] font-extrabold text-white">01</span>
                    <h1 className="font-display text-xl sm:text-2xl font-extrabold text-[#14213D] dark:text-white">
                      Prospection des clients
                    </h1>
                    <span className="rounded-full bg-[#F1F5F9] dark:bg-white/10 px-2 py-0.5 text-xs font-bold text-[#334155] dark:text-slate-200 tabular-nums">
                      {prospects.length}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#14213D] dark:text-slate-200">{agencyName}</span>
                    <span>·</span>
                    <span>Vos audits de visibilité locale, prêts à partager.</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setWizardStep(1);
                    setView('wizard');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#074E46] px-4 py-2 text-xs font-bold text-white hover:bg-[#063e38]"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Trouver des prospects</span>
                </button>
                <button
                  type="button"
                  onClick={() => setManualModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0E7A6E] px-4 py-2 text-xs font-bold text-white hover:bg-[#0b665c]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Auditer des prospects</span>
                </button>
              </div>
            </div>

            {(!mapsKeyAvailable || !geminiAvailable) && (
              <div className="mt-3 pt-3 border-t border-[#E5EAF1] dark:border-white/10 flex flex-wrap items-center gap-3 text-[11px] text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${mapsKeyAvailable ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                  {mapsKeyAvailable ? 'Google Places API active' : 'Google Maps API : mode aperçu'}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${geminiAvailable ? 'bg-emerald-500' : 'bg-amber-400'}`} />
                  {geminiAvailable ? 'Assistant IA Gemini actif' : 'Assistant : moteur LocalBoost'}
                </span>
                <span className="text-amber-700 dark:text-amber-300 font-semibold">
                  {noWebsiteCount} compte{noWebsiteCount > 1 ? 's' : ''} sans site web propre détecté{noWebsiteCount > 1 ? 's' : ''}
                </span>
              </div>
            )}
          </div>

          {/* ── LIVE DISCOVERY CONSOLE (Screenshots 15-22) ─────────────────── */}
          {selectedBatch && (
            <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-sm sm:text-base font-extrabold text-[#14213D] dark:text-white">
                      {selectedBatch.name}
                    </h3>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${selectedBatch.criteria.scenario === 'no_website' ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300' : 'bg-[#16B8A6]/15 text-[#0E7A6E]'}`}>
                      {SCENARIO_META[selectedBatch.criteria.scenario].shortLabel}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    {RANK_FILTER_LABELS[selectedBatch.criteria.rankFilter]} · {CONTACT_REQUIREMENT_LABELS[selectedBatch.criteria.contactRequirement]} · Note {selectedBatch.criteria.minRating.toFixed(1)}+ · {selectedBatch.deliveredCount}/{selectedBatch.criteria.targetCount} prêts
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowLiveMap((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                  >
                    {showLiveMap ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    <span>{showLiveMap ? 'Masquer la carte' : 'Afficher la carte'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveBatchId(selectedBatch.id)}
                    className="text-xs font-bold text-[#0E7A6E] underline-offset-2 hover:underline"
                  >
                    Voir les prospects de cette recherche
                  </button>
                </div>
              </div>

              {showLiveMap && (
                <div className="space-y-4 rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#FAFCFB] dark:bg-white/[0.02] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-extrabold text-[#14213D] dark:text-white">
                        La découverte en direct
                      </p>
                      <p className="text-[11px] text-[#64748B]">Suivez la recherche, de la zone au prospect</p>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${selectedBatch.status === 'running' ? 'bg-[#ECFDF5] text-[#0E7A6E]' : 'bg-[#F1F5F9] dark:bg-white/10 text-[#475569] dark:text-slate-200'}`}>
                      <span className={`h-2 w-2 rounded-full ${selectedBatch.status === 'running' ? 'bg-[#16B8A6] animate-pulse' : 'bg-[#0E7A6E]'}`} />
                      {selectedBatch.status === 'running' ? 'En direct · toutes les 3 s' : 'Recherche terminée'}
                    </span>
                  </div>

                  {/* 4 Live KPI Counters */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
                    {[
                      { label: 'Prospects examinés', val: selectedBatch.examinedCount },
                      { label: 'En qualification', val: selectedBatch.qualifyingCount },
                      { label: "En cours d'audit", val: selectedBatch.auditingCount },
                      { label: 'Livrés', val: `${selectedBatch.deliveredCount} / ${selectedBatch.criteria.targetCount}` },
                    ].map((kpi) => (
                      <div key={kpi.label} className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-3">
                        <p className="text-[10px] font-semibold text-[#64748B]">{kpi.label}</p>
                        <p className="mt-0.5 font-display text-xl font-extrabold text-[#14213D] dark:text-white">{kpi.val}</p>
                      </div>
                    ))}
                  </div>

                  {/* Map + Activity Feed */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                    <div className="xl:col-span-8">
                      <ProspectDiscoveryMap
                        batch={selectedBatch}
                        prospects={prospects}
                        selectedActivity={selectedBatch.activities.find((a) => a.id === inspectActivityId) || null}
                        followActivity={followActivity}
                        onToggleFollow={() => setFollowActivity((v) => !v)}
                        onResetView={() => setInspectActivityId('all')}
                        onSelectProspect={(p) => {
                          setReportProspectId(p.id);
                          setView('report');
                        }}
                      />
                    </div>

                    <div className="xl:col-span-4 flex flex-col gap-3">
                      <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-3 flex-1 max-h-[225px] overflow-y-auto space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                          <span>{selectedBatch.status === 'running' ? 'Recherches actives' : 'Dernières vérifications'}</span>
                          <span>{selectedBatch.activities.length}</span>
                        </div>
                        {selectedBatch.activities.map((act) => (
                          <button
                            key={act.id}
                            type="button"
                            onClick={() => setInspectActivityId(act.id)}
                            className={`w-full rounded-lg border p-2.5 text-left text-[11px] transition-colors ${
                              act.kind === 'delivered'
                                ? 'border-[#16B8A6]/35 bg-[#ECFDF5] dark:bg-[#072220]'
                                : act.kind === 'rejected'
                                ? 'border-rose-200 bg-rose-50/70 dark:bg-rose-950/20'
                                : 'border-[#E5EAF1] dark:border-white/10 hover:border-[#16B8A6]'
                            }`}
                          >
                            <p className="font-bold text-[#14213D] dark:text-white truncate">{act.category}</p>
                            <p className="text-[#475569] dark:text-slate-300 truncate">{act.businessName ? `${act.businessName} · ` : ''}{act.statusText}</p>
                            <p className="text-[10px] text-[#64748B] font-mono-data">
                              {act.gridProgress ? `${act.gridProgress} · ` : ''}Depuis {act.elapsedSec} s
                            </p>
                          </button>
                        ))}
                      </div>

                      <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-3 space-y-2 text-[11px]">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Inspecter une activité</p>
                        <select
                          value={inspectActivityId}
                          onChange={(e) => setInspectActivityId(e.target.value)}
                          className="w-full rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-2.5 py-1.5 text-xs"
                        >
                          <option value="all">Toute la zone</option>
                          {selectedBatch.activities.map((a) => (
                            <option key={a.id} value={a.id}>{a.category} — {a.statusText}</option>
                          ))}
                        </select>
                        <div className="pt-1 border-t border-[#E5EAF1] dark:border-white/10">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Vos critères</p>
                          <p className="mt-0.5 text-[#334155] dark:text-slate-200 font-medium">
                            {selectedBatch.criteria.minRating.toFixed(1)}+ étoiles · {selectedBatch.criteria.minReviews}+ avis · {WEBSITE_FILTER_LABELS[selectedBatch.criteria.websiteFilter]}
                          </p>
                          <p className="text-[10px] text-[#64748B] mt-0.5">
                            {selectedBatch.qualifyingCount} candidats en attente · {selectedBatch.rejectedCount} non retenus
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Legend matching screenshot 18 */}
                  <div className="flex flex-wrap items-center gap-4 text-[10px] font-semibold text-[#64748B] pt-1">
                    <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#0E7A6E]" /> Livrés</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#4F46E5]" /> En cours d&apos;audit</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Sans site web propre</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Non retenus</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── CAMPAIGN TABS & PROSPECTS TABLE ────────────────────────────── */}
          <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 space-y-4">
            {/* Actifs / Archivés */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl bg-[#F7F9FC] dark:bg-white/5 border border-[#E5EAF1] dark:border-white/10 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setArchiveTab('active')}
                  className={`rounded-lg px-3.5 py-1.5 ${archiveTab === 'active' ? 'bg-white dark:bg-[#0B1426] shadow-xs text-[#14213D] dark:text-white' : 'text-[#64748B]'}`}
                >
                  Actifs
                </button>
                <button
                  type="button"
                  onClick={() => setArchiveTab('archived')}
                  className={`rounded-lg px-3.5 py-1.5 ${archiveTab === 'archived' ? 'bg-white dark:bg-[#0B1426] shadow-xs text-[#14213D] dark:text-white' : 'text-[#64748B]'}`}
                >
                  Archivés
                </button>
              </div>

              <div className="inline-flex rounded-xl bg-[#F7F9FC] dark:bg-white/5 border border-[#E5EAF1] dark:border-white/10 p-1 text-[11px] font-bold">
                {[
                  { id: 'all' as const, label: 'Tous scénarios' },
                  { id: 'local_seo' as const, label: 'SEO Local' },
                  { id: 'no_website' as const, label: `Sans site web (${noWebsiteCount})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setScenarioFilter(f.id)}
                    className={`rounded-lg px-3 py-1.5 ${scenarioFilter === f.id ? 'bg-[#0E7A6E] text-white' : 'text-[#64748B]'}`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Horizontal batch selector pills */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setActiveBatchId('all')}
                className={`shrink-0 rounded-xl border px-3.5 py-2 text-xs font-bold ${
                  activeBatchId === 'all'
                    ? 'border-[#0E7A6E] bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E]'
                    : 'border-[#E5EAF1] dark:border-white/15 text-[#475569] dark:text-slate-300'
                }`}
              >
                Tous les prospects
              </button>
              {visibleBatches.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActiveBatchId(b.id)}
                  className={`shrink-0 rounded-xl border px-3.5 py-2 text-left text-[11px] transition-colors ${
                    activeBatchId === b.id
                      ? 'border-[#0E7A6E] bg-[#ECFDF5] dark:bg-[#072220]'
                      : 'border-[#E5EAF1] dark:border-white/15 hover:border-[#16B8A6]'
                  }`}
                >
                  <p className="font-bold text-[#14213D] dark:text-white truncate max-w-[260px]">{b.name}</p>
                  <p className="text-[10px] text-[#64748B]">
                    {SCENARIO_META[b.criteria.scenario].shortLabel} · {b.deliveredCount} livrés · {new Date(b.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </button>
              ))}
            </div>

            {/* Batch actions bar matching Screenshot 23 */}
            {activeBatchId !== 'all' && selectedBatch && (
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveBatchId('all')}
                  className="rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-1.5 text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                >
                  Gérer toute la liste
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBatches((prev) =>
                      prev.map((b) => (b.id === selectedBatch.id ? { ...b, archived: !b.archived } : b)),
                    );
                    flash(selectedBatch.archived ? 'Lot restauré.' : 'Lot archivé.');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 px-3 py-1.5 text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                >
                  {selectedBatch.archived ? <RotateCcw className="h-3 w-3" /> : <Archive className="h-3 w-3" />}
                  <span>{selectedBatch.archived ? 'Restaurer le lot' : 'Archiver le lot'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBatches((prev) => prev.filter((b) => b.id !== selectedBatch.id));
                    setProspects((prev) => prev.filter((p) => p.batchId !== selectedBatch.id));
                    setActiveBatchId('all');
                    flash('Campagne supprimée.');
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-300/70 px-3 py-1.5 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Supprimer la campagne</span>
                </button>
              </div>
            )}

            {/* Search + count + Export */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative flex-1 min-w-[220px] max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#64748B]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher par nom, métier ou ville…"
                  className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 pl-9 pr-3 py-2 text-xs text-[#14213D] dark:text-white focus:border-[#16B8A6] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-[#64748B] tabular-nums">
                  {filteredProspects.length} prospect{filteredProspects.length > 1 ? 's' : ''} sur {prospects.length}
                </span>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setExportOpen((v) => !v)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3 py-2 text-xs font-bold text-[#14213D] dark:text-white hover:border-[#16B8A6]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Exporter</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {exportOpen && (
                    <div className="absolute right-0 mt-1.5 w-48 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] p-1.5 shadow-xl z-20 text-xs">
                      <button type="button" onClick={() => handleExport('csv')} className="w-full text-left rounded-lg px-3 py-2 hover:bg-[#F7F9FC] dark:hover:bg-white/5">
                        Export CSV (Excel)
                      </button>
                      <button type="button" onClick={() => handleExport('json')} className="w-full text-left rounded-lg px-3 py-2 hover:bg-[#F7F9FC] dark:hover:bg-white/5">
                        Export JSON
                      </button>
                      <button type="button" onClick={() => handleExport('contacts')} className="w-full text-left rounded-lg px-3 py-2 hover:bg-[#F7F9FC] dark:hover:bg-white/5">
                        Copier téléphones & e-mails
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Table matching Screenshots 1, 24, 34 */}
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-xs">
                <thead className="border-b border-[#E5EAF1] dark:border-white/10 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  <tr>
                    <th className="py-2.5 pr-2 w-8">
                      <input
                        type="checkbox"
                        checked={filteredProspects.length > 0 && selectedIds.length === filteredProspects.length}
                        onChange={(e) => setSelectedIds(e.target.checked ? filteredProspects.map((p) => p.id) : [])}
                        aria-label="Sélectionner tout"
                      />
                    </th>
                    <th className="py-2.5 px-2">Établissement</th>
                    <th className="py-2.5 px-2">Site web</th>
                    <th className="py-2.5 px-2">État de l&apos;audit</th>
                    <th className="py-2.5 pl-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5EAF1] dark:divide-white/10">
                  {filteredProspects.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-[#64748B]">
                        Aucun prospect pour ces filtres. Cliquez sur <strong>« Trouver des prospects »</strong> pour lancer une recherche.
                      </td>
                    </tr>
                  ) : (
                    filteredProspects.map((p) => {
                      const webMeta = WEBSITE_PRESENCE_META[p.websitePresence];
                      const liveScore = computeAuditScore(p.auditFactors);
                      return (
                        <tr key={p.id} className="hover:bg-[#F7F9FC] dark:hover:bg-white/[0.02]">
                          <td className="py-3.5 pr-2">
                            <input
                              type="checkbox"
                              checked={selectedIds.includes(p.id)}
                              onChange={(e) =>
                                setSelectedIds((prev) =>
                                  e.target.checked ? [...prev, p.id] : prev.filter((id) => id !== p.id),
                                )
                              }
                            />
                          </td>
                          <td className="py-3.5 px-2">
                            <div className="flex items-start gap-3">
                              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[11px] font-extrabold text-white ${!p.hasOwnWebsite ? 'bg-amber-600' : 'bg-[#0E7A6E]'}`}>
                                {p.name.slice(0, 2).toUpperCase()}
                              </div>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="font-bold text-[#14213D] dark:text-white">{p.name}</span>
                                  <span className="rounded-full bg-[#ECFDF5] dark:bg-[#072220] px-2 py-0.5 text-[9px] font-bold text-[#0E7A6E]">
                                    Trouvé par LocalBoost
                                  </span>
                                  {!p.hasOwnWebsite && (
                                    <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[9px] font-bold text-amber-800 dark:text-amber-300">
                                      Sans site web propre
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-[#64748B]">
                                  {p.category} · <Star className="inline h-3 w-3 text-amber-500 -mt-0.5" /> {p.rating.toFixed(1)} ({p.reviewsCount} avis)
                                </p>
                                <p className="text-[10px] text-[#64748B] truncate max-w-[360px]">{p.address}</p>
                                <p className="font-mono-data text-[10px] text-[#334155] dark:text-slate-300">
                                  {p.phone || 'Téléphone N/C'} {p.email ? `· ${p.email}` : ''}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-2 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                webMeta.tone === 'ok'
                                  ? 'bg-emerald-500/15 text-emerald-700'
                                  : webMeta.tone === 'warn'
                                  ? 'bg-amber-500/15 text-amber-800'
                                  : 'bg-rose-500/15 text-rose-700'
                              }`}
                            >
                              <Globe className="h-3 w-3" />
                              {webMeta.label}
                            </span>
                            {p.websiteUrl && (
                              <p className="mt-1 text-[10px] text-[#64748B] truncate max-w-[140px]">
                                {p.websiteUrl.replace(/^https?:\/\//, '')}
                              </p>
                            )}
                          </td>
                          <td className="py-3.5 px-2 whitespace-nowrap">
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#ECFDF5] dark:bg-[#072220] px-2 py-1 text-[10px] font-bold text-[#0E7A6E]">
                              Prêt · {liveScore}/100
                            </span>
                            <p className="mt-0.5 text-[10px] font-mono-data text-[#64748B]">
                              Rang #{p.avgRank.toFixed(1)} vs #{p.competitor.avgRank.toFixed(1)}
                            </p>
                          </td>
                          <td className="py-3.5 pl-2">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setReportProspectId(p.id);
                                  setView('report');
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#16B8A6]/40 bg-[#F0FDFA] dark:bg-[#072220] px-2.5 py-1.5 text-[11px] font-bold text-[#0E7A6E] hover:bg-[#D1FAE5]"
                              >
                                <ExternalLink className="h-3 w-3" />
                                <span>Audit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setReportProspectId(p.id);
                                  setView('report');
                                  window.setTimeout(() => window.print(), 250);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 px-2.5 py-1.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                              >
                                <FileText className="h-3 w-3" />
                                <span>PDF</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setDashboardProspectId(p.id);
                                  setView('dashboard');
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 px-2.5 py-1.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                              >
                                <LayoutDashboard className="h-3 w-3" />
                                <span>Tableau de bord</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setSettingsProspectId(p.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 px-2 py-1.5 text-[11px] font-semibold text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]"
                                title="Réglages & argumentaire"
                              >
                                <Settings2 className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard?.writeText(buildProspectPitchScript(p)).catch(() => {});
                                  flash(`Script d’appel copié pour ${p.name}.`);
                                }}
                                className="rounded-lg border border-[#E5EAF1] dark:border-white/15 p-1.5 text-[#64748B] hover:text-[#0E7A6E]"
                                title="Copier l'argumentaire"
                              >
                                <Copy className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setProspects((prev) => prev.filter((item) => item.id !== p.id));
                                  flash('Prospect retiré.');
                                }}
                                className="rounded-lg border border-[#E5EAF1] dark:border-white/15 p-1.5 text-[#64748B] hover:text-rose-600"
                                title="Supprimer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── MANUAL AUDIT MODAL (+ Auditer des prospects) ─────────────────── */}
      {manualModalOpen && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center bg-[#0B1426]/60 backdrop-blur-sm p-4">
          <form
            onSubmit={handleManualAuditSubmit}
            className="w-full max-w-md rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">
                Auditer un établissement
              </h3>
              <button type="button" onClick={() => setManualModalOpen(false)} className="text-[#64748B]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-xs text-[#64748B]">
              Saisissez une fiche pour générer son rapport comparatif et détecter automatiquement si elle possède un site web propre.
            </p>
            <div className="space-y-3 text-xs">
              <input required value={mName} onChange={(e) => setMName(e.target.value)} placeholder="Nom de l'entreprise *" className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2.5" />
              <select value={mCategory} onChange={(e) => setMCategory(e.target.value)} className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2.5">
                {PROSPECT_CATEGORY_OPTIONS.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input value={mCity} onChange={(e) => setMCity(e.target.value)} placeholder="Ville / Adresse" className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2.5" />
              <input value={mPhone} onChange={(e) => setMPhone(e.target.value)} placeholder="Téléphone (optionnel)" className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2.5" />
              <input value={mWebsite} onChange={(e) => setMWebsite(e.target.value)} placeholder="Site web (laisser vide si aucun site)" className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2.5" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setManualModalOpen(false)} className="rounded-xl border border-[#E5EAF1] px-4 py-2 text-xs font-semibold text-[#64748B]">
                Annuler
              </button>
              <button type="submit" className="rounded-xl bg-[#0E7A6E] px-4 py-2 text-xs font-bold text-white hover:bg-[#0b665c]">
                Générer l&apos;audit
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ── PROSPECT SETTINGS / PITCH / CONVERT MODAL ────────────────────── */}
      {settingsProspect && (
        <div className="fixed inset-0 z-[85] flex items-center justify-center bg-[#0B1426]/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#14213D] dark:text-white">{settingsProspect.name}</h3>
                <p className="text-xs text-[#64748B]">
                  {settingsProspect.category} · {WEBSITE_PRESENCE_META[settingsProspect.websitePresence].label}
                </p>
              </div>
              <button type="button" onClick={() => setSettingsProspectId(null)} className="text-[#64748B]">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-bold mb-1">Statut commercial</label>
                <select
                  value={settingsProspect.pitchStatus}
                  onChange={(e) =>
                    setProspects((prev) =>
                      prev.map((p) => (p.id === settingsProspect.id ? { ...p, pitchStatus: e.target.value as ProspectPitchStatus } : p)),
                    )
                  }
                  className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2"
                >
                  <option value="new">Nouveau prospect</option>
                  <option value="contacted">Contacté</option>
                  <option value="replied">Réponse obtenue</option>
                  <option value="signed">Client signé</option>
                  <option value="archived">Archivé</option>
                </select>
              </div>
              <div>
                <label className="block font-bold mb-1">Argumentaire prêt à lire</label>
                <div className="rounded-xl border border-[#16B8A6]/30 bg-[#F0FDFA] dark:bg-[#072220] p-3 leading-relaxed text-[#14213D] dark:text-slate-200">
                  {buildProspectPitchScript(settingsProspect)}
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Notes internes</label>
                <textarea
                  rows={3}
                  value={settingsProspect.notes}
                  onChange={(e) =>
                    setProspects((prev) =>
                      prev.map((p) => (p.id === settingsProspect.id ? { ...p, notes: e.target.value } : p)),
                    )
                  }
                  placeholder="Date de rappel, interlocuteur, offre envoyée…"
                  className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3 py-2"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5EAF1] dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  setAssistantProspectId(settingsProspect.id);
                  setAssistantFactor(null);
                  setSettingsProspectId(null);
                  setAssistantOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#16B8A6]/40 bg-[#F0FDFA] px-3 py-2 text-xs font-bold text-[#0E7A6E]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Assistant IA</span>
              </button>
              <div className="flex items-center gap-2">
                {onCreateClientFromProspect && (
                  <button
                    type="button"
                    onClick={() => {
                      onCreateClientFromProspect(settingsProspect);
                      setSettingsProspectId(null);
                      flash(`« ${settingsProspect.name} » ajouté comme client.`);
                    }}
                    className="rounded-xl bg-[#0E7A6E] px-3.5 py-2 text-xs font-bold text-white"
                  >
                    Convertir en client
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSettingsProspectId(null)}
                  className="rounded-xl bg-[#14213D] px-4 py-2 text-xs font-bold text-white"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── AI ASSISTANT DRAWER ──────────────────────────────────────────── */}
      <ProspectAssistantDrawer
        open={assistantOpen}
        prospect={assistantProspect}
        factor={assistantFactor}
        onClose={() => setAssistantOpen(false)}
        onMarkFactorFixed={handleMarkFactorFixed}
      />
    </div>
  );
}
