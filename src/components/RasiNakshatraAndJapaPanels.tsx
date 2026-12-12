import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Compass,
  Crosshair,
  Flame,
  Gem,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Square,
  Undo2,
  Vibrate,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  computeDailyBirthAuspiciousGuidance,
  type AuspiciousStrength,
} from '../data/dobAstroNumerologyEngine';
import {
  getLocalizedRasiName,
  RASI_PROFILES,
  type RasiId,
} from '../data/panchangamEngine';
import type { LanguageCode } from '../i18n/translations';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';
import {
  japaTrackerStore,
  type JapaLedgerSnapshot,
} from '../utils/japaTrackerStore';
import {
  playSacredJapaBeadSound,
  triggerJapaHardwareHaptic,
  type JapaHapticIntensity,
  type JapaPulseKind,
} from '../utils/japaHapticAudio';
import { BirthPlaceSelector } from './BirthPlaceSelector';

// ============================================================================
// SHARED SVG GEMSTONE SWATCH (Zero inline styles)
// ============================================================================

function FacetedGemSvg({
  primary,
  secondary,
  className = 'w-14 h-14',
}: {
  primary: string;
  secondary: string;
  className?: string;
}) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={`${className} shrink-0`}>
      <defs>
        <radialGradient id={gradId} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor={secondary} />
          <stop offset="100%" stopColor={primary} />
        </radialGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill={`url(#${gradId})`}
        stroke="rgba(0,0,0,0.16)"
        strokeWidth="1"
      />
      <polygon
        points="24,10 36,20 31,36 17,36 12,20"
        fill="rgba(255,255,255,0.22)"
        stroke="rgba(255,255,255,0.68)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

// ============================================================================
// PANEL A: BIRTH RASI & NAKSHATRA CALCULATOR + BEST-SUIT GEM + DAILY GUIDANCE
// ============================================================================

interface RasiNakshatraFinderPanelProps {
  dob: string;
  birthTime: string;
  cityId: string;
  selectedDate: Date;
  onChangeDob: (v: string) => void;
  onChangeBirthTime: (v: string) => void;
  onChangeCityId: (v: string) => void;
  onApplyRasiToPhalalu: (rasiId: RasiId) => void;
  onOpenGemstonesForRasi: (rasiId: RasiId) => void;
  onStartJapaWithMantra: (mantraText: string, label: string) => void;
  language: LanguageCode;
  speechSnap: SpeechReaderSnapshot;
  readAloudLabel: string;
  stopReadingLabel: string;
}

function getStrengthColorClass(strength: AuspiciousStrength): string {
  switch (strength) {
    case 'Highly Auspicious':
      return 'text-[#15803D] dark:text-[#4ADE80]';
    case 'Auspicious':
      return 'text-[#B53708] dark:text-[#E06A3B]';
    case 'Balanced':
      return 'text-[#44403C] dark:text-[#D6CFC5]';
    case 'Mindful / Caution':
      return 'text-[#9A2E06] dark:text-[#FBBF24]';
  }
}

export function RasiNakshatraFinderPanel({
  dob,
  birthTime,
  cityId,
  selectedDate,
  onChangeDob,
  onChangeBirthTime,
  onChangeCityId,
  onApplyRasiToPhalalu,
  onOpenGemstonesForRasi,
  onStartJapaWithMantra,
  language,
  speechSnap,
  readAloudLabel,
  stopReadingLabel,
}: RasiNakshatraFinderPanelProps) {
  const [useCustomCoords, setUseCustomCoords] = useState(false);
  const [customLatStr, setCustomLatStr] = useState('17.3850');
  const [customLonStr, setCustomLonStr] = useState('78.4867');
  const [customTzStr, setCustomTzStr] = useState('5.5');
  const [customLocLabel, setCustomLocLabel] = useState('');
  const [geoStatus, setGeoStatus] = useState<string | null>(null);

  const effectiveBirthTime = birthTime || '08:30';

  const report = useMemo(() => {
    const parsedLat = Number(customLatStr);
    const parsedLon = Number(customLonStr);
    const parsedTz = Number(customTzStr);
    return computeDailyBirthAuspiciousGuidance({
      birthDate: dob,
      birthTime: effectiveBirthTime,
      cityId,
      useCustomCoords,
      customLat: Number.isFinite(parsedLat) ? parsedLat : undefined,
      customLon: Number.isFinite(parsedLon) ? parsedLon : undefined,
      customTzOffsetHours: Number.isFinite(parsedTz) ? parsedTz : 5.5,
      customLocationName: customLocLabel,
      targetDate: selectedDate,
    });
  }, [
    dob,
    effectiveBirthTime,
    cityId,
    useCustomCoords,
    customLatStr,
    customLonStr,
    customTzStr,
    customLocLabel,
    selectedDate,
  ]);

  const handleDetectGps = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoStatus('Browser GPS is unavailable; enter coordinates or choose an Indian city.');
      return;
    }
    setGeoStatus('Detecting precise GPS coordinates...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        const tzHours = -new Date().getTimezoneOffset() / 60;
        setCustomLatStr(lat.toFixed(4));
        setCustomLonStr(lon.toFixed(4));
        setCustomTzStr(String(tzHours));
        setCustomLocLabel('Current GPS Location');
        setUseCustomCoords(true);
        setGeoStatus(
          `GPS locked: ${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? 'E' : 'W'}`
        );
      },
      () => {
        setGeoStatus('Location permission declined; you can enter exact Lat/Lon or pick any city.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const localizedRasi = getLocalizedRasiName(report.profile.rasi, language);
  const sourceId = `rasi-nakshatra-finder-${report.birthDate}-${report.birthTime}-${report.lat.toFixed(2)}-${language}`;
  const isReading = speechSnap.isActive && speechSnap.sourceId === sourceId;

  const handleToggleRead = () => {
    if (isReading) {
      sacredSpeechReader.stop();
      return;
    }
    const text = [
      `Janma Rasi and Nakshatra Calculation for birth date ${report.birthDate} at ${report.birthTime}, ${report.locationLabel}.`,
      `Your Janma Rasi is ${localizedRasi} (${report.profile.rasi.name}), ruled by ${report.profile.rasi.rulingGraha}.`,
      `Your Janma Nakshatra is ${report.profile.nakshatra.name}, Pada ${report.profile.pada}, ruled by ${report.profile.nakshatra.lord}.`,
      `Your Lagna Ascendant is ${report.lagnaRasi.name}, and Sun Sign is ${report.sunRasi.name}.`,
      `Best-Suit Gemstone: ${report.gemstone.primaryGem} (${report.gemstone.hindiName}) in ${report.gemstone.idealMetal} on ${report.gemstone.wearingFinger}.`,
      `Personalized Daily Auspicious Guidance for ${report.targetDateLabel}: ${report.overallHeadline}.`,
      `Tara Bala: ${report.taraBala.name}. ${report.taraBala.summary}`,
      `Chandra Bala: ${report.chandraBala.summary}`,
      `Best Muhurtas today: Brahma Muhurta ${report.auspiciousWindows.brahmaMuhurta}, Abhijit Muhurta ${report.auspiciousWindows.abhijitMuhurta}, Amrit Kalam ${report.auspiciousWindows.amritKalam}. Avoid Rahu Kalam ${report.auspiciousWindows.rahuKalam}.`,
    ].join('\n\n');

    sacredSpeechReader.readText({
      sourceId,
      title: `${localizedRasi} · ${report.profile.nakshatra.name}`,
      text,
      language,
    });
  };

  return (
    <div className="space-y-8">
      {/* Input Console: Birth Date, Exact Birth Time & Precise Location */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>Precise Janma Rasi, Nakshatra, Best-Suit Gem &amp; Daily Gochar</span>
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Rasi &amp; Nakshatra Calculator with Daily Auspicious Guidance
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              Enter your exact birth date, time, and city (or precise GPS coordinates) to compute your Lahiri sidereal Janma Rasi, Janma Nakshatra &amp; Pada, Lagna, matched Ratna Shastra gemstone, and personalized daily planetary timings.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleRead}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isReading
                ? 'border-[#B53708] bg-[#B53708] text-white'
                : 'border-[#B53708]/50 bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B]/50 dark:bg-[#E06A3B]/15 dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
            }`}
          >
            {isReading ? (
              <Square className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
            <span>{isReading ? stopReadingLabel : readAloudLabel}</span>
          </button>
        </div>

        {/* Inputs Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]">
              Date of Birth
            </span>
            <input
              type="date"
              value={dob}
              min="1900-01-01"
              max="2099-12-31"
              onChange={(e) => {
                if (e.target.value) onChangeDob(e.target.value);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]">
              Exact Birth Time (24-Hour)
            </span>
            <input
              type="time"
              value={effectiveBirthTime}
              onChange={(e) => onChangeBirthTime(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
            />
            <span className="block text-[11px] text-[#78716C] dark:text-[#A8A095]">
              Exact minute improves Moon Pada &amp; Lagna precision
            </span>
          </label>

          <div className="space-y-2">
            <BirthPlaceSelector
              value={cityId}
              onChange={(nextId) => {
                setUseCustomCoords(false);
                setGeoStatus(null);
                onChangeCityId(nextId);
              }}
              label="Birth Place / Timezone (200+ Cities)"
            />
          </div>
        </div>

        {/* Optional Precise GPS / Custom Lat-Lon Row */}
        <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setUseCustomCoords((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {useCustomCoords
                  ? 'Using Exact Coordinates (Click to switch back to City Preset)'
                  : 'Need village-level precision? Enter Exact Latitude / Longitude or GPS'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDetectGps}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] cursor-pointer transition-colors"
            >
              <Crosshair className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              <span>Use Current GPS</span>
            </button>
          </div>

          {useCustomCoords && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Latitude (°N positive)
                </span>
                <input
                  type="number"
                  step="0.0001"
                  min="-89"
                  max="89"
                  value={customLatStr}
                  onChange={(e) => setCustomLatStr(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs tabular-nums text-[#1C1917] dark:text-[#F4EFE6]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Longitude (°E positive)
                </span>
                <input
                  type="number"
                  step="0.0001"
                  min="-180"
                  max="180"
                  value={customLonStr}
                  onChange={(e) => setCustomLonStr(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs tabular-nums text-[#1C1917] dark:text-[#F4EFE6]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  UTC Offset (IST = 5.5)
                </span>
                <input
                  type="number"
                  step="0.25"
                  min="-12"
                  max="14"
                  value={customTzStr}
                  onChange={(e) => setCustomTzStr(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs tabular-nums text-[#1C1917] dark:text-[#F4EFE6]"
                />
              </label>
            </div>
          )}

          {geoStatus && (
            <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">{geoStatus}</p>
          )}
        </div>
      </div>

      {/* Primary Results: Janma Rasi, Janma Nakshatra & Lagna Identity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 cols: Calculated Janma Chart Identity */}
        <article className="lg:col-span-7 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                Calculated Vedic Birth Identity
              </p>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                {report.profile.rasi.symbol} {localizedRasi} · {report.profile.nakshatra.name} (Pada {report.profile.pada})
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onApplyRasiToPhalalu(report.profile.rasi.id)}
              className="px-3.5 py-2 rounded-xl border border-[#B53708]/45 bg-[#B53708]/10 text-xs font-semibold text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer"
            >
              View {report.profile.rasi.name} Phalalu →
            </button>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-5 text-sm">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Janma Rasi (Moon)
              </dt>
              <dd className="mt-1 font-serif text-lg font-semibold text-[#B53708] dark:text-[#E06A3B]">
                {report.profile.rasi.name} ({report.moonDegInRasi})
              </dd>
              <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                Lord: {report.profile.rasi.rulingGraha} · {report.profile.rasi.element}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Janma Nakshatra
              </dt>
              <dd className="mt-1 font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                {report.profile.nakshatra.name}{' '}
                <span className="font-devanagari text-sm font-normal text-[#78716C] dark:text-[#A8A095]">
                  {report.profile.nakshatra.sanskrit}
                </span>
              </dd>
              <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                Pada {report.profile.pada} · Lord: {report.profile.nakshatra.lord}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Lagna (Ascendant)
              </dt>
              <dd className="mt-1 font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                {report.lagnaRasi.symbol} {report.lagnaRasi.name}
              </dd>
              <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                Surya Rasi: {report.sunRasi.name}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Nakshatra Deity
              </dt>
              <dd className="mt-1 font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                {report.profile.nakshatra.deity}
              </dd>
              <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                Rasi Deity: {report.profile.rasi.deity}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Vedic Koota Profile
              </dt>
              <dd className="mt-1 font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                {report.profile.gana} Gana · {report.profile.nadi}
              </dd>
              <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                Yoni: {report.profile.yoni} · Varna: {report.profile.varna}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Namaksharalu
              </dt>
              <dd className="mt-1 font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                {report.profile.rasi.namaksharalu}
              </dd>
              <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                Traditional naming syllables
              </dd>
            </div>
          </dl>

          {/* Natal Navagraha Planetary Positions Table */}
          <div className="pt-5 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Natal Navagraha Placements (Lahiri Sidereal)
            </h4>
            <div className="grid grid-cols-3 gap-2.5 text-xs">
              {report.natalPlanets.map((p) => (
                <div
                  key={p.graha}
                  className="rounded-xl border border-[#E4DDD0]/80 dark:border-[#2C2722] bg-[#F9F6F0]/70 dark:bg-[#141210]/70 px-3 py-2"
                >
                  <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                    {p.graha.split(' ')[0]}{' '}
                    <span className="font-devanagari font-normal text-[#78716C] dark:text-[#A8A095]">
                      {p.sanskrit}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[#57534E] dark:text-[#BDB5AA] truncate">
                    {p.rasi.symbol} {p.rasi.name} · H{p.houseFromLagna}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Right 5 cols: Associated Best-Suit Gem (Ratna Shastra) */}
        <aside className="lg:col-span-5 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-5">
          <div className="flex items-start gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
            <div className="relative flex items-center justify-center shrink-0">
              <FacetedGemSvg
                primary={report.gemstone.swatchPrimary}
                secondary={report.gemstone.swatchSecondary}
                className="w-16 h-16"
              />
              <Gem className="w-5 h-5 text-white/95 absolute pointer-events-none" />
            </div>
            <div className="space-y-1 min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                Best-Suit Gem · {report.profile.rasi.name} Rasi
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                {report.gemstone.primaryGem}
              </h3>
              <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                {report.gemstone.hindiName} ({report.gemstone.sanskritName}) · Graha: {report.gemstone.rulingGraha}
              </p>
            </div>
          </div>

          {report.gemstone.requiresTrialCheck && (
            <div className="rounded-xl border border-[#C94414]/40 bg-[#B53708]/8 dark:bg-[#E06A3B]/12 p-3.5 flex items-start gap-2.5 text-xs text-[#7A2306] dark:text-[#FDE68A]">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#B53708] dark:text-[#FBBF24]" />
              <p className="leading-relaxed">{report.gemstone.cautionNote}</p>
            </div>
          )}

          <dl className="divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] text-xs sm:text-sm">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#78716C] dark:text-[#A8A095]">Recommended Weight</dt>
              <dd className="font-medium text-right text-[#1C1917] dark:text-[#F4EFE6]">
                {report.gemstone.recommendedWeight}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#78716C] dark:text-[#A8A095]">Ideal Metal</dt>
              <dd className="font-medium text-right text-[#1C1917] dark:text-[#F4EFE6]">
                {report.gemstone.idealMetal}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#78716C] dark:text-[#A8A095]">Wearing Finger</dt>
              <dd className="font-medium text-right text-[#1C1917] dark:text-[#F4EFE6]">
                {report.gemstone.wearingFinger}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#78716C] dark:text-[#A8A095]">Auspicious Day</dt>
              <dd className="font-medium text-right text-[#1C1917] dark:text-[#F4EFE6]">
                {report.gemstone.auspiciousDayAndTime}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-[#78716C] dark:text-[#A8A095]">Natural Substitutes</dt>
              <dd className="font-medium text-right text-[#1C1917] dark:text-[#F4EFE6]">
                {report.gemstone.uparatnaSubstitutes.join(', ')}
              </dd>
            </div>
          </dl>

          <div className="rounded-xl bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] p-3.5 space-y-1">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Energization Mantra (108 Times)
            </p>
            <p className="font-devanagari text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
              {report.gemstone.mantraSanskrit}
            </p>
            <p className="text-xs italic text-[#57534E] dark:text-[#BDB5AA]">
              {report.gemstone.energizationMantra}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenGemstonesForRasi(report.profile.rasi.id)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#B53708] hover:bg-[#962D06] text-white text-xs font-semibold transition-colors cursor-pointer text-center"
            >
              Full Gemstone &amp; Certification Guide
            </button>
            <button
              type="button"
              onClick={() =>
                onStartJapaWithMantra(
                  report.gemstone.energizationMantra,
                  `${report.profile.rasi.name} Gem Mantra (${report.gemstone.rulingGraha})`
                )
              }
              className="px-3.5 py-2.5 rounded-xl border border-[#B53708]/50 text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708]/10 text-xs font-semibold transition-colors cursor-pointer"
            >
              Chant 108× →
            </button>
          </div>
        </aside>
      </div>

      {/* Personalized Daily Auspicious Guidance Based on Live Planetary Positions */}
      <article className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Daily Planetary Guidance · {report.targetDateLabel}</span>
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {report.overallHeadline}
            </h3>
            <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
              Computed from your Janma Nakshatra ({report.profile.nakshatra.name}) vs today’s Moon in {report.transitMoonNakshatra} ({report.chandraBala.transitMoonRasi.name}) · {report.auspiciousWindows.tithi}
            </p>
          </div>
          <span
            className={`text-sm font-semibold whitespace-nowrap ${getStrengthColorClass(report.overallStrength)}`}
          >
            Daily Rating: {report.overallStrength}
          </span>
        </div>

        {/* 3 Planetary Strength Cards: Tara Bala, Chandra Bala, Guru & Shani */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/75 dark:bg-[#141210]/75 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Tara Bala (Star Strength)
              </span>
              <span className={`text-xs font-semibold ${getStrengthColorClass(report.taraBala.strength)}`}>
                {report.taraBala.strength}
              </span>
            </div>
            <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {report.taraBala.name}{' '}
              <span className="font-devanagari text-sm font-normal text-[#78716C] dark:text-[#A8A095]">
                {report.taraBala.sanskrit}
              </span>
            </p>
            <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA]">
              {report.taraBala.summary}
            </p>
          </div>

          <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/75 dark:bg-[#141210]/75 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Chandra Bala (Moon Transit)
              </span>
              <span className={`text-xs font-semibold ${getStrengthColorClass(report.chandraBala.strength)}`}>
                House {report.chandraBala.transitHouse}
              </span>
            </div>
            <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Moon in {report.chandraBala.transitMoonRasi.name}
              {report.chandraBala.isChandrashtama ? ' · Chandrashtama' : ''}
            </p>
            <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA]">
              {report.chandraBala.summary}
            </p>
          </div>

          <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/75 dark:bg-[#141210]/75 p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Guru &amp; Shani Live Gochar
              </span>
              <span className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B]">
                Major Transits
              </span>
            </div>
            <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Guru: House {report.jupiterTransitHouse} ({report.jupiterTransitSign.name})
            </p>
            <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Shani: House {report.saturnTransitHouse} ({report.saturnTransitSign.name})
            </p>
            <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
              Favorable Direction: {report.auspiciousDirection}
            </p>
          </div>
        </div>

        {/* Auspicious Timings Strip */}
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-5 border-t border-[#E4DDD0] dark:border-[#2C2722] text-xs">
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#15803D] dark:text-[#4ADE80] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>Brahma Muhurta</span>
            </dt>
            <dd className="mt-1 font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
              {report.auspiciousWindows.brahmaMuhurta}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#15803D] dark:text-[#4ADE80]">
              Abhijit Muhurta
            </dt>
            <dd className="mt-1 font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
              {report.auspiciousWindows.abhijitMuhurta}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#15803D] dark:text-[#4ADE80]">
              Amrit Kalam
            </dt>
            <dd className="mt-1 font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
              {report.auspiciousWindows.amritKalam}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#9A2E06] dark:text-[#FBBF24]">
              Rahu Kalam (Avoid)
            </dt>
            <dd className="mt-1 font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
              {report.auspiciousWindows.rahuKalam}
            </dd>
          </div>
          <div>
            <dt className="font-semibold uppercase tracking-wider text-[#9A2E06] dark:text-[#FBBF24]">
              Yamaganda (Avoid)
            </dt>
            <dd className="mt-1 font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
              {report.auspiciousWindows.yamaganda}
            </dd>
          </div>
        </dl>

        {/* What to Do & Mindful Cautions + Direct Japa Mala Link */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-[#E4DDD0] dark:border-[#2C2722] text-sm">
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#15803D] dark:text-[#4ADE80]">
              Auspicious Actions Recommended Today
            </h4>
            <ul className="space-y-2 text-[#1C1917] dark:text-[#F4EFE6]">
              {report.bestActivitiesToday.map((item) => (
                <li key={item} className="leading-relaxed">
                  · {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#9A2E06] dark:text-[#FBBF24]">
              Mindful Cautions &amp; Daily Sankalpa
            </h4>
            <ul className="space-y-2 text-[#44403C] dark:text-[#D6CFC5]">
              {report.mindfulCautionsToday.map((item) => (
                <li key={item} className="leading-relaxed">
                  · {item}
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={() =>
                  onStartJapaWithMantra(
                    report.dailySankalpaMantra,
                    `${report.profile.rasi.name} Rasi Mantra (${report.profile.rasi.deity})`
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B53708] hover:bg-[#962D06] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Start 108 Japa Mala for {report.profile.rasi.name} Mantra →</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

// ============================================================================
// PANEL B: SACRED 108-BEAD JAPA MALA COUNTER
// ============================================================================

interface SacredMantraPreset {
  id: string;
  label: string;
  deity: string;
  sanskrit: string;
  transliteration: string;
  meaning: string;
}

const SACRED_JAPA_MANTRAS: SacredMantraPreset[] = [
  {
    id: 'om-namah-shivaya',
    label: 'Panchakshara Shiva Mantra',
    deity: 'Lord Shiva',
    sanskrit: 'ॐ नमः शिवाय',
    transliteration: 'Om Namah Shivaya',
    meaning: 'I bow with devotion to the auspicious, serene Supreme Consciousness.',
  },
  {
    id: 'om-namo-narayanaya',
    label: 'Ashtakshara Narayana Mantra',
    deity: 'Lord Maha Vishnu',
    sanskrit: 'ॐ नमो नारायणाय',
    transliteration: 'Om Namo Narayanaya',
    meaning: 'Salutations to Lord Narayana, the eternal refuge of all beings.',
  },
  {
    id: 'om-namo-venkatesaya',
    label: 'Tirumala Venkateswara Mantra',
    deity: 'Sri Venkateswara Swamy',
    sanskrit: 'ॐ नमो वेङ्कटेशाय',
    transliteration: 'Om Namo Venkatesaya',
    meaning: 'Salutations to the Lord of Venkatadri who removes sorrow and grants grace.',
  },
  {
    id: 'gayatri-mantra',
    label: 'Vedic Gayatri Mantra',
    deity: 'Savitur / Maa Gayatri',
    sanskrit: 'ॐ भूर्भुवः स्वः तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि धियो यो नः प्रचोदयात्',
    transliteration: 'Om Bhur Bhuvah Svah, Tat Savitur Varenyam, Bhargo Devasya Dhimahi, Dhiyo Yo Nah Prachodayat',
    meaning: 'We meditate upon the radiant divine light; may it illuminate our intellect.',
  },
  {
    id: 'mahamrityunjaya',
    label: 'Mahamrityunjaya Mantra',
    deity: 'Lord Tryambaka Shiva',
    sanskrit: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात्',
    transliteration: 'Om Tryambakam Yajamahe Sugandhim Pushtivardhanam, Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat',
    meaning: 'Sacred Vedic prayer for healing, vitality, longevity, and fearless inner liberation.',
  },
  {
    id: 'ganesha-mantra',
    label: 'Sri Maha Ganapati Mantra',
    deity: 'Lord Ganesha',
    sanskrit: 'ॐ गं गणपतये नमः',
    transliteration: 'Om Gam Ganapataye Namaha',
    meaning: 'Salutations to Lord Ganesha, remover of obstacles and lord of wisdom.',
  },
  {
    id: 'vasudeva-mantra',
    label: 'Dwadashakshara Vasudeva Mantra',
    deity: 'Sri Krishna',
    sanskrit: 'ॐ नमो भगवते वासुदेवाय',
    transliteration: 'Om Namo Bhagavate Vasudevaya',
    meaning: 'I surrender to the indwelling Supreme Lord Sri Krishna, who pervades all.',
  },
  {
    id: 'hanuman-mantra',
    label: 'Sri Hanuman Mantra',
    deity: 'Lord Hanuman',
    sanskrit: 'ॐ श्री हनुमते नमः',
    transliteration: 'Om Sri Hanumate Namaha',
    meaning: 'Salutations to Anjaneya for courage, strength, devotion, and protection.',
  },
  {
    id: 'durga-mantra',
    label: 'Maa Durga Shakti Mantra',
    deity: 'Goddess Durga',
    sanskrit: 'ॐ दुं दुर्गायै नमः',
    transliteration: 'Om Dum Durgayei Namaha',
    meaning: 'Salutations to the Divine Mother Durga who protects and dispels fear.',
  },
  {
    id: 'rama-taraka',
    label: 'Sri Rama Taraka Mantra',
    deity: 'Lord Sri Rama',
    sanskrit: 'श्री राम जय राम जय जय राम',
    transliteration: 'Sri Rama Jaya Rama Jaya Jaya Rama',
    meaning: 'Victory to the compassionate, righteous Lord Sri Rama.',
  },
];

type MalaMaterialId = 'rudraksha' | 'tulsi' | 'kamalgatta' | 'sphatik';

const MALA_MATERIALS: Array<{
  id: MalaMaterialId;
  label: string;
  activeFill: string;
  activeStroke: string;
  idleFill: string;
  idleStroke: string;
  meruFill: string;
}> = [
  {
    id: 'rudraksha',
    label: 'Rudraksha',
    activeFill: '#B53708',
    activeStroke: '#7A2306',
    idleFill: '#D6C4B0',
    idleStroke: '#A68A6D',
    meruFill: '#D97706',
  },
  {
    id: 'tulsi',
    label: 'Tulsi Wood',
    activeFill: '#C26D1F',
    activeStroke: '#8A4810',
    idleFill: '#E9DFCA',
    idleStroke: '#C1B08F',
    meruFill: '#B53708',
  },
  {
    id: 'kamalgatta',
    label: 'Kamalgatta',
    activeFill: '#5B3A29',
    activeStroke: '#2E1B11',
    idleFill: '#C7BCB4',
    idleStroke: '#8E7D73',
    meruFill: '#B53708',
  },
  {
    id: 'sphatik',
    label: 'Sphatik Crystal',
    activeFill: '#0284C7',
    activeStroke: '#0369A1',
    idleFill: '#E2E8F0',
    idleStroke: '#94A3B8',
    meruFill: '#D97706',
  },
];

const LOCAL_JAPA_HAPTIC_KEY = 'onlydevotional9_japa_haptic_v1';
const LOCAL_JAPA_INTENSITY_KEY = 'onlydevotional9_japa_haptic_intensity_v1';
const SOUNDWAVE_RAY_ANGLES = Array.from({ length: 16 }, (_, idx) => idx * 22.5);
const LOTUS_WAVE_PETAL_ANGLES = Array.from({ length: 8 }, (_, idx) => idx * 45);
const MALA_RING_CIRCUMFERENCE = 2 * Math.PI * 132;

interface JapaMalaCounterPanelProps {
  selectedRasiId: RasiId;
  initialCustomMantra?: { text: string; label: string } | null;
  language: LanguageCode;
  speechSnap: SpeechReaderSnapshot;
  readAloudLabel: string;
  stopReadingLabel: string;
}

export function JapaMalaCounterPanel({
  selectedRasiId,
  initialCustomMantra,
  language,
  speechSnap,
  readAloudLabel,
  stopReadingLabel,
}: JapaMalaCounterPanelProps) {
  const rasiProfile = useMemo(
    () => RASI_PROFILES.find((r) => r.id === selectedRasiId) || RASI_PROFILES[0],
    [selectedRasiId]
  );

  const [mantraId, setMantraId] = useState<string>(() =>
    initialCustomMantra ? 'custom' : 'om-namah-shivaya'
  );
  const [customMantraText, setCustomMantraText] = useState<string>(
    () => initialCustomMantra?.text || rasiProfile.mantra
  );
  const [customMantraLabel, setCustomMantraLabel] = useState<string>(
    () => initialCustomMantra?.label || `${rasiProfile.name} Personal Mantra`
  );
  const [materialId, setMaterialId] = useState<MalaMaterialId>('rudraksha');
  const [targetBeads, setTargetBeads] = useState<number>(108);
  const [currentBeads, setCurrentBeads] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [hapticEnabled, setHapticEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_JAPA_HAPTIC_KEY);
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [hapticIntensity, setHapticIntensity] = useState<JapaHapticIntensity>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_JAPA_INTENSITY_KEY);
      if (saved === 'gentle' || saved === 'balanced' || saved === 'deep') {
        return saved;
      }
      return 'balanced';
    } catch {
      return 'balanced';
    }
  });
  const [medallionPressed, setMedallionPressed] = useState<boolean>(false);
  const [justCompletedBanner, setJustCompletedBanner] = useState<string | null>(null);
  const [ledger, setLedger] = useState<JapaLedgerSnapshot>(() =>
    japaTrackerStore.getSnapshot()
  );

  // Tactile audio-visual ripple & haptic simulation state
  const [beadRipples, setBeadRipples] = useState<
    Array<{ id: number; x: number; y: number; kind: JapaPulseKind }>
  >([]);
  const [medallionRipples, setMedallionRipples] = useState<
    Array<{ id: number; x: number; y: number; kind: JapaPulseKind }>
  >([]);
  const [outerHaloRipples, setOuterHaloRipples] = useState<
    Array<{ id: number; kind: JapaPulseKind }>
  >([]);
  const [soundwavePulses, setSoundwavePulses] = useState<
    Array<{ id: number; kind: JapaPulseKind }>
  >([]);
  const [floatingSparks, setFloatingSparks] = useState<
    Array<{ id: number; xPct: number; yPct: number; label: string; kind: JapaPulseKind }>
  >([]);
  const [lotusWaves, setLotusWaves] = useState<Array<{ id: number }>>([]);
  const [primaryBtnRipples, setPrimaryBtnRipples] = useState<
    Array<{ id: number; x: number; y: number; kind: JapaPulseKind }>
  >([]);
  const [hapticPulse, setHapticPulse] = useState<{
    id: number;
    kind: JapaPulseKind;
  } | null>(null);

  const countBtnRef = useRef<HTMLButtonElement>(null);
  const rippleIdCounterRef = useRef<number>(0);
  const cleanupTimersRef = useRef<number[]>([]);

  // Cleanup any active ripple timers on unmount
  useEffect(() => {
    return () => {
      cleanupTimersRef.current.forEach((timerId) => window.clearTimeout(timerId));
      cleanupTimersRef.current = [];
    };
  }, []);

  // Persist haptic preferences
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_JAPA_HAPTIC_KEY, String(hapticEnabled));
      localStorage.setItem(LOCAL_JAPA_INTENSITY_KEY, hapticIntensity);
    } catch {
      // ignore storage errors
    }
  }, [hapticEnabled, hapticIntensity]);

  // Sync if user clicked "Start 108 Japa" from Rasi & Nakshatra panel
  useEffect(() => {
    if (initialCustomMantra) {
      setMantraId('custom');
      setCustomMantraText(initialCustomMantra.text);
      setCustomMantraLabel(initialCustomMantra.label);
      setCurrentBeads(0);
      setJustCompletedBanner(null);
    }
  }, [initialCustomMantra]);

  // Subscribe to unified cross-app Japa streak & completion history store
  useEffect(() => {
    return japaTrackerStore.subscribe((next) => setLedger(next));
  }, []);

  const activeMantra = useMemo(() => {
    if (mantraId === 'rasi-matched') {
      return {
        label: `${rasiProfile.name} Rasi Mantra`,
        deity: rasiProfile.deity,
        sanskrit: rasiProfile.mantra,
        transliteration: rasiProfile.mantra,
        meaning: `Sacred Vedic mantra aligned with ${rasiProfile.name} Rasi and ruling Graha ${rasiProfile.rulingGraha}.`,
      };
    }
    if (mantraId === 'custom') {
      return {
        label: customMantraLabel || 'Custom Sankalpa Mantra',
        deity: 'Personal Ishta Devata',
        sanskrit: customMantraText || 'Om Namah Shivaya',
        transliteration: customMantraText || 'Om Namah Shivaya',
        meaning: 'Your personal chosen mantra for focused Japa Mala meditation.',
      };
    }
    return (
      SACRED_JAPA_MANTRAS.find((m) => m.id === mantraId) || SACRED_JAPA_MANTRAS[0]
    );
  }, [mantraId, rasiProfile, customMantraLabel, customMantraText]);

  const material = useMemo(
    () => MALA_MATERIALS.find((m) => m.id === materialId) || MALA_MATERIALS[0],
    [materialId]
  );

  // Precompute 108 bead coordinates on a 320x320 SVG ring
  const malaBeadCoords = useMemo(() => {
    const cx = 160;
    const cy = 160;
    const radius = 132;
    const beads: Array<{ index: number; x: number; y: number }> = [];
    for (let i = 0; i < 108; i++) {
      // Start just clockwise of top Meru bead (-90deg), leave tiny gap for Meru
      const angleDeg = -86 + (i / 108) * 352;
      const rad = (angleDeg * Math.PI) / 180;
      beads.push({
        index: i + 1,
        x: cx + radius * Math.cos(rad),
        y: cy + radius * Math.sin(rad),
      });
    }
    return beads;
  }, []);

  const beadsOnCurrentMala = currentBeads === 0 ? 0 : ((currentBeads - 1) % 108) + 1;
  const completedMalasInTarget = Math.floor(currentBeads / 108);

  const scheduleCleanup = useCallback((fn: () => void, delayMs: number) => {
    const timerId = window.setTimeout(() => {
      cleanupTimersRef.current = cleanupTimersRef.current.filter((t) => t !== timerId);
      fn();
    }, delayMs);
    cleanupTimersRef.current.push(timerId);
  }, []);

  const handleCountBead = useCallback(
    (options?: {
      medallionPoint?: { x: number; y: number };
      tappedBeadPoint?: { x: number; y: number };
      primaryBtnPoint?: { x: number; y: number };
    }) => {
      setJustCompletedBanner(null);
      const nextBead = currentBeads + 1;
      const reached108Mala = nextBead % 108 === 0;
      const reachedQuarter = nextBead % 27 === 0;
      const reachedTarget = nextBead === targetBeads;
      const pulseKind: JapaPulseKind =
        reached108Mala || reachedTarget
          ? 'complete'
          : reachedQuarter
          ? 'milestone'
          : 'bead';

      // Compute exact SVG coordinate of the newly counted bead
      const nextMalaIndex = ((nextBead - 1) % 108) + 1;
      const nextBeadCoord = malaBeadCoords[nextMalaIndex - 1];
      const baseId = ++rippleIdCounterRef.current;

      if (soundEnabled) {
        playSacredJapaBeadSound({
          kind: pulseKind,
          material: materialId,
          withTactileThump: hapticEnabled,
          intensity: hapticIntensity,
          beadIndexOnMala: nextMalaIndex,
        });
      }
      if (hapticEnabled) {
        triggerJapaHardwareHaptic(pulseKind, hapticIntensity);
      }

      // Trigger visual tactile haptic compression / rebound simulation
      if (hapticEnabled) {
        setHapticPulse({ id: baseId, kind: pulseKind });
      }

      // 1. Spawn concentric expanding ripples on the SVG bead ring
      const newSvgRipples: Array<{ id: number; x: number; y: number; kind: JapaPulseKind }> = [];
      if (nextBeadCoord) {
        newSvgRipples.push({
          id: baseId * 10 + 1,
          x: nextBeadCoord.x,
          y: nextBeadCoord.y,
          kind: pulseKind,
        });
      }
      if (
        options?.tappedBeadPoint &&
        (!nextBeadCoord ||
          Math.hypot(
            options.tappedBeadPoint.x - nextBeadCoord.x,
            options.tappedBeadPoint.y - nextBeadCoord.y
          ) > 4)
      ) {
        newSvgRipples.push({
          id: baseId * 10 + 2,
          x: options.tappedBeadPoint.x,
          y: options.tappedBeadPoint.y,
          kind: 'bead',
        });
      }
      if (pulseKind === 'complete') {
        // Radiant golden ripple at the top Meru (Guru) bead on 108 / Sankalpa completion
        newSvgRipples.push({
          id: baseId * 10 + 3,
          x: 160,
          y: 25,
          kind: 'complete',
        });
      }

      if (newSvgRipples.length > 0) {
        const addedIds = new Set(newSvgRipples.map((r) => r.id));
        setBeadRipples((prev) => [...prev.slice(-6), ...newSvgRipples]);
        scheduleCleanup(() => {
          setBeadRipples((prev) => prev.filter((r) => !addedIds.has(r.id)));
        }, 1140);
      }

      // 2. Spawn soft expanding ripple inside the central medallion from tap coordinates (or center)
      const medPt = options?.medallionPoint ?? { x: 100, y: 100 };
      const medRippleId = baseId * 10 + 4;
      setMedallionRipples((prev) => [
        ...prev.slice(-5),
        { id: medRippleId, x: medPt.x, y: medPt.y, kind: pulseKind },
      ]);
      scheduleCleanup(() => {
        setMedallionRipples((prev) => prev.filter((r) => r.id !== medRippleId));
      }, 1050);

      // 3. Spawn serene outer halo wave around the 108-bead ring
      const haloId = baseId * 10 + 5;
      setOuterHaloRipples((prev) => [
        ...prev.slice(-3),
        { id: haloId, kind: pulseKind },
      ]);
      scheduleCleanup(() => {
        setOuterHaloRipples((prev) => prev.filter((r) => r.id !== haloId));
      }, 950);

      // 4. Spawn radial 16-ray audio-visual soundwave pulse around the central medallion
      const waveId = baseId * 10 + 7;
      setSoundwavePulses((prev) => [...prev.slice(-2), { id: waveId, kind: pulseKind }]);
      scheduleCleanup(() => {
        setSoundwavePulses((prev) => prev.filter((w) => w.id !== waveId));
      }, 720);

      // 5. Spawn rising sacred micro-spark (+1 / 27 ॐ / 54 ॐ / 81 ॐ / 108 ॐ)
      const sparkId = baseId * 10 + 8;
      const sparkLabel =
        pulseKind === 'complete'
          ? `${nextMalaIndex} · ॐ`
          : pulseKind === 'milestone'
          ? `${nextMalaIndex} · ॐ`
          : '+1';
      const xPct = nextBeadCoord ? (nextBeadCoord.x / 320) * 100 : 50;
      const yPct = nextBeadCoord ? (nextBeadCoord.y / 320) * 100 : 50;
      setFloatingSparks((prev) => [
        ...prev.slice(-4),
        { id: sparkId, xPct, yPct, label: sparkLabel, kind: pulseKind },
      ]);
      scheduleCleanup(() => {
        setFloatingSparks((prev) => prev.filter((s) => s.id !== sparkId));
      }, 820);

      // 6. Spawn 8-petal golden lotus bloom wave on full 108 / Sankalpa completion
      if (pulseKind === 'complete') {
        const lotusId = baseId * 10 + 9;
        setLotusWaves((prev) => [...prev.slice(-1), { id: lotusId }]);
        scheduleCleanup(() => {
          setLotusWaves((prev) => prev.filter((l) => l.id !== lotusId));
        }, 1200);
      }

      // 7. Optional soft ripple inside the primary count button when clicked directly
      if (options?.primaryBtnPoint) {
        const btnRippleId = baseId * 10 + 6;
        const pt = options.primaryBtnPoint;
        setPrimaryBtnRipples((prev) => [
          ...prev.slice(-4),
          { id: btnRippleId, x: pt.x, y: pt.y, kind: pulseKind },
        ]);
        scheduleCleanup(() => {
          setPrimaryBtnRipples((prev) => prev.filter((r) => r.id !== btnRippleId));
        }, 850);
      }

      japaTrackerStore.recordBead({
        mantraLabel: activeMantra.label,
        deity: activeMantra.deity,
        source: 'japa-mala',
        reached108Mala,
        reachedTarget,
        sessionBeads: nextBead,
      });

      if (reachedTarget) {
        setJustCompletedBanner(
          `Sankalpa Complete! ${nextBead} chants of "${activeMantra.transliteration}" offered with devotion.`
        );
      } else if (reached108Mala) {
        setJustCompletedBanner(
          `1 Full Mala (108 beads) complete! Turn the mala gently without crossing the Meru bead to continue.`
        );
      }

      setCurrentBeads(nextBead);
    },
    [
      currentBeads,
      targetBeads,
      soundEnabled,
      hapticEnabled,
      hapticIntensity,
      materialId,
      activeMantra,
      malaBeadCoords,
      scheduleCleanup,
    ]
  );

  // Spacebar chanting shortcut (ignores inputs, textareas, selects, and focused buttons)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.tagName === 'BUTTON' ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      handleCountBead();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCountBead]);

  const handleMedallionClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const hasCoords = e.clientX !== 0 || e.clientY !== 0;
    const x = hasCoords
      ? Math.max(12, Math.min(188, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 200))
      : 100;
    const y = hasCoords
      ? Math.max(12, Math.min(188, ((e.clientY - rect.top) / Math.max(1, rect.height)) * 200))
      : 100;
    handleCountBead({ medallionPoint: { x, y } });
  };

  const handlePrimaryButtonClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const hasCoords = e.clientX !== 0 || e.clientY !== 0;
    const x = hasCoords
      ? Math.max(8, Math.min(192, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 200))
      : 100;
    const y = hasCoords
      ? Math.max(6, Math.min(54, ((e.clientY - rect.top) / Math.max(1, rect.height)) * 60))
      : 30;
    handleCountBead({ primaryBtnPoint: { x, y } });
  };

  const handleUndo = () => {
    if (currentBeads <= 0) return;
    if (hapticEnabled) {
      triggerJapaHardwareHaptic('bead', hapticIntensity);
    }
    setCurrentBeads((c) => Math.max(0, c - 1));
    setJustCompletedBanner(null);
  };

  const handleResetRound = () => {
    setCurrentBeads(0);
    setJustCompletedBanner(null);
    setBeadRipples([]);
    setMedallionRipples([]);
    setOuterHaloRipples([]);
    setSoundwavePulses([]);
    setFloatingSparks([]);
    setLotusWaves([]);
  };

  const sourceId = `japa-mantra-read-${mantraId}`;
  const isReading = speechSnap.isActive && speechSnap.sourceId === sourceId;

  const handleListenMantra = () => {
    if (isReading) {
      sacredSpeechReader.stop();
      return;
    }

    const rawSanskrit = (activeMantra.sanskrit || '').trim();
    const hasDevanagari = /[\u0900-\u097F]/.test(rawSanskrit);
    const mantraLine = (hasDevanagari ? rawSanskrit : activeMantra.transliteration)
      .replace(/[।॥]+$/g, '')
      .trim();

    sacredSpeechReader.readText({
      sourceId,
      title: activeMantra.label,
      text: hasDevanagari
        ? `${mantraLine} ॥\n${mantraLine} ॥\n${mantraLine} ॥`
        : `${mantraLine}.\n${mantraLine}.\n${mantraLine}.`,
      language: hasDevanagari ? 'sa' : language,
      recitationStyle: 'sanskrit-chant',
    });
  };

  const progressPct = Math.min(100, Math.round((currentBeads / Math.max(1, targetBeads)) * 100));

  const medallionHapticClass =
    hapticEnabled && hapticPulse
      ? hapticPulse.kind === 'complete'
        ? 'japa-haptic-complete'
        : hapticPulse.kind === 'milestone'
        ? 'japa-haptic-milestone'
        : 'japa-haptic-tap'
      : '';

  return (
    <div className="space-y-8">
      {/* Main Interactive Japa Mala Sanctuary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Interactive 108-Bead Circular Mala & Count Control */}
        <section className="lg:col-span-7 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 flex flex-col items-center space-y-6">
          <div className="w-full flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
                Sacred 108-Bead Japa Mala Sanctuary
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                {activeMantra.label}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = !hapticEnabled;
                  setHapticEnabled(next);
                  if (next) {
                    triggerJapaHardwareHaptic('bead', hapticIntensity);
                  }
                }}
                aria-pressed={hapticEnabled}
                aria-label={hapticEnabled ? 'Disable haptic feedback' : 'Enable haptic feedback'}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                  hapticEnabled
                    ? 'border-[#C9A679] dark:border-[#785C3A] bg-[#F5ECE0] dark:bg-[#2A231C] text-[#8A3210] dark:text-[#ECC28E]'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#78716C] dark:text-[#A8A095]'
                } hover:border-[#C9A679]`}
              >
                <span
                  key={hapticEnabled && hapticPulse ? `hbadge-${hapticPulse.id}` : 'hbadge-idle'}
                  className={`inline-flex ${
                    hapticEnabled && hapticPulse ? 'japa-haptic-badge-ping' : ''
                  }`}
                >
                  <Vibrate
                    className={`w-3.5 h-3.5 ${
                      hapticEnabled ? 'text-[#8A3210] dark:text-[#ECC28E]' : ''
                    }`}
                  />
                </span>
                <span>{hapticEnabled ? 'Haptic On' : 'Haptic Off'}</span>
              </button>

              {hapticEnabled && (
                <button
                  type="button"
                  onClick={() => {
                    const order: JapaHapticIntensity[] = ['gentle', 'balanced', 'deep'];
                    const next =
                      order[(order.indexOf(hapticIntensity) + 1) % order.length];
                    setHapticIntensity(next);
                    triggerJapaHardwareHaptic('bead', next);
                    if (soundEnabled) {
                      playSacredJapaBeadSound({
                        kind: 'bead',
                        material: materialId,
                        withTactileThump: true,
                        intensity: next,
                        beadIndexOnMala: Math.max(1, beadsOnCurrentMala),
                      });
                    }
                  }}
                  aria-label={`Tactile haptic intensity: ${hapticIntensity}. Click to cycle.`}
                  className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-[11px] font-medium text-[#57534E] dark:text-[#BDB5AA] hover:border-[#C9A679] cursor-pointer capitalize"
                >
                  <span>Pulse: {hapticIntensity}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSoundEnabled((s) => !s)}
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? 'Mute bead chime' : 'Enable bead chime'}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] cursor-pointer"
              >
                {soundEnabled ? (
                  <Volume2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                ) : (
                  <VolumeX className="w-3.5 h-3.5" />
                )}
                <span>{soundEnabled ? 'Chime On' : 'Muted'}</span>
              </button>

              <button
                type="button"
                onClick={handleListenMantra}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  isReading
                    ? 'border-[#B53708] bg-[#B53708] text-white'
                    : 'border-[#B53708]/50 bg-[#B53708]/10 text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
                }`}
              >
                {isReading ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
                <span>{isReading ? stopReadingLabel : readAloudLabel}</span>
              </button>
            </div>
          </div>

          {/* Active Mantra Calligraphy Display */}
          <div className="w-full rounded-xl bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] px-5 py-4 text-center space-y-1">
            <p className="font-devanagari text-xl sm:text-2xl font-semibold text-[#B53708] dark:text-[#E06A3B] leading-relaxed">
              {activeMantra.sanskrit}
            </p>
            <p className="text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
              {activeMantra.transliteration}
            </p>
            <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
              {activeMantra.deity} · {activeMantra.meaning}
            </p>
          </div>

          {/* 108-Bead Circular Interactive Mala Ring */}
          <div className="relative flex items-center justify-center w-full max-w-[344px] aspect-square select-none">
            <div
              className={`w-full h-full ${
                hapticEnabled && hapticPulse
                  ? hapticPulse.id % 2 === 0
                    ? 'japa-ring-haptic-a'
                    : 'japa-ring-haptic-b'
                  : ''
              }`}
            >
              <svg
                viewBox="0 0 320 320"
                className="w-full h-full overflow-visible"
                role="img"
                aria-label={`108-bead Japa Mala ring, ${beadsOnCurrentMala} of 108 beads counted on current mala. Tap any bead or the center medallion to count.`}
              >
                {/* Serene expanding outer halo waves on bead tap */}
                {outerHaloRipples.map((halo) => (
                  <circle
                    key={halo.id}
                    cx="160"
                    cy="160"
                    r="132"
                    fill="none"
                    stroke={halo.kind === 'complete' ? material.meruFill : material.activeFill}
                    strokeWidth={halo.kind === 'complete' ? '2.4' : halo.kind === 'milestone' ? '1.8' : '1.2'}
                    className="japa-outer-halo-ripple pointer-events-none"
                  />
                ))}

                {/* Subtle thread circle connecting all 108 beads */}
                <circle
                  cx="160"
                  cy="160"
                  r="132"
                  fill="none"
                  stroke="#D6CFC5"
                  strokeWidth="1.2"
                  className="dark:stroke-[#38312A]"
                />

                {/* Luminous progress trail arc tracing counted beads along the Mala thread */}
                {beadsOnCurrentMala > 0 && (
                  <circle
                    cx="160"
                    cy="160"
                    r="132"
                    fill="none"
                    stroke={material.activeFill}
                    strokeOpacity="0.45"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeDasharray={MALA_RING_CIRCUMFERENCE}
                    strokeDashoffset={
                      MALA_RING_CIRCUMFERENCE * (1 - beadsOnCurrentMala / 108)
                    }
                    transform="rotate(-86 160 160)"
                    className="pointer-events-none transition-[stroke-dashoffset] duration-200 ease-out"
                  />
                )}

                {/* 16-Ray Radial Acoustic Soundwave Resonance Ring around the Central Medallion */}
                {soundwavePulses.map((wave) => {
                  const rayColor =
                    wave.kind === 'complete' ? material.meruFill : material.activeFill;
                  const rayLen =
                    wave.kind === 'complete' ? 16 : wave.kind === 'milestone' ? 12 : 8.5;
                  return (
                    <g key={wave.id} className="pointer-events-none">
                      {SOUNDWAVE_RAY_ANGLES.map((deg) => (
                        <line
                          key={deg}
                          x1="160"
                          y1={160 - 94}
                          x2="160"
                          y2={160 - 94 - rayLen}
                          stroke={rayColor}
                          strokeWidth={wave.kind === 'complete' ? '2.1' : '1.4'}
                          strokeLinecap="round"
                          transform={`rotate(${deg} 160 160)`}
                          className="japa-soundwave-ray"
                        />
                      ))}
                    </g>
                  );
                })}

                {/* 8-Petal Golden Lotus Bloom Wave on 108 / Sankalpa Completion */}
                {lotusWaves.map((lw) => (
                  <g
                    key={lw.id}
                    className="japa-lotus-bloom-wave pointer-events-none"
                  >
                    {LOTUS_WAVE_PETAL_ANGLES.map((deg) => (
                      <ellipse
                        key={deg}
                        cx="160"
                        cy="84"
                        rx="12"
                        ry="30"
                        fill={material.meruFill}
                        fillOpacity="0.16"
                        stroke={material.meruFill}
                        strokeOpacity="0.55"
                        strokeWidth="1.2"
                        transform={`rotate(${deg} 160 160)`}
                      />
                    ))}
                  </g>
                ))}

                {/* Top Meru (Guru) Bead & Tassel */}
                <g
                  onClick={() =>
                    handleCountBead({ tappedBeadPoint: { x: 160, y: 25 } })
                  }
                  className="cursor-pointer"
                >
                  <line
                    x1="160"
                    y1="10"
                    x2="160"
                    y2="24"
                    stroke={material.meruFill}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="160"
                    cy="25"
                    r="12"
                    fill="transparent"
                  />
                  <circle
                    cx="160"
                    cy="25"
                    r="7.5"
                    fill={material.meruFill}
                    stroke="#7A2306"
                    strokeWidth="1.4"
                  />
                </g>

                {/* Concentric Triple-Wave SVG Ripples emanating from completed beads */}
                {beadRipples.map((ripple) => {
                  const rippleStroke =
                    ripple.kind === 'complete' ? material.meruFill : material.activeFill;
                  return (
                    <g key={ripple.id} className="pointer-events-none">
                      <circle
                        cx={ripple.x}
                        cy={ripple.y}
                        r={ripple.kind === 'complete' ? 6.5 : ripple.kind === 'milestone' ? 5.2 : 4.2}
                        fill={rippleStroke}
                        fillOpacity={ripple.kind === 'complete' ? 0.24 : 0.16}
                        stroke={rippleStroke}
                        strokeWidth={ripple.kind === 'complete' ? 1.8 : 1.25}
                        className="japa-svg-ripple"
                      />
                      <circle
                        cx={ripple.x}
                        cy={ripple.y}
                        r={ripple.kind === 'complete' ? 7.4 : ripple.kind === 'milestone' ? 5.8 : 4.6}
                        fill="none"
                        stroke={ripple.kind === 'bead' ? rippleStroke : material.meruFill}
                        strokeOpacity={ripple.kind === 'bead' ? 0.55 : 0.78}
                        strokeWidth={ripple.kind === 'complete' ? 1.6 : 1.05}
                        className="japa-svg-ripple-secondary"
                      />
                      {(ripple.kind === 'milestone' || ripple.kind === 'complete') && (
                        <circle
                          cx={ripple.x}
                          cy={ripple.y}
                          r={ripple.kind === 'complete' ? 8.2 : 6.4}
                          fill="none"
                          stroke={material.meruFill}
                          strokeOpacity="0.6"
                          strokeWidth={ripple.kind === 'complete' ? 1.4 : 1}
                          className="japa-svg-ripple-tertiary"
                        />
                      )}
                    </g>
                  );
                })}

                {/* 108 Individual Tappable Beads with Domino Adjacent-Bead Tactile Nudge */}
                {malaBeadCoords.map((b) => {
                  const isCounted = b.index <= beadsOnCurrentMala;
                  const isCurrent = b.index === beadsOnCurrentMala;
                  const isAdjacent =
                    currentBeads > 0 &&
                    (b.index === beadsOnCurrentMala - 1 ||
                      b.index === beadsOnCurrentMala + 1);
                  const isQuarterMarker =
                    b.index === 27 || b.index === 54 || b.index === 81 || b.index === 108;
                  return (
                    <g
                      key={b.index}
                      onClick={() =>
                        handleCountBead({ tappedBeadPoint: { x: b.x, y: b.y } })
                      }
                      className="cursor-pointer"
                    >
                      {/* Generous invisible hit area for effortless finger/cursor bead tapping */}
                      <circle cx={b.x} cy={b.y} r="7.2" fill="transparent" />

                      {/* Soft luminous halo behind the current active bead */}
                      {isCurrent && (
                        <circle
                          cx={b.x}
                          cy={b.y}
                          r="8.4"
                          fill={material.activeFill}
                          fillOpacity="0.22"
                          className="pointer-events-none"
                        />
                      )}

                      <circle
                        key={
                          isCurrent
                            ? `bead-${b.index}-${currentBeads}`
                            : isAdjacent
                            ? `adj-${b.index}-${currentBeads}`
                            : `bead-${b.index}`
                        }
                        cx={b.x}
                        cy={b.y}
                        r={isCurrent ? 4.9 : isQuarterMarker ? 3.8 : 2.9}
                        fill={isCounted ? material.activeFill : material.idleFill}
                        stroke={isCounted ? material.activeStroke : material.idleStroke}
                        strokeWidth={isCurrent ? 1.6 : 0.7}
                        className={
                          isCurrent && currentBeads > 0
                            ? 'japa-bead-pop transition-colors duration-200'
                            : isAdjacent
                            ? 'japa-adjacent-nudge transition-colors duration-200'
                            : 'transition-colors duration-200'
                        }
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Floating Tactile Micro-Sparks (+1 / 27 ॐ / 54 ॐ / 81 ॐ / 108 ॐ) */}
            {floatingSparks.map((spark) => (
              <span
                key={spark.id}
                aria-hidden="true"
                style={{ left: `${spark.xPct}%`, top: `${spark.yPct}%` }}
                className={`pointer-events-none absolute z-20 font-serif font-semibold whitespace-nowrap japa-count-float ${
                  spark.kind === 'complete'
                    ? 'text-sm text-[#B45309] dark:text-[#FBBF24]'
                    : spark.kind === 'milestone'
                    ? 'text-xs text-[#9A3412] dark:text-[#FDBA74]'
                    : 'text-[11px] text-[#8A3210] dark:text-[#E8BE8B]'
                }`}
              >
                {spark.label}
              </span>
            ))}

            {/* Central Tactile Tap-to-Count Medallion with Localized Ripple Waves & Haptic Rebound */}
            <button
              ref={countBtnRef}
              type="button"
              onPointerDown={() => setMedallionPressed(true)}
              onPointerUp={() => setMedallionPressed(false)}
              onPointerLeave={() => setMedallionPressed(false)}
              onPointerCancel={() => setMedallionPressed(false)}
              onClick={handleMedallionClick}
              aria-label={`Count mantra bead. Currently ${currentBeads} of ${targetBeads} beads counted.`}
              className="absolute w-44 h-44 sm:w-48 sm:h-48 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B53708]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#1B1815]"
            >
              {/* Tactile Haptic Compression / Rebound Surface */}
              <div
                key={hapticEnabled && hapticPulse ? `med-${hapticPulse.id}` : 'med-idle'}
                className={`w-full h-full rounded-full border-2 border-[#C9A679] dark:border-[#6A5640] bg-[#FBF9F5] dark:bg-[#141210] hover:border-[#B53708] shadow-sm flex flex-col items-center justify-center text-center p-4 transition-transform duration-100 ${
                  medallionPressed ? 'scale-[0.955]' : ''
                } ${medallionHapticClass}`}
              >
                <span className="relative z-10 text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                  Tap Bead or Space
                </span>
                <span className="relative z-10 mt-1 font-serif text-5xl font-semibold tabular-nums text-[#B53708] dark:text-[#E06A3B] leading-none">
                  {currentBeads}
                </span>
                <span className="relative z-10 mt-1.5 text-xs font-medium tabular-nums text-[#57534E] dark:text-[#BDB5AA]">
                  of {targetBeads} · {progressPct}%
                </span>
                <span className="relative z-10 mt-2 text-[11px] font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Count Bead (+1)
                </span>
              </div>

              {/* Continuous Non-Interrupting Soft Ripple Wave Overlay */}
              <svg
                viewBox="0 0 200 200"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full rounded-full overflow-hidden"
              >
                {medallionRipples.map((r) => {
                  const isSpecial = r.kind === 'milestone' || r.kind === 'complete';
                  const waveColor =
                    r.kind === 'complete' ? material.meruFill : material.activeFill;
                  return (
                    <g key={r.id}>
                      <circle
                        cx={r.x}
                        cy={r.y}
                        r={isSpecial ? 22 : 18}
                        fill={waveColor}
                        fillOpacity={r.kind === 'complete' ? 0.22 : 0.14}
                        stroke={waveColor}
                        strokeOpacity={r.kind === 'complete' ? 0.65 : 0.42}
                        strokeWidth={isSpecial ? 2.2 : 1.4}
                        className={
                          isSpecial
                            ? 'japa-medallion-ripple-milestone'
                            : 'japa-medallion-ripple'
                        }
                      />
                      {isSpecial && (
                        <circle
                          cx={r.x}
                          cy={r.y}
                          r={14}
                          fill="none"
                          stroke={material.meruFill}
                          strokeOpacity="0.55"
                          strokeWidth="1.6"
                          className="japa-svg-ripple-secondary"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </button>
          </div>

          {justCompletedBanner && (
            <div className="w-full rounded-xl border border-[#15803D]/35 bg-[#15803D]/10 dark:bg-[#15803D]/15 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#14532D] dark:text-[#BBF7D0]">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#15803D] dark:text-[#4ADE80]" />
              <p className="font-medium leading-relaxed">{justCompletedBanner}</p>
            </div>
          )}

          {/* Action Bar: Primary Count, Undo, Reset */}
          <div className="w-full flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handlePrimaryButtonClick}
              className="relative overflow-hidden px-6 py-3 rounded-xl bg-[#B53708] hover:bg-[#962D06] active:scale-[0.98] text-white text-sm font-semibold transition-all cursor-pointer min-w-[205px]"
            >
              <svg
                viewBox="0 0 200 60"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                {primaryBtnRipples.map((r) => (
                  <circle
                    key={r.id}
                    cx={r.x}
                    cy={r.y}
                    r="16"
                    fill="#FDE68A"
                    fillOpacity="0.34"
                    className="japa-medallion-ripple"
                  />
                ))}
              </svg>
              <span className="relative z-10">Chant &amp; Count Bead (+1)</span>
            </button>

            <button
              type="button"
              onClick={handleUndo}
              disabled={currentBeads === 0}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] disabled:opacity-40 cursor-pointer"
            >
              <Undo2 className="w-3.5 h-3.5" />
              <span>Undo</span>
            </button>

            <button
              type="button"
              onClick={handleResetRound}
              disabled={currentBeads === 0}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] disabled:opacity-40 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Round</span>
            </button>
          </div>
        </section>

        {/* Right 5 Cols: Mantra Selector, Mala Style, Sankalpa Target & Persistent Ledger */}
        <aside className="lg:col-span-5 space-y-6">
          {/* Configuration Card */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 space-y-5">
            <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] pb-3 border-b border-[#E4DDD0] dark:border-[#2C2722]">
              Mala &amp; Mantra Configuration
            </h3>

            {/* Choose Mantra */}
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]">
                Select Sacred Mantra
              </span>
              <select
                value={mantraId}
                onChange={(e) => {
                  setMantraId(e.target.value);
                  setJustCompletedBanner(null);
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
              >
                <option value="rasi-matched">
                  My Rasi Mantra — {rasiProfile.name} ({rasiProfile.deity})
                </option>
                {SACRED_JAPA_MANTRAS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label} — {m.transliteration}
                  </option>
                ))}
                <option value="custom">Custom Personal Mantra</option>
              </select>
            </label>

            {mantraId === 'custom' && (
              <div className="space-y-2.5">
                <input
                  type="text"
                  value={customMantraText}
                  onChange={(e) => setCustomMantraText(e.target.value)}
                  placeholder="Enter your sacred mantra..."
                  className="w-full px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6]"
                />
              </div>
            )}

            {/* Sankalpa Bead Target */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]">
                Sankalpa Count Target
              </span>
              <div className="grid grid-cols-5 gap-1.5">
                {[27, 54, 108, 216, 1008].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTargetBeads(t)}
                    className={`py-2 rounded-lg border text-xs font-semibold tabular-nums cursor-pointer transition-colors ${
                      targetBeads === t
                        ? 'border-[#B53708] bg-[#B53708] text-white'
                        : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Sacred Mala Bead Material */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]">
                Mala Bead Tradition
              </span>
              <div className="grid grid-cols-2 gap-2">
                {MALA_MATERIALS.map((mat) => (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => setMaterialId(mat.id)}
                    className={`px-3 py-2 rounded-xl border text-xs font-medium text-left cursor-pointer transition-colors ${
                      materialId === mat.id
                        ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B] font-semibold'
                        : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]/60'
                    }`}
                  >
                    {mat.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Persistent Sadhana & Lifetime Japa Ledger */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4DDD0] dark:border-[#2C2722]">
              <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Sadhana Japa Ledger
              </h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#B53708]/10 text-[#B53708] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B] text-[11px] font-semibold tabular-nums">
                <Flame className="w-3 h-3" />
                <span>
                  {ledger.currentStreak}d Streak · Best {ledger.bestStreak}d
                </span>
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Today’s Chants
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#B53708] dark:text-[#E06A3B]">
                  {ledger.todayBeads}
                </dd>
                <dd className="text-[11px] text-[#57534E] dark:text-[#BDB5AA] tabular-nums">
                  {ledger.todayMalas} full malas (108×)
                </dd>
              </div>

              <div className="rounded-xl bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] p-3.5">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Lifetime Total
                </dt>
                <dd className="mt-1 font-serif text-2xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                  {ledger.lifetimeBeads}
                </dd>
                <dd className="text-[11px] text-[#57534E] dark:text-[#BDB5AA] tabular-nums">
                  {ledger.lifetimeMalas} completed malas
                </dd>
              </div>
            </dl>

            <div className="text-xs text-[#57534E] dark:text-[#BDB5AA] flex items-center justify-between border-t border-[#E4DDD0] dark:border-[#2C2722] pt-3">
              <span>Current Session Malas:</span>
              <strong className="tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                {completedMalasInTarget} completed · Bead {beadsOnCurrentMala}/108
              </strong>
            </div>

            {ledger.sessions.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                  Recent Completed Rounds
                </p>
                <ul className="divide-y divide-[#E4DDD0]/60 dark:divide-[#2C2722] text-xs">
                  {ledger.sessions.slice(0, 5).map((s) => (
                    <li
                      key={s.id}
                      className="py-2 flex items-center justify-between gap-2"
                    >
                      <span className="text-[#1C1917] dark:text-[#F4EFE6] truncate font-medium">
                        {s.mantraLabel}
                      </span>
                      <span className="tabular-nums text-[#78716C] dark:text-[#A8A095] shrink-0">
                        {s.beads} beads · {s.completedAt}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722] flex items-start gap-2 text-[11px] text-[#78716C] dark:text-[#A8A095] leading-relaxed">
              <ShieldCheck className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0 mt-0.5" />
              <span>
                Traditional Japa Vidhi: Hold the mala in the right hand, roll beads with the thumb over the middle finger, and reverse direction upon reaching the top Meru bead.
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
