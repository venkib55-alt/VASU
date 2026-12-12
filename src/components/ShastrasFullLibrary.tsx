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
  ALL_SHASTRAS,
  BESPOKE_SHASTRA_SVG_MAP,
  SCRIPTURE_ARTWORK_MAP,
  type ShastraEntry,
} from '../data/vedicScripturesData';
import { SHASTRA_DEEP_DETAILS } from '../data/shastrasFullDetailsB';
import { SACRED_ARTWORKS, type SacredArtworkSpec } from '../data/sacredArtwork';
import type { ScriptureFullStudy } from '../data/vedasUpanishadsEpisodes';
import type { SpeechReaderSnapshot } from '../utils/sacredSpeechReader';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import type { SoundPreset } from '../types';

interface ShastrasFullLibraryProps {
  shastras: ShastraEntry[];
  studiesById: Record<string, ScriptureFullStudy>;
  speechSnap: SpeechReaderSnapshot;
  ext: ExtendedUITranslations;
  onChant: (sourceId: string, title: string, sanskritText: string) => void;
  onReadNarrative: (sourceId: string, title: string, text: string) => void;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
  onInspectArtwork: (art: SacredArtworkSpec, subtitle: string) => void;
}

export function ShastrasFullLibrary({
  shastras,
  studiesById,
  speechSnap,
  ext,
  onChant,
  onReadNarrative,
  onPlayInstrument,
  onInspectArtwork,
}: ShastrasFullLibraryProps) {
  const list = shastras.length > 0 ? shastras : ALL_SHASTRAS;
  const [selectedId, setSelectedId] = useState<string>(list[0]?.id || 'nyaya-shastra');
  const [selectedEpisodeIndex, setSelectedEpisodeIndex] = useState<number | 'all'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (list.length > 0 && !list.some((s) => s.id === selectedId)) {
      setSelectedId(list[0].id);
      setSelectedEpisodeIndex('all');
    }
  }, [list, selectedId]);

  const activeIdx = Math.max(
    0,
    list.findIndex((s) => s.id === selectedId)
  );
  const current = list[activeIdx] || list[0];
  if (!current) return null;

  const study = studiesById[current.id];
  const deep = SHASTRA_DEEP_DETAILS[current.id];
  const bespokeSvg = BESPOKE_SHASTRA_SVG_MAP[current.id];
  const artwork =
    SACRED_ARTWORKS[SCRIPTURE_ARTWORK_MAP[current.id] || 'chanakyaScrolls'] ||
    SACRED_ARTWORKS.chanakyaScrolls;

  const handleSelectShastra = (id: string) => {
    setSelectedId(id);
    setSelectedEpisodeIndex('all');
  };

  const handleStep = (dir: -1 | 1) => {
    if (list.length <= 1) return;
    const next = list[(activeIdx + dir + list.length) % list.length];
    if (next) handleSelectShastra(next.id);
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

  const allSpeechId = `shastra-full-all-${current.id}`;
  const isReadingAll = speechSnap.isActive && speechSnap.sourceId === allSpeechId;
  const allShlokasChantId = `shastra-full-shlokas-${current.id}`;
  const isChantingAll = speechSnap.isActive && speechSnap.sourceId === allShlokasChantId;

  const fullAudioScript = [
    `${current.name}. ${current.familyLabel}. Founder or Authority: ${current.founderOrAuthor}. ${current.summary}`,
    deep
      ? `Core principles: ${deep.corePrinciples.map((p) => `${p.concept}: ${p.detail}`).join(' ')}`
      : '',
    ...episodes.map((ep) => `${ep.title}. ${ep.narrative.join(' ')} Key essence: ${ep.spiritualTakeaway}`),
  ]
    .filter(Boolean)
    .join('\n\n');

  return (
    <div className="space-y-8">
      {/* 26 Shastras Selector Grid */}
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E4DDD0] dark:border-[#2C2722] pb-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
              Select Any Shastra for Full Treatise Details, Core Doctrines &amp; Episodes
            </p>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Complete Sanātana Shastra Disciplines ({list.length} Shown)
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
          {list.map((shastra) => {
            const isSelected = shastra.id === current.id;
            const epCount = studiesById[shastra.id]?.episodes.length || 0;
            return (
              <button
                key={shastra.id}
                type="button"
                onClick={() => handleSelectShastra(shastra.id)}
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
                    {String(shastra.order).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[11px] tabular-nums ${
                      isSelected ? 'text-white/85' : 'text-[#78716C] dark:text-[#A8A095]'
                    }`}
                  >
                    {epCount} Episodes
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-serif font-semibold truncate">{shastra.name}</p>
                <p
                  className={`text-[11px] truncate ${
                    isSelected ? 'text-white/85' : 'text-[#78716C] dark:text-[#A8A095]'
                  }`}
                >
                  {shastra.familyLabel}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Shastra Full Monograph */}
      <article className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
        {/* Hero Plate */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#1C1611] overflow-hidden">
          {!bespokeSvg && !imageFailed[current.id] ? (
            <img
              src={artwork.src}
              alt={`${current.name} classical plate`}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed((p) => ({ ...p, [current.id]: true }))}
              className={`w-full h-full object-cover ${artwork.objectPosition || 'object-center'}`}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#2B1D12] via-[#1C1510] to-[#3B2414] flex flex-col items-center justify-center p-6 text-center text-[#F3D18E]">
              <BookOpen className="w-10 h-10 mb-2 opacity-85" />
              <p className="font-serif text-2xl sm:text-3xl font-semibold">
                {current.sanskritName}
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-[#EAE3D8]/80">
                {current.familyLabel} · Archival Folio Plate
              </p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/15"
          />

          {!bespokeSvg && (
            <button
              type="button"
              onClick={() =>
                onInspectArtwork(
                  artwork,
                  `${current.name} (${current.sanskritName}) · ${current.familyLabel}`
                )
              }
              className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/55 text-[#F9F6F0] text-xs font-medium hover:bg-black/75 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Full Picture</span>
            </button>
          )}

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 text-[#F9F6F0]">
            <p className="text-xs tracking-widest uppercase text-[#F3D18E]">
              Shastra {String(current.order).padStart(2, '0')} · {current.familyLabel} · {current.domain}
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
              Founded / Codified by {current.founderOrAuthor}
            </p>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="px-5 sm:px-8 py-4 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              onReadNarrative(allSpeechId, `${current.name} Full Details`, fullAudioScript)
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
                <span>Listen to Full Shastra Details</span>
              </>
            )}
          </button>

          {shlokas.length > 0 && (
            <button
              type="button"
              onClick={() =>
                onChant(
                  allShlokasChantId,
                  `${current.name} Sutras & Shlokas`,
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
                  <span>Chant Sutras &amp; Shlokas ({shlokas.length})</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => onPlayInstrument(current.recommendedInstrument, 64)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
            <span>
              Play {ext.instrumentLabels[current.recommendedInstrument] || current.recommendedInstrument}
            </span>
          </button>
        </div>

        {/* Full Monograph Content */}
        <div className="p-5 sm:p-8 lg:p-10 space-y-10">
          {/* Overview & Archival Metadata */}
          <div className="space-y-4">
            <p className="text-base text-[#292524] dark:text-[#E7E0D6] leading-relaxed max-w-3xl">
              {study?.introNote || current.summary}
            </p>
            <p className="text-sm sm:text-base text-[#44403C] dark:text-[#D6CFC5] leading-relaxed max-w-3xl">
              {current.summary}
            </p>

            {deep && (
              <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                <div>
                  <dt className="text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                    Lineage &amp; Classical Masters
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                    {deep.lineageAndEra}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                    Canonical Treatises &amp; Commentaries
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                    {deep.canonicalTexts}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                    Living Relevance &amp; Application
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                    {deep.modernRelevance}
                  </dd>
                </div>
              </dl>
            )}
          </div>

          {/* Core Doctrines & Foundational Principles */}
          {deep && (
            <div className="space-y-4 pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722]">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                  Foundational Architecture &amp; Key Doctrines
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Core Principles of {current.name}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {deep.corePrinciples.map((principle) => (
                  <div
                    key={principle.concept}
                    className="py-4 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-2"
                  >
                    <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {principle.concept}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#B53708] dark:text-[#E06A3B] font-medium">
                      {principle.sanskrit}
                    </p>
                    <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                      {principle.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Full Historical & Philosophical Episodes */}
          {episodes.length > 0 && (
            <div className="space-y-6 pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                    In-Depth Discourses, Stories &amp; Historical Milestones
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Full Shastra Episodes ({episodes.length})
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
                  const epSpeechId = `shastra-ep-${current.id}-${idx}`;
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
                              `${ep.title}. ${ep.narrative.join(' ')} Essential insight: ${ep.spiritualTakeaway}`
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
                          Practical Wisdom:{' '}
                        </span>
                        {ep.spiritualTakeaway}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Authentic Sanskrit Sutras & Shlokas */}
          {shlokas.length > 0 && (
            <div className="space-y-5 pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722]">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                  Original Sanskrit Sutras, Verses &amp; Commentaries
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  Foundational Shlokas of {current.name} ({shlokas.length})
                </h3>
              </div>

              <div className="space-y-5">
                {shlokas.map((sh, sIdx) => {
                  const chantId = `shastra-sh-chant-${current.id}-${sIdx}`;
                  const meaningId = `shastra-sh-mean-${current.id}-${sIdx}`;
                  const copyId = `shastra-sh-copy-${current.id}-${sIdx}`;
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
    </div>
  );
}
