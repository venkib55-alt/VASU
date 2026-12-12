import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiIsLoaded,
  useApiLoadingStatus,
  APILoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  BedDouble,
  Bus,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  Flame,
  Info,
  Landmark,
  Loader2,
  MapPin,
  Navigation,
  Plane,
  Search,
  Sparkles,
  Star,
  Train,
  UtensilsCrossed,
  WifiOff,
} from 'lucide-react';
import {
  TEERTHAYATRA_TEMPLES,
  type PilgrimageCircuit,
  type TempleDeityCategory,
  type TempleRegion,
  type TeerthayatraTemple,
} from '../data/teerthayatraData';
import { TEERTHAYATRA_SCHEDULES } from '../data/teerthayatraSchedules';
import { TEERTHAYATRA_PILGRIM_GUIDES } from '../data/teerthayatraPilgrimGuide';
import { TemplePhotoGallery, type TemplePhotoItem } from './TemplePhotoGallery';
import { TempleWeatherForecast } from './TempleWeatherForecast';
import {
  TeerthayatraProximityBar,
  type ProximityOrigin,
} from './TeerthayatraProximityBar';
import { useConnectivityState } from '../pwa/useOnlineStatus';
import {
  loadAllOfflineTempleTours,
  subscribeOfflineTempleTours,
  type OfflineTempleTourRecord,
} from '../pwa/offlineTempleTours';
import type { SoundPreset } from '../types';
import type { LanguageCode } from '../i18n/translations';

const GOOGLE_MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';

// Center of India (Nagpur) for initial wide pilgrimage overview
const INDIA_OVERVIEW_CENTER = { lat: 21.1458, lng: 79.0882 };
const MANDATORY_ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

const REGIONS: TempleRegion[] = ['All', 'North', 'South', 'East', 'West', 'Central'];
const DEITY_CATEGORIES: TempleDeityCategory[] = [
  'All',
  'Shiva',
  'Vishnu & Venkateswara',
  'Krishna & Rama',
  'Devi & Shakti',
  'Ganesha, Murugan & Ayyappa',
  'Hanuman & Narasimha',
  'Navagraha & Pitru',
];
const CIRCUITS: PilgrimageCircuit[] = [
  'All',
  'Char Dham',
  '12 Jyotirlingas',
  'Shakti Peethas',
  'Divya Desam & Vaishnava',
  'Dosha Nivarana Kshetras',
  'Navagraha & Sacred Circuits',
];

const QUICK_ORIGIN_CITIES = [
  'Hyderabad, India',
  'Bengaluru, India',
  'Chennai, India',
  'New Delhi, India',
  'Mumbai, India',
  'Varanasi, India',
  'Kolkata, India',
];

interface LivePlaceData {
  placeId: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  rating?: number | null;
  userRatingCount?: number | null;
  weekdayDescriptions?: string[];
  googleMapsURI?: string | null;
  photos: TemplePhotoItem[];
}

function extractPlacePhotos(place: google.maps.places.Place): TemplePhotoItem[] {
  const rawPhotos = place.photos ?? [];
  const items: TemplePhotoItem[] = [];
  for (const photo of rawPhotos.slice(0, 10)) {
    try {
      const fullUri = photo.getURI({ maxWidth: 1000, maxHeight: 700 });
      const thumbUri = photo.getURI({ maxWidth: 280, maxHeight: 196 });
      if (!fullUri) continue;
      const primaryAuthor = photo.authorAttributions?.[0];
      items.push({
        fullUri,
        thumbUri: thumbUri || fullUri,
        authorName: primaryAuthor?.displayName || 'Google Maps Contributor',
        authorUri: primaryAuthor?.uri || null,
      });
    } catch {
      // Skip malformed photo object cleanly
    }
  }
  return items;
}

interface LiveRouteSummary {
  distanceText: string;
  durationText: string;
  originLabel: string;
  destinationLabel: string;
  travelMode: 'DRIVING' | 'TRANSIT';
  transitSteps: string[];
}

interface TeerthayatraTabProps {
  language: LanguageCode;
  initialTempleId?: string | null;
  onPlaySound?: (preset: SoundPreset) => void;
  onNavigateDoshaNivarana?: () => void;
}

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === 'string'
        ? err
        : JSON.stringify(err ?? '');
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('Quota') ||
    msg.includes('429')
  );
}

function formatDistance(meters: number): string {
  if (!Number.isFinite(meters) || meters <= 0) return '—';
  if (meters < 1000) return `${Math.round(meters)} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function formatDuration(millis: number): string {
  if (!Number.isFinite(millis) || millis <= 0) return '—';
  const totalMinutes = Math.round(millis / 60000);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours <= 0) return `${mins} min`;
  if (mins === 0) return `${hours} hr`;
  return `${hours} hr ${mins} min`;
}

interface TempleProximityMetric {
  distanceMeters: number;
  durationMillis: number | null;
}

const STATE_TO_TEMPLE_REGION: Record<string, Exclude<TempleRegion, 'All'>> = {
  'Andhra Pradesh': 'South',
  Telangana: 'South',
  'Tamil Nadu': 'South',
  Karnataka: 'South',
  Kerala: 'South',
  Puducherry: 'South',
  Maharashtra: 'West',
  Gujarat: 'West',
  Rajasthan: 'West',
  Goa: 'West',
  'Madhya Pradesh': 'Central',
  Chhattisgarh: 'Central',
  Odisha: 'East',
  'West Bengal': 'East',
  Assam: 'East',
  Bihar: 'East',
  Jharkhand: 'East',
  Tripura: 'East',
  Sikkim: 'East',
  'Uttar Pradesh': 'North',
  Uttarakhand: 'North',
  Delhi: 'North',
  'Jammu & Kashmir': 'North',
  'Jammu and Kashmir': 'North',
  'Himachal Pradesh': 'North',
  Punjab: 'North',
  Haryana: 'North',
  Chandigarh: 'North',
  Ladakh: 'North',
};

function haversineMeters(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const sinLat = Math.sin(dLat / 2);
  const sinLng = Math.sin(dLng / 2);
  const h =
    sinLat * sinLat +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * sinLng * sinLng;
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

interface PilgrimageMapInnerProps {
  selectedTemple: TeerthayatraTemple;
  resolvedPlaces: Record<string, LivePlaceData>;
  customSearchPlaces: LivePlaceData[];
  proximityOrigin: ProximityOrigin | null;
  routeRequest: {
    origin: string;
    destinationQuery: string;
    destinationLatLng: google.maps.LatLngLiteral | null;
    travelMode: 'DRIVING' | 'TRANSIT';
    nonce: number;
  } | null;
  onResolvedTemplePlace: (templeId: string, data: LivePlaceData) => void;
  onRouteResult: (summary: LiveRouteSummary | null, errorMsg: string | null) => void;
  onPlaceStatusChange: (loading: boolean, errorMsg: string | null) => void;
  onSelectTempleById: (templeId: string) => void;
}

function PilgrimageMapInner({
  selectedTemple,
  resolvedPlaces,
  customSearchPlaces,
  proximityOrigin,
  routeRequest,
  onResolvedTemplePlace,
  onRouteResult,
  onPlaceStatusChange,
  onSelectTempleById,
}: PilgrimageMapInnerProps) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const routesLib = useMapsLibrary('routes');
  const isLoaded = useApiIsLoaded();
  const loadingStatus = useApiLoadingStatus();

  const [openMarkerKey, setOpenMarkerKey] = useState<string | null>(null);

  // Refs to prevent infinite useEffect loops & preserve strict deduplication
  const polylinesRef = useRef<google.maps.Polyline[]>([]);
  const lastPlaceKeyRef = useRef<string | null>(null);
  const inFlightPlaceRef = useRef<{
    key: string;
    promise: Promise<{ places: google.maps.places.Place[] }>;
  } | null>(null);
  const lastRouteKeyRef = useRef<string | null>(null);

  const onResolvedRef = useRef(onResolvedTemplePlace);
  const onRouteResultRef = useRef(onRouteResult);
  const onPlaceStatusRef = useRef(onPlaceStatusChange);
  useEffect(() => {
    onResolvedRef.current = onResolvedTemplePlace;
    onRouteResultRef.current = onRouteResult;
    onPlaceStatusRef.current = onPlaceStatusChange;
  });

  const selectedTempleId = selectedTemple.id;
  const selectedSearchQuery = selectedTemple.searchQuery;
  const cachedPlace = resolvedPlaces[selectedTempleId];

  // Fetch live place details via Places API (New) Place.searchByText when temple changes
  useEffect(() => {
    if (!placesLib || !isLoaded) return;

    if (cachedPlace) {
      onPlaceStatusRef.current(false, null);
      if (map) {
        map.panTo(cachedPlace.location);
        const currentZoom = map.getZoom() ?? 5;
        if (currentZoom < 11) map.setZoom(13);
      }
      setOpenMarkerKey(`temple:${selectedTempleId}`);
      return;
    }

    const requestKey = `${selectedTempleId}::${selectedSearchQuery}`;
    if (lastPlaceKeyRef.current === requestKey) return;

    let cancelled = false;
    onPlaceStatusRef.current(true, null);

    let activePromise: Promise<{ places: google.maps.places.Place[] }>;
    if (inFlightPlaceRef.current?.key === requestKey) {
      activePromise = inFlightPlaceRef.current.promise;
    } else {
      const request: google.maps.places.SearchByTextRequest = {
        textQuery: selectedSearchQuery,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'rating',
          'userRatingCount',
          'regularOpeningHours',
          'googleMapsURI',
          'photos',
        ],
        region: 'in',
        language: 'en',
        maxResultCount: 1,
      };
      activePromise = placesLib.Place.searchByText(request);
      inFlightPlaceRef.current = { key: requestKey, promise: activePromise };
    }

    activePromise
      .then(({ places }) => {
        if (cancelled) return;
        if (inFlightPlaceRef.current?.key === requestKey) {
          inFlightPlaceRef.current = null;
        }
        lastPlaceKeyRef.current = requestKey;
        onPlaceStatusRef.current(false, null);

        const match = places?.[0];
        if (!match || !match.location) {
          onPlaceStatusRef.current(
            false,
            'Live map location could not be found for this shrine. Try the Live Temple Search bar above.'
          );
          return;
        }

        const latLng: google.maps.LatLngLiteral = {
          lat: match.location.lat(),
          lng: match.location.lng(),
        };
        const liveData: LivePlaceData = {
          placeId: match.id || selectedTempleId,
          displayName: match.displayName || selectedTemple.name,
          formattedAddress: match.formattedAddress || '',
          location: latLng,
          rating: match.rating ?? null,
          userRatingCount: match.userRatingCount ?? null,
          weekdayDescriptions: match.regularOpeningHours?.weekdayDescriptions,
          googleMapsURI: match.googleMapsURI ?? null,
          photos: extractPlacePhotos(match),
        };
        onResolvedRef.current(selectedTempleId, liveData);
        setOpenMarkerKey(`temple:${selectedTempleId}`);
        if (map) {
          map.panTo(latLng);
          map.setZoom(13);
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (inFlightPlaceRef.current?.key === requestKey) {
          inFlightPlaceRef.current = null;
        }
        lastPlaceKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          onPlaceStatusRef.current(
            false,
            'Google Maps Platform quota reached. Complete travel guide details remain available below.'
          );
        } else {
          onPlaceStatusRef.current(
            false,
            'Unable to fetch live map location right now. Complete travel guide details remain available below.'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [placesLib, isLoaded, map, selectedTempleId, selectedSearchQuery, selectedTemple.name, cachedPlace]);

  // Compute live route via modern Routes API (routesLib.Route.computeRoutes)
  const routeOrigin = routeRequest?.origin ?? '';
  const routeDestQuery = routeRequest?.destinationQuery ?? '';
  const routeDestLat = routeRequest?.destinationLatLng?.lat ?? null;
  const routeDestLng = routeRequest?.destinationLatLng?.lng ?? null;
  const routeTravelMode = routeRequest?.travelMode ?? 'DRIVING';
  const routeNonce = routeRequest?.nonce ?? 0;

  useEffect(() => {
    if (!routeOrigin || !routeDestQuery || routeNonce === 0) {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
      return;
    }
    if (!routesLib || !map) return;

    const destKey =
      routeDestLat != null && routeDestLng != null
        ? `${routeDestLat},${routeDestLng}`
        : routeDestQuery;
    const requestKey = `${routeOrigin}->${destKey}:${routeTravelMode}#${routeNonce}`;
    if (lastRouteKeyRef.current === requestKey) return;

    let cancelled = false;
    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];

    const destinationParam: string | google.maps.LatLngLiteral =
      routeDestLat != null && routeDestLng != null
        ? { lat: routeDestLat, lng: routeDestLng }
        : routeDestQuery;

    const request: google.maps.routes.ComputeRoutesRequest = {
      origin: routeOrigin,
      destination: destinationParam,
      travelMode: routeTravelMode,
      fields: ['path', 'distanceMeters', 'durationMillis', 'viewport', 'legs'],
    };

    routesLib.Route.computeRoutes(request)
      .then(({ routes }) => {
        if (cancelled) return;
        lastRouteKeyRef.current = requestKey;
        const primaryRoute = routes?.[0];
        if (!primaryRoute) {
          onRouteResultRef.current(
            null,
            `No ${routeTravelMode === 'TRANSIT' ? 'transit' : 'driving'} route found between ${routeOrigin} and this temple.`
          );
          return;
        }

        const newPolylines = primaryRoute.createPolylines();
        newPolylines.forEach((polyline: google.maps.Polyline) => {
          polyline.setOptions({
            strokeColor: routeTravelMode === 'TRANSIT' ? '#15803D' : '#B53708',
            strokeWeight: 5,
            strokeOpacity: 0.9,
          });
          polyline.setMap(map);
        });
        polylinesRef.current = newPolylines;

        if (primaryRoute.viewport) {
          map.fitBounds(primaryRoute.viewport);
        }

        const transitSteps: string[] = [];
        const legs = primaryRoute.legs ?? [];
        for (const leg of legs) {
          const steps = (leg as unknown as {
            steps?: Array<{
              instructions?: string;
              transitDetails?: {
                transitLine?: { name?: string; nameShort?: string; vehicle?: { name?: string } };
                stopDetails?: {
                  departureStop?: { name?: string };
                  arrivalStop?: { name?: string };
                };
              };
            }>;
          }).steps;
          if (Array.isArray(steps)) {
            for (const step of steps) {
              if (step.transitDetails?.transitLine) {
                const line =
                  step.transitDetails.transitLine.nameShort ||
                  step.transitDetails.transitLine.name ||
                  'Transit';
                const veh = step.transitDetails.transitLine.vehicle?.name || 'Service';
                const dep = step.transitDetails.stopDetails?.departureStop?.name;
                const arr = step.transitDetails.stopDetails?.arrivalStop?.name;
                transitSteps.push(
                  dep && arr ? `${veh}: ${line} (${dep} → ${arr})` : `${veh}: ${line}`
                );
              }
            }
          }
        }

        onRouteResultRef.current(
          {
            distanceText: formatDistance(primaryRoute.distanceMeters ?? 0),
            durationText: formatDuration(primaryRoute.durationMillis ?? 0),
            originLabel: routeOrigin,
            destinationLabel: selectedTemple.name,
            travelMode: routeTravelMode,
            transitSteps: transitSteps.slice(0, 6),
          },
          null
        );
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastRouteKeyRef.current = requestKey;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          onRouteResultRef.current(
            null,
            'Google Maps Platform quota reached. Use the rail, bus, and airport guide below or open directions in Google Maps.'
          );
        } else {
          onRouteResultRef.current(
            null,
            routeTravelMode === 'TRANSIT'
              ? 'Live transit schedule is unavailable for this long-distance corridor—try Driving mode or check the IRCTC & RTC guide below.'
              : 'Could not compute route for this origin. Try entering a major Indian city name (e.g., Hyderabad, India).'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    routesLib,
    map,
    routeOrigin,
    routeDestQuery,
    routeDestLat,
    routeDestLng,
    routeTravelMode,
    routeNonce,
    selectedTemple.name,
  ]);

  // Clean up polylines on unmount
  useEffect(() => {
    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
      polylinesRef.current = [];
    };
  }, []);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FAF4E8] dark:bg-[#1E1915] text-sm text-[#57534E] dark:text-[#BDB5AA]">
        <MapPin className="w-6 h-6 text-[#B53708] mb-2" />
        <p className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
          Interactive map is temporarily unavailable.
        </p>
        <p className="mt-1 text-xs max-w-md">
          You can still browse the complete India-wide rail, bus, airport, and darshan travel guide below.
        </p>
      </div>
    );
  }

  const resolvedEntries = Object.entries(resolvedPlaces);

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={INDIA_OVERVIEW_CENTER}
      defaultZoom={5}
      gestureHandling="greedy"
      internalUsageAttributionIds={MANDATORY_ATTRIBUTION_IDS}
      style={{ width: '100%', height: '100%' }}
    >
      {/* Active GPS / Selected City Origin Pin */}
      {proximityOrigin?.coords && (
        <div>
          <AdvancedMarker
            position={proximityOrigin.coords}
            title={proximityOrigin.label}
            onClick={() => setOpenMarkerKey('origin:proximity')}
          >
            <Pin
              background="#1D4ED8"
              borderColor="#1E3A8A"
              glyphColor="#FFFFFF"
              scale={1.15}
            />
          </AdvancedMarker>
          {openMarkerKey === 'origin:proximity' && (
            <InfoWindow
              position={proximityOrigin.coords}
              maxWidth={240}
              onCloseClick={() => setOpenMarkerKey(null)}
            >
              <div className="p-1 text-[#1C1917] space-y-0.5">
                <p className="text-[10px] uppercase tracking-wider font-semibold text-[#1D4ED8]">
                  {proximityOrigin.kind === 'gps' ? 'Your Current GPS' : 'Selected Origin City'}
                </p>
                <p className="font-serif font-semibold text-sm leading-snug">
                  {proximityOrigin.label}
                </p>
              </div>
            </InfoWindow>
          )}
        </div>
      )}

      {/* Live AdvancedMarkers for resolved pilgrimage temples */}
      {resolvedEntries.map(([templeId, livePlace]) => {
        const isCurrent = templeId === selectedTempleId;
        const markerKey = `temple:${templeId}`;
        return (
          <div key={markerKey}>
            <AdvancedMarker
              position={livePlace.location}
              title={livePlace.displayName}
              onClick={() => {
                onSelectTempleById(templeId);
                setOpenMarkerKey(markerKey);
              }}
            >
              <Pin
                background={isCurrent ? '#B53708' : '#C69338'}
                borderColor={isCurrent ? '#7C2204' : '#7A582D'}
                glyphColor="#FFFDF9"
                scale={isCurrent ? 1.25 : 1}
              />
            </AdvancedMarker>
            {openMarkerKey === markerKey && (
              <InfoWindow
                position={livePlace.location}
                maxWidth={270}
                onCloseClick={() => setOpenMarkerKey(null)}
              >
                <div className="p-1 text-[#1C1917] space-y-1">
                  <p className="font-serif font-semibold text-sm leading-snug">
                    {livePlace.displayName}
                  </p>
                  {livePlace.formattedAddress && (
                    <p className="text-[11px] text-[#57534E] leading-snug">
                      {livePlace.formattedAddress}
                    </p>
                  )}
                  {livePlace.rating != null && (
                    <p className="text-[11px] font-medium text-[#B45309]">
                      ★ {livePlace.rating.toFixed(1)}
                      {livePlace.userRatingCount
                        ? ` (${livePlace.userRatingCount.toLocaleString()} reviews)`
                        : ''}
                    </p>
                  )}
                  {livePlace.googleMapsURI && (
                    <a
                      href={livePlace.googleMapsURI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B53708] underline"
                    >
                      <span>Open in Google Maps</span>
                    </a>
                  )}
                </div>
              </InfoWindow>
            )}
          </div>
        );
      })}

      {/* Live AdvancedMarkers for ad-hoc user temple searches across India */}
      {customSearchPlaces.map((place) => {
        const markerKey = `search:${place.placeId}`;
        return (
          <div key={markerKey}>
            <AdvancedMarker
              position={place.location}
              title={place.displayName}
              onClick={() => setOpenMarkerKey(markerKey)}
            >
              <Pin
                background="#0F766E"
                borderColor="#115E59"
                glyphColor="#FFFFFF"
                scale={1.05}
              />
            </AdvancedMarker>
            {openMarkerKey === markerKey && (
              <InfoWindow
                position={place.location}
                maxWidth={260}
                onCloseClick={() => setOpenMarkerKey(null)}
              >
                <div className="p-1 text-[#1C1917] space-y-1">
                  <p className="font-serif font-semibold text-sm leading-snug">
                    {place.displayName}
                  </p>
                  {place.formattedAddress && (
                    <p className="text-[11px] text-[#57534E] leading-snug">
                      {place.formattedAddress}
                    </p>
                  )}
                  {place.rating != null && (
                    <p className="text-[11px] font-medium text-[#B45309]">
                      ★ {place.rating.toFixed(1)}
                      {place.userRatingCount
                        ? ` (${place.userRatingCount.toLocaleString()})`
                        : ''}
                    </p>
                  )}
                  {place.googleMapsURI && (
                    <a
                      href={place.googleMapsURI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B53708] underline"
                    >
                      <span>Open in Google Maps</span>
                    </a>
                  )}
                </div>
              </InfoWindow>
            )}
          </div>
        );
      })}
    </GoogleMap>
  );
}

interface LiveTempleSearchControlProps {
  onResults: (places: LivePlaceData[]) => void;
}

function LiveTempleSearchControl({ onResults }: LiveTempleSearchControlProps) {
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed || !placesLib) return;
    setSearching(true);
    setSearchError(null);
    try {
      const { places } = await placesLib.Place.searchByText({
        textQuery: trimmed.toLowerCase().includes('temple') || trimmed.toLowerCase().includes('mandir')
          ? trimmed
          : `${trimmed} Hindu temple India`,
        fields: [
          'id',
          'displayName',
          'formattedAddress',
          'location',
          'rating',
          'userRatingCount',
          'regularOpeningHours',
          'googleMapsURI',
          'photos',
        ],
        includedType: 'hindu_temple',
        region: 'in',
        language: 'en',
        maxResultCount: 6,
      });

      const mapped: LivePlaceData[] = (places ?? [])
        .filter((p) => Boolean(p.location))
        .map((p) => ({
          placeId: p.id || Math.random().toString(36).slice(2),
          displayName: p.displayName || 'Sacred Temple',
          formattedAddress: p.formattedAddress || '',
          location: {
            lat: p.location!.lat(),
            lng: p.location!.lng(),
          },
          rating: p.rating ?? null,
          userRatingCount: p.userRatingCount ?? null,
          weekdayDescriptions: p.regularOpeningHours?.weekdayDescriptions,
          googleMapsURI: p.googleMapsURI ?? null,
          photos: extractPlacePhotos(p),
        }));

      onResults(mapped);
      if (mapped.length === 0) {
        setSearchError('No matching temples found on Google Maps. Try adding a city or state name.');
      } else if (map) {
        map.panTo(mapped[0].location);
        map.setZoom(11);
      }
    } catch (err: unknown) {
      if (isQuotaError(err)) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        setSearchError('Google Maps Platform quota reached.');
      } else {
        setSearchError('Live temple search failed. Please try another temple name.');
      }
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <form onSubmit={(e) => void handleSubmit(e)} className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any temple anywhere in India on live Google Maps (e.g. Srisailam, Somnath, Golden Temple)..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-2 focus:outline-[#B53708]"
          />
        </div>
        <button
          type="submit"
          disabled={searching || !placesLib || !query.trim()}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-[#0F766E] text-white hover:bg-[#115E59] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
        >
          {searching ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Compass className="w-3.5 h-3.5" />}
          <span>Search Live Map</span>
        </button>
      </form>
      {searchError && (
        <p className="text-xs text-[#B53708] dark:text-[#F09A73]">{searchError}</p>
      )}
    </div>
  );
}

interface ProximityMatrixResolverProps {
  proximityOrigin: ProximityOrigin | null;
  resolvedPlaces: Record<string, LivePlaceData>;
  nearbyRequestNonce: number;
  onOriginCoordsResolved: (coords: google.maps.LatLngLiteral, resolvedLabel?: string) => void;
  onMatrixProgress: (
    computing: boolean,
    metrics: Record<string, TempleProximityMetric>,
    statusNote: string | null
  ) => void;
  onNearbyResults: (places: LivePlaceData[], errorMsg: string | null) => void;
}

/**
 * Headless Google Maps Platform worker inside <APIProvider> that computes
 * live driving distances via Routes Library (RouteMatrix.computeRouteMatrix)
 * and discovers real nearby Hindu temples via Places API New (Place.searchNearby).
 */
function ProximityMatrixResolver({
  proximityOrigin,
  resolvedPlaces,
  nearbyRequestNonce,
  onOriginCoordsResolved,
  onMatrixProgress,
  onNearbyResults,
}: ProximityMatrixResolverProps) {
  const routesLib = useMapsLibrary('routes');
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const isLoaded = useApiIsLoaded();

  const lastMatrixKeyRef = useRef<string | null>(null);
  const lastNearbyNonceRef = useRef<number>(0);
  const resolvedPlacesRef = useRef(resolvedPlaces);
  const onOriginResolvedRef = useRef(onOriginCoordsResolved);
  const onMatrixProgressRef = useRef(onMatrixProgress);
  const onNearbyResultsRef = useRef(onNearbyResults);

  useEffect(() => {
    resolvedPlacesRef.current = resolvedPlaces;
    onOriginResolvedRef.current = onOriginCoordsResolved;
    onMatrixProgressRef.current = onMatrixProgress;
    onNearbyResultsRef.current = onNearbyResults;
  });

  const originKind = proximityOrigin?.kind ?? null;
  const originLat = proximityOrigin?.coords?.lat ?? null;
  const originLng = proximityOrigin?.coords?.lng ?? null;
  const originRouteQuery = proximityOrigin?.routeOriginQuery ?? '';

  // 1. Resolve custom city coordinates via Places API (New) if not already known, then compute RouteMatrix in batches of 20
  useEffect(() => {
    if (!originKind || !originRouteQuery) {
      lastMatrixKeyRef.current = null;
      return;
    }
    if (!isLoaded || !routesLib) return;

    const matrixKey =
      originLat != null && originLng != null
        ? `${originKind}:${originLat.toFixed(4)},${originLng.toFixed(4)}`
        : `${originKind}:${originRouteQuery.toLowerCase()}`;

    if (lastMatrixKeyRef.current === matrixKey) return;
    lastMatrixKeyRef.current = matrixKey;

    let cancelled = false;

    const run = async () => {
      let originWaypoint: google.maps.LatLngLiteral | string =
        originLat != null && originLng != null
          ? { lat: originLat, lng: originLng }
          : originRouteQuery;

      // Resolve coordinates for custom typed city via Place.searchByText
      if (originLat == null || originLng == null) {
        if (placesLib) {
          try {
            const { places } = await placesLib.Place.searchByText({
              textQuery: originRouteQuery,
              fields: ['displayName', 'location', 'formattedAddress'],
              region: 'in',
              language: 'en',
              maxResultCount: 1,
            });
            const first = places?.[0];
            if (!cancelled && first?.location) {
              const resolvedCoords = {
                lat: first.location.lat(),
                lng: first.location.lng(),
              };
              originWaypoint = resolvedCoords;
              onOriginResolvedRef.current(
                resolvedCoords,
                first.formattedAddress || first.displayName || undefined
              );
            }
          } catch {
            // Fall through using string originWaypoint in RouteMatrix
          }
        }
      }

      if (cancelled) return;

      const accumulated: Record<string, TempleProximityMetric> = {};
      onMatrixProgressRef.current(true, {}, null);

      const BATCH_SIZE = 20;
      let hitQuota = false;

      for (let start = 0; start < TEERTHAYATRA_TEMPLES.length; start += BATCH_SIZE) {
        if (cancelled) return;
        const batch = TEERTHAYATRA_TEMPLES.slice(start, start + BATCH_SIZE);
        const destinations: Array<google.maps.LatLngLiteral | string> = batch.map((t) => {
          const live = resolvedPlacesRef.current[t.id];
          return live?.location ?? t.searchQuery;
        });

        try {
          const { matrix } = await routesLib.RouteMatrix.computeRouteMatrix({
            origins: [originWaypoint],
            destinations,
            travelMode: 'DRIVING',
            fields: ['distanceMeters', 'durationMillis', 'condition'],
          });

          if (cancelled) return;
          const items = matrix.rows?.[0]?.items ?? [];
          for (let i = 0; i < batch.length; i++) {
            const item = items[i];
            if (
              item &&
              item.condition === 'ROUTE_EXISTS' &&
              typeof item.distanceMeters === 'number' &&
              Number.isFinite(item.distanceMeters)
            ) {
              accumulated[batch[i].id] = {
                distanceMeters: item.distanceMeters,
                durationMillis:
                  typeof item.durationMillis === 'number' && Number.isFinite(item.durationMillis)
                    ? item.durationMillis
                    : null,
              };
            }
          }

          const hasMore = start + BATCH_SIZE < TEERTHAYATRA_TEMPLES.length;
          onMatrixProgressRef.current(hasMore, { ...accumulated }, null);
        } catch (err: unknown) {
          if (cancelled) return;
          if (isQuotaError(err)) {
            hitQuota = true;
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
            break;
          }
        }
      }

      if (cancelled) return;
      const count = Object.keys(accumulated).length;
      if (hitQuota) {
        onMatrixProgressRef.current(
          false,
          accumulated,
          count > 0
            ? `Ranked ${count} temples by road distance; remaining temples sorted by region.`
            : 'Using regional proximity order while Maps quota is busy.'
        );
      } else if (count === 0) {
        onMatrixProgressRef.current(
          false,
          accumulated,
          'Sorted by state and regional proximity.'
        );
      } else {
        onMatrixProgressRef.current(false, accumulated, null);
      }
    };

    void run();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, routesLib, placesLib, originKind, originLat, originLng, originRouteQuery]);

  // 2. On-demand live Nearby Hindu Temples (<= 50 km) via Places API (New) Place.searchNearby
  useEffect(() => {
    if (nearbyRequestNonce === 0 || nearbyRequestNonce === lastNearbyNonceRef.current) return;
    if (!placesLib || !isLoaded || originLat == null || originLng == null) return;

    lastNearbyNonceRef.current = nearbyRequestNonce;
    let cancelled = false;

    const center = { lat: originLat, lng: originLng };

    placesLib.Place.searchNearby({
      fields: [
        'id',
        'displayName',
        'location',
        'formattedAddress',
        'rating',
        'userRatingCount',
        'googleMapsURI',
      ],
      locationRestriction: {
        center,
        radius: 50000,
      },
      includedPrimaryTypes: ['hindu_temple'],
      maxResultCount: 10,
      rankPreference: placesLib.SearchNearbyRankPreference.DISTANCE,
      region: 'in',
      language: 'en',
    })
      .then(({ places }) => {
        if (cancelled) return;
        const mapped: LivePlaceData[] = (places ?? [])
          .filter((p) => Boolean(p.location))
          .map((p) => ({
            placeId: p.id || Math.random().toString(36).slice(2),
            displayName: p.displayName || 'Nearby Hindu Temple',
            formattedAddress: p.formattedAddress || '',
            location: {
              lat: p.location!.lat(),
              lng: p.location!.lng(),
            },
            rating: p.rating ?? null,
            userRatingCount: p.userRatingCount ?? null,
            googleMapsURI: p.googleMapsURI ?? null,
            photos: [],
          }));

        if (map && mapped.length > 0) {
          map.panTo(center);
          map.setZoom(11);
        }

        onNearbyResultsRef.current(
          mapped,
          mapped.length === 0
            ? 'No temples found within 50 km on Google Maps. Try selecting a major Indian city.'
            : null
        );
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          onNearbyResultsRef.current([], 'Google Maps Platform quota reached.');
        } else {
          onNearbyResultsRef.current(
            [],
            'Could not load nearby temples right now. Try searching a temple name directly.'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [nearbyRequestNonce, placesLib, isLoaded, map, originLat, originLng]);

  return null;
}

export function TeerthayatraTab({
  language,
  initialTempleId,
  onPlaySound,
  onNavigateDoshaNivarana,
}: TeerthayatraTabProps) {
  const [regionFilter, setRegionFilter] = useState<TempleRegion>('All');
  const [deityFilter, setDeityFilter] = useState<TempleDeityCategory>('All');
  const [circuitFilter, setCircuitFilter] = useState<PilgrimageCircuit>('All');
  const [directorySearch, setDirectorySearch] = useState('');
  const [selectedTempleId, setSelectedTempleId] = useState<string>(
    initialTempleId || TEERTHAYATRA_TEMPLES[0].id
  );

  // Sync if user jumped from Dosha Nivarana tab into a specific temple
  useEffect(() => {
    if (initialTempleId) {
      const exists = TEERTHAYATRA_TEMPLES.some((t) => t.id === initialTempleId);
      if (exists) {
        setSelectedTempleId(initialTempleId);
        setRegionFilter('All');
        setDeityFilter('All');
        setCircuitFilter('All');
        setDirectorySearch('');
      }
    }
  }, [initialTempleId]);

  // Live Google Maps Places & Routes state (never uses native Map() constructor)
  const [resolvedPlaces, setResolvedPlaces] = useState<Record<string, LivePlaceData>>({});
  const [customSearchPlaces, setCustomSearchPlaces] = useState<LivePlaceData[]>([]);
  const [placeLoading, setPlaceLoading] = useState(false);
  const [placeError, setPlaceError] = useState<string | null>(null);

  // Route planner state
  const [originInput, setOriginInput] = useState('Hyderabad, India');
  const [travelMode, setTravelMode] = useState<'DRIVING' | 'TRANSIT'>('DRIVING');
  const [routeRequest, setRouteRequest] = useState<{
    origin: string;
    destinationQuery: string;
    destinationLatLng: google.maps.LatLngLiteral | null;
    travelMode: 'DRIVING' | 'TRANSIT';
    nonce: number;
  } | null>(null);
  const [routeSummary, setRouteSummary] = useState<LiveRouteSummary | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [routeComputing, setRouteComputing] = useState(false);

  // Proximity-Based Temple Search state (GPS or City selection + radius slider + live RouteMatrix distances)
  const [proximityOrigin, setProximityOrigin] = useState<ProximityOrigin | null>(null);
  const [radiusKm, setRadiusKm] = useState<number | null>(null);
  const [proximityMetrics, setProximityMetrics] = useState<
    Record<string, TempleProximityMetric>
  >({});
  const [computingMatrix, setComputingMatrix] = useState(false);
  const [matrixStatusNote, setMatrixStatusNote] = useState<string | null>(null);
  const [nearbyRequestNonce, setNearbyRequestNonce] = useState(0);
  const [nearbyLoading, setNearbyLoading] = useState(false);
  const [nearbyError, setNearbyError] = useState<string | null>(null);
  const [nearbyTemplesCount, setNearbyTemplesCount] = useState(0);

  // Temple Virtual Tour trigger state & gallery anchor ref
  const [virtualTourTriggerNonce, setVirtualTourTriggerNonce] = useState(0);
  const gallerySectionRef = useRef<HTMLDivElement | null>(null);

  // Offline Sanctuary connectivity + downloaded Temple Virtual Tours
  const { isOnline, forcedOffline } = useConnectivityState();
  const [offlineTours, setOfflineTours] = useState<Record<string, OfflineTempleTourRecord>>(() =>
    loadAllOfflineTempleTours()
  );
  const [onlyOfflineSaved, setOnlyOfflineSaved] = useState(false);

  useEffect(() => {
    return subscribeOfflineTempleTours((next) => setOfflineTours(next));
  }, []);

  const offlineTourCount = Object.keys(offlineTours).length;

  useEffect(() => {
    if (offlineTourCount === 0 && onlyOfflineSaved) {
      setOnlyOfflineSaved(false);
    }
  }, [offlineTourCount, onlyOfflineSaved]);

  const handleSelectProximityOrigin = useCallback((origin: ProximityOrigin) => {
    setProximityOrigin(origin);
    setProximityMetrics({});
    setMatrixStatusNote(
      GOOGLE_MAPS_API_KEY
        ? null
        : 'Sorted by state and regional proximity.'
    );
    setNearbyTemplesCount(0);
    setNearbyError(null);
    setOriginInput(origin.kind === 'gps' ? origin.routeOriginQuery : origin.label);
  }, []);

  const handleClearProximityOrigin = useCallback(() => {
    setProximityOrigin(null);
    setRadiusKm(null);
    setProximityMetrics({});
    setComputingMatrix(false);
    setMatrixStatusNote(null);
    setNearbyLoading(false);
    setNearbyError(null);
    setNearbyTemplesCount(0);
  }, []);

  const handleOriginCoordsResolved = useCallback(
    (coords: google.maps.LatLngLiteral, resolvedLabel?: string) => {
      setProximityOrigin((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          coords,
          label: resolvedLabel && prev.kind === 'city' ? resolvedLabel : prev.label,
        };
      });
    },
    []
  );

  const handleMatrixProgress = useCallback(
    (
      computing: boolean,
      metrics: Record<string, TempleProximityMetric>,
      statusNote: string | null
    ) => {
      setComputingMatrix(computing);
      setProximityMetrics(metrics);
      setMatrixStatusNote(statusNote);
    },
    []
  );

  const handleRequestNearbyTemples = useCallback(() => {
    if (!proximityOrigin?.coords) return;
    setNearbyLoading(true);
    setNearbyError(null);
    setNearbyRequestNonce((n) => n + 1);
  }, [proximityOrigin]);

  const handleNearbyResults = useCallback(
    (places: LivePlaceData[], errorMsg: string | null) => {
      setNearbyLoading(false);
      setNearbyError(errorMsg);
      setNearbyTemplesCount(places.length);
      if (places.length > 0) {
        setCustomSearchPlaces(places);
      }
    },
    []
  );

  const filteredTemples = useMemo(() => {
    const q = directorySearch.trim().toLowerCase();
    const matched = TEERTHAYATRA_TEMPLES.filter((t) => {
      if (onlyOfflineSaved && !offlineTours[t.id]) return false;
      if (regionFilter !== 'All' && t.region !== regionFilter) return false;
      if (deityFilter !== 'All' && t.deityCategory !== deityFilter) return false;
      if (circuitFilter !== 'All' && t.circuit !== circuitFilter) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.state.toLowerCase().includes(q) ||
        t.presidingDeity.toLowerCase().includes(q) ||
        t.circuit.toLowerCase().includes(q) ||
        t.railGuide.nearestJunction.toLowerCase().includes(q) ||
        t.railGuide.stationCode.toLowerCase().includes(q) ||
        (t.doshaNivaranaNote?.toLowerCase().includes(q) ?? false)
      );
    });

    if (!proximityOrigin) return matched;

    const originState = proximityOrigin.state?.toLowerCase() ?? '';
    const originRegion = proximityOrigin.state
      ? STATE_TO_TEMPLE_REGION[proximityOrigin.state]
      : undefined;

    const getMeasuredMeters = (t: TeerthayatraTemple): number | null => {
      const roadMetric = proximityMetrics[t.id];
      if (roadMetric) return roadMetric.distanceMeters;

      const livePlace = resolvedPlaces[t.id];
      if (livePlace && proximityOrigin.coords) {
        return haversineMeters(proximityOrigin.coords, livePlace.location) * 1.18;
      }
      return null;
    };

    const scoreTemple = (t: TeerthayatraTemple): number => {
      const measured = getMeasuredMeters(t);
      if (measured !== null) return measured;

      // Smooth fallback ordering while RouteMatrix resolves or when offline:
      // same state first, then same Indian region, then remaining states
      if (originState && t.state.toLowerCase() === originState) return 5_000_000;
      if (originRegion && t.region === originRegion) return 10_000_000;
      return 20_000_000;
    };

    const sorted = [...matched].sort((a, b) => scoreTemple(a) - scoreTemple(b));

    if (radiusKm === null) return sorted;

    const maxMeters = radiusKm * 1000;
    const hasAnyMeasured = Object.keys(proximityMetrics).length > 0;
    return sorted.filter((t) => {
      const measured = getMeasuredMeters(t);
      if (measured !== null) return measured <= maxMeters;
      // While live road matrix is still loading (or offline without live measurements),
      // keep same-state temples visible so the list responds smoothly without blanking
      if (!hasAnyMeasured) {
        return Boolean(originState && t.state.toLowerCase() === originState);
      }
      return false;
    });
  }, [
    onlyOfflineSaved,
    offlineTours,
    regionFilter,
    deityFilter,
    circuitFilter,
    directorySearch,
    proximityOrigin,
    radiusKm,
    proximityMetrics,
    resolvedPlaces,
  ]);

  const selectedTemple: TeerthayatraTemple = useMemo(() => {
    return (
      TEERTHAYATRA_TEMPLES.find((t) => t.id === selectedTempleId) ||
      filteredTemples[0] ||
      TEERTHAYATRA_TEMPLES[0]
    );
  }, [selectedTempleId, filteredTemples]);

  const activeLivePlace = resolvedPlaces[selectedTemple.id] || null;
  const activeSavedOfflineTour = offlineTours[selectedTemple.id] || null;
  const effectiveGalleryPhotos = useMemo(() => {
    if (activeLivePlace && activeLivePlace.photos.length > 0) {
      return activeLivePlace.photos;
    }
    return activeSavedOfflineTour?.photos ?? [];
  }, [activeLivePlace, activeSavedOfflineTour]);

  // Station & Bus Stand timetable filters
  const [selectedTrainStation, setSelectedTrainStation] = useState<string>('All');
  const [selectedBusStand, setSelectedBusStand] = useState<string>('All');

  useEffect(() => {
    setSelectedTrainStation('All');
    setSelectedBusStand('All');
  }, [selectedTemple.id]);

  const activeSchedules = TEERTHAYATRA_SCHEDULES[selectedTemple.id] ?? {
    trains: [],
    buses: [],
  };
  const activePilgrimGuide = TEERTHAYATRA_PILGRIM_GUIDES[selectedTemple.id] ?? null;

  const trainStationOptions = useMemo(() => {
    const unique: string[] = [];
    for (const tr of activeSchedules.trains) {
      if (!unique.includes(tr.fromStation)) unique.push(tr.fromStation);
    }
    return unique;
  }, [activeSchedules.trains]);

  const filteredTrains = useMemo(() => {
    if (selectedTrainStation === 'All') return activeSchedules.trains;
    return activeSchedules.trains.filter((tr) => tr.fromStation === selectedTrainStation);
  }, [activeSchedules.trains, selectedTrainStation]);

  const busStandOptions = useMemo(() => {
    const unique: string[] = [];
    for (const b of activeSchedules.buses) {
      if (!unique.includes(b.startBusStand)) unique.push(b.startBusStand);
    }
    return unique;
  }, [activeSchedules.buses]);

  const filteredBuses = useMemo(() => {
    if (selectedBusStand === 'All') return activeSchedules.buses;
    return activeSchedules.buses.filter((b) => b.startBusStand === selectedBusStand);
  }, [activeSchedules.buses, selectedBusStand]);

  const handleResolvedTemplePlace = useCallback((templeId: string, data: LivePlaceData) => {
    setResolvedPlaces((prev) => ({ ...prev, [templeId]: data }));
  }, []);

  const handlePlaceStatusChange = useCallback((loading: boolean, errorMsg: string | null) => {
    setPlaceLoading(loading);
    setPlaceError(errorMsg);
  }, []);

  const handleRouteResult = useCallback(
    (summary: LiveRouteSummary | null, errorMsg: string | null) => {
      setRouteComputing(false);
      setRouteSummary(summary);
      setRouteError(errorMsg);
    },
    []
  );

  const handleComputeRoute = (e?: React.FormEvent, overrideOrigin?: string, overrideMode?: 'DRIVING' | 'TRANSIT') => {
    if (e) e.preventDefault();
    const origin = (overrideOrigin ?? originInput).trim();
    const mode = overrideMode ?? travelMode;
    if (!origin) return;
    setRouteComputing(true);
    setRouteError(null);
    setRouteSummary(null);
    setRouteRequest({
      origin,
      destinationQuery: selectedTemple.searchQuery,
      destinationLatLng: activeLivePlace?.location ?? null,
      travelMode: mode,
      nonce: Date.now(),
    });
  };

  // Clear stale route summary when user switches to a different temple
  const handleSelectTemple = useCallback((id: string) => {
    setSelectedTempleId(id);
    setRouteRequest(null);
    setRouteSummary(null);
    setRouteError(null);
  }, []);

  void language;

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* Editorial Header */}
      <header className="pb-6 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#B53708] dark:text-[#E06A3B] font-medium">
            अखिल भारतीय तीर्थयात्रा मार्गदर्शिका · All-India Sacred Temple Pilgrimage Guide
          </p>
          <h1 className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6] tracking-tight">
            Teerthayatra — India-Wide Temples, Live Maps & Complete Travel Guide
          </h1>
          <p className="text-sm sm:text-[15px] text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            Plan your sacred pilgrimage across Bharat—{TEERTHAYATRA_TEMPLES.length} revered kshetras spanning Char Dham, 12 Jyotirlingas, Shakti Peethas, Divya Desams, Navagraha & Dosha Nivarana temples—with live Google Maps, station-wise train numbers, bus stands & via routes, temple dormitories & max checkout timings, Annaprasadam, sattvic food, local transport, and nearest places to visit.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {onNavigateDoshaNivarana && (
            <button
              type="button"
              onClick={onNavigateDoshaNivarana}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF4E8] dark:bg-[#1B1713] text-[#9A2E07] dark:text-[#F0B46B] hover:border-[#B53708] transition-colors cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>View Dosha Nivarana Pujas</span>
            </button>
          )}
        </div>
      </header>

      {/* Proximity-Based Temple Search (GPS Location or Indian City Selection + Radius Slider) */}
      <TeerthayatraProximityBar
        proximityOrigin={proximityOrigin}
        radiusKm={radiusKm}
        matchedWithinRadiusCount={filteredTemples.length}
        computingMatrix={computingMatrix}
        resolvedDistanceCount={Object.keys(proximityMetrics).length}
        totalTempleCount={TEERTHAYATRA_TEMPLES.length}
        matrixStatusNote={matrixStatusNote}
        nearbyLoading={nearbyLoading}
        nearbyCount={nearbyTemplesCount}
        hasMapsKey={Boolean(GOOGLE_MAPS_API_KEY)}
        onSelectOrigin={handleSelectProximityOrigin}
        onChangeRadiusKm={setRadiusKm}
        onClearOrigin={handleClearProximityOrigin}
        onRequestNearbyTemples={handleRequestNearbyTemples}
      />

      {nearbyError && (
        <p className="text-xs text-[#B53708] dark:text-[#F09A73] -mt-4 px-1">
          {nearbyError}
        </p>
      )}

      {/* Filter Bar: Directory Search + Region + Deity + Circuit */}
      <div className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={directorySearch}
              onChange={(e) => setDirectorySearch(e.target.value)}
              placeholder="Filter temples by name, state, god, or railway station..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-2 focus:outline-[#B53708]"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by Deity"
              value={deityFilter}
              onChange={(e) => setDeityFilter(e.target.value as TempleDeityCategory)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#141210] text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-2 focus:outline-[#B53708]"
            >
              {DEITY_CATEGORIES.map((d) => (
                <option key={d} value={d}>
                  {d === 'All' ? 'All Gods & Deities' : d}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4">
            <select
              aria-label="Filter by Sacred Circuit"
              value={circuitFilter}
              onChange={(e) => setCircuitFilter(e.target.value as PilgrimageCircuit)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#141210] text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-2 focus:outline-[#B53708]"
            >
              {CIRCUITS.map((c) => (
                <option key={c} value={c}>
                  {c === 'All' ? 'All Sacred Circuits' : c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {REGIONS.map((reg) => {
              const active = regionFilter === reg;
              return (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setRegionFilter(reg)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#B53708] text-white border-[#B53708]'
                      : 'bg-[#FAF7F0] dark:bg-[#141210] border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708]'
                  }`}
                >
                  {reg === 'All' ? 'All India' : `${reg} India`}
                </button>
              );
            })}
            {offlineTourCount > 0 && (
              <button
                type="button"
                onClick={() => setOnlyOfflineSaved((prev) => !prev)}
                aria-pressed={onlyOfflineSaved}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  onlyOfflineSaved
                    ? 'bg-[#15803D] text-white border-[#15803D]'
                    : 'bg-[#ECFDF5] dark:bg-[#12281C] border-[#16A34A]/40 dark:border-[#22C55E]/40 text-[#15803D] dark:text-[#86EFAC] hover:border-[#15803D]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Offline Tours ({offlineTourCount})</span>
              </button>
            )}
          </div>
          <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
            Showing <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">{filteredTemples.length}</span> of {TEERTHAYATRA_TEMPLES.length} sacred kshetras
          </p>
        </div>
      </div>

      {/* Main Split Workspace: Left Temple List + Right Interactive Google Map & Complete Travel Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: India-Wide Sacred Temples List */}
        <aside className="lg:col-span-4 space-y-2.5 lg:max-h-[1180px] lg:overflow-y-auto lg:pr-1">
          {filteredTemples.map((temple, idx) => {
            const isSelected = temple.id === selectedTemple.id;
            const hasLivePin = Boolean(resolvedPlaces[temple.id]);
            const hasOfflineTour = Boolean(offlineTours[temple.id]);
            const metric = proximityMetrics[temple.id];
            const fallbackStraightMeters =
              !metric && proximityOrigin?.coords && resolvedPlaces[temple.id]
                ? haversineMeters(
                    proximityOrigin.coords,
                    resolvedPlaces[temple.id].location
                  )
                : null;
            const isNearestHighlight = Boolean(proximityOrigin) && idx === 0 && (Boolean(metric) || fallbackStraightMeters !== null);

            return (
              <button
                key={temple.id}
                type="button"
                onClick={() => handleSelectTemple(temple.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-br from-[#FFFBF2] to-[#F6E8CE] dark:from-[#2B2016] dark:to-[#1F1812] border-[#C69338] dark:border-[#8C6432] shadow-xs'
                    : 'bg-[#FFFDF9] dark:bg-[#191613] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#C69338]/70'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#B53708] dark:text-[#E06A3B]">
                    {temple.state} · {temple.circuit}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {hasOfflineTour && (
                      <span
                        title="Virtual Tour saved for Go Offline mode"
                        className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-[#15803D] dark:text-[#86EFAC]"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Saved Offline</span>
                      </span>
                    )}
                    {isNearestHighlight ? (
                      <span className="text-[10px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
                        ★ Nearest
                      </span>
                    ) : hasLivePin ? (
                      <span
                        title="Pinned on live map"
                        className="text-[10px] text-[#15803D] dark:text-[#4ADE80] font-medium"
                      >
                        ● Mapped
                      </span>
                    ) : null}
                  </div>
                </div>
                <p className="mt-1 font-serif text-sm sm:text-[15px] font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                  {temple.name}
                </p>
                <p className="mt-0.5 text-xs text-[#6B6257] dark:text-[#A89E91]">
                  {temple.presidingDeity}
                </p>

                {proximityOrigin && (metric || fallbackStraightMeters !== null) && (
                  <div className="mt-2 inline-flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                    <span className="inline-flex items-center gap-1">
                      <Navigation className="w-3 h-3 shrink-0" />
                      <span>
                        {metric
                          ? formatDistance(metric.distanceMeters)
                          : `~${formatDistance(fallbackStraightMeters!)}`}
                      </span>
                    </span>
                    {metric?.durationMillis != null && (
                      <>
                        <span aria-hidden="true" className="opacity-60">·</span>
                        <span className="inline-flex items-center gap-1 text-[#57534E] dark:text-[#BDB5AA] font-medium">
                          <Clock className="w-3 h-3 shrink-0" />
                          <span>{formatDuration(metric.durationMillis)} drive</span>
                        </span>
                      </>
                    )}
                  </div>
                )}

                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#78716C] dark:text-[#A8A095]">
                  <span className="inline-flex items-center gap-1">
                    <Train className="w-3 h-3 text-[#B53708] dark:text-[#E06A3B]" />
                    <span>{temple.railGuide.stationCode}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{temple.deityCategory}</span>
                </div>
              </button>
            );
          })}

          {filteredTemples.length === 0 && (
            <div className="p-6 rounded-xl border border-dashed border-[#DFC9A4] dark:border-[#3A2E22] text-center space-y-3 text-sm text-[#78716C] dark:text-[#A8A095]">
              <p>
                {proximityOrigin && radiusKm !== null
                  ? `No curated kshetras found within ${radiusKm} km of ${proximityOrigin.label}. Try expanding the radius slider or scanning live nearby temples on Google Maps.`
                  : 'No temples match these filters. Try switching to All India or clearing the search box.'}
              </p>
              {proximityOrigin && radiusKm !== null && (
                <button
                  type="button"
                  onClick={() => setRadiusKm(null)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer"
                >
                  <span>Expand Radius to All India</span>
                </button>
              )}
            </div>
          )}
        </aside>

        {/* Right Column: Live Interactive Google Map + Route Planner + Complete Travel Guide */}
        <div className="lg:col-span-8 space-y-6">
          {/* Interactive Google Maps Platform Panel */}
          <div className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] overflow-hidden">
            {!isOnline ? (
              <div className="p-6 text-center space-y-2 bg-[#FAF4E8]/80 dark:bg-[#1E1915]">
                <WifiOff className="w-6 h-6 mx-auto text-[#B53708] dark:text-[#E06A3B]" />
                <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {forcedOffline
                    ? 'Go Offline Mode Active — Offline Sanctuary View'
                    : 'Offline Mode — Viewing Cached Pilgrimage Guides'}
                </p>
                <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] max-w-lg mx-auto leading-relaxed">
                  Live interactive Google Maps and route queries are paused while offline. All {TEERTHAYATRA_TEMPLES.length} temple travel dossiers, train &amp; bus timetables, dormitories, and your{' '}
                  <span className="font-semibold text-[#15803D] dark:text-[#86EFAC]">
                    {offlineTourCount} downloaded Temple Virtual {offlineTourCount === 1 ? 'Tour' : 'Tours'}
                  </span>{' '}
                  remain ready below.
                </p>
              </div>
            ) : GOOGLE_MAPS_API_KEY ? (
              <APIProvider
                apiKey={GOOGLE_MAPS_API_KEY}
                language="en"
                region="IN"
                libraries={['places', 'routes', 'marker']}
              >
                <div className="p-4 border-b border-[#E4DDD0] dark:border-[#2C2722] space-y-3 bg-[#FAF4E8]/60 dark:bg-[#201B15]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                      <h2 className="font-serif text-base sm:text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Live Interactive Google Map & Route Planner
                      </h2>
                    </div>
                    {placeLoading && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#9A3412] dark:text-[#E8A57E]">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Locating temple on Google Maps...</span>
                      </span>
                    )}
                  </div>

                  {/* Live Places API (New) Any-Temple Search across India */}
                  <LiveTempleSearchControl onResults={setCustomSearchPlaces} />
                </div>

                {/* Headless Live Proximity Matrix & 50km Nearby Search Resolver */}
                <ProximityMatrixResolver
                  proximityOrigin={proximityOrigin}
                  resolvedPlaces={resolvedPlaces}
                  nearbyRequestNonce={nearbyRequestNonce}
                  onOriginCoordsResolved={handleOriginCoordsResolved}
                  onMatrixProgress={handleMatrixProgress}
                  onNearbyResults={handleNearbyResults}
                />

                {/* Explicit CSS Height Map Viewport (CF2 compliance) */}
                <div className="w-full h-[400px] sm:h-[440px] relative bg-[#EFE9DD] dark:bg-[#1B1815]">
                  <PilgrimageMapInner
                    selectedTemple={selectedTemple}
                    resolvedPlaces={resolvedPlaces}
                    customSearchPlaces={customSearchPlaces}
                    proximityOrigin={proximityOrigin}
                    routeRequest={routeRequest}
                    onResolvedTemplePlace={handleResolvedTemplePlace}
                    onRouteResult={handleRouteResult}
                    onPlaceStatusChange={handlePlaceStatusChange}
                    onSelectTempleById={handleSelectTemple}
                  />
                </div>
              </APIProvider>
            ) : (
              <div className="p-6 text-center text-sm text-[#57534E] dark:text-[#BDB5AA]">
                Google Maps API key is not configured. Complete travel details are shown below.
              </div>
            )}

            {/* Live Google Places Details Strip (100% API-sourced address, rating, hours, Maps link) */}
            <div className="p-4 sm:p-5 border-t border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#15120F] space-y-3">
              {placeError && (
                <p className="text-xs text-[#B53708] dark:text-[#F09A73] flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 shrink-0" />
                  <span>{placeError}</span>
                </p>
              )}

              {!activeLivePlace && activeSavedOfflineTour && (
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {activeSavedOfflineTour.templeName}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#15803D] dark:text-[#86EFAC]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Saved Offline Tour ({activeSavedOfflineTour.photos.length} photos)</span>
                      </span>
                      {activeSavedOfflineTour.rating != null && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B45309] dark:text-[#FBBF24]">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{activeSavedOfflineTour.rating.toFixed(1)}</span>
                          {activeSavedOfflineTour.userRatingCount ? (
                            <span className="text-[#78716C] dark:text-[#A8A095]">
                              ({activeSavedOfflineTour.userRatingCount.toLocaleString()})
                            </span>
                          ) : null}
                        </span>
                      )}
                    </div>
                    {activeSavedOfflineTour.formattedAddress && (
                      <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                        {activeSavedOfflineTour.formattedAddress}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {activeLivePlace && (
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {activeLivePlace.displayName}
                      </p>
                      {activeLivePlace.rating != null && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B45309] dark:text-[#FBBF24]">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>{activeLivePlace.rating.toFixed(1)}</span>
                          {activeLivePlace.userRatingCount ? (
                            <span className="text-[#78716C] dark:text-[#A8A095]">
                              ({activeLivePlace.userRatingCount.toLocaleString()})
                            </span>
                          ) : null}
                        </span>
                      )}
                    </div>
                    {activeLivePlace.formattedAddress && (
                      <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                        {activeLivePlace.formattedAddress}
                      </p>
                    )}
                    {activeLivePlace.weekdayDescriptions &&
                      activeLivePlace.weekdayDescriptions.length > 0 && (
                        <details className="text-xs text-[#6B6257] dark:text-[#A89E91] pt-1">
                          <summary className="cursor-pointer font-medium text-[#9A3412] dark:text-[#E8A57E]">
                            View Live Google Maps Hours
                          </summary>
                          <ul className="mt-1.5 space-y-0.5 pl-2">
                            {activeLivePlace.weekdayDescriptions.map((line, idx) => (
                              <li key={idx}>{line}</li>
                            ))}
                          </ul>
                        </details>
                      )}
                  </div>

                  {activeLivePlace.googleMapsURI && (
                    <a
                      href={activeLivePlace.googleMapsURI}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#1E1A16] text-[#B53708] dark:text-[#E06A3B] hover:border-[#B53708] shrink-0 self-start"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open in Google Maps</span>
                    </a>
                  )}
                </div>
              )}

              {/* Live Routes API Planner Bar */}
              <div className="pt-3 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#78716C] dark:text-[#A8A095] font-semibold">
                  Compute Live Route to {selectedTemple.name}
                </p>
                <form
                  onSubmit={(e) => handleComputeRoute(e)}
                  className="flex flex-col sm:flex-row gap-2"
                >
                  <input
                    type="text"
                    value={originInput}
                    onChange={(e) => setOriginInput(e.target.value)}
                    placeholder="Your starting city (e.g. Hyderabad, Bengaluru, Delhi)"
                    className="flex-1 px-3 py-2 rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-2 focus:outline-[#B53708]"
                  />
                  <div className="inline-flex rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setTravelMode('DRIVING')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                        travelMode === 'DRIVING'
                          ? 'bg-[#B53708] text-white'
                          : 'text-[#57534E] dark:text-[#BDB5AA]'
                      }`}
                    >
                      Road / Car
                    </button>
                    <button
                      type="button"
                      onClick={() => setTravelMode('TRANSIT')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                        travelMode === 'TRANSIT'
                          ? 'bg-[#15803D] text-white'
                          : 'text-[#57534E] dark:text-[#BDB5AA]'
                      }`}
                    >
                      Train / Bus
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={routeComputing || !originInput.trim()}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
                  >
                    {routeComputing ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Navigation className="w-3.5 h-3.5" />
                    )}
                    <span>Get Live Route</span>
                  </button>
                </form>

                {/* Quick Origin City Buttons */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] text-[#78716C] dark:text-[#A8A095]">From:</span>
                  {QUICK_ORIGIN_CITIES.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => {
                        setOriginInput(city);
                        handleComputeRoute(undefined, city);
                      }}
                      className="px-2 py-0.5 rounded-md text-[11px] border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#191613] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] cursor-pointer transition-colors"
                    >
                      {city.replace(', India', '')}
                    </button>
                  ))}
                </div>

                {routeError && (
                  <p className="text-xs text-[#B53708] dark:text-[#F09A73]">{routeError}</p>
                )}

                {routeSummary && (
                  <div className="rounded-xl border border-[#D4B072]/70 dark:border-[#5C4426] bg-[#FFFBF2] dark:bg-[#231B13] p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {routeSummary.originLabel} → {routeSummary.destinationLabel}
                      </span>
                      <span className="font-semibold text-[#B53708] dark:text-[#E8A55A]">
                        {routeSummary.distanceText} · Est. {routeSummary.durationText} ({routeSummary.travelMode === 'TRANSIT' ? 'Transit' : 'Driving'})
                      </span>
                    </div>
                    {routeSummary.transitSteps.length > 0 && (
                      <ul className="text-[11px] text-[#44403C] dark:text-[#D1C9BE] space-y-0.5">
                        {routeSummary.transitSteps.map((st, idx) => (
                          <li key={idx}>• {st}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Complete Sacred Temple & Travel Guide Dossier */}
          <article className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] p-5 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#B53708] dark:text-[#E06A3B] font-semibold">
                  {selectedTemple.state} · {selectedTemple.region} India · {selectedTemple.circuit}
                </p>
                <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {selectedTemple.name}
                </h2>
                <p className="mt-0.5 text-sm font-serif text-[#8C6A3D] dark:text-[#C9A875]">
                  {selectedTemple.sanskritName}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA]">
                  <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Presiding Deity:
                  </span>{' '}
                  {selectedTemple.presidingDeity}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {effectiveGalleryPhotos.length > 1 && (
                  <button
                    type="button"
                    onClick={() => {
                      setVirtualTourTriggerNonce((n) => n + 1);
                      gallerySectionRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#B53708] to-[#D97706] text-white hover:opacity-95 shadow-xs transition-opacity cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Temple Virtual Tour</span>
                  </button>
                )}

                {onPlaySound && (
                  <button
                    type="button"
                    onClick={() => onPlaySound(selectedTemple.recommendedSound)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FAF4E8] dark:bg-[#231D16] text-[#9A2E07] dark:text-[#F0B46B] hover:border-[#B53708] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Play Temple Mantra</span>
                  </button>
                )}
              </div>
            </div>

            {selectedTemple.doshaNivaranaNote && (
              <div className="rounded-xl border border-[#E6D5B8] dark:border-[#4A3A28] bg-[#FAF4E8]/90 dark:bg-[#231C14] px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#9A2E07] dark:text-[#F0B46B]">
                <Flame className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  <strong className="font-semibold">Dosha Nivarana Significance:</strong>{' '}
                  {selectedTemple.doshaNivaranaNote}
                </span>
              </div>
            )}

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#44403C] dark:text-[#D1C9BE]">
              {selectedTemple.sacredSignificance}
            </p>

            {/* Temple Architecture & Sanctum Scrollable Photo Gallery + Virtual Tour Mode + Offline Download */}
            <div ref={gallerySectionRef}>
              <TemplePhotoGallery
                templeId={selectedTemple.id}
                templeName={selectedTemple.name}
                sanskritName={selectedTemple.sanskritName}
                photos={activeLivePlace?.photos ?? []}
                loading={isOnline && placeLoading && !activeLivePlace && !activeSavedOfflineTour}
                googleMapsURI={activeLivePlace?.googleMapsURI ?? activeSavedOfflineTour?.googleMapsURI}
                startTourNonce={virtualTourTriggerNonce}
                tourMetadata={{
                  state: selectedTemple.state,
                  presidingDeity: selectedTemple.presidingDeity,
                  sacredSignificance: selectedTemple.sacredSignificance,
                  formattedAddress:
                    activeLivePlace?.formattedAddress ?? activeSavedOfflineTour?.formattedAddress,
                  rating: activeLivePlace?.rating ?? activeSavedOfflineTour?.rating ?? null,
                  userRatingCount:
                    activeLivePlace?.userRatingCount ??
                    activeSavedOfflineTour?.userRatingCount ??
                    null,
                }}
                isOnline={isOnline}
                forcedOffline={forcedOffline}
                savedOfflineTour={activeSavedOfflineTour}
                onOfflineTourSaved={(record) => {
                  setOfflineTours((prev) => ({ ...prev, [record.templeId]: record }));
                }}
                onOfflineTourRemoved={(id) => {
                  setOfflineTours((prev) => {
                    const next = { ...prev };
                    delete next[id];
                    return next;
                  });
                }}
              />
            </div>

            {/* Live Temple Weather Forecast & 5-Day Pilgrimage Outlook */}
            <TempleWeatherForecast
              templeId={selectedTemple.id}
              templeName={selectedTemple.name}
              location={activeLivePlace?.location ?? null}
              bestSeason={selectedTemple.bestSeason}
            />

            {/* Complete Multimodal Travel Guide: Train, Bus/Road, Airport */}
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Complete How-to-Reach Travel Guide (Trains, Buses, Road & Air)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* By Train */}
                <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#15120F] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#B53708] dark:text-[#E06A3B]">
                    <Train className="w-4 h-4 shrink-0" />
                    <h4 className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      By Train (IRCTC Rail)
                    </h4>
                  </div>
                  <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {selectedTemple.railGuide.nearestJunction}{' '}
                    <span className="text-[#B53708] dark:text-[#E06A3B]">
                      ({selectedTemple.railGuide.stationCode})
                    </span>
                  </p>
                  <p className="text-xs text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">Major Trains:</span>{' '}
                    {selectedTemple.railGuide.majorTrainCorridors}
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                    <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">Onward Transfer:</span>{' '}
                    {selectedTemple.railGuide.stationTransferTip}
                  </p>
                </div>

                {/* By Bus & Road */}
                <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#15120F] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#B53708] dark:text-[#E06A3B]">
                    <Bus className="w-4 h-4 shrink-0" />
                    <h4 className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      By Bus & Highway
                    </h4>
                  </div>
                  <p className="text-xs text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">State RTC Buses:</span>{' '}
                    {selectedTemple.busAndRoadGuide.rtcServices}
                  </p>
                  <p className="text-xs text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">Highway Access:</span>{' '}
                    {selectedTemple.busAndRoadGuide.highwayRoute}
                  </p>
                  <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                    <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">Local Transit:</span>{' '}
                    {selectedTemple.busAndRoadGuide.localTransit}
                  </p>
                </div>

                {/* By Air */}
                <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#15120F] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[#B53708] dark:text-[#E06A3B]">
                    <Plane className="w-4 h-4 shrink-0" />
                    <h4 className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      By Air (Nearest Airport)
                    </h4>
                  </div>
                  <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {selectedTemple.airGuide.nearestAirport}
                  </p>
                  <p className="text-xs text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    {selectedTemple.airGuide.airportTransfer}
                  </p>
                </div>
              </div>

              {/* Railway Train Numbers by Station with Timings */}
              {activeSchedules.trains.length > 0 && (
                <div className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF7F0] dark:bg-[#15120F] overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF3E6]/90 dark:bg-[#211B15] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <Train className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                      <div>
                        <h4 className="font-serif text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          Railway Train Numbers by Boarding Station & Timings
                        </h4>
                        <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
                          Arrival Station: {selectedTemple.railGuide.nearestJunction} ({selectedTemple.railGuide.stationCode})
                        </p>
                      </div>
                    </div>

                    {trainStationOptions.length > 1 && (
                      <select
                        aria-label="Filter trains by boarding station"
                        value={selectedTrainStation}
                        onChange={(e) => setSelectedTrainStation(e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] text-xs text-[#1C1917] dark:text-[#F4EFE6] focus:outline-2 focus:outline-[#B53708]"
                      >
                        <option value="All">All Boarding Stations ({activeSchedules.trains.length})</option>
                        {trainStationOptions.map((st) => (
                          <option key={st} value={st}>
                            From {st}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-[#E4DDD0] dark:border-[#2C2722] text-[10px] uppercase tracking-[0.14em] text-[#78716C] dark:text-[#A8A095]">
                          <th className="py-2.5 px-3.5 font-semibold">Train No.</th>
                          <th className="py-2.5 px-3 font-semibold">Train Name</th>
                          <th className="py-2.5 px-3 font-semibold">From Station → To</th>
                          <th className="py-2.5 px-3 font-semibold whitespace-nowrap">Dep → Arr</th>
                          <th className="py-2.5 px-3.5 font-semibold">Days</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EAE2D3] dark:divide-[#26211C]">
                        {filteredTrains.map((tr) => (
                          <tr
                            key={`${tr.trainNumber}-${tr.fromStation}`}
                            className="hover:bg-[#F5EFE3]/60 dark:hover:bg-[#1D1814] transition-colors"
                          >
                            <td className="py-2.5 px-3.5 font-semibold tabular-nums text-[#B53708] dark:text-[#E8A55A] whitespace-nowrap">
                              {tr.trainNumber}
                            </td>
                            <td className="py-2.5 px-3 font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                              {tr.trainName}
                            </td>
                            <td className="py-2.5 px-3 text-[#44403C] dark:text-[#D1C9BE]">
                              <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                                {tr.fromStation}
                              </span>{' '}
                              <span className="text-[#8C8378]">→</span>{' '}
                              <span>{tr.toStation}</span>
                            </td>
                            <td className="py-2.5 px-3 tabular-nums whitespace-nowrap text-[#1C1917] dark:text-[#F4EFE6]">
                              <span className="font-semibold">{tr.departure}</span>
                              <span className="mx-1 text-[#8C8378]">→</span>
                              <span>{tr.arrival}</span>
                            </td>
                            <td className="py-2.5 px-3.5 text-[#57534E] dark:text-[#BDB5AA] whitespace-nowrap">
                              {tr.frequency}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="px-4 py-2 border-t border-[#EAE2D3] dark:border-[#26211C] text-[11px] text-[#78716C] dark:text-[#A8A095]">
                    Typical IRCTC schedule — verify live running status & platform on NTES / IRCTC before boarding.
                  </p>
                </div>
              )}

              {/* Buses by Starting Bus Stand, Via Route & Timings */}
              {activeSchedules.buses.length > 0 && (
                <div className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF7F0] dark:bg-[#15120F] overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF3E6]/90 dark:bg-[#211B15] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <Bus className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                      <div>
                        <h4 className="font-serif text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          Buses by Starting Bus Stand, Via Routes & Timings
                        </h4>
                        <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
                          Direct RTC & shuttle services showing origin stand, intermediate stops, and departure frequency
                        </p>
                      </div>
                    </div>

                    {busStandOptions.length > 1 && (
                      <select
                        aria-label="Filter buses by starting bus stand"
                        value={selectedBusStand}
                        onChange={(e) => setSelectedBusStand(e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FFFDF9] dark:bg-[#191613] text-xs text-[#1C1917] dark:text-[#F4EFE6] focus:outline-2 focus:outline-[#B53708]"
                      >
                        <option value="All">All Starting Bus Stands ({activeSchedules.buses.length})</option>
                        {busStandOptions.map((bs) => (
                          <option key={bs} value={bs}>
                            From {bs}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  <div className="divide-y divide-[#EAE2D3] dark:divide-[#26211C]">
                    {filteredBuses.map((bus, idx) => (
                      <div
                        key={`${bus.startBusStand}-${idx}`}
                        className="p-4 hover:bg-[#F5EFE3]/60 dark:hover:bg-[#1D1814] transition-colors space-y-2"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                          <div>
                            <p className="text-xs sm:text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                              {bus.startBusStand}{' '}
                              <span className="text-[#B53708] dark:text-[#E8A55A] font-normal">→</span>{' '}
                              {bus.endPoint}
                            </p>
                            <p className="text-[11px] font-medium text-[#9A3412] dark:text-[#E8A57E]">
                              {bus.operatorAndType}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold tabular-nums text-[#44403C] dark:text-[#D1C9BE] px-2.5 py-1 rounded-lg bg-[#FFFDF9] dark:bg-[#1E1A16] border border-[#E4DDD0] dark:border-[#312A22] shrink-0 self-start sm:self-center">
                            <Clock className="w-3 h-3 text-[#B53708] dark:text-[#E06A3B]" />
                            <span>{bus.approxDuration}</span>
                          </span>
                        </div>

                        <p className="text-xs text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                          <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            Via Route:
                          </span>{' '}
                          {bus.viaRoute}
                        </p>

                        <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] tabular-nums">
                          <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            Bus Timings:
                          </span>{' '}
                          {bus.timings}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Pilgrim Dormitory & Accommodation (with Check-In & Max Checkout Timings), Annaprasadam, Food, Local Transport & Nearest Places */}
            {activePilgrimGuide && (
              <div className="space-y-6 pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                {/* 1. Temple Dormitory & Pilgrim Accommodation Details */}
                <section className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF7F0] dark:bg-[#15120F] overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF3E6]/90 dark:bg-[#211B15] flex items-center gap-2">
                    <BedDouble className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                    <div>
                      <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Temple Dormitories, Accommodation & Max Checkout Timings
                      </h3>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
                        Official Devasthanam / Trust rooms, free pilgrim dormitories, check-in rules & maximum checkout limits
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-[#EAE2D3] dark:divide-[#26211C] text-xs sm:text-[13px]">
                    <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                      <dt className="sm:col-span-4 font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Dormitories & Guest Houses
                      </dt>
                      <dd className="sm:col-span-8 text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                        {activePilgrimGuide.accommodation.dormitoriesAndGuestHouses}
                      </dd>
                    </div>
                    <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                      <dt className="sm:col-span-4 font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Check-In Timings
                      </dt>
                      <dd className="sm:col-span-8 tabular-nums text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                        {activePilgrimGuide.accommodation.checkInTimings}
                      </dd>
                    </div>
                    <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 bg-[#FFFBF2] dark:bg-[#221B14]">
                      <dt className="sm:col-span-4 font-semibold text-[#9A2E07] dark:text-[#F0B46B]">
                        Max Checkout Timings & Stay Cap
                      </dt>
                      <dd className="sm:col-span-8 tabular-nums font-medium text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                        {activePilgrimGuide.accommodation.maxCheckoutTimings}
                      </dd>
                    </div>
                    <div className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                      <dt className="sm:col-span-4 font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Booking Portal & Tariff
                      </dt>
                      <dd className="sm:col-span-8 tabular-nums text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                        {activePilgrimGuide.accommodation.bookingAndTariff}
                      </dd>
                    </div>
                  </dl>
                </section>

                {/* 2. Temple Annaprasadam & Sattvic Food Guide */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <section className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF7F0] dark:bg-[#15120F] p-4 space-y-2.5">
                    <div className="flex items-center gap-2 pb-2 border-b border-[#EAE2D3] dark:border-[#26211C]">
                      <UtensilsCrossed className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                      <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Temple Annaprasadam (Nithya Annadanam)
                      </h3>
                    </div>
                    <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {activePilgrimGuide.annaprasadam.hallName}
                    </p>
                    <p className="text-xs tabular-nums text-[#9A2E07] dark:text-[#F0B46B] font-medium">
                      Timings: {activePilgrimGuide.annaprasadam.timings}
                    </p>
                    <p className="text-xs text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                      {activePilgrimGuide.annaprasadam.menuAndRules}
                    </p>
                  </section>

                  <section className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF7F0] dark:bg-[#15120F] p-4 space-y-2.5">
                    <div className="flex items-center gap-2 pb-2 border-b border-[#EAE2D3] dark:border-[#26211C]">
                      <UtensilsCrossed className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                      <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Local Sattvic Food & Dining Guide
                      </h3>
                    </div>
                    <p className="text-xs text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Pure Veg & Regional Food:
                      </span>{' '}
                      {activePilgrimGuide.foodGuide.sattvicOptions}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Water & Pilgrim Tips:
                      </span>{' '}
                      {activePilgrimGuide.foodGuide.drinkingWaterAndTips}
                    </p>
                  </section>
                </div>

                {/* 3. Local Last-Mile Transport & Senior Citizen Access */}
                <section className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#15120F] p-4 space-y-2.5">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#EAE2D3] dark:border-[#26211C]">
                    <Car className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                    <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      Local Transport, Last-Mile Shuttles & Senior Accessibility
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    <p className="tabular-nums">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        From Station / Bus Stand:
                      </span>{' '}
                      {activePilgrimGuide.localTransport.fromStationAndBusStand}
                    </p>
                    <p className="tabular-nums">
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Seniors, Ropeways & Footpaths:
                      </span>{' '}
                      {activePilgrimGuide.localTransport.seniorAndFootpathInfo}
                    </p>
                  </div>
                </section>

                {/* 4. Nearest Places to Visit Around This Temple */}
                <section className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                    <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      Nearest Places & Sacred Tirthas to Visit Around {selectedTemple.name}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activePilgrimGuide.nearbyPlaces.map((place) => (
                      <div
                        key={place.name}
                        className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F0] dark:bg-[#15120F] p-3.5 space-y-1"
                      >
                        <p className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          {place.name}
                        </p>
                        <p className="text-[11px] tabular-nums font-medium text-[#9A3412] dark:text-[#E8A57E]">
                          {place.distance} · {place.travelTime}
                        </p>
                        <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                          {place.highlight}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* Darshan, Seva, Dress Code, Season, Prasadam & Stay Tips */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-[#EFE8DC] dark:border-[#2A241E] text-xs sm:text-sm">
              <div className="space-y-2.5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] dark:text-[#A8A095] font-semibold">
                    Sacred Darshan & Seva Traditions
                  </p>
                  <p className="mt-1 text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    {selectedTemple.darshanTraditions}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] dark:text-[#A8A095] font-semibold">
                    Traditional Dress Code
                  </p>
                  <p className="mt-1 text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    {selectedTemple.dressCode}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] dark:text-[#A8A095] font-semibold">
                    Sacred Prasadam
                  </p>
                  <p className="mt-1 text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    {selectedTemple.prasadam}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] dark:text-[#A8A095] font-semibold">
                    Best Season to Visit
                  </p>
                  <p className="mt-1 text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    {selectedTemple.bestSeason}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#78716C] dark:text-[#A8A095] font-semibold">
                    Essential Yatra Tips
                  </p>
                  <p className="mt-1 text-[#44403C] dark:text-[#D1C9BE] leading-relaxed">
                    {selectedTemple.stayAndYatraTips}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
