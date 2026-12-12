import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  X,
} from 'lucide-react';
import {
  computeKundaliMatch,
  findNakshatraByName,
  NAKSHATRA_LIST,
  type ComputedKundaliProfile,
  type PersonBirthInput,
} from '../data/kundaliMatchingEngine';
import { RASI_PROFILES } from '../data/panchangamEngine';
import type { LanguageCode } from '../i18n/translations';
import {
  sacredSpeechReader,
  VOICE_PERSONA_OPTIONS,
  type SpeechReaderSnapshot,
  type SpeechVoicePersona,
} from '../utils/sacredSpeechReader';
import { BirthPlaceSelector } from './BirthPlaceSelector';

interface KundaliMatchingTabProps {
  language: LanguageCode;
}

const DEFAULT_BRIDE: PersonBirthInput = {
  name: 'Lakshmi',
  mode: 'birth',
  birthDate: '1997-08-14',
  birthTime: '06:45',
  cityId: 'hyderabad',
  directRasiIndex: 3, // Karka
  directNakshatraIndex: 7, // Pushya
  directPada: 2,
};

const DEFAULT_GROOM: PersonBirthInput = {
  name: 'Raghavendra',
  mode: 'birth',
  birthDate: '1995-03-22',
  birthTime: '09:15',
  cityId: 'bengaluru',
  directRasiIndex: 7, // Vrishchika
  directNakshatraIndex: 16, // Anuradha
  directPada: 1,
};

interface SavedKundaliMatch {
  id: string;
  savedAt: number;
  bride: PersonBirthInput;
  groom: PersonBirthInput;
  totalScore: number;
  poruthamPassed: number;
}

const SAVED_KUNDALI_KEY = 'onlydevotional9_saved_kundali_matches_v1';

function getPlanetsByRasi(
  profile: ComputedKundaliProfile,
  division: 'D1' | 'D9' = 'D1'
): Record<number, string[]> {
  const map: Record<number, string[]> = {};
  for (let i = 0; i < 12; i++) map[i] = [];
  const src = division === 'D9' ? profile.navamsha : profile;
  map[src.lagnaRasiIndex].push('Lg');
  map[src.sunRasiIndex].push('Su');
  map[src.moonRasiIndex].push('Mo');
  map[src.marsRasiIndex].push('Ma');
  map[src.mercuryRasiIndex].push('Me');
  map[src.jupiterRasiIndex].push('Ju');
  map[src.venusRasiIndex].push('Ve');
  map[src.saturnRasiIndex].push('Sa');
  map[src.rahuRasiIndex].push('Ra');
  map[src.ketuRasiIndex].push('Ke');
  return map;
}

// South Indian Fixed-Rasi 4x4 Grid Coordinates (row 0..3, col 0..3 -> Rasi index 0..11)
const SOUTH_GRID_CELLS: Array<{ rasiIdx: number; row: number; col: number }> = [
  { rasiIdx: 11, row: 0, col: 0 }, // Meena
  { rasiIdx: 0, row: 0, col: 1 },  // Mesha
  { rasiIdx: 1, row: 0, col: 2 },  // Vrishabha
  { rasiIdx: 2, row: 0, col: 3 },  // Mithuna
  { rasiIdx: 10, row: 1, col: 0 }, // Kumbha
  { rasiIdx: 3, row: 1, col: 3 },  // Karka
  { rasiIdx: 9, row: 2, col: 0 },  // Makara
  { rasiIdx: 4, row: 2, col: 3 },  // Simha
  { rasiIdx: 8, row: 3, col: 0 },  // Dhanu
  { rasiIdx: 7, row: 3, col: 1 },  // Vrishchika
  { rasiIdx: 6, row: 3, col: 2 },  // Tula
  { rasiIdx: 5, row: 3, col: 3 },  // Kanya
];

function SouthIndianChart({
  profile,
  roleLabel,
  division = 'D1',
}: {
  profile: ComputedKundaliProfile;
  roleLabel: string;
  division?: 'D1' | 'D9';
}) {
  const planetsMap = getPlanetsByRasi(profile, division);
  const lagnaIdx = division === 'D9' ? profile.navamsha.lagnaRasiIndex : profile.lagnaRasiIndex;
  const moonIdx = division === 'D9' ? profile.navamsha.moonRasiIndex : profile.moonRasiIndex;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
          {roleLabel}: {profile.name}
        </span>
        <span className="text-[#78716C] dark:text-[#A8A095]">
          {division === 'D9' ? 'D9 Lagna' : 'Lagna'}: {RASI_PROFILES[lagnaIdx].name} · Moon:{' '}
          {RASI_PROFILES[moonIdx].name}
        </span>
      </div>

      <div className="grid grid-cols-4 grid-rows-4 aspect-square w-full max-w-[330px] mx-auto border border-[#C8BFB1] dark:border-[#3A332C] bg-[#FCFBF8] dark:bg-[#171411] text-[10px] sm:text-[11px]">
        {/* Center 2x2 Sanctuary Title Cell */}
        <div
          style={{ gridColumn: '2 / 4', gridRow: '2 / 4' }}
          className="border border-[#C8BFB1]/75 dark:border-[#3A332C] bg-[#F2EDE3]/70 dark:bg-[#221D18] flex flex-col items-center justify-center p-2 text-center"
        >
          <p className="font-serif text-sm font-semibold text-[#B53708] dark:text-[#E06A3B]">
            {division === 'D9' ? 'Navamsha (D9)' : 'Rasi Chakra (D1)'}
          </p>
          <p className="mt-0.5 text-[10px] font-medium text-[#1C1917] dark:text-[#F4EFE6] truncate max-w-full">
            {profile.name}
          </p>
          <p className="mt-0.5 text-[10px] text-[#78716C] dark:text-[#A8A095]">
            {profile.nakshatra.name} P{profile.pada}
          </p>
        </div>

        {SOUTH_GRID_CELLS.map(({ rasiIdx, row, col }) => {
          const rasi = RASI_PROFILES[rasiIdx];
          const planets = planetsMap[rasiIdx] || [];
          const hasMoon = rasiIdx === moonIdx;
          const hasLagna = rasiIdx === lagnaIdx;
          return (
            <div
              key={rasiIdx}
              style={{ gridColumn: col + 1, gridRow: row + 1 }}
              className={`border border-[#C8BFB1]/75 dark:border-[#3A332C] p-1.5 flex flex-col justify-between ${
                hasMoon
                  ? 'bg-[#B53708]/10 dark:bg-[#E06A3B]/15'
                  : hasLagna
                    ? 'bg-[#D97706]/8 dark:bg-[#F59E0B]/10'
                    : ''
              }`}
            >
              <span className="text-[9px] font-medium text-[#78716C] dark:text-[#A8A095] leading-none truncate">
                {rasi.name.slice(0, 4)}
              </span>
              <div className="flex flex-wrap gap-0.5 leading-tight font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                {planets.map((p) => (
                  <span
                    key={p}
                    className={
                      p === 'Mo' || p === 'Lg'
                        ? 'text-[#B53708] dark:text-[#E06A3B]'
                        : p === 'Ma'
                          ? 'text-[#991B1B] dark:text-[#F87171]'
                          : ''
                    }
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// North Indian Diamond Chart (Fixed Houses 1..12 starting at Top Diamond = Lagna)
function NorthIndianChart({
  profile,
  roleLabel,
  division = 'D1',
}: {
  profile: ComputedKundaliProfile;
  roleLabel: string;
  division?: 'D1' | 'D9';
}) {
  const planetsMap = getPlanetsByRasi(profile, division);
  const lagnaIdx = division === 'D9' ? profile.navamsha.lagnaRasiIndex : profile.lagnaRasiIndex;
  const moonIdx = division === 'D9' ? profile.navamsha.moonRasiIndex : profile.moonRasiIndex;

  // House number 1..12 -> Rasi index = (lagna + house - 1) % 12
  const houseCoords: Array<{ house: number; x: number; y: number }> = [
    { house: 1, x: 150, y: 72 },
    { house: 2, x: 78, y: 34 },
    { house: 3, x: 34, y: 78 },
    { house: 4, x: 76, y: 150 },
    { house: 5, x: 34, y: 222 },
    { house: 6, x: 78, y: 266 },
    { house: 7, x: 150, y: 228 },
    { house: 8, x: 222, y: 266 },
    { house: 9, x: 266, y: 222 },
    { house: 10, x: 224, y: 150 },
    { house: 11, x: 266, y: 78 },
    { house: 12, x: 222, y: 34 },
  ];

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
          {roleLabel}: {profile.name}
        </span>
        <span className="text-[#78716C] dark:text-[#A8A095]">
          {division === 'D9' ? 'D9 Lagna' : 'Lagna'}: {RASI_PROFILES[lagnaIdx].name} · Moon:{' '}
          {RASI_PROFILES[moonIdx].name}
        </span>
      </div>

      <svg
        viewBox="0 0 300 300"
        className="w-full max-w-[330px] mx-auto bg-[#FCFBF8] dark:bg-[#171411] border border-[#C8BFB1] dark:border-[#3A332C]"
        role="img"
        aria-label={`${roleLabel} North Indian ${division} Kundali Chart`}
      >
        {/* Outer square, diagonals & inner diamond */}
        <rect
          x="2"
          y="2"
          width="296"
          height="296"
          fill="none"
          stroke="currentColor"
          className="text-[#C8BFB1] dark:text-[#3A332C]"
          strokeWidth="1.5"
        />
        <line
          x1="2"
          y1="2"
          x2="298"
          y2="298"
          stroke="currentColor"
          className="text-[#C8BFB1] dark:text-[#3A332C]"
          strokeWidth="1.2"
        />
        <line
          x1="298"
          y1="2"
          x2="2"
          y2="298"
          stroke="currentColor"
          className="text-[#C8BFB1] dark:text-[#3A332C]"
          strokeWidth="1.2"
        />
        <polygon
          points="150,2 298,150 150,298 2,150"
          fill="none"
          stroke="currentColor"
          className="text-[#B53708]/65 dark:text-[#E06A3B]/65"
          strokeWidth="1.35"
        />

        {houseCoords.map(({ house, x, y }) => {
          const rasiIdx = (lagnaIdx + house - 1) % 12;
          const planets = planetsMap[rasiIdx] || [];
          return (
            <g key={house}>
              <text
                x={x}
                y={y - 7}
                textAnchor="middle"
                className="fill-[#78716C] dark:fill-[#A8A095]"
                fontSize="9.5"
                fontWeight="600"
              >
                {rasiIdx + 1}
              </text>
              <text
                x={x}
                y={y + 8}
                textAnchor="middle"
                className="fill-[#1C1917] dark:fill-[#F4EFE6]"
                fontSize="10"
                fontWeight="700"
              >
                {planets.join(' ')}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function PersonInputCard({
  roleTitle,
  sanskritRole,
  value,
  onChange,
}: {
  roleTitle: string;
  sanskritRole: string;
  value: PersonBirthInput;
  onChange: (next: PersonBirthInput) => void;
}) {
  return (
    <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E4DDD0] dark:border-[#2C2722]">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
            <span lang="sa">{sanskritRole}</span>
          </p>
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            {roleTitle}
          </h2>
        </div>

        <div
          role="group"
          aria-label={`${roleTitle} input method`}
          className="inline-flex items-center rounded-xl bg-[#F2EDE3] dark:bg-[#24201C] p-0.5"
        >
          <button
            type="button"
            onClick={() => onChange({ ...value, mode: 'birth' })}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              value.mode === 'birth'
                ? 'bg-white dark:bg-[#141210] text-[#B53708] dark:text-[#E06A3B]'
                : 'text-[#57534E] dark:text-[#BDB5AA]'
            }`}
          >
            Birth Details
          </button>
          <button
            type="button"
            onClick={() => onChange({ ...value, mode: 'direct' })}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
              value.mode === 'direct'
                ? 'bg-white dark:bg-[#141210] text-[#B53708] dark:text-[#E06A3B]'
                : 'text-[#57534E] dark:text-[#BDB5AA]'
            }`}
          >
            Rasi &amp; Nakshatra
          </button>
        </div>
      </div>

      <div className="space-y-3.5">
        <label className="block space-y-1">
          <span className="text-xs font-medium text-[#57534E] dark:text-[#BDB5AA]">
            Full Name
          </span>
          <input
            type="text"
            value={value.name}
            onChange={(e) => onChange({ ...value, name: e.target.value })}
            placeholder={`Enter ${roleTitle} name`}
            className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
          />
          {value.name.trim().length >= 2 && (() => {
            const suggestions = findNakshatraByName(value.name);
            if (suggestions.length === 0) return null;
            const top = suggestions[0];
            return (
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#78716C] dark:text-[#A8A095]">
                <span>
                  Namakshar ({top.syllable}): <strong className="text-[#1C1917] dark:text-[#F4EFE6]">{top.nakshatraName} P{top.pada}</strong> · {top.rasiName}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...value,
                      mode: 'direct',
                      directNakshatraIndex: top.nakshatraIndex,
                      directRasiIndex: top.rasiIndex,
                      directPada: top.pada,
                    })
                  }
                  className="font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                >
                  Apply Namakshar →
                </button>
              </div>
            );
          })()}
        </label>

        {value.mode === 'birth' ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#57534E] dark:text-[#BDB5AA]">
                  Date of Birth
                </span>
                <input
                  type="date"
                  value={value.birthDate}
                  onChange={(e) =>
                    onChange({ ...value, birthDate: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-medium text-[#57534E] dark:text-[#BDB5AA]">
                  Time of Birth (24h)
                </span>
                <input
                  type="time"
                  value={value.birthTime}
                  onChange={(e) =>
                    onChange({ ...value, birthTime: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
                />
              </label>
            </div>

            <BirthPlaceSelector
              value={value.cityId}
              onChange={(nextCityId) => onChange({ ...value, cityId: nextCityId })}
              label="Birth Place & Timezone"
            />
          </>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1 sm:col-span-2">
              <span className="text-xs font-medium text-[#57534E] dark:text-[#BDB5AA]">
                Janma Nakshatra (Birth Star)
              </span>
              <select
                value={value.directNakshatraIndex}
                onChange={(e) => {
                  const nakIdx = Number(e.target.value);
                  const nak = NAKSHATRA_LIST[nakIdx];
                  onChange({
                    ...value,
                    directNakshatraIndex: nakIdx,
                    directRasiIndex: nak ? nak.rasiIndices[0] : value.directRasiIndex,
                  });
                }}
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] cursor-pointer"
              >
                {NAKSHATRA_LIST.map((nak) => (
                  <option key={nak.index} value={nak.index}>
                    {nak.index + 1}. {nak.name} ({nak.sanskrit}) — Lord: {nak.lord}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#57534E] dark:text-[#BDB5AA]">
                Janma Rasi (Moon Sign)
              </span>
              <select
                value={value.directRasiIndex}
                onChange={(e) =>
                  onChange({ ...value, directRasiIndex: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] cursor-pointer"
              >
                {RASI_PROFILES.map((r) => (
                  <option key={r.id} value={r.index}>
                    {r.index + 1}. {r.name} ({r.englishName})
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#57534E] dark:text-[#BDB5AA]">
                Nakshatra Pada (1–4)
              </span>
              <select
                value={value.directPada}
                onChange={(e) =>
                  onChange({ ...value, directPada: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] cursor-pointer"
              >
                {[1, 2, 3, 4].map((p) => (
                  <option key={p} value={p}>
                    Pada {p}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
      </div>
    </div>
  );
}

export function KundaliMatchingTab({ language }: KundaliMatchingTabProps) {
  const [brideInput, setBrideInput] = useState<PersonBirthInput>(DEFAULT_BRIDE);
  const [groomInput, setGroomInput] = useState<PersonBirthInput>(DEFAULT_GROOM);
  const [chartStyle, setChartStyle] = useState<'south' | 'north'>('south');
  const [chartDivision, setChartDivision] = useState<'D1' | 'D9'>('D1');
  const [showPlanetaryTable, setShowPlanetaryTable] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [savedMatches, setSavedMatches] = useState<SavedKundaliMatch[]>(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_KUNDALI_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, 8) : [];
    } catch {
      return [];
    }
  });
  const [kundaliSearch, setKundaliSearch] = useState('');
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  const report = useMemo(
    () => computeKundaliMatch(brideInput, groomInput),
    [brideInput, groomInput]
  );

  const kundaliSearchMatches = useMemo(() => {
    const q = kundaliSearch.trim().toLowerCase();
    if (!q) return { kootas: [], nakshatras: [], remedies: [] };
    const kootas = report.kootas.filter((k) =>
      `${k.name} ${k.sanskrit} ${k.brideValue} ${k.groomValue} ${k.insight}`.toLowerCase().includes(q)
    );
    const nakshatras = NAKSHATRA_LIST.filter((n) =>
      `${n.name} ${n.sanskrit} ${n.lord} ${n.gana} ${n.yoni} ${n.nadi}`.toLowerCase().includes(q)
    ).slice(0, 6);
    const remedies = report.remedies.filter((r) => r.toLowerCase().includes(q));
    return { kootas, nakshatras, remedies };
  }, [kundaliSearch, report]);

  const reportSourceId = `kundali-report-${report.bride.rasi.id}-${report.groom.rasi.id}-${report.totalScore}-${language}`;
  const isReadingReport =
    speechSnap.isActive && speechSnap.sourceId === reportSourceId;

  const handleToggleReadReport = () => {
    if (isReadingReport) {
      sacredSpeechReader.stop();
      return;
    }
    const kootaSummary = report.kootas
      .map(
        (k) =>
          `${k.name}: ${k.obtainedPoints} out of ${k.maxPoints}. ${k.insight}`
      )
      .join(' ');
    const fullText = [
      `Vedic Kundali Matching Report for ${report.bride.name} and ${report.groom.name}.`,
      `Total Ashta Koota Score: ${report.totalScore} out of 36 Gunas (${report.percentage} percent).`,
      `${report.verdictTitle}. ${report.verdictSummary}`,
      `Bride Janma Rasi: ${report.bride.rasi.name}, Nakshatra: ${report.bride.nakshatra.name}, Pada ${report.bride.pada}.`,
      `Groom Janma Rasi: ${report.groom.rasi.name}, Nakshatra: ${report.groom.nakshatra.name}, Pada ${report.groom.pada}.`,
      `Manglik Analysis: ${report.manglikAnalysis.statusLabel}. ${report.manglikAnalysis.detail}`,
      kootaSummary,
      `Recommended Vedic Remedies: ${report.remedies.join(' ')}`,
    ].join('\n\n');

    sacredSpeechReader.readText({
      sourceId: reportSourceId,
      title: `Kundali Match: ${report.bride.name} & ${report.groom.name}`,
      text: fullText,
      language,
    });
  };

  const handleSwapProfiles = () => {
    setBrideInput(groomInput);
    setGroomInput(brideInput);
  };

  const handleSaveCurrentMatch = () => {
    const entry: SavedKundaliMatch = {
      id: `${Date.now()}`,
      savedAt: Date.now(),
      bride: brideInput,
      groom: groomInput,
      totalScore: report.totalScore,
      poruthamPassed: report.southIndianChecks.dashaPoruthamPassed,
    };
    setSavedMatches((prev) => {
      const deduped = prev.filter(
        (m) =>
          !(
            m.bride.name === entry.bride.name &&
            m.groom.name === entry.groom.name &&
            m.bride.birthDate === entry.bride.birthDate &&
            m.groom.birthDate === entry.groom.birthDate
          )
      );
      const next = [entry, ...deduped].slice(0, 8);
      try {
        window.localStorage.setItem(SAVED_KUNDALI_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const handleRemoveSavedMatch = (id: string) => {
    setSavedMatches((prev) => {
      const next = prev.filter((m) => m.id !== id);
      try {
        window.localStorage.setItem(SAVED_KUNDALI_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCopySummary = async () => {
    const text = [
      `Vedic Kundali Matching Report — ${report.bride.name} & ${report.groom.name}`,
      `Ashta Koota Score: ${report.totalScore}/36 (${report.percentage}%) — ${report.verdictTitle}`,
      `South Indian Dasha Porutham: ${report.southIndianChecks.dashaPoruthamPassed}/10`,
      `Bride: ${report.bride.rasi.name} Rasi · ${report.bride.nakshatra.name} Pada ${report.bride.pada} · D9 Lagna: ${report.navamshaHarmony.brideNavamshaLagna}`,
      `Groom: ${report.groom.rasi.name} Rasi · ${report.groom.nakshatra.name} Pada ${report.groom.pada} · D9 Lagna: ${report.navamshaHarmony.groomNavamshaLagna}`,
      `Manglik Check: ${report.manglikAnalysis.statusLabel}`,
      `Nadi: ${report.nadiDosha.detail}`,
      `Bhakoot: ${report.bhakootDosha.detail}`,
      `Navamsha Harmony: ${report.navamshaHarmony.harmonyLabel}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // clipboard unavailable
    }
  };

  const handleSelectVoice = (persona: SpeechVoicePersona) => {
    sacredSpeechReader.setVoicePersona(persona);
  };

  const scoreToneClass =
    report.totalScore >= 24
      ? 'text-[#15803D] dark:text-[#4ADE80]'
      : report.totalScore >= 18
        ? 'text-[#B45309] dark:text-[#FBBF24]'
        : 'text-[#B91C1C] dark:text-[#F87171]';

  const barToneClass =
    report.totalScore >= 24
      ? 'bg-[#15803D] dark:bg-[#22C55E]'
      : report.totalScore >= 18
        ? 'bg-[#D97706] dark:bg-[#F59E0B]'
        : 'bg-[#B91C1C] dark:bg-[#EF4444]';

  return (
    <section
      aria-label="Full Vedic Kundali Matching (Ashta Koota 36 Gunas)"
      className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8"
    >
      {/* Editorial Header & Controls */}
      <div className="pb-7 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B53708] dark:text-[#E06A3B]">
            <span lang="sa">अष्टकूट कुण्डली मिलान · ३६ गुण विचार</span> · Vedic Jyotisha
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-tight">
            Full Vedic Kundali Matching
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            Authentic 36-Guna Ashta Koota compatibility, Lahiri Sidereal birth
            charts, Manglik (Kuja) Dosha, Nadi &amp; Bhakoot cancellation checks,
            South Indian Rajju &amp; Vedha Porutham, and personalized Shanti
            remedies.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Choose voice for reading Kundali report"
            className="inline-flex items-center rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-0.5"
          >
            {VOICE_PERSONA_OPTIONS.map((opt) => {
              const active = speechSnap.voicePersona === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectVoice(opt.id)}
                  aria-pressed={active}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#B53708] text-white'
                      : 'text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleToggleReadReport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#B53708] hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            {isReadingReport ? (
              <Square className="w-3 h-3 fill-current" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
            <span>{isReadingReport ? 'Stop Reading' : 'Listen Report'}</span>
          </button>

          <button
            type="button"
            onClick={handleSaveCurrentMatch}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
            <span>Save Match</span>
          </button>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors whitespace-nowrap cursor-pointer"
          >
            {copiedSummary ? (
              <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedSummary ? 'Copied' : 'Copy Summary'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Saved Couple Comparisons Strip (when user has saved matches) */}
      {savedMatches.length > 0 && (
        <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/75 dark:bg-[#181512] px-5 py-3.5 space-y-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#78716C] dark:text-[#A8A095]">
            Saved Match Comparisons ({savedMatches.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {savedMatches.map((m) => (
              <div
                key={m.id}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] px-3 py-1.5 text-xs"
              >
                <button
                  type="button"
                  onClick={() => {
                    setBrideInput(m.bride);
                    setGroomInput(m.groom);
                  }}
                  className="font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:text-[#B53708] dark:hover:text-[#E06A3B] cursor-pointer"
                >
                  {m.bride.name} &amp; {m.groom.name}{' '}
                  <span className="tabular-nums text-[#B53708] dark:text-[#E06A3B] font-semibold">
                    ({m.totalScore}/36 · {m.poruthamPassed}/10)
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={`Remove saved match ${m.bride.name} and ${m.groom.name}`}
                  onClick={() => handleRemoveSavedMatch(m.id)}
                  className="text-[#78716C] hover:text-[#B91C1C] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Unified Kundali Search Bar (Search 8 Kootas, 27 Nakshatras, Manglik & Remedies) */}
      <div className="space-y-2.5">
        <div className="relative max-w-2xl">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <label htmlFor="kundali-search-input" className="sr-only">
            Search Ashta Koota gunas, Nakshatras, Manglik Dosha, or remedies
          </label>
          <input
            id="kundali-search-input"
            type="search"
            value={kundaliSearch}
            onChange={(e) => setKundaliSearch(e.target.value)}
            placeholder="Search Ashta Koota (Nadi, Bhakoot, Gana, Yoni), any of 27 Nakshatras (Rohini, Pushya, Ashwini), or Manglik remedies..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
          />
          {kundaliSearch && (
            <button
              type="button"
              aria-label="Clear Kundali search"
              onClick={() => setKundaliSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {kundaliSearch.trim() && (
          <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4 space-y-3">
            {kundaliSearchMatches.kootas.length === 0 &&
            kundaliSearchMatches.nakshatras.length === 0 &&
            kundaliSearchMatches.remedies.length === 0 ? (
              <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                No matching Koota, Nakshatra, or remedy found for “{kundaliSearch}”.
              </p>
            ) : (
              <>
                {kundaliSearchMatches.kootas.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      Matching Ashta Koota Factors
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {kundaliSearchMatches.kootas.map((k) => (
                        <div
                          key={k.name}
                          className="rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] p-2.5 text-xs"
                        >
                          <div className="flex items-center justify-between font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            <span>{k.name} ({k.sanskrit})</span>
                            <span className="text-[#B53708] dark:text-[#E06A3B] tabular-nums">
                              {k.obtainedPoints}/{k.maxPoints}
                            </span>
                          </div>
                          <p className="mt-1 text-[#57534E] dark:text-[#BDB5AA]">{k.insight}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {kundaliSearchMatches.nakshatras.length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      Quick-Assign Nakshatra to Bride or Groom
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {kundaliSearchMatches.nakshatras.map((nak) => (
                        <div
                          key={nak.index}
                          className="inline-flex items-center gap-2 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#171411] px-2.5 py-1.5 text-xs"
                        >
                          <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                            {nak.name} ({nak.lord} · {nak.gana} · {nak.nadi})
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setBrideInput((prev) => ({
                                ...prev,
                                mode: 'direct',
                                directNakshatraIndex: nak.index,
                                directRasiIndex: nak.rasiIndices[0],
                              }));
                              setKundaliSearch('');
                            }}
                            className="px-2 py-0.5 rounded bg-[#B53708] text-white text-[10px] font-medium hover:bg-[#962D06] cursor-pointer"
                          >
                            Set Bride
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setGroomInput((prev) => ({
                                ...prev,
                                mode: 'direct',
                                directNakshatraIndex: nak.index,
                                directRasiIndex: nak.rasiIndices[0],
                              }));
                              setKundaliSearch('');
                            }}
                            className="px-2 py-0.5 rounded bg-[#0F766E] text-white text-[10px] font-medium hover:bg-[#115E59] cursor-pointer"
                          >
                            Set Groom
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {kundaliSearchMatches.remedies.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      Matching Vedic Remedies
                    </p>
                    {kundaliSearchMatches.remedies.map((rem, i) => (
                      <p key={i} className="text-xs text-[#44403C] dark:text-[#D6CFC5]">
                        • {rem}
                      </p>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Dual Bride & Groom Input Forms */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PersonInputCard
            roleTitle="Bride (Vadhu)"
            sanskritRole="वधू जन्म विवरण"
            value={brideInput}
            onChange={setBrideInput}
          />
          <PersonInputCard
            roleTitle="Groom (Vara)"
            sanskritRole="वर जन्म विवरण"
            value={groomInput}
            onChange={setGroomInput}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#78716C] dark:text-[#A8A095]">
          <p className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
            <span>
              All 36 Gunas, Doshas, and Birth Charts update automatically as you
              enter details.
            </span>
          </p>
          <button
            type="button"
            onClick={handleSwapProfiles}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>Swap Bride &amp; Groom</span>
          </button>
        </div>
      </div>

      {/* Overall Guna Milan Verdict & Birth Star Summary */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
              Ashta Koota Milan Verdict · {report.verdictBadge}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {report.verdictTitle}
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              {report.verdictSummary}
            </p>
          </div>

          <div className="shrink-0 md:text-right space-y-1.5">
            <p className="text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              Total Guna Score
            </p>
            <p className={`font-serif text-4xl sm:text-5xl font-bold tabular-nums ${scoreToneClass}`}>
              {report.totalScore}
              <span className="text-xl sm:text-2xl font-normal text-[#78716C] dark:text-[#A8A095]">
                {' '}
                / 36
              </span>
            </p>
            <div className="w-48 md:ml-auto h-2 rounded-full bg-[#EFE9DF] dark:bg-[#2A2520] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${barToneClass}`}
                style={{ width: `${Math.min(100, report.percentage)}%` }}
              />
            </div>
            <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
              {report.percentage}% Compatibility (Minimum traditional threshold: 18/36)
            </p>
          </div>
        </div>

        {/* Computed Vedic Birth Profile Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs sm:text-sm">
          {[
            { label: 'Bride (Vadhu)', p: report.bride },
            { label: 'Groom (Vara)', p: report.groom },
          ].map(({ label, p }) => (
            <div
              key={label}
              className="rounded-xl border border-[#E4DDD0]/80 dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-4 space-y-1.5"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                {label} · {p.name}
              </p>
              <p className="text-[#1C1917] dark:text-[#F4EFE6] font-medium">
                {p.rasi.name} ({p.rasi.englishName}) · {p.nakshatra.name} (
                <span lang="sa">{p.nakshatra.sanskrit}</span>) Pada {p.pada}
              </p>
              <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                Rasi Lord: {p.rasiLord} · Gana: {p.gana} · Yoni: {p.yoni} (
                {p.yoniGender}) · Nadi: {p.nadi}
              </p>
              <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                Varna: {p.varna} · Vashya: {p.vashya} · Rajju: {p.rajju} ·
                Manglik: {p.manglikSeverity}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Complete 8 Ashta Koota Table (36 Gunas) */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
              Ashta Koota Breakdown
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              All 8 Vedic Kootas (36 Gunas)
            </h2>
          </div>
          <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
            Total Obtained: {report.totalScore} / 36
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                <th className="py-3 px-5 font-semibold">Koota</th>
                <th className="py-3 px-4 font-semibold">Bride</th>
                <th className="py-3 px-4 font-semibold">Groom</th>
                <th className="py-3 px-4 font-semibold text-right">Score</th>
                <th className="py-3 px-5 font-semibold">Astrological Insight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] text-xs sm:text-sm">
              {report.kootas.map((k) => {
                const statusColor =
                  k.status === 'Excellent' || k.status === 'Good'
                    ? 'text-[#15803D] dark:text-[#4ADE80]'
                    : k.status === 'Cancelled' || k.status === 'Average'
                      ? 'text-[#B45309] dark:text-[#FBBF24]'
                      : 'text-[#B91C1C] dark:text-[#F87171]';
                return (
                  <tr
                    key={k.id}
                    className="hover:bg-[#F9F6F0]/60 dark:hover:bg-[#211D19]/60 transition-colors"
                  >
                    <td className="py-3.5 px-5 align-top">
                      <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {k.name}
                      </p>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
                        <span lang="sa">{k.sanskrit}</span> · {k.significance}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 align-top text-[#44403C] dark:text-[#D6CFC5]">
                      {k.brideValue}
                    </td>
                    <td className="py-3.5 px-4 align-top text-[#44403C] dark:text-[#D6CFC5]">
                      {k.groomValue}
                    </td>
                    <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                      <p className={`font-bold tabular-nums ${statusColor}`}>
                        {k.obtainedPoints} / {k.maxPoints}
                      </p>
                      <div className="mt-1 h-1.5 w-16 ml-auto rounded-full bg-[#EFE9DD] dark:bg-[#2A2520] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            k.status === 'Excellent' || k.status === 'Good'
                              ? 'bg-[#15803D] dark:bg-[#22C55E]'
                              : k.status === 'Cancelled' || k.status === 'Average'
                                ? 'bg-[#D97706] dark:bg-[#F59E0B]'
                                : 'bg-[#B91C1C] dark:bg-[#EF4444]'
                          }`}
                          style={{
                            width: `${Math.round((k.obtainedPoints / k.maxPoints) * 100)}%`,
                          }}
                        />
                      </div>
                      <p className={`mt-0.5 text-[11px] font-medium ${statusColor}`}>
                        {k.status}
                      </p>
                    </td>
                    <td className="py-3.5 px-5 align-top text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed max-w-sm">
                      {k.insight}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Dosha Analysis, Navamsha D9 Harmony & Complete 10-Point South Indian Dasha Porutham */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Manglik / Kuja Dosha with Classical Cancellation Rules */}
        <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Manglik (Kuja) Dosha &amp; Cancellations
            </h3>
            {report.manglikAnalysis.cancelled ||
            (!report.manglikAnalysis.brideManglik &&
              !report.manglikAnalysis.groomManglik) ? (
              <CheckCircle2 className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80] shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-[#B45309] dark:text-[#FBBF24] shrink-0" />
            )}
          </div>
          <p className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B]">
            {report.manglikAnalysis.statusLabel}
          </p>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            {report.manglikAnalysis.detail}
          </p>
          {report.manglikAnalysis.cancellationReasons.length > 0 && (
            <ul className="pt-2 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] space-y-1 text-xs text-[#15803D] dark:text-[#4ADE80]">
              {report.manglikAnalysis.cancellationReasons.map((reason, idx) => (
                <li key={idx}>· {reason}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Nadi, Bhakoot & Navamsha (D9) Marital Harmony */}
        <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Nadi, Bhakoot &amp; Navamsha (D9) Harmony
            </h3>
            <ShieldCheck className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
          </div>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Nadi:</strong>{' '}
            {report.nadiDosha.detail}
          </p>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
              Bhakoot ({report.bhakootDosha.pairLabel}):
            </strong>{' '}
            {report.bhakootDosha.detail}
          </p>
          <p className="pt-2 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            <strong className="text-[#B53708] dark:text-[#E06A3B]">
              D9 Navamsha ({report.navamshaHarmony.harmonyLabel}):
            </strong>{' '}
            {report.navamshaHarmony.detail}
          </p>
        </div>

        {/* Complete 10-Point South Indian Dasha Porutham */}
        <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 sm:p-6 space-y-4 md:col-span-2">
          <div className="flex flex-wrap items-end justify-between gap-2 pb-3 border-b border-[#E4DDD0] dark:border-[#2C2722]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
                <span lang="sa">दश पोरुत्तम्</span> · South Indian Tradition
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Complete 10-Point Dasha Porutham
              </h3>
            </div>
            <p className="text-sm font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
              {report.southIndianChecks.dashaPoruthamPassed} / 10 Poruthams Matched
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {report.southIndianChecks.dashaPorutham.map((item) => {
              const tone =
                item.status === 'Uttama'
                  ? 'text-[#15803D] dark:text-[#4ADE80]'
                  : item.status === 'Madhyama'
                    ? 'text-[#B45309] dark:text-[#FBBF24]'
                    : 'text-[#B91C1C] dark:text-[#F87171]';
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E4DDD0]/85 dark:border-[#2C2722] bg-[#F9F6F0]/65 dark:bg-[#141210] p-3.5 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {item.name}
                    </p>
                    <span className={`text-[11px] font-semibold shrink-0 ${tone}`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
                    <span lang="sa">{item.sanskrit}</span>
                    {item.essential ? ' · Key' : ''}
                  </p>
                  <p className="text-[11px] text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Visual Vedic Birth Charts (D1 Rasi / D9 Navamsha + South / North Style Toggle) */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
              {chartDivision === 'D9' ? 'Navamsha Chakra (D9 — Marital Dharma)' : 'Janma Rasi Kundali (D1)'}
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Bride &amp; Groom Planetary Birth Charts
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Choose D1 Rasi or D9 Navamsha chart"
              className="inline-flex items-center rounded-xl bg-[#F2EDE3] dark:bg-[#24201C] p-1"
            >
              <button
                type="button"
                onClick={() => setChartDivision('D1')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  chartDivision === 'D1'
                    ? 'bg-white dark:bg-[#141210] text-[#B53708] dark:text-[#E06A3B]'
                    : 'text-[#57534E] dark:text-[#BDB5AA]'
                }`}
              >
                D1 Rasi
              </button>
              <button
                type="button"
                onClick={() => setChartDivision('D9')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  chartDivision === 'D9'
                    ? 'bg-white dark:bg-[#141210] text-[#B53708] dark:text-[#E06A3B]'
                    : 'text-[#57534E] dark:text-[#BDB5AA]'
                }`}
              >
                D9 Navamsha
              </button>
            </div>

            <div
              role="group"
              aria-label="Choose Kundali chart style"
              className="inline-flex items-center rounded-xl bg-[#F2EDE3] dark:bg-[#24201C] p-1"
            >
              <button
                type="button"
                onClick={() => setChartStyle('south')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  chartStyle === 'south'
                    ? 'bg-white dark:bg-[#141210] text-[#B53708] dark:text-[#E06A3B]'
                    : 'text-[#57534E] dark:text-[#BDB5AA]'
                }`}
              >
                South Indian
              </button>
              <button
                type="button"
                onClick={() => setChartStyle('north')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  chartStyle === 'north'
                    ? 'bg-white dark:bg-[#141210] text-[#B53708] dark:text-[#E06A3B]'
                    : 'text-[#57534E] dark:text-[#BDB5AA]'
                }`}
              >
                North Indian
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {chartStyle === 'south' ? (
            <>
              <SouthIndianChart profile={report.bride} roleLabel="Bride" division={chartDivision} />
              <SouthIndianChart profile={report.groom} roleLabel="Groom" division={chartDivision} />
            </>
          ) : (
            <>
              <NorthIndianChart profile={report.bride} roleLabel="Bride" division={chartDivision} />
              <NorthIndianChart profile={report.groom} roleLabel="Groom" division={chartDivision} />
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E4DDD0]/75 dark:border-[#2C2722]">
          <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
            Legend: Lg = Lagna · Su = Surya · Mo = Chandra · Ma = Mangala · Me =
            Budha · Ju = Guru · Ve = Shukra · Sa = Shani · Ra = Rahu · Ke = Ketu
          </p>
          <button
            type="button"
            onClick={() => setShowPlanetaryTable((v) => !v)}
            className="text-xs font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
          >
            {showPlanetaryTable ? 'Hide Sidereal Degrees Table' : 'Show Sidereal Degrees & D9 Table →'}
          </button>
        </div>

        {showPlanetaryTable && (
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  <th className="py-2.5 px-3 font-semibold">Graha</th>
                  <th className="py-2.5 px-3 font-semibold">{report.bride.name} (D1 · Deg · Nakshatra)</th>
                  <th className="py-2.5 px-3 font-semibold">D9</th>
                  <th className="py-2.5 px-3 font-semibold">{report.groom.name} (D1 · Deg · Nakshatra)</th>
                  <th className="py-2.5 px-3 font-semibold">D9</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DDD0]/70 dark:divide-[#2C2722]">
                {report.bride.planetsTable.map((bp, idx) => {
                  const gp = report.groom.planetsTable[idx];
                  return (
                    <tr key={bp.id} className="hover:bg-[#F9F6F0]/50 dark:hover:bg-[#211D19]/50">
                      <td className="py-2 px-3 font-semibold text-[#1C1917] dark:text-[#F4EFE6] whitespace-nowrap">
                        {bp.name} <span lang="sa" className="font-normal text-[#78716C] dark:text-[#A8A095]">({bp.sanskrit})</span>
                      </td>
                      <td className="py-2 px-3 text-[#44403C] dark:text-[#D6CFC5] tabular-nums">
                        {bp.rasiName} {bp.degreeInRasi} · {bp.nakshatraName} P{bp.pada}
                      </td>
                      <td className="py-2 px-3 font-medium text-[#B53708] dark:text-[#E06A3B]">
                        {bp.navamshaRasiName}
                      </td>
                      <td className="py-2 px-3 text-[#44403C] dark:text-[#D6CFC5] tabular-nums">
                        {gp.rasiName} {gp.degreeInRasi} · {gp.nakshatraName} P{gp.pada}
                      </td>
                      <td className="py-2 px-3 font-medium text-[#B53708] dark:text-[#E06A3B]">
                        {gp.navamshaRasiName}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Personalized Vedic Remedies (Shanti Parihara) & Vivaha Guidance */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#181512] p-6 sm:p-8 space-y-4">
        <h2 className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
          <Sparkles className="w-5 h-5 text-[#B53708] dark:text-[#E06A3B]" />
          <span>Vedic Shanti Remedies &amp; Auspicious Guidance</span>
        </h2>

        <ul className="space-y-2.5 text-sm text-[#44403C] dark:text-[#D6CFC5]">
          {report.remedies.map((rem, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
              <span
                aria-hidden="true"
                className="text-[#B53708] dark:text-[#E06A3B] font-serif font-bold mt-0.5"
              >
                ·
              </span>
              <span>{rem}</span>
            </li>
          ))}
        </ul>

        <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-1 text-xs text-[#78716C] dark:text-[#A8A095]">
          {report.auspiciousGuidance.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
