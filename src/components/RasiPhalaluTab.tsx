import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Clock,
  Compass,
  Gem,
  Hash,
  Loader2,
  Moon,
  RefreshCw,
  Search,
  Sparkles,
  Square,
  Star,
  Sun,
  Sunrise,
  Sunset,
  UserCheck,
  Volume2,
  X,
} from 'lucide-react';
import { RASI_GEMSTONE_GUIDES } from '../data/dobAstroNumerologyEngine';
import {
  computeAllRasiDailyGlance,
  computeDailyPanchangam,
  computeLiveGocharaForRasi,
  computeRasiForecast,
  findRasiByNameSyllable,
  getFestivalsForDate,
  getFestivalsForMonth,
  getLocalizedRasiName,
  HINDU_FESTIVALS,
  parseDateKey,
  RASI_PROFILES,
  toDateKey,
  type PhalaluHorizon,
  type RasiId,
} from '../data/panchangamEngine';
import type { LanguageCode } from '../i18n/translations';
import { getWellnessAndReaderCopy } from '../i18n/wellnessAndReaderTranslations';
import { useDynamicTranslations } from '../utils/batchTranslate';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';
import {
  DobFutureGuidancePanel,
  NumerologyCalculatorPanel,
  RasiGemstoneGuidePanel,
} from './DobNumerologyGemstonePanels';
import {
  JapaMalaCounterPanel,
  RasiNakshatraFinderPanel,
} from './RasiNakshatraAndJapaPanels';

interface RasiPhalaluTabProps {
  language: LanguageCode;
}

const WEEKDAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LOCAL_RASI_KEY = 'onlydevotional9_selected_rasi_v1';
const LOCAL_GUIDANCE_CACHE_KEY = 'onlydevotional9_rasi_guidance_v1';
const LOCAL_DOB_KEY = 'onlydevotional9_dob_v1';
const LOCAL_CITY_KEY = 'onlydevotional9_city_v1';

interface DailySpiritualGuidance {
  guidance: string;
  practice: string;
  affirmation: string;
}

function loadSavedGuidanceCache(): Record<string, DailySpiritualGuidance> {
  try {
    const raw = localStorage.getItem(LOCAL_GUIDANCE_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function persistGuidanceCache(cache: Record<string, DailySpiritualGuidance>) {
  try {
    const entries = Object.entries(cache).slice(-36);
    localStorage.setItem(
      LOCAL_GUIDANCE_CACHE_KEY,
      JSON.stringify(Object.fromEntries(entries))
    );
  } catch {
    // ignore quota errors
  }
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function RasiPhalaluTab({ language }: RasiPhalaluTabProps) {
  const copy = useMemo(() => getWellnessAndReaderCopy(language), [language]);

  const [selectedDateKey, setSelectedDateKey] = useState<string>(() =>
    toDateKey(new Date())
  );
  const selectedDate = useMemo(
    () => parseDateKey(selectedDateKey),
    [selectedDateKey]
  );

  const [calendarYear, setCalendarYear] = useState<number>(() =>
    new Date().getFullYear()
  );
  const [calendarMonth, setCalendarMonth] = useState<number>(() =>
    new Date().getMonth()
  ); // 0..11

  const [subTab, setSubTab] = useState<
    | 'phalalu'
    | 'rasi-nakshatra'
    | 'japa-mala'
    | 'dob-future'
    | 'numerology'
    | 'gemstones'
    | 'panchangam'
    | 'calendar'
  >('phalalu');
  const [japaMantraHandoff, setJapaMantraHandoff] = useState<{
    text: string;
    label: string;
  } | null>(null);
  const [dob, setDob] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_DOB_KEY);
      if (saved && /^\d{4}-\d{2}-\d{2}$/.test(saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return '1995-08-15';
  });
  const [birthTime, setBirthTime] = useState<string>('');
  const [cityId, setCityId] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_CITY_KEY);
      if (saved) return saved;
    } catch {
      // ignore storage errors
    }
    return 'hyderabad';
  });
  const [fullName, setFullName] = useState<string>('');

  const handleChangeDob = (nextDob: string) => {
    setDob(nextDob);
    try {
      localStorage.setItem(LOCAL_DOB_KEY, nextDob);
    } catch {
      // ignore storage errors
    }
  };

  const handleChangeCityId = (nextCityId: string) => {
    setCityId(nextCityId);
    try {
      localStorage.setItem(LOCAL_CITY_KEY, nextCityId);
    } catch {
      // ignore storage errors
    }
  };
  const [selectedRasiId, setSelectedRasiId] = useState<RasiId>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_RASI_KEY) as RasiId | null;
      if (saved && RASI_PROFILES.some((r) => r.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return 'mesha';
  });
  const [horizon, setHorizon] = useState<PhalaluHorizon>('daily');
  const [festivalQuery, setFestivalQuery] = useState('');
  const [rasiTabSearch, setRasiTabSearch] = useState('');
  const [quickNameInput, setQuickNameInput] = useState('');
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );
  const [guidanceCache, setGuidanceCache] = useState<
    Record<string, DailySpiritualGuidance>
  >(() => loadSavedGuidanceCache());
  const [guidanceLoading, setGuidanceLoading] = useState(false);
  const [guidanceError, setGuidanceError] = useState<string | null>(null);
  const [guidanceRequestNonce, setGuidanceRequestNonce] = useState(0);
  const forceRefreshKeyRef = useRef<string | null>(null);

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  const handleSelectRasi = (id: RasiId) => {
    setSelectedRasiId(id);
    try {
      localStorage.setItem(LOCAL_RASI_KEY, id);
    } catch {
      // ignore
    }
  };

  const shiftDateByDays = (delta: number) => {
    const next = new Date(selectedDate);
    next.setDate(next.getDate() + delta);
    setSelectedDateKey(toDateKey(next));
    setCalendarYear(next.getFullYear());
    setCalendarMonth(next.getMonth());
  };

  const jumpToDateKey = (dateKey: string) => {
    const d = parseDateKey(dateKey);
    setSelectedDateKey(dateKey);
    setCalendarYear(d.getFullYear());
    setCalendarMonth(d.getMonth());
  };

  const panchangam = useMemo(
    () => computeDailyPanchangam(selectedDate),
    [selectedDate]
  );
  const selectedDateFestivals = useMemo(
    () => getFestivalsForDate(selectedDateKey),
    [selectedDateKey]
  );

  const selectedRasi = useMemo(
    () => RASI_PROFILES.find((r) => r.id === selectedRasiId) || RASI_PROFILES[0],
    [selectedRasiId]
  );

  const activeForecast = useMemo(
    () => computeRasiForecast(selectedRasi, panchangam, horizon, language),
    [selectedRasi, panchangam, horizon, language]
  );

  // Compute entire visible month's calendar cells with live Tithi & Festival badges
  const calendarCells = useMemo(() => {
    const firstDay = new Date(calendarYear, calendarMonth, 1, 12, 0, 0);
    const startWeekday = firstDay.getDay();
    const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
    const cells: Array<{
      dateKey: string;
      dayNum: number;
      tithiName: string;
      pakshaShort: 'S' | 'K';
      isPurnima: boolean;
      isAmavasya: boolean;
      isEkadashi: boolean;
      festivals: ReturnType<typeof getFestivalsForDate>;
    } | null> = [];

    for (let i = 0; i < startWeekday; i++) {
      cells.push(null);
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(calendarYear, calendarMonth, d, 12, 0, 0);
      const key = toDateKey(dt);
      const p = computeDailyPanchangam(dt);
      cells.push({
        dateKey: key,
        dayNum: d,
        tithiName: p.tithiName,
        pakshaShort: p.paksha === 'Shukla Paksha' ? 'S' : 'K',
        isPurnima: p.tithiNumber === 15,
        isAmavasya: p.tithiNumber === 30,
        isEkadashi: p.tithiNumber === 11 || p.tithiNumber === 26,
        festivals: getFestivalsForDate(key),
      });
    }
    return cells;
  }, [calendarYear, calendarMonth]);

  const monthFestivals = useMemo(
    () => getFestivalsForMonth(calendarYear, calendarMonth + 1),
    [calendarYear, calendarMonth]
  );

  const filteredAllFestivals = useMemo(() => {
    const q = festivalQuery.trim().toLowerCase();
    return HINDU_FESTIVALS.filter((f) => {
      if (!q) return f.date.startsWith(String(calendarYear));
      return (
        f.name.toLowerCase().includes(q) ||
        f.sanskrit.toLowerCase().includes(q) ||
        f.deity.toLowerCase().includes(q) ||
        f.tithiNote.toLowerCase().includes(q) ||
        f.significance.toLowerCase().includes(q)
      );
    });
  }, [festivalQuery, calendarYear]);

  // Dynamic multilingual translation for active Panchangam, active Rasi Forecast, and Festivals
  const translatableEntries = useMemo(() => {
    const forecastEntry = {
      id: `forecast-${selectedRasi.id}-${horizon}-${activeForecast.transitHouse}-${panchangam.tithiNumber}`,
      fields: {
        ratingLabel: activeForecast.ratingLabel,
        transitSummary: activeForecast.transitSummary,
        overview: activeForecast.overview,
        careerFinance: activeForecast.careerFinance,
        familyHealth: activeForecast.familyHealth,
        remedy: activeForecast.remedy,
      },
    };

    const panchangamEntry = {
      id: `panchang-${selectedDateKey}`,
      fields: {
        tithi: `${panchangam.paksha} ${panchangam.tithiName}`,
        nakshatra: `${panchangam.nakshatraName} (Pada ${panchangam.nakshatraPada})`,
        vara: `${panchangam.vara.sanskritName} (${panchangam.vara.englishName})`,
        varaDeity: panchangam.vara.deity,
        yoga: panchangam.yogaName,
        karana: panchangam.karanaName,
        masa: `${panchangam.masaName} Masa`,
        observances: panchangam.observances.join(' ||| '),
      },
    };

    const rasiEntry = {
      id: `rasi-meta-${selectedRasi.id}`,
      fields: {
        rulingGraha: selectedRasi.rulingGraha,
        luckyColor: selectedRasi.luckyColor,
        deity: selectedRasi.deity,
      },
    };

    const visibleFestivals =
      subTab === 'calendar'
        ? filteredAllFestivals.slice(0, 12)
        : selectedDateFestivals;

    const festivalEntries = visibleFestivals.map((f) => ({
      id: `fest-${f.id}`,
      fields: {
        name: f.name,
        tithiNote: f.tithiNote,
        deity: f.deity,
        significance: f.significance,
      },
    }));

    return [forecastEntry, panchangamEntry, rasiEntry, ...festivalEntries];
  }, [
    selectedRasi,
    horizon,
    activeForecast,
    panchangam,
    selectedDateKey,
    subTab,
    filteredAllFestivals,
    selectedDateFestivals,
  ]);

  const priorityIds = useMemo(
    () => [
      `forecast-${selectedRasi.id}-${horizon}-${activeForecast.transitHouse}-${panchangam.tithiNumber}`,
      `panchang-${selectedDateKey}`,
      `rasi-meta-${selectedRasi.id}`,
    ],
    [selectedRasi.id, horizon, activeForecast.transitHouse, panchangam.tithiNumber, selectedDateKey]
  );

  const { translatedMap, isTranslating } = useDynamicTranslations(
    'rasi-phalalu-v2',
    language,
    translatableEntries,
    priorityIds
  );

  const forecastTrKey = `forecast-${selectedRasi.id}-${horizon}-${activeForecast.transitHouse}-${panchangam.tithiNumber}`;
  const fTr = language !== 'en' ? translatedMap[forecastTrKey] : undefined;
  const pTr = language !== 'en' ? translatedMap[`panchang-${selectedDateKey}`] : undefined;
  const rTr =
    language !== 'en' ? translatedMap[`rasi-meta-${selectedRasi.id}`] : undefined;

  const localizedPanchangam = {
    tithi: pTr?.tithi || `${panchangam.paksha} ${panchangam.tithiName}`,
    nakshatra:
      pTr?.nakshatra ||
      `${panchangam.nakshatraName} (Pada ${panchangam.nakshatraPada})`,
    vara:
      pTr?.vara ||
      `${panchangam.vara.sanskritName} (${panchangam.vara.englishName})`,
    varaDeity: pTr?.varaDeity || panchangam.vara.deity,
    yoga: pTr?.yoga || panchangam.yogaName,
    karana: pTr?.karana || panchangam.karanaName,
    masa: pTr?.masa || `${panchangam.masaName} Masa`,
    observances:
      pTr?.observances && pTr.observances.trim()
        ? pTr.observances
            .split('|||')
            .map((s) => s.trim())
            .filter(Boolean)
        : panchangam.observances,
  };

  const localizedForecast = {
    ratingLabel: fTr?.ratingLabel || activeForecast.ratingLabel,
    transitSummary: fTr?.transitSummary || activeForecast.transitSummary,
    overview: fTr?.overview || activeForecast.overview,
    careerFinance: fTr?.careerFinance || activeForecast.careerFinance,
    familyHealth: fTr?.familyHealth || activeForecast.familyHealth,
    remedy: fTr?.remedy || activeForecast.remedy,
  };

  const getRasiLabel = (r: (typeof RASI_PROFILES)[number]) =>
    getLocalizedRasiName(r, language);

  const guidanceKey = `${selectedDateKey}::${selectedRasi.id}::${panchangam.nakshatraName}::${panchangam.tithiName}::${language}`;
  const activeGuidance = guidanceCache[guidanceKey] || null;

  useEffect(() => {
    if (subTab !== 'phalalu') return;
    const isForced = forceRefreshKeyRef.current === guidanceKey;
    if (guidanceCache[guidanceKey] && !isForced) {
      setGuidanceError(null);
      setGuidanceLoading(false);
      return;
    }

    const controller = new AbortController();
    setGuidanceLoading(true);
    setGuidanceError(null);

    fetch('/api/rasi-guidance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        dateKey: selectedDateKey,
        rasiId: selectedRasi.id,
        rasiName: getLocalizedRasiName(selectedRasi, language),
        vedicRasiName: selectedRasi.name,
        rulingGraha: selectedRasi.rulingGraha,
        deity: selectedRasi.deity,
        nakshatra: panchangam.nakshatraName,
        nakshatraDeity: panchangam.nakshatraDeity,
        tithi: panchangam.tithiName,
        paksha: panchangam.paksha,
        vara: panchangam.vara.sanskritName,
        transitHouse: activeForecast.transitHouse,
        targetLanguage: language,
        forceRefresh: isForced,
      }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            typeof data?.error === 'string' && data.error.trim().length > 0
              ? data.error
              : 'Unable to fetch daily spiritual guidance.'
          );
        }
        if (typeof data?.guidance !== 'string' || !data.guidance.trim()) {
          throw new Error('Daily spiritual guidance was empty.');
        }
        const entry: DailySpiritualGuidance = {
          guidance: data.guidance.trim(),
          practice: typeof data.practice === 'string' ? data.practice.trim() : '',
          affirmation:
            typeof data.affirmation === 'string' ? data.affirmation.trim() : '',
        };
        if (forceRefreshKeyRef.current === guidanceKey) {
          forceRefreshKeyRef.current = null;
        }
        setGuidanceCache((prev) => {
          const next = { ...prev, [guidanceKey]: entry };
          persistGuidanceCache(next);
          return next;
        });
        setGuidanceError(null);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setGuidanceError(
          err instanceof Error
            ? err.message
            : 'Unable to fetch daily spiritual guidance right now.'
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setGuidanceLoading(false);
        }
      });

    return () => controller.abort();
  }, [
    subTab,
    guidanceKey,
    selectedDateKey,
    selectedRasi,
    panchangam.nakshatraName,
    panchangam.nakshatraDeity,
    panchangam.tithiName,
    panchangam.paksha,
    panchangam.vara.sanskritName,
    activeForecast.transitHouse,
    language,
    guidanceRequestNonce,
  ]);

  const handleRefreshGuidance = () => {
    forceRefreshKeyRef.current = guidanceKey;
    setGuidanceRequestNonce((n) => n + 1);
  };

  const formattedFullDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(language === 'en' ? 'en-IN' : `${language}-IN`, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).format(selectedDate);
    } catch {
      return selectedDate.toDateString();
    }
  }, [selectedDate, language]);

  const handleReadPanchangam = () => {
    const sourceId = `panchangam-read-${selectedDateKey}-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const text = [
      `${copy.rasiSubTabPanchangam} — ${formattedFullDate}.`,
      `${copy.rasiVaraLabel}: ${localizedPanchangam.vara}.`,
      `${copy.rasiTithiLabel}: ${localizedPanchangam.tithi}.`,
      `${copy.rasiNakshatraLabel}: ${localizedPanchangam.nakshatra}.`,
      `${copy.rasiYogaLabel}: ${localizedPanchangam.yoga}. ${copy.rasiKaranaLabel}: ${localizedPanchangam.karana}.`,
      `${copy.rasiMasaLabel}: ${localizedPanchangam.masa}.`,
      `${copy.rasiAbhijitMuhurta}: ${panchangam.abhijitMuhurta}. ${copy.rasiRahuKalam}: ${panchangam.vara.rahuKalam}.`,
      localizedPanchangam.observances.length > 0
        ? localizedPanchangam.observances.join(', ')
        : '',
    ]
      .filter(Boolean)
      .join('\n');

    sacredSpeechReader.readText({
      sourceId,
      title: `${copy.rasiSubTabPanchangam} · ${selectedDateKey}`,
      text,
      language,
    });
  };

  const handleReadForecast = () => {
    const sourceId = `rasi-forecast-${selectedRasi.id}-${horizon}-${selectedDateKey}-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const signName = getRasiLabel(selectedRasi);
    const text = [
      `${signName} — ${localizedForecast.ratingLabel}.`,
      activeGuidance
        ? `${copy.rasiGuidanceHeading}: ${activeGuidance.guidance}${
            activeGuidance.practice ? ` ${copy.rasiGuidancePracticeLabel}: ${activeGuidance.practice}` : ''
          }${activeGuidance.affirmation ? ` ${activeGuidance.affirmation}` : ''}`
        : '',
      `${copy.rasiOverviewLabel}: ${localizedForecast.overview}`,
      `${copy.rasiCareerLabel}: ${localizedForecast.careerFinance}`,
      `${copy.rasiHealthLabel}: ${localizedForecast.familyHealth}`,
      `${copy.rasiRemedyLabel}: ${localizedForecast.remedy}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    sacredSpeechReader.readText({
      sourceId,
      title: signName,
      text,
      language,
    });
  };

  const handleReadFestival = (fest: (typeof HINDU_FESTIVALS)[number]) => {
    const sourceId = `fest-read-${fest.id}-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const tr = language !== 'en' ? translatedMap[`fest-${fest.id}`] : undefined;
    const name = tr?.name || fest.name;
    const tithi = tr?.tithiNote || fest.tithiNote;
    const sig = tr?.significance || fest.significance;
    sacredSpeechReader.readText({
      sourceId,
      title: name,
      text: `${name}. ${fest.date}. ${tithi}. ${sig}`,
      language,
    });
  };

  const panchangReading =
    speechSnap.isActive &&
    speechSnap.sourceId === `panchangam-read-${selectedDateKey}-${language}`;
  const forecastReading =
    speechSnap.isActive &&
    speechSnap.sourceId ===
      `rasi-forecast-${selectedRasi.id}-${horizon}-${selectedDateKey}-${language}`;

  const todayKey = toDateKey(new Date());

  const rasiQuickSearchResults = useMemo(() => {
    const q = rasiTabSearch.trim().toLowerCase();
    if (!q) return [];
    const results: Array<{
      id: string;
      label: string;
      meta: string;
      action: () => void;
    }> = [];

    for (const r of RASI_PROFILES) {
      const hay = `${r.name} ${r.englishName} ${r.rulingGraha} ${r.deity} ${r.element} ${r.luckyColor}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: `rasi-${r.id}`,
          label: `${r.name} (${r.englishName}) — ${r.rulingGraha}`,
          meta: 'Rasi Phalalu Forecast',
          action: () => {
            handleSelectRasi(r.id);
            setSubTab('phalalu');
            setRasiTabSearch('');
          },
        });
      }
    }

    for (const g of Object.values(RASI_GEMSTONE_GUIDES)) {
      const rasiObj = RASI_PROFILES.find((r) => r.id === g.rasiId);
      const rasiLabel = rasiObj ? `${rasiObj.name} (${rasiObj.englishName})` : g.rasiId;
      const hay = `${g.primaryGem} ${g.hindiName} ${g.sanskritName} ${rasiLabel} ${g.rulingGraha} ${g.uparatnaSubstitutes.join(' ')}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: `gem-${g.rasiId}`,
          label: `${g.primaryGem} (${g.hindiName}) — ${rasiLabel}`,
          meta: 'Best-Suit Gem Guide',
          action: () => {
            handleSelectRasi(g.rasiId);
            setSubTab('gemstones');
            setRasiTabSearch('');
          },
        });
      }
    }

    const toolMatches: Array<{
      id: string;
      label: string;
      meta: string;
      keywords: string;
      tab: typeof subTab;
    }> = [
      { id: 't-rn', label: 'Rasi & Nakshatra Calculator + Daily Guidance', meta: 'Birth Tool', keywords: 'rasi nakshatra pada lagna tara bala calculator birth time place', tab: 'rasi-nakshatra' },
      { id: 't-japa', label: '108-Bead Sacred Japa Mala Counter', meta: 'Mantra Sadhana', keywords: 'japa mala 108 bead counter rudraksha tulsi chant mantra', tab: 'japa-mala' },
      { id: 't-dob', label: 'Date of Birth Future Predictions & Dasha', meta: 'DOB Jyotisha', keywords: 'dob date of birth future prediction mahadasha transit career', tab: 'dob-future' },
      { id: 't-num', label: 'Vedic & Chaldean Numerology (Mulank, Bhagyank, Lo Shu)', meta: 'Anka Shastra', keywords: 'numerology mulank bhagyank lo shu grid name number', tab: 'numerology' },
      { id: 't-pan', label: 'Daily Panchangam (Tithi, Nakshatra, Rahu Kalam, Abhijit)', meta: 'Panchangam', keywords: 'panchangam tithi rahu kalam abhijit muhurta sunrise sunset', tab: 'panchangam' },
    ];
    for (const tm of toolMatches) {
      if (tm.keywords.includes(q) || tm.label.toLowerCase().includes(q)) {
        results.push({
          id: tm.id,
          label: tm.label,
          meta: tm.meta,
          action: () => {
            setSubTab(tm.tab);
            setRasiTabSearch('');
          },
        });
      }
    }

    for (const f of HINDU_FESTIVALS) {
      const hay = `${f.name} ${f.date} ${f.tithiNote} ${f.significance}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: `fest-${f.id}`,
          label: `${f.name} (${f.date})`,
          meta: 'Hindu Festival Calendar',
          action: () => {
            jumpToDateKey(f.date);
            setFestivalQuery(f.name);
            setSubTab('calendar');
            setRasiTabSearch('');
          },
        });
      }
    }

    return results.slice(0, 8);
  }, [rasiTabSearch]);

  return (
    <section
      aria-label={copy.rasiTitle}
      className="max-w-[1200px] mx-auto px-6 py-10 space-y-8"
    >
      {/* Editorial Almanac Header + Date Selector */}
      <div className="border-b border-[#E4DDD0] dark:border-[#2C2722] pb-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B53708] dark:text-[#E06A3B] flex items-center gap-2">
            <Sun className="w-4 h-4" />
            <span>{copy.rasiKicker}</span>
          </p>
          {language !== 'en' && isTranslating && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#B53708] dark:text-[#E06A3B]">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span>{copy.medTranslatingNote}</span>
            </span>
          )}
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F4EFE6]">
              {copy.rasiTitle}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
              {copy.rasiSubtitle}
            </p>
          </div>

          {/* Crisp Date Stepper + Native Date Picker + Listen Panchangam */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
              <button
                type="button"
                onClick={() => shiftDateByDays(-1)}
                aria-label="Previous day"
                className="px-2.5 py-2 text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <input
                type="date"
                value={selectedDateKey}
                onChange={(e) => {
                  if (e.target.value) jumpToDateKey(e.target.value);
                }}
                aria-label="Select Panchangam date"
                className="px-2 py-1.5 text-xs font-medium tabular-nums bg-transparent text-[#1C1917] dark:text-[#F4EFE6] border-x border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none cursor-pointer"
              />
              <button
                type="button"
                onClick={() => shiftDateByDays(1)}
                aria-label="Next day"
                className="px-2.5 py-2 text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {selectedDateKey !== todayKey && (
              <button
                type="button"
                onClick={() => jumpToDateKey(todayKey)}
                className="px-3 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] cursor-pointer whitespace-nowrap"
              >
                {copy.rasiTodayBtn}
              </button>
            )}

            <button
              type="button"
              onClick={handleReadPanchangam}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                panchangReading
                  ? 'border-[#B53708] bg-[#B53708] text-white'
                  : 'border-[#B53708]/50 bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B]/50 dark:bg-[#E06A3B]/15 dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
              }`}
            >
              {panchangReading ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>
                {panchangReading ? copy.stopReading : copy.readPageAloud}
              </span>
            </button>
          </div>
        </div>

        {/* Unified Rasi Phalalu & Panchangam Search Bar */}
        <div className="relative max-w-2xl pt-2">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#78716C] absolute left-3.5 top-[calc(50%+4px)] -translate-y-1/2 pointer-events-none"
          />
          <label htmlFor="rasi-tab-search" className="sr-only">
            Search Rasi, Gemstone, Festival, Japa Mala, Numerology, or Panchangam
          </label>
          <input
            id="rasi-tab-search"
            type="search"
            value={rasiTabSearch}
            onChange={(e) => setRasiTabSearch(e.target.value)}
            placeholder="Search any Rasi (Mesha, Vrishchika), Gem (Pukhraj, Neelam), Festival (Ekadashi, Shivaratri), Japa Mala, or Numerology..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
          />
          {rasiTabSearch && (
            <button
              type="button"
              aria-label="Clear Rasi search"
              onClick={() => setRasiTabSearch('')}
              className="absolute right-2.5 top-[calc(50%+4px)] -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          {rasiTabSearch.trim() && (
            <div className="mt-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] shadow-sm overflow-hidden">
              {rasiQuickSearchResults.length === 0 ? (
                <p className="px-4 py-3 text-xs text-[#78716C] dark:text-[#A8A095]">
                  No matching Rasi, gemstone, festival, or astrology tool found for “{rasiTabSearch}”.
                </p>
              ) : (
                rasiQuickSearchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-[#FAF4E8] dark:hover:bg-[#231D16] transition-colors cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] truncate">
                      {item.label}
                    </span>
                    <span className="text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B] whitespace-nowrap shrink-0">
                      {item.meta} →
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Above-the-Fold Pancha-Anga Highlight Strip (Tithi · Nakshatra · Vara · Yoga · Karana) */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
        <div className="px-5 py-3.5 sm:px-6 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/75 dark:bg-[#141210]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {formattedFullDate}
            </span>
            <span aria-hidden="true" className="text-[#A8A29E]">
              ·
            </span>
            <span className="text-[#B53708] dark:text-[#E06A3B] font-medium">
              {panchangam.samvatsara}
            </span>
            <span aria-hidden="true" className="text-[#A8A29E]">
              ·
            </span>
            <span className="text-[#57534E] dark:text-[#BDB5AA]">
              {localizedPanchangam.masa}
            </span>
          </div>
          <div className="flex items-center gap-3 tabular-nums text-[#57534E] dark:text-[#BDB5AA]">
            <span className="inline-flex items-center gap-1">
              <Sunrise className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              {panchangam.sunrise}
            </span>
            <span className="inline-flex items-center gap-1">
              <Sunset className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              {panchangam.sunset}
            </span>
          </div>
        </div>

        {/* 5 Limbs of Panchangam (Hairline-Divided Grid, Zero Pills) */}
        <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#E4DDD0] dark:divide-[#2C2722]">
          <div className="p-4 sm:p-5">
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              {copy.rasiTithiLabel}
            </dt>
            <dd className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
              {localizedPanchangam.tithi}
            </dd>
            <dd className="mt-0.5 text-xs text-[#78716C] dark:text-[#A8A095] font-devanagari">
              {panchangam.tithiSanskrit} · {panchangam.tithiProgressPct}%
            </dd>
          </div>

          <div className="p-4 sm:p-5">
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              {copy.rasiNakshatraLabel}
            </dt>
            <dd className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
              {localizedPanchangam.nakshatra}
            </dd>
            <dd className="mt-0.5 text-xs text-[#78716C] dark:text-[#A8A095]">
              <span className="font-devanagari">{panchangam.nakshatraSanskrit}</span> ·{' '}
              {panchangam.nakshatraLord}
            </dd>
          </div>

          <div className="p-4 sm:p-5">
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              {copy.rasiVaraLabel}
            </dt>
            <dd className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
              {localizedPanchangam.vara}
            </dd>
            <dd className="mt-0.5 text-xs text-[#78716C] dark:text-[#A8A095]">
              {panchangam.vara.rulingGraha}
            </dd>
          </div>

          <div className="p-4 sm:p-5">
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              {copy.rasiYogaLabel}
            </dt>
            <dd className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
              {localizedPanchangam.yoga}
            </dd>
            <dd className="mt-0.5 text-xs text-[#78716C] dark:text-[#A8A095] font-devanagari">
              {panchangam.yogaSanskrit}
            </dd>
          </div>

          <div className="p-4 sm:p-5 col-span-2 sm:col-span-1">
            <dt className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
              {copy.rasiKaranaLabel}
            </dt>
            <dd className="mt-1 font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
              {localizedPanchangam.karana}
            </dd>
            <dd className="mt-0.5 text-xs text-[#78716C] dark:text-[#A8A095]">
              {copy.rasiMoonSignLabel}: {getRasiLabel(panchangam.chandraRasi)}
            </dd>
          </div>
        </dl>

        {/* Active Date Festivals / Lunar Vrata Banner */}
        {(selectedDateFestivals.length > 0 ||
          localizedPanchangam.observances.length > 0) && (
          <div className="px-5 py-3 sm:px-6 border-t border-[#E4DDD0] dark:border-[#2C2722] bg-[#B53708]/5 dark:bg-[#E06A3B]/10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
            {selectedDateFestivals.map((fest) => {
              const tr =
                language !== 'en' ? translatedMap[`fest-${fest.id}`] : undefined;
              return (
                <span
                  key={fest.id}
                  className="font-semibold text-[#B53708] dark:text-[#E06A3B]"
                >
                  {tr?.name || fest.name}
                </span>
              );
            })}
            {localizedPanchangam.observances.map((obs, idx) => (
              <span
                key={idx}
                className="text-[#44403C] dark:text-[#D6CFC5] font-medium"
              >
                {selectedDateFestivals.length > 0 || idx > 0 ? '· ' : ''}
                {obs}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Primary Segmented Switcher: Rasi Phalalu | Daily Panchangam | Calendar & Festivals */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Rasi Phalalu sections"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'phalalu'}
            onClick={() => setSubTab('phalalu')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'phalalu'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>{copy.rasiSubTabPhalalu}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'rasi-nakshatra'}
            onClick={() => setSubTab('rasi-nakshatra')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'rasi-nakshatra'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Star className="w-4 h-4" />
            <span>Rasi &amp; Nakshatra</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'japa-mala'}
            onClick={() => setSubTab('japa-mala')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'japa-mala'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <CircleDot className="w-4 h-4" />
            <span>Japa Mala (108)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'dob-future'}
            onClick={() => setSubTab('dob-future')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'dob-future'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>DOB Future</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'numerology'}
            onClick={() => setSubTab('numerology')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'numerology'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Hash className="w-4 h-4" />
            <span>Numerology</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'gemstones'}
            onClick={() => setSubTab('gemstones')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'gemstones'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Gem className="w-4 h-4" />
            <span>Rasi Gemstones</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'panchangam'}
            onClick={() => setSubTab('panchangam')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'panchangam'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Moon className="w-4 h-4" />
            <span>{copy.rasiSubTabPanchangam}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={subTab === 'calendar'}
            onClick={() => setSubTab('calendar')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
              subTab === 'calendar'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <CalendarIcon className="w-4 h-4" />
            <span>{copy.rasiSubTabCalendar}</span>
          </button>
        </div>

        {/* Daily / Weekly / Monthly Horizon Toggle when on Rasi Phalalu */}
        {subTab === 'phalalu' && (
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722]">
            {(
              [
                { id: 'daily', label: copy.rasiDaily },
                { id: 'weekly', label: copy.rasiWeekly },
                { id: 'monthly', label: copy.rasiMonthly },
              ] as const
            ).map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setHorizon(h.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  horizon === h.id
                    ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                    : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                {h.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ====================================================================
          SUB-TAB 1: 12 RASI PHALALU (VEDIC HOROSCOPE)
         ==================================================================== */}
      {subTab === 'phalalu' && (() => {
        const liveGochara = computeLiveGocharaForRasi(selectedRasi, selectedDate);
        const allRasiGlance = computeAllRasiDailyGlance(panchangam, selectedDate);
        const nameMatchedRasi = quickNameInput.trim().length >= 1
          ? findRasiByNameSyllable(quickNameInput)
          : null;

        return (
        <div className="space-y-8">
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                {copy.rasiSelectSignPrompt}
              </h2>

              {/* Instant Name-Syllable (Akshara) Rasi Finder */}
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={quickNameInput}
                  onChange={(e) => setQuickNameInput(e.target.value)}
                  placeholder="Find Rasi by name (e.g. Ramesh, Lakshmi)..."
                  aria-label="Find Janma Rasi by starting name syllable"
                  className="w-60 px-3 py-1.5 rounded-xl text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
                />
                {nameMatchedRasi && (
                  <button
                    type="button"
                    onClick={() => {
                      handleSelectRasi(nameMatchedRasi.id);
                      setQuickNameInput('');
                    }}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#B53708] hover:bg-[#962D06] text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {nameMatchedRasi.symbol} {getRasiLabel(nameMatchedRasi)} →
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {allRasiGlance.map((item) => {
                const r = item.rasi;
                const active = r.id === selectedRasi.id;
                const label = getRasiLabel(r);
                const isCaution = item.status === 'Chandrashtama';
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleSelectRasi(r.id)}
                    aria-pressed={active}
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#B53708] bg-[#B53708]/10 dark:border-[#E06A3B] dark:bg-[#E06A3B]/15'
                        : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] hover:border-[#B53708]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xl leading-none text-[#B53708] dark:text-[#E06A3B]">
                        {r.symbol}
                      </span>
                      <span
                        className={`text-[10px] font-semibold tabular-nums ${
                          isCaution
                            ? 'text-[#B91C1C] dark:text-[#F87171]'
                            : item.overallScore >= 75
                              ? 'text-[#15803D] dark:text-[#4ADE80]'
                              : 'text-[#78716C] dark:text-[#A8A095]'
                        }`}
                      >
                        H{item.moonHouse} · {item.overallScore}%
                      </span>
                    </div>
                    <p
                      className={`mt-2 font-serif text-base font-semibold leading-snug ${
                        active
                          ? 'text-[#B53708] dark:text-[#E06A3B]'
                          : 'text-[#1C1917] dark:text-[#F4EFE6]'
                      }`}
                    >
                      {label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#78716C] dark:text-[#A8A095] truncate">
                      {isCaution ? 'Chandrashtama · Mindful' : r.namaksharalu.split(',').slice(0, 4).join(',')}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Rasi Full Editorial Forecast Card */}
          <article className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-col md:flex-row md:items-start justify-between gap-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] dark:text-[#A8A095]">
                  <span className="font-semibold text-[#B53708] dark:text-[#E06A3B]">
                    {localizedForecast.ratingLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {copy.rasiTransitNote}: {localizedForecast.transitSummary}
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] flex items-center gap-3">
                  <span className="text-[#B53708] dark:text-[#E06A3B]">
                    {selectedRasi.symbol}
                  </span>
                  <span>{getRasiLabel(selectedRasi)}</span>
                </h2>
                <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                  <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                    {copy.rasiNamaksharalu}:
                  </strong>{' '}
                  {selectedRasi.namaksharalu} ·{' '}
                  <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                    {copy.rasiRulingPlanet}:
                  </strong>{' '}
                  {rTr?.rulingGraha || selectedRasi.rulingGraha}
                </p>
              </div>

              <button
                type="button"
                onClick={handleReadForecast}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  forecastReading
                    ? 'border-[#B53708] bg-[#B53708] text-white'
                    : 'border-[#B53708]/50 bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B]/50 dark:bg-[#E06A3B]/15 dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
                }`}
              >
                {forecastReading ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" />
                )}
                <span>
                  {forecastReading ? copy.stopReading : copy.readAloud}
                </span>
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Daily Spiritual Guidance Snippet (Tailored to Rasi + Current Nakshatra & Tithi) */}
              <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/80 dark:bg-[#141210]/70 p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{copy.rasiGuidanceHeading}</span>
                    </span>
                    <span aria-hidden="true" className="text-[#A8A29E] text-xs">
                      ·
                    </span>
                    <span className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                      {localizedPanchangam.nakshatra} · {localizedPanchangam.tithi}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleRefreshGuidance}
                    disabled={guidanceLoading}
                    aria-label={copy.rasiGuidanceRefresh}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] dark:hover:text-[#E06A3B] disabled:opacity-50 cursor-pointer transition-colors"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${guidanceLoading ? 'animate-spin' : ''}`}
                    />
                    <span>{copy.rasiGuidanceRefresh}</span>
                  </button>
                </div>

                {guidanceLoading && !activeGuidance ? (
                  <div className="flex items-center gap-2.5 py-2 text-sm text-[#57534E] dark:text-[#BDB5AA]">
                    <Loader2 className="w-4 h-4 animate-spin text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                    <span>{copy.rasiGuidanceLoading}</span>
                  </div>
                ) : guidanceError && !activeGuidance ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 py-1 text-sm text-[#9A2E06] dark:text-[#FCA5A5]">
                    <span>{guidanceError}</span>
                    <button
                      type="button"
                      onClick={handleRefreshGuidance}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[#B53708]/40 text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer"
                    >
                      {copy.rasiGuidanceRetry}
                    </button>
                  </div>
                ) : activeGuidance ? (
                  <div className="space-y-3">
                    <p className="font-serif text-base sm:text-lg leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
                      {activeGuidance.guidance}
                    </p>
                    {(activeGuidance.practice || activeGuidance.affirmation) && (
                      <div className="pt-3 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        {activeGuidance.practice && (
                          <p className="text-[#44403C] dark:text-[#D6CFC5]">
                            <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                              {copy.rasiGuidancePracticeLabel}:
                            </strong>{' '}
                            {activeGuidance.practice}
                          </p>
                        )}
                        {activeGuidance.affirmation && (
                          <p className="italic text-[#B53708] dark:text-[#E06A3B] sm:text-right shrink-0">
                            “{activeGuidance.affirmation}”
                          </p>
                        )}
                      </div>
                    )}
                    {guidanceError && (
                      <p className="text-xs text-[#9A2E06] dark:text-[#FCA5A5]">
                        {guidanceError}
                      </p>
                    )}
                  </div>
                ) : null}
              </div>

              {/* Primary Spiritual & Daily Outlook */}
              <div className="max-w-3xl">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B] mb-2">
                  {copy.rasiOverviewLabel}
                </h3>
                <p className="text-base leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
                  {localizedForecast.overview}
                </p>
              </div>

              {/* 3-Column Guidance Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095] mb-2">
                    {copy.rasiCareerLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#44403C] dark:text-[#D6CFC5]">
                    {localizedForecast.careerFinance}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095] mb-2">
                    {copy.rasiHealthLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#44403C] dark:text-[#D6CFC5]">
                    {localizedForecast.familyHealth}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B] mb-2">
                    {copy.rasiRemedyLabel}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
                    {localizedForecast.remedy}
                  </p>
                </div>
              </div>

              {/* Gochara Transit Strength: 4 Life-Area Meters + Chandrashtama / Sade Sati / Guru Bala */}
              <div className="pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                    Live Gochara Strength · Overall {liveGochara.overallScore}%
                  </span>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#57534E] dark:text-[#BDB5AA]">
                    {liveGochara.chandrashtama && (
                      <span className="font-semibold text-[#B91C1C] dark:text-[#F87171]">
                        Chandrashtama Active (Moon 8th)
                      </span>
                    )}
                    {liveGochara.sadeSatiStatus && (
                      <span className="font-medium text-[#B45309] dark:text-[#FBBF24]">
                        {liveGochara.sadeSatiStatus}
                      </span>
                    )}
                    <span className={liveGochara.guruBala ? 'font-semibold text-[#15803D] dark:text-[#4ADE80]' : ''}>
                      {liveGochara.guruBala ? 'Guru Bala Active' : 'Neutral Guru Transit'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {liveGochara.lifeAreas.map((area) => {
                    const barColor =
                      area.score >= 78
                        ? 'bg-[#15803D] dark:bg-[#22C55E]'
                        : area.score >= 62
                          ? 'bg-[#B53708] dark:bg-[#E06A3B]'
                          : 'bg-[#D97706] dark:bg-[#F59E0B]';
                    return (
                      <div
                        key={area.id}
                        className="rounded-xl border border-[#E4DDD0]/85 dark:border-[#2C2722] bg-[#F9F6F0]/65 dark:bg-[#141210] p-3.5 space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                            {area.label}
                          </span>
                          <span className="font-bold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                            {area.score}%
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#E8E0D2] dark:bg-[#2A2520] overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                            style={{ width: `${area.score}%` }}
                          />
                        </div>
                        <p className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
                          {area.verdict}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Lucky Attributes Hairline Footer */}
              <div className="pt-5 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                <span>
                  <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                    {copy.rasiLuckyColor}:
                  </strong>{' '}
                  {rTr?.luckyColor || selectedRasi.luckyColor}
                </span>
                <span>
                  <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                    {copy.rasiLuckyNumber}:
                  </strong>{' '}
                  <span className="tabular-nums font-semibold">
                    {selectedRasi.luckyNumber}
                  </span>
                </span>
                <span>
                  <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                    Deity:
                  </strong>{' '}
                  {rTr?.deity || selectedRasi.deity}
                </span>
                <span>
                  <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                    Mantra:
                  </strong>{' '}
                  <span className="italic">{selectedRasi.mantra}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                    Best-Suit Gem:
                  </strong>{' '}
                  <span>{RASI_GEMSTONE_GUIDES[selectedRasi.id].primaryGem}</span>
                  <button
                    type="button"
                    onClick={() => setSubTab('gemstones')}
                    className="font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                  >
                    (View Protocol →)
                  </button>
                </span>
              </div>
            </div>
          </article>

          {/* Live 9-Planet Sidereal Gochara (Navagraha Transit) Table for Selected Rasi */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
                  <span lang="sa">नवग्रह गोचर फलम्</span> · Lahiri Sidereal Transits
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Live 9-Planet Gochara for {getRasiLabel(selectedRasi)}
                </h3>
              </div>
              <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                {liveGochara.guruBalaNote}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                    <th className="py-3 px-5 font-semibold">Navagraha</th>
                    <th className="py-3 px-4 font-semibold">Transit Sign</th>
                    <th className="py-3 px-4 font-semibold">House from {selectedRasi.name}</th>
                    <th className="py-3 px-4 font-semibold">Status</th>
                    <th className="py-3 px-5 font-semibold">Gochara Influence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722]">
                  {liveGochara.planets.map((p) => {
                    const tone =
                      p.status === 'Favorable'
                        ? 'text-[#15803D] dark:text-[#4ADE80]'
                        : p.status === 'Caution'
                          ? 'text-[#B91C1C] dark:text-[#F87171]'
                          : 'text-[#B45309] dark:text-[#FBBF24]';
                    return (
                      <tr
                        key={p.id}
                        className="hover:bg-[#F9F6F0]/60 dark:hover:bg-[#211D19]/60 transition-colors"
                      >
                        <td className="py-3 px-5 font-semibold text-[#1C1917] dark:text-[#F4EFE6] whitespace-nowrap">
                          {p.name}{' '}
                          <span lang="sa" className="font-normal text-xs text-[#78716C] dark:text-[#A8A095]">
                            ({p.sanskrit})
                          </span>
                        </td>
                        <td className="py-3 px-4 text-[#44403C] dark:text-[#D6CFC5] tabular-nums whitespace-nowrap">
                          {getRasiLabel(p.transitRasi)} · {p.degreeInSign}
                        </td>
                        <td className="py-3 px-4 font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6] whitespace-nowrap">
                          House {p.houseFromRasi}
                        </td>
                        <td className={`py-3 px-4 font-semibold whitespace-nowrap ${tone}`}>
                          {p.status}
                        </td>
                        <td className="py-3 px-5 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                          {p.note}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        );
      })()}

      {/* ====================================================================
          SUB-TAB 1A: BIRTH RASI & NAKSHATRA CALCULATOR + DAILY PLANETARY GUIDANCE
         ==================================================================== */}
      {subTab === 'rasi-nakshatra' && (
        <RasiNakshatraFinderPanel
          dob={dob}
          birthTime={birthTime}
          cityId={cityId}
          selectedDate={selectedDate}
          onChangeDob={handleChangeDob}
          onChangeBirthTime={setBirthTime}
          onChangeCityId={handleChangeCityId}
          onApplyRasiToPhalalu={(rasiId) => {
            handleSelectRasi(rasiId);
            setSubTab('phalalu');
          }}
          onOpenGemstonesForRasi={(rasiId) => {
            handleSelectRasi(rasiId);
            setSubTab('gemstones');
          }}
          onStartJapaWithMantra={(text, label) => {
            setJapaMantraHandoff({ text, label });
            setSubTab('japa-mala');
          }}
          language={language}
          speechSnap={speechSnap}
          readAloudLabel={copy.readAloud}
          stopReadingLabel={copy.stopReading}
        />
      )}

      {/* ====================================================================
          SUB-TAB 1AA: SACRED 108-BEAD JAPA MALA COUNTER
         ==================================================================== */}
      {subTab === 'japa-mala' && (
        <JapaMalaCounterPanel
          selectedRasiId={selectedRasiId}
          initialCustomMantra={japaMantraHandoff}
          language={language}
          speechSnap={speechSnap}
          readAloudLabel={copy.readAloud}
          stopReadingLabel={copy.stopReading}
        />
      )}

      {/* ====================================================================
          SUB-TAB 1B: DATE OF BIRTH FUTURE PREDICTIONS & LIFE SUGGESTIONS
         ==================================================================== */}
      {subTab === 'dob-future' && (
        <DobFutureGuidancePanel
          dob={dob}
          birthTime={birthTime}
          cityId={cityId}
          fullName={fullName}
          onChangeDob={handleChangeDob}
          onChangeBirthTime={setBirthTime}
          onChangeCityId={handleChangeCityId}
          onChangeFullName={setFullName}
          language={language}
          speechSnap={speechSnap}
          readAloudLabel={copy.readAloud}
          stopReadingLabel={copy.stopReading}
          onOpenGemstonesForRasi={(rasiId) => {
            handleSelectRasi(rasiId);
            setSubTab('gemstones');
          }}
          onOpenNumerology={() => setSubTab('numerology')}
        />
      )}

      {/* ====================================================================
          SUB-TAB 1C: VEDIC & CHALDEAN NUMEROLOGY (ANKA SHASTRA)
         ==================================================================== */}
      {subTab === 'numerology' && (
        <NumerologyCalculatorPanel
          dob={dob}
          fullName={fullName}
          onChangeDob={handleChangeDob}
          onChangeFullName={setFullName}
          language={language}
          speechSnap={speechSnap}
          readAloudLabel={copy.readAloud}
          stopReadingLabel={copy.stopReading}
        />
      )}

      {/* ====================================================================
          SUB-TAB 1D: BEST-SUIT GEMSTONE (RATNA SHASTRA) AS PER RASI
         ==================================================================== */}
      {subTab === 'gemstones' && (
        <RasiGemstoneGuidePanel
          selectedRasiId={selectedRasiId}
          onSelectRasi={handleSelectRasi}
          language={language}
          speechSnap={speechSnap}
          readAloudLabel={copy.readAloud}
          stopReadingLabel={copy.stopReading}
        />
      )}

      {/* ====================================================================
          SUB-TAB 2: FULL DAILY PANCHANGAM (TITHI, NAKSHATRA, VARA, MUHURTA)
         ==================================================================== */}
      {subTab === 'panchangam' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 7 Cols: Complete Pancha-Anga Definition Table */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {copy.rasiSubTabPanchangam}
                </h2>
                <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-1">
                  {formattedFullDate} · {panchangam.samvatsara}
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] text-sm">
              {[
                {
                  term: copy.rasiVaraLabel,
                  val: `${localizedPanchangam.vara} · ${panchangam.vara.devanagari}`,
                  note: `${panchangam.vara.rulingGraha} · ${localizedPanchangam.varaDeity} · ${panchangam.vara.auspiciousColor}`,
                },
                {
                  term: copy.rasiTithiLabel,
                  val: `${localizedPanchangam.tithi} (${panchangam.tithiSanskrit})`,
                  note: `${copy.rasiPakshaLabel}: ${panchangam.paksha} · ${panchangam.tithiProgressPct}% elapsed at sunrise`,
                },
                {
                  term: copy.rasiNakshatraLabel,
                  val: `${localizedPanchangam.nakshatra} (${panchangam.nakshatraSanskrit})`,
                  note: `Lord: ${panchangam.nakshatraLord} · Presiding Deity: ${panchangam.nakshatraDeity}`,
                },
                {
                  term: copy.rasiYogaLabel,
                  val: `${localizedPanchangam.yoga} (${panchangam.yogaSanskrit})`,
                  note: 'Nitya Yoga computed from sidereal Sun + Moon longitude',
                },
                {
                  term: copy.rasiKaranaLabel,
                  val: localizedPanchangam.karana,
                  note: 'Half-Tithi active at sunrise',
                },
                {
                  term: copy.rasiMasaLabel,
                  val: localizedPanchangam.masa,
                  note: `${copy.rasiMoonSignLabel}: ${getRasiLabel(panchangam.chandraRasi)} · ${copy.rasiSunSignLabel}: ${getRasiLabel(panchangam.suryaRasi)}`,
                },
              ].map((row) => (
                <div
                  key={row.term}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] pt-0.5">
                    {row.term}
                  </dt>
                  <dd className="sm:col-span-8">
                    <p className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {row.val}
                    </p>
                    <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-0.5">
                      {row.note}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right 5 Cols: Auspicious Muhurtas + Inauspicious Kalam */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#166534] dark:text-[#4ADE80] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{copy.rasiAuspiciousTitle}</span>
              </h3>
              <dl className="divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#57534E] dark:text-[#BDB5AA]">
                    {copy.rasiBrahmaMuhurta}
                  </dt>
                  <dd className="font-mono text-xs font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                    {panchangam.brahmaMuhurta}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#57534E] dark:text-[#BDB5AA]">
                    {copy.rasiAbhijitMuhurta}
                  </dt>
                  <dd className="font-mono text-xs font-semibold tabular-nums text-[#166534] dark:text-[#4ADE80]">
                    {panchangam.abhijitMuhurta}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#57534E] dark:text-[#BDB5AA]">
                    {copy.rasiAmritKalam}
                  </dt>
                  <dd className="font-mono text-xs font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                    {panchangam.amritKalam}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#57534E] dark:text-[#BDB5AA]">
                    {copy.rasiSunriseLabel} / {copy.rasiSunsetLabel}
                  </dt>
                  <dd className="font-mono text-xs font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                    {panchangam.sunrise} · {panchangam.sunset}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9A2E06] dark:text-[#FCA5A5] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{copy.rasiInauspiciousTitle}</span>
              </h3>
              <dl className="divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] text-sm">
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#57534E] dark:text-[#BDB5AA]">
                    {copy.rasiRahuKalam}
                  </dt>
                  <dd className="font-mono text-xs font-semibold tabular-nums text-[#9A2E06] dark:text-[#FCA5A5]">
                    {panchangam.vara.rahuKalam}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#57534E] dark:text-[#BDB5AA]">
                    {copy.rasiYamagandam}
                  </dt>
                  <dd className="font-mono text-xs font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                    {panchangam.vara.yamagandam}
                  </dd>
                </div>
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className="text-[#57534E] dark:text-[#BDB5AA]">
                    {copy.rasiGulikaKalam}
                  </dt>
                  <dd className="font-mono text-xs font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                    {panchangam.vara.gulikaKalam}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SUB-TAB 3: HINDU MONTHLY CALENDAR & FESTIVALS DIRECTORY
         ==================================================================== */}
      {subTab === 'calendar' && (
        <div className="space-y-10">
          {/* Interactive Monthly Hindu Panchangam Calendar */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
            <div className="px-5 py-4 sm:px-6 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {MONTH_NAMES[calendarMonth]} {calendarYear}
                </h2>
                <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                  Click any date to inspect its Tithi, Nakshatra, Vara, Muhurta &amp; Daily Rasi Phalalu
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (calendarMonth === 0) {
                      setCalendarMonth(11);
                      setCalendarYear((y) => y - 1);
                    } else {
                      setCalendarMonth((m) => m - 1);
                    }
                  }}
                  aria-label="Previous month"
                  className="p-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const now = new Date();
                    setCalendarYear(now.getFullYear());
                    setCalendarMonth(now.getMonth());
                    setSelectedDateKey(toDateKey(now));
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] cursor-pointer"
                >
                  {copy.rasiTodayBtn}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (calendarMonth === 11) {
                      setCalendarMonth(0);
                      setCalendarYear((y) => y + 1);
                    } else {
                      setCalendarMonth((m) => m + 1);
                    }
                  }}
                  aria-label="Next month"
                  className="p-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Weekday Header Row */}
            <div className="grid grid-cols-7 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-center text-[11px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
              {WEEKDAY_HEADERS.map((wd) => (
                <div key={wd} className="py-2.5">
                  {wd}
                </div>
              ))}
            </div>

            {/* 7-Column Calendar Grid */}
            <div className="grid grid-cols-7 divide-x divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722]">
              {calendarCells.map((cell, idx) => {
                if (!cell) {
                  return (
                    <div
                      key={`empty-${idx}`}
                      className="min-h-[76px] sm:min-h-[92px] bg-[#F9F6F0]/40 dark:bg-[#141210]/40"
                    />
                  );
                }
                const isSelected = cell.dateKey === selectedDateKey;
                const isToday = cell.dateKey === todayKey;
                const hasFest = cell.festivals.length > 0;
                const firstFest = cell.festivals[0];
                const festTr =
                  firstFest && language !== 'en'
                    ? translatedMap[`fest-${firstFest.id}`]
                    : undefined;

                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    onClick={() => setSelectedDateKey(cell.dateKey)}
                    className={`min-h-[76px] sm:min-h-[92px] p-2 sm:p-2.5 text-left flex flex-col justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#B53708]/12 dark:bg-[#E06A3B]/20 ring-1 ring-inset ring-[#B53708] dark:ring-[#E06A3B]'
                        : 'hover:bg-[#F9F6F0] dark:hover:bg-[#231F1B]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-1">
                      <span
                        className={`text-sm sm:text-base font-semibold tabular-nums leading-none ${
                          isSelected || isToday
                            ? 'text-[#B53708] dark:text-[#E06A3B]'
                            : 'text-[#1C1917] dark:text-[#F4EFE6]'
                        }`}
                      >
                        {cell.dayNum}
                      </span>
                      <span className="text-[10px] font-medium text-[#78716C] dark:text-[#A8A095]">
                        {cell.isPurnima
                          ? '●'
                          : cell.isAmavasya
                            ? '○'
                            : cell.isEkadashi
                              ? 'Ek'
                              : cell.pakshaShort}
                      </span>
                    </div>

                    <div className="space-y-0.5 mt-1">
                      <p className="text-[10px] sm:text-[11px] text-[#57534E] dark:text-[#BDB5AA] truncate">
                        {cell.tithiName}
                      </p>
                      {hasFest && firstFest && (
                        <p className="text-[10px] font-semibold text-[#B53708] dark:text-[#E06A3B] truncate">
                          {festTr?.name || firstFest.name}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Calendar Legend + Selected Month Festival Strip */}
            <div className="px-5 py-3.5 sm:px-6 border-t border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/60 dark:bg-[#141210]/60 flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E] dark:text-[#BDB5AA]">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>S = Shukla Paksha</span>
                <span>K = Krishna Paksha</span>
                <span>● = Purnima</span>
                <span>○ = Amavasya</span>
                <span>Ek = Ekadashi</span>
              </div>
              <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                {monthFestivals.length} {copy.rasiUpcomingFestivals}
              </span>
            </div>
          </div>

          {/* Searchable Hindu Festivals & Sacred Vratas Directory */}
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-4">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {copy.rasiFestivalsHeading} ({calendarYear})
                </h2>
                <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-1">
                  {copy.rasiNoFestivalsMonth}
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={festivalQuery}
                  onChange={(e) => setFestivalQuery(e.target.value)}
                  placeholder="Search festival, Ekadashi, deity..."
                  className="w-full pl-9 pr-8 py-2 rounded-xl text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] focus:outline-none focus:border-[#B53708]"
                />
                {festivalQuery && (
                  <button
                    type="button"
                    onClick={() => setFestivalQuery('')}
                    aria-label="Clear festival search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAllFestivals.map((fest) => {
                const tr =
                  language !== 'en' ? translatedMap[`fest-${fest.id}`] : undefined;
                const name = tr?.name || fest.name;
                const tithiNote = tr?.tithiNote || fest.tithiNote;
                const deity = tr?.deity || fest.deity;
                const sig = tr?.significance || fest.significance;
                const isReadingThis =
                  speechSnap.isActive &&
                  speechSnap.sourceId === `fest-read-${fest.id}-${language}`;

                return (
                  <article
                    key={fest.id}
                    className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 flex flex-col justify-between gap-3 hover:border-[#B53708]/60 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#78716C] dark:text-[#A8A095]">
                        <span className="font-mono font-semibold tabular-nums text-[#B53708] dark:text-[#E06A3B]">
                          {fest.date}
                        </span>
                        <span className="font-devanagari">{fest.sanskrit}</span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                        {name}
                      </h3>
                      <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                        {tithiNote} · {deity}
                      </p>
                      <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed pt-1">
                        {sig}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E4DDD0]/70 dark:border-[#2C2722] flex items-center justify-between gap-3 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          jumpToDateKey(fest.date);
                          setSubTab('panchangam');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                      >
                        {copy.rasiJumpToDate} →
                      </button>

                      <button
                        type="button"
                        onClick={() => handleReadFestival(fest)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                          isReadingThis
                            ? 'border-[#B53708] bg-[#B53708] text-white'
                            : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708]'
                        }`}
                      >
                        {isReadingThis ? (
                          <Square className="w-3 h-3 fill-current" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {isReadingThis ? copy.stopReading : copy.readAloud}
                        </span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
