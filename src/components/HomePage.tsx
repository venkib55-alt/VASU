import { useState } from 'react';
import {
  ArrowRight,
  Check,
  MessageCircle,
  Share2,
  Star,
  Volume2,
} from 'lucide-react';
import { NamasteIcon, TraditionalNamasteGreeting } from './NamasteIcon';
import {
  DEITIES,
  MOODS,
  type Bhajan,
  type Deity,
  type NavSection,
  type PublicStats,
  type SoundPreset,
  type TranslatedPageItem,
} from '../types';
import type { LanguageCode, UITranslations } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import type { HomeLocalizedCopy } from '../i18n/homeTranslations';
import { BHAGAVAD_GITA_SHLOKAS } from '../data/bhagavadGitaData';
import { ALL_GODS_VRATHAM_POOJA } from '../data/vrathamPoojaData';
import { SacredSoundBar } from './SacredSoundBar';
import type { VisualizerMode } from './SacredSoundVisualizer';
import { SmartSanctuarySearch } from './SmartSanctuarySearch';

interface HomePageProps {
  allBhajans: Bhajan[];
  featuredBhajan: Bhajan;
  pageTranslations: Record<string, TranslatedPageItem>;
  publicStats: PublicStats;
  isLiked: boolean;
  likeBusy: boolean;
  homeCommentCount: number;
  savedCount: number;
  playlistCount: number;
  language: LanguageCode;
  t: UITranslations;
  ext: ExtendedUITranslations;
  homeCopy: HomeLocalizedCopy;
  soundPreset: SoundPreset;
  isSoundPlaying: boolean;
  awaitingGesture: boolean;
  soundVolume: number;
  soundBpm: number;
  visualizerMode: VisualizerMode;
  onChangeVisualizerMode: (mode: VisualizerMode) => void;
  bgVisualizerEnabled: boolean;
  onToggleBgVisualizer: () => void;
  onToggleLike: () => void;
  onOpenComments: () => void;
  onOpenRating: () => void;
  onNavigate: (section: NavSection) => void;
  onOpenBhajan: (bhajan: Bhajan) => void;
  onSelectDeityDirectory?: (deity: Deity) => void;
  onSelectTemple?: (templeId: string) => void;
  onSelectSoundPreset: (preset: SoundPreset, bpm?: number) => void;
  onToggleSoundPlay: () => void;
  onChangeSoundVolume: (vol: number) => void;
  onChangeSoundBpm: (bpm: number) => void;
}

export function HomePage({
  allBhajans,
  publicStats,
  isLiked,
  likeBusy,
  homeCommentCount,
  language,
  t,
  ext,
  soundPreset,
  isSoundPlaying,
  awaitingGesture,
  soundVolume,
  soundBpm,
  visualizerMode,
  onChangeVisualizerMode,
  bgVisualizerEnabled,
  onToggleBgVisualizer,
  onToggleLike,
  onOpenComments,
  onOpenRating,
  onNavigate,
  onOpenBhajan,
  onSelectDeityDirectory,
  onSelectTemple,
  onSelectSoundPreset,
  onToggleSoundPlay,
  onChangeSoundVolume,
  onChangeSoundBpm,
}: HomePageProps) {
  const [sharedCopied, setSharedCopied] = useState(false);

  const averageRating =
    publicStats.ratingCount > 0
      ? (publicStats.ratingSum / publicStats.ratingCount).toFixed(1)
      : null;

  const handleShareHome = async () => {
    const shareUrl = window.location.origin;
    const shareTitle = `${ext.siteName} — ${ext.sanatanaDharma}`;
    const shareText = t.heroHeadline;
    try {
      if (navigator.share) {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      setSharedCopied(true);
      window.setTimeout(() => setSharedCopied(false), 2200);
    } catch {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setSharedCopied(true);
        window.setTimeout(() => setSharedCopied(false), 2200);
      } catch {
        // ignore clipboard denial
      }
    }
  };

  const sanctuaryBriefItems: Array<{
    index: string;
    section: NavSection;
    title: string;
    detail: string;
  }> = [
    {
      index: '01',
      section: 'library',
      title: 'Bhajans, Aartis, Stotras & Ragam Study',
      detail: `${allBhajans.length} devotional hymns across ${DEITIES.length} deities with original script, transliteration, meaning, 5-second Raga preview, and ${MOODS.length} classical & devotional moods.`,
    },
    {
      index: '02',
      section: 'mukoti-devatalu',
      title: 'Mukoti Devatalu — All 33 Koti, Vamsham & Cosmic Interlinks',
      detail: 'Complete archive of all 33 Mukoti Devatalu (12 Adityas, 11 Rudras, 8 Vasus, 2 Ashwini Kumaras) + extended pantheon orders with Puranic histories, Father & Mother Vamsham genealogy, and interactive lineage interlinks.',
    },
    {
      index: '03',
      section: 'bhagavad-gita',
      title: 'Sacred Scriptures, Epics & Voice Recitation',
      detail: `Illustrated Shrimad Bhagavad Gita (${BHAGAVAD_GITA_SHLOKAS.length} shlokas), complete Ramayana & Mahabharata, 4 Vedas, 108 Upanishads, 18 Mahapuranas, and 26 Shastras.`,
    },
    {
      index: '04',
      section: 'visualizer',
      title: 'Authentic Mantra Chants, Classical Music & Visualizers',
      detail: '12 authentic temple mantra chants (Om, Venkatesaya, Gayatri, Ayyappa, Sri Ram, Krishna, Ganapati, Narayana, Vasudeva, Hanuman, Narasimha, Lakshmi) and 32 classical instruments paired with live sacred geometry visualizers.',
    },
    {
      index: '05',
      section: 'vratham-pooja',
      title: 'Vratham, Home Pooja & Vedic Astrology',
      detail: `16-Upachara home pooja guides and Samagri checklists for ${ALL_GODS_VRATHAM_POOJA.length} deities, daily Rasi Phalalu with live Panchangam, and 36-Guna Vedic Kundali matching.`,
    },
    {
      index: '06',
      section: 'dosha-nivarana',
      title: 'Dosha Nivarana Pujas & Sacred Shanti Temples',
      detail: 'Vedic remedies for Kala Sarpa, Kuja/Manglik, Pitru, Rahu–Ketu, Shani Sade Sati & Navagraha doshas with Shanti Homams, Sanskrit mantras, Samagri checklists, and revered Dosha Nivarana Kshetras.',
    },
    {
      index: '07',
      section: 'teerthayatra',
      title: 'Teerthayatra — All-India Temples, Live Maps & Travel Guide',
      detail: 'India-wide pilgrimage guide to temples of all Gods with live interactive Google Maps, route planning, IRCTC railway stations & trains, state RTC buses, airports, and darshan protocols.',
    },
    {
      index: '08',
      section: 'vastu-shastra',
      title: 'Vastu Shastra, Ayurveda, Yoga & Personal Sanctuary',
      detail: 'Interactive 9-zone Vastu Purusha Mandala, Home Vastu Audit, Ayurvedic remedies, guided yoga & hand mudras, devotional creator studio, 42 languages, and personal playlists.',
    },
  ];

  return (
    <>
      {/* Devotional Welcome Note & At-a-Glance Brief of Available Webpage Content */}
      <section
        aria-label="Devotional Welcome Note and Sanctuary Content Overview"
        className="theme-hero-wash border-b border-[#E4DDD0] dark:border-[#2C2722]"
      >
        <div className="max-w-[1200px] mx-auto px-6 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Heartfelt Devotional Welcome Note */}
            <div className="lg:col-span-6 space-y-5">
              {/* Traditional Indian Namaste (Anjali Mudra) Greeting */}
              <TraditionalNamasteGreeting />

              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#78716C] dark:text-[#A8A095] font-medium">
                  <span className="text-[#B53708] dark:text-[#E06A3B]">सुस्वागतम् · Devotional Welcome</span>
                </p>
                <h1 className="mt-2 font-serif font-semibold tracking-tight text-[#1C1917] dark:text-[#F4EFE6] text-balance">
                  Namasthe — Welcome to Your Peaceful Sanātana Dharma Sanctuary
                </h1>
              </div>

              {/* Sanskrit Mangalacharan Blessing */}
              <div className="py-4 border-y border-[#E4DDD0] dark:border-[#2C2722] space-y-1.5">
                <p className="font-serif text-base sm:text-lg text-[#9A3412] dark:text-[#E8A57E] leading-relaxed">
                  ॐ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः। सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत्॥
                </p>
                <p className="font-serif italic text-xs sm:text-sm text-[#57534E] dark:text-[#BDB5AA]">
                  “May all beings abide in peace, health, and inner harmony; may auspiciousness bless every home and heart.”
                </p>
              </div>

              <div className="space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-[#44403C] dark:text-[#D1C9BE] max-w-prose">
                <p>
                  <span className="font-serif font-semibold text-[#B53708] dark:text-[#E06A3B]">
                    Namasthe!
                  </span>{' '}
                  With folded hands and warm reverence, we welcome you to{' '}
                  <span className="font-serif font-bold golden-brand-glow">
                    {ext.siteName}
                  </span>
                  —an open digital temple created for quiet daily prayer, heartfelt bhakti, and unhurried study of Sanātana Dharma. Whether you arrive at Brahma Muhūrta for morning chanting, gather with family for evening aarti, or seek a serene pause in the middle of the day, this sanctuary is offered freely for your contemplation.
                </p>
                <p>
                  Pause for a calm breath, awaken an authentic temple mantra or classical raga below, switch seamlessly into your mother tongue across 42 Indian and worldwide languages, and explore timeless hymns, scriptures, pooja manuals, and Vedic wellness at your own peaceful pace.
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                <p className="font-serif italic text-xs sm:text-sm text-[#78716C] dark:text-[#A8A095]">
                  Lokāḥ Samastāḥ Sukhino Bhavantu · Peace to all worlds
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (soundPreset === 'om' && isSoundPlaying) {
                      onToggleSoundPlay();
                    } else {
                      onSelectSoundPreset('om');
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>
                    {soundPreset === 'om' && isSoundPlaying
                      ? 'Pause Sacred Om Chant'
                      : 'Begin with Sacred Om Chant'}
                  </span>
                </button>
              </div>

              {/* Quiet Community Engagement Strip */}
              <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                  <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6] tabular-nums">
                    {allBhajans.length} {t.publicHymns}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{ALL_GODS_VRATHAM_POOJA.length} Gods Vrathams</span>
                  <span aria-hidden="true">·</span>
                  <span>42 Worldwide Languages</span>
                </div>

                <div
                  role="toolbar"
                  aria-label="Community engagement"
                  className="flex flex-wrap items-center gap-1"
                >
                  <button
                    type="button"
                    disabled={likeBusy}
                    onClick={onToggleLike}
                    aria-pressed={isLiked}
                    title={isLiked ? 'Namasthe offered (Liked)' : 'Like with Namasthe'}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap ${
                      isLiked
                        ? 'bg-[#B53708] text-white dark:bg-[#C94414]'
                        : 'text-[#44403C] dark:text-[#D6CFC5] hover:bg-[#F2EDE3] dark:hover:bg-[#24201C] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
                    }`}
                  >
                    <NamasteIcon filled={isLiked} className="w-4 h-4 shrink-0" />
                    <span>{isLiked ? 'Liked' : 'Like'}</span>
                    <span className="tabular-nums font-semibold">
                      {publicStats.likeCount.toLocaleString()}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenComments}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#44403C] dark:text-[#D6CFC5] hover:bg-[#F2EDE3] dark:hover:bg-[#24201C] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Comments</span>
                    <span className="tabular-nums font-semibold">
                      {homeCommentCount.toLocaleString()}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleShareHome()}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#44403C] dark:text-[#D6CFC5] hover:bg-[#F2EDE3] dark:hover:bg-[#24201C] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {sharedCopied ? (
                      <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80]" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" />
                    )}
                    <span>{sharedCopied ? 'Copied' : 'Share'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenRating}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#B45309] dark:text-[#FBBF24] hover:bg-[#FEF3C7]/60 dark:hover:bg-[#2B2214] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{averageRating ? `${averageRating} ★` : 'Rate'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Brief Overview of All Content Available on This Webpage */}
            <div className="lg:col-span-6 space-y-4">
              <div className="pb-3 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#78716C] dark:text-[#A8A095] font-medium">
                  Sanctuary Guide · At a Glance
                </p>
                <h2 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  What Is Available on This Webpage
                </h2>
              </div>

              <div className="divide-y divide-[#E4DDD0] dark:divide-[#2C2722]">
                {sanctuaryBriefItems.map((item) => (
                  <button
                    key={item.index}
                    type="button"
                    onClick={() => onNavigate(item.section)}
                    className="group w-full text-left py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-4 hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] rounded-lg"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="mt-0.5 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] tabular-nums shrink-0">
                        {item.index}.
                      </span>
                      <div className="space-y-0.5 min-w-0">
                        <h3 className="text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 text-[#A8A095] dark:text-[#6E675F] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Smart Devotional Search & Category/Deity Filter */}
      <section
        aria-label="Smart Devotional Search and Filter"
        className="max-w-[1200px] mx-auto px-6 pt-8 pb-2"
      >
        <SmartSanctuarySearch
          allBhajans={allBhajans}
          onNavigate={onNavigate}
          onOpenBhajan={onOpenBhajan}
          onSelectDeity={onSelectDeityDirectory}
          onSelectTemple={onSelectTemple}
        />
      </section>

      {/* Sacred Background Sound & Classical Instruments */}
      <SacredSoundBar
        preset={soundPreset}
        isPlaying={isSoundPlaying}
        awaitingGesture={awaitingGesture}
        volume={soundVolume}
        bpm={soundBpm}
        language={language}
        ext={ext}
        visualizerMode={visualizerMode}
        onChangeVisualizerMode={onChangeVisualizerMode}
        bgVisualizerEnabled={bgVisualizerEnabled}
        onToggleBgVisualizer={onToggleBgVisualizer}
        onSelectPreset={(next) => onSelectSoundPreset(next)}
        onTogglePlay={onToggleSoundPlay}
        onChangeVolume={onChangeSoundVolume}
        onChangeBpm={onChangeSoundBpm}
      />
    </>
  );
}
