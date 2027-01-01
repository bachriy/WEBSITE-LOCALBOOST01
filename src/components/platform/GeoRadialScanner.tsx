import { useEffect, useMemo, useState } from 'react';
import {
  CalendarClock,
  ChevronDown,
  Clock,
  Coins,
  ExternalLink,
  Eye,
  Loader2,
  MapPin,
  Radar,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  buildYouAndCompetitors,
  gridCreditCost,
  gridPointCount,
  hashSeed,
} from './localSeoIntelligenceData';
import {
  InteractiveStreetMap,
  type StreetMapCircle,
  type StreetMapPin,
} from './InteractiveStreetMap';

interface GeoRadialScannerProps {
  lang: Lang;
  businessName: string;
  businessAddress: string;
  keyword: string;
  onKeywordChange: (next: string) => void;
  credits: number;
  onAddCredits: (amount: number) => void;
  onScanComplete: (cost: number, label: string) => void;
}

interface ScanPoint {
  id: number;
  ring: number;
  indexInRing: number;
  x: number;
  y: number;
  lat: number;
  lng: number;
  rank: number;
}

interface OsmPlace {
  id: string;
  name: string;
  category: string;
  address: string;
  lat: number;
  lng: number;
  website?: string;
  phone?: string;
}

type AutoScheduleFreq = 'weekly' | 'biweekly' | 'monthly' | 'paused';

interface StoredGeoState {
  keywords: string[];
  scansCount: number;
  lastScanAt: string | null;
  scheduleFreq: AutoScheduleFreq;
  scheduleHour: string;
}

const STORAGE_PREFIX = 'localboost_geogrid_state_v2_';
const DISTANCE_STEPS = [0.1, 0.2, 0.35, 0.5, 0.75, 1, 1.2, 1.5, 2, 3, 5, 10, 15, 20, 30];

const KNOWN_CITY_COORDS: Array<{ match: RegExp; lat: number; lng: number }> = [
  { match: /versailles/i, lat: 48.804865, lng: 2.120355 },
  { match: /paris/i, lat: 48.856614, lng: 2.352222 },
  { match: /lyon|bron/i, lat: 45.764043, lng: 4.835659 },
  { match: /marseille/i, lat: 43.296482, lng: 5.36978 },
  { match: /toulouse/i, lat: 43.604652, lng: 1.444209 },
  { match: /bordeaux/i, lat: 44.837789, lng: -0.57918 },
  { match: /lille/i, lat: 50.62925, lng: 3.057256 },
  { match: /nantes/i, lat: 47.218371, lng: -1.553621 },
  { match: /nice/i, lat: 43.710173, lng: 7.261953 },
  { match: /montpellier/i, lat: 43.610769, lng: 3.876716 },
  { match: /austin/i, lat: 30.267153, lng: -97.743061 },
  { match: /chicago/i, lat: 41.895556, lng: -87.634722 },
  { match: /miami/i, lat: 25.76168, lng: -80.19179 },
  { match: /seattle/i, lat: 47.61015, lng: -122.33307 },
  { match: /new york/i, lat: 40.712776, lng: -74.005974 },
  { match: /london/i, lat: 51.507218, lng: -0.127586 },
  { match: /madrid/i, lat: 40.416775, lng: -3.70379 },
  { match: /barcelon/i, lat: 41.387397, lng: 2.168568 },
  { match: /rabat/i, lat: 34.020882, lng: -6.84165 },
  { match: /casablanca/i, lat: 33.57311, lng: -7.589843 },
];

function fallbackCoordsFor(address: string): { lat: number; lng: number } {
  const hit = KNOWN_CITY_COORDS.find((c) => c.match.test(address));
  return hit ? { lat: hit.lat, lng: hit.lng } : { lat: 48.804865, lng: 2.120355 };
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km}km`;
}

function pinPalette(rank: number, isCenter: boolean): { bg: string; text: string; ring: string } {
  if (isCenter) {
    return {
      bg: rank <= 3 ? '#10B981' : rank <= 10 ? '#F59E0B' : '#EF4444',
      text: '#FFFFFF',
      ring: '#2563EB',
    };
  }
  if (rank <= 3) return { bg: '#10B981', text: '#FFFFFF', ring: '#FFFFFF' };
  if (rank <= 10) return { bg: '#F59E0B', text: '#FFFFFF', ring: '#FFFFFF' };
  if (rank <= 20) return { bg: '#EF4444', text: '#FFFFFF', ring: '#FFFFFF' };
  return { bg: '#94A3B8', text: '#FFFFFF', ring: '#FFFFFF' };
}

function offsetLatLng(
  centerLat: number,
  centerLng: number,
  northKm: number,
  eastKm: number,
): { lat: number; lng: number } {
  const latDeg = northKm / 111.32;
  const cosLat = Math.max(0.2, Math.cos((centerLat * Math.PI) / 180));
  const lngDeg = eastKm / (111.32 * cosLat);
  return {
    lat: Number((centerLat + latDeg).toFixed(6)),
    lng: Number((centerLng + lngDeg).toFixed(6)),
  };
}

function buildGeodesicPoints(
  rings: number,
  spacingKm: number,
  centerLat: number,
  centerLng: number,
  seedStr: string,
): ScanPoint[] {
  const seed = hashSeed(seedStr);
  const points: ScanPoint[] = [];
  let id = 0;

  for (let row = -rings; row <= rings; row += 1) {
    for (let col = -rings; col <= rings; col += 1) {
      const dist = Math.hypot(row, col);
      const ring = Math.max(Math.abs(row), Math.abs(col));
      const x = rings === 0 ? 0 : col / rings;
      const y = rings === 0 ? 0 : row / rings;
      const { lat, lng } = offsetLatLng(centerLat, centerLng, -row * spacingKm, col * spacingKm);
      const noise = ((seed + (row + 10) * 19 + (col + 10) * 31) % 9) - 3;
      const raw = Math.round(1 + dist * 2.4 + noise * 0.7);
      const rank =
        ring === 0 ? Math.max(1, Math.min(7, 1 + (seed % 3))) : Math.max(1, Math.min(25, raw));
      points.push({
        id,
        ring,
        indexInRing: Math.abs(row) + Math.abs(col) + 1,
        x,
        y,
        lat,
        lng,
        rank,
      });
      id += 1;
    }
  }
  return points;
}

function loadGeoState(businessKey: string, initialKeyword: string): StoredGeoState {
  const fallback: StoredGeoState = {
    keywords: [initialKeyword || 'barber'],
    scansCount: 1,
    lastScanAt: new Date().toISOString(),
    scheduleFreq: 'weekly',
    scheduleHour: '08:00',
  };
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${businessKey}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StoredGeoState>;
    const kws = Array.isArray(parsed.keywords)
      ? parsed.keywords.filter((k) => typeof k === 'string' && k.trim().length > 0)
      : fallback.keywords;
    if (initialKeyword && !kws.includes(initialKeyword)) kws.unshift(initialKeyword);
    return {
      keywords: kws.length ? kws : fallback.keywords,
      scansCount: typeof parsed.scansCount === 'number' && parsed.scansCount >= 1 ? parsed.scansCount : 1,
      lastScanAt: typeof parsed.lastScanAt === 'string' ? parsed.lastScanAt : fallback.lastScanAt,
      scheduleFreq:
        parsed.scheduleFreq === 'weekly' ||
        parsed.scheduleFreq === 'biweekly' ||
        parsed.scheduleFreq === 'monthly' ||
        parsed.scheduleFreq === 'paused'
          ? parsed.scheduleFreq
          : 'weekly',
      scheduleHour: typeof parsed.scheduleHour === 'string' ? parsed.scheduleHour : '08:00',
    };
  } catch {
    return fallback;
  }
}

function formatRelativeScan(iso: string | null, lang: Lang): string {
  if (!iso) return lang === 'fr' ? 'Jamais' : 'Never';
  const diffMin = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (diffMin < 1) return lang === 'fr' ? 'À l’instant' : 'Just now';
  if (diffMin < 60) return lang === 'fr' ? `il y a ${diffMin} min` : `${diffMin}m ago`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return lang === 'fr' ? `il y a ${diffH} h` : `${diffH}h ago`;
  const diffD = Math.floor(diffH / 24);
  return lang === 'fr' ? `il y a ${diffD} j` : `${diffD}d ago`;
}

function nextScanLabel(freq: AutoScheduleFreq, hour: string, lang: Lang): string {
  if (freq === 'paused') return lang === 'fr' ? 'En pause' : 'Paused';
  if (freq === 'weekly') return lang === 'fr' ? `Hebdo · ${hour}` : `Weekly · ${hour}`;
  if (freq === 'biweekly') return lang === 'fr' ? `Bimensuel · ${hour}` : `Biweekly · ${hour}`;
  return lang === 'fr' ? `Mensuel · ${hour}` : `Monthly · ${hour}`;
}

export function GeoRadialScanner({
  lang,
  businessName,
  businessAddress,
  keyword,
  onKeywordChange,
  credits,
  onAddCredits,
  onScanComplete,
}: GeoRadialScannerProps) {
  const businessKey = useMemo(
    () => businessName.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 40) || 'default',
    [businessName],
  );

  const [geoState, setGeoState] = useState<StoredGeoState>(() => loadGeoState(businessKey, keyword));
  const [distIdx, setDistIdx] = useState(6); // 1.2km default matching reference scenario
  const [rings, setRings] = useState(3); // 3 rings = 49 points
  const [mode, setMode] = useState<'config' | 'scanning' | 'results'>('results');
  const [scanProgress, setScanProgress] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showCompetitorsPins, setShowCompetitorsPins] = useState(false);
  const [kwMenuOpen, setKwMenuOpen] = useState(false);
  const [newKwDraft, setNewKwDraft] = useState('');
  const [scheduleOpen, setScheduleOpen] = useState(false);

  // Interactive city/address override so users can test ANY real city (e.g. Versailles, Lyon, Austin...)
  const [addressOverride, setAddressOverride] = useState('');
  const [addressDraft, setAddressDraft] = useState('');
  const [addressEditorOpen, setAddressEditorOpen] = useState(false);

  const activeAddress = (addressOverride || businessAddress || 'Versailles, France').trim();
  const [center, setCenter] = useState<{ lat: number; lng: number }>(() => fallbackCoordsFor(activeAddress));
  const [resolvedLabel, setResolvedLabel] = useState<string>(activeAddress);
  const [geocoding, setGeocoding] = useState(false);
  const [geocodeError, setGeocodeError] = useState('');

  // Real nearby businesses from OpenStreetMap Overpass API
  const [osmPlaces, setOsmPlaces] = useState<OsmPlace[]>([]);
  const [osmLoading, setOsmLoading] = useState(false);
  const [osmLive, setOsmLive] = useState(false);

  // Sync geoState when switching client location
  useEffect(() => {
    setGeoState(loadGeoState(businessKey, keyword));
    setAddressOverride('');
    setSelectedId(null);
  }, [businessKey, keyword]);

  // Persist geoState
  useEffect(() => {
    try {
      window.localStorage.setItem(`${STORAGE_PREFIX}${businessKey}`, JSON.stringify(geoState));
    } catch {
      // ignore storage quota errors
    }
  }, [businessKey, geoState]);

  // Geocode active address via server proxy (/api/geocode -> Nominatim)
  useEffect(() => {
    let cancelled = false;
    const instant = fallbackCoordsFor(activeAddress);
    setCenter(instant);
    setResolvedLabel(activeAddress);
    setGeocoding(true);
    setGeocodeError('');

    fetch(`/api/geocode?q=${encodeURIComponent(activeAddress)}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('not_found');
        return (await res.json()) as { ok: boolean; lat: number; lng: number; displayName?: string };
      })
      .then((data) => {
        if (cancelled || !data.ok) return;
        setCenter({ lat: data.lat, lng: data.lng });
        const shortName = (data.displayName || activeAddress)
          .split(',')
          .slice(0, 3)
          .join(', ')
          .trim();
        setResolvedLabel(shortName || activeAddress);
      })
      .catch(() => {
        if (!cancelled) {
          setGeocodeError(
            lang === 'fr'
              ? 'Adresse exacte introuvable, centrage sur la ville.'
              : 'Exact address not found, centered on city.',
          );
        }
      })
      .finally(() => {
        if (!cancelled) setGeocoding(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeAddress, lang]);

  const spacingKm = DISTANCE_STEPS[distIdx];
  const totalPoints = gridPointCount(rings);
  const creditCost = gridCreditCost(rings);
  const radiusMeters = Math.max(800, Math.min(12000, Math.round(rings * spacingKm * 1100)));

  // Fetch REAL nearby businesses from OpenStreetMap Overpass API
  useEffect(() => {
    let cancelled = false;
    setOsmLoading(true);
    const params = new URLSearchParams({
      lat: String(center.lat),
      lng: String(center.lng),
      radius: String(Math.min(8000, Math.max(1500, radiusMeters))),
      keyword: keyword || businessName,
    });
    fetch(`/api/nearby-places?${params.toString()}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('overpass_err');
        return (await res.json()) as { ok: boolean; places?: OsmPlace[] };
      })
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data.places) ? data.places : [];
        setOsmPlaces(list);
        setOsmLive(list.length > 0);
      })
      .catch(() => {
        if (!cancelled) {
          setOsmPlaces([]);
          setOsmLive(false);
        }
      })
      .finally(() => {
        if (!cancelled) setOsmLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [center.lat, center.lng, keyword, businessName, radiusMeters]);

  const points = useMemo(
    () =>
      buildGeodesicPoints(
        rings,
        spacingKm,
        center.lat,
        center.lng,
        `${businessName}-${keyword}-${rings}-${spacingKm}-${center.lat.toFixed(2)}`,
      ),
    [rings, spacingKm, center.lat, center.lng, businessName, keyword],
  );

  const { competitors: fallbackCompetitors } = useMemo(
    () => buildYouAndCompetitors(businessName, activeAddress, keyword),
    [businessName, activeAddress, keyword],
  );

  const centerPoint = points.find((p) => p.ring === 0) || points[0];
  const selectedPoint = selectedId !== null ? points.find((p) => p.id === selectedId) || null : null;

  const top3Count = points.filter((p) => p.rank <= 3).length;
  const top10Count = points.filter((p) => p.rank <= 10).length;
  const withResultsCount = points.filter((p) => p.rank <= 20).length;
  const foundPoints = points.filter((p) => p.rank <= 20);
  const avgRank = foundPoints.length
    ? (foundPoints.reduce((sum, p) => sum + p.rank, 0) / foundPoints.length).toFixed(1)
    : '20+';

  const startScan = () => {
    setSelectedId(null);
    setScanProgress(0);
    setMode('scanning');
  };

  useEffect(() => {
    if (mode !== 'scanning') return;
    const interval = window.setInterval(() => {
      setScanProgress((prev) => {
        const next = Math.min(totalPoints, prev + Math.max(2, Math.ceil(totalPoints / 14)));
        if (next >= totalPoints) {
          window.clearInterval(interval);
          window.setTimeout(() => {
            setGeoState((prevState) => ({
              ...prevState,
              scansCount: prevState.scansCount + 1,
              lastScanAt: new Date().toISOString(),
            }));
            setMode('results');
            setSelectedId(centerPoint?.id ?? null);
            onScanComplete(
              creditCost,
              lang === 'fr'
                ? `Scan Géo-Grille « ${keyword} » (${totalPoints} pts) terminé`
                : `Geo-grid scan "${keyword}" (${totalPoints} pts) completed`,
            );
          }, 260);
        }
        return next;
      });
    }, 95);
    return () => window.clearInterval(interval);
  }, [mode, totalPoints, centerPoint?.id, creditCost, keyword, lang, onScanComplete]);

  const handleAddKeyword = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newKwDraft.trim();
    if (!cleaned) return;
    setGeoState((prev) => ({
      ...prev,
      keywords: prev.keywords.includes(cleaned) ? prev.keywords : [cleaned, ...prev.keywords],
    }));
    onKeywordChange(cleaned);
    setNewKwDraft('');
    setKwMenuOpen(false);
    setSelectedId(null);
  };

  const handleRemoveKeyword = (kw: string) => {
    if (geoState.keywords.length <= 1) return;
    const nextList = geoState.keywords.filter((item) => item !== kw);
    setGeoState((prev) => ({ ...prev, keywords: nextList }));
    if (keyword === kw) onKeywordChange(nextList[0]);
  };

  const handleApplyAddress = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = addressDraft.trim();
    if (cleaned.length < 2) return;
    setAddressOverride(cleaned);
    setAddressEditorOpen(false);
    setSelectedId(null);
  };

  // Build ranked local pack list for the clicked pin — using REAL OpenStreetMap businesses when available!
  const localPackAtPoint = useMemo(() => {
    if (!selectedPoint) return [];
    const realPool = osmPlaces.map((p) => ({
      name: p.name,
      address: p.address,
      category: p.category,
      lat: p.lat,
      lng: p.lng,
      isRealOsm: true,
    }));
    const demoPool = fallbackCompetitors.map((c) => ({
      name: c.name,
      address: c.address || '',
      category: c.primaryCategory || '',
      lat: center.lat,
      lng: center.lng,
      isRealOsm: false,
    }));
    const combinedPool = realPool.length >= 4 ? [...realPool, ...demoPool] : demoPool;

    const seed = hashSeed(`${selectedPoint.id}-${keyword}`);
    const rotated = combinedPool
      .map((item, i) => ({ item, score: (seed + i * 37) % 100 }))
      .sort((a, b) => a.score - b.score)
      .map((x) => x.item);

    const list: Array<{
      rank: number;
      name: string;
      address?: string;
      isYou?: boolean;
      isRealOsm?: boolean;
      delta?: number;
      isNew?: boolean;
      lat?: number;
      lng?: number;
    }> = [];
    const targetRank = Math.min(13, selectedPoint.rank);
    let rIdx = 0;
    for (let pos = 1; pos <= 13; pos += 1) {
      if (pos === targetRank) {
        list.push({
          rank: pos,
          name: businessName,
          address: activeAddress,
          isYou: true,
          delta: (seed % 5) - 2,
          lat: center.lat,
          lng: center.lng,
        });
      } else {
        const comp = rotated[rIdx % rotated.length];
        rIdx += 1;
        const roll = (seed + pos * 17) % 7;
        list.push({
          rank: pos,
          name: comp.name,
          address: comp.address,
          isRealOsm: comp.isRealOsm,
          lat: comp.lat,
          lng: comp.lng,
          delta: roll === 0 ? 2 : roll === 1 ? -1 : roll === 2 ? 1 : roll === 3 ? -2 : 0,
          isNew: pos >= 9 && roll === 4,
        });
      }
    }
    return list;
  }, [selectedPoint, osmPlaces, fallbackCompetitors, keyword, businessName, activeAddress, center.lat, center.lng]);

  // Build Leaflet pins for Results & Scanning modes
  const resultPins = useMemo<StreetMapPin[]>(() => {
    const out: StreetMapPin[] = [];

    // Grid ranking pins at exact geodesic lat/lng
    for (const pt of points) {
      const isCenter = pt.ring === 0;
      const isSelected = selectedPoint?.id === pt.id;
      const pal = pinPalette(pt.rank, isCenter);
      const size = isCenter ? 36 : rings <= 3 ? 28 : 22;
      const label = pt.rank > 20 ? '20+' : String(pt.rank);
      const fontSize = pt.rank > 20 ? 9 : isCenter ? 12 : rings <= 3 ? 11 : 9;
      const outerHalo = isCenter
        ? `<div style="position:absolute;inset:-7px;border-radius:9999px;background:rgba(37,99,235,0.22);border:2px solid #2563EB;"></div>`
        : isSelected
        ? `<div style="position:absolute;inset:-6px;border-radius:9999px;border:2.5px solid #14213D;box-shadow:0 0 0 2px #FFFFFF;"></div>`
        : '';

      out.push({
        id: `pt-${pt.id}`,
        lat: pt.lat,
        lng: pt.lng,
        size: [size, size],
        zIndexOffset: isCenter ? 600 : isSelected ? 500 : 100 - pt.ring * 5,
        title: `#${pt.rank} · ${pt.lat.toFixed(4)}, ${pt.lng.toFixed(4)}`,
        html: `
          <div style="position:relative;width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;cursor:pointer;">
            ${outerHalo}
            <div style="position:relative;width:${size}px;height:${size}px;border-radius:9999px;background:${pal.bg};color:${pal.text};border:${isCenter ? 3 : 2}px solid ${isCenter ? '#2563EB' : '#FFFFFF'};box-shadow:0 3px 10px rgba(15,23,42,0.28);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:${fontSize}px;line-height:1;">
              ${escapeHtml(label)}
            </div>
          </div>`,
        onClick: () => setSelectedId(pt.id),
      });
    }

    // Real nearby competitor pills when toggled on
    if (showCompetitorsPins) {
      const compMarkers: Array<{ id: string; name: string; lat: number; lng: number; isReal: boolean }> =
        osmPlaces.length > 0
          ? osmPlaces.slice(0, 10).map((p) => ({
              id: p.id,
              name: p.name,
              lat: p.lat,
              lng: p.lng,
              isReal: true,
            }))
          : fallbackCompetitors.slice(0, 6).map((c, idx) => {
              const angle = (idx / 6) * Math.PI * 2 + 0.4;
              const dist = Math.max(0.8, spacingKm * 1.4);
              const pos = offsetLatLng(center.lat, center.lng, Math.sin(angle) * dist, Math.cos(angle) * dist);
              return { id: c.id, name: c.name, lat: pos.lat, lng: pos.lng, isReal: false };
            });

      for (const cm of compMarkers) {
        const short = cm.name.length > 18 ? `${cm.name.slice(0, 17)}…` : cm.name;
        const badgeColor = cm.isReal ? '#0F172A' : '#475569';
        const dotColor = cm.isReal ? '#10B981' : '#F59E0B';
        out.push({
          id: `comp-${cm.id}`,
          lat: cm.lat,
          lng: cm.lng,
          size: [140, 26],
          anchor: [70, 32],
          zIndexOffset: 300,
          title: `${cm.name}${cm.isReal ? ' (OpenStreetMap)' : ''}`,
          html: `
            <div style="display:inline-flex;align-items:center;gap:5px;max-width:140px;padding:4px 8px;border-radius:9999px;background:${badgeColor};color:#FFFFFF;font-size:10px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 4px 12px rgba(15,23,42,0.35);border:1.5px solid rgba(255,255,255,0.85);">
              <span style="width:6px;height:6px;border-radius:9999px;background:${dotColor};flex-shrink:0;"></span>
              <span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(short)}</span>
            </div>`,
        });
      }
    }

    return out;
  }, [points, selectedPoint, rings, showCompetitorsPins, osmPlaces, fallbackCompetitors, spacingKm, center.lat, center.lng]);

  // Preview pins for Config mode
  const configPins = useMemo<StreetMapPin[]>(() => {
    return points.slice(0, 169).map((pt) => {
      const isCenter = pt.ring === 0;
      const size = isCenter ? 24 : 11;
      return {
        id: `cfg-${pt.id}`,
        lat: pt.lat,
        lng: pt.lng,
        size: [size, size],
        zIndexOffset: isCenter ? 200 : 10,
        html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${isCenter ? '#2563EB' : '#10B981'};border:${isCenter ? 3 : 2}px solid #FFFFFF;box-shadow:0 2px 6px rgba(15,23,42,0.28);"></div>`,
      };
    });
  }, [points]);

  const configCircles = useMemo<StreetMapCircle[]>(
    () => [
      {
        id: 'scan-radius',
        lat: center.lat,
        lng: center.lng,
        radiusMeters: rings * spacingKm * 1000,
        color: '#0E7A6E',
        weight: 1.5,
        dashArray: '6 5',
        fillColor: '#16B8A6',
        fillOpacity: 0.08,
      },
    ],
    [center.lat, center.lng, rings, spacingKm],
  );

  const fitBoundsPoints = useMemo(
    () => points.map((p) => ({ lat: p.lat, lng: p.lng })),
    [points],
  );
  const fitKey = `${center.lat.toFixed(4)}:${center.lng.toFixed(4)}:${rings}:${spacingKm}:${mode}`;

  return (
    <div className="space-y-4">
      {/* Top Toolbar: Keyword selector (+ Add) · Live Scan Meta · Auto Schedule · Config */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setKwMenuOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3.5 py-2 text-xs font-bold text-[#14213D] dark:text-white shadow-xs hover:border-[#16B8A6] transition-colors"
            >
              <Search className="h-3.5 w-3.5 text-[#16B8A6]" />
              <span>{keyword || geoState.keywords[0]}</span>
              <span className="rounded bg-[#F1F5F9] dark:bg-white/10 px-1.5 py-0.5 font-mono-data text-[10px] text-[#0E7A6E] dark:text-[#2DD4BF]">
                #{avgRank}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
            </button>

            {kwMenuOpen && (
              <div className="absolute left-0 top-full mt-1.5 z-[600] w-72 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0F1B33] p-2 shadow-2xl space-y-2">
                <div className="space-y-0.5 max-h-44 overflow-y-auto">
                  {geoState.keywords.map((opt) => (
                    <div
                      key={opt}
                      className={`flex items-center justify-between gap-1 rounded-lg px-2 py-1.5 text-xs ${
                        opt === keyword
                          ? 'bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF] font-bold'
                          : 'text-[#14213D] dark:text-slate-200 hover:bg-[#F7F9FC] dark:hover:bg-white/10 font-semibold'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onKeywordChange(opt);
                          setKwMenuOpen(false);
                          setSelectedId(null);
                        }}
                        className="flex-1 text-left truncate px-1"
                      >
                        {opt}
                      </button>
                      {geoState.keywords.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveKeyword(opt)}
                          className="p-1 text-slate-400 hover:text-rose-500"
                          title={lang === 'fr' ? 'Supprimer' : 'Remove'}
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <form onSubmit={handleAddKeyword} className="pt-2 border-t border-[#E5EAF1] dark:border-white/10 flex gap-1.5">
                  <input
                    type="text"
                    value={newKwDraft}
                    onChange={(e) => setNewKwDraft(e.target.value)}
                    placeholder={lang === 'fr' ? 'Ex. nettoyage de vitre versailles' : 'Add keyword…'}
                    className="flex-1 min-w-0 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0B1426] px-2.5 py-1.5 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0E7A6E] hover:bg-[#0b665c] px-2.5 py-1.5 text-xs font-bold text-white shrink-0"
                  >
                    +
                  </button>
                </form>
              </div>
            )}
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[10px] font-bold ${
              osmLive
                ? 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-white/5 text-[#64748B] dark:text-slate-300'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${osmLive ? 'bg-emerald-500' : 'bg-slate-400'}`} />
            {osmLoading
              ? lang === 'fr' ? 'Recherche locale…' : 'Scanning area…'
              : osmLive
              ? `OpenStreetMap · ${osmPlaces.length} lieux réels`
              : lang === 'fr' ? 'Carte réelle OSM' : 'Real OSM Map'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-[#64748B] dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {lang === 'fr' ? 'Dernier scan' : 'Last scan'} :{' '}
            <strong className="text-[#14213D] dark:text-white">{formatRelativeScan(geoState.lastScanAt, lang)}</strong>
          </span>
          <span>
            Scans : <strong className="text-[#14213D] dark:text-white">{geoState.scansCount}</strong>
          </span>

          {/* Auto-scan scheduler matching video transcript workflow */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setScheduleOpen((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-2.5 py-1.5 text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF] hover:border-[#16B8A6]"
            >
              <CalendarClock className="h-3.5 w-3.5" />
              <span>{nextScanLabel(geoState.scheduleFreq, geoState.scheduleHour, lang)}</span>
            </button>

            {scheduleOpen && (
              <div className="absolute right-0 top-full mt-1.5 z-[600] w-60 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0F1B33] p-3 shadow-2xl space-y-3 text-left">
                <p className="text-xs font-extrabold text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Suivi automatique' : 'Auto-scan schedule'}
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  {(
                    [
                      ['weekly', lang === 'fr' ? 'Hebdo' : 'Weekly'],
                      ['biweekly', lang === 'fr' ? 'Bimensuel' : 'Biweekly'],
                      ['monthly', lang === 'fr' ? 'Mensuel' : 'Monthly'],
                      ['paused', lang === 'fr' ? 'En pause' : 'Paused'],
                    ] as const
                  ).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setGeoState((prev) => ({ ...prev, scheduleFreq: val }))}
                      className={`rounded-lg px-2 py-1.5 text-[11px] font-bold border transition-colors ${
                        geoState.scheduleFreq === val
                          ? 'border-[#0E7A6E] bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF]'
                          : 'border-[#E5EAF1] dark:border-white/10 text-[#475569] dark:text-slate-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {geoState.scheduleFreq !== 'paused' && (
                  <label className="flex items-center justify-between text-[11px] text-[#475569] dark:text-slate-300">
                    <span>{lang === 'fr' ? 'Heure de scan' : 'Scan hour'}</span>
                    <select
                      value={geoState.scheduleHour}
                      onChange={(e) => setGeoState((prev) => ({ ...prev, scheduleHour: e.target.value }))}
                      className="rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0B1426] px-2 py-1 text-[11px] text-[#14213D] dark:text-white"
                    >
                      {['06:00', '08:00', '10:00', '14:00', '18:00', '22:00'].map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </label>
                )}
                <button
                  type="button"
                  onClick={() => setScheduleOpen(false)}
                  className="w-full rounded-lg bg-[#0E7A6E] hover:bg-[#0b665c] py-1.5 text-[11px] font-bold text-white"
                >
                  {lang === 'fr' ? 'Enregistrer' : 'Save'}
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMode(mode === 'config' ? 'results' : 'config')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E7A6E] hover:bg-[#0b665c] px-3 py-1.5 text-xs font-bold text-white transition-colors"
          >
            <Radar className="h-3.5 w-3.5" />
            <span>
              {mode === 'config'
                ? lang === 'fr' ? 'Voir la carte' : 'View map'
                : lang === 'fr' ? 'Configurer un scan' : 'Configure scan'}
            </span>
          </button>
        </div>
      </div>

      {/* Mode 1: Pre-scan configuration screen with REAL interactive preview map */}
      {mode === 'config' && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] dark:border-white/10 overflow-hidden relative">
            <InteractiveStreetMap
              center={center}
              fitBoundsPoints={fitBoundsPoints}
              fitKey={fitKey}
              pins={configPins}
              circles={configCircles}
              heightClass="h-[380px] sm:h-[420px]"
            />
            <div className="absolute left-3 top-3 z-[500] rounded-lg border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#0F1B33]/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-[#14213D] dark:text-white shadow-sm inline-flex items-center gap-1.5 max-w-[75%]">
              <MapPin className="h-3.5 w-3.5 text-[#0E7A6E] shrink-0" />
              <span className="truncate">{resolvedLabel}</span>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#14213D] dark:text-white leading-snug">
                {lang === 'fr' ? `Où vous situez-vous pour « ${keyword} » ?` : `Where do you rank for "${keyword}"?`}
              </h3>
              <p className="text-xs text-[#64748B] dark:text-slate-400 mt-1">
                {lang === 'fr'
                  ? `Ajustez la zone réelle autour de ${resolvedLabel}.`
                  : `Adjust the real geographic grid around ${resolvedLabel}.`}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14213D] dark:text-white mb-1.5">
                {lang === 'fr' ? 'Mot-clé ciblé' : 'Target keyword'}
              </label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => onKeywordChange(e.target.value)}
                className="w-full rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-white/5 px-3.5 py-2.5 text-sm text-[#14213D] dark:text-white"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Espacement des points' : 'Point spacing'}
                </span>
                <span className="text-[#0E7A6E] dark:text-[#2DD4BF] font-mono-data">{formatDistance(spacingKm)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={DISTANCE_STEPS.length - 1}
                value={distIdx}
                onChange={(e) => setDistIdx(Number(e.target.value))}
                className="w-full accent-[#0E7A6E]"
              />
              <div className="flex justify-between text-[10px] text-[#64748B] mt-1">
                <span>100m</span>
                <span>30km</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-[#14213D] dark:text-white">
                  {lang === 'fr' ? 'Nombre d’anneaux' : 'Number of rings'}
                </span>
                <span className="text-[#0E7A6E] dark:text-[#2DD4BF] font-mono-data">
                  {rings} {lang === 'fr' ? 'anneaux' : 'rings'}
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={10}
                value={rings}
                onChange={(e) => setRings(Number(e.target.value))}
                className="w-full accent-[#0E7A6E]"
              />
              <div className="flex justify-between text-[10px] text-[#64748B] mt-1">
                <span>2</span>
                <span>10</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#ECFDF5] dark:bg-[#072220] border border-[#16B8A6]/35 px-4 py-3 flex items-center justify-between text-xs tabular-nums">
              <span className="font-semibold text-[#065F46] dark:text-teal-200">
                {totalPoints} points · {rings} {lang === 'fr' ? 'anneaux' : 'rings'}
              </span>
              <span className="font-mono-data font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF] inline-flex items-center gap-1">
                <Coins className="h-3.5 w-3.5 text-[#F4B942]" />
                {creditCost} {lang === 'fr' ? 'crédits' : 'credits'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={startScan}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E7A6E] hover:bg-[#0b665c] px-5 py-3 text-sm font-bold text-white"
              >
                <Radar className="h-4 w-4" />
                <span>{lang === 'fr' ? `Lancer le scan (${creditCost})` : `Run scan (${creditCost})`}</span>
              </button>
              {credits < creditCost && (
                <button
                  type="button"
                  onClick={() => onAddCredits(200)}
                  className="rounded-xl border border-[#16B8A6] px-3 py-3 text-xs font-bold text-[#0E7A6E] dark:text-[#2DD4BF]"
                >
                  +200
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Animated scan directly over the live street map */}
      {mode === 'scanning' && (
        <div className="relative rounded-2xl border border-[#E5EAF1] dark:border-white/10 overflow-hidden">
          <InteractiveStreetMap
            center={center}
            fitBoundsPoints={fitBoundsPoints}
            fitKey={fitKey}
            pins={configPins}
            circles={configCircles}
            heightClass="h-[520px] sm:h-[560px]"
            showZoomControls={false}
          />
          <div className="absolute inset-0 z-[500] bg-white/75 dark:bg-[#070E1C]/80 backdrop-blur-[3px] flex flex-col items-center justify-center text-center p-6 space-y-5">
            <div className="w-full max-w-md h-2 rounded-full bg-[#E5EAF1] dark:bg-white/15 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-150"
                style={{ width: `${Math.round((scanProgress / Math.max(1, totalPoints)) * 100)}%` }}
              />
            </div>
            <div className="relative h-20 w-20 flex items-center justify-center">
              <span className="absolute inset-0 rounded-full border-4 border-emerald-500/25 animate-ping" />
              <span className="h-14 w-14 rounded-full bg-[#0E7A6E] text-white flex items-center justify-center shadow-lg">
                <Loader2 className="h-7 w-7 animate-spin" />
              </span>
            </div>
            <div className="space-y-1">
              <p className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
                {lang === 'fr' ? 'Scan des coordonnées GPS en cours' : 'Scanning GPS coordinates'}{' '}
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono-data text-xs text-emerald-700 dark:text-emerald-300">
                  {scanProgress}/{totalPoints}
                </span>
              </p>
              <p className="text-xs text-[#475569] dark:text-slate-300">
                {resolvedLabel} · {keyword}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mode 3: Full-Width REAL Interactive Street Map + Pin-Click Drawer */}
      {mode === 'results' && (
        <div className="space-y-4">
          <div className="relative rounded-2xl border border-[#E5EAF1] dark:border-white/10 overflow-hidden shadow-xs">
            {/* Top-left geocoded location pill + quick city jump */}
            <div className="absolute left-3.5 top-3.5 z-[500] flex flex-col gap-1.5 max-w-[calc(100%-5rem)]">
              <button
                type="button"
                onClick={() => {
                  setAddressDraft(activeAddress);
                  setAddressEditorOpen((v) => !v);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#0F1B33]/95 backdrop-blur-md px-3 py-1.5 text-[11px] font-bold text-[#14213D] dark:text-white shadow-md hover:border-[#16B8A6] transition-colors max-w-full"
                title={lang === 'fr' ? 'Changer de ville ou d’adresse' : 'Change city or address'}
              >
                {geocoding ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#16B8A6] shrink-0" />
                ) : (
                  <MapPin className="h-3.5 w-3.5 text-[#0E7A6E] shrink-0" />
                )}
                <span className="truncate">{resolvedLabel}</span>
                <span className="hidden sm:inline font-mono-data text-[10px] font-medium text-[#64748B] dark:text-slate-400 shrink-0">
                  {center.lat.toFixed(4)}, {center.lng.toFixed(4)}
                </span>
              </button>

              {addressEditorOpen && (
                <form
                  onSubmit={handleApplyAddress}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/98 dark:bg-[#0F1B33]/98 backdrop-blur-md p-1.5 shadow-xl w-72 sm:w-80"
                >
                  <input
                    type="text"
                    value={addressDraft}
                    onChange={(e) => setAddressDraft(e.target.value)}
                    placeholder={lang === 'fr' ? 'Ex. Versailles, France ou Lyon' : 'e.g. Versailles, France'}
                    className="flex-1 min-w-0 rounded-lg border border-[#E5EAF1] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0B1426] px-2.5 py-1.5 text-xs text-[#14213D] dark:text-white focus:outline-none focus:border-[#16B8A6]"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0E7A6E] hover:bg-[#0b665c] px-2.5 py-1.5 text-xs font-bold text-white shrink-0"
                  >
                    OK
                  </button>
                  <button
                    type="button"
                    onClick={() => setAddressEditorOpen(false)}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                    aria-label="Fermer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}

              {geocodeError && (
                <span className="inline-flex w-fit rounded-lg border border-amber-300 bg-amber-50/95 px-2.5 py-1 text-[10px] font-semibold text-amber-800 shadow-xs">
                  {geocodeError}
                </span>
              )}
            </div>

            <InteractiveStreetMap
              center={center}
              fitBoundsPoints={fitBoundsPoints}
              fitKey={fitKey}
              pins={resultPins}
              heightClass="h-[520px] sm:h-[580px]"
              controlsTopClass="top-3.5"
              focusPoint={
                selectedPoint
                  ? { lat: selectedPoint.lat, lng: selectedPoint.lng, key: `focus-${selectedPoint.id}` }
                  : null
              }
            />

            {/* Bottom Legend Bar + Concurrents Toggle (matching reference screenshot) */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[500] max-w-[calc(100%-1.5rem)] flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#0F1B33]/95 backdrop-blur-md px-4 py-2 text-[11px] font-semibold text-[#14213D] dark:text-white shadow-lg">
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" /> #1–3
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" /> #4–10
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" /> #11–20
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-2.5 w-2.5 rounded-full bg-[#94A3B8]" /> {lang === 'fr' ? 'Hors top 20' : '20+'}
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" /> {lang === 'fr' ? 'Votre établissement' : 'Your business'}
              </span>
              <span className="hidden sm:inline-block h-3.5 w-px bg-slate-200 dark:bg-white/15" />
              <button
                type="button"
                onClick={() => setShowCompetitorsPins((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 transition-colors whitespace-nowrap ${
                  showCompetitorsPins
                    ? 'bg-[#14213D] dark:bg-[#16B8A6] text-white dark:text-[#0B1426]'
                    : 'text-[#64748B] dark:text-slate-300 hover:text-[#14213D] dark:hover:text-white'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>
                  {lang === 'fr' ? 'Concurrents' : 'Competitors'}
                  {osmLive ? ` (${Math.min(10, osmPlaces.length)})` : ''}
                </span>
              </button>
            </div>

            {/* Pin-Click Side Drawer */}
            {selectedPoint && (
              <aside className="absolute right-4 top-32 bottom-16 z-[520] w-72 sm:w-80 rounded-2xl border border-slate-200 dark:border-white/15 bg-white/98 dark:bg-[#0F1B33]/98 backdrop-blur-md shadow-2xl flex flex-col overflow-hidden text-[#14213D] dark:text-white">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="h-9 w-9 rounded-full flex items-center justify-center text-sm font-extrabold text-white shrink-0 shadow-xs"
                      style={{ backgroundColor: pinPalette(selectedPoint.rank, selectedPoint.ring === 0).bg }}
                    >
                      {selectedPoint.rank > 20 ? '20+' : selectedPoint.rank}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-extrabold truncate">
                        {lang === 'fr' ? 'Classé' : 'Ranked'}{' '}
                        {selectedPoint.rank > 20 ? '20+' : `#${selectedPoint.rank}`}
                      </p>
                      <p className="text-[10px] font-mono-data text-[#64748B] dark:text-slate-400 truncate">
                        {selectedPoint.lat.toFixed(5)}, {selectedPoint.lng.toFixed(5)}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="h-7 w-7 rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-center text-[#64748B] dark:text-slate-300 shrink-0"
                    aria-label="Fermer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="px-4 py-2 bg-slate-50 dark:bg-white/5 border-b border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                    {osmLive
                      ? lang === 'fr' ? 'Entreprises proches (OSM)' : 'Nearby places (OSM)'
                      : lang === 'fr' ? 'Résultats à ce point' : 'Results at this point'}
                  </span>
                  <a
                    href={`https://www.google.com/maps/search/${encodeURIComponent(keyword)}/@${selectedPoint.lat},${selectedPoint.lng},15z`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0E7A6E] dark:text-[#2DD4BF] hover:underline shrink-0"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-white/5 px-2 py-1">
                  {localPackAtPoint.map((row) => (
                    <div
                      key={`${row.rank}-${row.name}`}
                      className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs ${
                        row.isYou
                          ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-900 dark:text-blue-200 font-bold'
                          : 'text-[#334155] dark:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-4 text-[11px] font-mono-data text-[#64748B] dark:text-slate-400 shrink-0">
                          {row.rank}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate leading-tight">{row.name}</p>
                          {row.address && (
                            <p className="text-[10px] text-[#64748B] dark:text-slate-400 truncate">{row.address}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {row.isRealOsm && !row.isYou && (
                          <span className="rounded bg-emerald-100 dark:bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-700 dark:text-emerald-300">
                            OSM
                          </span>
                        )}
                        {!row.isRealOsm && row.isNew && (
                          <span className="rounded bg-emerald-100 dark:bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-700 dark:text-emerald-300">
                            NEW
                          </span>
                        )}
                        {row.isYou && (
                          <span className="rounded bg-blue-600/15 dark:bg-blue-400/20 px-1.5 py-0.5 text-[9px] font-extrabold text-blue-700 dark:text-blue-200">
                            {lang === 'fr' ? 'Vous' : 'You'}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </aside>
            )}
          </div>

          {/* Transparent Data-Source Strip */}
          <p className="text-[11px] text-[#64748B] dark:text-slate-400 flex flex-wrap items-center justify-between gap-2 px-1">
            <span>
              {lang === 'fr'
                ? 'Fond de carte réel, coordonnées GPS exactes et établissements proches issus d’OpenStreetMap. Les positions de classement Google Maps sont estimées jusqu’à connexion d’une API SERP/Google live.'
                : 'Real street map, exact GPS coordinates, and nearby businesses come from OpenStreetMap. Google Maps ranking positions are estimated until a live SERP/Google API is connected.'}
            </span>
          </p>

          {/* Bottom 4 KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? 'Points grille' : 'Grid points'}
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#14213D] dark:text-white">{totalPoints}</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                {withResultsCount} {lang === 'fr' ? 'avec résultats' : 'with results'}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Top 3</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{top3Count}</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? `sur ${totalPoints} points` : `of ${totalPoints} points`}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">Top 10</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-amber-500 dark:text-amber-400">{top10Count}</p>
              <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                {lang === 'fr' ? `sur ${totalPoints} points` : `of ${totalPoints} points`}
              </p>
            </div>
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
                  {lang === 'fr' ? 'Rang moy.' : 'Avg rank'}
                </p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#14213D] dark:text-white">#{avgRank}</p>
                <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                  {lang === 'fr' ? 'quand trouvé' : 'when found'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMode('config')}
                className="text-[#64748B] hover:text-[#14213D] dark:hover:text-white p-1"
                title={lang === 'fr' ? 'Reconfigurer' : 'Reconfigure'}
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
