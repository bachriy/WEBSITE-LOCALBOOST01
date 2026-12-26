import { useMemo, useState } from 'react';
import { MapPin, Radar, Coins, CheckCircle2, RotateCcw, Crosshair } from 'lucide-react';
import type { Lang } from '../../types/site';
import { RANK_COLOR_TIERS, getRankPinStyle } from '../../utils/geoGrid';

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

function rankColors(rank: number): { fill: string; text: string } {
  return getRankPinStyle(rank);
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

        {/* Light Cartographic SVG Map + Concentric Rings (harmonized with website modal & showcase) */}
        <div className="relative flex-1 min-h-[410px] sm:min-h-[460px] bg-[#EBECE7] overflow-hidden select-none lb-keep-light">
          <div className="absolute left-3 top-3 z-10 rounded-lg border border-slate-200/90 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#14213D] shadow-sm tabular-nums">
            {lang === 'fr'
              ? `Rayon de ${formatDistance(totalRadiusKm)}`
              : lang === 'es'
              ? `Radio de ${formatDistance(totalRadiusKm)}`
              : `${formatDistance(totalRadiusKm)} radius`}
          </div>

          <svg
            viewBox="0 0 600 460"
            className="w-full h-full block"
            role="img"
            aria-label={copy.headline}
          >
            <rect x="0" y="0" width="600" height="460" fill="#EBECE7" />
            {/* Parks */}
            <polygon points="-20,90 95,62 115,140 25,165" fill="#CDE5BF" />
            <polygon points="455,30 585,22 602,118 475,132" fill="#CDE5BF" />
            <polygon points="485,335 615,320 622,445 502,445" fill="#CDE5BF" />
            <polygon points="22,340 120,322 142,408 32,428" fill="#CDE5BF" />
            {/* River */}
            <path
              d="M 348 -40 Q 315 120, 280 232 T 218 500"
              fill="none"
              stroke="#8AD0E6"
              strokeWidth="26"
              opacity="0.72"
            />
            {/* Secondary streets */}
            <g stroke="#FFFFFF" strokeWidth="3" opacity="0.88">
              <line x1="-40" y1="78" x2="640" y2="106" />
              <line x1="-40" y1="162" x2="640" y2="192" />
              <line x1="-40" y1="248" x2="640" y2="278" />
              <line x1="-40" y1="338" x2="640" y2="364" />
              <line x1="94" y1="-40" x2="68" y2="500" />
              <line x1="188" y1="-40" x2="160" y2="500" />
              <line x1="418" y1="-40" x2="444" y2="500" />
              <line x1="515" y1="-40" x2="538" y2="500" />
            </g>
            {/* Main avenues */}
            <g stroke="#F8E7B9" strokeWidth="7" opacity="0.92">
              <line x1="-40" y1="32" x2="640" y2="375" />
              <line x1="-40" y1="395" x2="640" y2="170" />
            </g>

            {/* Concentric teal ring guides */}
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
                  stroke="#0E7A6E"
                  strokeOpacity="0.24"
                  strokeWidth="1.25"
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
              const baseR = isCenter ? 14 : hasScanned ? 11.5 : 8;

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
                      r={baseR + 5}
                      fill="none"
                      stroke="#0B1426"
                      strokeWidth="2"
                      strokeOpacity="0.65"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={baseR}
                    fill={hasScanned ? styled.fill : isCenter ? '#0E7A6E' : '#16B8A6'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                  {hasScanned ? (
                    <text
                      x={cx}
                      y={cy + 3.5}
                      textAnchor="middle"
                      fontSize={isCenter ? '11' : pt.rank > 60 ? '8' : '9.5'}
                      fontWeight="800"
                      fontFamily="Manrope, system-ui, sans-serif"
                      fill={styled.text}
                    >
                      {pt.rank > 60 ? '60+' : pt.rank}
                    </text>
                  ) : isCenter ? (
                    <circle cx={cx} cy={cy} r="3.5" fill="#FFFFFF" />
                  ) : null}
                </g>
              );
            })}
          </svg>

          {/* Bottom-left compact node inspector */}
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:min-w-[235px] rounded-xl border border-slate-200/90 bg-white/95 backdrop-blur-md px-3.5 py-2.5 text-[#14213D] shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#14213D]">
                <Crosshair className="h-3.5 w-3.5 text-[#0E7A6E]" />
                {selectedPoint.ring === 0 ? copy.centerLabel : `${copy.ringLabel} ${selectedPoint.ring}`}
              </span>
              <span className="font-mono-data text-[11px] text-[#64748B]">
                {formatDistance(selectedPoint.distKm)}
              </span>
            </div>
            {hasScanned && (
              <div className="mt-1 flex items-center justify-between text-xs tabular-nums">
                <span className="text-[#64748B]">
                  {lang === 'fr' ? 'Position estimée' : lang === 'es' ? 'Posición estimada' : 'Estimated rank'}
                </span>
                <span className="font-mono-data font-bold text-[#0E7A6E]">#{selectedPoint.rank}</span>
              </div>
            )}
          </div>

          {/* Bottom-right unified 6-tier legend */}
          <div className="hidden sm:flex absolute bottom-3 right-3 flex-wrap items-center gap-2.5 rounded-lg border border-slate-200/90 bg-white/95 px-3 py-2 text-[10px] font-medium text-[#475569] shadow-sm">
            {hasScanned ? (
              RANK_COLOR_TIERS.map((tier) => (
                <span key={tier.label} className="inline-flex items-center gap-1">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: tier.color }} />
                  {tier.label === '60+'
                    ? lang === 'fr'
                      ? 'Hors top 60'
                      : lang === 'es'
                      ? 'Fuera top 60'
                      : 'Outside top 60'
                    : tier.label}
                </span>
              ))
            ) : (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#0E7A6E]" />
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
