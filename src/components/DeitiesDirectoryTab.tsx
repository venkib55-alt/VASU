import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Flame,
  Flower2,
  Home,
  MapPin,
  Music,
  Search,
  Sparkles,
  Square,
  Users,
  Volume2,
  X,
} from 'lucide-react';
import {
  DEITIES,
  type Bhajan,
  type Deity,
  type SoundPreset,
} from '../types';
import {
  COMPLETE_DEITY_PROFILES,
  DEITY_CATEGORIES,
  type DeityCategory,
} from '../data/deitiesCompleteData';
import {
  DEITY_SACRED_IDENTITIES,
  DeitySacredIcon,
} from '../data/deitySacredSymbols';
import { getDeityArtwork } from '../data/sacredArtwork';
import { getClassicalMusicMeta } from '../data/classicalMusicMeta';
import type { LanguageCode, UITranslations } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import { LanguageSelector } from './LanguageSelector';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';

interface DeitiesDirectoryTabProps {
  allBhajans: Bhajan[];
  language: LanguageCode;
  t: UITranslations;
  ext: ExtendedUITranslations;
  getDisplayBhajan: (bhajan: Bhajan) => {
    title: string;
    subtitle: string;
    openingVerse: string;
  };
  onChangeLanguage: (lang: LanguageCode) => void;
  onOpenBhajan: (bhajan: Bhajan) => void;
  onFilterLibraryByDeity: (deity: Deity) => void;
  onPlaySound: (preset: SoundPreset) => void;
  initialDeity?: Deity | null;
  onOpenMukotiDevatalu?: () => void;
}

export function DeitiesDirectoryTab({
  allBhajans,
  language,
  t,
  ext,
  getDisplayBhajan,
  onChangeLanguage,
  onOpenBhajan,
  onFilterLibraryByDeity,
  onPlaySound,
  initialDeity = null,
  onOpenMukotiDevatalu,
}: DeitiesDirectoryTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | DeityCategory>('All');
  const [activeDeity, setActiveDeity] = useState<Deity>(initialDeity || 'Shiva');
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );
  const detailRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (initialDeity) {
      setActiveDeity(initialDeity);
      setSelectedCategory('All');
      setSearchQuery('');
      window.setTimeout(() => {
        detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [initialDeity]);

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  const hymnsByDeity = useMemo(() => {
    const map: Record<string, Bhajan[]> = {};
    for (const d of DEITIES) map[d] = [];
    for (const b of allBhajans) {
      if (!map[b.deity]) map[b.deity] = [];
      map[b.deity].push(b);
    }
    return map;
  }, [allBhajans]);

  const filteredDeities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEITIES.filter((deity) => {
      const profile = COMPLETE_DEITY_PROFILES[deity];
      if (!profile) return false;
      if (selectedCategory !== 'All' && profile.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const sacred = DEITY_SACRED_IDENTITIES[deity];
      const hymns = hymnsByDeity[deity] || [];
      const haystack = [
        deity,
        t.deities[deity],
        profile.fullName,
        profile.sanskritName,
        profile.title,
        profile.category,
        profile.tattvaAndDomain,
        profile.abode,
        profile.familyAndLineage,
        profile.sacredDay,
        profile.moolaMantra.transliteration,
        profile.moolaMantra.devanagari,
        profile.gayatriMantra.transliteration,
        profile.sacredOfferings.flowers,
        profile.sacredOfferings.naivedyam,
        profile.sacredOfferings.sacredItems,
        profile.spiritualBenefits,
        ...profile.epithets,
        ...profile.avatarsOrForms,
        ...profile.majorFestivals,
        ...profile.majorTemples,
        ...profile.scripturalSources,
        sacred?.ayudha || '',
        sacred?.tilak || '',
        sacred?.vahana || '',
        ...hymns.map((h) => `${h.title} ${h.poet}`),
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((tok) => haystack.includes(tok));
    });
  }, [searchQuery, selectedCategory, t.deities, hymnsByDeity]);

  // Keep activeDeity synced if filtered list changes and excludes current selection
  const currentDeity: Deity = useMemo(() => {
    if (filteredDeities.includes(activeDeity)) return activeDeity;
    return filteredDeities[0] ?? 'Shiva';
  }, [filteredDeities, activeDeity]);

  const profile = COMPLETE_DEITY_PROFILES[currentDeity];
  const sacred = DEITY_SACRED_IDENTITIES[currentDeity];
  const artwork = getDeityArtwork(currentDeity);
  const activeHymns = hymnsByDeity[currentDeity] || [];

  const profileSpeechId = `deity-profile-${currentDeity}-${language}`;
  const moolaChantId = `deity-moola-chant-${currentDeity}`;
  const gayatriChantId = `deity-gayatri-chant-${currentDeity}`;
  const isReadingProfile =
    speechSnap.isActive && speechSnap.sourceId === profileSpeechId;
  const isChantingMoola =
    speechSnap.isActive && speechSnap.sourceId === moolaChantId;
  const isChantingGayatri =
    speechSnap.isActive && speechSnap.sourceId === gayatriChantId;

  const handleToggleChantMantra = (kind: 'moola' | 'gayatri') => {
    const targetId = kind === 'moola' ? moolaChantId : gayatriChantId;
    const isActive = kind === 'moola' ? isChantingMoola : isChantingGayatri;
    if (isActive) {
      sacredSpeechReader.stop();
      return;
    }

    const rawDevanagari =
      kind === 'moola'
        ? profile.moolaMantra.devanagari
        : profile.gayatriMantra.devanagari;

    const cleanMantra = rawDevanagari
      .replace(/\s*[·•|/]\s*/g, ' ॥ ')
      .replace(/\s+/g, ' ')
      .replace(/[।॥]+$/g, '')
      .trim();

    // Repeat 3x with Vedic danda pauses for authentic Japa chanting cadence
    const chantScript = `${cleanMantra} ॥\n${cleanMantra} ॥\n${cleanMantra} ॥`;

    sacredSpeechReader.readText({
      sourceId: targetId,
      title: `${profile.fullName} — ${kind === 'moola' ? 'Moola Mantra' : 'Gayatri Mantra'}`,
      text: chantScript,
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const handleToggleReadProfile = () => {
    if (isReadingProfile) {
      sacredSpeechReader.stop();
      return;
    }
    const text = [
      `${profile.fullName}. ${profile.title}.`,
      `Domain and Tattva: ${profile.tattvaAndDomain}`,
      `Sacred Abode: ${profile.abode}. Family and Lineage: ${profile.familyAndLineage}.`,
      `Moola Mantra Meaning: ${profile.moolaMantra.meaning}`,
      `Sacred Day: ${profile.sacredDay}. Major Festivals: ${profile.majorFestivals.join(', ')}.`,
      `Major Temples: ${profile.majorTemples.join(', ')}.`,
      `Spiritual Benefits: ${profile.spiritualBenefits}`,
    ].join('\n');

    sacredSpeechReader.readText({
      sourceId: profileSpeechId,
      title: profile.fullName,
      text,
      language,
    });
  };

  const handleSelectDeityCard = (deity: Deity) => {
    setActiveDeity(deity);
    if (window.innerWidth < 1024 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-8">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-[#E4DDD0] dark:border-[#2C2722]">
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs tracking-[0.2em] uppercase text-[#B53708] dark:text-[#E06A3B] font-medium">
            {ext.sanatanaDharma} · {t.navDeities} · {DEITIES.length} Sacred Gods &amp; Goddesses
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            {t.browseByDeity} &amp; Complete Sacred Profiles
          </h1>
          <p className="text-sm sm:text-base text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
            Explore complete, scripturally verified profiles of {DEITIES.length} revered Hindu deities — including Sanskrit names, Moola &amp; Gayatri Mantras, lineage, avatars, sacred offerings, festivals, pilgrimage temples, Vedic sources, and devotional hymns.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onOpenMukotiDevatalu && (
            <button
              type="button"
              onClick={onOpenMukotiDevatalu}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#FAF7F2] dark:bg-[#1B1815] border border-[#B53708] dark:border-[#E06A3B] text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white dark:hover:bg-[#E06A3B] dark:hover:text-[#141210] transition-colors"
            >
              <span>Mukoti Devatalu (33 Koti &amp; Vamsham)</span>
            </button>
          )}
          <LanguageSelector
            id="deities-language-selector"
            value={language}
            onChange={onChangeLanguage}
            label={t.translateWebsite}
          />
        </div>
      </header>

      {/* Search & Category Filter Rail */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-xl">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <label htmlFor="deities-search-input" className="sr-only">
              Search deities, mantras, temples, festivals, or offerings
            </label>
            <input
              id="deities-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any God, Goddess, mantra, temple, festival, flower, or Purana (e.g. Shiva, Radha, Shani, Dhanvantari, Tirumala)..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear deity search"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
            Showing <strong className="text-[#1C1917] dark:text-[#F4EFE6]">{filteredDeities.length}</strong> of {DEITIES.length} deities
          </p>
        </div>

        {/* Glowing Sub-Tabs for Deity Traditions */}
        <div
          role="tablist"
          aria-label="Filter gods by sacred tradition"
          className="flex flex-wrap items-center gap-2"
        >
          {DEITY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const count =
              cat === 'All'
                ? DEITIES.length
                : DEITIES.filter((d) => COMPLETE_DEITY_PROFILES[d]?.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#B53708] text-white border-[#B53708]'
                    : 'bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#B53708]/60'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content: Empty State OR Interactive Directory + Complete Profile */}
      {filteredDeities.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white/80 dark:bg-[#1B1815]/80 space-y-3">
          <p className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
            No matching deity found for “{searchQuery}”
          </p>
          <p className="text-sm text-[#57534E] dark:text-[#BDB5AA]">
            Try searching by name (Shiva, Krishna, Durga, Brahma, Shani, Dhanvantari, Jagannath), temple, or festival.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] cursor-pointer"
          >
            Show All {DEITIES.length} Deities
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail: Selectable 36-Gods Directory */}
          <aside className="lg:col-span-4 space-y-2.5 lg:max-h-[1250px] lg:overflow-y-auto lg:pr-1">
            {filteredDeities.map((deity) => {
              const item = COMPLETE_DEITY_PROFILES[deity];
              const isSelected = deity === currentDeity;
              const hymnCount = (hymnsByDeity[deity] || []).length;
              const art = getDeityArtwork(deity);
              return (
                <button
                  key={deity}
                  type="button"
                  onClick={() => handleSelectDeityCard(deity)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                    isSelected
                      ? 'border-[#B53708] bg-[#FAF2E6] dark:bg-[#261D15] shadow-sm'
                      : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white/90 dark:bg-[#1B1815]/90 hover:border-[#B53708]/55'
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#C69338]/50 bg-[#231B13] shrink-0">
                    <img
                      src={art.src}
                      alt={item.fullName}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${art.objectPosition || 'object-top'}`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                        {t.deities[deity]}
                      </span>
                      <span className="w-6 h-6 rounded-lg bg-[#F2EDE3] dark:bg-[#26211C] text-[#B53708] dark:text-[#E06A3B] flex items-center justify-center shrink-0">
                        <DeitySacredIcon deity={deity} className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <p className="font-devanagari text-[11px] text-[#B53708] dark:text-[#E06A3B] truncate">
                      {item.sanskritName}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#78716C] dark:text-[#A8A095] truncate">
                      {item.category} · {hymnCount} {hymnCount === 1 ? 'hymn' : 'hymns'}
                    </p>
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Right Pane: Complete Sacred Deity Profile */}
          <div ref={detailRef} className="lg:col-span-8 space-y-6">
            <article className="rounded-2xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-white dark:bg-[#1B1815] overflow-hidden">
              {/* Banner + Primary Identity */}
              <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#231B13] overflow-hidden relative min-h-[210px]">
                  <img
                    src={artwork.src}
                    alt={profile.fullName}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${artwork.objectPosition || 'object-top'}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="text-[11px] uppercase tracking-widest bg-black/55 backdrop-blur-xs px-2.5 py-1 rounded-lg">
                      {profile.category}
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-black/55 backdrop-blur-xs flex items-center justify-center text-[#FBBF24]">
                      <DeitySacredIcon deity={currentDeity} className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="font-devanagari text-sm text-[#B53708] dark:text-[#E06A3B]">
                      {profile.sanskritName}
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] dark:text-[#F4EFE6] leading-tight">
                      {profile.fullName}
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-[#78716C] dark:text-[#BDB5AA]">
                      {profile.title}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Sacred Names:</strong>{' '}
                      {profile.epithets.join(' · ')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <button
                      type="button"
                      onClick={handleToggleReadProfile}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        isReadingProfile
                          ? 'bg-[#B53708] text-white border-[#B53708]'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                      }`}
                    >
                      {isReadingProfile ? (
                        <Square className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isReadingProfile ? 'Stop Reading' : 'Listen Profile'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onPlaySound(profile.recommendedSound)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF4E8] dark:bg-[#231D17] text-[#9A2E07] dark:text-[#F0B46B] hover:border-[#B53708] transition-colors cursor-pointer"
                    >
                      <Music className="w-3.5 h-3.5" />
                      <span>Play Sacred Sound</span>
                    </button>

                    {activeHymns.length > 0 && (
                      <button
                        type="button"
                        onClick={() => onFilterLibraryByDeity(currentDeity)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer"
                      >
                        <span>Library ({activeHymns.length})</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Iconography Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4DDD0] dark:divide-[#2C2722] bg-[#FCF9F3] dark:bg-[#171411] border-b border-[#E4DDD0] dark:border-[#2C2722]">
                <div className="p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                    Sacred Ayudha / Symbols
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                    {sacred.ayudha}
                  </p>
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                    Sacred Tilak
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                    {sacred.tilak}
                  </p>
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                    Divine Vahana
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                    {sacred.vahana}
                  </p>
                </div>
                <div className="p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                    Auspicious Day
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                    {profile.sacredDay}
                  </p>
                </div>
              </div>

              {/* Body Details */}
              <div className="p-6 space-y-6">
                {/* Sacred Mantras Box */}
                <div className="rounded-xl border border-[#DFC9A4] dark:border-[#3A2E22] bg-[#FAF4E8]/70 dark:bg-[#221C16] p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      <Flame className="w-4 h-4" />
                      <span>Sacred Mantras for Daily Japa</span>
                    </div>
                    <span className="text-[11px] font-medium text-[#78716C] dark:text-[#A8A095]">
                      Authentic Sanskrit Shuddha Uccharana
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                        Moola Mantra
                      </p>
                      <button
                        type="button"
                        onClick={() => handleToggleChantMantra('moola')}
                        aria-pressed={isChantingMoola}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                          isChantingMoola
                            ? 'bg-[#B53708] border-[#B53708] text-white shadow-xs'
                            : 'bg-white dark:bg-[#1B1815] border-[#DFC9A4] dark:border-[#3A2E22] text-[#B53708] dark:text-[#F09A6E] hover:border-[#B53708]'
                        }`}
                      >
                        {isChantingMoola ? (
                          <Square className="w-3 h-3 fill-current" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                        <span>{isChantingMoola ? 'Stop Chant' : 'Chant Moola (3×)'}</span>
                      </button>
                    </div>
                    <p className="font-devanagari text-lg sm:text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      {profile.moolaMantra.devanagari}
                    </p>
                    <p className="font-serif italic text-sm text-[#44403C] dark:text-[#D6CFC5]">
                      {profile.moolaMantra.transliteration}
                    </p>
                    <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                      {profile.moolaMantra.meaning}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E4DDD0] dark:border-[#342D26] space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                        Deity Gayatri Mantra
                      </p>
                      <button
                        type="button"
                        onClick={() => handleToggleChantMantra('gayatri')}
                        aria-pressed={isChantingGayatri}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                          isChantingGayatri
                            ? 'bg-[#B53708] border-[#B53708] text-white shadow-xs'
                            : 'bg-white dark:bg-[#1B1815] border-[#DFC9A4] dark:border-[#3A2E22] text-[#B53708] dark:text-[#F09A6E] hover:border-[#B53708]'
                        }`}
                      >
                        {isChantingGayatri ? (
                          <Square className="w-3 h-3 fill-current" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                        <span>{isChantingGayatri ? 'Stop Chant' : 'Chant Gayatri (3×)'}</span>
                      </button>
                    </div>
                    <p className="font-devanagari text-sm sm:text-base font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                      {profile.gayatriMantra.devanagari}
                    </p>
                    <p className="font-serif italic text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA]">
                      {profile.gayatriMantra.transliteration}
                    </p>
                  </div>
                </div>

                {/* 6-Part Complete Knowledge Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] p-4 space-y-1.5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Cosmic Tattva &amp; Spiritual Role</span>
                    </p>
                    <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                      {profile.tattvaAndDomain}
                    </p>
                    <p className="pt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                      <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Spiritual Grace:</strong>{' '}
                      {profile.spiritualBenefits}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] p-4 space-y-1.5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      <Users className="w-3.5 h-3.5" />
                      <span>Divine Lineage, Family &amp; Abode</span>
                    </p>
                    <p className="text-sm text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                      {profile.familyAndLineage}
                    </p>
                    <p className="pt-1 text-xs text-[#57534E] dark:text-[#BDB5AA] inline-flex items-start gap-1.5">
                      <Home className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B53708] dark:text-[#E06A3B]" />
                      <span>
                        <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Sacred Abode:</strong>{' '}
                        {profile.abode}
                      </span>
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] p-4 space-y-2">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      <Flower2 className="w-3.5 h-3.5" />
                      <span>Sacred Pooja Offerings &amp; Naivedyam</span>
                    </p>
                    <dl className="space-y-1.5 text-xs text-[#44403C] dark:text-[#D6CFC5]">
                      <div>
                        <dt className="inline font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          Flowers &amp; Leaves:{' '}
                        </dt>
                        <dd className="inline">{profile.sacredOfferings.flowers}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          Naivedyam:{' '}
                        </dt>
                        <dd className="inline">{profile.sacredOfferings.naivedyam}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          Sacred Items:{' '}
                        </dt>
                        <dd className="inline">{profile.sacredOfferings.sacredItems}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] p-4 space-y-2">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Sacred Forms &amp; Major Festivals</span>
                    </p>
                    <p className="text-xs text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                      <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Forms / Avatars:</strong>{' '}
                      {profile.avatarsOrForms.join(' · ')}
                    </p>
                    <p className="text-xs text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                      <strong className="text-[#1C1917] dark:text-[#F4EFE6]">Festivals:</strong>{' '}
                      {profile.majorFestivals.join(' · ')}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] p-4 space-y-2">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Major Pilgrimage Temples (Kshetras)</span>
                    </p>
                    <ul className="space-y-1 text-xs text-[#44403C] dark:text-[#D6CFC5]">
                      {profile.majorTemples.map((temple) => (
                        <li key={temple} className="flex items-start gap-1.5">
                          <span className="text-[#B53708] dark:text-[#E06A3B]">•</span>
                          <span>{temple}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] p-4 space-y-2">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Primary Scriptural Sources</span>
                    </p>
                    <ul className="space-y-1 text-xs text-[#44403C] dark:text-[#D6CFC5]">
                      {profile.scripturalSources.map((src) => (
                        <li key={src} className="flex items-start gap-1.5">
                          <span className="text-[#B53708] dark:text-[#E06A3B]">•</span>
                          <span>{src}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Linked Hymns, Bhajans & Stotras */}
                <div className="pt-2 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                      Devotional Bhajans &amp; Stotras for {t.deities[currentDeity]} ({activeHymns.length})
                    </h3>
                    {activeHymns.length > 0 && (
                      <button
                        type="button"
                        onClick={() => onFilterLibraryByDeity(currentDeity)}
                        className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                      >
                        View in Library →
                      </button>
                    )}
                  </div>

                  {activeHymns.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-[#E4DDD0] dark:border-[#2C2722] p-4 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                      Use the Moola Mantra &amp; Gayatri Mantra above for daily Japa, or compose and publish a dedicated hymn for {profile.fullName} in the Library &amp; AI Studio.
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#E4DDD0] dark:divide-[#2C2722] border-y border-[#E4DDD0] dark:border-[#2C2722]">
                      {activeHymns.map((hymn) => {
                        const display = getDisplayBhajan(hymn);
                        const music = getClassicalMusicMeta(hymn);
                        return (
                          <li key={hymn.id}>
                            <button
                              type="button"
                              onClick={() => onOpenBhajan(hymn)}
                              className="w-full py-3.5 flex items-baseline justify-between gap-4 text-left group cursor-pointer"
                            >
                              <div className="min-w-0">
                                <p className="font-serif text-lg font-medium text-[#1C1917] dark:text-[#F4EFE6] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors">
                                  {display.title}
                                </p>
                                <p className="mt-0.5 text-xs text-[#78716C] dark:text-[#A8A095]">
                                  {t.categories[hymn.category]} · {hymn.poet} ·{' '}
                                  {music.ragam.split('(')[0].trim()} · {music.bpm} BPM
                                </p>
                              </div>
                              <span className="text-xs font-medium text-[#B53708] dark:text-[#E06A3B] whitespace-nowrap shrink-0">
                                {t.read} →
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </article>
          </div>
        </div>
      )}
    </section>
  );
}
