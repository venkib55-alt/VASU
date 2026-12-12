import { useState } from 'react';
import {
  Layers,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import type { VisualizerMode } from './SacredSoundVisualizer';

export interface BackgroundVisualizerSettings {
  /** Overall opacity & audio-reactive amplitude (15–100) */
  intensity: number;
  /** Ambient sacred particle density (0–100) */
  particleDensity: number;
  /** Color theme transition speed (0 = Static, 1–100 = Slow to Flowing) */
  colorTransitionSpeed: number;
}

export const DEFAULT_BG_VISUALIZER_SETTINGS: BackgroundVisualizerSettings = {
  intensity: 58,
  particleDensity: 55,
  colorTransitionSpeed: 35,
};

const QUICK_MODE_OPTIONS: Array<{ id: VisualizerMode; label: string }> = [
  { id: 'om-pranava', label: 'Om Pranava' },
  { id: 'mandala', label: 'Padma Mandala' },
  { id: 'namalu', label: 'Balaji Namalu' },
  { id: 'shiva-namam', label: 'Shiva Namam' },
  { id: 'swastik', label: 'Swastik' },
  { id: 'vel', label: 'Murugan Vel' },
  { id: 'trishul', label: 'Trishul & Damaru' },
  { id: 'shankha', label: 'Sacred Shankha' },
  { id: 'krishna-flute', label: 'Krishna Flute' },
  { id: 'veena', label: 'Saraswati Veena' },
  { id: 'hamsa', label: 'Sacred Hamsa' },
  { id: 'narasimha', label: 'Narasimha Swamy' },
  { id: 'hanuman-gada', label: 'Hanuman Gada' },
  { id: 'lakshmi-lotus', label: 'Lakshmi Padma' },
  { id: 'ayyappa-jyothi', label: 'Ayyappa Jyothi' },
  { id: 'sriyantra', label: 'Sri Yantra' },
  { id: 'nataraja', label: 'Nataraja Agni' },
  { id: 'chakra', label: 'Sudarshana Chakra' },
  { id: 'kodanda', label: 'Rama Kodanda' },
  { id: 'diya', label: 'Diya Aarti' },
  { id: 'spectrum', label: 'Surya Nada' },
  { id: 'waveform', label: 'Prana Wave' },
];

interface VisualizerSettingsPanelProps {
  active: boolean;
  mode: VisualizerMode;
  rasa?: string;
  settings: BackgroundVisualizerSettings;
  onChangeSettings: (next: BackgroundVisualizerSettings) => void;
  onChangeMode: (mode: VisualizerMode) => void;
  onToggleBgVisualizer: () => void;
}

function getIntensityDescriptor(value: number): string {
  if (value <= 35) return 'Subtle';
  if (value <= 70) return 'Balanced';
  return 'Vivid';
}

function getDensityDescriptor(value: number): string {
  if (value === 0) return 'Off';
  if (value <= 35) return 'Gentle';
  if (value <= 70) return 'Balanced';
  return 'Abundant';
}

function getSpeedDescriptor(value: number): string {
  if (value === 0) return 'Static';
  if (value <= 30) return 'Meditative';
  if (value <= 65) return 'Flowing';
  return 'Dynamic';
}

export function VisualizerSettingsPanel({
  active,
  mode,
  rasa,
  settings,
  onChangeSettings,
  onChangeMode,
  onToggleBgVisualizer,
}: VisualizerSettingsPanelProps) {
  const [open, setOpen] = useState(false);

  if (!active) return null;

  const updateField = <K extends keyof BackgroundVisualizerSettings>(
    key: K,
    val: BackgroundVisualizerSettings[K]
  ) => {
    onChangeSettings({
      ...settings,
      [key]: val,
    });
  };

  return (
    <div className="fixed bottom-4 left-4 z-30 flex flex-col items-start gap-2">
      {open && (
        <section
          aria-label="Visualizer Settings"
          className="w-[min(340px,calc(100vw-2rem))] rounded-2xl border border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FFFDF9]/95 dark:bg-[#1B1713]/95 backdrop-blur-md shadow-2xl overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C69338] to-transparent"
          />

          {/* Panel Header */}
          <div className="px-4 py-3 bg-[#FAF3E6]/90 dark:bg-[#231D16] border-b border-[#E8D9BE] dark:border-[#362B20] flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h2 className="font-serif text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E8A55A] shrink-0" />
                <span>Visualizer Settings</span>
              </h2>
              <p className="text-[11px] text-[#78716C] dark:text-[#A8A095] truncate mt-0.5">
                Live background controls{rasa ? ` · ${rasa}` : ''}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Visualizer Settings"
              className="p-1.5 rounded-lg text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] hover:bg-[#EFE5D3] dark:hover:bg-[#2E261E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Live Sliders */}
          <div className="p-4 space-y-4">
            {/* 1. Visualizer Intensity */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <label
                  htmlFor="bg-viz-intensity"
                  className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] dark:text-[#F4EFE6]"
                >
                  <Sun className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E8A55A]" />
                  <span>Visualizer Intensity</span>
                </label>
                <span className="text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
                  {getIntensityDescriptor(settings.intensity)} · {settings.intensity}%
                </span>
              </div>
              <input
                id="bg-viz-intensity"
                type="range"
                min={15}
                max={100}
                step={1}
                value={settings.intensity}
                onChange={(e) => updateField('intensity', Number(e.target.value))}
                className="w-full accent-[#B53708] cursor-pointer"
              />
            </div>

            {/* 2. Particle Density */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <label
                  htmlFor="bg-viz-particles"
                  className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] dark:text-[#F4EFE6]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E8A55A]" />
                  <span>Particle Density</span>
                </label>
                <span className="text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
                  {getDensityDescriptor(settings.particleDensity)} · {settings.particleDensity}%
                </span>
              </div>
              <input
                id="bg-viz-particles"
                type="range"
                min={0}
                max={100}
                step={5}
                value={settings.particleDensity}
                onChange={(e) => updateField('particleDensity', Number(e.target.value))}
                className="w-full accent-[#B53708] cursor-pointer"
              />
            </div>

            {/* 3. Color Theme Transition Speed */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <label
                  htmlFor="bg-viz-color-speed"
                  className="inline-flex items-center gap-1.5 font-medium text-[#1C1917] dark:text-[#F4EFE6]"
                >
                  <Palette className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E8A55A]" />
                  <span>Color Theme Transition Speed</span>
                </label>
                <span className="text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
                  {getSpeedDescriptor(settings.colorTransitionSpeed)} · {settings.colorTransitionSpeed}%
                </span>
              </div>
              <input
                id="bg-viz-color-speed"
                type="range"
                min={0}
                max={100}
                step={5}
                value={settings.colorTransitionSpeed}
                onChange={(e) =>
                  updateField('colorTransitionSpeed', Number(e.target.value))
                }
                className="w-full accent-[#B53708] cursor-pointer"
              />
            </div>

            {/* Active Sacred Symbol Selector */}
            <div className="pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between gap-2">
              <label
                htmlFor="bg-viz-mode-select"
                className="text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] whitespace-nowrap"
              >
                Sacred Visual
              </label>
              <select
                id="bg-viz-mode-select"
                value={mode}
                onChange={(e) => onChangeMode(e.target.value as VisualizerMode)}
                className="rounded-lg border border-[#E4DDD0] dark:border-[#362B20] bg-[#FAF6EE] dark:bg-[#141210] px-2.5 py-1.5 text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] cursor-pointer max-w-[185px]"
              >
                {QUICK_MODE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Presets */}
            <div className="flex items-center gap-1.5">
              {(
                [
                  {
                    label: 'Meditative',
                    values: { intensity: 36, particleDensity: 30, colorTransitionSpeed: 15 },
                  },
                  {
                    label: 'Balanced',
                    values: DEFAULT_BG_VISUALIZER_SETTINGS,
                  },
                  {
                    label: 'Festive',
                    values: { intensity: 88, particleDensity: 90, colorTransitionSpeed: 75 },
                  },
                ] as const
              ).map((presetItem) => (
                <button
                  key={presetItem.label}
                  type="button"
                  onClick={() => onChangeSettings({ ...presetItem.values })}
                  className="flex-1 px-2 py-1.5 rounded-lg text-[11px] font-medium border border-[#E4DDD0] dark:border-[#362B20] bg-[#FAF6EE] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E8A55A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {presetItem.label}
                </button>
              ))}
            </div>

            {/* Footer Controls: Reset & Turn Off Background Visualizer */}
            <div className="pt-2.5 border-t border-[#E4DDD0] dark:border-[#2C2722] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onChangeSettings({ ...DEFAULT_BG_VISUALIZER_SETTINGS })}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] hover:bg-[#F2EDE3] dark:hover:bg-[#262019] transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>

              <button
                type="button"
                onClick={onToggleBgVisualizer}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#362B20] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E8A55A] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Hide Background</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Floating Toggle Button (only visible while the background visualizer is actively running) */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium shadow-sm backdrop-blur-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] ${
          open
            ? 'border-[#B53708] bg-[#B53708] text-white dark:border-[#C94414] dark:bg-[#C94414]'
            : 'border-[#DFC9A4] dark:border-[#4A3A28] bg-[#FFFDF9]/95 dark:bg-[#1B1713]/95 text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E8A55A]'
        }`}
      >
        <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
        <span>Visualizer Settings</span>
      </button>
    </div>
  );
}
