import { useMemo, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
} from '@vis.gl/react-google-maps';
import { Crosshair, Layers, Minus, Plus } from 'lucide-react';
import type { ProspectActivityItem, ProspectBatch, ProspectRecord } from '../../types/prospecting';
import { getRankPinStyle } from '../../utils/geoGrid';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

interface ProspectDiscoveryMapProps {
  batch: ProspectBatch;
  prospects: ProspectRecord[];
  selectedActivity?: ProspectActivityItem | null;
  followActivity: boolean;
  onToggleFollow: () => void;
  onResetView: () => void;
  onSelectProspect?: (p: ProspectRecord) => void;
}

/**
 * Interactive discovery map for "La découverte en direct".
 * Renders real Google Maps via @vis.gl/react-google-maps + AdvancedMarker when VITE_GOOGLE_MAPS_API_KEY
 * is set, and falls back to an interactive cartographic SVG radar grid in preview mode.
 */
export function ProspectDiscoveryMap({
  batch,
  prospects,
  selectedActivity,
  followActivity,
  onToggleFollow,
  onResetView,
  onSelectProspect,
}: ProspectDiscoveryMapProps) {
  const [zoom, setZoom] = useState(1);

  const cityLabel = batch.criteria.locations[0] || 'Austin, TX · South Congress, USA';
  const batchProspects = useMemo(
    () => prospects.filter((p) => p.batchId === batch.id),
    [prospects, batch.id],
  );

  // Convert lat/lng deltas into SVG coordinates inside 640x360 viewport
  const projected = useMemo(() => {
    const centerLat = batch.centerLat || 30.2496;
    const centerLng = batch.centerLng || -97.7495;
    const span = 0.045 / zoom;
    return batchProspects.map((p, idx) => {
      const dx = (p.lng - centerLng) / span;
      const dy = -(p.lat - centerLat) / (span * 0.65);
      const x = Math.max(48, Math.min(592, 320 + dx * 220));
      const y = Math.max(48, Math.min(312, 180 + dy * 135));
      return { prospect: p, x, y, idx };
    });
  }, [batch.centerLat, batch.centerLng, batchProspects, zoom]);

  const activeCallout = selectedActivity || batch.activities[0] || null;
  const activeGridDone = activeCallout?.gridProgress
    ? Number(activeCallout.gridProgress.split('/')[0] || 0)
    : batch.status === 'completed'
    ? 25
    : Math.min(25, Math.max(1, Math.round((batch.deliveredCount / Math.max(1, batch.criteria.targetCount)) * 25)));

  const renderRealMap = Boolean(MAPS_API_KEY) && batch.source === 'google_places_live';

  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-xl border border-[#E5EAF1] bg-[#EAECE6] lb-keep-light select-none">
      {/* Top-left city & follow chips */}
      <div className="absolute left-3 top-3 z-20 flex flex-wrap items-center gap-2">
        <span className="rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#14213D] shadow-xs">
          {cityLabel}
        </span>
        {batch.source !== 'google_places_live' && (
          <span className="rounded-lg border border-amber-300/80 bg-amber-50/95 px-2 py-1 text-[10px] font-bold text-amber-800 shadow-xs">
            Aperçu démo (API Maps non connectée)
          </span>
        )}
      </div>

      {/* Top-right controls matching screenshot */}
      <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleFollow}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold shadow-xs transition-colors ${
            followActivity
              ? 'border-[#16B8A6] bg-[#ECFDF5] text-[#0E7A6E]'
              : 'border-slate-200 bg-white/95 text-[#334155] hover:border-[#16B8A6]'
          }`}
        >
          <Crosshair className="h-3.5 w-3.5" />
          <span>Suivre l&apos;activité</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setZoom(1);
            onResetView();
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#334155] shadow-xs hover:border-[#16B8A6]"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>Toute la zone</span>
        </button>
      </div>

      {/* Right zoom stack */}
      <div className="absolute right-3 top-14 z-20 flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white/95 shadow-xs">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(2.4, Number((z + 0.3).toFixed(1))))}
          className="p-1.5 text-[#334155] hover:bg-slate-100 border-b border-slate-200"
          aria-label="Zoom avant"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.3).toFixed(1))))}
          className="p-1.5 text-[#334155] hover:bg-slate-100"
          aria-label="Zoom arrière"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Floating active inspection tooltip */}
      {activeCallout && (
        <div className="absolute left-3 top-14 z-20 max-w-[235px] rounded-xl border border-slate-200/90 bg-white/95 backdrop-blur-sm p-3 shadow-md">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#14213D]">
            <span
              className={`h-2 w-2 rounded-full ${
                activeCallout.kind === 'delivered'
                  ? 'bg-[#0E7A6E]'
                  : activeCallout.kind === 'rejected'
                  ? 'bg-rose-500'
                  : 'bg-[#16B8A6] animate-pulse'
              }`}
            />
            <span className="truncate">{activeCallout.category}</span>
          </div>
          <p className="mt-0.5 text-[11px] font-medium text-[#475569] leading-snug">
            {activeCallout.businessName ? `${activeCallout.businessName} · ` : ''}
            {activeCallout.statusText}
          </p>
          <p className="mt-1 font-mono-data text-[10px] text-[#64748B]">
            {activeCallout.gridProgress
              ? `${activeCallout.gridProgress} points de recherche reçus`
              : `${activeGridDone}/25 points · Depuis ${activeCallout.elapsedSec} s`}
          </p>
        </div>
      )}

      {renderRealMap ? (
        <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']}>
          <GoogleMap
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={ATTRIBUTION_IDS}
            defaultCenter={{ lat: batch.centerLat || 30.2496, lng: batch.centerLng || -97.7495 }}
            defaultZoom={12}
            gestureHandling="greedy"
            streetViewControl={false}
            mapTypeControl={false}
            fullscreenControl={false}
            style={{ width: '100%', height: '100%' }}
          >
            {batchProspects.map((p) => (
              <AdvancedMarker
                key={p.id}
                position={{ lat: p.lat, lng: p.lng }}
                title={`${p.name} (#${p.avgRank})`}
                onClick={() => onSelectProspect?.(p)}
              >
                <div
                  className={`h-5 w-5 rounded-full border-2 border-white shadow-md flex items-center justify-center text-[9px] font-bold text-white ${
                    p.auditStatus === 'auditing'
                      ? 'bg-[#4F46E5]'
                      : !p.hasOwnWebsite
                      ? 'bg-amber-500'
                      : 'bg-[#0E7A6E]'
                  }`}
                />
              </AdvancedMarker>
            ))}
          </GoogleMap>
        </APIProvider>
      ) : (
        <svg viewBox="0 0 640 360" className="h-full w-full block" role="img" aria-label={`Carte de prospection ${cityLabel}`}>
          {/* Cartographic terrain */}
          <rect width="640" height="360" fill="#EAECE6" />
          {/* Parks & green belts */}
          <polygon points="-20,130 140,85 168,210 25,245" fill="#CFE6C3" />
          <polygon points="445,25 650,15 650,150 475,165" fill="#CFE6C3" />
          <polygon points="490,260 650,245 650,375 510,375" fill="#D5E9CB" />
          <polygon points="10,275 180,255 210,360 10,360" fill="#D5E9CB" />
          {/* Water feature */}
          <path d="M 110 215 Q 170 205, 195 250 T 145 315 L 88 280 Z" fill="#A7D8EB" opacity="0.72" />
          <path d="M 410 -15 Q 378 88, 398 188 T 360 385" fill="none" stroke="#9BD3E8" strokeWidth="14" opacity="0.55" />
          {/* Fine street grid */}
          <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.9">
            <line x1="-10" y1="68" x2="650" y2="95" />
            <line x1="-10" y1="145" x2="650" y2="128" />
            <line x1="-10" y1="220" x2="650" y2="232" />
            <line x1="-10" y1="295" x2="650" y2="280" />
            <line x1="125" y1="-10" x2="95" y2="370" />
            <line x1="255" y1="-10" x2="275" y2="370" />
            <line x1="388" y1="-10" x2="412" y2="370" />
            <line x1="518" y1="-10" x2="540" y2="370" />
          </g>
          {/* Main arterial roads */}
          <g stroke="#F9E3A6" strokeWidth="6" opacity="0.92">
            <line x1="-20" y1="45" x2="660" y2="305" />
            <line x1="140" y1="-15" x2="495" y2="380" />
          </g>

          {/* Dashed overall search zone boundary */}
          <rect
            x="92"
            y="42"
            width="456"
            height="276"
            rx="8"
            fill="none"
            stroke="#334155"
            strokeWidth="1.5"
            strokeDasharray="6 5"
            opacity="0.45"
          />

          {/* Active 25-point scanning sub-zone rectangle */}
          <g transform={`translate(${320 - 82 * zoom}, ${180 - 72 * zoom}) scale(${zoom})`}>
            <rect
              x="0"
              y="0"
              width="164"
              height="144"
              fill={batch.status === 'running' ? 'rgba(14, 122, 110, 0.08)' : 'rgba(59, 130, 246, 0.07)'}
              stroke={batch.status === 'running' ? '#0E7A6E' : '#4F46E5'}
              strokeWidth="1.75"
              rx="4"
            />
            {Array.from({ length: 25 }).map((_, i) => {
              const row = Math.floor(i / 5);
              const col = i % 5;
              const px = 20 + col * 31;
              const py = 18 + row * 27;
              const received = i < activeGridDone;
              return (
                <circle
                  key={i}
                  cx={px}
                  cy={py}
                  r={received ? 4.2 : 3.2}
                  fill={received ? '#0E7A6E' : '#FFFFFF'}
                  stroke={received ? '#FFFFFF' : '#64748B'}
                  strokeWidth="1.5"
                />
              );
            })}
          </g>

          {/* Prospect pins */}
          {projected.map(({ prospect, x, y }) => {
            const isAuditing = prospect.auditStatus === 'auditing';
            const fill = isAuditing ? '#4F46E5' : !prospect.hasOwnWebsite ? '#D97706' : '#0E7A6E';
            return (
              <g
                key={prospect.id}
                onClick={() => onSelectProspect?.(prospect)}
                className="cursor-pointer"
              >
                <title>{`${prospect.name} · ${prospect.category} · #${prospect.avgRank}`}</title>
                <circle cx={x} cy={y} r="10" fill={fill} opacity="0.2" />
                <circle cx={x} cy={y} r="5.5" fill={fill} stroke="#FFFFFF" strokeWidth="2" />
              </g>
            );
          })}

          {/* Subtle cluster indicator if many prospects */}
          {batchProspects.length >= 6 && (
            <g transform="translate(268, 250)">
              <circle r="11" fill="#1E293B" stroke="#FFFFFF" strokeWidth="2" />
              <text textAnchor="middle" y="3.5" fontSize="10" fontWeight="700" fill="#FFFFFF">
                {Math.min(batchProspects.length, 4)}
              </text>
            </g>
          )}
        </svg>
      )}
    </div>
  );
}

interface MiniComparisonGridProps {
  title: string;
  subtitleLabel: string;
  points25: number[];
  avgRank: number;
  presenceText: string;
  top3Pct: number;
  top10Pct: number;
  accent?: 'prospect' | 'competitor';
}

export function MiniComparisonGridMap({
  title,
  subtitleLabel,
  points25,
  avgRank,
  presenceText,
  top3Pct,
  top10Pct,
}: MiniComparisonGridProps) {
  // Layout 25 points in center + 2 concentric rings (1 + 8 + 16 = 25) matching the video report!
  const coords = useMemo(() => {
    const out: Array<{ x: number; y: number; rank: number }> = [
      { x: 180, y: 112, rank: points25[0] ?? 10 },
    ];
    for (let k = 0; k < 8; k += 1) {
      const a = (Math.PI * 2 * k) / 8 - Math.PI / 2;
      out.push({
        x: 180 + Math.cos(a) * 44,
        y: 112 + Math.sin(a) * 44,
        rank: points25[1 + k] ?? 12,
      });
    }
    for (let k = 0; k < 16; k += 1) {
      const a = (Math.PI * 2 * k) / 16 - Math.PI / 2;
      out.push({
        x: 180 + Math.cos(a) * 86,
        y: 112 + Math.sin(a) * 86,
        rank: points25[9 + k] ?? 15,
      });
    }
    return out;
  }, [points25]);

  return (
    <div className="rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-white dark:bg-[#0B1426] p-4 space-y-3">
      <div>
        <p className="text-[11px] font-semibold text-[#0E7A6E] dark:text-[#2DD4BF]">{subtitleLabel}</p>
        <h4 className="font-display text-sm font-extrabold text-[#14213D] dark:text-white truncate">{title}</h4>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-[#E5EAF1] bg-[#EAECE6] lb-keep-light">
        <span className="absolute left-2.5 top-2.5 z-10 rounded-md border border-slate-200 bg-white/95 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#334155]">
          Zone analysée · 2 km · 3,1 km²
        </span>
        <svg viewBox="0 0 360 224" className="w-full h-auto block">
          <rect width="360" height="224" fill="#EAECE6" />
          <polygon points="0,40 90,25 108,110 0,130" fill="#CFE6C3" />
          <polygon points="270,12 360,8 360,118 286,125" fill="#CFE6C3" />
          <path d="M 32 145 Q 92 150, 108 210 L 40 224 L 0 185 Z" fill="#A7D8EB" opacity="0.65" />
          <g stroke="#FFFFFF" strokeWidth="2.5" opacity="0.9">
            <line x1="0" y1="70" x2="360" y2="85" />
            <line x1="0" y1="150" x2="360" y2="140" />
            <line x1="95" y1="0" x2="115" y2="224" />
            <line x1="245" y1="0" x2="225" y2="224" />
          </g>
          <line x1="0" y1="190" x2="360" y2="45" stroke="#F9E3A6" strokeWidth="4.5" opacity="0.9" />
          {coords.map((pt, i) => {
            const st = getRankPinStyle(pt.rank);
            return (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r="9.5" fill={st.fill} stroke="#FFFFFF" strokeWidth="1.5" />
                <text
                  x={pt.x}
                  y={pt.y + 3}
                  textAnchor="middle"
                  fontSize={pt.rank >= 60 ? '6.5' : '8.5'}
                  fontWeight="800"
                  fill={st.text}
                >
                  {pt.rank >= 60 ? '60+' : pt.rank}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-4 gap-2 pt-1 text-center tabular-nums">
        <div>
          <p className="text-[10px] text-[#64748B]">Position moy.</p>
          <p className="font-mono-data text-xs font-extrabold text-[#14213D] dark:text-white">#{avgRank.toFixed(1)}</p>
        </div>
        <div>
          <p className="text-[10px] text-[#64748B]">Grille</p>
          <p className="font-mono-data text-xs font-extrabold text-[#14213D] dark:text-white">{presenceText}</p>
        </div>
        <div>
          <p className="text-[10px] text-[#64748B]">Top 3</p>
          <p className="font-mono-data text-xs font-extrabold text-[#0E7A6E] dark:text-[#2DD4BF]">{top3Pct}%</p>
        </div>
        <div>
          <p className="text-[10px] text-[#64748B]">Top 10</p>
          <p className="font-mono-data text-xs font-extrabold text-[#14213D] dark:text-white">{top10Pct}%</p>
        </div>
      </div>
    </div>
  );
}
