import { useMemo, useRef, useState, useEffect } from 'react';
import {
  Compass,
  Loader2,
  LocateFixed,
  MapPin,
  Navigation,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { BIRTH_CITY_PRESETS, type BirthCityPreset } from '../data/indianBirthPlaces';

export interface ProximityOrigin {
  kind: 'gps' | 'city';
  label: string;
  state?: string;
  coords: { lat: number; lng: number } | null;
  /** Used for Routes API / Places resolution when coords are not yet resolved or for display */
  routeOriginQuery: string;
}

const INDIAN_CITIES: BirthCityPreset[] = BIRTH_CITY_PRESETS.filter(
  (c) => c.country === 'India'
);

const QUICK_PROXIMITY_CITY_IDS = [
  'hyderabad',
  'bengaluru',
  'chennai',
  'new-delhi',
  'mumbai',
  'varanasi',
  'kolkata',
  'tirupati',
  'pune',
  'ahmedabad',
  'jaipur',
  'kochi',
];

export const PROXIMITY_RADIUS_PRESETS: Array<{ label: string; km: number | null }> = [
  { label: '50 km', km: 50 },
  { label: '100 km', km: 100 },
  { label: '250 km', km: 250 },
  { label: '500 km', km: 500 },
  { label: '1000 km', km: 1000 },
  { label: 'All India', km: null },
];

interface TeerthayatraProximityBarProps {
  proximityOrigin: ProximityOrigin | null;
  radiusKm: number | null;
  matchedWithinRadiusCount: number;
  computingMatrix: boolean;
  resolvedDistanceCount: number;
  totalTempleCount: number;
  matrixStatusNote: string | null;
  nearbyLoading: boolean;
  nearbyCount: number;
  hasMapsKey: boolean;
  onSelectOrigin: (origin: ProximityOrigin) => void;
  onChangeRadiusKm: (km: number | null) => void;
  onClearOrigin: () => void;
  onRequestNearbyTemples: () => void;
}

export function TeerthayatraProximityBar({
  proximityOrigin,
  radiusKm,
  matchedWithinRadiusCount,
  computingMatrix,
  resolvedDistanceCount,
  totalTempleCount,
  matrixStatusNote,
  nearbyLoading,
  nearbyCount,
  hasMapsKey,
  onSelectOrigin,
  onChangeRadiusKm,
  onClearOrigin,
  onRequestNearbyTemples,
}: TeerthayatraProximityBarProps) {
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [cityQuery, setCityQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const quickCities = useMemo(() => {
    const byId = new Map(INDIAN_CITIES.map((c) => [c.id, c]));
    return QUICK_PROXIMITY_CITY_IDS.map((id) => byId.get(id)).filter(
      (c): c is BirthCityPreset => Boolean(c)
    );
  }, []);

  const filteredCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) return INDIAN_CITIES.slice(0, 18);
    return INDIAN_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        (c.aliases?.some((a) => a.toLowerCase().includes(q)) ?? false)
    ).slice(0, 16);
  }, [cityQuery]);

  const handleUseGps = () => {
    setGpsError(null);
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsError('GPS geolocation is not supported in this browser. Please choose a city below.');
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLoading(false);
        const lat = Number(pos.coords.latitude.toFixed(5));
        const lng = Number(pos.coords.longitude.toFixed(5));
        onSelectOrigin({
          kind: 'gps',
          label: `Your GPS Location (${lat.toFixed(2)}°N, ${lng.toFixed(2)}°E)`,
          coords: { lat, lng },
          routeOriginQuery: `${lat},${lng}`,
        });
      },
      (err) => {
        setGpsLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGpsError('Location access was denied. You can select any Indian city instead.');
        } else if (err.code === err.TIMEOUT) {
          setGpsError('GPS request timed out. Please retry or select your city below.');
        } else {
          setGpsError('Unable to determine GPS position right now. Please select a city below.');
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  };

  const handlePickPresetCity = (city: BirthCityPreset) => {
    setGpsError(null);
    setCityQuery(`${city.name}, ${city.state}`);
    setDropdownOpen(false);
    onSelectOrigin({
      kind: 'city',
      label: `${city.name}, ${city.state}`,
      state: city.state,
      coords: { lat: city.lat, lng: city.lon },
      routeOriginQuery: `${city.name}, ${city.state}, India`,
    });
  };

  const handleCustomCitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = cityQuery.trim();
    if (!trimmed) return;
    setGpsError(null);
    setDropdownOpen(false);

    // Check exact/close match in verified Indian city presets first
    const exactMatch = INDIAN_CITIES.find(
      (c) =>
        c.name.toLowerCase() === trimmed.toLowerCase() ||
        `${c.name}, ${c.state}`.toLowerCase() === trimmed.toLowerCase()
    );
    if (exactMatch) {
      handlePickPresetCity(exactMatch);
      return;
    }

    onSelectOrigin({
      kind: 'city',
      label: trimmed,
      coords: null,
      routeOriginQuery: trimmed.toLowerCase().includes('india')
        ? trimmed
        : `${trimmed}, India`,
    });
  };

  return (
    <div
      ref={containerRef}
      className="rounded-2xl border border-[#D4B072]/80 dark:border-[#6B4F28] bg-gradient-to-br from-[#FFFDF7] to-[#FAF1DF]/90 dark:from-[#211A13] dark:to-[#181410] p-4 sm:p-5 space-y-3.5"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#B53708]/12 dark:bg-[#E06A3B]/20 text-[#B53708] dark:text-[#F0B46B] flex items-center justify-center shrink-0 mt-0.5">
            <Compass className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="font-serif text-sm sm:text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Proximity-Based Temple Search
            </h2>
            <p className="text-xs text-[#6B6257] dark:text-[#A89E91]">
              Sort all {totalTempleCount} sacred temples nearest to your current GPS location or chosen Indian city with live road distance &amp; travel time.
            </p>
          </div>
        </div>

        {proximityOrigin && (
          <button
            type="button"
            onClick={() => {
              setCityQuery('');
              setGpsError(null);
              onClearOrigin();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-[#DFC9A4] dark:border-[#4A3A28] bg-white/90 dark:bg-[#1B1713] text-[#78716C] dark:text-[#BDB5AA] hover:text-[#B53708] dark:hover:text-[#F0B46B] hover:border-[#B53708] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            <span>Reset Sort</span>
          </button>
        )}
      </div>

      {/* Controls Row: GPS Button + Searchable City Input + Nearby 50km Discovery */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2.5">
        <button
          type="button"
          onClick={handleUseGps}
          disabled={gpsLoading}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer shrink-0 disabled:opacity-60 ${
            proximityOrigin?.kind === 'gps'
              ? 'bg-[#1D4ED8] text-white shadow-xs'
              : 'bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708]'
          }`}
        >
          {gpsLoading ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <LocateFixed className="w-3.5 h-3.5" />
          )}
          <span>
            {gpsLoading
              ? 'Detecting GPS...'
              : proximityOrigin?.kind === 'gps'
                ? 'GPS Active · Refresh'
                : 'Use My GPS Location'}
          </span>
        </button>

        {/* Searchable Indian City Combobox */}
        <form
          onSubmit={handleCustomCitySubmit}
          className="relative flex-1 flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={cityQuery}
              onFocus={() => setDropdownOpen(true)}
              onChange={(e) => {
                setCityQuery(e.target.value);
                setDropdownOpen(true);
              }}
              placeholder="Or select / enter any Indian city (Hyderabad, Vijayawada, Pune, Delhi...)"
              aria-label="Select city for proximity temple search"
              className="w-full pl-9 pr-8 py-2.5 rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-white dark:bg-[#141210] text-xs sm:text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-2 focus:outline-[#B53708]"
            />
            {cityQuery && (
              <button
                type="button"
                onClick={() => setCityQuery('')}
                aria-label="Clear city input"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {dropdownOpen && (
              <div
                role="listbox"
                aria-label="Indian cities for proximity sorting"
                className="absolute left-0 right-0 top-full mt-1.5 z-40 max-h-60 overflow-y-auto rounded-xl border border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FFFDF9] dark:bg-[#1B1713] shadow-xl p-1.5 space-y-0.5"
              >
                {filteredCities.length > 0 ? (
                  filteredCities.map((city) => (
                    <button
                      key={city.id}
                      type="button"
                      role="option"
                      aria-selected={proximityOrigin?.label === `${city.name}, ${city.state}`}
                      onClick={() => handlePickPresetCity(city)}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 text-[#1C1917] dark:text-[#F4EFE6] hover:bg-[#F5E8D0] dark:hover:bg-[#2A221A] transition-colors cursor-pointer"
                    >
                      <span className="font-medium truncate">
                        {city.name},{' '}
                        <span className="text-[#6B6257] dark:text-[#A89E91]">
                          {city.state}
                        </span>
                      </span>
                      <MapPin className="w-3 h-3 text-[#B53708] dark:text-[#E8A55A] shrink-0" />
                    </button>
                  ))
                ) : (
                  <p className="px-3 py-2 text-xs text-[#6B6257] dark:text-[#A89E91]">
                    Press <span className="font-semibold">Sort by City</span> to locate “{cityQuery}” on Google Maps.
                  </p>
                )}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={!cityQuery.trim()}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium border border-[#B53708]/60 dark:border-[#E06A3B]/60 bg-[#FAF4E8] dark:bg-[#241D16] text-[#9A2E07] dark:text-[#F0B46B] hover:bg-[#B53708] hover:text-white dark:hover:bg-[#C94414] dark:hover:text-white disabled:opacity-45 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Sort by City</span>
          </button>
        </form>

        {/* Live Nearby 50km Temples Discovery via Places API (New) */}
        {proximityOrigin && hasMapsKey && (
          <button
            type="button"
            onClick={onRequestNearbyTemples}
            disabled={nearbyLoading || !proximityOrigin.coords}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-[#0F766E] text-white hover:bg-[#115E59] disabled:opacity-50 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            {nearbyLoading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Sparkles className="w-3.5 h-3.5" />
            )}
            <span>
              {nearbyLoading
                ? 'Scanning 50 km...'
                : nearbyCount > 0
                  ? `Nearby (${nearbyCount} pinned)`
                  : 'Find Nearby (50 km)'}
            </span>
          </button>
        )}
      </div>

      {/* Quick Major Indian City Selectors */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-medium text-[#78716C] dark:text-[#A8A095] mr-0.5">
          Quick city:
        </span>
        {quickCities.map((city) => {
          const isActive =
            proximityOrigin?.kind === 'city' &&
            proximityOrigin.label === `${city.name}, ${city.state}`;
          return (
            <button
              key={city.id}
              type="button"
              onClick={() => handlePickPresetCity(city)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#B53708] text-white border-[#B53708]'
                  : 'bg-white/90 dark:bg-[#161310] border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#F0B46B]'
              }`}
            >
              {city.name}
            </button>
          );
        })}
      </div>

      {/* Active Proximity Status Strip / Errors */}
      {gpsError && (
        <p className="text-xs text-[#B53708] dark:text-[#F09A73] font-medium">
          {gpsError}
        </p>
      )}

      {/* Active Proximity Radius Slider & Status Strip */}
      {proximityOrigin && (
        <div className="pt-3 border-t border-[#E4DDD0]/80 dark:border-[#2F261D] space-y-3">
          {/* Interactive Range Slider for Search Radius */}
          <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2F261D] bg-white/80 dark:bg-[#15120F] p-3 sm:p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="teerthayatra-radius-slider"
                className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] flex items-center gap-1.5"
              >
                <Compass className="w-3.5 h-3.5 text-[#B53708] dark:text-[#F0B46B]" />
                <span>Proximity Search Radius:</span>
                <span className="text-[#B53708] dark:text-[#F0B46B] tabular-nums">
                  {radiusKm === null ? 'All India (No Limit)' : `Within ${radiusKm.toLocaleString()} km`}
                </span>
              </label>

              <span className="text-[11px] font-medium text-[#57534E] dark:text-[#BDB5AA] tabular-nums">
                {matchedWithinRadiusCount} {matchedWithinRadiusCount === 1 ? 'temple' : 'temples'} in range
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[10px] font-medium text-[#78716C] dark:text-[#A8A095] tabular-nums shrink-0">
                50 km
              </span>
              <input
                id="teerthayatra-radius-slider"
                type="range"
                min={50}
                max={2000}
                step={25}
                value={radiusKm ?? 2000}
                aria-label="Adjust proximity search radius in kilometers"
                onChange={(e) => {
                  const val = Number(e.target.value);
                  onChangeRadiusKm(val >= 2000 ? null : val);
                }}
                className="flex-1 h-2 rounded-lg appearance-none bg-[#E6D6BC] dark:bg-[#332A20] accent-[#B53708] cursor-pointer"
              />
              <span className="text-[10px] font-medium text-[#78716C] dark:text-[#A8A095] shrink-0">
                All India
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PROXIMITY_RADIUS_PRESETS.map((preset) => {
                const isActive = radiusKm === preset.km;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => onChangeRadiusKm(preset.km)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#B53708] text-white border-[#B53708]'
                        : 'bg-[#FAF7F0] dark:bg-[#1B1713] border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D1C9BE] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#F0B46B]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-[#1C1917] dark:text-[#F4EFE6]">
              <MapPin className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" />
              <span>
                Sorting nearest to{' '}
                <strong className="font-semibold text-[#9A2E07] dark:text-[#F0B46B]">
                  {proximityOrigin.label}
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[#6B6257] dark:text-[#A89E91]">
              {computingMatrix ? (
                <span className="inline-flex items-center gap-1.5 text-[#9A3412] dark:text-[#E8A57E] font-medium">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  <span>Calculating live road distances ({resolvedDistanceCount}/{totalTempleCount})...</span>
                </span>
              ) : resolvedDistanceCount > 0 ? (
                <span className="text-[#15803D] dark:text-[#4ADE80] font-medium">
                  ● Live road distances ranked for {resolvedDistanceCount} temples
                </span>
              ) : matrixStatusNote ? (
                <span>{matrixStatusNote}</span>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
