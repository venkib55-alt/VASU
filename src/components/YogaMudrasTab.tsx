import { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Flower2,
  Hand,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Square,
  Volume2,
  Wind,
  X,
} from 'lucide-react';
import {
  MudraHandSvg,
  NATURAL_YOGA_ASANAS,
  PANCHA_FINGER_ELEMENTS,
  YOGA_MUDRAS,
  YogaAsanaSvg,
  type YogaGoalTag,
} from '../data/yogaMudrasData';
import type { LanguageCode } from '../i18n/translations';
import { getWellnessAndReaderCopy } from '../i18n/wellnessAndReaderTranslations';
import { useDynamicTranslations } from '../utils/batchTranslate';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';

interface YogaMudrasTabProps {
  language: LanguageCode;
}

const GOAL_FILTERS: Array<'All' | YogaGoalTag> = [
  'All',
  'Stress & Focus',
  'Heart & BP',
  'Digestion',
  'Immunity & Breath',
  'Spine & Joints',
  'Sleep & Calm',
];

const TIMER_PRESETS_MIN = [3, 5, 10, 15];

function playSoftBellChime(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.0);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 2.05);
  } catch {
    // ignore audio restrictions
  }
}

function splitDelimited(val: string | undefined, fallback: string[]): string[] {
  if (!val || !val.trim()) return fallback;
  const parts = val
    .split('|||')
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : fallback;
}

export function YogaMudrasTab({ language }: YogaMudrasTabProps) {
  const copy = useMemo(() => getWellnessAndReaderCopy(language), [language]);
  const [subTab, setSubTab] = useState<'mudras' | 'yoga'>('mudras');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGoal, setSelectedGoal] = useState<'All' | YogaGoalTag>('All');

  // Guided Mudra & Asana Practice Timer
  const [timerMinutes, setTimerMinutes] = useState(5);
  const [secondsLeft, setSecondsLeft] = useState(5 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerLabel, setTimerLabel] = useState('Gyan Mudra');

  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  // Build translatable entries for all 14 Mudras + 5 Pancha Mahabhuta fingers
  const mudraEntries = useMemo(() => {
    const fingerItems = PANCHA_FINGER_ELEMENTS.map((el, idx) => ({
      id: `finger-${idx}`,
      fields: {
        finger: el.finger,
        element: el.element,
        quality: el.quality,
      },
    }));
    const items = YOGA_MUDRAS.map((m) => ({
      id: m.id,
      fields: {
        name: m.name,
        elementFocus: m.elementFocus,
        positionSteps: m.positionSteps.join(' ||| '),
        usages: m.usages.join(' ||| '),
        duration: m.duration,
        bestTime: m.bestTime,
        breathMantra: m.breathMantra,
        precautions: m.precautions,
      },
    }));
    return [...fingerItems, ...items];
  }, []);

  // Build translatable entries for all 14 Natural Yoga Asanas & Pranayama
  const asanaEntries = useMemo(() => {
    return NATURAL_YOGA_ASANAS.map((a) => ({
      id: a.id,
      fields: {
        name: a.name,
        category: a.category,
        difficulty: a.difficulty,
        positionSteps: a.positionSteps.join(' ||| '),
        usages: a.usages.join(' ||| '),
        duration: a.duration,
        breathCue: a.breathCue,
        precautions: a.precautions,
      },
    }));
  }, []);

  const {
    translatedMap: mudraTrMap,
    isTranslating: translatingMudras,
  } = useDynamicTranslations('yoga-mudras-v1', language, mudraEntries);

  const {
    translatedMap: asanaTrMap,
    isTranslating: translatingAsanas,
  } = useDynamicTranslations('yoga-asanas-v1', language, asanaEntries);

  const isTranslating =
    subTab === 'mudras' ? translatingMudras : translatingAsanas;

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          playSoftBellChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const selectTimerDuration = (mins: number) => {
    setTimerMinutes(mins);
    setSecondsLeft(mins * 60);
    setTimerRunning(false);
  };

  const startPracticeFor = (title: string, mins = 5) => {
    setTimerLabel(title);
    setTimerMinutes(mins);
    setSecondsLeft(mins * 60);
    setTimerRunning(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formattedTime = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(
    secondsLeft % 60
  ).padStart(2, '0')}`;

  const filteredMudras = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return YOGA_MUDRAS.filter((m) => {
      const matchGoal = selectedGoal === 'All' || m.goals.includes(selectedGoal);
      if (!q) return matchGoal;
      const tr = language !== 'en' ? mudraTrMap[m.id] : undefined;
      const matchQuery =
        m.name.toLowerCase().includes(q) ||
        m.sanskrit.toLowerCase().includes(q) ||
        m.elementFocus.toLowerCase().includes(q) ||
        m.usages.some((u) => u.toLowerCase().includes(q)) ||
        m.positionSteps.some((s) => s.toLowerCase().includes(q)) ||
        (tr?.name?.toLowerCase().includes(q) ?? false) ||
        (tr?.usages?.toLowerCase().includes(q) ?? false);
      return matchGoal && matchQuery;
    });
  }, [searchQuery, selectedGoal, language, mudraTrMap]);

  const filteredYoga = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NATURAL_YOGA_ASANAS.filter((a) => {
      const matchGoal = selectedGoal === 'All' || a.goals.includes(selectedGoal);
      if (!q) return matchGoal;
      const tr = language !== 'en' ? asanaTrMap[a.id] : undefined;
      const matchQuery =
        a.name.toLowerCase().includes(q) ||
        a.sanskrit.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.usages.some((u) => u.toLowerCase().includes(q)) ||
        a.positionSteps.some((s) => s.toLowerCase().includes(q)) ||
        (tr?.name?.toLowerCase().includes(q) ?? false) ||
        (tr?.usages?.toLowerCase().includes(q) ?? false);
      return matchGoal && matchQuery;
    });
  }, [searchQuery, selectedGoal, language, asanaTrMap]);

  const handleReadMudra = (mudra: (typeof YOGA_MUDRAS)[number]) => {
    const sourceId = `yoga-mudra-${mudra.id}-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const tr = language !== 'en' ? mudraTrMap[mudra.id] : undefined;
    const name = tr?.name || mudra.name;
    const elementFocus = tr?.elementFocus || mudra.elementFocus;
    const steps = splitDelimited(tr?.positionSteps, mudra.positionSteps);
    const usages = splitDelimited(tr?.usages, mudra.usages);
    const duration = tr?.duration || mudra.duration;
    const bestTime = tr?.bestTime || mudra.bestTime;
    const breathMantra = tr?.breathMantra || mudra.breathMantra;
    const precautions = tr?.precautions || mudra.precautions;

    const text = [
      `${name}. ${elementFocus}.`,
      `${copy.yogaFingerPosition}: ${steps.join(' ')}`,
      `${copy.yogaUsagesBenefits}: ${usages.join(' ')}`,
      `${copy.yogaDuration}: ${duration}. ${copy.yogaBestTime}: ${bestTime}.`,
      `${copy.yogaBreathMantra}: ${breathMantra}.`,
      `${copy.yogaPrecautions}: ${precautions}.`,
    ].join('\n\n');

    sacredSpeechReader.readText({
      sourceId,
      title: name,
      text,
      language,
    });
  };

  const handleReadAsana = (asana: (typeof NATURAL_YOGA_ASANAS)[number]) => {
    const sourceId = `yoga-asana-${asana.id}-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    const tr = language !== 'en' ? asanaTrMap[asana.id] : undefined;
    const name = tr?.name || asana.name;
    const category = tr?.category || asana.category;
    const steps = splitDelimited(tr?.positionSteps, asana.positionSteps);
    const usages = splitDelimited(tr?.usages, asana.usages);
    const duration = tr?.duration || asana.duration;
    const breathCue = tr?.breathCue || asana.breathCue;
    const precautions = tr?.precautions || asana.precautions;

    const text = [
      `${name}. ${category}.`,
      `${copy.yogaPostureSteps}: ${steps.join(' ')}`,
      `${copy.yogaUsagesBenefits}: ${usages.join(' ')}`,
      `${copy.yogaDuration}: ${duration}. ${copy.yogaBreathCue}: ${breathCue}.`,
      `${copy.yogaSafety}: ${precautions}.`,
    ].join('\n\n');

    sacredSpeechReader.readText({
      sourceId,
      title: name,
      text,
      language,
    });
  };

  return (
    <section
      aria-label={copy.yogaTitle}
      className="max-w-[1200px] mx-auto px-6 py-10 space-y-8"
    >
      {/* Editorial Section Header + Live Practice Timer */}
      <div className="border-b border-[#E4DDD0] dark:border-[#2C2722] pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B53708] dark:text-[#E06A3B] flex items-center gap-2">
              <Flower2 className="w-4 h-4" />
              <span>{copy.yogaKicker}</span>
            </p>
            {language !== 'en' && isTranslating && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[#B53708] dark:text-[#E06A3B]">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>{copy.medTranslatingNote}</span>
              </span>
            )}
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1C1917] dark:text-[#F4EFE6]">
            {copy.yogaTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            {copy.yogaSubtitle}
          </p>
        </div>

        {/* Guided Practice Timer Widget */}
        <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] px-4 py-3.5 min-w-[270px] space-y-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
              <Clock className="w-3.5 h-3.5" />
              <span>{copy.yogaPracticeTimer}</span>
            </span>
            <span className="text-[11px] text-[#78716C] dark:text-[#A8A095] truncate max-w-[140px]">
              {timerLabel}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-2xl font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
              {formattedTime}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (secondsLeft === 0) setSecondsLeft(timerMinutes * 60);
                  setTimerRunning((r) => !r);
                }}
                aria-label={timerRunning ? copy.yogaPause : copy.yogaStart}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] cursor-pointer"
              >
                {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{timerRunning ? copy.yogaPause : copy.yogaStart}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(timerMinutes * 60);
                }}
                aria-label={copy.yogaReset}
                className="p-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#A8A095] hover:border-[#B53708] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {TIMER_PRESETS_MIN.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => selectTimerDuration(m)}
                className={`flex-1 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                  timerMinutes === m
                    ? 'bg-[#B53708]/15 text-[#B53708] dark:bg-[#E06A3B]/20 dark:text-[#E06A3B]'
                    : 'bg-[#F2EDE3] dark:bg-[#141210] text-[#57534E] dark:text-[#A8A095]'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mode Switcher: Sacred Yoga Mudras vs Natural Yoga & Pranayama */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722]">
          <button
            type="button"
            onClick={() => setSubTab('mudras')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              subTab === 'mudras'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Hand className="w-4 h-4" />
            <span>
              {copy.yogaMudrasTab} ({YOGA_MUDRAS.length})
            </span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('yoga')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              subTab === 'yoga'
                ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
            }`}
          >
            <Wind className="w-4 h-4" />
            <span>
              {copy.yogaAsanasTab} ({NATURAL_YOGA_ASANAS.length})
            </span>
          </button>
        </div>

        <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
          {subTab === 'mudras' ? filteredMudras.length : filteredYoga.length}{' '}
          {copy.yogaShowingPractices}
        </p>
      </div>

      {/* Five-Finger Pancha Mahabhuta Reference Strip (when viewing Mudras) */}
      {subTab === 'mudras' && (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {PANCHA_FINGER_ELEMENTS.map((el, idx) => {
            const tr = language !== 'en' ? mudraTrMap[`finger-${idx}`] : undefined;
            return (
              <div
                key={el.finger}
                className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-3"
              >
                <p className="text-[11px] font-semibold text-[#B53708] dark:text-[#E06A3B]">
                  {tr?.element || el.element}
                </p>
                <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] mt-0.5">
                  {tr?.finger || el.finger}
                </p>
                <p className="text-[11px] text-[#78716C] dark:text-[#A8A095] mt-1 leading-snug">
                  {tr?.quality || el.quality}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Search + Health Goal Filter Bar */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4 sm:p-5 space-y-3.5">
        <div className="relative">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              subTab === 'mudras' ? copy.yogaSearchMudras : copy.yogaSearchAsanas
            }
            className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] focus:outline-none focus:border-[#B53708]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {GOAL_FILTERS.map((goal) => (
            <button
              key={goal}
              type="button"
              onClick={() => setSelectedGoal(goal)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                selectedGoal === goal
                  ? 'border-[#B53708] bg-[#B53708] text-white'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
              }`}
            >
              {goal === 'All' ? copy.yogaAllGoals : copy.yogaGoals[goal] || goal}
            </button>
          ))}
        </div>
      </div>

      {/* Content Grid: Mudras OR Natural Yoga */}
      {subTab === 'mudras' ? (
        filteredMudras.length === 0 ? (
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-10 text-center space-y-3">
            <Sparkles className="w-6 h-6 text-[#B53708] mx-auto" />
            <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              {copy.medNoMatches}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedGoal('All');
              }}
              className="px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] cursor-pointer"
            >
              {copy.yogaReset}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredMudras.map((mudra) => {
              const tr = language !== 'en' ? mudraTrMap[mudra.id] : undefined;
              const name = tr?.name || mudra.name;
              const elementFocus = tr?.elementFocus || mudra.elementFocus;
              const steps = splitDelimited(tr?.positionSteps, mudra.positionSteps);
              const usages = splitDelimited(tr?.usages, mudra.usages);
              const duration = tr?.duration || mudra.duration;
              const bestTime = tr?.bestTime || mudra.bestTime;
              const breathMantra = tr?.breathMantra || mudra.breathMantra;
              const precautions = tr?.precautions || mudra.precautions;
              const localizedGoals = mudra.goals
                .map((g) => copy.yogaGoals[g] || g)
                .join(' / ');
              const sourceId = `yoga-mudra-${mudra.id}-${language}`;
              const isReadingThis =
                speechSnap.isActive && speechSnap.sourceId === sourceId;

              return (
                <article
                  key={mudra.id}
                  className={`rounded-2xl border bg-white dark:bg-[#1B1815] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors ${
                    isReadingThis
                      ? 'border-[#B53708] dark:border-[#E06A3B] ring-1 ring-[#B53708]/25'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]/60'
                  }`}
                >
                  <div className="space-y-4">
                    {/* Top Row: Hand Diagram + Title & Element */}
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#B53708] dark:text-[#E06A3B] flex items-center justify-center shrink-0">
                        <MudraHandSvg mudra={mudra} className="w-16 h-16" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
                          {mudra.sanskrit}
                        </p>
                        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug mt-0.5">
                          {name}
                        </h2>
                        <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-1">
                          {elementFocus} · {localizedGoals}
                        </p>
                      </div>
                    </div>

                    {/* Exact Hand Position */}
                    <div className="pt-3 border-t border-[#E4DDD0]/70 dark:border-[#2C2722]">
                      <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095] mb-1.5">
                        {copy.yogaFingerPosition}
                      </h3>
                      <ol className="space-y-1.5 text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed list-decimal list-inside">
                        {steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    {/* Therapeutic Usages */}
                    <div className="pt-3 border-t border-[#E4DDD0]/70 dark:border-[#2C2722]">
                      <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B] mb-1.5">
                        {copy.yogaUsagesBenefits}
                      </h3>
                      <ul className="space-y-1 text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed list-disc list-inside">
                        {usages.map((u, i) => (
                          <li key={i}>{u}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Footer Details + Practice & Listen Buttons */}
                  <div className="pt-3.5 border-t border-[#E4DDD0]/70 dark:border-[#2C2722] space-y-2.5 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                    <p>
                      <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                        {copy.yogaDuration}:
                      </strong>{' '}
                      {duration} ·{' '}
                      <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                        {copy.yogaBestTime}:
                      </strong>{' '}
                      {bestTime}
                    </p>
                    <p>
                      <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                        {copy.yogaBreathMantra}:
                      </strong>{' '}
                      {breathMantra}
                    </p>
                    <p className="text-[#78716C] dark:text-[#A8A095]">
                      <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                        {copy.yogaPrecautions}:
                      </strong>{' '}
                      {precautions}
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startPracticeFor(name, 10)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#B53708]/50 text-[#B53708] dark:border-[#E06A3B]/50 dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>{copy.yogaStart10Min}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleReadMudra(mudra)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          isReadingThis
                            ? 'border-[#B53708] bg-[#B53708] text-white'
                            : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
                        }`}
                      >
                        {isReadingThis ? (
                          <Square className="w-3 h-3 fill-current" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                        <span>{isReadingThis ? copy.stopReading : copy.readAloud}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      ) : filteredYoga.length === 0 ? (
        <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-10 text-center space-y-3">
          <Sparkles className="w-6 h-6 text-[#B53708] mx-auto" />
          <p className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            {copy.medNoMatches}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedGoal('All');
            }}
            className="px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] cursor-pointer"
          >
            {copy.yogaReset}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredYoga.map((asana) => {
            const tr = language !== 'en' ? asanaTrMap[asana.id] : undefined;
            const name = tr?.name || asana.name;
            const category = tr?.category || asana.category;
            const difficulty = tr?.difficulty || asana.difficulty;
            const steps = splitDelimited(tr?.positionSteps, asana.positionSteps);
            const usages = splitDelimited(tr?.usages, asana.usages);
            const duration = tr?.duration || asana.duration;
            const breathCue = tr?.breathCue || asana.breathCue;
            const precautions = tr?.precautions || asana.precautions;
            const localizedGoals = asana.goals
              .map((g) => copy.yogaGoals[g] || g)
              .join(' / ');
            const sourceId = `yoga-asana-${asana.id}-${language}`;
            const isReadingThis =
              speechSnap.isActive && speechSnap.sourceId === sourceId;

            return (
              <article
                key={asana.id}
                className={`rounded-2xl border bg-white dark:bg-[#1B1815] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors ${
                  isReadingThis
                    ? 'border-[#B53708] dark:border-[#E06A3B] ring-1 ring-[#B53708]/25'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]/60'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#B53708] dark:text-[#E06A3B] flex items-center justify-center shrink-0">
                      <YogaAsanaSvg
                        category={asana.category}
                        id={asana.id}
                        className="w-12 h-12"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
                        {asana.sanskrit}
                      </p>
                      <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug mt-0.5">
                        {name}
                      </h2>
                      <p className="text-xs text-[#78716C] dark:text-[#A8A095] mt-1">
                        {category} · {difficulty} · {localizedGoals}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E4DDD0]/70 dark:border-[#2C2722]">
                    <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#78716C] dark:text-[#A8A095] mb-1.5">
                      {copy.yogaPostureSteps}
                    </h3>
                    <ol className="space-y-1.5 text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed list-decimal list-inside">
                      {steps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="pt-3 border-t border-[#E4DDD0]/70 dark:border-[#2C2722]">
                    <h3 className="text-[11px] font-semibold uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B] mb-1.5">
                      {copy.yogaUsagesBenefits}
                    </h3>
                    <ul className="space-y-1 text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed list-disc list-inside">
                      {usages.map((u, i) => (
                        <li key={i}>{u}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-[#E4DDD0]/70 dark:border-[#2C2722] space-y-2 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                  <p>
                    <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                      {copy.yogaDuration}:
                    </strong>{' '}
                    {duration} ·{' '}
                    <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                      {copy.yogaBreathCue}:
                    </strong>{' '}
                    {breathCue}
                  </p>
                  <p className="text-[#78716C] dark:text-[#A8A095]">
                    <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                      {copy.yogaSafety}:
                    </strong>{' '}
                    {precautions}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startPracticeFor(name, 5)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#B53708]/50 text-[#B53708] dark:border-[#E06A3B]/50 dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      <span>{copy.yogaStart5Min}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleReadAsana(asana)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        isReadingThis
                          ? 'border-[#B53708] bg-[#B53708] text-white'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
                      }`}
                    >
                      {isReadingThis ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isReadingThis ? copy.stopReading : copy.readAloud}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Mindful Practice Safety Note */}
      <aside className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3]/80 dark:bg-[#1B1815] p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#B53708] dark:text-[#E06A3B] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
          <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
            {copy.yogaSafetyNoteTitle}
          </strong>{' '}
          {copy.yogaSafetyNoteBody}
        </p>
      </aside>
    </section>
  );
}
