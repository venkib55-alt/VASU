import { useId, useMemo } from 'react';
import {
  AlertTriangle,
  Compass,
  Gem,
  Hash,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import {
  computeDobFutureReport,
  computeNumerologyReport,
  GEMSTONE_AUTHENTICITY_CHECKLIST,
  RASI_GEMSTONE_GUIDES,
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
import { BirthPlaceSelector } from './BirthPlaceSelector';

interface GemstoneSwatchSvgProps {
  primary: string;
  secondary: string;
  className?: string;
  faceted?: boolean;
}

function GemstoneSwatchSvg({
  primary,
  secondary,
  className = 'w-9 h-9',
  faceted = false,
}: GemstoneSwatchSvgProps) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={`${className} shrink-0`}
    >
      <defs>
        <radialGradient id={gradId} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor={secondary} />
          <stop offset="100%" stopColor={primary} />
        </radialGradient>
      </defs>
      {faceted ? (
        <>
          <rect
            x="2"
            y="2"
            width="36"
            height="36"
            rx="10"
            fill={`url(#${gradId})`}
            stroke="rgba(0,0,0,0.16)"
            strokeWidth="1"
          />
          <polygon
            points="20,9 30,17 26,30 14,30 10,17"
            fill="rgba(255,255,255,0.2)"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.2"
          />
        </>
      ) : (
        <circle
          cx="20"
          cy="20"
          r="18"
          fill={`url(#${gradId})`}
          stroke="rgba(0,0,0,0.16)"
          strokeWidth="1.5"
        />
      )}
    </svg>
  );
}

interface SharedBirthState {
  dob: string;
  birthTime: string;
  cityId: string;
  fullName: string;
  onChangeDob: (v: string) => void;
  onChangeBirthTime: (v: string) => void;
  onChangeCityId: (v: string) => void;
  onChangeFullName: (v: string) => void;
}

interface DobFutureGuidancePanelProps extends SharedBirthState {
  language: LanguageCode;
  speechSnap: SpeechReaderSnapshot;
  readAloudLabel: string;
  stopReadingLabel: string;
  onOpenGemstonesForRasi: (rasiId: RasiId) => void;
  onOpenNumerology: () => void;
}

export function DobFutureGuidancePanel({
  dob,
  birthTime,
  cityId,
  fullName,
  onChangeDob,
  onChangeBirthTime,
  onChangeCityId,
  onChangeFullName,
  language,
  speechSnap,
  readAloudLabel,
  stopReadingLabel,
  onOpenGemstonesForRasi,
  onOpenNumerology,
}: DobFutureGuidancePanelProps) {
  const report = useMemo(
    () =>
      computeDobFutureReport({
        dob,
        birthTime,
        cityId,
        fullName,
      }),
    [dob, birthTime, cityId, fullName]
  );

  const sourceId = `dob-future-read-${report.dob}-${report.birthTime}-${language}`;
  const isReading = speechSnap.isActive && speechSnap.sourceId === sourceId;

  const handleToggleRead = () => {
    if (isReading) {
      sacredSpeechReader.stop();
      return;
    }
    const rasiLabel = getLocalizedRasiName(report.profile.rasi, language);
    const text = [
      `Date of Birth Future Guidance for ${report.profile.name}.`,
      `Janma Rasi: ${rasiLabel}. Janma Nakshatra: ${report.profile.nakshatra.name}, Pada ${report.profile.pada}.`,
      `Active Period: ${report.currentMahadasha.lord} Mahadasha (${report.currentMahadasha.startYear} to ${report.currentMahadasha.endYear}), ${report.currentAntardashaLord} Antardasha.`,
      report.outlookSummary,
      `Career and Growth: ${report.careerSuggestion}`,
      `Finance: ${report.financeSuggestion}`,
      `Relationships: ${report.relationshipSuggestion}`,
      `Health and Routine: ${report.healthSuggestion}`,
      `Spiritual Guidance: ${report.spiritualPractice}`,
      `Best-Suit Gemstone for ${report.profile.rasi.name} Rasi: ${report.gemstone.primaryGem} (${report.gemstone.hindiName}).`,
    ].join('\n\n');

    sacredSpeechReader.readText({
      sourceId,
      title: `DOB Guidance · ${rasiLabel}`,
      text,
      language,
    });
  };

  return (
    <div className="space-y-8">
      {/* Birth Details Input Console */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B] flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5" />
              <span>Lahiri Sidereal Jyotisha · Vimshottari Mahadasha & Gochar</span>
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Date of Birth Future Predictions & Life Suggestions
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              Enter your date of birth (and optional birth time & city for Lagna accuracy) to calculate your authentic Janma Rasi, Nakshatra, active Vimshottari Mahadasha cycle, live Jupiter–Saturn transits, and practical 12–24 month suggestions.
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
              Birth Time (Optional for Lagna)
            </span>
            <input
              type="time"
              value={birthTime}
              onChange={(e) => onChangeBirthTime(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
            />
          </label>

          <BirthPlaceSelector
            value={cityId}
            onChange={onChangeCityId}
            label="Birth Place / Timezone"
          />

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#44403C] dark:text-[#D6CFC5]">
              Full Name (Optional)
            </span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => onChangeFullName(e.target.value)}
              placeholder="e.g. Venkatesh Sharma"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] dark:placeholder:text-[#A8A095] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
            />
          </label>
        </div>

        {/* Computed Birth Chart Identity Strip (Hairline-divided definition list) */}
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-[#E4DDD0] dark:border-[#2C2722] pt-5 gap-y-5 gap-x-6">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Janma Rasi (Moon Sign)
            </dt>
            <dd className="mt-1 font-serif text-lg font-semibold text-[#B53708] dark:text-[#E06A3B]">
              {report.profile.rasi.symbol} {getLocalizedRasiName(report.profile.rasi, language)}
            </dd>
            <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
              {report.profile.rasi.name} · Lord: {report.profile.rasi.rulingGraha}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Janma Nakshatra
            </dt>
            <dd className="mt-1 font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {report.profile.nakshatra.name}
            </dd>
            <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
              Pada {report.profile.pada} · Lord: {report.profile.nakshatra.lord}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              {report.birthTimeProvided ? 'Lagna (Ascendant)' : 'Surya Rasi (Sun Sign)'}
            </dt>
            <dd className="mt-1 font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {report.birthTimeProvided
                ? `${report.lagnaRasi.symbol} ${report.lagnaRasi.name}`
                : `${report.sunRasi.symbol} ${report.sunRasi.name}`}
            </dd>
            <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
              {report.birthTimeProvided
                ? `Sun in ${report.sunRasi.name}`
                : 'Add birth time for Lagna'}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Active Mahadasha
            </dt>
            <dd className="mt-1 font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {report.currentMahadasha.lord}
            </dd>
            <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA] tabular-nums">
              {report.currentMahadasha.startYear}–{report.currentMahadasha.endYear} · Bhukti: {report.currentAntardashaLord}
            </dd>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Birth Samvatsara & Tithi
            </dt>
            <dd className="mt-1 font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {report.birthSamvatsara}
            </dd>
            <dd className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
              {report.birthTithi} · {report.birthVara.split(' ')[0]}
            </dd>
          </div>
        </dl>
      </div>

      {/* Main 12-24 Month Future Outlook & 5-Pillar Life Suggestions */}
      <article className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-6">
        <div className="space-y-2 pb-5 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <p className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B]">
            {report.outlookHeadline}
          </p>
          <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            Personalized Future Outlook & Practical Guidance
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#44403C] dark:text-[#D6CFC5] max-w-3xl">
            {report.outlookSummary}
          </p>
        </div>

        {/* Live Major Transits (Guru & Shani) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-6 border-b border-[#E4DDD0] dark:border-[#2C2722] text-sm">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Current Guru (Jupiter) Gochar
            </p>
            <p className="mt-1 font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              House {report.jupiterTransitHouse} from Moon ({report.jupiterTransitSign.name})
            </p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
              Governs wisdom, expansion, mentorship, and auspicious opportunities this year.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Current Shani (Saturn) & Sade Sati
            </p>
            <p className="mt-1 font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              House {report.saturnTransitHouse} from Moon ({report.saturnTransitSign.name})
            </p>
            <p className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
              {report.sadeSatiStatus}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Numerology Cycle ({report.numerology.currentYear})
            </p>
            <p className="mt-1 font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] tabular-nums">
              Mulank {report.numerology.mulank} · Bhagyank {report.numerology.bhagyank} · Year {report.numerology.personalYear}
            </p>
            <button
              type="button"
              onClick={onOpenNumerology}
              className="mt-1 text-xs font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
            >
              Open Full Numerology & Lo Shu Grid →
            </button>
          </div>
        </div>

        {/* 5 Life Pillars Suggestions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
              01. Career, Education & Growth
            </h4>
            <p className="text-sm leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
              {report.careerSuggestion}
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
              02. Finance & Wealth Stability
            </h4>
            <p className="text-sm leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
              {report.financeSuggestion}
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
              03. Relationships, Marriage & Family
            </h4>
            <p className="text-sm leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
              {report.relationshipSuggestion}
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
              04. Health, Energy & Daily Routine
            </h4>
            <p className="text-sm leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
              {report.healthSuggestion}
            </p>
          </div>
        </div>

        {/* Spiritual Practice + Matched Best-Suit Gemstone Footer */}
        <div className="pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-1.5">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              05. Spiritual Sadhana, Deity & Practical Remedies
            </h4>
            <p className="text-sm leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
              {report.spiritualPractice}
            </p>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-4 space-y-2.5">
            <div className="flex items-center gap-3">
              <GemstoneSwatchSvg
                primary={report.gemstone.swatchPrimary}
                secondary={report.gemstone.swatchSecondary}
                className="w-9 h-9"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Best-Suit Ratna for {report.profile.rasi.name} Rasi
                </p>
                <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                  {report.gemstone.primaryGem} · {report.gemstone.hindiName}
                </p>
              </div>
            </div>
            <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
              Metal: {report.gemstone.idealMetal} · Finger: {report.gemstone.wearingFinger}
            </p>
            <button
              type="button"
              onClick={() => onOpenGemstonesForRasi(report.profile.rasi.id)}
              className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
            >
              View Full Wearing Protocol, Uparatna & Authenticity Guide →
            </button>
          </div>
        </div>
      </article>

      {/* Authentic 120-Year Vimshottari Mahadasha Timeline */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Vimshottari Mahadasha Cycle (120-Year Vedic Timeline)
            </h3>
            <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-0.5">
              Calculated from exact Moon longitude in {report.profile.nakshatra.name} Nakshatra (Pada {report.profile.pada})
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E4DDD0] dark:border-[#2C2722] text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                <th className="py-2.5 pr-4 font-semibold">Mahadasha Lord</th>
                <th className="py-2.5 pr-4 font-semibold">Duration</th>
                <th className="py-2.5 pr-4 font-semibold">Period Years</th>
                <th className="py-2.5 font-semibold">Primary Life Theme</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4DDD0]/70 dark:divide-[#2C2722]">
              {report.dashaTimeline.map((item) => (
                <tr
                  key={`${item.lord}-${item.startYear}`}
                  className={
                    item.isCurrent
                      ? 'bg-[#B53708]/8 dark:bg-[#E06A3B]/12 font-medium'
                      : ''
                  }
                >
                  <td className="py-3 pr-4 whitespace-nowrap text-[#1C1917] dark:text-[#F4EFE6]">
                    <span className="font-serif font-semibold">{item.lord}</span>{' '}
                    <span className="text-xs text-[#78716C] dark:text-[#A8A095] font-devanagari">
                      {item.sanskritLord}
                    </span>
                    {item.isCurrent && (
                      <span className="ml-2 text-[11px] font-semibold text-[#B53708] dark:text-[#E06A3B]">
                        · Active Now
                      </span>
                    )}
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap tabular-nums text-xs text-[#57534E] dark:text-[#BDB5AA]">
                    {item.years} yrs
                  </td>
                  <td className="py-3 pr-4 whitespace-nowrap tabular-nums text-xs text-[#1C1917] dark:text-[#F4EFE6]">
                    {item.startYear} – {item.endYear}
                  </td>
                  <td className="py-3 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                    {item.theme}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transparent Authenticity & Responsible Guidance Note */}
      <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/80 dark:bg-[#141210]/70 px-5 py-4 flex items-start gap-3 text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
        <ShieldCheck className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
            Authentic Vedic Calculation Note:
          </strong>{' '}
          Planetary positions, Janma Rasi, Nakshatra, and Vimshottari Mahadasha are computed deterministically using Lahiri (Chitrapaksha) sidereal astronomy and classical Jyotisha principles. These reflections are offered for spiritual insight and self-awareness—not as guaranteed predictions or substitutes for medical, legal, or financial counsel.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// PANEL 2: VEDIC & CHALDEAN NUMEROLOGY (ANKA SHASTRA)
// ============================================================================

interface NumerologyCalculatorPanelProps {
  dob: string;
  fullName: string;
  onChangeDob: (v: string) => void;
  onChangeFullName: (v: string) => void;
  language: LanguageCode;
  speechSnap: SpeechReaderSnapshot;
  readAloudLabel: string;
  stopReadingLabel: string;
}

const LO_SHU_ROWS: number[][] = [
  [4, 9, 2],
  [3, 5, 7],
  [8, 1, 6],
];

export function NumerologyCalculatorPanel({
  dob,
  fullName,
  onChangeDob,
  onChangeFullName,
  language,
  speechSnap,
  readAloudLabel,
  stopReadingLabel,
}: NumerologyCalculatorPanelProps) {
  const num = useMemo(
    () => computeNumerologyReport(dob, fullName),
    [dob, fullName]
  );

  const sourceId = `numerology-read-${num.dob}-${num.fullName}-${language}`;
  const isReading = speechSnap.isActive && speechSnap.sourceId === sourceId;

  const handleToggleRead = () => {
    if (isReading) {
      sacredSpeechReader.stop();
      return;
    }
    const text = [
      `Vedic and Chaldean Numerology Reading for Date of Birth ${num.dob}.`,
      `Mulank Birth Number ${num.mulank}, ruled by ${num.mulankProfile.graha}: ${num.mulankProfile.archetype}.`,
      `Bhagyank Destiny Number ${num.bhagyank}, ruled by ${num.bhagyankProfile.graha}: ${num.bhagyankProfile.archetype}.`,
      num.chaldeanNameNumber && num.nameProfile
        ? `Chaldean Name Number ${num.chaldeanNameNumber} (total ${num.chaldeanNameTotal}), ruled by ${num.nameProfile.graha}.`
        : '',
      num.synergyInsight,
      `Personal Year ${num.personalYear} for ${num.currentYear}: ${num.personalYearProfile.personalYearTheme}. ${num.personalYearProfile.personalYearAdvice}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    sacredSpeechReader.readText({
      sourceId,
      title: `Numerology · Mulank ${num.mulank} / Bhagyank ${num.bhagyank}`,
      text,
      language,
    });
  };

  return (
    <div className="space-y-8">
      {/* Header & Inputs */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-5 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B] flex items-center gap-1.5">
              <Hash className="w-3.5 h-3.5" />
              <span>Vedic Anka Shastra & Classical Chaldean Numerology</span>
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Mulank, Bhagyank, Name Vibration & Personal Year
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              Discover your Psychic Number (Mulank), Destiny Number (Bhagyank), authentic Chaldean Name Number (Namank), 3×3 Vedic Lo Shu Grid, and {num.currentYear} Personal Year cycle.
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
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
              Full Name (For Chaldean Name Number)
            </span>
            <input
              type="text"
              value={fullName}
              onChange={(e) => onChangeFullName(e.target.value)}
              placeholder="Enter name in English letters"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] dark:placeholder:text-[#A8A095] focus:outline-none focus:border-[#B53708] dark:focus:border-[#E06A3B]"
            />
          </label>
        </div>

        {/* 4 Core Numerology Numbers (Hairline-Divided Grid) */}
        <dl className="grid grid-cols-2 lg:grid-cols-4 border-t border-[#E4DDD0] dark:border-[#2C2722] pt-6 gap-6">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Mulank (Birth Number)
            </dt>
            <dd className="mt-1 font-serif text-3xl font-semibold tabular-nums text-[#B53708] dark:text-[#E06A3B]">
              {num.mulank}
            </dd>
            <dd className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
              Day {num.mulankRawDay} · {num.mulankProfile.graha}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Bhagyank (Destiny Number)
            </dt>
            <dd className="mt-1 font-serif text-3xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
              {num.bhagyank}
            </dd>
            <dd className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
              Sum {num.bhagyankCompound} · {num.bhagyankProfile.graha}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Chaldean Name Number
            </dt>
            <dd className="mt-1 font-serif text-3xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
              {num.chaldeanNameNumber ?? '—'}
            </dd>
            <dd className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
              {num.chaldeanNameNumber && num.nameProfile
                ? `Total ${num.chaldeanNameTotal} · ${num.nameProfile.graha}`
                : 'Type your name above'}
            </dd>
          </div>

          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Personal Year ({num.currentYear})
            </dt>
            <dd className="mt-1 font-serif text-3xl font-semibold tabular-nums text-[#B53708] dark:text-[#E06A3B]">
              {num.personalYear}
            </dd>
            <dd className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
              Next year ({num.currentYear + 1}): Year {num.nextPersonalYear}
            </dd>
          </div>
        </dl>

        {num.masterNumberNote && (
          <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex items-start gap-2.5 text-xs text-[#B53708] dark:text-[#E06A3B]">
            <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="font-medium">{num.masterNumberNote}</p>
          </div>
        )}
      </div>

      {/* Mulank & Bhagyank Deep Readings + Lo Shu Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
            <p className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B]">
              {num.synergyLabel} · Mulank {num.mulank} + Bhagyank {num.bhagyank}
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {num.mulankProfile.archetype}
            </h3>
            <p className="text-sm leading-relaxed text-[#44403C] dark:text-[#D6CFC5]">
              {num.synergyInsight}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Core Strengths (Mulank {num.mulank})
              </h4>
              <ul className="space-y-1.5 text-[#1C1917] dark:text-[#F4EFE6]">
                {num.mulankProfile.coreStrengths.map((s) => (
                  <li key={s} className="leading-snug">
                    · {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Mindful Growth Focus
              </h4>
              <ul className="space-y-1.5 text-[#44403C] dark:text-[#D6CFC5]">
                {num.mulankProfile.growthAreas.map((g) => (
                  <li key={g} className="leading-snug">
                    · {g}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4 pt-5 border-t border-[#E4DDD0] dark:border-[#2C2722] text-sm">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                Career & Life Path (Bhagyank {num.bhagyank} · {num.bhagyankProfile.graha})
              </h4>
              <p className="mt-1 text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                {num.bhagyankProfile.careerSuitability}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Relationships & Harmony
              </h4>
              <p className="mt-1 text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                {num.mulankProfile.relationshipsStyle}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                Personal Year {num.personalYear} ({num.currentYear}) — {num.personalYearProfile.personalYearTheme}
              </h4>
              <p className="mt-1 text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                {num.personalYearProfile.personalYearAdvice}
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#57534E] dark:text-[#BDB5AA]">
            <span>
              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Friendly Numbers:</strong>{' '}
              <span className="tabular-nums">{num.mulankProfile.friendlyNumbers.join(', ')}</span>
            </span>
            <span>
              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Lucky Days:</strong>{' '}
              {num.mulankProfile.luckyDays}
            </span>
            <span>
              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Lucky Colors:</strong>{' '}
              {num.mulankProfile.luckyColors}
            </span>
            <span>
              <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Deity & Mantra:</strong>{' '}
              {num.mulankProfile.presidingDeity} · <span className="italic">{num.mulankProfile.mantra}</span>
            </span>
          </div>
        </div>

        {/* Right 5 Cols: 3x3 Vedic / Lo Shu Ank Grid */}
        <div className="lg:col-span-5 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-5">
          <div className="pb-3 border-b border-[#E4DDD0] dark:border-[#2C2722]">
            <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Vedic / Lo Shu Birth Grid (3×3)
            </h3>
            <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-1">
              Digit frequency map derived directly from {num.dob}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 max-w-[280px] mx-auto">
            {LO_SHU_ROWS.flat().map((digit) => {
              const count = num.loShuCounts[digit] || 0;
              const repeated = count > 0 ? String(digit).repeat(count) : '—';
              return (
                <div
                  key={digit}
                  className={`aspect-square rounded-xl border flex flex-col items-center justify-center p-2 text-center ${
                    count > 0
                      ? 'border-[#B53708]/55 bg-[#B53708]/8 dark:border-[#E06A3B]/55 dark:bg-[#E06A3B]/12'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/60 dark:bg-[#141210]/60'
                  }`}
                >
                  <span
                    className={`font-serif text-xl font-semibold tabular-nums ${
                      count > 0
                        ? 'text-[#B53708] dark:text-[#E06A3B]'
                        : 'text-[#A8A29E] dark:text-[#57534E]'
                    }`}
                  >
                    {repeated}
                  </span>
                  <span className="mt-1 text-[10px] text-[#78716C] dark:text-[#A8A095]">
                    Pos {digit}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] text-xs">
            {num.loShuPlanes.map((plane) => (
              <div key={plane.name} className="py-3 first:pt-1 last:pb-0 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {plane.name}
                  </span>
                  <span className="tabular-nums text-[#B53708] dark:text-[#E06A3B] font-medium">
                    {plane.presentCount}/3 present
                  </span>
                </div>
                <p className="text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                  {plane.insight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// PANEL 3: BEST-SUIT GEMSTONE (RATNA SHASTRA) AS PER RASI
// ============================================================================

interface RasiGemstoneGuidePanelProps {
  selectedRasiId: RasiId;
  onSelectRasi: (id: RasiId) => void;
  language: LanguageCode;
  speechSnap: SpeechReaderSnapshot;
  readAloudLabel: string;
  stopReadingLabel: string;
}

export function RasiGemstoneGuidePanel({
  selectedRasiId,
  onSelectRasi,
  language,
  speechSnap,
  readAloudLabel,
  stopReadingLabel,
}: RasiGemstoneGuidePanelProps) {
  const rasi = useMemo(
    () => RASI_PROFILES.find((r) => r.id === selectedRasiId) || RASI_PROFILES[0],
    [selectedRasiId]
  );
  const gem = RASI_GEMSTONE_GUIDES[rasi.id];

  const sourceId = `rasi-gemstone-read-${rasi.id}-${language}`;
  const isReading = speechSnap.isActive && speechSnap.sourceId === sourceId;

  const handleToggleRead = () => {
    if (isReading) {
      sacredSpeechReader.stop();
      return;
    }
    const rasiLabel = getLocalizedRasiName(rasi, language);
    const text = [
      `Best-Suit Gemstone Guide for ${rasiLabel} (${rasi.name} Rasi).`,
      `Primary Gemstone: ${gem.primaryGem}, known as ${gem.hindiName}, ruled by ${gem.rulingGraha}.`,
      `Recommended Weight: ${gem.recommendedWeight}. Ideal Metal: ${gem.idealMetal}. Finger: ${gem.wearingFinger}.`,
      `Auspicious Time: ${gem.auspiciousDayAndTime}. Energization Mantra: ${gem.energizationMantra}.`,
      `Traditional Benefits: ${gem.traditionalBenefits.join('. ')}.`,
      `Affordable Uparatna Substitutes: ${gem.uparatnaSubstitutes.join(', ')}.`,
      `Important Note: ${gem.cautionNote}`,
    ].join('\n\n');

    sacredSpeechReader.readText({
      sourceId,
      title: `${rasiLabel} · ${gem.primaryGem}`,
      text,
      language,
    });
  };

  return (
    <div className="space-y-8">
      {/* 12-Rasi Quick Selector */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
            Select Your Janma Rasi for Best-Suit Vedic Gemstone (Ratna Shastra)
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {RASI_PROFILES.map((r) => {
            const active = r.id === rasi.id;
            const rGem = RASI_GEMSTONE_GUIDES[r.id];
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => onSelectRasi(r.id)}
                aria-pressed={active}
                className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#B53708] bg-[#B53708]/10 dark:border-[#E06A3B] dark:bg-[#E06A3B]/15'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] hover:border-[#B53708]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-lg leading-none text-[#B53708] dark:text-[#E06A3B]">
                    {r.symbol}
                  </span>
                  <GemstoneSwatchSvg
                    primary={rGem.swatchPrimary}
                    secondary={rGem.swatchSecondary}
                    className="w-4 h-4"
                  />
                </div>
                <p
                  className={`mt-2 font-serif text-base font-semibold leading-snug ${
                    active
                      ? 'text-[#B53708] dark:text-[#E06A3B]'
                      : 'text-[#1C1917] dark:text-[#F4EFE6]'
                  }`}
                >
                  {getLocalizedRasiName(r, language)}
                </p>
                <p className="mt-0.5 text-[11px] text-[#78716C] dark:text-[#A8A095] truncate">
                  {rGem.primaryGem.replace(' (After Trial Only)', '')}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Rasi Gemstone Monograph */}
      <article className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-col md:flex-row md:items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="relative shrink-0 flex items-center justify-center">
              <GemstoneSwatchSvg
                primary={gem.swatchPrimary}
                secondary={gem.swatchSecondary}
                className="w-16 h-16 sm:w-20 sm:h-20"
                faceted
              />
              <Gem className="w-6 h-6 text-white/95 absolute pointer-events-none drop-shadow-xs" />
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B]">
                {rasi.symbol} {getLocalizedRasiName(rasi, language)} ({rasi.name} Rasi) · Ruling Graha: {gem.rulingGraha}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                {gem.primaryGem} — {gem.hindiName}
              </h2>
              <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                Classical Name: {gem.sanskritName} · Element: {rasi.element}
              </p>
            </div>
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

        <div className="p-6 sm:p-8 space-y-7">
          {gem.requiresTrialCheck && (
            <div className="rounded-xl border border-[#C94414]/40 bg-[#B53708]/8 dark:bg-[#E06A3B]/12 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#7A2306] dark:text-[#FDE68A]">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#B53708] dark:text-[#FBBF24]" />
              <p className="leading-relaxed">{gem.cautionNote}</p>
            </div>
          )}

          {/* Wearing Protocol Accession Table */}
          <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pb-6 border-b border-[#E4DDD0] dark:border-[#2C2722] text-sm">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Recommended Weight
              </dt>
              <dd className="mt-1 text-[#1C1917] dark:text-[#F4EFE6] font-medium">
                {gem.recommendedWeight}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Ideal Metal Setting
              </dt>
              <dd className="mt-1 text-[#1C1917] dark:text-[#F4EFE6] font-medium">
                {gem.idealMetal}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Wearing Finger
              </dt>
              <dd className="mt-1 text-[#1C1917] dark:text-[#F4EFE6] font-medium">
                {gem.wearingFinger}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Auspicious Day & Hora
              </dt>
              <dd className="mt-1 text-[#1C1917] dark:text-[#F4EFE6] font-medium">
                {gem.auspiciousDayAndTime}
              </dd>
            </div>
          </dl>

          {/* Benefits, Uparatna, Avoid & Mantra */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                Traditional Ratna Shastra Benefits
              </h3>
              <ul className="space-y-1.5 text-[#1C1917] dark:text-[#F4EFE6]">
                {gem.traditionalBenefits.map((b) => (
                  <li key={b} className="leading-relaxed">
                    · {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Affordable Natural Substitutes (Uparatna)
              </h3>
              <ul className="space-y-1.5 text-[#1C1917] dark:text-[#F4EFE6]">
                {gem.uparatnaSubstitutes.map((sub) => (
                  <li key={sub} className="leading-relaxed">
                    · {sub}
                  </li>
                ))}
              </ul>
              <h4 className="pt-2 text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                Gemstones Generally Avoided
              </h4>
              <ul className="space-y-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                {gem.avoidGems.map((av) => (
                  <li key={av}>· {av}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                Vedic Energization (Prana Pratishtha)
              </h3>
              <p className="font-devanagari text-base font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                {gem.mantraSanskrit}
              </p>
              <p className="text-xs italic text-[#57534E] dark:text-[#BDB5AA]">
                {gem.energizationMantra}
              </p>
              {!gem.requiresTrialCheck && (
                <p className="pt-2 text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                  {gem.cautionNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </article>

      {/* Anti-Fraud & Lab-Certification Authenticity Checklist */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/80 dark:bg-[#141210]/70 p-6 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
          <ShieldCheck className="w-4 h-4" />
          <span>Gemstone Authenticity & Anti-Fraud Protection Guide</span>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-[#44403C] dark:text-[#D6CFC5]">
          {GEMSTONE_AUTHENTICITY_CHECKLIST.map((item) => (
            <li key={item} className="leading-relaxed">
              · {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
