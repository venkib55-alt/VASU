import { DEFAULT_LOGO_URL, type SacredBgSelection } from '../types';
import {
  getActiveSacredIcons,
  SacredEmblemSvg,
} from '../data/sacredBackgroundIcons';

interface SacredBackgroundMotifsProps {
  selection: SacredBgSelection;
  visualizerActive?: boolean;
}

const POSITION_SLOTS = [
  'absolute -left-8 top-24 w-44 sm:w-60',
  'absolute -right-8 top-24 w-44 sm:w-60',
  'absolute -left-6 bottom-8 w-44 sm:w-60',
  'absolute -right-6 bottom-8 w-44 sm:w-60',
  'hidden md:block absolute left-1/2 -translate-x-1/2 top-28 w-44 lg:w-52',
  'hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-10 w-44 lg:w-52',
];

/**
 * Architectural, WCAG-safe background layer rendering:
 * 1. The pure-alpha transparent @OnlyDevotional9 Sanātana Dharma brand watermark (zero white background).
 * 2. The user's selected Hindu Gods' Weapons (Ayudhas), Sacred Tilaks, and Divine Vahanas.
 */
export function SacredBackgroundMotifs({
  selection,
  visualizerActive = false,
}: SacredBackgroundMotifsProps) {
  const activeIcons =
    selection.preset === 'none' ? [] : getActiveSacredIcons(selection);

  const opacityClass =
    selection.intensity === 'bold'
      ? 'opacity-[0.095] dark:opacity-[0.13]'
      : selection.intensity === 'subtle'
        ? 'opacity-[0.042] dark:opacity-[0.062]'
        : 'opacity-[0.068] dark:opacity-[0.095]';

  const displayed = activeIcons.slice(0, POSITION_SLOTS.length);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none text-[#B53708] dark:text-[#E06A3B]"
    >
      {/* Centered Pure-Transparent Webpage Brand Watermark Logo (fades out cleanly while live visualizer runs) */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
          visualizerActive ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <img
          src={DEFAULT_LOGO_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="w-[290px] sm:w-[400px] lg:w-[480px] h-auto object-contain opacity-[0.06] dark:opacity-[0.09] dark:brightness-125 transition-opacity duration-300"
        />
      </div>

      {/* Selected Sacred Ayudhas / Tilaks / Vahanas Corner Anchors */}
      {activeIcons.length === 1 ? (
        <>
          <div
            className={`absolute -left-10 top-24 w-56 sm:w-72 ${opacityClass} transition-opacity duration-300`}
          >
            <SacredEmblemSvg
              id={activeIcons[0].id}
              className="w-full h-full"
              strokeWidth={1.25}
            />
          </div>
          <div
            className={`absolute -right-10 top-24 w-56 sm:w-72 ${opacityClass} transition-opacity duration-300 -scale-x-100`}
          >
            <SacredEmblemSvg
              id={activeIcons[0].id}
              className="w-full h-full"
              strokeWidth={1.25}
            />
          </div>
          <div
            className={`hidden sm:block absolute left-1/2 -translate-x-1/2 bottom-4 w-48 sm:w-64 ${opacityClass} opacity-75 transition-opacity duration-300`}
          >
            <SacredEmblemSvg
              id={activeIcons[0].id}
              className="w-full h-full"
              strokeWidth={1.1}
            />
          </div>
        </>
      ) : (
        displayed.map((icon, idx) => (
          <div
            key={`${icon.id}-${idx}`}
            className={`${POSITION_SLOTS[idx]} ${opacityClass} transition-opacity duration-300`}
          >
            <SacredEmblemSvg
              id={icon.id}
              className="w-full h-full"
              strokeWidth={1.3}
            />
          </div>
        ))
      )}
    </div>
  );
}
