import { useEffect, useState } from 'react';
import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  Droplets,
  Loader2,
  Moon,
  Snowflake,
  Sun,
  Sunrise,
  Sunset,
  Thermometer,
  Umbrella,
  Wind,
} from 'lucide-react';

export interface TempleWeatherDailyItem {
  dateIso: string;
  conditionText: string;
  conditionType: string;
  iconUri: string | null;
  maxTempC: number;
  minTempC: number;
  rainProbPercent: number | null;
  sunriseIso: string | null;
  sunsetIso: string | null;
}

export interface TempleWeatherData {
  source: 'google-weather' | 'open-meteo';
  timeZone: string;
  current: {
    temperatureC: number;
    feelsLikeC: number;
    conditionText: string;
    conditionType: string;
    iconUri: string | null;
    humidityPercent: number | null;
    windKph: number | null;
    precipitationProbPercent: number | null;
    uvIndex: number | null;
    isDaytime: boolean;
  };
  daily: TempleWeatherDailyItem[];
}

interface TempleWeatherForecastProps {
  templeId: string;
  templeName: string;
  location: { lat: number; lng: number } | null;
  bestSeason: string;
}

// Transient in-memory cache per session to avoid refetching weather when toggling between temples
const sessionWeatherCache: Record<string, TempleWeatherData> = {};

function WeatherGlyph({
  type,
  isDaytime = true,
  className = 'w-5 h-5',
}: {
  type: string;
  isDaytime?: boolean;
  className?: string;
}) {
  const upper = type.toUpperCase();
  if (upper.includes('THUNDER') || upper.includes('STORM')) {
    return <CloudLightning className={`${className} text-[#B45309] dark:text-[#FBBF24]`} />;
  }
  if (upper.includes('SNOW') || upper.includes('SLEET') || upper.includes('HAIL')) {
    return <Snowflake className={`${className} text-[#0284C7] dark:text-[#7DD3FC]`} />;
  }
  if (upper.includes('LIGHT_RAIN') || upper.includes('DRIZZLE')) {
    return <CloudDrizzle className={`${className} text-[#0369A1] dark:text-[#60A5FA]`} />;
  }
  if (upper.includes('RAIN') || upper.includes('SHOWER')) {
    return <CloudRain className={`${className} text-[#0369A1] dark:text-[#60A5FA]`} />;
  }
  if (upper.includes('FOG') || upper.includes('MIST') || upper.includes('HAZE')) {
    return <CloudFog className={`${className} text-[#78716C] dark:text-[#A8A095]`} />;
  }
  if (upper.includes('PARTLY')) {
    return <CloudSun className={`${className} text-[#D97706] dark:text-[#F59E0B]`} />;
  }
  if (upper.includes('CLOUD') || upper.includes('OVERCAST')) {
    return <Cloud className={`${className} text-[#78716C] dark:text-[#A8A095]`} />;
  }
  if (!isDaytime) {
    return <Moon className={`${className} text-[#6366F1] dark:text-[#A5B4FC]`} />;
  }
  return <Sun className={`${className} text-[#D97706] dark:text-[#FBBF24]`} />;
}

function formatDayLabel(dateIso: string, index: number): string {
  if (index === 0) return 'Today';
  const parts = dateIso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return dateIso;
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  }).format(date);
}

function formatClockTime(iso: string | null, timeZone: string): string | null {
  if (!iso) return null;
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return null;
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
      timeZone: timeZone || 'Asia/Kolkata',
    }).format(dt);
  } catch {
    return new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(dt);
  }
}

function getPilgrimageWeatherTip(weather: TempleWeatherData): string {
  const temp = weather.current.temperatureC;
  const rain = Math.max(
    weather.current.precipitationProbPercent ?? 0,
    weather.daily[0]?.rainProbPercent ?? 0
  );
  if (rain >= 45) {
    return 'Rain showers are likely — carry a light umbrella or raincoat and wear non-slip footwear near temple steps.';
  }
  if (temp <= 14) {
    return 'Cool mountain or early-morning climate — pack a warm shawl, sweater, and socks for dawn darshan queues.';
  }
  if (temp >= 34) {
    return 'Warm afternoon temperatures — prefer early morning or Sandhya darshan slots and stay hydrated.';
  }
  return 'Pleasant conditions for temple darshan, pradakshina, and exploring nearby sacred tirthas.';
}

export function TempleWeatherForecast({
  templeId,
  templeName,
  location,
  bestSeason,
}: TempleWeatherForecastProps) {
  const [weather, setWeather] = useState<TempleWeatherData | null>(
    () => sessionWeatherCache[templeId] ?? null
  );
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const lat = location?.lat ?? null;
  const lng = location?.lng ?? null;

  useEffect(() => {
    const cached = sessionWeatherCache[templeId];
    if (cached) {
      setWeather(cached);
      setLoading(false);
      setErrorMsg(null);
      return;
    }

    if (lat == null || lng == null) {
      setWeather(null);
      setLoading(false);
      setErrorMsg(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setErrorMsg(null);

    fetch(`/api/weather?lat=${encodeURIComponent(lat)}&lng=${encodeURIComponent(lng)}`)
      .then(async (resp) => {
        if (resp.status === 429) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          throw new Error('Weather API quota temporarily reached.');
        }
        if (!resp.ok) {
          throw new Error('Unable to load live weather forecast right now.');
        }
        return (await resp.json()) as TempleWeatherData;
      })
      .then((data) => {
        if (cancelled) return;
        sessionWeatherCache[templeId] = data;
        setWeather(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLoading(false);
        setErrorMsg(
          err instanceof Error ? err.message : 'Unable to load live weather forecast right now.'
        );
      });

    return () => {
      cancelled = true;
    };
  }, [templeId, lat, lng]);

  const today = weather?.daily[0] ?? null;
  const sunriseLabel = today ? formatClockTime(today.sunriseIso, weather?.timeZone || 'Asia/Kolkata') : null;
  const sunsetLabel = today ? formatClockTime(today.sunsetIso, weather?.timeZone || 'Asia/Kolkata') : null;

  return (
    <section className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF7F0] dark:bg-[#15120F] overflow-hidden">
      <div className="px-4 py-3 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF3E6]/90 dark:bg-[#211B15] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Thermometer className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
          <div>
            <h3 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Live Temple Weather Forecast — {templeName}
            </h3>
            <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
              Real-time local conditions &amp; 5-day pilgrimage weather outlook
            </p>
          </div>
        </div>
        {weather && (
          <span className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
            {weather.source === 'google-weather'
              ? 'Google Maps Weather'
              : 'Live Meteorological Forecast'}
          </span>
        )}
      </div>

      <div className="p-4 space-y-4">
        {loading && !weather && (
          <div className="flex items-center gap-2 text-xs text-[#6B6257] dark:text-[#A89E91] py-3">
            <Loader2 className="w-4 h-4 animate-spin text-[#B53708] dark:text-[#E06A3B]" />
            <span>Fetching live weather forecast for {templeName}...</span>
          </div>
        )}

        {!loading && !weather && !errorMsg && (
          <p className="text-xs text-[#6B6257] dark:text-[#A89E91]">
            Locating temple coordinates on the map to load live weather conditions. Best Season:{' '}
            <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">{bestSeason}</span>.
          </p>
        )}

        {!loading && errorMsg && !weather && (
          <p className="text-xs text-[#9A3412] dark:text-[#E8A57E]">
            {errorMsg} Best Season to Visit: {bestSeason}.
          </p>
        )}

        {weather && (
          <>
            {/* Current Conditions Row */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#EAE2D3] dark:border-[#26211C]">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#1E1A16] flex items-center justify-center shrink-0">
                  <WeatherGlyph
                    type={weather.current.conditionType}
                    isDaytime={weather.current.isDaytime}
                    className="w-6 h-6"
                  />
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                      {Math.round(weather.current.temperatureC)}°C
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#44403C] dark:text-[#D1C9BE]">
                      {weather.current.conditionText}
                    </span>
                  </div>
                  <p className="text-xs tabular-nums text-[#6B6257] dark:text-[#A89E91]">
                    Feels like {Math.round(weather.current.feelsLikeC)}°C
                    {today ? (
                      <>
                        {' '}
                        · H {Math.round(today.maxTempC)}° / L {Math.round(today.minTempC)}°
                      </>
                    ) : null}
                  </p>
                </div>
              </div>

              {/* Current Metrics (flat editorial text pairs, zero static pills) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-2 text-xs tabular-nums">
                {weather.current.humidityPercent != null && (
                  <div className="flex items-center gap-1.5 text-[#44403C] dark:text-[#D1C9BE]">
                    <Droplets className="w-3.5 h-3.5 text-[#0369A1] dark:text-[#60A5FA] shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                        Humidity
                      </span>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {weather.current.humidityPercent}%
                      </span>
                    </div>
                  </div>
                )}

                {weather.current.windKph != null && (
                  <div className="flex items-center gap-1.5 text-[#44403C] dark:text-[#D1C9BE]">
                    <Wind className="w-3.5 h-3.5 text-[#64748B] dark:text-[#94A3B8] shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                        Wind
                      </span>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {weather.current.windKph} km/h
                      </span>
                    </div>
                  </div>
                )}

                {(weather.current.precipitationProbPercent != null ||
                  today?.rainProbPercent != null) && (
                  <div className="flex items-center gap-1.5 text-[#44403C] dark:text-[#D1C9BE]">
                    <Umbrella className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                        Rain Chance
                      </span>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {weather.current.precipitationProbPercent ?? today?.rainProbPercent ?? 0}%
                      </span>
                    </div>
                  </div>
                )}

                {(sunriseLabel || sunsetLabel) && (
                  <div className="flex items-center gap-1.5 text-[#44403C] dark:text-[#D1C9BE]">
                    <Sunrise className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24] shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                        Surya Timings
                      </span>
                      <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6] whitespace-nowrap">
                        {sunriseLabel ?? '—'}
                        {sunsetLabel ? (
                          <span className="font-normal text-[#78716C] dark:text-[#A8A095]">
                            {' '}
                            / {sunsetLabel}
                          </span>
                        ) : null}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 5-Day Pilgrimage Outlook */}
            {weather.daily.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {weather.daily.map((day, idx) => {
                  const daySunset = formatClockTime(day.sunsetIso, weather.timeZone);
                  return (
                    <div
                      key={day.dateIso}
                      className={`rounded-xl border px-3 py-2.5 space-y-1.5 ${
                        idx === 0
                          ? 'border-[#D4B072] dark:border-[#6B502C] bg-[#FFFBF2] dark:bg-[#221B14]'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#FFFDF9] dark:bg-[#191613]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          {formatDayLabel(day.dateIso, idx)}
                        </span>
                        <WeatherGlyph type={day.conditionType} className="w-4 h-4 shrink-0" />
                      </div>
                      <p className="text-[11px] text-[#57534E] dark:text-[#BDB5AA] truncate">
                        {day.conditionText}
                      </p>
                      <div className="flex items-baseline justify-between gap-1 text-xs tabular-nums">
                        <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          {Math.round(day.maxTempC)}°
                        </span>
                        <span className="text-[#78716C] dark:text-[#A8A095]">
                          {Math.round(day.minTempC)}°
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-1 text-[10px] tabular-nums text-[#78716C] dark:text-[#A8A095]">
                        <span>
                          {day.rainProbPercent != null ? `Rain ${day.rainProbPercent}%` : '—'}
                        </span>
                        {idx === 0 && daySunset ? (
                          <span className="inline-flex items-center gap-0.5">
                            <Sunset className="w-2.5 h-2.5" />
                            <span>{daySunset}</span>
                          </span>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              <span className="font-semibold text-[#9A2E07] dark:text-[#F0B46B]">
                Pilgrimage Weather Tip:
              </span>{' '}
              {getPilgrimageWeatherTip(weather)}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
