import { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Play,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { ScriptureFullStudy } from '../data/vedasUpanishadsEpisodes';
import type { SacredArtworkSpec } from '../data/sacredArtwork';
import type { SpeechReaderSnapshot } from '../utils/sacredSpeechReader';
import type { SoundPreset } from '../types';

export interface ActiveScriptureStudyItem {
  id: string;
  title: string;
  sanskritName: string;
  categoryLabel: string;
  subtitle: string;
  artwork?: SacredArtworkSpec;
  recommendedInstrument: SoundPreset;
  instrumentLabel: string;
  study: ScriptureFullStudy;
}

interface ScriptureStudyModalProps {
  item: ActiveScriptureStudyItem;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  speechSnap: SpeechReaderSnapshot;
  onChant: (sourceId: string, title: string, sanskritText: string) => void;
  onReadNarrative: (sourceId: string, title: string, text: string) => void;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
}

export function ScriptureStudyModal({
  item,
  currentIndex,
  totalCount,
  onClose,
  onNavigate,
  speechSnap,
  onChant,
  onReadNarrative,
  onPlayInstrument,
}: ScriptureStudyModalProps) {
  const [activeTab, setActiveTab] = useState<'episodes' | 'shlokas'>('episodes');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && totalCount > 1) {
        onNavigate('prev');
      } else if (e.key === 'ArrowRight' && totalCount > 1) {
        onNavigate('next');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, onNavigate, totalCount]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const allShlokasChantId = `study-all-shlokas-${item.id}`;
  const isChantingAll = speechSnap.isActive && speechSnap.sourceId === allShlokasChantId;

  const allEpisodesReadId = `study-all-episodes-${item.id}`;
  const isReadingAllEpisodes = speechSnap.isActive && speechSnap.sourceId === allEpisodesReadId;

  const combinedSanskrit = item.study.shlokas.map((s) => s.sanskrit).join(' । ');
  const combinedNarrative = `${item.title}. ${item.study.introNote} ${item.study.episodes
    .map((ep) => `${ep.title}. ${ep.narrative.join(' ')} Takeaway: ${ep.spiritualTakeaway}`)
    .join(' ')}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} Full Episodes and Shlokas`}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] shadow-2xl"
      >
        {/* Top Exhibition Header Strip */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815]">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B] truncate">
              {item.categoryLabel} · {currentIndex + 1} of {totalCount}
            </p>
            <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
              {item.title}{' '}
              <span className="font-normal text-[#78716C] dark:text-[#A8A095]">
                ({item.sanskritName})
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {totalCount > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label="Previous scripture"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label="Next scripture"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close scripture reader"
              className="p-2 rounded-lg text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] hover:bg-[#F2EDE3] dark:hover:bg-[#24201C] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Sanctuary Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Atmospheric Banner Plate */}
          {item.artwork && (
            <div className="relative h-44 sm:h-56 w-full bg-[#1C1611] overflow-hidden">
              <img
                src={item.artwork.src}
                alt={item.artwork.alt}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${item.artwork.objectPosition || 'object-center'}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 px-5 sm:px-8 pb-4 text-[#F9F6F0]">
                <p className="text-xs text-[#F3D18E]">{item.subtitle}</p>
                <p className="mt-1 text-xs sm:text-sm text-[#EAE3D8] max-w-3xl leading-relaxed">
                  {item.study.introNote}
                </p>
              </div>
            </div>
          )}

          {!item.artwork && (
            <div className="px-5 sm:px-8 pt-6 pb-2 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815]">
              <p className="text-xs uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                {item.subtitle}
              </p>
              <p className="mt-2 text-sm text-[#44403C] dark:text-[#D6CFC5] max-w-3xl leading-relaxed pb-4">
                {item.study.introNote}
              </p>
            </div>
          )}

          {/* Mode Tabs & Audio Action Bar */}
          <div className="sticky top-0 z-10 px-5 sm:px-8 py-3.5 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/95 dark:bg-[#141210]/95 backdrop-blur-xs flex flex-wrap items-center justify-between gap-3">
            <div role="tablist" aria-label="Reader sections" className="flex items-center gap-2">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'episodes'}
                onClick={() => setActiveTab('episodes')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'episodes'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Full Episodes ({item.study.episodes.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'shlokas'}
                onClick={() => setActiveTab('shlokas')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'shlokas'
                    ? 'bg-[#B53708] text-white'
                    : 'bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Sanskrit Shlokas ({item.study.shlokas.length})</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {activeTab === 'episodes' ? (
                <button
                  type="button"
                  onClick={() =>
                    onReadNarrative(
                      allEpisodesReadId,
                      `${item.title} · Full Episodes`,
                      combinedNarrative
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isReadingAllEpisodes ? (
                    <>
                      <Square className="w-3 h-3 fill-current text-[#B53708]" />
                      <span>Stop Narration</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                      <span>Listen to All Episodes</span>
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onChant(allShlokasChantId, `${item.title} · Complete Shlokas`, combinedSanskrit)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isChantingAll ? (
                    <>
                      <Square className="w-3 h-3 fill-current" />
                      <span>Stop Chanting</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Chant All Shlokas</span>
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => onPlayInstrument(item.recommendedInstrument, 64)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3 h-3" />
                <span>{item.instrumentLabel}</span>
              </button>
            </div>
          </div>

          {/* Reading Body */}
          <div className="px-5 sm:px-8 py-6 space-y-6">
            {activeTab === 'episodes' ? (
              <div className="space-y-6 max-w-3xl">
                {item.study.episodes.map((ep, idx) => {
                  const epAudioId = `study-ep-${item.id}-${idx}`;
                  const isReadingEp = speechSnap.isActive && speechSnap.sourceId === epAudioId;
                  return (
                    <article
                      key={ep.title}
                      className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 sm:p-7 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
                            {ep.sanskritHeading}
                          </p>
                          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                            {ep.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onReadNarrative(
                              epAudioId,
                              `${item.title} · ${ep.title}`,
                              `${ep.title}. ${ep.narrative.join(' ')} Essential teaching: ${ep.spiritualTakeaway}`
                            )
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            isReadingEp
                              ? 'bg-[#B53708] text-white'
                              : 'bg-[#F9F6F0] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
                          }`}
                        >
                          {isReadingEp ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              <span>Stop</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Listen</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="space-y-3.5 text-[15px] text-[#292524] dark:text-[#E5DED4] leading-relaxed">
                        {ep.narrative.map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>

                      <div className="pt-3.5 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                        <p className="text-xs uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                          Spiritual Essence
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] leading-relaxed">
                          {ep.spiritualTakeaway}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-5 max-w-3xl">
                {item.study.shlokas.map((shloka, idx) => {
                  const chantId = `study-shloka-chant-${item.id}-${idx}`;
                  const meaningId = `study-shloka-meaning-${item.id}-${idx}`;
                  const copyId = `study-shloka-copy-${item.id}-${idx}`;
                  const isChanting = speechSnap.isActive && speechSnap.sourceId === chantId;
                  const isReadingMeaning = speechSnap.isActive && speechSnap.sourceId === meaningId;
                  const isCopied = copiedKey === copyId;

                  return (
                    <article
                      key={`${shloka.citation}-${idx}`}
                      className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 sm:p-6 space-y-3.5"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <p className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
                            {shloka.citation}
                          </p>
                          <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            {shloka.title}
                          </h3>
                        </div>
                        <span className="text-xs font-mono tabular-nums text-[#78716C] dark:text-[#A8A095]">
                          Shloka {idx + 1} / {item.study.shlokas.length}
                        </span>
                      </div>

                      <div className="rounded-xl bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] p-4 space-y-2">
                        <p lang="sa" className="font-serif text-base sm:text-lg text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line leading-relaxed">
                          {shloka.sanskrit}
                        </p>
                        <p
                          data-no-translate="true"
                          className="text-xs sm:text-sm italic text-[#57534E] dark:text-[#BDB5AA] whitespace-pre-line leading-relaxed"
                        >
                          {shloka.transliteration}
                        </p>
                      </div>

                      <p className="text-sm sm:text-[15px] text-[#292524] dark:text-[#E5DED4] leading-relaxed">
                        {shloka.meaning}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onChant(chantId, `${item.title} · ${shloka.title}`, shloka.sanskrit)
                          }
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            isChanting
                              ? 'bg-[#B53708] text-white'
                              : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#1C1917] dark:text-[#F4EFE6] hover:bg-[#B53708] hover:text-white'
                          }`}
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
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            isReadingMeaning
                              ? 'border-[#B53708] bg-[#B53708] text-white'
                              : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708]'
                          }`}
                        >
                          {isReadingMeaning ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              <span>Stop</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Listen Meaning</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleCopy(
                              copyId,
                              `${item.title} (${shloka.citation})\n${shloka.title}\n\n${shloka.sanskrit}\n\n${shloka.transliteration}\n\nMeaning: ${shloka.meaning}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {isCopied ? (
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
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
