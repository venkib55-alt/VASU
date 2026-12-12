import {
  Bold,
  Italic,
  Minus,
  Palette,
  Plus,
  RotateCcw,
  Type,
  Underline,
} from 'lucide-react';
import {
  DEFAULT_TYPOGRAPHY_PREFS,
  type FontStyleId,
  type TypographyPrefs,
} from '../types';

export interface FontStyleOption {
  id: FontStyleId;
  label: string;
  sample: string;
  cssFamily: string;
}

export const FONT_STYLE_OPTIONS: FontStyleOption[] = [
  {
    id: 'default',
    label: 'Sanctuary Editorial',
    sample: 'Noto Serif + Jakarta',
    cssFamily: '',
  },
  {
    id: 'notoserif',
    label: 'Noto Serif',
    sample: 'Classic Sacred Editorial',
    cssFamily: '"Noto Serif", "Noto Serif Devanagari", Georgia, serif',
  },
  {
    id: 'cormorant',
    label: 'Cormorant Garamond',
    sample: 'Classical Temple Serif',
    cssFamily: '"Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif',
  },
  {
    id: 'cinzel',
    label: 'Cinzel Inscription',
    sample: 'Chiseled Temple Stone',
    cssFamily: '"Cinzel", "Noto Serif Devanagari", Georgia, serif',
  },
  {
    id: 'playfair',
    label: 'Playfair Royal',
    sample: 'Regal Bhajan Display',
    cssFamily: '"Playfair Display", "Noto Serif Devanagari", Georgia, serif',
  },
  {
    id: 'ebgaramond',
    label: 'EB Garamond',
    sample: 'Timeless Scripture Book',
    cssFamily: '"EB Garamond", "Noto Serif Devanagari", Georgia, serif',
  },
  {
    id: 'fraunces',
    label: 'Fraunces Bhakti',
    sample: 'Warm Soft-Serif Glow',
    cssFamily: '"Fraunces", "Noto Serif Devanagari", Georgia, serif',
  },
  {
    id: 'lora',
    label: 'Lora Poetic',
    sample: 'Gentle Lyric Reading',
    cssFamily: '"Lora", "Noto Serif Devanagari", Georgia, serif',
  },
  {
    id: 'tiro',
    label: 'Tiro Sanskrit',
    sample: 'देवनागरी · Vedic Manuscript',
    cssFamily: '"Tiro Devanagari Sanskrit", "Noto Serif Devanagari", Georgia, serif',
  },
  {
    id: 'devanagari',
    label: 'Noto Devanagari',
    sample: 'श्लोक · Sacred Script Serif',
    cssFamily: '"Noto Serif Devanagari", "Cormorant Garamond", Georgia, serif',
  },
  {
    id: 'kalam',
    label: 'Kalam Hand-Inked',
    sample: 'भक्ति · Palm-Leaf Script',
    cssFamily: '"Kalam", "Noto Serif Devanagari", cursive',
  },
  {
    id: 'jakarta',
    label: 'Plus Jakarta Sans',
    sample: 'Crisp Modern Clarity',
    cssFamily: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  {
    id: 'mono',
    label: 'JetBrains Chanting',
    sample: 'Meter & Beat Aligned',
    cssFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
  },
];

const TEXT_COLOR_PRESETS = [
  { label: 'Theme Ink', value: 'default' },
  { label: 'Sacred Saffron', value: '#9A2E06' },
  { label: 'Deep Indigo', value: '#1E3A8A' },
  { label: 'Tulsi Forest', value: '#166534' },
  { label: 'Kumkum Crimson', value: '#9D174D' },
  { label: 'Kashi Royal', value: '#5B21B6' },
  { label: 'Surya Vermilion', value: '#9F1239' },
  { label: 'Temple Gold', value: '#B45309' },
  { label: 'Sandalwood Ink', value: '#5C2709' },
  { label: 'Soft Ivory', value: '#F5EFE6' },
];

const FONT_SIZE_PRESETS = [
  { label: 'Small', value: 90 },
  { label: 'Default', value: 100 },
  { label: 'Medium', value: 110 },
  { label: 'Large', value: 120 },
  { label: 'XL', value: 130 },
];

export function getFontCssFamily(id: FontStyleId): string {
  return FONT_STYLE_OPTIONS.find((opt) => opt.id === id)?.cssFamily || '';
}

interface TypographyControlsProps {
  prefs: TypographyPrefs;
  onChange: (next: TypographyPrefs) => void;
}

export function TypographyControls({ prefs, onChange }: TypographyControlsProps) {
  const fontScale =
    typeof prefs.fontScale === 'number' && !Number.isNaN(prefs.fontScale)
      ? Math.max(85, Math.min(135, prefs.fontScale))
      : 100;

  const isCustomized =
    prefs.fontStyle !== DEFAULT_TYPOGRAPHY_PREFS.fontStyle ||
    prefs.bold !== DEFAULT_TYPOGRAPHY_PREFS.bold ||
    prefs.italic !== DEFAULT_TYPOGRAPHY_PREFS.italic ||
    prefs.underline !== DEFAULT_TYPOGRAPHY_PREFS.underline ||
    prefs.fontColor !== DEFAULT_TYPOGRAPHY_PREFS.fontColor ||
    fontScale !== DEFAULT_TYPOGRAPHY_PREFS.fontScale;

  const updateScale = (next: number) => {
    const clamped = Math.max(85, Math.min(135, Math.round(next / 5) * 5));
    onChange({ ...prefs, fontScale: clamped });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E4DDD0] dark:border-[#2C2722]">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1C1917] dark:text-[#F4EFE6]">
            {FONT_STYLE_OPTIONS.length} Fonts, Size &amp; Text Style
          </p>
        </div>
        {isCustomized && (
          <button
            type="button"
            onClick={() => onChange(DEFAULT_TYPOGRAPHY_PREFS)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-[#78716C] hover:text-[#B53708] dark:text-[#A8A095] dark:hover:text-[#E06A3B] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Webpage Font Size Adjuster */}
      <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] p-3 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="webpage-font-scale-slider"
            className="text-[11px] font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]"
          >
            Webpage Font Size
          </label>
          <span className="text-xs font-semibold tabular-nums text-[#B53708] dark:text-[#E06A3B]">
            {fontScale}%
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => updateScale(fontScale - 5)}
            disabled={fontScale <= 85}
            aria-label="Decrease webpage font size"
            className="w-8 h-8 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-center text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] disabled:opacity-35 cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <input
            id="webpage-font-scale-slider"
            type="range"
            min={85}
            max={135}
            step={5}
            value={fontScale}
            onChange={(e) => updateScale(Number(e.target.value))}
            className="flex-1 accent-[#B53708] cursor-pointer"
          />
          <button
            type="button"
            onClick={() => updateScale(fontScale + 5)}
            disabled={fontScale >= 135}
            aria-label="Increase webpage font size"
            className="w-8 h-8 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-center text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] disabled:opacity-35 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-5 gap-1">
          {FONT_SIZE_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              onClick={() => updateScale(preset.value)}
              className={`py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                fontScale === preset.value
                  ? 'bg-[#B53708] text-white'
                  : 'bg-[#F2EDE3] dark:bg-[#1E1B18] text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Emphasis: Bold, Italic, Underline */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          aria-pressed={prefs.bold}
          onClick={() => onChange({ ...prefs, bold: !prefs.bold })}
          className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
            prefs.bold
              ? 'border-[#B53708] bg-[#B53708] text-white'
              : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
          }`}
        >
          <Bold className="w-3.5 h-3.5" />
          <span>Bold</span>
        </button>

        <button
          type="button"
          aria-pressed={prefs.italic}
          onClick={() => onChange({ ...prefs, italic: !prefs.italic })}
          className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-medium italic transition-colors cursor-pointer ${
            prefs.italic
              ? 'border-[#B53708] bg-[#B53708] text-white'
              : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
          }`}
        >
          <Italic className="w-3.5 h-3.5" />
          <span>Italic</span>
        </button>

        <button
          type="button"
          aria-pressed={prefs.underline}
          onClick={() => onChange({ ...prefs, underline: !prefs.underline })}
          className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-medium underline transition-colors cursor-pointer ${
            prefs.underline
              ? 'border-[#B53708] bg-[#B53708] text-white'
              : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
          }`}
        >
          <Underline className="w-3.5 h-3.5" />
          <span>Underline</span>
        </button>
      </div>

      {/* 12 Font Styles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
        {FONT_STYLE_OPTIONS.map((opt) => {
          const active = prefs.fontStyle === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange({ ...prefs, fontStyle: opt.id })}
              className={`text-left px-2.5 py-2 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708]/60'
              }`}
            >
              <span
                className="block text-xs font-semibold leading-tight truncate"
                style={opt.cssFamily ? { fontFamily: opt.cssFamily } : undefined}
              >
                {opt.label}
              </span>
              <span className="block text-[10px] text-[#78716C] dark:text-[#A8A095] mt-0.5 truncate">
                {opt.sample}
              </span>
            </button>
          );
        })}
      </div>

      {/* Font Color Swatches + Custom Color Picker */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mr-1">
            <Palette className="w-3.5 h-3.5" />
            <span>Ink</span>
          </span>
          {TEXT_COLOR_PRESETS.map((swatch) => {
            const active =
              prefs.fontColor.toLowerCase() === swatch.value.toLowerCase();
            return (
              <button
                key={swatch.label}
                type="button"
                title={swatch.label}
                aria-label={`Set font color to ${swatch.label}`}
                aria-pressed={active}
                onClick={() => onChange({ ...prefs, fontColor: swatch.value })}
                className={`w-5 h-5 rounded-full border-2 transition-transform cursor-pointer ${
                  active
                    ? 'scale-115 border-[#1C1917] dark:border-white ring-2 ring-[#B53708]/30'
                    : 'border-[#E4DDD0] dark:border-[#3A332D] hover:scale-105'
                }`}
                style={{
                  background:
                    swatch.value === 'default'
                      ? 'linear-gradient(135deg, #1C1917 50%, #F4EFE6 50%)'
                      : swatch.value,
                }}
              />
            );
          })}
        </div>

        <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B] cursor-pointer whitespace-nowrap">
          <span>Custom Color</span>
          <input
            type="color"
            aria-label="Pick custom font color"
            value={prefs.fontColor === 'default' ? '#1C1917' : prefs.fontColor}
            onChange={(e) => onChange({ ...prefs, fontColor: e.target.value })}
            className="w-5 h-5 rounded border border-[#E4DDD0] dark:border-[#2C2722] cursor-pointer bg-transparent"
          />
        </label>
      </div>
    </div>
  );
}
