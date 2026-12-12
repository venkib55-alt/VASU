import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Eye,
  Image as ImageIcon,
  Minus,
  Moon,
  Palette,
  Plus,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import type { LanguageCode } from '../i18n/translations';
import {
  getThemeLabel,
  SACRED_MOTIF_OPTIONS,
  THEME_COLOR_OPTIONS,
  type ThemeColorId,
} from '../themes';
import {
  getPresetDefaultIconIds,
  getSacredHeaderSummary,
  SACRED_BACKGROUND_ICONS,
  SacredEmblemSvg,
} from '../data/sacredBackgroundIcons';
import { TypographyControls } from './TypographyControls';
import type {
  BackgroundMotifId,
  SacredBackgroundIntensity,
  SacredBgSelection,
  SacredIconCategory,
  TypographyPrefs,
} from '../types';

interface ThemeMotifPopoverProps {
  themeColor: ThemeColorId;
  sacredBg: SacredBgSelection;
  typographyPrefs: TypographyPrefs;
  darkMode: boolean;
  readingFocus: boolean;
  language: LanguageCode;
  pickerLabel: string;
  paperLightLabel: string;
  eveningDarkLabel: string;
  readingFocusLabel: string;
  updateLogoLabel: string;
  forceOpenSignal?: number;
  onChangeTheme: (id: ThemeColorId) => void;
  onChangeSacredBg: (next: SacredBgSelection) => void;
  onChangeTypography: (next: TypographyPrefs) => void;
  onToggleDarkMode: () => void;
  onToggleReadingFocus: () => void;
  onOpenLogoEditor: () => void;
}

const ICON_CATEGORY_TABS: { id: SacredIconCategory; label: string }[] = [
  { id: 'weapons', label: 'Weapons (8)' },
  { id: 'tilaks', label: 'Tilaks (6)' },
  { id: 'vahanas', label: 'Vahanas (8)' },
];

const INTENSITY_OPTIONS: { id: SacredBackgroundIntensity; label: string }[] = [
  { id: 'subtle', label: 'Subtle' },
  { id: 'medium', label: 'Balanced' },
  { id: 'bold', label: 'Prominent' },
];

export function ThemeMotifPopover({
  themeColor,
  sacredBg,
  typographyPrefs,
  darkMode,
  readingFocus,
  language,
  pickerLabel,
  paperLightLabel,
  eveningDarkLabel,
  readingFocusLabel,
  updateLogoLabel,
  forceOpenSignal = 0,
  onChangeTheme,
  onChangeSacredBg,
  onChangeTypography,
  onToggleDarkMode,
  onToggleReadingFocus,
  onOpenLogoEditor,
}: ThemeMotifPopoverProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'font' | 'themes' | 'icons'>('font');
  const [iconCategory, setIconCategory] = useState<SacredIconCategory>('weapons');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (forceOpenSignal > 0) {
      setActiveTab('icons');
      setOpen(true);
    }
  }, [forceOpenSignal]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const activeTheme =
    THEME_COLOR_OPTIONS.find((t) => t.id === themeColor) || THEME_COLOR_OPTIONS[0];
  const summary = getSacredHeaderSummary(sacredBg);
  const fontScale = typographyPrefs.fontScale || 100;

  const selectedSet = new Set(sacredBg.selectedIconIds);
  const categoryIcons = SACRED_BACKGROUND_ICONS.filter(
    (item) => item.category === iconCategory
  );

  const handleSelectPreset = (preset: BackgroundMotifId) => {
    onChangeSacredBg({
      ...sacredBg,
      preset,
      selectedIconIds: getPresetDefaultIconIds(preset),
    });
  };

  const handleToggleIcon = (iconId: string) => {
    const nextIds = selectedSet.has(iconId)
      ? sacredBg.selectedIconIds.filter((id) => id !== iconId)
      : [...sacredBg.selectedIconIds, iconId];

    if (nextIds.length === 0) {
      onChangeSacredBg({
        ...sacredBg,
        preset: 'none',
        selectedIconIds: [],
      });
      return;
    }

    onChangeSacredBg({
      ...sacredBg,
      preset: 'custom',
      selectedIconIds: nextIds,
    });
  };

  const handleSoloIcon = (iconId: string) => {
    onChangeSacredBg({
      ...sacredBg,
      preset: 'custom',
      selectedIconIds: [iconId],
    });
  };

  const adjustScale = (delta: number) => {
    const next = Math.max(85, Math.min(135, fontScale + delta));
    onChangeTypography({ ...typographyPrefs, fontScale: next });
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          open
            ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
            : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
        }`}
      >
        <span
          aria-hidden="true"
          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
          style={{ backgroundColor: activeTheme.swatch }}
        />
        <span>Theme, Font &amp; Size</span>
        <span className="text-[11px] tabular-nums text-[#78716C] dark:text-[#A8A095]">
          · A {fontScale}%
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#78716C] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Theme, font, font size, dark mode, and sacred icons settings"
          className="absolute left-0 mt-2 w-[360px] sm:w-[500px] max-w-[94vw] max-h-[84vh] overflow-y-auto rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#1B1815] shadow-xl p-4 z-50 space-y-4"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E4DDD0] dark:border-[#2C2722]">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
              <p className="text-xs font-semibold uppercase tracking-widest text-[#1C1917] dark:text-[#F4EFE6]">
                {pickerLabel} · Font &amp; Display
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close display settings"
              className="p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Controls Row: Light/Dark Mode · Quick A-/A+ Font Size · Focus Reading */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] p-2.5">
            <button
              type="button"
              onClick={onToggleDarkMode}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-[#E06A3B]" /> : <Moon className="w-3.5 h-3.5 text-[#B53708]" />}
              <span>{darkMode ? paperLightLabel : eveningDarkLabel}</span>
            </button>

            <div
              role="group"
              aria-label="Quick webpage font size"
              className="inline-flex items-center rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#1B1815] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => adjustScale(-5)}
                disabled={fontScale <= 85}
                aria-label="Decrease font size"
                className="px-2 py-1.5 text-xs text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708] disabled:opacity-35 cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => onChangeTypography({ ...typographyPrefs, fontScale: 100 })}
                title="Reset font size to 100%"
                className="px-2 py-1.5 text-[11px] font-semibold tabular-nums text-[#1C1917] dark:text-[#F4EFE6] border-x border-[#E4DDD0] dark:border-[#2C2722] cursor-pointer"
              >
                A {fontScale}%
              </button>
              <button
                type="button"
                onClick={() => adjustScale(5)}
                disabled={fontScale >= 135}
                aria-label="Increase font size"
                className="px-2 py-1.5 text-xs text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708] disabled:opacity-35 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleReadingFocus}
              aria-pressed={readingFocus}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                readingFocus
                  ? 'border-[#B53708] bg-[#B53708] text-white'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{readingFocusLabel}</span>
            </button>
          </div>

          {/* Segmented 3-Tab Switcher: Font & Size · Theme Colors · Sacred Icons */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#141210]">
            <button
              type="button"
              onClick={() => setActiveTab('font')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'font'
                  ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6] shadow-xs'
                  : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
              }`}
            >
              Font &amp; Size
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('themes')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'themes'
                  ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6] shadow-xs'
                  : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
              }`}
            >
              Theme Colors
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('icons')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'icons'
                  ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6] shadow-xs'
                  : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
              }`}
            >
              Sacred Icons
            </button>
          </div>

          {activeTab === 'font' && (
            <TypographyControls prefs={typographyPrefs} onChange={onChangeTypography} />
          )}

          {activeTab === 'themes' && (
            <div className="space-y-2">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                10 Devotional Palettes
              </p>
              <div
                role="radiogroup"
                aria-label="Devotional theme colors"
                className="grid grid-cols-2 gap-1.5"
              >
                {THEME_COLOR_OPTIONS.map((opt) => {
                  const active = themeColor === opt.id;
                  const label = getThemeLabel(opt.id, language);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onChangeTheme(opt.id)}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#B53708] bg-[#B53708]/10 text-[#1C1917] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#F4EFE6]'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]/60'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 border border-black/15"
                        style={{ backgroundColor: opt.swatch }}
                      >
                        {active && <Check className="w-3 h-3 text-white stroke-[3]" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium truncate">
                          {label}
                        </span>
                        <span className="block text-[10px] text-[#78716C] dark:text-[#A8A095] truncate">
                          {opt.sanskritHint}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'icons' && (
            <div className="space-y-3.5">
              {/* Live Header Label Preview */}
              <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-lg bg-[#B53708]/10 dark:bg-[#E06A3B]/15 text-[#B53708] dark:text-[#E06A3B] flex items-center justify-center shrink-0">
                    {summary.primaryIcon ? (
                      <SacredEmblemSvg id={summary.primaryIcon.id} className="w-5 h-5" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-[#78716C] dark:text-[#A8A095]">
                      Active Header &amp; Background Emblem
                    </p>
                    <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                      {summary.label}
                      <span className="font-normal text-[#78716C] dark:text-[#A8A095]">
                        {' '}
                        · {summary.sublabel}
                      </span>
                    </p>
                  </div>
                </div>
                {sacredBg.selectedIconIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => handleSelectPreset('none')}
                    className="text-[11px] font-medium text-[#78716C] hover:text-[#B53708] dark:hover:text-[#E06A3B] cursor-pointer shrink-0"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Quick Presets */}
              <div className="flex flex-wrap items-center gap-1.5">
                {SACRED_MOTIF_OPTIONS.map((opt) => {
                  const active = sacredBg.preset === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectPreset(opt.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#B53708] bg-[#B53708] text-white'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] text-[#57534E] dark:text-[#A8A095] hover:border-[#B53708]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Category Tabs: Weapons / Tilaks / Vahanas */}
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#141210]">
                {ICON_CATEGORY_TABS.map((tab) => {
                  const active = iconCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setIconCategory(tab.id)}
                      className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                          : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Individual Selectable Sacred Icons Grid */}
              <div className="grid grid-cols-2 gap-2">
                {categoryIcons.map((icon) => {
                  const selected =
                    sacredBg.preset !== 'none' && selectedSet.has(icon.id);
                  const isSolo =
                    selected && sacredBg.selectedIconIds.length === 1;
                  return (
                    <div
                      key={icon.id}
                      className={`rounded-xl border p-2.5 transition-colors ${
                        selected
                          ? 'border-[#B53708] bg-[#B53708]/10 dark:border-[#E06A3B] dark:bg-[#E06A3B]/15'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] hover:border-[#B53708]/60'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleToggleIcon(icon.id)}
                        aria-pressed={selected}
                        className="w-full flex items-start gap-2.5 text-left cursor-pointer"
                      >
                        <span
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                            selected
                              ? 'border-[#B53708]/40 bg-white dark:bg-[#1B1815] text-[#B53708] dark:text-[#E06A3B]'
                              : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#1B1815] text-[#57534E] dark:text-[#A8A095]'
                          }`}
                        >
                          <SacredEmblemSvg id={icon.id} className="w-6 h-6" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-1">
                            <span className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                              {icon.name}
                            </span>
                            {selected && (
                              <Check className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
                            )}
                          </span>
                          <span className="block text-[10px] text-[#78716C] dark:text-[#A8A095] truncate">
                            {icon.deity} · {icon.sanskrit}
                          </span>
                        </span>
                      </button>

                      <div className="mt-2 pt-1.5 border-t border-[#E4DDD0]/60 dark:border-[#2C2722]/60 flex items-center justify-between gap-2">
                        <span className="text-[10px] text-[#78716C] dark:text-[#A8A095] truncate">
                          {selected ? (isSolo ? 'Featured Solo' : 'Active in Bg') : 'Tap to add'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSoloIcon(icon.id)}
                          className="text-[10px] font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          Feature Only
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Background Watermark Visibility */}
              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#57534E] dark:text-[#BDB5AA]">
                  <Eye className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                  <span>Background Visibility</span>
                </span>
                <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#F2EDE3] dark:bg-[#141210]">
                  {INTENSITY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        onChangeSacredBg({ ...sacredBg, intensity: opt.id })
                      }
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
                        sacredBg.intensity === opt.id
                          ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-xs'
                          : 'text-[#57534E] dark:text-[#A8A095]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Footer utility: Update Brand Logo */}
          <div className="pt-3 border-t border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#78716C] dark:text-[#A8A095]">
              Customize sanctuary emblem
            </span>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenLogoEditor();
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708]/10 transition-colors cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              <span>{updateLogoLabel}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
