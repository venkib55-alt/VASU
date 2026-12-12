import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  CheckSquare,
  Clock,
  Maximize2,
  Music,
  RotateCcw,
  Search,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  ALL_GODS_VRATHAM_POOJA,
  VRATHAM_CATEGORIES,
  type VrathamCategory,
  type VrathamPoojaSpec,
} from '../data/vrathamPoojaData';
import { SACRED_ARTWORKS } from '../data/sacredArtwork';
import type { LanguageCode } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import type { SoundPreset } from '../types';
import {
  sacredSpeechReader,
  VOICE_PERSONA_OPTIONS,
  type SpeechReaderSnapshot,
  type SpeechVoicePersona,
} from '../utils/sacredSpeechReader';

interface VrathamPoojaTabProps {
  language: LanguageCode;
  ext: ExtendedUITranslations;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
}

type VrathamSubTab = 'vidhanam' | 'samagri' | 'katha';

const SAMAGRI_STORAGE_KEY = 'onlydevotional9_vratham_samagri_v1';
const STEPS_STORAGE_KEY = 'onlydevotional9_vratham_steps_v1';

function loadCheckedMap(key: string): Record<string, Record<string, boolean>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function VrathamPoojaTab({
  language,
  onPlayInstrument,
}: VrathamPoojaTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | VrathamCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(ALL_GODS_VRATHAM_POOJA[0].id);
  const [activeSubTab, setActiveSubTab] = useState<VrathamSubTab>('vidhanam');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [checkedSamagri, setCheckedSamagri] = useState<Record<string, Record<string, boolean>>>(() =>
    loadCheckedMap(SAMAGRI_STORAGE_KEY)
  );
  const [completedSteps, setCompletedSteps] = useState<Record<string, Record<string, boolean>>>(() =>
    loadCheckedMap(STEPS_STORAGE_KEY)
  );

  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAMAGRI_STORAGE_KEY, JSON.stringify(checkedSamagri));
    } catch {
      // ignore quota errors
    }
  }, [checkedSamagri]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STEPS_STORAGE_KEY, JSON.stringify(completedSteps));
    } catch {
      // ignore quota errors
    }
  }, [completedSteps]);

  const filteredVrathams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_GODS_VRATHAM_POOJA.filter((v) => {
      if (selectedCategory !== 'All' && v.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        v.vrathamName.toLowerCase().includes(q) ||
        v.deityTitle.toLowerCase().includes(q) ||
        v.deity.toLowerCase().includes(q) ||
        v.sacredDay.toLowerCase().includes(q) ||
        v.sanskritName.toLowerCase().includes(q) ||
        v.spiritualSignificance.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const selectedVratham: VrathamPoojaSpec = useMemo(() => {
    return (
      ALL_GODS_VRATHAM_POOJA.find((v) => v.id === selectedId) ||
      filteredVrathams[0] ||
      ALL_GODS_VRATHAM_POOJA[0]
    );
  }, [selectedId, filteredVrathams]);

  const heroArtwork = SACRED_ARTWORKS.vrathamHero;
  const deityArtwork = SACRED_ARTWORKS[selectedVratham.artworkKey] || heroArtwork;

  const currentSamagriMap = checkedSamagri[selectedVratham.id] || {};
  const checkedSamagriCount = selectedVratham.samagriList.filter(
    (_, idx) => Boolean(currentSamagriMap[String(idx)])
  ).length;

  const currentStepsMap = completedSteps[selectedVratham.id] || {};
  const completedStepsCount = selectedVratham.shodashopacharaSteps.filter((st) =>
    Boolean(currentStepsMap[String(st.stepNumber)])
  ).length;

  const toggleSamagriItem = (idx: number) => {
    setCheckedSamagri((prev) => {
      const existing = prev[selectedVratham.id] || {};
      const key = String(idx);
      return {
        ...prev,
        [selectedVratham.id]: {
          ...existing,
          [key]: !existing[key],
        },
      };
    });
  };

  const resetSamagriForCurrent = () => {
    setCheckedSamagri((prev) => ({
      ...prev,
      [selectedVratham.id]: {},
    }));
  };

  const toggleStepCompleted = (stepNum: number) => {
    setCompletedSteps((prev) => {
      const existing = prev[selectedVratham.id] || {};
      const key = String(stepNum);
      return {
        ...prev,
        [selectedVratham.id]: {
          ...existing,
          [key]: !existing[key],
        },
      };
    });
  };

  const resetStepsForCurrent = () => {
    setCompletedSteps((prev) => ({
      ...prev,
      [selectedVratham.id]: {},
    }));
  };

  const handleSelectVoice = (persona: SpeechVoicePersona) => {
    sacredSpeechReader.setVoicePersona(persona);
  };

  const toggleReadSource = (
    sourceId: string,
    title: string,
    text: string,
    options?: { recitationStyle?: 'standard' | 'sanskrit-chant'; overrideLang?: LanguageCode }
  ) => {
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title,
      text,
      language: options?.overrideLang || language,
      recitationStyle: options?.recitationStyle || 'standard',
    });
  };

  const fullVidhanamSourceId = `vratham-full-${selectedVratham.id}-${language}`;
  const isReadingFullVidhanam =
    speechSnap.isActive && speechSnap.sourceId === fullVidhanamSourceId;

  const handleListenFullVidhanam = () => {
    const stepsText = selectedVratham.shodashopacharaSteps
      .map(
        (st) =>
          `Step ${st.stepNumber}, ${st.upacharaName}. ${st.actionGuide}`
      )
      .join('\n\n');
    const body = [
      `${selectedVratham.vrathamName} for ${selectedVratham.deityTitle}.`,
      `Sacred Day: ${selectedVratham.sacredDay}. Auspicious Timing: ${selectedVratham.auspiciousTiming}.`,
      selectedVratham.spiritualSignificance,
      `Sankalpam: ${selectedVratham.sankalpamMeaning}`,
      stepsText,
      `Naivedyam and Prasadam: ${selectedVratham.naivedyamPrasadam}`,
      `Udyapanam and Phala Shruti: ${selectedVratham.udyapanamAndPhalashruti}`,
    ].join('\n\n');
    toggleReadSource(fullVidhanamSourceId, selectedVratham.vrathamName, body);
  };

  const mantrasSourceId = `vratham-mantras-${selectedVratham.id}`;
  const isChantingMantras =
    speechSnap.isActive && speechSnap.sourceId === mantrasSourceId;

  const handleChantAllMantras = () => {
    const body = [
      selectedVratham.sankalpamSanskrit,
      ...selectedVratham.shodashopacharaSteps.map(
        (st) => `${st.upacharaSanskrit}।\n${st.mantraSanskrit}`
      ),
    ].join('\n\n');
    toggleReadSource(
      mantrasSourceId,
      `${selectedVratham.vrathamName} — 16 Upachara Mantras`,
      body,
      { recitationStyle: 'sanskrit-chant', overrideLang: 'sa' }
    );
  };

  const kathaSourceId = `vratham-katha-${selectedVratham.id}-${language}`;
  const isReadingKatha = speechSnap.isActive && speechSnap.sourceId === kathaSourceId;

  const handleListenKatha = () => {
    const body = [
      selectedVratham.vrathaKathaTitle,
      ...selectedVratham.vrathaKathaParagraphs,
      `Udyapanam and Phala Shruti: ${selectedVratham.udyapanamAndPhalashruti}`,
    ].join('\n\n');
    toggleReadSource(kathaSourceId, selectedVratham.vrathaKathaTitle, body);
  };

  const sankalpamSourceId = `vratham-sankalpam-${selectedVratham.id}`;
  const isReadingSankalpam =
    speechSnap.isActive && speechSnap.sourceId === sankalpamSourceId;

  const samagriSourceId = `vratham-samagri-${selectedVratham.id}-${language}`;
  const isReadingSamagri =
    speechSnap.isActive && speechSnap.sourceId === samagriSourceId;

  return (
    <div className="space-y-10">
      {/* Museum-Editorial Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#141210]">
        <div className="relative min-h-[290px] sm:min-h-[340px] flex flex-col justify-end">
          <img
            src={heroArtwork.src}
            alt={heroArtwork.alt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141210]/92 via-[#141210]/62 to-[#141210]/25"
          />

          <div className="relative z-10 p-6 sm:p-8 lg:p-10 space-y-5">
            <div className="space-y-2 max-w-3xl">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#E8B088] font-medium">
                Sanatana Dharma Ritual Archive · 18 Sacred Deities · 16 Upacharas Each
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] text-[#F9F6F0]">
                All Gods Vratham &amp; Shodashopachara Pooja Vidhanam
              </h1>
              <p className="text-sm sm:text-base text-[#E4DDD0] leading-relaxed max-w-2xl">
                Complete home worship manuals for 18 sacred deities—step-by-step Sankalpam,
                16-Upachara Sanskrit mantras with pronunciation guides, interactive Samagri
                checklists, fasting rules, and authentic Vratha Kathas with guided voice narration.
              </p>
            </div>

            {/* Inline Voice Selector + Primary CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleListenFullVidhanam}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B53708] hover:bg-[#962D06] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isReadingFullVidhanam ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
                <span>
                  {isReadingFullVidhanam
                    ? 'Stop Pooja Narration'
                    : `Listen: ${selectedVratham.vrathamName}`}
                </span>
              </button>

              <div
                role="group"
                aria-label="Choose reading voice"
                className="inline-flex items-center rounded-xl border border-white/20 bg-[#141210]/75 backdrop-blur-sm p-1 gap-1"
              >
                <span className="px-2 text-[11px] uppercase tracking-[0.14em] text-[#D6CFC5] hidden sm:inline">
                  Voice
                </span>
                {VOICE_PERSONA_OPTIONS.map((opt) => {
                  const active = speechSnap.voicePersona === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectVoice(opt.id)}
                      aria-pressed={active}
                      title={opt.description}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#B53708] text-white'
                          : 'text-[#E4DDD0] hover:bg-white/10'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search + Category Filter Strip */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search deity, Vratham, or sacred day (e.g., Satyanarayana, Ekadashi)..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-sm text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] focus:outline-none focus:border-[#B53708]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter Vrathams by deity tradition"
            className="flex flex-wrap items-center gap-1.5"
          >
            {VRATHAM_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-[#B53708] bg-[#B53708] text-white'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 18-Deity Vratham Monograph Index Grid */}
        {filteredVrathams.length === 0 ? (
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3]/60 dark:bg-[#1B1815] p-8 text-center space-y-2">
            <p className="font-serif text-lg text-[#1C1917] dark:text-[#F4EFE6]">
              No matching Vratham found for “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#B53708] text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708]/10 cursor-pointer"
            >
              Show All 18 Gods Vrathams
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredVrathams.map((vratham) => {
              const isSelected = vratham.id === selectedVratham.id;
              return (
                <button
                  key={vratham.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(vratham.id);
                    setActiveSubTab('vidhanam');
                  }}
                  aria-pressed={isSelected}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'border-[#B53708] dark:border-[#E06A3B] bg-[#F2EDE3] dark:bg-[#231D18] ring-1 ring-[#B53708]/25'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] hover:border-[#B53708]/60'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] uppercase tracking-[0.16em] text-[#B53708] dark:text-[#E06A3B] font-medium">
                        {String(vratham.order).padStart(2, '0')} · {vratham.deity}
                      </span>
                      <span className="text-[11px] text-[#78716C] dark:text-[#A8A29E] truncate max-w-[140px]">
                        {vratham.duration}
                      </span>
                    </div>
                    <h2 className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                      {vratham.vrathamName}
                    </h2>
                    <p
                      lang="sa"
                      className="text-xs text-[#57534E] dark:text-[#BDB5AA] line-clamp-1"
                    >
                      {vratham.sanskritName}
                    </p>
                  </div>
                  <p className="text-xs text-[#78716C] dark:text-[#A8A29E] line-clamp-1 pt-2 border-t border-[#E4DDD0]/70 dark:border-[#2C2722]">
                    {vratham.sacredDay}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Selected Vratham Full Monograph */}
      <article className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
        {/* Monograph Artwork Header */}
        <div className="relative min-h-[250px] sm:min-h-[300px] flex flex-col justify-end bg-[#141210]">
          <img
            src={deityArtwork.src}
            alt={deityArtwork.alt}
            className={`absolute inset-0 w-full h-full object-cover ${
              deityArtwork.objectPosition || 'object-center'
            }`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#141210]/94 via-[#141210]/58 to-[#141210]/15"
          />

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute top-4 right-4 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141210]/70 hover:bg-[#141210]/90 text-[#F9F6F0] text-xs font-medium border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>View Full Picture</span>
          </button>

          <div className="relative z-10 p-6 sm:p-8 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#E8B088] font-medium">
              Vratham {String(selectedVratham.order).padStart(2, '0')} of {ALL_GODS_VRATHAM_POOJA.length} ·{' '}
              {selectedVratham.category}
            </p>
            <div className="space-y-1">
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#F9F6F0] leading-tight">
                {selectedVratham.vrathamName}
              </h2>
              <p lang="sa" className="text-sm sm:text-base text-[#E8B088]">
                {selectedVratham.sanskritName} · {selectedVratham.deityTitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs text-[#E4DDD0]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#E8B088]" />
                <span>{selectedVratham.sacredDay}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#E8B088]" />
                <span>{selectedVratham.auspiciousTiming}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E8B088]" />
                <span>Duration: {selectedVratham.duration}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Action & Voice Control Bar */}
        <div className="px-6 sm:px-8 py-4 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#171411] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleListenFullVidhanam}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isReadingFullVidhanam
                  ? 'border-[#B53708] bg-[#B53708] text-white'
                  : 'border-[#B53708] bg-[#B53708] text-white hover:bg-[#962D06]'
              }`}
            >
              {isReadingFullVidhanam ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{isReadingFullVidhanam ? 'Stop Reading' : 'Listen Full Vidhanam'}</span>
            </button>

            <button
              type="button"
              onClick={handleChantAllMantras}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isChantingMantras
                  ? 'border-[#B53708] bg-[#B53708]/15 text-[#B53708] dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
              }`}
            >
              {isChantingMantras ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              )}
              <span>{isChantingMantras ? 'Stop Chanting' : 'Chant 16 Mantras'}</span>
            </button>

            <button
              type="button"
              onClick={handleListenKatha}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isReadingKatha
                  ? 'border-[#B53708] bg-[#B53708]/15 text-[#B53708] dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
              }`}
            >
              {isReadingKatha ? (
                <Square className="w-3 h-3 fill-current" />
              ) : (
                <BookOpen className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              )}
              <span>{isReadingKatha ? 'Stop Katha' : 'Listen Vratha Katha'}</span>
            </button>

            <button
              type="button"
              onClick={() => onPlayInstrument(selectedVratham.recommendedInstrument, 64)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Music className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              <span>Play Sacred Instrument</span>
            </button>
          </div>

          {/* Quick Segmented Voice Persona Selector */}
          <div
            role="group"
            aria-label="Reader voice persona"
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
                  title={opt.description}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#B53708] text-white'
                      : 'text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Spiritual Significance Summary */}
        <div className="px-6 sm:px-8 pt-6 pb-2">
          <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
            {selectedVratham.spiritualSignificance}
          </p>
        </div>

        {/* Underlined Editorial Sub-Tabs */}
        <div
          role="tablist"
          aria-label="Vratham study sections"
          className="px-6 sm:px-8 pt-4 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap gap-6"
        >
          {(
            [
              {
                id: 'vidhanam' as VrathamSubTab,
                label: `16-Step Pooja Vidhanam (${completedStepsCount}/16)`,
              },
              {
                id: 'samagri' as VrathamSubTab,
                label: `Pooja Samagri & Fasting (${checkedSamagriCount}/${selectedVratham.samagriList.length})`,
              },
              {
                id: 'katha' as VrathamSubTab,
                label: 'Vratha Katha & Udyapanam',
              },
            ] as const
          ).map((tab) => {
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSubTab(tab.id)}
                className={`pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-[#B53708] dark:border-[#E06A3B] text-[#B53708] dark:text-[#E06A3B]'
                    : 'border-transparent text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Sub-Tab Content */}
        <div className="p-6 sm:p-8">
          {/* TAB 1: 16-STEP SHODASHOPACHARA POOJA VIDHANAM */}
          {activeSubTab === 'vidhanam' && (
            <div className="space-y-8">
              {/* Sacred Sankalpam */}
              <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#161310] p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B] font-medium">
                      Prarambha · Sacred Vow Before Beginning
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      Vratha Sankalpam (Solemn Intention)
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      toggleReadSource(
                        sankalpamSourceId,
                        `${selectedVratham.vrathamName} Sankalpam`,
                        `${selectedVratham.sankalpamSanskrit}\n\n${selectedVratham.sankalpamMeaning}`,
                        { recitationStyle: 'sanskrit-chant', overrideLang: 'sa' }
                      )
                    }
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      isReadingSankalpam
                        ? 'border-[#B53708] bg-[#B53708] text-white'
                        : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
                    }`}
                  >
                    {isReadingSankalpam ? (
                      <Square className="w-3 h-3 fill-current" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                    )}
                    <span>{isReadingSankalpam ? 'Stop' : 'Chant Sankalpam'}</span>
                  </button>
                </div>

                <p
                  lang="sa"
                  className="font-serif text-base sm:text-lg leading-relaxed text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line"
                >
                  {selectedVratham.sankalpamSanskrit}
                </p>
                <p
                  data-no-translate="true"
                  className="text-xs sm:text-sm italic text-[#78716C] dark:text-[#A8A29E] leading-relaxed"
                >
                  {selectedVratham.sankalpamTransliteration}
                </p>
                <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                  {selectedVratham.sankalpamMeaning}
                </p>
              </div>

              {/* Progress Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Shodashopachara Pooja — 16 Sacred Offerings
                  </h3>
                  <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA]">
                    Check off each offering as you perform the pooja, or listen step-by-step in your chosen voice.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium tabular-nums text-[#57534E] dark:text-[#BDB5AA]">
                    {completedStepsCount} / {selectedVratham.shodashopacharaSteps.length} Completed
                  </span>
                  {completedStepsCount > 0 && (
                    <button
                      type="button"
                      onClick={resetStepsForCurrent}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>

              {/* 16 Steps List */}
              <ol className="divide-y divide-[#E4DDD0] dark:divide-[#2C2722] border-y border-[#E4DDD0] dark:border-[#2C2722]">
                {selectedVratham.shodashopacharaSteps.map((step) => {
                  const isDone = Boolean(currentStepsMap[String(step.stepNumber)]);
                  const stepSourceId = `vratham-step-${selectedVratham.id}-${step.stepNumber}-${language}`;
                  const isStepReading =
                    speechSnap.isActive && speechSnap.sourceId === stepSourceId;

                  return (
                    <li
                      key={step.stepNumber}
                      className={`py-5 transition-colors ${
                        isDone ? 'opacity-80' : ''
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => toggleStepCompleted(step.stepNumber)}
                            aria-pressed={isDone}
                            aria-label={`Mark step ${step.stepNumber} as ${isDone ? 'incomplete' : 'completed'}`}
                            className={`mt-0.5 w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                              isDone
                                ? 'border-[#B53708] bg-[#B53708] text-white'
                                : 'border-[#D6CFC5] dark:border-[#3A342D] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708]'
                            }`}
                          >
                            {isDone ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <span className="text-xs font-semibold tabular-nums">
                                {step.stepNumber}
                              </span>
                            )}
                          </button>

                          <div className="space-y-2 min-w-0">
                            <div>
                              <p
                                lang="sa"
                                className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]"
                              >
                                {step.upacharaSanskrit}
                              </p>
                              <h4
                                className={`font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6] ${
                                  isDone ? 'line-through decoration-[#B53708]/50' : ''
                                }`}
                              >
                                {step.stepNumber}. {step.upacharaName}
                              </h4>
                            </div>

                            <div className="rounded-xl bg-[#F9F6F0] dark:bg-[#161310] border border-[#E4DDD0]/80 dark:border-[#2C2722] p-3.5 space-y-1.5">
                              <p
                                lang="sa"
                                className="font-serif text-sm sm:text-base leading-relaxed text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line"
                              >
                                {step.mantraSanskrit}
                              </p>
                              <p
                                data-no-translate="true"
                                className="text-xs italic text-[#78716C] dark:text-[#A8A29E] leading-relaxed"
                              >
                                {step.transliteration}
                              </p>
                            </div>

                            <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                              {step.actionGuide}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            toggleReadSource(
                              stepSourceId,
                              `Step ${step.stepNumber}: ${step.upacharaName}`,
                              `${step.upacharaName}. ${step.actionGuide}\n\n${step.mantraSanskrit}`
                            )
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer ${
                            isStepReading
                              ? 'border-[#B53708] bg-[#B53708] text-white'
                              : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
                          }`}
                        >
                          {isStepReading ? (
                            <Square className="w-3 h-3 fill-current" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                          <span>{isStepReading ? 'Stop' : 'Listen Step'}</span>
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          {/* TAB 2: POOJA SAMAGRI CHECKLIST & FASTING RULES */}
          {activeSubTab === 'samagri' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Interactive Pooja Samagri Checklist */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B] font-medium">
                        Preparation Checklist
                      </p>
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Pooja Samagri ({checkedSamagriCount} / {selectedVratham.samagriList.length} Ready)
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          toggleReadSource(
                            samagriSourceId,
                            `${selectedVratham.vrathamName} Samagri & Fasting`,
                            `Pooja Samagri for ${selectedVratham.vrathamName}: ${selectedVratham.samagriList.join(
                              ', '
                            )}.\n\nNaivedyam and Prasadam: ${selectedVratham.naivedyamPrasadam}.\n\nFasting and Niyama Rules: ${selectedVratham.upavasaNiyama}`
                          )
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          isReadingSamagri
                            ? 'border-[#B53708] bg-[#B53708] text-white'
                            : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                        }`}
                      >
                        {isReadingSamagri ? (
                          <Square className="w-3 h-3 fill-current" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                        )}
                        <span>{isReadingSamagri ? 'Stop' : 'Read Checklist'}</span>
                      </button>

                      {checkedSamagriCount > 0 && (
                        <button
                          type="button"
                          onClick={resetSamagriForCurrent}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <ul className="divide-y divide-[#E4DDD0] dark:divide-[#2C2722] rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/60 dark:bg-[#161310] overflow-hidden">
                    {selectedVratham.samagriList.map((item, idx) => {
                      const checked = Boolean(currentSamagriMap[String(idx)]);
                      return (
                        <li key={idx}>
                          <button
                            type="button"
                            onClick={() => toggleSamagriItem(idx)}
                            aria-pressed={checked}
                            className="w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-[#F2EDE3]/70 dark:hover:bg-[#1F1B17] transition-colors cursor-pointer"
                          >
                            <span
                              className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                                checked
                                  ? 'border-[#B53708] bg-[#B53708] text-white'
                                  : 'border-[#C8BFB1] dark:border-[#3E3730] bg-white dark:bg-[#1B1815]'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" />}
                            </span>
                            <span
                              className={`text-sm ${
                                checked
                                  ? 'line-through text-[#78716C] dark:text-[#8C847A]'
                                  : 'text-[#1C1917] dark:text-[#F4EFE6]'
                              }`}
                            >
                              {item}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Fasting Rules & Naivedyam Column */}
                <div className="lg:col-span-5 space-y-5">
                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#161310] p-5 space-y-2.5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B] font-medium">
                      Upavasa &amp; Achara
                    </p>
                    <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      Fasting &amp; Vratha Niyama Rules
                    </h4>
                    <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                      {selectedVratham.upavasaNiyama}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#161310] p-5 space-y-2.5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B] font-medium">
                      Maha Naivedyam
                    </p>
                    <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      Sacred Food Offering &amp; Prasadam
                    </h4>
                    <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                      {selectedVratham.naivedyamPrasadam}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#161310] p-5 space-y-2">
                    <div className="flex items-center gap-2 text-[#B53708] dark:text-[#E06A3B]">
                      <CheckSquare className="w-4 h-4" />
                      <span className="text-[11px] uppercase tracking-[0.18em] font-medium">
                        Auspicious Schedule
                      </span>
                    </div>
                    <p className="text-sm text-[#1C1917] dark:text-[#F4EFE6] font-medium">
                      {selectedVratham.sacredDay}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                      Best Muhurta: {selectedVratham.auspiciousTiming} · Typical Duration:{' '}
                      {selectedVratham.duration}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: VRATHA KATHA & UDYAPANAM */}
          {activeSubTab === 'katha' && (
            <div className="space-y-8 max-w-3xl">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B] font-medium">
                    Puranic Vratha Katha · Sacred Listening
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    {selectedVratham.vrathaKathaTitle}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleListenKatha}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isReadingKatha
                      ? 'border-[#B53708] bg-[#B53708] text-white'
                      : 'border-[#B53708] bg-[#B53708] text-white hover:bg-[#962D06]'
                  }`}
                >
                  {isReadingKatha ? (
                    <Square className="w-3.5 h-3.5 fill-current" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                  <span>{isReadingKatha ? 'Stop Vratha Katha' : 'Listen to Vratha Katha'}</span>
                </button>
              </div>

              <div className="space-y-4">
                {selectedVratham.vrathaKathaParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-base text-[#292524] dark:text-[#E7E1D8] leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#161310] p-6 space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B] font-medium">
                  Samapanam · Concluding Rite &amp; Blessings
                </p>
                <h4 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Udyapanam &amp; Phala Shruti
                </h4>
                <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                  {selectedVratham.udyapanamAndPhalashruti}
                </p>
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Full-Picture Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={deityArtwork.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-[#141210]/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full rounded-2xl overflow-hidden border border-white/15 bg-[#1B1815] shadow-2xl"
          >
            <div className="relative">
              <img
                src={deityArtwork.src}
                alt={deityArtwork.alt}
                className="w-full max-h-[75vh] object-contain bg-[#141210]"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close artwork viewer"
                className="absolute top-3 right-3 p-2 rounded-lg bg-[#141210]/80 text-white hover:bg-[#B53708] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-4 sm:p-5 space-y-1 border-t border-white/10">
              <h3 className="font-serif text-lg font-semibold text-[#F9F6F0]">
                {deityArtwork.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#D6CFC5]">{deityArtwork.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
