import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  Maximize2,
  Play,
  Search,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import {
  BHAGAVAD_GITA_SHLOKAS,
  GITA_THEME_OPTIONS,
  type BhagavadGitaShloka,
  type GitaThemeId,
} from '../data/bhagavadGitaData';
import {
  BHAGAVAD_GITA_CHAPTERS,
  type GitaChapterEpisode,
  type GitaChapterShloka,
} from '../data/bhagavadGitaEpisodes';
import {
  SACRED_ARTWORKS,
  type SacredArtworkKey,
  type SacredArtworkSpec,
} from '../data/sacredArtwork';
import { DeitySacredIcon } from '../data/deitySacredSymbols';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';
import type { LanguageCode } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import type { SoundPreset } from '../types';

interface BhagavadGitaTabProps {
  language: LanguageCode;
  ext: ExtendedUITranslations;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
}

const GALLERY_ARTWORK_KEYS: SacredArtworkKey[] = [
  'kurukshetra',
  'vishwaroopam',
  'rama',
  'ganesha',
  'devi',
  'hanuman',
];

export function BhagavadGitaTab({
  language,
  ext,
  onPlayInstrument,
}: BhagavadGitaTabProps) {
  const [viewMode, setViewMode] = useState<'episodes' | 'gallery'>('episodes');
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [selectedTheme, setSelectedTheme] = useState<GitaThemeId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedWords, setExpandedWords] = useState<Record<string, boolean>>({
    'gita-2-47': true,
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxArtwork, setLightboxArtwork] = useState<{
    art: SacredArtworkSpec;
    caption: string;
  } | null>(null);

  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );
  useEffect(() => sacredSpeechReader.subscribe((next) => setSpeechSnap(next)), []);

  useEffect(() => {
    if (!lightboxArtwork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxArtwork(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxArtwork]);

  const filteredShlokas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BHAGAVAD_GITA_SHLOKAS.filter((s) => {
      if (selectedTheme !== 'all' && s.theme !== selectedTheme) return false;
      if (!q) return true;
      return (
        s.verse.toLowerCase().includes(q) ||
        String(s.chapter).includes(q) ||
        s.title.toLowerCase().includes(q) ||
        s.chapterNameEnglish.toLowerCase().includes(q) ||
        s.sanskrit.toLowerCase().includes(q) ||
        s.transliteration.toLowerCase().includes(q) ||
        s.translation.toLowerCase().includes(q)
      );
    });
  }, [selectedTheme, searchQuery]);

  const handleToggleChant = (shloka: BhagavadGitaShloka) => {
    const sourceId = `gita-chant-${shloka.id}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title: `Bhagavad Gita ${shloka.verse} · ${shloka.title}`,
      text: shloka.sanskrit,
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const handleToggleReadMeaning = (shloka: BhagavadGitaShloka) => {
    const sourceId = `gita-meaning-${shloka.id}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title: `Bhagavad Gita ${shloka.verse} Meaning`,
      text: `Bhagavad Gita Chapter ${shloka.chapter}, Verse ${shloka.verse}. ${shloka.title}. ${shloka.translation} Reflection: ${shloka.lifeApplication}`,
      language,
      recitationStyle: 'standard',
    });
  };

  const handleCopyShloka = async (shloka: BhagavadGitaShloka) => {
    try {
      const payload = [
        `Shrimad Bhagavad Gita — Adhyaya ${shloka.chapter}, Shloka ${shloka.verse}`,
        shloka.title,
        '',
        shloka.sanskrit,
        '',
        shloka.transliteration,
        '',
        `Meaning: ${shloka.translation}`,
        `Reflection: ${shloka.lifeApplication}`,
      ].join('\n');
      await navigator.clipboard.writeText(payload);
      setCopiedId(shloka.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const selectedChapter: GitaChapterEpisode =
    BHAGAVAD_GITA_CHAPTERS.find((c) => c.chapter === selectedChapterNum) ||
    BHAGAVAD_GITA_CHAPTERS[0];

  const handleToggleChapterEpisodeAudio = (chapter: GitaChapterEpisode) => {
    const sourceId = `gita-ep-story-${chapter.chapter}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title: `Bhagavad Gita Adhyaya ${chapter.chapter} · ${chapter.episodeHeading}`,
      text: `Shrimad Bhagavad Gita, Chapter ${chapter.chapter}: ${chapter.englishTitle}. ${chapter.setting} ${chapter.fullEpisode.join(' ')} Key teachings: ${chapter.keyTeachings.join(' ')}`,
      language,
      recitationStyle: 'standard',
    });
  };

  const handleToggleChapterAllChant = (chapter: GitaChapterEpisode) => {
    const sourceId = `gita-ep-all-chant-${chapter.chapter}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title: `Adhyaya ${chapter.chapter} Sanskrit Shlokas`,
      text: chapter.shlokas.map((s) => s.sanskrit).join(' । '),
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const handleToggleChapterShlokaChant = (chapterNum: number, shloka: GitaChapterShloka) => {
    const sourceId = `gita-ep-shloka-chant-${chapterNum}-${shloka.verseRef}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title: `Bhagavad Gita ${shloka.verseRef} · ${shloka.title}`,
      text: shloka.sanskrit,
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const handleToggleChapterShlokaMeaning = (chapterNum: number, shloka: GitaChapterShloka) => {
    const sourceId = `gita-ep-shloka-meaning-${chapterNum}-${shloka.verseRef}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title: `Bhagavad Gita ${shloka.verseRef} Meaning`,
      text: `Bhagavad Gita ${shloka.verseRef}, ${shloka.title}. ${shloka.meaning} Reflection: ${shloka.reflection}`,
      language,
      recitationStyle: 'standard',
    });
  };

  const handleCopyChapterShloka = async (chapter: GitaChapterEpisode, shloka: GitaChapterShloka) => {
    const copyKey = `ep-copy-${chapter.chapter}-${shloka.verseRef}`;
    try {
      const payload = [
        `Shrimad Bhagavad Gita — Adhyaya ${chapter.chapter} (${chapter.sanskritTitle}), Shloka ${shloka.verseRef}`,
        shloka.title,
        '',
        shloka.sanskrit,
        '',
        shloka.transliteration,
        '',
        `Meaning: ${shloka.meaning}`,
        `Reflection: ${shloka.reflection}`,
      ].join('\n');
      await navigator.clipboard.writeText(payload);
      setCopiedId(copyKey);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  const heroArt = SACRED_ARTWORKS.kurukshetra;
  const featuredShloka = BHAGAVAD_GITA_SHLOKAS[0];
  const isHeroChanting =
    speechSnap.isActive && speechSnap.sourceId === `gita-chant-${featuredShloka.id}`;

  return (
    <section
      aria-label="Shrimad Bhagavad Gita Shlokas and Sacred Art Gallery"
      className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 lg:py-12 space-y-10"
    >
      {/* Editorial Exhibition Hero with Full-Bleed Sacred Kurukshetra Painting */}
      <div className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815]">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#1C1611] overflow-hidden">
          {!failedImages.hero ? (
            <img
              src={heroArt.src}
              alt={heroArt.alt}
              referrerPolicy="no-referrer"
              onError={() => setFailedImages((prev) => ({ ...prev, hero: true }))}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#E8C57B] p-6">
              <DeitySacredIcon deity="Krishna" className="w-12 h-12" />
              <p className="font-serif text-lg">{heroArt.title}</p>
            </div>
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10"
          />
          <button
            type="button"
            onClick={() =>
              setLightboxArtwork({
                art: heroArt,
                caption: heroArt.caption,
              })
            }
            aria-label="View full Gita Upadesha artwork"
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/55 text-[#F9F6F0] text-xs font-medium hover:bg-black/75 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>View Full Picture</span>
          </button>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10 text-[#F9F6F0]">
            <p className="text-xs tracking-widest uppercase text-[#F3D18E] mb-2">
              श्रीमद्भगवद्गीता · 18 Adhyayas · Illustrated Sanctuary
            </p>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-semibold leading-tight max-w-3xl [text-wrap:balance]">
              Shrimad Bhagavad Gita Shlokas &amp; Sacred Darshan Gallery
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#EAE3D8] max-w-2xl leading-relaxed">
              Experience all 18 Adhyayas of Lord Shri Krishna’s Kurukshetra discourse in full narrative episodes with 54 authentic Sanskrit shlokas — plus our illustrated 18-shloka Padaccheda Darshan gallery.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleToggleChant(featuredShloka)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B53708] text-white text-xs sm:text-sm font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
              >
                {isHeroChanting ? (
                  <>
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Stop Chanting 2.47</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" />
                    <span>Chant Shloka 2.47 Aloud</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => onPlayInstrument('bansuri', 66)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs sm:text-sm font-medium hover:bg-white/25 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Play {ext.instrumentLabels.bansuri || 'Bansuri Flute'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Clean Mode Switcher Bar */}
        <div className="px-5 sm:px-8 py-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" aria-label="Bhagavad Gita view mode" className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'episodes'}
              onClick={() => setViewMode('episodes')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'episodes'
                  ? 'bg-[#B53708] text-white'
                  : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>All 18 Chapters &amp; Full Episodes (54 Shlokas)</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'gallery'}
              onClick={() => setViewMode('gallery')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                viewMode === 'gallery'
                  ? 'bg-[#B53708] text-white'
                  : 'bg-[#F2EDE3] dark:bg-[#24201C] text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708]'
              }`}
            >
              <Maximize2 className="w-4 h-4" />
              <span>Illustrated Shloka Gallery &amp; Word Meanings</span>
            </button>
          </div>
          <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
            18 Adhyayas · 700 Verses · 54 Featured Shlokas
          </p>
        </div>
      </div>

      {/* VIEW MODE 1: ALL 18 ADHYAYAS — FULL EPISODES & CHAPTER SHLOKAS */}
      {viewMode === 'episodes' && (() => {
        const chapArt = SACRED_ARTWORKS[selectedChapter.artworkKey];
        const isReadingEp =
          speechSnap.isActive &&
          speechSnap.sourceId === `gita-ep-story-${selectedChapter.chapter}`;
        const isChantingChapter =
          speechSnap.isActive &&
          speechSnap.sourceId === `gita-ep-all-chant-${selectedChapter.chapter}`;

        return (
          <div className="space-y-8">
            {/* Interactive 18-Chapter Navigator */}
            <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                    अष्टादश अध्यायाः · Complete Kurukshetra Chronicle
                  </p>
                  <h2 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Select Any Adhyaya (Chapters 1 – 18)
                  </h2>
                </div>
                <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
                  Currently Reading: Adhyaya {selectedChapter.chapter} of 18
                </p>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-2">
                {BHAGAVAD_GITA_CHAPTERS.map((chap) => {
                  const active = chap.chapter === selectedChapter.chapter;
                  return (
                    <button
                      key={chap.chapter}
                      type="button"
                      onClick={() => setSelectedChapterNum(chap.chapter)}
                      className={`text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#B53708] bg-[#B53708] text-white'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
                      }`}
                    >
                      <p
                        className={`text-[11px] font-mono tabular-nums ${
                          active ? 'text-[#FDE6D8]' : 'text-[#B53708] dark:text-[#E06A3B]'
                        }`}
                      >
                        Ch. {String(chap.chapter).padStart(2, '0')}
                      </p>
                      <p className="mt-0.5 text-xs font-medium truncate">
                        {chap.englishTitle.split('·')[0].trim()}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Adhyaya Full Editorial Episode Reader */}
            <article className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815]">
              {/* Chapter Artwork Plate */}
              <div className="relative aspect-[16/9] sm:aspect-[21/8] w-full bg-[#1C1611] overflow-hidden">
                <img
                  src={chapArt.src}
                  alt={`Adhyaya ${selectedChapter.chapter} — ${chapArt.alt}`}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${chapArt.objectPosition || 'object-center'}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/40 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 text-[#F9F6F0]">
                  <p className="text-xs tracking-wider uppercase text-[#F3D18E] tabular-nums">
                    Adhyaya {String(selectedChapter.chapter).padStart(2, '0')} · {selectedChapter.sanskritTitle} · {selectedChapter.verseCount} Verses · {selectedChapter.yogaPath}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold leading-snug">
                    {selectedChapter.englishTitle}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#EAE3D8] max-w-2xl">
                    {selectedChapter.setting}
                  </p>
                </div>
              </div>

              {/* Chapter Audio & Navigation Bar */}
              <div className="px-5 sm:px-8 py-4 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#161310] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleChapterEpisodeAudio(selectedChapter)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isReadingEp ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        <span>Stop Episode Narration</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Listen to Full Episode</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleToggleChapterAllChant(selectedChapter)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isChantingChapter ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current text-[#B53708]" />
                        <span>Stop Chanting</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                        <span>Chant Chapter Shlokas ({selectedChapter.shlokas.length})</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onPlayInstrument(selectedChapter.recommendedInstrument, 64)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                    <span>
                      {ext.instrumentLabels[selectedChapter.recommendedInstrument] ||
                        selectedChapter.recommendedInstrument}
                    </span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={selectedChapter.chapter === 1}
                    onClick={() => setSelectedChapterNum((prev) => Math.max(1, prev - 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Prev Chapter</span>
                  </button>
                  <button
                    type="button"
                    disabled={selectedChapter.chapter === 18}
                    onClick={() => setSelectedChapterNum((prev) => Math.min(18, prev + 1))}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    <span>Next Chapter</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Full Narrative Episode & Key Teachings */}
              <div className="p-6 sm:p-8 lg:p-10 space-y-8">
                <div className="max-w-3xl space-y-4">
                  <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                    Full Narrative Episode
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                    {selectedChapter.episodeHeading}
                  </h3>
                  <div className="space-y-4 text-[15px] sm:text-base text-[#292524] dark:text-[#E5DED4] leading-relaxed">
                    {selectedChapter.fullEpisode.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* Key Teachings */}
                <div className="max-w-3xl pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-3">
                  <h4 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                    Essential Teachings of Adhyaya {selectedChapter.chapter}
                  </h4>
                  <ul className="space-y-2 text-sm text-[#44403C] dark:text-[#D6CFC5] list-disc pl-5 leading-relaxed">
                    {selectedChapter.keyTeachings.map((kt) => (
                      <li key={kt}>{kt}</li>
                    ))}
                  </ul>
                </div>

                {/* Iconic Shlokas of This Chapter */}
                <div className="pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
                      प्रमुख श्लोकाः · Sacred Verses of Adhyaya {selectedChapter.chapter}
                    </p>
                    <h4 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      Complete Shlokas with Chanting &amp; Reflections
                    </h4>
                  </div>

                  <div className="space-y-5 max-w-3xl">
                    {selectedChapter.shlokas.map((shloka) => {
                      const chantKey = `gita-ep-shloka-chant-${selectedChapter.chapter}-${shloka.verseRef}`;
                      const meaningKey = `gita-ep-shloka-meaning-${selectedChapter.chapter}-${shloka.verseRef}`;
                      const copyKey = `ep-copy-${selectedChapter.chapter}-${shloka.verseRef}`;
                      const isChanting = speechSnap.isActive && speechSnap.sourceId === chantKey;
                      const isReading = speechSnap.isActive && speechSnap.sourceId === meaningKey;

                      return (
                        <div
                          key={shloka.verseRef}
                          className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-5 sm:p-6 space-y-3.5"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                              {shloka.title}
                            </h5>
                            <span className="text-xs font-mono tabular-nums font-semibold text-[#B53708] dark:text-[#E06A3B]">
                              Gita {shloka.verseRef}
                            </span>
                          </div>

                          <div className="py-3.5 border-y border-[#E4DDD0] dark:border-[#2C2722] space-y-2">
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
                          <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                            <strong className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                              Reflection:
                            </strong>{' '}
                            {shloka.reflection}
                          </p>

                          <div className="pt-1 flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleChapterShlokaChant(selectedChapter.chapter, shloka)
                              }
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                isChanting
                                  ? 'bg-[#B53708] text-white'
                                  : 'bg-[#B53708] text-white hover:bg-[#962D06]'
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
                                handleToggleChapterShlokaMeaning(selectedChapter.chapter, shloka)
                              }
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              {isReading ? (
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
                              onClick={() => void handleCopyChapterShloka(selectedChapter, shloka)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                            >
                              {copiedId === copyKey ? (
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
      })()}

      {/* VIEW MODE 2: CURATED ILLUSTRATED SHLOKA GALLERY */}
      {viewMode === 'gallery' && (
        <div className="space-y-10">
      {/* Curated Sacred Pictures Strip */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#B53708] dark:text-[#E06A3B]">
              Divine Darshan Collection
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              Sacred Classical Paintings
            </h2>
          </div>
          <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
            Click any artwork to view in full sanctuary frame
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {GALLERY_ARTWORK_KEYS.map((key, index) => {
            const art = SACRED_ARTWORKS[key];
            return (
              <button
                key={key}
                type="button"
                onClick={() => setLightboxArtwork({ art, caption: art.caption })}
                className="group text-left rounded-xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] hover:border-[#B53708] dark:hover:border-[#E06A3B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#231B13]">
                  {!failedImages[`gal-${key}`] ? (
                    <img
                      src={art.src}
                      alt={art.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [`gal-${key}`]: true }))
                      }
                      className={`w-full h-full object-cover ${art.objectPosition || 'object-center'} transition-transform duration-300 group-hover:scale-105`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#E8C57B]">
                      <BookOpen className="w-6 h-6" />
                    </div>
                  )}
                </div>
                <div className="p-2.5">
                  <p className="text-[11px] font-medium text-[#78716C] dark:text-[#A8A095] tabular-nums">
                    Plate 0{index + 1}
                  </p>
                  <p className="mt-0.5 font-serif text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                    {art.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter Bhagavad Gita shlokas by Yoga path"
          className="flex flex-wrap items-center gap-1.5"
        >
          {GITA_THEME_OPTIONS.map((opt) => {
            const active = selectedTheme === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTheme(opt.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#B53708] text-white'
                    : 'bg-[#F2EDE3] dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] border border-[#E4DDD0] dark:border-[#2C2722]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chapter, verse (e.g. 2.47)..."
            aria-label="Search Bhagavad Gita shlokas"
            className="w-full pl-10 pr-4 py-2 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#78716C] focus:outline-none focus:border-[#B53708]"
          />
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
        Showing {filteredShlokas.length} of {BHAGAVAD_GITA_SHLOKAS.length} curated Bhagavad Gita shlokas
      </p>

      {/* Shloka Gallery Grid */}
      {filteredShlokas.length === 0 ? (
        <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-10 text-center space-y-3">
          <p className="font-serif text-xl text-[#1C1917] dark:text-[#F4EFE6]">
            No shlokas matched your search
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTheme('all');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] cursor-pointer"
          >
            Show All 18 Shlokas
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredShlokas.map((shloka) => {
            const art = SACRED_ARTWORKS[shloka.artworkKey];
            const isChanting =
              speechSnap.isActive && speechSnap.sourceId === `gita-chant-${shloka.id}`;
            const isReadingMeaning =
              speechSnap.isActive && speechSnap.sourceId === `gita-meaning-${shloka.id}`;
            const wordsOpen = Boolean(expandedWords[shloka.id]);

            return (
              <article
                key={shloka.id}
                className="rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] flex flex-col"
              >
                {/* Sacred Artwork Frame */}
                <figure className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxArtwork({
                        art,
                        caption: shloka.figureCaption,
                      })
                    }
                    className="group block w-full aspect-[16/10] overflow-hidden bg-[#231B13] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
                  >
                    {!failedImages[shloka.id] ? (
                      <img
                        src={art.src}
                        alt={`${shloka.title} — ${art.alt}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [shloka.id]: true }))
                        }
                        className={`w-full h-full object-cover ${art.objectPosition || 'object-center'} transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#E8C57B]">
                        <DeitySacredIcon deity="Krishna" className="w-9 h-9" />
                        <span className="font-serif text-sm">Shloka {shloka.verse}</span>
                      </div>
                    )}
                  </button>
                  <figcaption className="px-5 py-2 border-b border-[#E4DDD0]/75 dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#161310] text-[11px] font-serif italic text-[#78716C] dark:text-[#A8A095]">
                    {shloka.figureCaption}
                  </figcaption>
                </figure>

                {/* Shloka Content */}
                <div className="p-6 flex-1 flex flex-col space-y-4">
                  {/* Quiet Unboxed Editorial Metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                    <span className="font-semibold text-[#B53708] dark:text-[#E06A3B] tabular-nums">
                      Adhyaya {shloka.chapter} · Shloka {shloka.verse}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{shloka.chapterNameSanskrit}</span>
                    <span aria-hidden="true">·</span>
                    <span>{shloka.chapterNameEnglish.split('—')[0].trim()}</span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-snug">
                    {shloka.title}
                  </h3>

                  {/* Sanskrit Devanagari & Transliteration */}
                  <div className="py-4 border-y border-[#E4DDD0]/80 dark:border-[#2C2722] space-y-2.5">
                    <p lang="sa" className="font-serif text-lg sm:text-[19px] leading-relaxed font-medium text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line">
                      {shloka.sanskrit}
                    </p>
                    <p
                      data-no-translate="true"
                      className="text-xs sm:text-sm italic leading-relaxed text-[#57534E] dark:text-[#BDB5AA] whitespace-pre-line"
                    >
                      {shloka.transliteration}
                    </p>
                  </div>

                  {/* Translation & Practical Life Guidance */}
                  <div className="space-y-3 text-sm leading-relaxed">
                    <p className="text-[#292524] dark:text-[#EAE3D8]">
                      {shloka.translation}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                      <strong className="font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                        Daily Reflection:
                      </strong>{' '}
                      {shloka.lifeApplication}
                    </p>
                  </div>

                  {/* Collapsible Word-by-Word Meaning */}
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedWords((prev) => ({
                          ...prev,
                          [shloka.id]: !prev[shloka.id],
                        }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                    >
                      {wordsOpen ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                      <span>Word-by-Word Sanskrit Meaning (Padaccheda)</span>
                    </button>

                    {wordsOpen && (
                      <dl className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5 text-xs pt-2 border-t border-[#E4DDD0]/60 dark:border-[#2C2722]">
                        {shloka.wordMeanings.map((item) => (
                          <div
                            key={item.word}
                            className="py-1 flex items-baseline justify-between gap-2 border-b border-[#E4DDD0]/40 dark:border-[#2C2722]/70"
                          >
                            <dt className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                              {item.word}
                            </dt>
                            <dd className="text-[#57534E] dark:text-[#BDB5AA] text-right">
                              {item.meaning}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>

                  {/* Interactive Audio & Share Footer */}
                  <div className="mt-auto pt-4 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleChant(shloka)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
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
                      onClick={() => handleToggleReadMeaning(shloka)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isReadingMeaning ? (
                        <>
                          <Square className="w-3 h-3 fill-current text-[#B53708]" />
                          <span>Stop Reading</span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                          <span>Read Meaning</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onPlayInstrument(shloka.recommendedInstrument, shloka.bpm)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3 h-3 text-[#B53708] dark:text-[#E06A3B]" />
                      <span>
                        {ext.instrumentLabels[shloka.recommendedInstrument] ||
                          shloka.recommendedInstrument}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => void handleCopyShloka(shloka)}
                      className="ml-auto inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedId === shloka.id ? (
                        <Check className="w-3.5 h-3.5 text-[#15803D]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedId === shloka.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
        </div>
      )}

      {/* Museum Darshan Picture Lightbox Modal */}
      {lightboxArtwork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxArtwork.art.title}
          onClick={() => setLightboxArtwork(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full rounded-2xl overflow-hidden border border-[#C69338]/40 bg-[#1B1815] text-[#F4EFE6]"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#2C2722]">
              <h3 className="font-serif text-lg font-semibold truncate">
                {lightboxArtwork.art.title}
              </h3>
              <button
                type="button"
                onClick={() => setLightboxArtwork(null)}
                aria-label="Close picture viewer"
                className="p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#12100E] flex items-center justify-center max-h-[72vh] overflow-hidden">
              <img
                src={lightboxArtwork.art.src}
                alt={lightboxArtwork.art.alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
            <div className="px-5 py-3.5 border-t border-[#2C2722] text-xs sm:text-sm font-serif italic text-[#D6CFC5]">
              {lightboxArtwork.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
