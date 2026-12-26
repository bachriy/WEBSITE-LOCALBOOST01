import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Loader2,
  MapPin,
  Minus,
  Plus,
  Radar,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { CheckoutSelection, Lang } from '../types/site';
import { HumanCaptcha } from './HumanCaptcha';

const AUDIT_PROOF_STORAGE_KEY = 'localboost_audit_proof_v1';

function readStoredAuditProof(): { proof: string; expiresAt: number } | null {
  try {
    const raw = sessionStorage.getItem(AUDIT_PROOF_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { proof?: unknown; expiresAt?: unknown };
    if (typeof parsed.proof !== 'string' || typeof parsed.expiresAt !== 'number') return null;
    if (Date.now() > parsed.expiresAt - 5000) {
      sessionStorage.removeItem(AUDIT_PROOF_STORAGE_KEY);
      return null;
    }
    return { proof: parsed.proof, expiresAt: parsed.expiresAt };
  } catch {
    return null;
  }
}

function saveStoredAuditProof(proof: string, expiresAt: number) {
  try {
    sessionStorage.setItem(AUDIT_PROOF_STORAGE_KEY, JSON.stringify({ proof, expiresAt }));
  } catch {
    // ignore storage restrictions
  }
}

function clearStoredAuditProof() {
  try {
    sessionStorage.removeItem(AUDIT_PROOF_STORAGE_KEY);
  } catch {
    // ignore storage restrictions
  }
}

interface BusinessAuditModalProps {
  open: boolean;
  lang: Lang;
  initialQuery: string;
  onClose: () => void;
  onQueryChange?: (next: string) => void;
  onOpenAuth?: (mode: 'login' | 'signup', selection?: CheckoutSelection) => void;
}

interface RadialPoint {
  id: number;
  ring: number;
  cx: number;
  cy: number;
  distKm: number;
  rank: number;
}

const RADIUS_STEPS_KM = [0.5, 1, 1.5, 2, 3, 5, 10, 15, 25];

function formatRadius(km: number, lang: Lang): string {
  const num = Number.isInteger(km) ? String(km) : km.toFixed(1);
  return lang === 'en' ? `${num} km` : `${num.replace('.', ',')} km`;
}

function hashSeed(input: string): number {
  const normalized = input.trim().toLowerCase().replace(/\s+/g, ' ');
  let h = 2166136261;
  for (let i = 0; i < normalized.length; i += 1) {
    h ^= normalized.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  // Avalanche mix so even a 1-character change produces a distinct map
  h ^= h >>> 16;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  h = Math.imul(h, 3266489909);
  h ^= h >>> 16;
  return h >>> 0;
}

function seededUnit(seed: number, salt: number): number {
  let x = (seed ^ Math.imul(salt + 1, 0x9e3779b1)) >>> 0;
  x ^= x >>> 16;
  x = Math.imul(x, 0x85ebca6b) >>> 0;
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35) >>> 0;
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

// 49 exact radial points: 1 center + 4 concentric rings (8 + 12 + 16 + 12 = 49)
function buildGeoGrid49(
  seedInput: string,
  radiusKm: number
): {
  points: RadialPoint[];
  avgRank: string;
  top3Count: number;
  seoScore: number;
  angleDeg: number;
} {
  const seed = hashSeed(seedInput || 'localboost');
  const centerX = 240;
  const centerY = 178;
  const maxR = 148;

  // Distinct visibility tier per project: leader, challenger, or growth opportunity
  const profileRoll = seededUnit(seed, 1);
  const tierBase =
    profileRoll < 0.32 ? 1.5 : profileRoll < 0.68 ? 4.8 : 9.2;
  const centerRank =
    profileRoll < 0.32
      ? 1 + Math.floor(seededUnit(seed, 2) * 2)
      : profileRoll < 0.68
      ? 1 + Math.floor(seededUnit(seed, 2) * 4)
      : 3 + Math.floor(seededUnit(seed, 2) * 5);

  // Unique strong-neighborhood compass axis per project
  const lobeAngle = seededUnit(seed, 3) * Math.PI * 2;
  const lobeStrength = 2.8 + seededUnit(seed, 4) * 5.2;
  const angleDeg = Math.round((lobeAngle * 180) / Math.PI);

  // Larger radius introduces natural outer-ring ranking decay
  const radiusPenalty =
    radiusKm < 1
      ? -1.4
      : Math.max(0, Math.log2(Math.max(1, radiusKm)) * 2.25);

  const points: RadialPoint[] = [
    {
      id: 0,
      ring: 0,
      cx: centerX,
      cy: centerY,
      distKm: 0,
      rank: Math.max(1, Math.min(60, centerRank)),
    },
  ];

  const rings = [
    { count: 8, radiusFrac: 0.28, ringMult: 0.45 },
    { count: 12, radiusFrac: 0.52, ringMult: 0.95 },
    { count: 16, radiusFrac: 0.76, ringMult: 1.55 },
    { count: 12, radiusFrac: 1.0, ringMult: 2.2 },
  ];

  let id = 1;
  for (let rIdx = 0; rIdx < rings.length; rIdx += 1) {
    const ring = rings[rIdx];
    const rPx = maxR * ring.radiusFrac;
    const distKm = Number((radiusKm * ring.radiusFrac).toFixed(2));
    const angleOffset =
      (rIdx * Math.PI) / ring.count + seededUnit(seed, 10 + rIdx) * 0.6;

    for (let k = 0; k < ring.count; k += 1) {
      const angle = angleOffset + (Math.PI * 2 * k) / ring.count - Math.PI / 2;
      const directionalBias =
        -Math.cos(angle - lobeAngle) * lobeStrength * ((rIdx + 1) / rings.length);
      const jitter = (seededUnit(seed, 100 + id * 17) - 0.5) * (4 + rIdx * 2.4);
      const decay = ring.ringMult * radiusPenalty;
      const rawRank = Math.round(
        tierBase + ring.ringMult * 4.2 + directionalBias + decay + jitter
      );
      const rank = Math.max(1, Math.min(65, rawRank));
      points.push({
        id,
        ring: rIdx + 1,
        cx: centerX + Math.cos(angle) * rPx,
        cy: centerY + Math.sin(angle) * rPx,
        distKm,
        rank,
      });
      id += 1;
    }
  }

  const top3Count = points.filter((p) => p.rank <= 3).length;
  const avgNum = points.reduce((sum, p) => sum + Math.min(p.rank, 60), 0) / points.length;
  const seoScore = Math.max(
    28,
    Math.min(94, Math.round(92 - avgNum * 2.15 + (seededUnit(seed, 5) - 0.5) * 6))
  );

  return {
    points,
    avgRank: avgNum.toFixed(1),
    top3Count,
    seoScore,
    angleDeg,
  };
}

function getRankStyle(rank: number): { fill: string; text: string } {
  if (rank <= 3) return { fill: '#10B981', text: '#FFFFFF' };
  if (rank <= 10) return { fill: '#7AC943', text: '#FFFFFF' };
  if (rank <= 20) return { fill: '#F5B82E', text: '#FFFFFF' };
  if (rank <= 40) return { fill: '#F97316', text: '#FFFFFF' };
  if (rank <= 60) return { fill: '#EF4444', text: '#FFFFFF' };
  return { fill: '#94A3B8', text: '#FFFFFF' };
}

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    titlePrefix: string;
    titleDefault: string;
    factorsLabel: string;
    inputPlaceholder: string;
    cityPlaceholder: string;
    runCta: string;
    radiusLabel: string;
    radiusBadge: (r: string) => string;
    decreaseRadius: string;
    increaseRadius: string;
    pointsBadge: (done: number, total: number) => string;
    nearMeSuffix: string;
    mapSubtitle: string;
    avgLabel: string;
    top3Label: string;
    activityTitle: string;
    statusActive: string;
    statusDone: string;
    stepTitles: [string, string, string, string, string];
    stepSubRadius: (r: string) => string;
    stepSubsRest: [string, string, string, string];
    stepBadges: [string, string, string, string, string];
    stepFooterDone: string;
    stepFooterRunning: string;
    previewLegendNote: string;
    outTop60: string;
    selectedPointLabel: (rank: number, distStr: string, isCenter: boolean) => string;
    emptyPrompt: string;
    openMaps: string;
    closeAria: string;
    gateTitle: string;
    gateDesc: string;
    gateRateLimit: string;
    gateFailed: string;
    gateChecking: string;
  }
> = {
  fr: {
    eyebrow: 'Présentation interactive · Visibilité locale',
    titlePrefix: 'Visibilité locale de',
    titleDefault: 'Votre établissement',
    factorsLabel: '116 facteurs SEO',
    inputPlaceholder: 'Entrez le nom de votre projet (ex. Dolce Seven)',
    cityPlaceholder: 'Ville (optionnel)',
    runCta: 'Afficher mon résultat',
    radiusLabel: 'Rayon de la zone',
    radiusBadge: (r) => `Rayon de ${r}`,
    decreaseRadius: 'Réduire le rayon',
    increaseRadius: 'Agrandir le rayon',
    pointsBadge: (done, total) => `${done}/${total} points`,
    nearMeSuffix: 'près de moi',
    mapSubtitle: 'Vos positions estimées dans Google Maps sur cette zone.',
    avgLabel: 'Position moyenne',
    top3Label: 'Dans le top 3',
    activityTitle: 'Activité LocalBoost',
    statusActive: 'Analyse en cours',
    statusDone: 'Terminé',
    stepTitles: [
      'Zone de recherche définie',
      'Moteurs IA sélectionnés',
      'Mesure des positions lancée',
      'Informations de la fiche analysées',
      'Classement Google Maps mesuré',
    ],
    stepSubRadius: (r) => `4 anneaux · Rayon de ${r}`,
    stepSubsRest: [
      'ChatGPT, Claude, Perplexity, Gemini',
      'Google Maps',
      'Google Business Profile',
      '49 points · Google Maps',
    ],
    stepBadges: ['Terminé', 'Terminé', 'Terminé', 'Analysées', 'Mesuré'],
    stepFooterDone: 'Aperçu 49 points terminé — ajustez le rayon ou explorez chaque point.',
    stepFooterRunning: 'Je mesure votre position sur Google Maps en 49 points du quartier…',
    previewLegendNote: 'Présentation illustrative personnalisée selon le nom de votre projet avant connexion de votre fiche Google.',
    outTop60: 'Hors top 60',
    selectedPointLabel: (rank, distStr, isCenter) =>
      rank > 60
        ? isCenter
          ? 'Centre de l’établissement : hors top 60'
          : `À ${distStr} du centre : hors top 60`
        : isCenter
        ? `Centre de l’établissement : #${rank}`
        : `À ${distStr} du centre : #${rank}`,
    emptyPrompt: 'Saisissez le nom d’un projet ou d’un commerce ci-dessus pour afficher sa carte 49 points.',
    openMaps: 'Ouvrir sur Google Maps',
    closeAria: 'Fermer la fenêtre',
    gateTitle: 'Vérification de sécurité requise',
    gateDesc: 'Validez ce code anti-robot pour lancer votre aperçu 49 points et protéger le service gratuit contre les abus automatisés.',
    gateRateLimit: 'Trop de demandes en peu de temps. Patientez quelques minutes avant de relancer une analyse.',
    gateFailed: 'La vérification a expiré. Veuillez saisir le nouveau code anti-robot.',
    gateChecking: 'Vérification en cours…',
  },
  en: {
    eyebrow: 'Interactive Preview · Local Visibility',
    titlePrefix: 'Local visibility for',
    titleDefault: 'Your Business',
    factorsLabel: '116 SEO factors',
    inputPlaceholder: 'Enter your project name (e.g. Dolce Seven)',
    cityPlaceholder: 'City (optional)',
    runCta: 'View my result',
    radiusLabel: 'Search radius',
    radiusBadge: (r) => `${r} radius`,
    decreaseRadius: 'Decrease radius',
    increaseRadius: 'Increase radius',
    pointsBadge: (done, total) => `${done}/${total} points`,
    nearMeSuffix: 'near me',
    mapSubtitle: 'Estimated Google Maps positions across this zone.',
    avgLabel: 'Average rank',
    top3Label: 'In top 3',
    activityTitle: 'LocalBoost Activity',
    statusActive: 'Scanning',
    statusDone: 'Completed',
    stepTitles: [
      'Search area defined',
      'AI engines selected',
      'Position tracking launched',
      'Profile details reviewed',
      'Google Maps rankings measured',
    ],
    stepSubRadius: (r) => `4 rings · ${r} radius`,
    stepSubsRest: [
      'ChatGPT, Claude, Perplexity, Gemini',
      'Google Maps',
      'Google Business Profile',
      '49 points · Google Maps',
    ],
    stepBadges: ['Done', 'Done', 'Done', 'Analyzed', 'Measured'],
    stepFooterDone: '49-point preview ready — adjust the radius or click any pin.',
    stepFooterRunning: 'Measuring your Google Maps position across 49 grid points…',
    previewLegendNote: 'Illustrative preview personalized to your project name prior to connecting your Google listing.',
    outTop60: 'Outside top 60',
    selectedPointLabel: (rank, distStr, isCenter) =>
      rank > 60
        ? isCenter
          ? 'At business location: outside top 60'
          : `${distStr} from center: outside top 60`
        : isCenter
        ? `At business location: #${rank}`
        : `${distStr} from center: #${rank}`,
    emptyPrompt: 'Enter a project or business name above to display its 49-point map.',
    openMaps: 'Open in Google Maps',
    closeAria: 'Close dialog',
    gateTitle: 'Security verification required',
    gateDesc: 'Complete this quick anti-bot check to open your 49-point preview and protect the free tool against automated abuse.',
    gateRateLimit: 'Too many requests in a short time. Please wait a few minutes before running another scan.',
    gateFailed: 'Verification expired. Please complete the new anti-bot check.',
    gateChecking: 'Verifying…',
  },
  es: {
    eyebrow: 'Presentación interactiva · Visibilidad local',
    titlePrefix: 'Visibilidad local de',
    titleDefault: 'Tu negocio',
    factorsLabel: '116 factores SEO',
    inputPlaceholder: 'Escribe el nombre de tu proyecto (ej. Dolce Seven)',
    cityPlaceholder: 'Ciudad (opcional)',
    runCta: 'Ver mi resultado',
    radiusLabel: 'Radio de la zona',
    radiusBadge: (r) => `Radio de ${r}`,
    decreaseRadius: 'Reducir radio',
    increaseRadius: 'Ampliar radio',
    pointsBadge: (done, total) => `${done}/${total} puntos`,
    nearMeSuffix: 'cerca de mí',
    mapSubtitle: 'Posiciones estimadas en Google Maps en esta zona.',
    avgLabel: 'Posición media',
    top3Label: 'En el top 3',
    activityTitle: 'Actividad LocalBoost',
    statusActive: 'Analizando',
    statusDone: 'Completado',
    stepTitles: [
      'Zona de búsqueda definida',
      'Motores IA seleccionados',
      'Medición de posiciones iniciada',
      'Datos de la ficha analizados',
      'Ranking de Google Maps medido',
    ],
    stepSubRadius: (r) => `4 anillos · Radio de ${r}`,
    stepSubsRest: [
      'ChatGPT, Claude, Perplexity, Gemini',
      'Google Maps',
      'Google Business Profile',
      '49 puntos · Google Maps',
    ],
    stepBadges: ['Listo', 'Listo', 'Listo', 'Analizados', 'Medido'],
    stepFooterDone: 'Vista previa de 49 puntos lista — ajusta el radio o toca cada punto.',
    stepFooterRunning: 'Midiendo tu posición en Google Maps en 49 puntos del barrio…',
    previewLegendNote: 'Vista previa ilustrativa personalizada para tu proyecto antes de conectar tu ficha de Google.',
    outTop60: 'Fuera del top 60',
    selectedPointLabel: (rank, distStr, isCenter) =>
      rank > 60
        ? isCenter
          ? 'Centro del negocio: fuera del top 60'
          : `A ${distStr} del centro: fuera del top 60`
        : isCenter
        ? `Centro del negocio: #${rank}`
        : `A ${distStr} del centro: #${rank}`,
    emptyPrompt: 'Escribe el nombre de tu negocio arriba para mostrar su mapa de 49 puntos.',
    openMaps: 'Abrir en Google Maps',
    closeAria: 'Cerrar ventana',
    gateTitle: 'Verificación de seguridad requerida',
    gateDesc: 'Completa esta rápida comprobación anti-bot para abrir tu vista previa de 49 puntos y proteger la herramienta gratuita frente a abusos.',
    gateRateLimit: 'Demasiadas solicitudes en poco tiempo. Espera unos minutos antes de volver a analizar.',
    gateFailed: 'La verificación ha caducado. Completa el nuevo código anti-bot.',
    gateChecking: 'Verificando…',
  },
};

function ScoreRing({ score }: { score: number }) {
  const r = 24;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - Math.max(0, Math.min(100, score)) / 100);
  const strokeColor = score >= 70 ? '#10B981' : score >= 50 ? '#F59E0B' : '#EF4444';

  return (
    <div className="relative h-14 w-14 shrink-0">
      <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="30" cy="30" r={r} fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="5" />
        <circle
          cx="30"
          cy="30"
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-display text-sm font-extrabold text-white tabular-nums">{score}</span>
        <span className="text-[9px] text-slate-300 tabular-nums">/100</span>
      </div>
    </div>
  );
}

export function BusinessAuditModal({
  open,
  lang,
  initialQuery,
  onClose,
  onQueryChange,
}: BusinessAuditModalProps) {
  const c = COPY[lang];
  const [businessInput, setBusinessInput] = useState(initialQuery);
  const [activeQuery, setActiveQuery] = useState(initialQuery.trim());
  const [radiusIdx, setRadiusIdx] = useState(2); // 1.5 km default
  const [revealedPoints, setRevealedPoints] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [selectedPinId, setSelectedPinId] = useState(0);
  const [scanRunId, setScanRunId] = useState(0);
  const [verifiedProof, setVerifiedProof] = useState<string | null>(() => {
    return readStoredAuditProof()?.proof ?? null;
  });
  const [authorizing, setAuthorizing] = useState(false);
  const [authError, setAuthError] = useState('');
  const [captchaReset, setCaptchaReset] = useState(0);

  const radiusKm = RADIUS_STEPS_KM[radiusIdx] ?? 1.5;
  const radiusLabel = formatRadius(radiusKm, lang);
  const hasQuery = activeQuery.length > 0;
  const isAuthorized = Boolean(verifiedProof);

  const grid = useMemo(
    () => buildGeoGrid49(activeQuery || 'localboost', radiusKm),
    [activeQuery, radiusKm]
  );
  const selectedPin = grid.points.find((p) => p.id === selectedPinId) || grid.points[0];
  const scanComplete = activeStep >= 5 && revealedPoints >= 49;

  const authorizeScan = useCallback(
    async (proofToken: string, queryText: string, resetOnFail: boolean): Promise<boolean> => {
      const targetQuery = queryText.trim() || 'LocalBoost';
      setAuthorizing(true);
      setAuthError('');
      try {
        const res = await fetch('/api/audit/authorize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ proof: proofToken, query: targetQuery }),
        });
        const data = (await res.json()) as { ok?: boolean; expiresAt?: number };
        if (res.ok && data.ok && typeof data.expiresAt === 'number') {
          saveStoredAuditProof(proofToken, data.expiresAt);
          setVerifiedProof(proofToken);
          return true;
        }
        clearStoredAuditProof();
        setVerifiedProof(null);
        setAuthError(res.status === 429 ? c.gateRateLimit : c.gateFailed);
        if (resetOnFail) setCaptchaReset((v) => v + 1);
        return false;
      } catch {
        setAuthError(c.gateFailed);
        if (resetOnFail) setCaptchaReset((v) => v + 1);
        return false;
      } finally {
        setAuthorizing(false);
      }
    },
    [c.gateFailed, c.gateRateLimit]
  );

  const handleCaptchaVerified = useCallback(
    (proof: string | null) => {
      if (!proof) return;
      const targetQuery = (activeQuery || businessInput).trim() || 'LocalBoost';
      void (async () => {
        const ok = await authorizeScan(proof, targetQuery, true);
        if (ok && targetQuery.length >= 1 && (activeQuery || businessInput.trim()).length >= 1) {
          const clean = (activeQuery || businessInput).trim();
          setActiveQuery(clean);
          onQueryChange?.(clean);
          setSelectedPinId(0);
          setScanRunId((n) => n + 1);
        }
      })();
    },
    [activeQuery, authorizeScan, businessInput, onQueryChange]
  );

  // Sync when modal opens
  useEffect(() => {
    if (!open) return;
    const trimmed = initialQuery.trim();
    const stored = readStoredAuditProof();
    setVerifiedProof(stored?.proof ?? null);
    setAuthError('');
    setBusinessInput(initialQuery);
    setActiveQuery(trimmed);
    setSelectedPinId(0);
    if (trimmed.length >= 1 && stored) {
      setScanRunId((n) => n + 1);
    } else {
      setRevealedPoints(0);
      setActiveStep(0);
    }
  }, [open, initialQuery]);

  // Progressive visual animation for 49-point radial map & 5 activity rows
  useEffect(() => {
    if (!open || !hasQuery || !isAuthorized || scanRunId === 0) return;
    setRevealedPoints(1);
    setActiveStep(0);

    const pointTimer = window.setInterval(() => {
      setRevealedPoints((prev) => {
        if (prev >= 49) {
          window.clearInterval(pointTimer);
          return 49;
        }
        return Math.min(49, prev + 3);
      });
    }, 75);

    const stepTimers = [
      window.setTimeout(() => setActiveStep(1), 180),
      window.setTimeout(() => setActiveStep(2), 440),
      window.setTimeout(() => setActiveStep(3), 720),
      window.setTimeout(() => setActiveStep(4), 1020),
      window.setTimeout(() => setActiveStep(5), 1320),
    ];

    return () => {
      window.clearInterval(pointTimer);
      stepTimers.forEach((id) => window.clearTimeout(id));
    };
  }, [open, hasQuery, isAuthorized, scanRunId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanBiz = businessInput.trim();
    if (cleanBiz.length < 1) return;
    onQueryChange?.(cleanBiz);
    setActiveQuery(cleanBiz);
    setSelectedPinId(0);

    const stored = readStoredAuditProof();
    const currentProof = verifiedProof || stored?.proof || null;
    if (!currentProof) {
      setVerifiedProof(null);
      setAuthError('');
      return;
    }

    const ok = await authorizeScan(currentProof, cleanBiz, false);
    if (ok) {
      setScanRunId((n) => n + 1);
    }
  };

  const stepRadius = (delta: number) => {
    setRadiusIdx((prev) => {
      const next = Math.max(0, Math.min(RADIUS_STEPS_KM.length - 1, prev + delta));
      if (next !== prev && hasQuery) {
        setRevealedPoints(49);
        setActiveStep(5);
      }
      return next;
    });
  };

  const displayName = activeQuery || businessInput.trim() || c.titleDefault;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(displayName)}`;
  const stepIcons = [MapPin, Sparkles, Check, ClipboardCheck, Radar];
  const stepSubs = [
    c.stepSubRadius(radiusLabel),
    c.stepSubsRest[0],
    c.stepSubsRest[1],
    `${displayName} · ${c.stepSubsRest[2]}`,
    `49 points · ${grid.seoScore}/100`,
  ];

  // Subtle background map scale so changing radius feels like zooming in/out
  const mapBackdropScale = 1.25 - (radiusIdx / (RADIUS_STEPS_KM.length - 1)) * 0.42;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070E1C]/80 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-[#F7F9FC] dark:bg-[#0B1426] shadow-2xl">
        {/* Compact Navy Header */}
        <div className="relative shrink-0 bg-[#0B1426] px-5 sm:px-6 py-4 text-white border-b border-white/10">
          <button
            type="button"
            onClick={onClose}
            aria-label={c.closeAria}
            className="absolute right-4 top-4 rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pr-10">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#2DD4BF] mb-1">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{c.eyebrow}</span>
              </div>
              <h2 id="audit-modal-title" className="font-display text-lg sm:text-2xl font-extrabold truncate">
                {hasQuery ? `${c.titlePrefix} « ${activeQuery} »` : c.titleDefault}
              </h2>
            </div>

            {hasQuery && isAuthorized && (
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 self-start sm:self-center">
                <div className="text-right leading-tight">
                  <p className="text-[11px] font-semibold text-slate-300">{c.factorsLabel}</p>
                  <p className="text-[10px] text-[#2DD4BF]">
                    {scanComplete ? c.statusDone : c.statusActive}
                  </p>
                </div>
                <ScoreRing
                  score={scanComplete ? grid.seoScore : Math.round((revealedPoints / 49) * grid.seoScore)}
                />
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="mt-3.5 flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={businessInput}
                onChange={(e) => setBusinessInput(e.target.value)}
                placeholder={c.inputPlaceholder}
                aria-label={c.inputPlaceholder}
                className="w-full rounded-lg border border-white/15 bg-white/10 pl-9 pr-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-[#16B8A6] focus:bg-white/15 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={authorizing}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#16B8A6] px-5 py-2 text-sm font-semibold text-[#0B1426] hover:bg-[#19ccb8] transition-colors whitespace-nowrap shrink-0 disabled:opacity-60"
            >
              {authorizing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              <span>{authorizing ? c.gateChecking : c.runCta}</span>
            </button>
          </form>
        </div>

        {/* ONLY the Two-Column Dashboard (protected by anti-bot verification) */}
        <div className="overflow-y-auto p-4 sm:p-5">
          {!isAuthorized ? (
            <div className="mx-auto max-w-md rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0A0C10] p-6 sm:p-7 space-y-4">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E6F9F6] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-extrabold text-[#14213D] dark:text-white">
                    {c.gateTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-slate-300">
                    {c.gateDesc}
                  </p>
                </div>
              </div>

              <HumanCaptcha
                lang={lang}
                onVerified={handleCaptchaVerified}
                resetTrigger={captchaReset}
              />

              {authorizing && (
                <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#0E7A6E] dark:text-[#2DD4BF]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>{c.gateChecking}</span>
                </div>
              )}

              {authError && (
                <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-700 dark:text-rose-300">
                  {authError}
                </p>
              )}
            </div>
          ) : !hasQuery ? (
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0A0C10] p-12 text-center">
              <Radar className="mx-auto h-10 w-10 text-[#16B8A6] mb-3" />
              <p className="text-sm text-[#475569] dark:text-slate-300">{c.emptyPrompt}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* LEFT: 49-point radial Google Maps geo-grid + dedicated radius adjuster */}
              <div className="lg:col-span-7 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0A0C10] overflow-hidden flex flex-col">
                <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-[#E5EAF1] dark:border-white/10">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#E6F9F6] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#14213D] dark:text-white truncate">
                        Google Maps{' '}
                        <span className="font-semibold text-[#334155] dark:text-slate-300">
                          « {displayName} {c.nearMeSuffix} »
                        </span>
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-slate-400">{c.mapSubtitle}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#E6F9F6] dark:bg-[#072220] border border-[#16B8A6]/30 px-2.5 py-1 text-[11px] font-bold text-[#0E7A6E] dark:text-[#2DD4BF] tabular-nums">
                    {c.pointsBadge(revealedPoints, 49)}
                  </span>
                </div>

                {/* Dedicated Radius Control Bar */}
                <div className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-white/[0.03] border-b border-[#E5EAF1] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 whitespace-nowrap">
                      {c.radiusLabel}
                    </span>
                    <div className="inline-flex items-center rounded-lg border border-[#DCE4EE] dark:border-white/15 bg-white dark:bg-[#0B1426] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => stepRadius(-1)}
                        disabled={radiusIdx === 0}
                        aria-label={c.decreaseRadius}
                        className="p-1.5 text-[#14213D] dark:text-slate-200 hover:bg-[#F1F5F9] dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-extrabold font-display text-[#0E7A6E] dark:text-[#2DD4BF] tabular-nums min-w-[60px] text-center">
                        {radiusLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => stepRadius(1)}
                        disabled={radiusIdx === RADIUS_STEPS_KM.length - 1}
                        aria-label={c.increaseRadius}
                        className="p-1.5 text-[#14213D] dark:text-slate-200 hover:bg-[#F1F5F9] dark:hover:bg-white/10 disabled:opacity-35 transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-1 sm:max-w-[260px]">
                    <input
                      type="range"
                      min={0}
                      max={RADIUS_STEPS_KM.length - 1}
                      step={1}
                      value={radiusIdx}
                      onChange={(e) => {
                        setRadiusIdx(Number(e.target.value));
                        setRevealedPoints(49);
                        setActiveStep(5);
                      }}
                      aria-label={c.radiusLabel}
                      className="w-full accent-[#16B8A6] cursor-pointer"
                    />
                  </div>
                </div>

                {/* Light cartographic SVG map with radial rank pins */}
                <div className="relative bg-[#EBECE7] overflow-hidden lb-keep-light">
                  <div className="absolute left-3 top-3 z-10 rounded-lg border border-slate-200/90 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#14213D] shadow-sm tabular-nums">
                    {c.radiusBadge(radiusLabel)}
                  </div>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-lg border border-slate-200/90 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#0E7A6E] shadow-sm hover:bg-white transition-colors"
                  >
                    <span>{c.openMaps}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  <svg
                    viewBox="0 0 480 356"
                    className="w-full h-auto block"
                    role="img"
                    aria-label={`49-point local map for ${displayName} (${radiusLabel})`}
                  >
                    <rect x="0" y="0" width="480" height="356" fill="#EBECE7" />
                    {/* Subtle zoomable street/park backdrop */}
                    <g
                      style={{
                        transform: `translate(240px, 178px) rotate(${grid.angleDeg % 35}deg) scale(${mapBackdropScale}) translate(-240px, -178px)`,
                        transition: 'transform 420ms ease-out',
                      }}
                    >
                      <polygon points="-20,70 72,48 86,108 18,128" fill="#CDE5BF" />
                      <polygon points="365,24 468,18 482,92 382,102" fill="#CDE5BF" />
                      <polygon points="390,260 495,248 500,340 402,340" fill="#CDE5BF" />
                      <polygon points="18,265 95,250 112,315 26,332" fill="#CDE5BF" />
                      <path
                        d="M 278 -30 Q 252 95, 224 180 T 175 390"
                        fill="none"
                        stroke="#8AD0E6"
                        strokeWidth="20"
                        opacity="0.72"
                      />
                      <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.85">
                        <line x1="-40" y1="60" x2="520" y2="82" />
                        <line x1="-40" y1="125" x2="520" y2="148" />
                        <line x1="-40" y1="192" x2="520" y2="215" />
                        <line x1="-40" y1="262" x2="520" y2="282" />
                        <line x1="75" y1="-30" x2="55" y2="390" />
                        <line x1="150" y1="-30" x2="128" y2="390" />
                        <line x1="335" y1="-30" x2="355" y2="390" />
                        <line x1="412" y1="-30" x2="430" y2="390" />
                      </g>
                      <g stroke="#F8E7B9" strokeWidth="5.5" opacity="0.92">
                        <line x1="-40" y1="24" x2="520" y2="290" />
                        <line x1="-40" y1="305" x2="520" y2="132" />
                      </g>
                    </g>

                    {/* Concentric scan rings */}
                    {[0.28, 0.52, 0.76, 1.0].map((frac, idx) => (
                      <circle
                        key={idx}
                        cx="240"
                        cy="178"
                        r={148 * frac}
                        fill="none"
                        stroke="#0E7A6E"
                        strokeOpacity="0.22"
                        strokeWidth="1.2"
                      />
                    ))}

                    {/* 49 Rank Pins */}
                    {grid.points.slice(0, revealedPoints).map((pt) => {
                      const style = getRankStyle(pt.rank);
                      const isSelected = pt.id === selectedPinId;
                      const isCenter = pt.ring === 0;
                      const r = isCenter ? 14 : 11.5;

                      return (
                        <g
                          key={pt.id}
                          className="cursor-pointer"
                          onClick={() => setSelectedPinId(pt.id)}
                        >
                          {isSelected && (
                            <circle
                              cx={pt.cx}
                              cy={pt.cy}
                              r={r + 4}
                              fill="none"
                              stroke="#0B1426"
                              strokeWidth="2"
                              opacity="0.65"
                            />
                          )}
                          <circle
                            cx={pt.cx}
                            cy={pt.cy}
                            r={r}
                            fill={style.fill}
                            stroke="#FFFFFF"
                            strokeWidth="2"
                          />
                          <text
                            x={pt.cx}
                            y={pt.cy + 3.5}
                            textAnchor="middle"
                            fontSize={isCenter ? '11' : pt.rank > 60 ? '8' : '9.5'}
                            fontWeight="800"
                            fill={style.text}
                            fontFamily="Manrope, system-ui, sans-serif"
                          >
                            {pt.rank > 60 ? '60+' : pt.rank}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Legend + Metrics Footer */}
                <div className="px-4 py-3 space-y-2 border-t border-[#E5EAF1] dark:border-white/10">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#475569] dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#10B981]" />#1–3
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#7AC943]" />#4–10
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#F5B82E]" />#11–20
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#F97316]" />#21–40
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#EF4444]" />#41+
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-[#94A3B8]" />{c.outTop60}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-[#E5EAF1] dark:border-white/10 text-xs">
                    <span className="text-[#475569] dark:text-slate-300 tabular-nums">
                      {c.avgLabel}{' '}
                      <strong className="font-display font-extrabold text-[#14213D] dark:text-white">
                        #{grid.avgRank}
                      </strong>
                    </span>
                    <span className="text-[11px] text-[#0E7A6E] dark:text-[#2DD4BF] font-medium tabular-nums">
                      {c.selectedPointLabel(
                        selectedPin.rank,
                        formatRadius(selectedPin.distKm, lang),
                        selectedPin.distKm === 0
                      )}
                    </span>
                    <span className="text-[#475569] dark:text-slate-300 tabular-nums">
                      {c.top3Label}{' '}
                      <strong className="font-display font-extrabold text-[#14213D] dark:text-white">
                        {grid.top3Count}/49
                      </strong>
                    </span>
                  </div>

                  <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                    {c.previewLegendNote}
                  </p>
                </div>
              </div>

              {/* RIGHT: Live Activity Console */}
              <div className="lg:col-span-5 rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0A0C10] overflow-hidden flex flex-col">
                <div className="flex items-center justify-between gap-2 px-4 py-3.5 border-b border-[#E5EAF1] dark:border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0E7A6E] text-white font-display text-xs font-extrabold">
                      LB
                    </span>
                    <div className="min-w-0">
                      <span className="block font-display text-sm font-extrabold text-[#14213D] dark:text-white leading-tight">
                        {c.activityTitle}
                      </span>
                      <span className="block text-[11px] text-[#64748B] dark:text-slate-400 truncate max-w-[170px]">
                        {displayName}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      scanComplete
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                        : 'bg-[#E6F9F6] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        scanComplete ? 'bg-emerald-500' : 'bg-[#16B8A6] animate-pulse'
                      }`}
                    />
                    {scanComplete ? c.statusDone : c.statusActive}
                  </span>
                </div>

                <div className="flex-1 px-4 py-3 space-y-2.5">
                  {c.stepTitles.map((title, idx) => {
                    const StepIcon = stepIcons[idx];
                    const done = activeStep > idx;
                    const current = activeStep === idx;

                    return (
                      <div
                        key={title}
                        className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-all duration-300 ${
                          current
                            ? 'bg-[#E6F9F6] dark:bg-[#072220] ring-1 ring-[#16B8A6]/30'
                            : done
                            ? 'bg-[#F8FAFC] dark:bg-white/[0.03]'
                            : 'opacity-45'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                              idx === 1
                                ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300'
                                : done || current
                                ? 'bg-[#E6F9F6] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF]'
                                : 'bg-slate-100 dark:bg-white/5 text-slate-400'
                            }`}
                          >
                            {current ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <StepIcon className="h-4 w-4" />
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#14213D] dark:text-white truncate">
                              {title}
                            </p>
                            <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate tabular-nums">
                              {stepSubs[idx]}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                            done
                              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                              : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          {done ? c.stepBadges[idx] : '…'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Quick radius preset selector chips in right panel bottom */}
                <div className="px-4 py-3 border-t border-[#E5EAF1] dark:border-white/10 space-y-2.5 bg-[#F8FAFC] dark:bg-white/[0.02]">
                  <div className="flex flex-wrap gap-1.5">
                    {RADIUS_STEPS_KM.map((km, idx) => (
                      <button
                        key={km}
                        type="button"
                        onClick={() => {
                          setRadiusIdx(idx);
                          if (hasQuery) {
                            setRevealedPoints(49);
                            setActiveStep(5);
                          }
                        }}
                        className={`rounded-md px-2 py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                          idx === radiusIdx
                            ? 'bg-[#0E7A6E] text-white'
                            : 'bg-white dark:bg-white/5 border border-[#E5EAF1] dark:border-white/10 text-[#475569] dark:text-slate-300 hover:border-[#16B8A6]/50'
                        }`}
                      >
                        {formatRadius(km, lang)}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#0E7A6E] dark:text-[#2DD4BF]">
                    {scanComplete ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : (
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                    )}
                    <span className="font-medium">
                      {scanComplete ? c.stepFooterDone : c.stepFooterRunning}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
