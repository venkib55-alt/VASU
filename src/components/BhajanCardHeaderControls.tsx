import { useState } from 'react';
import { Check, RotateCcw, Share2 } from 'lucide-react';
import {
  buildBhajanShareUrl,
  shareDevotionalContent,
  type ShareResult,
} from '../utils/shareUtils';

export const MIN_READING_SCALE = 85;
export const MAX_READING_SCALE = 150;
export const DEFAULT_READING_SCALE = 100;

interface BhajanCardHeaderControlsProps {
  bhajanId: string;
  title: string;
  openingVerse?: string;
  readingScale: number;
  onChangeReadingScale: (scale: number) => void;
  compact?: boolean;
  shareLabel?: string;
}

/**
 * Quick-access reading scale slider + instant Share button designed to sit
 * directly inside Bhajan card headers and the Bhajan Reader header.
 */
export function BhajanCardHeaderControls({
  bhajanId,
  title,
  openingVerse,
  readingScale,
  onChangeReadingScale,
  compact = true,
  shareLabel = 'Share',
}: BhajanCardHeaderControlsProps) {
  const [shareState, setShareState] = useState<'idle' | 'shared' | 'copied'>('idle');

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = buildBhajanShareUrl(bhajanId);
    const result: ShareResult = await shareDevotionalContent({
      title: `${title} · OnlyDevotional9`,
      text: openingVerse,
      url,
    });
    if (result === 'shared' || result === 'copied') {
      setShareState(result);
      window.setTimeout(() => setShareState('idle'), 2200);
    }
  };

  return (
    <div
      className={`flex items-center justify-between gap-2 ${
        compact
          ? 'pt-2 mt-2 border-t border-[#E4DDD0]/75 dark:border-[#2C2722]/85'
          : ''
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Quick-Access Instant Reading Scale Slider */}
      <div className="flex items-center gap-1.5 min-w-0 flex-1">
        <span
          aria-hidden="true"
          className="text-[10px] font-serif font-semibold text-[#78716C] dark:text-[#A8A095] select-none shrink-0"
        >
          A
        </span>
        <label htmlFor={`bhajan-font-slider-${bhajanId}`} className="sr-only">
          Adjust reading text size for {title}
        </label>
        <input
          id={`bhajan-font-slider-${bhajanId}`}
          type="range"
          min={MIN_READING_SCALE}
          max={MAX_READING_SCALE}
          step={5}
          value={readingScale}
          onChange={(e) => onChangeReadingScale(Number(e.target.value))}
          title={`Reading scale: ${readingScale}%`}
          className={`${
            compact ? 'w-20 sm:w-24' : 'w-24 sm:w-32'
          } h-1.5 accent-[#B53708] dark:accent-[#E06A3B] cursor-pointer`}
        />
        <span
          aria-hidden="true"
          className="text-xs font-serif font-bold text-[#44403C] dark:text-[#D6CFC5] select-none shrink-0"
        >
          A
        </span>
        <span className="text-[11px] font-medium tabular-nums text-[#78716C] dark:text-[#A8A095] w-9 text-right shrink-0">
          {readingScale}%
        </span>
        {readingScale !== DEFAULT_READING_SCALE && (
          <button
            type="button"
            onClick={() => onChangeReadingScale(DEFAULT_READING_SCALE)}
            title="Reset reading scale to 100%"
            aria-label="Reset reading scale to 100%"
            className="p-0.5 rounded text-[#78716C] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Instant Share Button */}
      <button
        type="button"
        onClick={(e) => void handleShare(e)}
        aria-label={`Share ${title}`}
        title={`Share ${title}`}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          shareState !== 'idle'
            ? 'border-[#15803D]/50 bg-[#15803D]/10 text-[#15803D] dark:border-[#4ADE80]/40 dark:text-[#86EFAC]'
            : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#161310] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] dark:hover:border-[#E06A3B] dark:hover:text-[#E06A3B]'
        }`}
      >
        {shareState !== 'idle' ? (
          <Check className="w-3 h-3 shrink-0" />
        ) : (
          <Share2 className="w-3 h-3 shrink-0" />
        )}
        <span>
          {shareState === 'shared'
            ? 'Shared'
            : shareState === 'copied'
              ? 'Copied'
              : shareLabel}
        </span>
      </button>
    </div>
  );
}
