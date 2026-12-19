import { useMemo, useState } from 'react';
import { MapPin, Radar, Coins, CheckCircle2, RotateCcw, Crosshair } from 'lucide-react';
import type { Lang } from '../../types/site';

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
  x: number; // -1 to 1 normalized
  y: number; // -1 to 1 normalized
  distKm: number;
  rank: number;
}

const DISTANCE_STEPS = [0.1, 0.2, 0.35, 0.5, 0.75, 1, 1.5, 2, 3, 5, 10, 15, 20, 30];

function formatDistance(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km} km`;
}

function rankColors(rank: number): { fill: string; text: string; label: string } {
  if (rank <= 3) return { fill: '#10B981', text: '#052E16', label: 'Top 3' };
  if (rank <= 7) return { fill: '#F4B942', text: '#14213D', label: '#4–7' };
  return { fill: '#64748B', text: '#FFFFFF', label: '#8+' };
}

// Compute a clean radial grid with exact ring geometry (visually capped density for clarity at 7+ rings)
function buildRadialPoints(rings: number, spacingKm: number, seedStr: string): ScanPoint[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) % 997;
  }

  const points: ScanPoint[] = [
    { id: 0, ring: 0, x: 0, y: 0, distKm: 0, rank: 1 + (seed % 2) },
  ];
  let id = 1;
  for (let r = 1; r <= rings; r += 1) {
    const count = Math.min(18, 6 * r);
    const radiusNorm = r / rings;
    const distKm = Number((spacingKm * r).toFixed(2));
    for (let k = 0; k < count; k += 1) {
      const angle = (Math.PI * 2 * k) / count - Math.PI / 2;
      const noise = ((seed + id * 17 + r * 7) % 9);
      const rank = Math.max(1, Math.min(16, Math.round(r * 1.35 + (noise - 3) * 0.65)));
      points.push({
        id,
        ring: r,
        x: Math.cos(angle) * radiusNorm,
        y: Math.sin(angle) * radiusNorm,
        distKm,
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
  const [distIdx, setDistIdx] = useState(1); // 200 m default
  const [rings, setRings] = useState(3);
  const [hasScanned, setHasScanned] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [selectedId, setSelectedId] = useState(0);

  const spacingKm = DISTANCE_STEPS[distIdx];
  const points = useMemo(
    () => buildRadialPoints(rings, spacingKm, `${businessName}-${keyword}-${rings}-${spacingKm}`),
    [rings, spacingKm, businessName, keyword],
  );

  // Use hex formula 1 + 3*r*(r+1) capped neatly to exact generated visual nodes for honest credit math
  const totalPoints = points.length;
  const enoughCredits = credits >= totalPoints;
  const selectedPoint = points.find((p) => p.id === selectedId) || points[0];

  const top3Count = points.filter((p) => p.rank <= 3).length;
  const avgRank = (points.reduce((sum, p) => sum + p.rank, 0) / points.length).toFixed(1);
  const totalRadiusKm = Number((spacingKm * rings).toFixed(2));

  const copy = {
    kicker: lang === 'fr' ? 'Studio de visibilité géo-locale' : lang === 'es' ? 'Estudio de visibilidad geolocal' : 'Geo-Local Visibility Studio',
    headline:
      lang === 'fr'
        ? `Où apparaissez-vous pour « ${keyword || '...'} » ?`
        : lang === 'es'
        ? `¿Dónde apareces para «${keyword || '...'}»?`
        : `Where do you rank for "${keyword || '...'}"?`,
    sub:
      lang === 'fr'
        ? `Nous allons analyser ${totalPoints} points disposés en ${rings} anneaux autour de votre établissement.`
        : lang === 'es'
        ? `Analizaremos ${totalPoints} puntos en ${rings} anillos alrededor de tu negocio.`
        : `Analyze ${totalPoints} sample points arranged across ${rings} concentric rings around your location.`,
    keywordLabel: lang === 'fr' ? 'Mot-clé analysé' : lang === 'es' ? 'Palabra clave' : 'Target keyword',
    spacingLabel: lang === 'fr' ? 'Espacement entre anneaux' : lang === 'es' ? 'Espaciado de puntos' : 'Ring spacing',
    ringsLabel: lang === 'fr' ? 'Nombre d’anneaux' : lang === 'es' ? 'Número de anillos' : 'Number of rings',
    ringsUnit: lang === 'fr' ? 'anneaux' : lang === 'es' ? 'anillos' : 'rings',
    pointsWord: lang === 'fr' ? 'points' : lang === 'es' ? 'puntos' : 'points',
    creditsAvail: lang === 'fr' ? 'Crédits disponibles' : lang === 'es' ? 'Créditos disponibles' : 'Available credits',
    creditsNeeded: lang === 'fr' ? 'requis' : lang === 'es' ? 'requeridos' : 'required',
    runScan: lang === 'fr' ? 'Lancer le scan' : lang === 'es' ? 'Iniciar escaneo' : 'Run Geo-Scan',
    scanning: lang === 'fr' ? 'Analyse en cours...' : lang === 'es' ? 'Analizando...' : 'Scanning...',
    addCredits: lang === 'fr' ? 'Obtenir des crédits (+50 démo)' : lang === 'es' ? 'Añadir créditos (+50 demo)' : 'Get Credits (+50 demo)',
    reset: lang === 'fr' ? 'Réinitialiser' : lang === 'es' ? 'Reiniciar' : 'Reset preview',
    demoNote:
      lang === 'fr'
        ? 'Carte et positions simulées pour l’aperçu avant connexion de l’API Google Maps.'
        : lang === 'es'
        ? 'Mapa y posiciones simulados hasta conectar la API de Google Maps.'
        : 'Stylized map & simulated positions shown until live Google Maps API is connected.',
    selectedPointTitle: lang === 'fr' ? 'Point sélectionné' : lang === 'es' ? 'Punto seleccionado' : 'Selected node',
    centerLabel: lang === 'fr' ? 'Centre (établissement)' : lang === 'es' ? 'Centro (negocio)' : 'Center (location)',
    ringLabel: lang === 'fr' ? 'Anneau' : lang === 'es' ? 'Anillo' : 'Ring',
  };

  const handleRun = () => {
    if (!enoughCredits) {
      onAddCredits(Math.max(50, totalPoints));
      return;
    }
    setScanning(true);
    window.setTimeout(() => {
      setScanning(false);
      setHasScanned(true);
      onScanComplete(
        totalPoints,
        lang === 'fr'
          ? `Scan « ${keyword} » (${totalPoints} pts) validé`
          : lang === 'es'
          ? `Escaneo «${keyword}» (${totalPoints} pts) validado`
          : `Geo-scan "${keyword}" (${totalPoints} pts) completed`,
      );
    }, 520);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
      {/* LEFT STAGE: Stylized interactive radial map canvas */}
      <div className="xl:col-span-8 rounded-2xl border border-[#E5EAF1] bg-white overflow-hidden flex flex-col">
        <div className="px-5 py-3.5 border-b border-[#E5EAF1] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="h-4 w-4 text-[#16B8A6] shrink-0" />
            <span className="font-display text-sm font-bold text-[#14213D] truncate">{businessName}</span>
            <span className="hidden sm:inline text-xs text-[#64748B] truncate">· {businessAddress}</span>
          </div>
          <div className="flex items-center gap-3 text-xs tabular-nums">
            <span className="text-[#64748B]">
              {lang === 'fr' ? 'Rayon' : lang === 'es' ? 'Radio' : 'Radius'}:{' '}
              <strong className="text-[#14213D]">{formatDistance(totalRadiusKm)}</strong>
            </span>
            {hasScanned && (
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Top 3: {top3Count}/{totalPoints}
              </span>
            )}
          </div>
        </div>

        {/* SVG Stylized City Grid + Concentric Rings */}
        <div className="relative flex-1 min-h-[410px] sm:min-h-[460px] bg-[#0B1426] overflow-hidden select-none">
          <svg
            viewBox="0 0 600 460"
            className="w-full h-full block"
            role="img"
            aria-label={copy.headline}
          >
            <defs>
              <radialGradient id="lbMapGlow" cx="50%" cy="50%" r="52%">
                <stop offset="0%" stopColor="#16B8A6" stopOpacity="0.16" />
                <stop offset="65%" stopColor="#0E7A6E" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#070E1C" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtle background & urban street blocks */}
            <rect x="0" y="0" width="600" height="460" fill="#0B1426" />
            <g stroke="#1C2D4A" strokeWidth="1" opacity="0.65">
              {Array.from({ length: 13 }).map((_, i) => (
                <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="460" />
              ))}
              {Array.from({ length: 10 }).map((_, i) => (
                <line key={`h-${i}`} x1="0" y1={i * 50} x2="600" y2={i * 50} />
              ))}
            </g>
            {/* Diagonal arterial avenues */}
            <g stroke="#243A5E" strokeWidth="2.5" opacity="0.7">
              <line x1="0" y1="360" x2="600" y2="95" />
              <line x1="110" y1="0" x2="460" y2="460" />
              <line x1="0" y1="140" x2="600" y2="305" strokeWidth="1.5" />
            </g>
            {/* Soft river / green park hint */}
            <path
              d="M -20 420 Q 170 320, 320 355 T 620 265"
              fill="none"
              stroke="#123044"
              strokeWidth="16"
              opacity="0.7"
            />
            <rect x="0" y="0" width="600" height="460" fill="url(#lbMapGlow)" />

            {/* Concentric ring guides */}
            {Array.from({ length: rings }).map((_, idx) => {
              const r = idx + 1;
              const radiusPx = (r / rings) * 185;
              return (
                <circle
                  key={`ring-${r}`}
                  cx="300"
                  cy="230"
                  r={radiusPx}
                  fill="none"
                  stroke={hasScanned ? '#10B981' : '#16B8A6'}
                  strokeOpacity={hasScanned ? 0.28 : 0.22}
                  strokeWidth="1.1"
                  strokeDasharray="4 4"
                />
              );
            })}

            {/* Interactive radial scan pins */}
            {points.map((pt) => {
              const cx = 300 + pt.x * 185;
              const cy = 230 + pt.y * 185;
              const isSelected = pt.id === selectedId;
              const isCenter = pt.ring === 0;
              const styled = rankColors(pt.rank);
              const baseR = isCenter ? 14 : hasScanned ? 11 : 7;

              return (
                <g
                  key={pt.id}
                  onClick={() => setSelectedId(pt.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={baseR + 6}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.8"
                      strokeOpacity="0.85"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={baseR}
                    fill={hasScanned ? styled.fill : isCenter ? '#F4B942' : '#16B8A6'}
                    stroke="#070E1C"
                    strokeWidth="2"
                  />
                  {hasScanned ? (
                    <text
                      x={cx}
                      y={cy + 3.5}
                      textAnchor="middle"
                      fontSize={isCenter ? '10' : '8.5'}
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                      fill={styled.text}
                    >
                      {pt.rank}
                    </text>
                  ) : isCenter ? (
                    <circle cx={cx} cy={cy} r="4" fill="#0B1426" />
                  ) : null}
                </g>
              );
            })}
          </svg>

          {/* Bottom-left compact node inspector */}
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:min-w-[240px] rounded-xl border border-white/12 bg-[#070E1C]/90 backdrop-blur-md px-3.5 py-2.5 text-white">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300">
                <Crosshair className="h-3.5 w-3.5 text-[#16B8A6]" />
                {selectedPoint.ring === 0 ? copy.centerLabel : `${copy.ringLabel} ${selectedPoint.ring}`}
              </span>
              <span className="font-mono-data text-[11px] text-slate-300">
                {formatDistance(selectedPoint.distKm)}
              </span>
            </div>
            {hasScanned && (
              <div className="mt-1 flex items-center justify-between text-xs tabular-nums">
                <span className="text-slate-400">
                  {lang === 'fr' ? 'Position estimée' : lang === 'es' ? 'Posición estimada' : 'Estimated rank'}
                </span>
                <span className="font-mono-data font-bold text-emerald-400">#{selectedPoint.rank}</span>
              </div>
            )}
          </div>

          {/* Bottom-right legend */}
          <div className="hidden sm:flex absolute bottom-3 right-3 items-center gap-3 rounded-lg border border-white/10 bg-[#070E1C]/88 px-3 py-2 text-[11px] text-slate-300">
            {hasScanned ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]" /> #1–3
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F4B942]" /> #4–7
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#64748B]" /> #8+
                </span>
              </>
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F4B942]" />
                {lang === 'fr' ? 'Centre' : lang === 'es' ? 'Centro' : 'Center'}
                <span className="ml-2 h-2.5 w-2.5 rounded-full bg-[#16B8A6]" />
                {lang === 'fr' ? 'Points à scanner' : lang === 'es' ? 'Puntos a escanear' : 'Scan points'}
              </span>
            )}
          </div>
        </div>

        <div className="px-5 py-2.5 border-t border-[#E5EAF1] bg-[#F7F9FC] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B]">
          <span>{copy.demoNote}</span>
          {hasScanned && (
            <button
              type="button"
              onClick={() => setHasScanned(false)}
              className="inline-flex items-center gap-1 font-semibold text-[#14213D] hover:text-[#16B8A6]"
            >
              <RotateCcw className="h-3 w-3" />
              {copy.reset}
            </button>
          )}
        </div>
      </div>

      {/* RIGHT CONTROL PANEL: Clean docked configuration */}
      <div className="xl:col-span-4 rounded-2xl border border-[#E5EAF1] bg-white p-6 flex flex-col justify-between gap-6">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#0E7A6E]">{copy.kicker}</p>
            <h2 className="mt-1.5 font-display text-xl font-extrabold text-[#14213D] leading-snug">
              {copy.headline}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#64748B]">{copy.sub}</p>
          </div>

          {/* Keyword input */}
          <div>
            <label htmlFor="lb-geo-keyword" className="block text-xs font-semibold text-[#14213D] mb-1.5">
              {copy.keywordLabel}
            </label>
            <input
              id="lb-geo-keyword"
              type="text"
              value={keyword}
              onChange={(e) => {
                onKeywordChange(e.target.value);
                if (hasScanned) setHasScanned(false);
              }}
              placeholder={lang === 'fr' ? 'ex. barbier, café, coiffeur' : 'e.g. barber, cafe, dentist'}
              className="w-full rounded-lg border border-[#E5EAF1] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#14213D] focus:outline-none focus:border-[#16B8A6]"
            />
          </div>

          {/* Distance slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="lb-geo-dist" className="font-semibold text-[#14213D]">
                {copy.spacingLabel}
              </label>
              <span className="font-mono-data font-bold text-[#0E7A6E]">
                {formatDistance(spacingKm)}
              </span>
            </div>
            <input
              id="lb-geo-dist"
              type="range"
              min={0}
              max={DISTANCE_STEPS.length - 1}
              value={distIdx}
              onChange={(e) => {
                setDistIdx(Number(e.target.value));
                if (hasScanned) setHasScanned(false);
              }}
              className="lb-slider w-full"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#64748B] font-mono-data">
              <span>100 m</span>
              <span>30 km</span>
            </div>
          </div>

          {/* Rings slider */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="lb-geo-rings" className="font-semibold text-[#14213D]">
                {copy.ringsLabel}
              </label>
              <span className="font-mono-data font-bold text-[#0E7A6E]">
                {rings} {copy.ringsUnit}
              </span>
            </div>
            <input
              id="lb-geo-rings"
              type="range"
              min={2}
              max={6}
              value={rings}
              onChange={(e) => {
                setRings(Number(e.target.value));
                if (hasScanned) setHasScanned(false);
              }}
              className="lb-slider w-full"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#64748B] font-mono-data">
              <span>2</span>
              <span>6</span>
            </div>
          </div>

          {/* Live Points & Credits readout */}
          <div className="rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] p-4 space-y-2 text-xs tabular-nums">
            <div className="flex items-center justify-between">
              <span className="text-[#64748B]">{copy.pointsWord}</span>
              <span className="font-mono-data font-bold text-[#14213D]">{totalPoints} {copy.pointsWord}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#64748B] inline-flex items-center gap-1">
                <Coins className="h-3.5 w-3.5 text-[#F4B942]" />
                {copy.creditsAvail}
              </span>
              <span
                className={`font-mono-data font-bold ${
                  enoughCredits ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {credits} / {totalPoints} {copy.creditsNeeded}
              </span>
            </div>
            {hasScanned && (
              <div className="pt-2 mt-2 border-t border-[#E5EAF1] flex items-center justify-between">
                <span className="text-[#64748B]">
                  {lang === 'fr' ? 'Position moyenne' : lang === 'es' ? 'Posición media' : 'Average rank'}
                </span>
                <span className="font-mono-data font-bold text-emerald-600 dark:text-emerald-400">
                  #{avgRank}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            disabled={scanning}
            onClick={handleRun}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
              enoughCredits
                ? hasScanned
                  ? 'bg-emerald-500 text-[#052E16] hover:bg-emerald-400'
                  : 'bg-[#16B8A6] text-[#0B1426] hover:bg-[#19ccb8]'
                : 'bg-[#14213D] text-white hover:bg-[#1c2d52]'
            } disabled:opacity-60`}
          >
            {enoughCredits ? <Radar className="h-4 w-4" /> : <Coins className="h-4 w-4 text-[#F4B942]" />}
            <span>
              {scanning
                ? copy.scanning
                : enoughCredits
                ? copy.runScan
                : copy.addCredits}
            </span>
          </button>

          {enoughCredits && (
            <button
              type="button"
              onClick={() => onAddCredits(50)}
              className="w-full text-center text-xs font-medium text-[#64748B] hover:text-[#14213D] transition-colors py-1"
            >
              + 50 {lang === 'fr' ? 'crédits de démonstration' : lang === 'es' ? 'créditos demo' : 'demo credits'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
