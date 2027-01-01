import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Crosshair, Minus, Plus } from 'lucide-react';

export interface StreetMapPin {
  id: string;
  lat: number;
  lng: number;
  html: string;
  size: [number, number];
  anchor?: [number, number];
  zIndexOffset?: number;
  title?: string;
  onClick?: () => void;
}

export interface StreetMapRect {
  id: string;
  bounds: [[number, number], [number, number]];
  color: string;
  weight?: number;
  dashArray?: string;
  fillColor?: string;
  fillOpacity?: number;
}

export interface StreetMapCircle {
  id: string;
  lat: number;
  lng: number;
  radiusMeters: number;
  color: string;
  weight?: number;
  dashArray?: string;
  fillColor?: string;
  fillOpacity?: number;
}

interface InteractiveStreetMapProps {
  center: { lat: number; lng: number };
  zoom?: number;
  fitBoundsPoints?: Array<{ lat: number; lng: number }>;
  fitKey?: string;
  pins: StreetMapPin[];
  rects?: StreetMapRect[];
  circles?: StreetMapCircle[];
  className?: string;
  heightClass?: string;
  showZoomControls?: boolean;
  controlsTopClass?: string;
  forceLightTiles?: boolean;
  onRecenter?: () => void;
  focusPoint?: { lat: number; lng: number; key: string } | null;
}

const VOYAGER_TILES = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
const DARK_TILES = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const OSM_FALLBACK_TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const TILE_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>';

function useIsDarkMode(): boolean {
  const [isDark, setIsDark] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false,
  );
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains('dark'));
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);
  return isDark;
}

/**
 * Reusable real interactive street map powered by Leaflet + OpenStreetMap/CARTO tiles.
 * Supports real street panning, zooming, geodesic pin placement, dark-mode switching,
 * and dynamic resizing without requiring a paid map API key.
 */
export function InteractiveStreetMap({
  center,
  zoom = 12,
  fitBoundsPoints,
  fitKey,
  pins,
  rects = [],
  circles = [],
  className = '',
  heightClass = 'h-[520px]',
  showZoomControls = true,
  controlsTopClass = 'top-4',
  forceLightTiles = false,
  onRecenter,
  focusPoint,
}: InteractiveStreetMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markerLayerRef = useRef<L.LayerGroup | null>(null);
  const shapeLayerRef = useRef<L.LayerGroup | null>(null);
  const lastFitKeyRef = useRef<string | undefined>(undefined);
  const lastFocusKeyRef = useRef<string | undefined>(undefined);
  const isDark = useIsDarkMode();
  const useDark = isDark && !forceLightTiles;

  // Initialize Leaflet map once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, {
      center: [center.lat, center.lng],
      zoom,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true,
      preferCanvas: false,
    });

    map.attributionControl.setPrefix('');

    const tile = L.tileLayer(useDark ? DARK_TILES : VOYAGER_TILES, {
      attribution: TILE_ATTRIBUTION,
      maxZoom: 19,
      subdomains: 'abcd',
    });

    let fellBack = false;
    tile.on('tileerror', () => {
      if (fellBack || !mapRef.current) return;
      fellBack = true;
      tile.setUrl(OSM_FALLBACK_TILES);
    });

    tile.addTo(map);

    const shapeGroup = L.layerGroup().addTo(map);
    const markerGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    tileLayerRef.current = tile;
    shapeLayerRef.current = shapeGroup;
    markerLayerRef.current = markerGroup;

    // Resize observer guarantees crisp tiles across tab/drawer transitions
    const ro = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    ro.observe(el);

    window.setTimeout(() => map.invalidateSize({ animate: false }), 120);

    return () => {
      ro.disconnect();
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markerLayerRef.current = null;
      shapeLayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Swap light / dark basemap tiles seamlessly when theme changes
  useEffect(() => {
    const tile = tileLayerRef.current;
    if (!tile) return;
    const nextUrl = useDark ? DARK_TILES : VOYAGER_TILES;
    tile.setUrl(nextUrl);
  }, [useDark]);

  // Fit bounds when grid/location changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (fitBoundsPoints && fitBoundsPoints.length >= 2) {
      if (fitKey !== undefined && lastFitKeyRef.current === fitKey) return;
      lastFitKeyRef.current = fitKey;
      const bounds = L.latLngBounds(fitBoundsPoints.map((p) => [p.lat, p.lng] as [number, number]));
      map.fitBounds(bounds, { padding: [52, 52], maxZoom: 15, animate: true, duration: 0.45 });
      return;
    }

    if (fitKey !== undefined && lastFitKeyRef.current !== fitKey) {
      lastFitKeyRef.current = fitKey;
      map.setView([center.lat, center.lng], zoom, { animate: true, duration: 0.45 });
    }
  }, [center.lat, center.lng, zoom, fitBoundsPoints, fitKey]);

  // Pan gently when a specific pin is clicked/focused
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !focusPoint) return;
    if (lastFocusKeyRef.current === focusPoint.key) return;
    lastFocusKeyRef.current = focusPoint.key;
    map.panTo([focusPoint.lat, focusPoint.lng], { animate: true, duration: 0.35 });
  }, [focusPoint]);

  // Render geometric overlays (search zones, radius rings)
  useEffect(() => {
    const group = shapeLayerRef.current;
    if (!group) return;
    group.clearLayers();

    for (const r of rects) {
      L.rectangle(r.bounds, {
        color: r.color,
        weight: r.weight ?? 1.5,
        dashArray: r.dashArray,
        fillColor: r.fillColor ?? r.color,
        fillOpacity: r.fillOpacity ?? 0.06,
        interactive: false,
      }).addTo(group);
    }

    for (const c of circles) {
      L.circle([c.lat, c.lng], {
        radius: c.radiusMeters,
        color: c.color,
        weight: c.weight ?? 1.25,
        dashArray: c.dashArray,
        fillColor: c.fillColor ?? c.color,
        fillOpacity: c.fillOpacity ?? 0.04,
        interactive: false,
      }).addTo(group);
    }
  }, [rects, circles]);

  // Render interactive HTML markers
  useEffect(() => {
    const group = markerLayerRef.current;
    if (!group) return;
    group.clearLayers();

    for (const pin of pins) {
      const icon = L.divIcon({
        html: pin.html,
        className: 'lb-leaflet-div-icon',
        iconSize: pin.size,
        iconAnchor: pin.anchor ?? [pin.size[0] / 2, pin.size[1] / 2],
      });
      const marker = L.marker([pin.lat, pin.lng], {
        icon,
        zIndexOffset: pin.zIndexOffset ?? 0,
        title: pin.title,
        keyboard: Boolean(pin.onClick),
        interactive: Boolean(pin.onClick || pin.title),
      });
      if (pin.onClick) {
        marker.on('click', (ev) => {
          L.DomEvent.stopPropagation(ev);
          pin.onClick?.();
        });
      }
      marker.addTo(group);
    }
  }, [pins]);

  const handleZoomIn = () => mapRef.current?.zoomIn();
  const handleZoomOut = () => mapRef.current?.zoomOut();
  const handleRecenter = () => {
    const map = mapRef.current;
    if (!map) return;
    if (onRecenter) {
      onRecenter();
    } else if (fitBoundsPoints && fitBoundsPoints.length >= 2) {
      const bounds = L.latLngBounds(fitBoundsPoints.map((p) => [p.lat, p.lng] as [number, number]));
      map.fitBounds(bounds, { padding: [52, 52], maxZoom: 15, animate: true });
    } else {
      map.setView([center.lat, center.lng], zoom, { animate: true });
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden ${heightClass} ${
        useDark ? 'bg-[#0F172A]' : 'bg-[#EEF2F0]'
      } ${className}`}
    >
      <div ref={containerRef} className="w-full h-full z-0" />

      {showZoomControls && (
        <div
          className={`absolute right-4 ${controlsTopClass} z-[500] flex flex-col rounded-xl border border-slate-200 dark:border-white/15 bg-white/95 dark:bg-[#0F1B33]/95 backdrop-blur-md shadow-md overflow-hidden`}
        >
          <button
            type="button"
            onClick={handleZoomIn}
            className="h-9 w-9 flex items-center justify-center text-[#14213D] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 border-b border-slate-200 dark:border-white/10 transition-colors"
            aria-label="Zoom avant"
            title="Zoom avant"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            className="h-9 w-9 flex items-center justify-center text-[#14213D] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 border-b border-slate-200 dark:border-white/10 transition-colors"
            aria-label="Zoom arrière"
            title="Zoom arrière"
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleRecenter}
            className="h-9 w-9 flex items-center justify-center text-[#14213D] dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Recentrer la carte"
            title="Recentrer la carte"
          >
            <Crosshair className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
