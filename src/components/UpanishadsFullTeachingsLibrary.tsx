import { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import {
  MUKHYA_UPANISHADS,
  SCRIPTURE_ARTWORK_MAP,
  type MukhyaUpanishadEntry,
} from '../data/vedicScripturesData';
import {
  UPANISHAD_108_TRADITION_TEACHINGS,
  UPANISHAD_DEEP_TEACHINGS,
} from '../data/upanishadsFullDetails';
import { SACRED_ARTWORKS, type SacredArtworkSpec } from '../data/sacredArtwork';
import type { ScriptureFullStudy } from '../data/vedasUpanishadsEpisodes';
import type { SpeechReaderSnapshot } from '../utils/sacredSpeechReader';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import type { SoundPreset } from '../types';

interface UpanishadsFullTeachingsLibraryProps {
  upanishads: MukhyaUpanishadEntry[];
  studiesById: Record<string, ScriptureFullStudy>;
  speechSnap: SpeechReaderSnapshot;
  ext: ExtendedUITranslations;
  onChant: (sourceId: string, title: string, sanskritText: string) => void;
  onReadNarrative: (sourceId: string, title: string, text: string) => void;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
  onInspectArtwork: (art: SacredArtworkSpec, subtitle: string) => void;
}

export function UpanishadsFullTeachingsLibrary({
  upanishads,
  studiesById,
  speechSnap,
  ext,
  onChant,
  onReadNarrative,
  onPlayInstrument,
  onInspectArtwork,
}: UpanishadsFullTeachingsLibraryProps) {
  const list = upanishads.length > 0 ? upanishads : MUKHYA_UPANISHADS;
  const [selectedId, setSelectedId] = useState<string>(list[0]?.id || 'isha-upanishad');
  const [selectedEpisodeIndex, setSelectedEpisodeIndex] = useState<number | 'all'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (list.length > 0 && !list.some((u) => u.id === selectedId)) {
      setSelectedId(list[0].id);
      setSelectedEpisodeIndex('all');
    }
  }, [list, selectedId]);

  const activeIdx = Math.max(
    0,
    list.findIndex((u) => u.id === selectedId)
  );
  const current = list[activeIdx] || list[0];
  if (!current) return null;

  const study = studiesById[current.id];
  const deep = UPANISHAD_DEEP_TEACHINGS[current.id];
  const artwork =
    SACRED_ARTWORKS[SCRIPTURE_ARTWORK_MAP[current.id] || 'upanishadDhyana'] ||
    SACRED_ARTWORKS.upanishadDhyana;

  const handleSelectUpanishad = (id: string) => {
    setSelectedId(id);
    setSelectedEpisodeIndex('all');
  };

  const handleStep = (dir: -1 | 1) => {
    if (list.length <= 1) return;
    const next = list[(activeIdx + dir + list.length) % list.length];
    if (next) handleSelectUpanishad(next.id);
  };

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const episodes = study?.episodes || [];
  const shlokas = study?.shlokas || [];
  const visibleEpisodes =
    selectedEpisodeIndex === 'all'
      ? episodes.map((ep, idx) => ({ ep, idx }))
      : episodes[selectedEpisodeIndex]
        ? [{ ep: episodes[selectedEpisodeIndex], idx: selectedEpisodeIndex }]
        : [];

  const allTeachingsSpeechId = `up-full-all-${current.id}`;
  const isReadingAll = speechSnap.isActive && speechSnap.sourceId === allTeachingsSpeechId;
  const allShlokasChantId = `up-full-shlokas-${current.id}`;
  const isChantingAll = speechSnap.isActive && speechSnap.sourceId === allShlokasChantId;

  const fullAudioScript = [
    `${current.name}. ${current.centralTheme}.`,
    deep ? `Core doctrines: ${deep.coreDoctrines.map((d) => `${d.term}: ${d.explanation}`).join(' ')}` : '',
    ...episodes.map((ep) => `${ep.title}. ${ep.narrative.join(' ')} Spiritual essence: ${ep.spiritualTakeaway}`),
  ]
    .filter(Boolean)
    .join('\n\n');

  return (
    <div className="space-y-8">
      {/* 13 Mukhya Upanishads Selector Grid */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
              Select a Principal Upanishad for Complete Teachings &amp; Dialogues
            </p>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              13 Mukhya Upanishads ({list.length} Shown)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {list.map((up) => {
            const isSelected = up.id === current.id;
            const epCount = studiesById[up.id]?.episodes.length || 0;
            return (
              <button
                key={up.id}
                type="button"
                onClick={() => handleSelectUpanishad(up.id)}
                className={`text-left px-3.5 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#B53708] text-white border-[#B53708]'
                    : 'bg-[#FAF7F2] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected ? 'text-[#FDE68A]' : 'text-[#78716C] dark:text-[#A8A095]'
                    }`}
                  >
                    {String(up.order).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'text-white/85' : 'text-[#78716C] dark:text-[#A8A095]'
                    }`}
                  >
                    {epCount} Teachings
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-serif font-semibold truncate">{up.name}</p>
                <p
                  className={`text-[11px] truncate ${
                    isSelected ? 'text-white/85' : 'text-[#B53708] dark:text-[#E06A3B]'
                  }`}
                >
                  {up.sanskritName}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Upanishad Full Exhibition & Structured Teachings Monograph */}
      <article className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
        {/* Artwork Banner */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#1C1611] overflow-hidden">
          {!imageFailed[current.id] ? (
            <img
              src={artwork.src}
              alt={`${current.name} devotional painting`}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed((p) => ({ ...p, [current.id]: true }))}
              className={`w-full h-full object-cover ${artwork.objectPosition || 'object-center'}`}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#E8C57B]">
              <BookOpen className="w-10 h-10" />
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/40 to-black/15"
          />
          <button
            type="button"
            onClick={() =>
              onInspectArtwork(
                artwork,
                `${current.name} (${current.sanskritName}) · ${current.veda}`
              )
            }
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/55 text-[#F9F6F0] text-xs font-medium hover:bg-black/75 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>View Full Picture</span>
          </button>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 text-[#F9F6F0]">
            <p className="text-xs tracking-widest uppercase text-[#F3D18E]">
              Mukhya Upanishad {String(current.order).padStart(2, '0')} · {current.veda} · {current.chaptersSummary}
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="font-serif text-2xl sm:text-4xl font-semibold leading-tight">
                {current.name}
              </h2>
              <span className="text-base sm:text-lg text-[#F3D18E]">
                {current.sanskritName}
              </span>
            </div>
            <p className="mt-2 text-sm sm:text-base text-[#EAE3D8] max-w-3xl leading-relaxed">
              {current.centralTheme}
            </p>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="px-5 sm:px-8 py-4 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              onReadNarrative(
                allTeachingsSpeechId,
                `${current.name} Complete Teachings`,
                fullAudioScript
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#B53708] text-white text-xs sm:text-sm font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
          >
            {isReadingAll ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current" />
                <span>Stop Reading</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4" />
                <span>Listen to Full Teachings</span>
              </>
            )}
          </button>

          {shlokas.length > 0 && (
            <button
              type="button"
              onClick={() =>
                onChant(
                  allShlokasChantId,
                  `${current.name} Mantras`,
                  shlokas.map((s) => s.sanskrit).join(' । ')
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isChantingAll ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop Chanting</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                  <span>Chant All Mantras ({shlokas.length})</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => onPlayInstrument(current.recommendedInstrument, 60)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
            <span>
              Play {ext.instrumentLabels[current.recommendedInstrument] || current.recommendedInstrument}
            </span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-8 lg:p-10 space-y-10">
          {/* Structured Lineage & Overview */}
          <div className="space-y-4">
            <p className="text-base text-[#292524] dark:text-[#E7E0D6] leading-relaxed max-w-3xl">
              {study?.introNote || current.overview}
            </p>

            {deep && (
              <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                    Vedic Lineage &amp; Branch
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                    {deep.vedaAndBranch}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                    Textual Structure
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                    {deep.structure}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                    Principal Dialogues &amp; Seers
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                    {deep.principalDialogues}
                  </dd>
                </div>
              </dl>
            )}
          </div>

          {/* Core Doctrines & Philosophical Pillars */}
          {deep && (
            <div className="space-y-4 pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722]">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                  Core Vedantic Doctrines &amp; Mahavakyas
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Essential Teachings of {current.name}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {deep.coreDoctrines.map((doc) => (
                  <div
                    key={doc.term}
                    className="py-4 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-2"
                  >
                    <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {doc.term}
                    </h4>
                    <p className="text-sm text-[#B53708] dark:text-[#E06A3B] font-medium">
                      {doc.sanskrit}
                    </p>
                    <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                      {doc.explanation}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                <p className="text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                  Daily Contemplation &amp; Lived Practice
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed max-w-3xl">
                  {deep.dailyContemplation}
                </p>
              </div>
            </div>
          )}

          {/* Full Teaching Episodes & Dialogues */}
          {episodes.length > 0 && (
            <div className="space-y-6 pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                    Complete Narratives, Parables &amp; Rishi Dialogues
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Full Teaching Episodes ({episodes.length})
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedEpisodeIndex('all')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selectedEpisodeIndex === 'all'
                        ? 'bg-[#B53708] text-white'
                        : 'bg-[#FAF7F2] dark:bg-[#141210] text-[#57534E] dark:text-[#BDB5AA] border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                    }`}
                  >
                    All {episodes.length} Episodes
                  </button>
                  {episodes.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedEpisodeIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                        selectedEpisodeIndex === idx
                          ? 'bg-[#B53708] text-white'
                          : 'bg-[#FAF7F2] dark:bg-[#141210] text-[#57534E] dark:text-[#BDB5AA] border border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]'
                      }`}
                    >
                      Episode {idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                {visibleEpisodes.map(({ ep, idx }) => {
                  const epSpeechId = `up-ep-${current.id}-${idx}`;
                  const isPlayingEp = speechSnap.isActive && speechSnap.sourceId === epSpeechId;
                  return (
                    <div
                      key={ep.title}
                      className="pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1 max-w-3xl">
                          <p className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
                            {ep.sanskritHeading}
                          </p>
                          <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            {ep.title}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onReadNarrative(
                              epSpeechId,
                              ep.title,
                              `${ep.title}. ${ep.narrative.join(' ')} Essential teaching: ${ep.spiritualTakeaway}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {isPlayingEp ? (
                            <>
                              <Square className="w-3 h-3 fill-current text-[#B53708]" />
                              <span>Stop</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                              <span>Listen Episode</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="space-y-3 max-w-3xl">
                        {ep.narrative.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-[15px] sm:text-base text-[#292524] dark:text-[#E7E0D6] leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      <p className="pt-2 text-sm text-[#57534E] dark:text-[#C7BEB2] max-w-3xl">
                        <span className="font-semibold text-[#B53708] dark:text-[#E06A3B]">
                          Spiritual Essence:{' '}
                        </span>
                        {ep.spiritualTakeaway}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Authentic Sanskrit Mantras & Shlokas */}
          {shlokas.length > 0 && (
            <div className="space-y-5 pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722]">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                  Original Sanskrit Mantras &amp; Meanings
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Sacred Shlokas of {current.name} ({shlokas.length})
                </h3>
              </div>

              <div className="space-y-5">
                {shlokas.map((sh, sIdx) => {
                  const chantId = `up-sh-chant-${current.id}-${sIdx}`;
                  const meaningId = `up-sh-mean-${current.id}-${sIdx}`;
                  const copyId = `up-sh-copy-${current.id}-${sIdx}`;
                  const isChanting = speechSnap.isActive && speechSnap.sourceId === chantId;
                  const isReadingMeaning = speechSnap.isActive && speechSnap.sourceId === meaningId;
                  return (
                    <div
                      key={sh.citation + sIdx}
                      className="p-5 rounded-xl bg-[#FAF7F2] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] space-y-3"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                          {sh.citation} · {sh.title}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onChant(chantId, `${current.name} · ${sh.title}`, sh.sanskrit)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] cursor-pointer whitespace-nowrap"
                          >
                            {isChanting ? (
                              <Square className="w-3 h-3 fill-current text-[#B53708]" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                            )}
                            <span>{isChanting ? 'Stop' : 'Chant Sanskrit'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onReadNarrative(meaningId, `${sh.title} Meaning`, `${sh.title}. ${sh.meaning}`)
                            }
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] cursor-pointer whitespace-nowrap"
                          >
                            {isReadingMeaning ? (
                              <Square className="w-3 h-3 fill-current text-[#B53708]" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5 text-[#78716C]" />
                            )}
                            <span>{isReadingMeaning ? 'Stop' : 'Listen Meaning'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                copyId,
                                `${current.name} (${sh.citation})\n${sh.sanskrit}\n${sh.transliteration}\nMeaning: ${sh.meaning}`
                              )
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] cursor-pointer whitespace-nowrap"
                          >
                            {copiedKey === copyId ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <p
                        lang="sa"
                        className="font-serif text-lg sm:text-xl text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed"
                      >
                        {sh.sanskrit}
                      </p>
                      <p
                        data-no-translate="true"
                        className="text-xs sm:text-sm italic text-[#78716C] dark:text-[#A8A095]"
                      >
                        {sh.transliteration}
                      </p>
                      <p className="text-sm sm:text-base text-[#292524] dark:text-[#E7E0D6] leading-relaxed max-w-3xl">
                        {sh.meaning}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Complete 108 Upanishads — Seven Tradition Teachings Overview */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 sm:p-8 space-y-6">
        <div className="border-b border-[#E4DDD0] dark:border-[#2C2722] pb-4">
          <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
            Complete 108 Muktikopanishad Canon · Seven Wisdom Traditions
          </p>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            Full Teachings Across All 108 Upanishads
          </h3>
          <p className="mt-1.5 text-sm text-[#57534E] dark:text-[#BDB5AA] max-w-3xl leading-relaxed">
            In the Muktikopanishad, Sri Rama teaches Hanuman the complete canon of 108 Upanishads grouped across seven complementary streams of Vedanta, Yoga, Renunciation, and Devotion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {UPANISHAD_108_TRADITION_TEACHINGS.map((group) => (
            <div
              key={group.category}
              className="py-4 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-2.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {group.category}
                </h4>
                <span className="text-xs font-mono tabular-nums text-[#78716C] dark:text-[#A8A095]">
                  {group.count} Upanishads
                </span>
              </div>
              <p className="text-xs text-[#B53708] dark:text-[#E06A3B]">
                {group.sanskritName}
              </p>
              <p className="text-sm text-[#292524] dark:text-[#E7E0D6] leading-relaxed">
                {group.coreFocus}
              </p>
              <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-[#57534E] dark:text-[#C7BEB2] list-disc pl-5">
                {group.principalTeachings.map((pt, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {pt}
                  </li>
                ))}
              </ul>
              <p className="pt-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                <span className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Key Texts:{' '}
                </span>
                {group.representativeTexts}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
