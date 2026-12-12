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
  ALL_18_MAHAPURANAS,
  ALL_18_UPAPURANAS,
  SCRIPTURE_ARTWORK_MAP,
  UPAPURANA_ARTWORK_BY_NUMBER,
  type MahapuranaEntry,
  type UpapuranaEntry,
} from '../data/vedicScripturesData';
import { SACRED_ARTWORKS, type SacredArtworkSpec } from '../data/sacredArtwork';
import type { ScriptureFullStudy } from '../data/vedasUpanishadsEpisodes';
import type { SpeechReaderSnapshot } from '../utils/sacredSpeechReader';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import type { SoundPreset } from '../types';

interface PuranaFullEpisodesLibraryProps {
  mahapuranas: MahapuranaEntry[];
  upapuranas: UpapuranaEntry[];
  studiesById: Record<string, ScriptureFullStudy>;
  speechSnap: SpeechReaderSnapshot;
  ext: ExtendedUITranslations;
  onChant: (sourceId: string, title: string, sanskritText: string) => void;
  onReadNarrative: (sourceId: string, title: string, text: string) => void;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
  onInspectArtwork: (art: SacredArtworkSpec, subtitle: string) => void;
}

interface UnifiedPuranaRecord {
  id: string;
  order: number;
  kind: 'mahapurana' | 'upapurana';
  name: string;
  sanskritName: string;
  metaLine: string;
  subtitle: string;
  artwork: SacredArtworkSpec;
  recommendedInstrument: SoundPreset;
  study: ScriptureFullStudy;
}

export function PuranaFullEpisodesLibrary({
  mahapuranas,
  upapuranas,
  studiesById,
  speechSnap,
  ext,
  onChant,
  onReadNarrative,
  onPlayInstrument,
  onInspectArtwork,
}: PuranaFullEpisodesLibraryProps) {
  const [collectionKind, setCollectionKind] = useState<'mahapurana' | 'upapurana'>('mahapurana');
  const [selectedId, setSelectedId] = useState<string>('bhagavata-purana');
  const [selectedEpisodeIndex, setSelectedEpisodeIndex] = useState<number | 'all'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const mahaRecords: UnifiedPuranaRecord[] = (
    mahapuranas.length > 0 ? mahapuranas : ALL_18_MAHAPURANAS
  )
    .filter((p) => Boolean(studiesById[p.id]))
    .map((p) => ({
      id: p.id,
      order: p.order,
      kind: 'mahapurana',
      name: p.name,
      sanskritName: p.sanskritName,
      metaLine: `Mahapurana ${String(p.order).padStart(2, '0')} · ${p.gunaGroup} · ${p.verseCount}`,
      subtitle: `${p.presidingDeity} · ${p.sanskritName}`,
      artwork: SACRED_ARTWORKS[SCRIPTURE_ARTWORK_MAP[p.id] || 'vishnuShesha'],
      recommendedInstrument: p.recommendedInstrument,
      study: studiesById[p.id],
    }));

  const upaRecords: UnifiedPuranaRecord[] = (
    upapuranas.length > 0 ? upapuranas : ALL_18_UPAPURANAS
  )
    .filter((u) => Boolean(studiesById[`upapurana-${u.number}`]))
    .map((u) => ({
      id: `upapurana-${u.number}`,
      order: u.number,
      kind: 'upapurana',
      name: u.name,
      sanskritName: u.sanskritName,
      metaLine: `Upapurana ${String(u.number).padStart(2, '0')} · ${u.tradition}`,
      subtitle: `${u.focus}`,
      artwork: SACRED_ARTWORKS[UPAPURANA_ARTWORK_BY_NUMBER[u.number] || 'puranas'],
      recommendedInstrument: u.tradition.toLowerCase().includes('shiva') ? 'om' : 'veena',
      study: studiesById[`upapurana-${u.number}`],
    }));

  const activeList = collectionKind === 'mahapurana' ? mahaRecords : upaRecords;

  const activeIdx = Math.max(
    0,
    activeList.findIndex((r) => r.id === selectedId)
  );
  const currentRecord = activeList[activeIdx] || activeList[0];

  useEffect(() => {
    if (activeList.length > 0 && !activeList.some((r) => r.id === selectedId)) {
      setSelectedId(activeList[0].id);
      setSelectedEpisodeIndex('all');
    }
  }, [activeList, selectedId]);

  if (!currentRecord) {
    return null;
  }

  const handleSelectPurana = (id: string) => {
    setSelectedId(id);
    setSelectedEpisodeIndex('all');
  };

  const handleStepPurana = (direction: 'prev' | 'next') => {
    if (activeList.length <= 1) return;
    const nextIdx =
      direction === 'prev'
        ? (activeIdx - 1 + activeList.length) % activeList.length
        : (activeIdx + 1) % activeList.length;
    handleSelectPurana(activeList[nextIdx].id);
  };

  const handleCopy = async (key: string, payload: string) => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const episodesToRender =
    selectedEpisodeIndex === 'all'
      ? currentRecord.study.episodes.map((ep, idx) => ({ ep, idx }))
      : currentRecord.study.episodes[selectedEpisodeIndex]
        ? [{ ep: currentRecord.study.episodes[selectedEpisodeIndex], idx: selectedEpisodeIndex }]
        : [];

  const allEpAudioId = `purana-lib-all-ep-${currentRecord.id}`;
  const isReadingAllEp = speechSnap.isActive && speechSnap.sourceId === allEpAudioId;

  const allShlokaAudioId = `purana-lib-all-shloka-${currentRecord.id}`;
  const isChantingAll = speechSnap.isActive && speechSnap.sourceId === allShlokaAudioId;

  const totalMahaEpisodes = mahaRecords.reduce((sum, r) => sum + r.study.episodes.length, 0);
  const totalUpaEpisodes = upaRecords.reduce((sum, r) => sum + r.study.episodes.length, 0);

  return (
    <div className="space-y-8">
      {/* Selector Card: Switch Between 18 Mahapuranas & 18 Upapuranas */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
              अष्टादश महापुराण एवं उपपुराण कथाकोशः · Complete Story Sanctuary
            </p>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Choose Any Purana to Read Full Episodes ({mahaRecords.length + upaRecords.length}{' '}
              Books · {totalMahaEpisodes + totalUpaEpisodes} Full Episodes)
            </h3>
          </div>

          <div role="tablist" aria-label="Purana canon selector" className="flex items-center gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={collectionKind === 'mahapurana'}
              onClick={() => {
                setCollectionKind('mahapurana');
                if (mahaRecords[0]) handleSelectPurana(mahaRecords[0].id);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                collectionKind === 'mahapurana'
                  ? 'bg-[#B53708] text-white'
                  : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
              }`}
            >
              18 Mahapuranas ({totalMahaEpisodes} Episodes)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={collectionKind === 'upapurana'}
              onClick={() => {
                setCollectionKind('upapurana');
                if (upaRecords[0]) handleSelectPurana(upaRecords[0].id);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                collectionKind === 'upapurana'
                  ? 'bg-[#B53708] text-white'
                  : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
              }`}
            >
              18 Upapuranas ({totalUpaEpisodes} Episodes)
            </button>
          </div>
        </div>

        {/* 18-Book Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {activeList.map((rec) => {
            const active = rec.id === currentRecord.id;
            return (
              <button
                key={rec.id}
                type="button"
                onClick={() => handleSelectPurana(rec.id)}
                className={`text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#B53708] bg-[#B53708] text-white'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
                }`}
              >
                <div className="flex items-baseline justify-between gap-1">
                  <span
                    className={`text-[11px] font-mono tabular-nums ${
                      active ? 'text-[#FDE6D8]' : 'text-[#B53708] dark:text-[#E06A3B]'
                    }`}
                  >
                    {String(rec.order).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      active ? 'text-white/80' : 'text-[#78716C] dark:text-[#A8A095]'
                    }`}
                  >
                    {rec.study.episodes.length} Ep
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-semibold truncate">
                  {rec.name.replace(/ Upapurana| Mahapurana| Purana/gi, '').trim()}
                </p>
                <p
                  className={`text-[11px] truncate ${
                    active ? 'text-white/85' : 'text-[#78716C] dark:text-[#A8A095]'
                  }`}
                >
                  {rec.sanskritName}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Purana Full Editorial Reader */}
      <article className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815]">
        {/* Purana Exhibition Banner */}
        <div className="relative aspect-[16/9] sm:aspect-[21/8] w-full bg-[#1C1611] overflow-hidden">
          <img
            src={currentRecord.artwork.src}
            alt={`${currentRecord.name} — ${currentRecord.artwork.alt}`}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${currentRecord.artwork.objectPosition || 'object-center'}`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/40 to-transparent"
          />
          <button
            type="button"
            onClick={() =>
              onInspectArtwork(
                currentRecord.artwork,
                `${currentRecord.name} (${currentRecord.sanskritName})`
              )
            }
            aria-label={`View full artwork for ${currentRecord.name}`}
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/55 text-[#F9F6F0] text-xs font-medium hover:bg-black/80 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>View Full Picture</span>
          </button>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 text-[#F9F6F0]">
            <p className="text-xs tracking-wider uppercase text-[#F3D18E] tabular-nums">
              {currentRecord.metaLine}
            </p>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold leading-snug">
              {currentRecord.name}{' '}
              <span className="font-normal text-[#F3D18E]">({currentRecord.sanskritName})</span>
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#EAE3D8] max-w-3xl leading-relaxed">
              {currentRecord.study.introNote}
            </p>
          </div>
        </div>

        {/* Sticky Audio & Prev/Next Purana Controls */}
        <div className="px-5 sm:px-8 py-4 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#161310] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onReadNarrative(
                  allEpAudioId,
                  `${currentRecord.name} · All Full Episodes`,
                  `${currentRecord.name}. ${currentRecord.study.introNote} ${currentRecord.study.episodes
                    .map(
                      (ep) =>
                        `${ep.title}. ${ep.narrative.join(' ')} Essential teaching: ${ep.spiritualTakeaway}`
                    )
                    .join(' ')}`
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isReadingAllEp ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop Narration</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Listen to All Episodes ({currentRecord.study.episodes.length})</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                onChant(
                  allShlokaAudioId,
                  `${currentRecord.name} · Sacred Shlokas`,
                  currentRecord.study.shlokas.map((s) => s.sanskrit).join(' । ')
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isChantingAll ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current text-[#B53708]" />
                  <span>Stop Chanting</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                  <span>Chant Shlokas ({currentRecord.study.shlokas.length})</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onPlayInstrument(currentRecord.recommendedInstrument, 64)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
              <span>
                {ext.instrumentLabels[currentRecord.recommendedInstrument] ||
                  currentRecord.recommendedInstrument}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStepPurana('prev')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev Purana</span>
            </button>
            <button
              type="button"
              onClick={() => handleStepPurana('next')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Next Purana</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Episode Filter Tabs */}
        <div className="px-5 sm:px-8 pt-6 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedEpisodeIndex('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              selectedEpisodeIndex === 'all'
                ? 'bg-[#B53708] text-white'
                : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
            }`}
          >
            All {currentRecord.study.episodes.length} Episodes
          </button>
          {currentRecord.study.episodes.map((ep, idx) => (
            <button
              key={ep.title}
              type="button"
              onClick={() => setSelectedEpisodeIndex(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedEpisodeIndex === idx
                  ? 'bg-[#B53708] text-white'
                  : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
              }`}
            >
              Episode {idx + 1}
            </button>
          ))}
        </div>

        {/* Full Narrative Episodes Body */}
        <div className="p-5 sm:p-8 lg:p-10 space-y-8">
          <div className="space-y-6 max-w-3xl">
            {episodesToRender.map(({ ep, idx }) => {
              const epAudioId = `purana-lib-ep-${currentRecord.id}-${idx}`;
              const isReadingEp = speechSnap.isActive && speechSnap.sourceId === epAudioId;
              return (
                <section
                  key={ep.title}
                  className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-5 sm:p-7 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
                        {ep.sanskritHeading}
                      </p>
                      <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                        {ep.title}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onReadNarrative(
                          epAudioId,
                          `${currentRecord.name} · ${ep.title}`,
                          `${ep.title}. ${ep.narrative.join(' ')} Spiritual essence: ${ep.spiritualTakeaway}`
                        )
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isReadingEp
                          ? 'bg-[#B53708] text-white'
                          : 'bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
                      }`}
                    >
                      {isReadingEp ? (
                        <>
                          <Square className="w-3 h-3 fill-current" />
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

                  <div className="space-y-3.5 text-[15px] sm:text-base text-[#292524] dark:text-[#E5DED4] leading-relaxed">
                    {ep.narrative.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  <div className="pt-3.5 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                    <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                      Spiritual Essence
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                      {ep.spiritualTakeaway}
                    </p>
                  </div>
                </section>
              );
            })}
          </div>

          {/* Complete Sanskrit Shlokas for This Purana */}
          <div className="pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-5 max-w-3xl">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                प्रमुख श्लोकाः एवं स्तुतयः · Sacred Verses of {currentRecord.name}
              </p>
              <h4 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                Authentic Sanskrit Shlokas &amp; Meanings
              </h4>
            </div>

            <div className="space-y-4">
              {currentRecord.study.shlokas.map((shloka, idx) => {
                const chantId = `purana-lib-shloka-${currentRecord.id}-${idx}`;
                const meaningId = `purana-lib-meaning-${currentRecord.id}-${idx}`;
                const copyKey = `purana-lib-copy-${currentRecord.id}-${idx}`;
                const isChanting = speechSnap.isActive && speechSnap.sourceId === chantId;
                const isReadingMeaning = speechSnap.isActive && speechSnap.sourceId === meaningId;

                return (
                  <div
                    key={`${shloka.citation}-${idx}`}
                    className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h5 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        {shloka.title}
                      </h5>
                      <span className="text-xs text-[#B53708] dark:text-[#E06A3B] font-medium">
                        {shloka.citation}
                      </span>
                    </div>

                    <div className="py-3 border-y border-[#E4DDD0] dark:border-[#2C2722] space-y-1.5">
                      <p lang="sa" className="font-serif text-base sm:text-lg text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line leading-relaxed">
                        {shloka.sanskrit}
                      </p>
                      <p
                        data-no-translate="true"
                        className="text-xs sm:text-sm italic text-[#57534E] dark:text-[#BDB5AA] whitespace-pre-line"
                      >
                        {shloka.transliteration}
                      </p>
                    </div>

                    <p className="text-sm text-[#292524] dark:text-[#E5DED4] leading-relaxed">
                      {shloka.meaning}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onChant(chantId, `${currentRecord.name} · ${shloka.title}`, shloka.sanskrit)
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {isChanting ? (
                          <>
                            <Square className="w-3 h-3 fill-current" />
                            <span>Stop Chant</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Chant Sanskrit</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          onReadNarrative(
                            meaningId,
                            `${shloka.title} · Meaning`,
                            `${shloka.title}. ${shloka.meaning}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {isReadingMeaning ? (
                          <>
                            <Square className="w-3 h-3 fill-current text-[#B53708]" />
                            <span>Stop</span>
                          </>
                        ) : (
                          <>
                            <BookOpen className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                            <span>Listen Meaning</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          void handleCopy(
                            copyKey,
                            `${currentRecord.name} (${shloka.citation})\n${shloka.title}\n\n${shloka.sanskrit}\n\n${shloka.transliteration}\n\nMeaning: ${shloka.meaning}`
                          )
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copiedKey === copyKey ? (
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
                );
              })}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
