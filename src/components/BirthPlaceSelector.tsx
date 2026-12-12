import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, MapPin, Search, X } from 'lucide-react';
import {
  BIRTH_CITY_PRESETS,
  findBirthCityById,
  formatCoordinatesSummary,
  type BirthCityPreset,
} from '../data/indianBirthPlaces';

interface BirthPlaceSelectorProps {
  value: string;
  onChange: (cityId: string) => void;
  label?: string;
  showCoordinates?: boolean;
}

export function BirthPlaceSelector({
  value,
  onChange,
  label = 'Birth Place / Timezone',
  showCoordinates = true,
}: BirthPlaceSelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedCity = useMemo(() => findBirthCityById(value), [value]);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    } else {
      setQuery('');
    }
  }, [open]);

  const groupedMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? BIRTH_CITY_PRESETS.filter((city) => {
          if (city.name.toLowerCase().includes(q)) return true;
          if (city.state.toLowerCase().includes(q)) return true;
          if (city.country.toLowerCase().includes(q)) return true;
          if (city.tzShort.toLowerCase().includes(q)) return true;
          if (city.aliases?.some((a) => a.toLowerCase().includes(q))) return true;
          return false;
        })
      : BIRTH_CITY_PRESETS;

    const groups: Array<{ state: string; cities: BirthCityPreset[] }> = [];
    const map = new Map<string, BirthCityPreset[]>();
    for (const city of filtered) {
      let arr = map.get(city.state);
      if (!arr) {
        arr = [];
        map.set(city.state, arr);
        groups.push({ state: city.state, cities: arr });
      }
      arr.push(city);
    }
    return { groups, totalCount: filtered.length };
  }, [query]);

  const handleSelect = (cityId: string) => {
    onChange(cityId);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative space-y-1.5">
      <span className="block text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]">
        {label}
      </span>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]/70 dark:hover:border-[#E06A3B]/70 focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B] flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
      >
        <span className="truncate font-medium">
          {selectedCity.name}, {selectedCity.country === 'India' ? selectedCity.state : selectedCity.country}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#78716C] dark:text-[#A8A095] shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {showCoordinates && (
        <p className="text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums flex items-center gap-1">
          <MapPin className="w-3 h-3 shrink-0 text-[#B53708] dark:text-[#E06A3B]" />
          <span className="truncate">{formatCoordinatesSummary(selectedCity)}</span>
        </p>
      )}

      {open && (
        <div
          role="listbox"
          aria-label="Search and select birth city"
          className="absolute left-0 right-0 z-40 mt-1 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] shadow-xl overflow-hidden"
        >
          {/* Sticky Search Input */}
          <div className="p-2.5 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/80 dark:bg-[#141210]/80">
            <div className="relative flex items-center">
              <Search className="w-3.5 h-3.5 text-[#78716C] dark:text-[#A8A095] absolute left-3 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const first = groupedMatches.groups[0]?.cities[0];
                    if (first) {
                      e.preventDefault();
                      handleSelect(first.id);
                    }
                  }
                }}
                placeholder="Search 180+ Indian & global cities or states..."
                className="w-full pl-8 pr-7 py-2 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] dark:placeholder:text-[#A8A095] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear city search"
                  className="absolute right-2 p-0.5 text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <p className="mt-1.5 px-1 text-[10px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
              {groupedMatches.totalCount} verified locations (All 28 Indian States, UTs & Global)
            </p>
          </div>

          {/* Scrollable State-Grouped Results */}
          <div className="max-h-72 overflow-y-auto divide-y divide-[#E4DDD0]/50 dark:divide-[#2C2722]/70">
            {groupedMatches.groups.length === 0 ? (
              <div className="px-4 py-6 text-center text-xs text-[#78716C] dark:text-[#A8A095]">
                No matching birth place found. Try a nearby district city or state name.
              </div>
            ) : (
              groupedMatches.groups.map((group) => (
                <div key={group.state} className="py-1.5">
                  <div className="px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095] bg-[#F9F6F0]/60 dark:bg-[#141210]/60">
                    {group.state}
                  </div>
                  <div className="py-0.5">
                    {group.cities.map((city) => {
                      const active = city.id === selectedCity.id;
                      return (
                        <button
                          key={city.id}
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => handleSelect(city.id)}
                          className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#B53708]/10 dark:bg-[#E06A3B]/15 text-[#B53708] dark:text-[#E06A3B] font-semibold'
                              : 'text-[#1C1917] dark:text-[#F4EFE6] hover:bg-[#F9F6F0] dark:hover:bg-[#24201C]'
                          }`}
                        >
                          <span className="truncate">{city.name}</span>
                          <span className="text-[10px] text-[#78716C] dark:text-[#A8A095] tabular-nums shrink-0">
                            {city.lat.toFixed(1)}°{city.lat >= 0 ? 'N' : 'S'}, {Math.abs(city.lon).toFixed(1)}°{city.lon >= 0 ? 'E' : 'W'} · {city.tzShort}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
