import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
  Play,
  Share2,
  Star,
} from 'lucide-react';
import { NamasteIcon } from './NamasteIcon';
import type {
  Bhajan,
  NavSection,
  PublicStats,
  SoundPreset,
  TranslatedPageItem,
} from '../types';
import type { LanguageCode, UITranslations } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import { getClassicalMusicMeta } from '../data/classicalMusicMeta';
import { SACRED_ARTWORKS } from '../data/sacredArtwork';

interface HeroSectionProps {
  totalBhajans: number;
  featuredBhajan: Bhajan;
  translatedFeatured?: TranslatedPageItem | null;
  publicStats: PublicStats;
  isLiked: boolean;
  likeBusy: boolean;
  homeCommentCount: number;
  language: LanguageCode;
  t: UITranslations;
  ext: ExtendedUITranslations;
  onNavigate: (section: NavSection) => void;
  onOpenBhajan: (bhajan: Bhajan) => void;
  onSelectSoundPreset: (preset: SoundPreset, bpm?: number) => void;
  onToggleLike: () => void;
  onOpenComments: () => void;
  onOpenRating: () => void;
}

export function HeroSection({
  totalBhajans,
  featuredBhajan,
  translatedFeatured = null,
  publicStats,
  isLiked,
  likeBusy,
  homeCommentCount,
  language,
  t,
  ext,
  onNavigate,
  onOpenBhajan,
  onSelectSoundPreset,
  onToggleLike,
  onOpenComments,
  onOpenRating,
}: HeroSectionProps) {
  const [sharedCopied, setSharedCopied] = useState(false);

  const featuredTitle =
    language !== 'en' && translatedFeatured?.title
      ? translatedFeatured.title
      : featuredBhajan.title;
  const featuredVerse =
    language !== 'en' && translatedFeatured?.openingVerse
      ? translatedFeatured.openingVerse
      : featuredBhajan.openingVerse;
  const featuredMusic = getClassicalMusicMeta(featuredBhajan);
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

  return (
    <section className="theme-hero-wash border-b border-[#E4DDD0] dark:border-[#2C2722]">
      <div className="max-w-[1200px] mx-auto px-6 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Concise Welcome & Primary Sanctuary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] mb-3">
                <span className="text-[#B53708] dark:text-[#E06A3B] font-medium">ॐ सुस्वागतम्</span>
                <span aria-hidden="true" className="mx-2 text-[#C4B9A8] dark:text-[#443C34]">·</span>
                <span>{t.heroKicker}</span>
              </p>

              <h1 className="font-serif font-semibold tracking-tight text-[#1C1917] dark:text-[#F4EFE6] max-w-2xl text-balance">
                {t.heroHeadline}
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#57534E] dark:text-[#BDB5AA] max-w-xl">
                {t.heroDescription}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('library')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708]"
                >
                  <span>{t.exploreLibrary}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('vratham-pooja')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>All Gods Vratham &amp; Pooja</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quiet Sanctuary Summary + Community Engagement Strip */}
            <div className="pt-5 border-t border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                <span className="font-medium text-[#1C1917] dark:text-[#F4EFE6] tabular-nums">
                  {totalBhajans} {t.publicHymns}
                </span>
                <span aria-hidden="true">·</span>
                <span>18 Gods Vrathams</span>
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

          {/* Right Column: Daily Contemplation & Featured Offering Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative h-full min-h-[260px] rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-[#141210] flex flex-col justify-end">
              <img
                src={SACRED_ARTWORKS.kurukshetra.src}
                alt={SACRED_ARTWORKS.kurukshetra.alt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#141210]/95 via-[#141210]/72 to-[#141210]/30"
              />

              <div className="relative z-10 p-6 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#E8B088] font-medium">
                    {t.dailyContemplation} · {t.deities[featuredBhajan.deity]}
                  </p>
                  <blockquote className="font-serif italic text-xl leading-snug text-[#F9F6F0]">
                    “{featuredVerse}”
                  </blockquote>
                  <p className="text-xs text-[#D6CFC5]">
                    {featuredTitle} · {featuredMusic.ragam.split('(')[0].trim()} ·{' '}
                    <span className="tabular-nums">{featuredMusic.bpm} BPM</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/15">
                  <button
                    type="button"
                    onClick={() => onOpenBhajan(featuredBhajan)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{t.readFullLyrics}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectSoundPreset(
                        featuredMusic.recommendedInstrument,
                        featuredMusic.bpm
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-white/25 bg-[#141210]/60 text-[#F9F6F0] hover:border-[#E8B088] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>{ext.instrumentLabels[featuredMusic.recommendedInstrument]}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
