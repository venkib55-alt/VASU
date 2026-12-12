import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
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
  ALL_EPIC_PILLARS,
  MAHABHARATA_PARVAS,
  OTHER_SACRED_EPICS,
} from '../data/mahabharataAndEpicsData';
import {
  RAMAYANA_KANDAS,
  type EpicBookEntry,
  type EpicEpisode,
  type EpicPillarId,
} from '../data/ramayanaData';
import { SACRED_ARTWORKS, type SacredArtworkKey } from '../data/sacredArtwork';
import type { LanguageCode } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import type { SoundPreset } from '../types';
import {
  sacredSpeechReader,
  VOICE_PERSONA_OPTIONS,
  type SpeechReaderSnapshot,
  type SpeechVoicePersona,
} from '../utils/sacredSpeechReader';

interface ItihasasEpicsTabProps {
  language: LanguageCode;
  ext: ExtendedUITranslations;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
}

const READ_BOOKS_STORAGE_KEY = 'onlydevotional9_epics_read_v1';

function loadReadBookIds(): Record<string, boolean> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(READ_BOOKS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function getPillarHeroArtworkKey(
  pillar: EpicPillarId,
  book: EpicBookEntry
): SacredArtworkKey {
  if (book.artworkKey && SACRED_ARTWORKS[book.artworkKey]) {
    return book.artworkKey;
  }
  if (pillar === 'ramayana') return 'epicRamayana';
  if (pillar === 'mahabharata') return 'epicMahabharata';
  return 'epicBhagavatam';
}

export function ItihasasEpicsTab({
  language,
  onPlayInstrument,
}: ItihasasEpicsTabProps) {
  const [activePillar, setActivePillar] = useState<EpicPillarId>('ramayana');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBookId, setSelectedBookId] = useState<string>(
    RAMAYANA_KANDAS[0].id
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [readBooks, setReadBooks] = useState<Record<string, boolean>>(() =>
    loadReadBookIds()
  );
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        READ_BOOKS_STORAGE_KEY,
        JSON.stringify(readBooks)
      );
    } catch {
      // ignore localStorage quota issues
    }
  }, [readBooks]);

  const currentPillarSpec = useMemo(() => {
    return (
      ALL_EPIC_PILLARS.find((p) => p.id === activePillar) || ALL_EPIC_PILLARS[0]
    );
  }, [activePillar]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = currentPillarSpec.books;
    if (!q) return list;
    return list.filter((book) => {
      if (
        book.title.toLowerCase().includes(q) ||
        book.subtitle.toLowerCase().includes(q) ||
        book.sanskritTitle.toLowerCase().includes(q) ||
        book.composer.toLowerCase().includes(q) ||
        book.sacredGeography.toLowerCase().includes(q) ||
        book.overview.toLowerCase().includes(q) ||
        book.keyCharacters.some((c) => c.toLowerCase().includes(q)) ||
        book.episodes.some(
          (ep) =>
            ep.title.toLowerCase().includes(q) ||
            ep.narrative.toLowerCase().includes(q) ||
            ep.dharmaLesson.toLowerCase().includes(q)
        )
      ) {
        return true;
      }
      return false;
    });
  }, [currentPillarSpec, searchQuery]);

  const selectedBook: EpicBookEntry = useMemo(() => {
    const exact = currentPillarSpec.books.find((b) => b.id === selectedBookId);
    if (exact && (!searchQuery.trim() || filteredBooks.some((b) => b.id === exact.id))) {
      return exact;
    }
    return filteredBooks[0] || currentPillarSpec.books[0];
  }, [currentPillarSpec, selectedBookId, filteredBooks, searchQuery]);

  const selectedBookIndex = useMemo(() => {
    return currentPillarSpec.books.findIndex((b) => b.id === selectedBook.id);
  }, [currentPillarSpec, selectedBook.id]);

  const prevBook =
    selectedBookIndex > 0 ? currentPillarSpec.books[selectedBookIndex - 1] : null;
  const nextBook =
    selectedBookIndex >= 0 &&
    selectedBookIndex < currentPillarSpec.books.length - 1
      ? currentPillarSpec.books[selectedBookIndex + 1]
      : null;

  const totalBooksAcrossAll =
    RAMAYANA_KANDAS.length +
    MAHABHARATA_PARVAS.length +
    OTHER_SACRED_EPICS.length;

  const pillarReadCount = useMemo(() => {
    return currentPillarSpec.books.filter((b) => Boolean(readBooks[b.id])).length;
  }, [currentPillarSpec, readBooks]);

  const totalReadCount = useMemo(() => {
    return Object.values(readBooks).filter(Boolean).length;
  }, [readBooks]);

  const activeArtworkKey = getPillarHeroArtworkKey(activePillar, selectedBook);
  const artwork = SACRED_ARTWORKS[activeArtworkKey] || SACRED_ARTWORKS.epicRamayana;

  const handleSelectPillar = (pillarId: EpicPillarId) => {
    setActivePillar(pillarId);
    setSearchQuery('');
    const targetPillar =
      ALL_EPIC_PILLARS.find((p) => p.id === pillarId) || ALL_EPIC_PILLARS[0];
    if (targetPillar.books[0]) {
      setSelectedBookId(targetPillar.books[0].id);
    }
  };

  const toggleBookRead = (bookId: string) => {
    setReadBooks((prev) => ({
      ...prev,
      [bookId]: !prev[bookId],
    }));
  };

  const resetProgressForPillar = () => {
    setReadBooks((prev) => {
      const next = { ...prev };
      for (const b of currentPillarSpec.books) {
        delete next[b.id];
      }
      return next;
    });
  };

  const fullBookSourceId = `epic-book-${selectedBook.id}-${language}`;
  const shlokaSourceId = `epic-shloka-${selectedBook.id}`;

  const isReadingFullBook =
    speechSnap.isActive && speechSnap.sourceId === fullBookSourceId;
  const isChantingShloka =
    speechSnap.isActive && speechSnap.sourceId === shlokaSourceId;

  const handleToggleReadFullBook = () => {
    if (isReadingFullBook) {
      sacredSpeechReader.stop();
      return;
    }
    const episodesText = selectedBook.episodes
      .map(
        (ep, i) =>
          `Episode ${i + 1}: ${ep.title}. ${ep.narrative} Dharma Lesson: ${ep.dharmaLesson}`
      )
      .join('\n\n');
    const teachingsText = selectedBook.coreTeachings.join('. ');
    const narration = [
      selectedBook.title,
      selectedBook.subtitle,
      selectedBook.overview,
      `Sacred Shloka Meaning: ${selectedBook.featuredShlokaMeaning}`,
      episodesText,
      `Core Teachings: ${teachingsText}`,
    ].join('\n\n');

    sacredSpeechReader.readText({
      sourceId: fullBookSourceId,
      title: selectedBook.title,
      text: narration,
      language,
    });
  };

  const handleToggleChantShloka = () => {
    if (isChantingShloka) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId: shlokaSourceId,
      title: `${selectedBook.title} · Sacred Shloka`,
      text: selectedBook.featuredShlokaSanskrit,
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const handleToggleReadEpisode = (ep: EpicEpisode) => {
    const epSourceId = `epic-ep-${selectedBook.id}-${ep.id}-${language}`;
    if (speechSnap.isActive && speechSnap.sourceId === epSourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId: epSourceId,
      title: `${selectedBook.title} · ${ep.title}`,
      text: `${ep.title}.\n${ep.chapterRange}.\n\n${ep.narrative}\n\nDharma Lesson: ${ep.dharmaLesson}`,
      language,
    });
  };

  const handleSelectVoicePersona = (persona: SpeechVoicePersona) => {
    sacredSpeechReader.setVoicePersona(persona);
  };

  const isSelectedRead = Boolean(readBooks[selectedBook.id]);

  return (
    <section
      aria-label="Complete Ramayana, Mahabharata and Great Sacred Epics"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8"
    >
      {/* Editorial Hero Banner with Classical Artwork & Inline Voice Picker */}
      <div className="relative overflow-hidden rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#1C1612] text-white">
        <img
          src={artwork.src}
          alt={artwork.alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#14100C]/95 via-[#14100C]/82 to-[#14100C]/45"
        />

        <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#F3B57A] font-medium">
              Sanātana Dharma · Complete Itihasa &amp; Great Epics Library
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.12]">
              Complete Ramayana, Mahabharata &amp; Sacred Epics
            </h1>
            <p className="text-sm sm:text-base text-[#E7DFD3] leading-relaxed">
              Read and listen to all 7 Kandas of Shrimad Valmiki Ramayana, all 18
              Parvas of Vyasa Mahabharata, and 8 timeless devotional classics—with
              chapter-by-chapter episodes, Sanskrit shlokas in your chosen Indian
              script, and voice recitation.
            </p>
            <p className="pt-1 text-xs text-[#D5C9B8] tabular-nums">
              {RAMAYANA_KANDAS.length} Ramayana Kandas · {MAHABHARATA_PARVAS.length}{' '}
              Mahabharata Parvas · {OTHER_SACRED_EPICS.length} Great Classics ·{' '}
              {totalReadCount}/{totalBooksAcrossAll} Books Completed
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <div
              role="group"
              aria-label="Choose narration voice for epics"
              className="inline-flex items-center rounded-xl border border-white/20 bg-[#14100C]/80 backdrop-blur-sm p-1"
            >
              {VOICE_PERSONA_OPTIONS.map((opt) => {
                const active = speechSnap.voicePersona === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectVoicePersona(opt.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#C94414] text-white'
                        : 'text-[#E7DFD3] hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleToggleReadFullBook}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#C94414] hover:bg-[#B53708] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isReadingFullBook ? (
                <Square className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
              <span>
                {isReadingFullBook
                  ? 'Stop Book Narration'
                  : `Listen to ${selectedBook.title.split('—')[0].trim()}`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Pillar Navigation Tabs + Search Control */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E4DDD0] dark:border-[#2C2722]">
        <div
          role="tablist"
          aria-label="Select epic collection"
          className="flex flex-wrap items-center gap-2"
        >
          {ALL_EPIC_PILLARS.map((pillar) => {
            const active = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectPillar(pillar.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#B53708] bg-[#B53708] text-white dark:border-[#C94414] dark:bg-[#C94414]'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]/60 hover:text-[#B53708] dark:hover:text-[#E06A3B]'
                }`}
              >
                <span>{pillar.label}</span>
                <span
                  className={`ml-2 text-[11px] tabular-nums ${
                    active ? 'text-white/85' : 'text-[#78716C] dark:text-[#A8A095]'
                  }`}
                >
                  ({pillar.books.length})
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <label htmlFor="epics-search" className="sr-only">
            Search Kandas, Parvas, episodes, or characters
          </label>
          <input
            id="epics-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Kanda, Parva, episode, character..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#B53708]"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Active Pillar Summary Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B]">
            <span lang="sa">{currentPillarSpec.sanskritLabel}</span> ·{' '}
            {currentPillarSpec.countLabel}
          </p>
          <p className="mt-1 text-sm text-[#57534E] dark:text-[#BDB5AA] max-w-3xl leading-relaxed">
            {currentPillarSpec.summary}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#78716C] dark:text-[#A8A095] shrink-0">
          <span className="tabular-nums">
            Progress: {pillarReadCount}/{currentPillarSpec.books.length} read
          </span>
          {pillarReadCount > 0 && (
            <button
              type="button"
              onClick={resetProgressForPillar}
              className="inline-flex items-center gap-1 text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Two-Column Museum-Editorial Reading Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Index Rail: All Kandas / Parvas / Classics */}
        <aside
          aria-label={`${currentPillarSpec.label} book index`}
          className="lg:col-span-4 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden lg:sticky lg:top-20"
        >
          <div className="px-4 py-3.5 border-b border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]">
              {currentPillarSpec.label}
            </span>
            <span className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
              {filteredBooks.length} of {currentPillarSpec.books.length}
            </span>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="p-6 text-center space-y-2">
              <p className="text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                No matching books or episodes found.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
              >
                Clear search filter
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E4DDD0]/70 dark:divide-[#2C2722] max-h-[68vh] overflow-y-auto">
              {filteredBooks.map((book) => {
                const isSelected = book.id === selectedBook.id;
                const completed = Boolean(readBooks[book.id]);
                return (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => setSelectedBookId(book.id)}
                    className={`w-full text-left px-4 py-3.5 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#F2EDE3] dark:bg-[#26211C]'
                        : 'hover:bg-[#F9F6F0] dark:hover:bg-[#221E1A]'
                    }`}
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p
                        className={`text-sm font-semibold leading-snug ${
                          isSelected
                            ? 'text-[#B53708] dark:text-[#E06A3B]'
                            : 'text-[#1C1917] dark:text-[#F4EFE6]'
                        }`}
                      >
                        {book.title}
                      </p>
                      <p className="text-xs text-[#78716C] dark:text-[#A8A095] line-clamp-1">
                        {book.subtitle}
                      </p>
                      <p className="text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
                        <span lang="sa">{book.sanskritTitle}</span> ·{' '}
                        {book.sargasOrChapters}
                      </p>
                    </div>

                    {completed && (
                      <span
                        title="Marked as read"
                        className="mt-0.5 w-5 h-5 rounded-full bg-[#15803D]/15 text-[#15803D] dark:text-[#4ADE80] flex items-center justify-center shrink-0"
                      >
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </aside>

        {/* Right Full Monograph Reader */}
        <article className="lg:col-span-8 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
          {/* Classical Painting Header Strip with Full-Picture Lightbox Trigger */}
          <div className="relative h-56 sm:h-64 bg-[#1C1612] overflow-hidden">
            <img
              src={artwork.src}
              alt={artwork.alt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#14100C]/92 via-[#14100C]/35 to-transparent"
            />

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-[#14100C]/75 hover:bg-[#14100C] text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Full Picture</span>
            </button>

            <div className="absolute bottom-4 left-5 right-5 flex flex-col gap-1">
              <p
                lang="sa"
                className="text-xs sm:text-sm font-medium text-[#F3B57A]"
              >
                {selectedBook.sanskritTitle}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white leading-tight">
                {selectedBook.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#E7DFD3]">
                {selectedBook.subtitle}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Unboxed Metadata & Action Bar */}
            <div className="space-y-4 pb-6 border-b border-[#E4DDD0] dark:border-[#2C2722]">
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                <strong className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                  {selectedBook.composer}
                </strong>{' '}
                · {selectedBook.sargasOrChapters} ·{' '}
                {selectedBook.approximateVerses}
              </p>

              <p className="text-xs text-[#78716C] dark:text-[#A8A095] flex items-start gap-2">
                <Compass className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0 mt-0.5" />
                <span>
                  <strong className="font-medium text-[#44403C] dark:text-[#D6CFC5]">
                    Sacred Geography:
                  </strong>{' '}
                  {selectedBook.sacredGeography}
                </span>
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleToggleReadFullBook}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isReadingFullBook
                      ? 'bg-[#B53708] text-white'
                      : 'bg-[#B53708] hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] text-white'
                  }`}
                >
                  {isReadingFullBook ? (
                    <Square className="w-3 h-3 fill-current" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isReadingFullBook ? 'Stop Narration' : 'Listen Full Book'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleChantShloka}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isChantingShloka
                      ? 'border-[#B53708] bg-[#B53708]/12 text-[#B53708] dark:text-[#E06A3B]'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]'
                  }`}
                >
                  {isChantingShloka ? (
                    <Square className="w-3 h-3 fill-current" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                  )}
                  <span>
                    {isChantingShloka ? 'Stop Shloka' : 'Chant Shloka'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onPlayInstrument(selectedBook.recommendedInstrument, 76)
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Music className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                  <span>Play Sacred Ambience</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleBookRead(selectedBook.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelectedRead
                      ? 'border-[#15803D]/45 bg-[#15803D]/10 text-[#15803D] dark:text-[#4ADE80]'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isSelectedRead ? 'Completed' : 'Mark Book Read'}</span>
                </button>
              </div>
            </div>

            {/* Book Overview */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
                Sacred Overview
              </h3>
              <p className="text-sm sm:text-base text-[#292524] dark:text-[#E7E2DA] leading-relaxed">
                {selectedBook.overview}
              </p>
              <p className="pt-1 text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                <strong className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                  Key Personalities:
                </strong>{' '}
                {selectedBook.keyCharacters.join(' · ')}
              </p>
            </div>

            {/* Featured Sanskrit Shloka (Auto-converts to selected Indian script!) */}
            <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
                  Sacred Shloka
                </p>
                <button
                  type="button"
                  onClick={handleToggleChantShloka}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                >
                  {isChantingShloka ? (
                    <Square className="w-3 h-3 fill-current" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  <span>{isChantingShloka ? 'Stop' : 'Chant'}</span>
                </button>
              </div>

              <p
                lang="sa"
                className="font-serif text-lg sm:text-xl font-medium text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line leading-relaxed"
              >
                {selectedBook.featuredShlokaSanskrit}
              </p>

              <p
                data-no-translate="true"
                className="font-serif italic text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed"
              >
                {selectedBook.featuredShlokaTransliteration}
              </p>

              <p className="pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722] text-xs sm:text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                {selectedBook.featuredShlokaMeaning}
              </p>
            </div>

            {/* Complete Chapter-by-Chapter Episodes */}
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                <h3 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Complete Episodes ({selectedBook.episodes.length})</span>
                </h3>
                <span className="text-xs text-[#78716C] dark:text-[#A8A095]">
                  Tap Listen on any episode
                </span>
              </div>

              <div className="space-y-4">
                {selectedBook.episodes.map((ep, idx) => {
                  const epSourceId = `epic-ep-${selectedBook.id}-${ep.id}-${language}`;
                  const epReading =
                    speechSnap.isActive && speechSnap.sourceId === epSourceId;
                  return (
                    <div
                      key={ep.id}
                      className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FCFBF8] dark:bg-[#171411] p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] tabular-nums">
                            {String(idx + 1).padStart(2, '0')} · {ep.chapterRange}
                          </p>
                          <h4 className="font-serif text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            {ep.title}
                          </h4>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleReadEpisode(ep)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            epReading
                              ? 'border-[#B53708] bg-[#B53708] text-white'
                              : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708]'
                          }`}
                        >
                          {epReading ? (
                            <Square className="w-3 h-3 fill-current" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                          <span>{epReading ? 'Stop' : 'Listen'}</span>
                        </button>
                      </div>

                      <p className="text-sm text-[#292524] dark:text-[#E2DDD5] leading-relaxed">
                        {ep.narrative}
                      </p>

                      <p className="pt-2.5 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                        <strong className="font-semibold text-[#B53708] dark:text-[#E06A3B]">
                          Dharma Lesson:
                        </strong>{' '}
                        {ep.dharmaLesson}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Core Dharmic Teachings */}
            <div className="space-y-3 pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722]">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B53708] dark:text-[#E06A3B]">
                Eternal Dharmic Teachings
              </h3>
              <ul className="space-y-2 text-sm text-[#44403C] dark:text-[#D6CFC5]">
                {selectedBook.coreTeachings.map((teaching, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="text-[#B53708] dark:text-[#E06A3B] font-serif font-semibold mt-0.5"
                    >
                      ·
                    </span>
                    <span>{teaching}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Previous / Next Book Sequential Reader Controls */}
            <div className="pt-5 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-3">
              {prevBook ? (
                <button
                  type="button"
                  onClick={() => setSelectedBookId(prevBook.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="truncate max-w-[200px] sm:max-w-[260px]">
                    {prevBook.title}
                  </span>
                </button>
              ) : (
                <span />
              )}

              {nextBook && (
                <button
                  type="button"
                  onClick={() => setSelectedBookId(nextBook.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#B53708] hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] text-white transition-colors cursor-pointer"
                >
                  <span className="truncate max-w-[200px] sm:max-w-[260px]">
                    Next: {nextBook.title}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </article>
      </div>

      {/* Full-Picture Classical Artwork Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={artwork.title}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-white/15 bg-[#141210] shadow-2xl"
          >
            <button
              type="button"
              aria-label="Close full picture"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-3 right-3 z-10 p-2 rounded-xl bg-black/70 hover:bg-black text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={artwork.src}
              alt={artwork.alt}
              referrerPolicy="no-referrer"
              className="w-full max-h-[76vh] object-contain bg-black"
            />
            <div className="p-4 sm:p-5 border-t border-white/10">
              <p className="font-serif text-lg font-semibold text-white">
                {artwork.title}
              </p>
              <p className="mt-1 text-xs text-[#D6CFC5]">{artwork.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
