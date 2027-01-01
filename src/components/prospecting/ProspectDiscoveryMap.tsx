import { useMemo, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
} from '@vis.gl/react-google-maps';
import { Crosshair, Layers } from 'lucide-react';
import type { ProspectActivityItem, ProspectBatch, ProspectRecord } from '../../types/prospecting';
import { getRankPinStyle } from '../../utils/geoGrid';
import {
  InteractiveStreetMap,
  type StreetMapPin,
  type StreetMapRect,
} from '../platform/InteractiveStreetMap';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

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
 * Renders real Google Maps when VITE_GOOGLE_MAPS_API_KEY is configured, and otherwise
 * renders a real interactive OpenStreetMap/CARTO street map via Leaflet (zero flat SVG fallback).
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
  const [fitTick, setFitTick] = useState(0);

  const cityLabel = batch.criteria.locations[0] || 'Austin, TX · South Congress, USA';
  const centerLat = batch.centerLat || 30.2496;
  const centerLng = batch.centerLng || -97.7495;
  const batchProspects = useMemo(
    () => prospects.filter((p) => p.batchId === batch.id),
    [prospects, batch.id],
  );

  const activeCallout = selectedActivity || batch.activities[0] || null;
  const activeGridDone = activeCallout?.gridProgress
    ? Number(activeCallout.gridProgress.split('/')[0] || 0)
    : batch.status === 'completed'
    ? 25
    : Math.min(25, Math.max(1, Math.round((batch.deliveredCount / Math.max(1, batch.criteria.targetCount)) * 25)));

  const renderRealGoogleMap = Boolean(MAPS_API_KEY) && batch.source === 'google_places_live';

  const zoneRects = useMemo<StreetMapRect[]>(
    () => [
      {
        id: 'outer-zone',
        bounds: [
          [centerLat - 0.022, centerLng - 0.03],
          [centerLat + 0.022, centerLng + 0.03],
        ],
        color: '#334155',
        weight: 1.5,
        dashArray: '6 5',
        fillColor: '#334155',
        fillOpacity: 0.03,
      },
      {
        id: 'active-subzone',
        bounds: [
          [centerLat - 0.011, centerLng - 0.013],
          [centerLat + 0.011, centerLng + 0.013],
        ],
        color: batch.status === 'running' ? '#0E7A6E' : '#4F46E5',
        weight: 2,
        fillColor: batch.status === 'running' ? '#0E7A6E' : '#4F46E5',
        fillOpacity: 0.08,
      },
    ],
    [centerLat, centerLng, batch.status],
  );

  const streetPins = useMemo<StreetMapPin[]>(() => {
    const out: StreetMapPin[] = [];

    // 25 scanning grid points inside the active sub-zone
    for (let i = 0; i < 25; i += 1) {
      const row = Math.floor(i / 5);
      const col = i % 5;
      const lat = centerLat + 0.0085 - row * 0.00425;
      const lng = centerLng - 0.0105 + col * 0.00525;
      const received = i < activeGridDone;
      out.push({
        id: `scan-dot-${i}`,
        lat,
        lng,
        size: [10, 10],
        zIndexOffset: 10,
        html: `<div style="width:${received ? 9 : 7}px;height:${received ? 9 : 7}px;border-radius:9999px;background:${received ? '#0E7A6E' : '#FFFFFF'};border:1.5px solid ${received ? '#FFFFFF' : '#64748B'};box-shadow:0 1px 4px rgba(15,23,42,0.2);"></div>`,
      });
    }

    // Prospect markers
    for (const p of batchProspects) {
      const isAuditing = p.auditStatus === 'auditing';
      const fill = isAuditing ? '#4F46E5' : !p.hasOwnWebsite ? '#D97706' : '#0E7A6E';
      out.push({
        id: `prospect-${p.id}`,
        lat: p.lat,
        lng: p.lng,
        size: [18, 18],
        zIndexOffset: 300,
        title: `${p.name} · ${p.category} · #${p.avgRank}`,
        html: `<div style="position:relative;width:18px;height:18px;display:flex;align-items:center;justify-content:center;cursor:pointer;" title="${escapeHtml(p.name)}"><span style="position:absolute;inset:0;border-radius:9999px;background:${fill};opacity:0.22;"></span><span style="width:11px;height:11px;border-radius:9999px;background:${fill};border:2px solid #FFFFFF;box-shadow:0 2px 6px rgba(15,23,42,0.3);"></span></div>`,
        onClick: () => onSelectProspect?.(p),
      });
    }

    return out;
  }, [batchProspects, centerLat, centerLng, activeGridDone, onSelectProspect]);

  const fitBoundsPoints = useMemo(() => {
    const pts = [
      { lat: centerLat - 0.025, lng: centerLng - 0.033 },
      { lat: centerLat + 0.025, lng: centerLng + 0.033 },
    ];
    for (const p of batchProspects) pts.push({ lat: p.lat, lng: p.lng });
    return pts;
  }, [centerLat, centerLng, batchProspects]);

  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-xl border border-[#E5EAF1] dark:border-white/10 bg-[#EAECE6] dark:bg-[#0F172A] select-none">
      {/* Top-left city & source chips */}
      <div className="absolute left-3 top-3 z-[520] flex flex-wrap items-center gap-2">
        <span className="rounded-lg border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#0F1B33]/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-[#14213D] dark:text-white shadow-xs">
          {cityLabel}
        </span>
        {batch.source !== 'google_places_live' && (
          <span className="rounded-lg border border-emerald-200/80 dark:border-emerald-500/30 bg-emerald-50/95 dark:bg-emerald-950/80 px-2 py-1 text-[10px] font-bold text-emerald-800 dark:text-emerald-300 shadow-xs">
            Carte OpenStreetMap réelle
          </span>
        )}
      </div>

      {/* Top-right controls */}
      <div className="absolute right-3 top-3 z-[520] flex items-center gap-1.5">
        <button
          type="button"
          onClick={onToggleFollow}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold shadow-xs transition-colors backdrop-blur-md ${
            followActivity
              ? 'border-[#16B8A6] bg-[#ECFDF5] dark:bg-[#072220] text-[#0E7A6E] dark:text-[#2DD4BF]'
              : 'border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#0F1B33]/95 text-[#334155] dark:text-slate-200 hover:border-[#16B8A6]'
          }`}
        >
          <Crosshair className="h-3.5 w-3.5" />
          <span>Suivre l&apos;activité</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setFitTick((t) => t + 1);
            onResetView();
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#0F1B33]/95 backdrop-blur-md px-2.5 py-1 text-[11px] font-semibold text-[#334155] dark:text-slate-200 shadow-xs hover:border-[#16B8A6]"
        >
          <Layers className="h-3.5 w-3.5" />
          <span>Toute la zone</span>
        </button>
      </div>

      {/* Floating active inspection tooltip */}
      {activeCallout && (
        <div className="absolute left-3 top-14 z-[520] max-w-[235px] rounded-xl border border-slate-200/90 dark:border-white/15 bg-white/95 dark:bg-[#0F1B33]/95 backdrop-blur-sm p-3 shadow-md">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#14213D] dark:text-white">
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
          <p className="mt-0.5 text-[11px] font-medium text-[#475569] dark:text-slate-300 leading-snug">
            {activeCallout.businessName ? `${activeCallout.businessName} · ` : ''}
            {activeCallout.statusText}
          </p>
          <p className="mt-1 font-mono-data text-[10px] text-[#64748B] dark:text-slate-400">
            {activeCallout.gridProgress
              ? `${activeCallout.gridProgress} points de recherche reçus`
              : `${activeGridDone}/25 points · Depuis ${activeCallout.elapsedSec} s`}
          </p>
        </div>
      )}

      {renderRealGoogleMap ? (
        <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']}>
          <GoogleMap
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={ATTRIBUTION_IDS}
            defaultCenter={{ lat: centerLat, lng: centerLng }}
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
        <InteractiveStreetMap
          center={{ lat: centerLat, lng: centerLng }}
          fitBoundsPoints={fitBoundsPoints}
          fitKey={`${batch.id}-${fitTick}`}
          pins={streetPins}
          rects={zoneRects}
          heightClass="h-[380px]"
          controlsTopClass="top-14"
        />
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
