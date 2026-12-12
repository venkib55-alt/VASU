import { useState } from 'react';
import {
  Check,
  Copyright,
  EyeOff,
  Globe,
  Lock,
  Pencil,
  Share2,
  Star,
} from 'lucide-react';
import {
  DEFAULT_LOGO_URL,
  type Deity,
  type NavSection,
  type PublicStats,
  type SiteBranding,
  type SiteVisibility,
} from '../types';
import type { LanguageCode, UITranslations } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import { getWellnessAndReaderCopy } from '../i18n/wellnessAndReaderTranslations';

interface FooterProps {
  branding: SiteBranding;
  isOwner: boolean;
  siteVisibility: SiteVisibility;
  publicStats: PublicStats;
  language: LanguageCode;
  t: UITranslations;
  ext: ExtendedUITranslations;
  homeLabel: string;
  onNavigate: (section: NavSection) => void;
  onSelectDeity: (deity: Deity) => void;
  onOpenRating: () => void;
  onOpenLogoEditor: () => void;
  onOpenOwnerControls: () => void;
  onOwnerSignIn: () => void;
}

export function Footer({
  branding,
  isOwner,
  siteVisibility,
  publicStats,
  language,
  t,
  ext,
  homeLabel,
  onNavigate,
  onSelectDeity,
  onOpenRating,
  onOpenLogoEditor,
  onOpenOwnerControls,
  onOwnerSignIn,
}: FooterProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);
  const wCopy = getWellnessAndReaderCopy(language);
  const displayBrandName =
    language === 'en' ? branding.brandHandle || '@OnlyDevotional9' : `@${ext.siteName}`;
  const displayTagline =
    language === 'en' ? branding.tagline || t.emblemSubtitle : t.emblemSubtitle;
  const averageRating =
    publicStats.ratingCount > 0
      ? (publicStats.ratingSum / publicStats.ratingCount).toFixed(1)
      : null;

  const handleCopySiteUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  const logoFrameClass =
    branding.logoShape === 'rounded'
      ? 'rounded-xl bg-transparent p-0.5'
      : 'rounded-full bg-transparent p-0.5';

  return (
    <footer className="mt-16 border-t border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3]/60 dark:bg-[#181512]">
      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E4DDD0] dark:border-[#2C2722]">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex items-start gap-4">
            <div className={`w-16 h-16 shrink-0 flex items-center justify-center overflow-hidden ${logoFrameClass}`}>
              <img
                src={branding.logoUrl || DEFAULT_LOGO_URL}
                alt={`${branding.brandHandle} Sanātana Dharma transparent emblem`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain dark:brightness-125"
              />
            </div>
            <div>
              <p className="font-serif text-xl font-bold golden-brand-glow inline-block">
                {displayBrandName}
              </p>
              <p className="mt-0.5 text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
                {ext.sanatanaDharma}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E] dark:text-[#BDB5AA] max-w-sm">
                {displayTagline}
              </p>
            </div>
          </div>

          {/* Archive Links */}
          <div className="md:col-span-4">
            <h3 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] mb-3.5">
              Sanctuary Sections
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#44403C] dark:text-[#D6CFC5]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  {homeLabel}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('library')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  {t.navLibrary}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bhagavad-gita')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  Bhagavad Gita
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('itihasas-epics')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  Ramayana &amp; Mahabharata
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('vedas-scriptures')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  Vedas &amp; Puranas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('vratham-pooja')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  Vratham &amp; Pooja
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('rasi-phalalu')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  {wCopy.navRasiPhalalu}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('kundali-matching')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  Kundali Matching
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('vastu-shastra')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  Vastu Shastra
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('vedic-medicine')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  {wCopy.navVedicMedicine}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('yoga-mudras')}
                  className="hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                >
                  {wCopy.navYogaMudras}
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Deities */}
          <div className="md:col-span-3">
            <h3 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] mb-3.5">
              {t.navDeities}
            </h3>
            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#44403C] dark:text-[#D6CFC5]">
              {(['Shiva', 'Krishna', 'Rama', 'Devi', 'Hanuman', 'Ganesha'] as Deity[]).map(
                (deity) => (
                  <button
                    key={deity}
                    type="button"
                    onClick={() => onSelectDeity(deity)}
                    className="text-left hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                  >
                    {t.deities[deity]}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        {/* Copyright & Privacy Notice */}
        <div className="mt-7 rounded-2xl border border-[#B53708]/30 dark:border-[#E06A3B]/35 bg-[#B53708]/8 dark:bg-[#E06A3B]/12 p-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#B53708] dark:bg-[#C94414] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Copyright className="w-4 h-4" />
              </div>
              <div>
                <p className="font-serif text-base sm:text-lg font-bold text-[#1C1917] dark:text-[#F4EFE6]">
                  © {new Date().getFullYear()}{' '}
                  <span className="golden-brand-glow">{displayBrandName}</span> · {ext.sanatanaDharma} — All Rights Reserved
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#44403C] dark:text-[#DDD5C9] max-w-3xl">
                  Personal prayer and sharing with attribution are warmly welcomed;
                  unauthorized commercial reproduction is prohibited.
                </p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#166534] dark:text-[#4ADE80]">
                  <Lock className="w-3 h-3 shrink-0" />
                  <span>
                    Follower Privacy Guarantee: All follower records are stored privately and never exposed publicly.
                  </span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenRating}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Star className="w-3.5 h-3.5 fill-white" />
              <span>
                {averageRating
                  ? `${wCopy.rateWebsite} (${averageRating} ★)`
                  : wCopy.rateWebsite}
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Utility Row — Centered in Middle Bottom */}
        <div className="pt-6 pb-8 flex flex-col items-center justify-center text-center gap-2.5 text-xs text-[#78716C] dark:text-[#A8A095]">
          <p>{ext.publicArchiveFooter}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {isOwner ? (
              <>
                <button
                  type="button"
                  onClick={onOpenOwnerControls}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    siteVisibility === 'public'
                      ? 'border-[#15803D]/40 bg-[#15803D]/8 dark:border-[#4ADE80]/35 dark:bg-[#4ADE80]/10 text-[#15803D] dark:text-[#86EFAC] hover:border-[#15803D]'
                      : 'border-[#B53708]/50 bg-[#B53708]/10 dark:border-[#E06A3B]/45 dark:bg-[#E06A3B]/15 text-[#B53708] dark:text-[#FDBA74] hover:border-[#B53708]'
                  }`}
                >
                  {siteVisibility === 'public' ? (
                    <Globe className="w-3.5 h-3.5" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                  <span>
                    Update / Refresh / {siteVisibility === 'public' ? 'Public' : 'Private'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenLogoEditor}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{ext.editLogoOwner}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onOwnerSignIn}
                className="text-[#78716C] dark:text-[#A8A095] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer whitespace-nowrap"
              >
                {ext.ownerLogoLogin}
              </button>
            )}

            <span aria-hidden="true" className="text-[#C8BFB1] dark:text-[#3A332C]">·</span>

            <button
              type="button"
              onClick={handleCopySiteUrl}
              className="inline-flex items-center gap-1.5 text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedUrl ? (
                <Check className="w-3.5 h-3.5 text-[#15803D]" />
              ) : (
                <Share2 className="w-3.5 h-3.5" />
              )}
              <span>{copiedUrl ? t.websiteLinkCopied : t.shareWebsite}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
