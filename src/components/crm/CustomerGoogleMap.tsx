import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMapsLibrary,
  type MapMouseEvent,
} from '@vis.gl/react-google-maps';
import { MapPin, Search, Loader2, AlertCircle } from 'lucide-react';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';
const DEFAULT_CENTER = { lat: 30.267153, lng: -97.743061 };
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

export function isGoogleMapsKeyConfigured(): boolean {
  return Boolean(MAPS_API_KEY);
}

export interface PickedPlaceAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  lat: string;
  lng: string;
  mapsUrl: string;
}

function parseAddressComponents(
  components: google.maps.places.AddressComponent[] | null | undefined,
  fallbackFormatted: string,
): { street: string; city: string; state: string; postalCode: string } {
  const list = components || [];
  const get = (type: string, short = false) => {
    const found = list.find((c) => c.types.includes(type));
    if (!found) return '';
    return short ? found.shortText || found.longText || '' : found.longText || found.shortText || '';
  };

  const streetNumber = get('street_number');
  const route = get('route');
  const street = [streetNumber, route].filter(Boolean).join(' ').trim() || fallbackFormatted.split(',')[0]?.trim() || '';
  const city = get('locality') || get('postal_town') || get('sublocality') || '';
  const state = get('administrative_area_level_1', true) || '';
  const postalCode = get('postal_code') || '';

  return { street, city, state, postalCode };
}

function AutocompleteInner({
  onSelectPlace,
  placeholder,
}: {
  onSelectPlace: (addr: PickedPlaceAddress) => void;
  placeholder?: string;
}) {
  const placesLib = useMapsLibrary('places');
  const sessionTokenRef = useRef<google.maps.places.AutocompleteSessionToken | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const onSelectRef = useRef(onSelectPlace);

  useEffect(() => {
    onSelectRef.current = onSelectPlace;
  });

  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  const trimmed = query.trim();

  useEffect(() => {
    if (!placesLib) return;
    if (trimmed.length < 3) {
      lastFetchedKeyRef.current = null;
      setSuggestions((prev) => (prev.length > 0 ? [] : prev));
      setError('');
      setLoading(false);
      return;
    }

    const requestKey = `${trimmed}::${retryCount}`;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    let completed = false;

    const timerId = window.setTimeout(() => {
      if (cancelled) return;
      lastFetchedKeyRef.current = requestKey;

      const { AutocompleteSessionToken, AutocompleteSuggestion } = placesLib;
      if (!sessionTokenRef.current) {
        sessionTokenRef.current = new AutocompleteSessionToken();
      }

      setLoading(true);
      setError('');

      AutocompleteSuggestion.fetchAutocompleteSuggestions({
        input: trimmed,
        sessionToken: sessionTokenRef.current,
      })
        .then((res) => {
          if (cancelled) return;
          completed = true;
          setSuggestions(res.suggestions || []);
          setLoading(false);
        })
        .catch((err: unknown) => {
          if (cancelled) return;
          completed = true;
          setSuggestions([]);
          setLoading(false);
          setError('Unable to load address suggestions. Please try again.');
          console.error('Places autocomplete failed:', err);
        });
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (!completed && lastFetchedKeyRef.current === requestKey) {
        lastFetchedKeyRef.current = null;
        setLoading(false);
      }
    };
  }, [placesLib, trimmed, retryCount]);

  const resetSession = useCallback(() => {
    sessionTokenRef.current = null;
    lastFetchedKeyRef.current = null;
    setSuggestions([]);
    setError('');
    setLoading(false);
  }, []);

  const handleSelect = useCallback(
    async (suggestion: google.maps.places.AutocompleteSuggestion) => {
      const pred = suggestion.placePrediction;
      if (!pred) return;
      const place = pred.toPlace();
      setLoading(true);
      setError('');
      try {
        await place.fetchFields({
          fields: ['formattedAddress', 'addressComponents', 'location', 'googleMapsURI'],
        });
        const formatted = place.formattedAddress || pred.text?.text || '';
        const parsed = parseAddressComponents(place.addressComponents, formatted);
        const loc = place.location;
        const lat = loc ? loc.lat().toFixed(6) : '';
        const lng = loc ? loc.lng().toFixed(6) : '';
        const mapsUrl = place.googleMapsURI || '';

        onSelectRef.current({
          ...parsed,
          lat,
          lng,
          mapsUrl,
        });
        setQuery('');
        resetSession();
      } catch (err: unknown) {
        setError('Could not load details for this address.');
        console.error('Place fetchFields failed:', err);
      } finally {
        setLoading(false);
      }
    },
    [resetSession],
  );

  return (
    <div className="relative space-y-1.5">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder || 'Search an address on Google Maps...'}
          className="w-full rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] pl-9 pr-9 py-2 text-sm text-[#14213D] dark:text-slate-100 placeholder:text-[#94A3B8] focus:border-[#16B8A6] focus:outline-none focus:ring-2 focus:ring-[#16B8A6]/20"
        />
        {loading && (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-[#16B8A6]" />
        )}
      </div>

      {error && (
        <div role="alert" className="flex items-center justify-between gap-2 text-xs text-rose-600 dark:text-rose-400">
          <span className="inline-flex items-center gap-1">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {error}
          </span>
          <button
            type="button"
            onClick={() => {
              lastFetchedKeyRef.current = null;
              setError('');
              setRetryCount((c) => c + 1);
            }}
            className="font-semibold underline hover:no-underline"
          >
            Retry
          </button>
        </div>
      )}

      {suggestions.length > 0 && (
        <ul className="max-h-48 overflow-y-auto rounded-lg border border-[#D8E1EC] dark:border-slate-700 bg-white dark:bg-[#0D1117] divide-y divide-[#E5EAF1] dark:divide-slate-800 shadow-lg z-20 relative">
          {suggestions.map((s) => {
            const pred = s.placePrediction;
            if (!pred) return null;
            const text = pred.text?.text || '';
            return (
              <li key={pred.placeId || text}>
                <button
                  type="button"
                  onClick={() => void handleSelect(s)}
                  className="w-full px-3 py-2 text-left text-xs text-[#14213D] dark:text-slate-200 hover:bg-[#F0FDFA] dark:hover:bg-[#16B8A6]/10 flex items-start gap-2"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#16B8A6] shrink-0 mt-0.5" />
                  <span>{text}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function CustomerAddressAutocomplete({
  onSelectPlace,
  placeholder,
}: {
  onSelectPlace: (addr: PickedPlaceAddress) => void;
  placeholder?: string;
}) {
  if (!MAPS_API_KEY) {
    return (
      <p className="text-xs text-[#64748B] dark:text-slate-400">
        Interactive Google Maps address search turns on automatically once Google Maps is enabled in Settings. You can still type the address, paste a Maps link, or use GPS below.
      </p>
    );
  }

  return (
    <APIProvider apiKey={MAPS_API_KEY} libraries={['places', 'marker']}>
      <AutocompleteInner onSelectPlace={onSelectPlace} placeholder={placeholder} />
    </APIProvider>
  );
}

export function CustomerInteractiveMap({
  lat,
  lng,
  label,
  heightClass = 'h-48',
  onPickLocation,
}: {
  lat?: number;
  lng?: number;
  label?: string;
  heightClass?: string;
  onPickLocation?: (coords: { lat: number; lng: number }) => void;
}) {
  const hasCoords =
    typeof lat === 'number' &&
    typeof lng === 'number' &&
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180;

  if (!MAPS_API_KEY) {
    return (
      <div className="rounded-lg border border-dashed border-[#CBD5E1] dark:border-slate-700 bg-[#F7F9FC] dark:bg-slate-900/60 px-4 py-3 text-xs text-[#64748B] dark:text-slate-400 flex items-start gap-2.5">
        <MapPin className="h-4 w-4 text-[#16B8A6] shrink-0 mt-0.5" />
        <span>
          Interactive map preview will appear here once Google Maps is enabled in Settings. In the meantime, the direct{' '}
          <strong className="text-[#14213D] dark:text-slate-200">Open in Maps</strong> and{' '}
          <strong className="text-[#14213D] dark:text-slate-200">Directions</strong> buttons work immediately.
        </span>
      </div>
    );
  }

  if (!hasCoords && !onPickLocation) {
    return null;
  }

  const center = hasCoords ? { lat: lat as number, lng: lng as number } : DEFAULT_CENTER;

  const handleMapClick = (ev: MapMouseEvent) => {
    if (!onPickLocation || !ev.detail.latLng) return;
    onPickLocation({
      lat: Number(ev.detail.latLng.lat.toFixed(6)),
      lng: Number(ev.detail.latLng.lng.toFixed(6)),
    });
  };

  return (
    <div className={`w-full overflow-hidden rounded-lg border border-[#D8E1EC] dark:border-slate-700 ${heightClass}`}>
      <APIProvider apiKey={MAPS_API_KEY} libraries={['marker', 'places']}>
        <GoogleMap
          mapId="DEMO_MAP_ID"
          internalUsageAttributionIds={ATTRIBUTION_IDS}
          defaultZoom={hasCoords ? 15 : 11}
          center={center}
          gestureHandling="greedy"
          streetViewControl={false}
          mapTypeControl={false}
          fullscreenControl={false}
          onClick={handleMapClick}
          style={{ width: '100%', height: '100%' }}
        >
          {hasCoords && (
            <AdvancedMarker
              position={center}
              title={label || 'Customer location'}
              draggable={Boolean(onPickLocation)}
              onDragEnd={(e) => {
                if (!onPickLocation || !e.latLng) return;
                onPickLocation({
                  lat: Number(e.latLng.lat().toFixed(6)),
                  lng: Number(e.latLng.lng().toFixed(6)),
                });
              }}
            >
              <Pin background="#16B8A6" borderColor="#0E7A6E" glyphColor="#FFFFFF" />
            </AdvancedMarker>
          )}
        </GoogleMap>
      </APIProvider>
    </div>
  );
}
