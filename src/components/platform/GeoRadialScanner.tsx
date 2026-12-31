import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Clock,
  Coins,
  Eye,
  Minus,
  Plus,
  Radar,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import type { Lang } from '../../types/site';
import {
  buildYouAndCompetitors,
  gridCreditCost,
  gridPointCount,
  hashSeed,
} from './localSeoIntelligenceData';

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
  rank: number;
}

const DISTANCE_STEPS = [0.1, 0.2, 0.35, 0.5, 0.75, 1, 1.2, 1.5, 2, 3, 5, 10, 15, 20, 30];

function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)}m` : `${km}km`;
}

function pinPalette(rank: number, isCenter: boolean): { bg: string; text: string; ring: string } {
  if (isCenter) return { bg: rank <= 3 ? '#10B981' : rank <= 10 ? '#F59E0B' : '#EF4444', text: '#FFFFFF', ring: '#2563EB' };
  if (rank <= 3) return { bg: '#10B981', text: '#FFFFFF', ring: '#FFFFFF' };
  if (rank <= 10) return { bg: '#F59E0B', text: '#FFFFFF', ring: '#FFFFFF' };
  if (rank <= 20) return { bg: '#EF4444', text: '#FFFFFF', ring: '#FFFFFF' };
  return { bg: '#94A3B8', text: '#FFFFFF', ring: '#FFFFFF' };
}

function buildSquareConcentricPoints(rings: number, seedStr: string): ScanPoint[] {
  const seed = hashSeed(seedStr);
  const points: ScanPoint[] = [];
  let id = 0;

  for (let row = -rings; row <= rings; row += 1) {
    for (let col = -rings; col <= rings; col += 1) {
      const dist = Math.hypot(row, col);
      const ring = Math.max(Math.abs(row), Math.abs(col));
      const x = rings === 0 ? 0 : col / rings;
      const y = rings === 0 ? 0 : row / rings;
      const noise = ((seed + (row + 10) * 19 + (col + 10) * 31) % 9) - 3;
      const raw = Math.round(1 + dist * 2.4 + noise * 0.7);
      const rank = ring === 0 ? Math.max(1, Math.min(7, 1 + (seed % 3))) : Math.max(1, Math.min(25, raw));
      points.push({
        id,
        ring,
        indexInRing: Math.abs(row) + Math.abs(col) + 1,
        x,
        y,
        rank,
      });
      id += 1;
    }
  }
  return points;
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
  const [distIdx, setDistIdx] = useState(6); // 1.2km default
  const [rings, setRings] = useState(3); // 3 rings = 49 points
  const [mode, setMode] = useState<'config' | 'scanning' | 'results'>('results');
  const [scanProgress, setScanProgress] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showCompetitorsPins, setShowCompetitorsPins] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [kwMenuOpen, setKwMenuOpen] = useState(false);

  const kwOptions = useMemo(
    () => [
      keyword || 'plombier urgence',
      `${keyword || 'plombier'} centre-ville`,
      `${keyword || 'plombier'} avis & devis`,
    ],
    [keyword],
  );

  const spacingKm = DISTANCE_STEPS[distIdx];
  const totalPoints = gridPointCount(rings);
  const creditCost = gridCreditCost(rings);

  const points = useMemo(
    () => buildSquareConcentricPoints(rings, `${businessName}-${keyword}-${rings}-${spacingKm}`),
    [rings, spacingKm, businessName, keyword],
  );

  const { competitors } = useMemo(
    () => buildYouAndCompetitors(businessName, businessAddress, keyword),
    [businessName, businessAddress, keyword],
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
    }, 110);
    return () => window.clearInterval(interval);
  }, [mode, totalPoints, centerPoint?.id, creditCost, keyword, lang, onScanComplete]);

  // Build ranked local pack list for the clicked pin
  const localPackAtPoint = useMemo(() => {
    if (!selectedPoint) return [];
    const basePool = [
      ...competitors.map((c) => c.name),
      'Services Rapides Express',
      'L’Atelier du Quartier',
      'Alliance Pro Local',
      'Équipe Confiance 24h',
      'Maison du Service',
      'Référence Locale Plus',
      'Étoile Pro Services',
      'Expert Direct Ville',
    ];
    const seed = hashSeed(`${selectedPoint.id}-${keyword}`);
    const rotated = basePool
      .map((name, i) => ({ name, score: ((seed + i * 37) % 100) }))
      .sort((a, b) => a.score - b.score)
      .map((x) => x.name);

    const list: Array<{ rank: number; name: string; isYou?: boolean; delta?: number; isNew?: boolean }> = [];
    const targetRank = Math.min(13, selectedPoint.rank);
    let rIdx = 0;
    for (let pos = 1; pos <= 13; pos += 1) {
      if (pos === targetRank) {
        list.push({
          rank: pos,
          name: businessName,
          isYou: true,
          delta: (seed % 5) - 2,
        });
      } else {
        const compName = rotated[rIdx % rotated.length];
        rIdx += 1;
        const roll = (seed + pos * 17) % 7;
        list.push({
          rank: pos,
          name: compName,
          delta: roll === 0 ? 2 : roll === 1 ? -1 : roll === 2 ? 1 : roll === 3 ? -2 : 0,
          isNew: pos >= 9 && roll === 4,
        });
      }
    }
    return list;
  }, [selectedPoint, competitors, businessName, keyword]);

  return (
    <div className="space-y-4">
      {/* Top Toolbar: Keyword dropdown + Last scan meta + Config button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative">
          <button
            type="button"
            onClick={() => setKwMenuOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0B1426] px-3.5 py-2 text-xs font-bold text-[#14213D] dark:text-white shadow-xs hover:border-[#16B8A6]"
          >
            <Search className="h-3.5 w-3.5 text-[#16B8A6]" />
            <span>{keyword || 'plombier urgence'}</span>
            <span className="rounded bg-[#F1F5F9] dark:bg-white/10 px-1.5 py-0.5 font-mono-data text-[10px] text-[#0E7A6E] dark:text-[#2DD4BF]">
              #{avgRank}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
          </button>

          {kwMenuOpen && (
            <div className="absolute left-0 top-full mt-1.5 z-30 w-64 rounded-xl border border-[#E5EAF1] dark:border-white/15 bg-white dark:bg-[#0F1B33] p-1.5 shadow-xl space-y-0.5">
              {kwOptions.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    onKeywordChange(opt);
                    setKwMenuOpen(false);
                  }}
                  className={`w-full text-left rounded-lg px-3 py-2 text-xs font-semibold ${
                    opt === keyword
                      ? 'bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E]'
                      : 'text-[#14213D] dark:text-white hover:bg-[#F7F9FC] dark:hover:bg-white/10'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#64748B]">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            Dernier scan : <strong className="text-[#14213D] dark:text-white">À l’instant</strong>
          </span>
          <span>Scans : <strong className="text-[#14213D] dark:text-white">104</strong></span>
          <span>Prochain scan : <strong className="text-[#0E7A6E]">dans 6h 18 min</strong></span>
          <button
            type="button"
            onClick={() => setMode(mode === 'config' ? 'results' : 'config')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E7A6E] hover:bg-[#0b665c] px-3 py-1.5 text-xs font-bold text-white"
          >
            <Radar className="h-3.5 w-3.5" />
            <span>{mode === 'config' ? 'Voir la carte' : 'Configurer un scan'}</span>
          </button>
        </div>
      </div>

      {/* Mode 1: Pre-scan configuration screen */}
      {mode === 'config' && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 relative h-[360px] rounded-2xl border border-[#E5EAF1] bg-[#E9ECE6] overflow-hidden lb-keep-light">
            <svg viewBox="0 0 600 360" className="w-full h-full block">
              <rect x="0" y="0" width="600" height="360" fill="#E9ECE6" />
              <polygon points="-20,40 130,18 155,140 10,165" fill="#CDE5BF" />
              <polygon points="440,180 610,150 610,360 460,360" fill="#CDE5BF" />
              <path d="M 390 0 Q 330 160 280 360" fill="none" stroke="#8AD0E6" strokeWidth="24" opacity="0.72" />
              <g stroke="#FFFFFF" strokeWidth="3">
                <line x1="0" y1="88" x2="600" y2="112" />
                <line x1="0" y1="210" x2="600" y2="230" />
                <line x1="150" y1="0" x2="120" y2="360" />
                <line x1="470" y1="0" x2="495" y2="360" />
              </g>
              {points.slice(0, 121).map((pt) => {
                const cx = 300 + pt.x * 135;
                const cy = 180 + pt.y * 135;
                const isCenter = pt.ring === 0;
                return (
                  <g key={pt.id}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isCenter ? 10 : 5}
                      fill={isCenter ? '#2563EB' : '#10B981'}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div>
              <h3 className="font-display text-xl font-extrabold text-[#14213D] dark:text-white leading-snug">
                Où vous situez-vous pour « {keyword} » ?
              </h3>
              <p className="text-xs text-[#64748B] mt-1">
                Configurez l’espacement et le nombre d’anneaux autour de {businessName}.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#14213D] dark:text-white mb-1.5">
                Mot-clé ciblé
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
                <span className="text-[#14213D] dark:text-white">Espacement des points</span>
                <span className="text-[#0E7A6E] font-mono-data">{formatDistance(spacingKm)}</span>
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
                <span className="text-[#14213D] dark:text-white">Nombre d’anneaux</span>
                <span className="text-[#0E7A6E] font-mono-data">{rings} anneaux</span>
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
                {totalPoints} points · {rings} anneaux
              </span>
              <span className="font-mono-data font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF] inline-flex items-center gap-1">
                <Coins className="h-3.5 w-3.5 text-[#F4B942]" />
                {creditCost} crédits
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={startScan}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0E7A6E] hover:bg-[#0b665c] px-5 py-3 text-sm font-bold text-white"
              >
                <Radar className="h-4 w-4" />
                <span>Lancer le scan ({creditCost})</span>
              </button>
              {credits < creditCost && (
                <button
                  type="button"
                  onClick={() => onAddCredits(200)}
                  className="rounded-xl border border-[#16B8A6] px-3 py-3 text-xs font-bold text-[#0E7A6E]"
                >
                  +200
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Animated radial dot scanning screen */}
      {mode === 'scanning' && (
        <div className="rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-12 flex flex-col items-center justify-center text-center space-y-5 overflow-hidden">
          <div className="w-full max-w-md h-1.5 rounded-full bg-[#E5EAF1] dark:bg-white/10 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-150"
              style={{ width: `${Math.round((scanProgress / Math.max(1, totalPoints)) * 100)}%` }}
            />
          </div>

          {/* Radial green dots loader */}
          <svg viewBox="0 0 120 120" className="h-24 w-24 animate-spin" style={{ animationDuration: '5s' }}>
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              return (
                <circle
                  key={`o-${i}`}
                  cx={60 + Math.cos(a) * 44}
                  cy={60 + Math.sin(a) * 44}
                  r={4.5}
                  fill="#10B981"
                  opacity={0.25 + (i / 12) * 0.75}
                />
              );
            })}
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i / 8) * Math.PI * 2;
              return (
                <circle
                  key={`m-${i}`}
                  cx={60 + Math.cos(a) * 26}
                  cy={60 + Math.sin(a) * 26}
                  r={4}
                  fill="#16B8A6"
                  opacity={0.35 + (i / 8) * 0.65}
                />
              );
            })}
            <circle cx="60" cy="60" r="6" fill="#0E7A6E" />
          </svg>

          <div className="space-y-1">
            <p className="font-display text-base font-extrabold text-[#14213D] dark:text-white inline-flex items-center gap-2">
              <Search className="h-4 w-4 text-emerald-500" />
              <span>
                Scan des points autour de votre établissement{' '}
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono-data text-xs text-emerald-600">
                  {scanProgress}/{totalPoints}
                </span>
              </span>
            </p>
            <p className="text-xs text-[#64748B]">
              Vérification de votre position Google Maps à chaque emplacement…
            </p>
          </div>
        </div>
      )}

      {/* Mode 3: Interactive Results Map + Pin-Click Side Drawer */}
      {mode === 'results' && (
        <div className="space-y-4">
          <div className="relative rounded-2xl border border-[#E5EAF1] dark:border-white/10 bg-[#EAECE6] overflow-hidden min-h-[500px] sm:min-h-[560px] select-none lb-keep-light">
            {/* Zoom Controls */}
            <div className="absolute right-4 top-4 z-20 flex flex-col rounded-xl border border-slate-200 bg-white shadow-md overflow-hidden">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
                className="h-9 w-9 flex items-center justify-center text-[#14213D] hover:bg-slate-50 border-b border-slate-200"
                aria-label="Zoom +"
              >
                <Plus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
                className="h-9 w-9 flex items-center justify-center text-[#14213D] hover:bg-slate-50"
                aria-label="Zoom -"
              >
                <Minus className="h-4 w-4" />
              </button>
            </div>

            {/* Map SVG */}
            <div className="w-full h-[520px] sm:h-[560px] overflow-hidden flex items-center justify-center">
              <svg
                viewBox="0 0 820 560"
                className="w-full h-full block transition-transform duration-200"
                style={{ transform: `scale(${zoom})` }}
              >
                <rect x="0" y="0" width="820" height="560" fill="#EBECE7" />
                {/* Parks */}
                <polygon points="-20,70 150,45 180,175 15,205" fill="#CDE5BF" />
                <polygon points="620,25 830,10 830,170 645,180" fill="#CDE5BF" />
                <polygon points="640,390 830,360 830,560 660,560" fill="#CDE5BF" />
                <polygon points="10,410 170,390 190,520 20,545" fill="#CDE5BF" />
                {/* River */}
                <path d="M 480 -20 Q 430 160 390 290 T 300 580" fill="none" stroke="#8AD0E6" strokeWidth="32" opacity="0.72" />
                {/* Roads */}
                <g stroke="#FFFFFF" strokeWidth="4" opacity="0.9">
                  <line x1="0" y1="95" x2="820" y2="128" />
                  <line x1="0" y1="210" x2="820" y2="235" />
                  <line x1="0" y1="325" x2="820" y2="355" />
                  <line x1="0" y1="435" x2="820" y2="460" />
                  <line x1="130" y1="0" x2="95" y2="560" />
                  <line x1="270" y1="0" x2="240" y2="560" />
                  <line x1="560" y1="0" x2="590" y2="560" />
                  <line x1="700" y1="0" x2="725" y2="560" />
                </g>
                <g stroke="#F8E7B9" strokeWidth="8" opacity="0.9">
                  <line x1="0" y1="45" x2="820" y2="440" />
                  <line x1="0" y1="485" x2="820" y2="180" />
                </g>

                {/* Optional Competitor Markers */}
                {showCompetitorsPins &&
                  competitors.slice(0, 4).map((c, idx) => {
                    const positions = [
                      [280, 185],
                      [525, 220],
                      [325, 390],
                      [540, 385],
                    ];
                    const [cx, cy] = positions[idx];
                    return (
                      <g key={c.id}>
                        <rect x={cx - 46} y={cy - 12} width="92" height="24" rx="12" fill="#14213D" opacity="0.92" />
                        <text x={cx} y={cy + 4} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">
                          {c.name.slice(0, 14)}
                        </text>
                      </g>
                    );
                  })}

                {/* Grid Pins */}
                {points.map((pt) => {
                  const cx = 410 + pt.x * (selectedPoint ? 175 : 225);
                  const cy = 275 + pt.y * 195;
                  const isCenter = pt.ring === 0;
                  const isSelected = selectedPoint?.id === pt.id;
                  const style = pinPalette(pt.rank, isCenter);
                  const r = isCenter ? 18 : rings <= 3 ? 14 : 11;

                  return (
                    <g
                      key={pt.id}
                      onClick={() => setSelectedId(pt.id)}
                      className="cursor-pointer"
                    >
                      {isCenter && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={r + 7}
                          fill="#2563EB"
                          fillOpacity="0.18"
                          stroke="#2563EB"
                          strokeWidth="2"
                        />
                      )}
                      {isSelected && !isCenter && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={r + 6}
                          fill="none"
                          stroke="#14213D"
                          strokeWidth="2.5"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={r}
                        fill={style.bg}
                        stroke={isCenter ? '#2563EB' : '#FFFFFF'}
                        strokeWidth={isCenter ? '3' : '2'}
                      />
                      <text
                        x={cx}
                        y={cy + 4}
                        textAnchor="middle"
                        fill={style.text}
                        fontSize={pt.rank > 20 ? '8.5' : isCenter ? '11.5' : '10'}
                        fontWeight="800"
                      >
                        {pt.rank > 20 ? '20+' : pt.rank}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Legend Bar + Concurrents Toggle */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-wrap items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white/95 backdrop-blur-md px-4 py-2 text-[11px] font-semibold text-[#14213D] shadow-lg">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" /> #1–3
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" /> #4–10
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" /> #11–20
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#94A3B8]" /> Hors top 20
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" /> Votre établissement
              </span>
              <span className="h-3.5 w-px bg-slate-200" />
              <button
                type="button"
                onClick={() => setShowCompetitorsPins((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 transition-colors ${
                  showCompetitorsPins
                    ? 'bg-[#14213D] text-white'
                    : 'text-[#64748B] hover:text-[#14213D]'
                }`}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Concurrents</span>
              </button>
            </div>

            {/* Pin Click Side Drawer */}
            {selectedPoint && (
              <aside className="absolute right-4 top-16 bottom-16 z-30 w-72 sm:w-80 rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col overflow-hidden text-[#14213D]">
                <div className="px-4 py-3.5 border-b border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-9 w-9 rounded-full flex items-center justify-center text-sm font-extrabold text-white shrink-0"
                      style={{ backgroundColor: pinPalette(selectedPoint.rank, selectedPoint.ring === 0).bg }}
                    >
                      {selectedPoint.rank > 20 ? '20+' : selectedPoint.rank}
                    </span>
                    <div>
                      <p className="font-display text-sm font-extrabold">
                        Classé {selectedPoint.rank > 20 ? '20+' : `#${selectedPoint.rank}`}
                      </p>
                      <p className="text-[11px] text-[#64748B]">
                        Anneau {selectedPoint.ring} · Point {selectedPoint.indexInRing}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="h-7 w-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#64748B]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="px-4 py-2 bg-slate-50 border-b border-slate-100 text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                  Tous les résultats à ce point
                </div>

                <div className="flex-1 overflow-y-auto divide-y divide-slate-100 px-2 py-1">
                  {localPackAtPoint.map((row) => (
                    <div
                      key={`${row.rank}-${row.name}`}
                      className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs ${
                        row.isYou ? 'bg-blue-50 text-blue-900 font-bold' : 'text-[#334155]'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-4 text-[11px] font-mono-data text-[#64748B] shrink-0">
                          {row.rank}
                        </span>
                        <span className="truncate">{row.name}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {row.isNew && (
                          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-700">
                            NOUVEAU
                          </span>
                        )}
                        {!row.isNew && row.delta && row.delta !== 0 ? (
                          <span className={`text-[10px] font-mono-data font-bold ${row.delta > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                            {row.delta > 0 ? `^${row.delta}` : `v${Math.abs(row.delta)}`}
                          </span>
                        ) : null}
                        {row.isYou && (
                          <span className="rounded bg-blue-600/15 px-1.5 py-0.5 text-[9px] font-extrabold text-blue-700">
                            Vous
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </aside>
            )}
          </div>

          {/* Bottom 4 KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Points grille</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#14213D] dark:text-white">{totalPoints}</p>
              <p className="text-[11px] text-[#64748B]">{withResultsCount} avec résultats</p>
            </div>
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Top 3</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-emerald-600">{top3Count}</p>
              <p className="text-[11px] text-[#64748B]">sur {totalPoints} points</p>
            </div>
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Top 10</p>
              <p className="mt-1 font-display text-2xl font-extrabold text-amber-500">{top10Count}</p>
              <p className="text-[11px] text-[#64748B]">sur {totalPoints} points</p>
            </div>
            <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 flex items-end justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Rang moy.</p>
                <p className="mt-1 font-display text-2xl font-extrabold text-[#14213D] dark:text-white">#{avgRank}</p>
                <p className="text-[11px] text-[#64748B]">quand trouvé</p>
              </div>
              <button
                type="button"
                onClick={() => setMode('config')}
                className="text-[#64748B] hover:text-[#14213D] p-1"
                title="Reconfigurer"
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
