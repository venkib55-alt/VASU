import { useEffect, useState } from 'react';
import {
  AudioWaveform,
  ChevronDown,
  ChevronUp,
  FileAudio,
  Flame,
  Layers,
  Loader2,
  Lock,
  Music,
  Pause,
  Play,
  Repeat,
  Repeat1,
  SlidersHorizontal,
  Sparkles,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  MANTRA_CHANT_PRESETS,
  SOUND_OPTIONS,
  type SoundFamily,
  type SoundPreset,
} from '../types';
import type { LanguageCode } from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import {
  sacredSoundEngine,
  type SoundEngineSnapshot,
} from '../audio/sacredSoundEngine';
import { AudioAssetModal } from './AudioAssetModal';
import {
  SacredSoundVisualizer,
  type VisualizerMode,
} from './SacredSoundVisualizer';
import { JapaStreakHistoryPanel } from './JapaStreakHistoryPanel';
import {
  japaTrackerStore,
  type JapaLedgerSnapshot,
} from '../utils/japaTrackerStore';

interface SacredSoundBarProps {
  preset: SoundPreset;
  isPlaying: boolean;
  awaitingGesture: boolean;
  volume: number;
  bpm: number;
  language?: LanguageCode;
  ext: ExtendedUITranslations;
  visualizerMode?: VisualizerMode;
  onChangeVisualizerMode?: (mode: VisualizerMode) => void;
  bgVisualizerEnabled?: boolean;
  onToggleBgVisualizer?: () => void;
  onSelectPreset: (preset: SoundPreset) => void;
  onTogglePlay: () => void;
  onChangeVolume: (volume: number) => void;
  onChangeBpm: (bpm: number) => void;
}

const FAMILY_GROUPS: Array<Exclude<SoundFamily, 'off'>> = [
  'mantra',
  'sacred',
  'wind',
  'string',
  'percussion',
];

const FAMILY_FILTERS: Array<'all' | Exclude<SoundFamily, 'off'>> = [
  'all',
  ...FAMILY_GROUPS,
];

const QUICK_PICKS: SoundPreset[] = [
  'om',
  'om-namah-shivaya',
  'om-namo-venkatesaya',
  'gayatri-mantra',
  'sri-ram-jaya-ram',
  'sri-krishna-govind',
  'durga-mantra',
  'lakshmi-mantram',
  'tanpura',
  'bansuri',
  'veena',
];

export function SacredSoundBar({
  preset,
  isPlaying,
  awaitingGesture,
  volume,
  bpm,
  language = 'en',
  ext,
  visualizerMode,
  onChangeVisualizerMode,
  bgVisualizerEnabled,
  onToggleBgVisualizer,
  onSelectPreset,
  onTogglePlay,
  onChangeVolume,
  onChangeBpm,
}: SacredSoundBarProps) {
  const [familyFilter, setFamilyFilter] = useState<'all' | Exclude<SoundFamily, 'off'>>('all');
  const [assetsModalOpen, setAssetsModalOpen] = useState(false);
  const [visualizerOpen, setVisualizerOpen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);
  const [japaTrackerOpen, setJapaTrackerOpen] = useState(false);
  const [browseAllOpen, setBrowseAllOpen] = useState(false);
  const [engineSnap, setEngineSnap] = useState<SoundEngineSnapshot>(() =>
    sacredSoundEngine.getSnapshot()
  );
  const [japaSnap, setJapaSnap] = useState<JapaLedgerSnapshot>(() =>
    japaTrackerStore.getSnapshot()
  );

  useEffect(() => {
    return sacredSoundEngine.subscribe((next) => setEngineSnap(next));
  }, []);

  useEffect(() => {
    return japaTrackerStore.subscribe((next) => setJapaSnap(next));
  }, []);

  const activeOption =
    SOUND_OPTIONS.find((opt) => opt.id === preset) || SOUND_OPTIONS[0];
  const activeAsset = preset !== 'off' ? engineSnap.assets[preset] : null;
  const isLoadingAudio =
    preset !== 'off' && engineSnap.loadingPreset === preset;

  const visibleOptions = SOUND_OPTIONS.filter(
    (opt) =>
      familyFilter === 'all' || opt.family === familyFilter || opt.id === 'off'
  );

  const supportsBpm =
    preset !== 'off' &&
    !MANTRA_CHANT_PRESETS.has(preset) &&
    preset !== 'tanpura' &&
    preset !== 'bells' &&
    preset !== 'shankha';
  const bpmAdjustable = supportsBpm && !engineSnap.originalPitchLock;
  const displayedBpm =
    engineSnap.originalPitchLock && activeAsset ? activeAsset.baseBpm : bpm;

  const statusText =
    preset === 'off'
      ? ext.muted
      : isLoadingAudio
        ? 'Loading…'
        : isPlaying
          ? ext.playing
          : awaitingGesture
            ? ext.tapToPlay
            : ext.paused;

  return (
    <section
      aria-label={ext.soundStudioTitle}
      className="max-w-[1200px] mx-auto px-6 my-6"
    >
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] px-4 py-3.5 sm:px-5 space-y-3">
        {/* Compact Primary Player Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Left: Play/Pause + Clear Title & Status */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? ext.paused : ext.playing}
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B53708] ${
                isPlaying
                  ? 'bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:hover:bg-[#B53708]'
                  : 'border border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
              }`}
            >
              {isLoadingAudio ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 translate-x-[1px]" />
              )}
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#78716C] dark:text-[#A8A095]">
                <span className="truncate">{ext.soundStudioTitle}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#B53708] dark:text-[#E06A3B] font-medium whitespace-nowrap">
                  {statusText}
                </span>
              </div>
              <p className="text-sm font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
                {ext.instrumentLabels[preset] || activeOption.label}
              </p>
              {engineSnap.error && preset !== 'off' && (
                <p className="text-xs text-[#991B1B] dark:text-[#FCA5A5] truncate mt-0.5">
                  {engineSnap.error}
                </p>
              )}
            </div>
          </div>

          {/* Right: Grouped Sound Selector + Volume + Compact Utility Toggles */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] px-2.5 py-1.5">
              <Music
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#78716C] dark:text-[#A8A095] shrink-0"
              />
              <label htmlFor="sacred-sound-select" className="sr-only">
                Choose sacred chant or classical instrument
              </label>
              <select
                id="sacred-sound-select"
                value={preset}
                onChange={(e) => onSelectPreset(e.target.value as SoundPreset)}
                className="bg-transparent text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none cursor-pointer max-w-[195px]"
              >
                {FAMILY_GROUPS.map((fam) => (
                  <optgroup
                    key={fam}
                    label={ext.instrumentFamilies[fam]}
                    className="bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6]"
                  >
                    {SOUND_OPTIONS.filter((opt) => opt.family === fam).map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {ext.instrumentLabels[opt.id] || opt.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value="off">
                  {ext.instrumentLabels.off || 'Silent / Off'}
                </option>
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              {preset === 'off' || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-[#78716C] dark:text-[#A8A095] shrink-0" />
              ) : (
                <Volume2 className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B] shrink-0" />
              )}
              <label htmlFor="sacred-sound-volume" className="sr-only">
                {ext.volumeLabel}
              </label>
              <input
                id="sacred-sound-volume"
                type="range"
                min={0}
                max={100}
                value={Math.round(volume * 100)}
                disabled={preset === 'off'}
                onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                className="w-20 accent-[#B53708] cursor-pointer disabled:opacity-40"
              />
              <span className="text-[11px] tabular-nums text-[#78716C] dark:text-[#A8A095] w-8 text-right">
                {Math.round(volume * 100)}%
              </span>
            </div>

            <button
              type="button"
              onClick={() => sacredSoundEngine.setLoopEnabled(!engineSnap.loopEnabled)}
              disabled={preset === 'off'}
              aria-pressed={engineSnap.loopEnabled}
              aria-label={
                engineSnap.loopEnabled
                  ? 'Disable continuous loop for current raga or mantra chant'
                  : 'Enable continuous loop for current raga or mantra chant'
              }
              title={
                engineSnap.loopEnabled
                  ? 'Looping continuously — click to play once'
                  : 'Play once — click to loop continuously'
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap disabled:opacity-40 ${
                engineSnap.loopEnabled
                  ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
              }`}
            >
              {engineSnap.loopEnabled ? (
                <Repeat className="w-3.5 h-3.5" />
              ) : (
                <Repeat1 className="w-3.5 h-3.5" />
              )}
              <span>{engineSnap.loopEnabled ? 'Loop: On' : 'Loop: Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setVisualizerOpen((v) => !v)}
              aria-pressed={visualizerOpen}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                visualizerOpen
                  ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
              }`}
            >
              <AudioWaveform className="w-3.5 h-3.5" />
              <span>Visualizer</span>
            </button>

            <button
              type="button"
              onClick={() => setJapaTrackerOpen((v) => !v)}
              aria-expanded={japaTrackerOpen}
              title={`Daily Japa Mala Streak: ${japaSnap.currentStreak} days · ${japaSnap.todayBeads} beads today`}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                japaTrackerOpen || japaSnap.completedToday
                  ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {japaSnap.currentStreak > 0
                  ? `${japaSnap.currentStreak}d Streak`
                  : 'Japa Log'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOptionsOpen((v) => !v)}
              aria-expanded={optionsOpen}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                optionsOpen
                  ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Options</span>
            </button>
          </div>
        </div>

        {/* Single-Line Quick Picks + Expandable All-Sounds Toggle */}
        <div className="pt-2.5 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 min-w-0">
            {QUICK_PICKS.map((id) => {
              const opt = SOUND_OPTIONS.find((o) => o.id === id);
              if (!opt) return null;
              const selected = preset === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectPreset(id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#B53708] text-white dark:bg-[#C94414]'
                      : 'text-[#57534E] dark:text-[#BDB5AA] hover:bg-[#F2EDE3] dark:hover:bg-[#24201C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                  }`}
                >
                  {ext.instrumentLabels[id] || opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setBrowseAllOpen((v) => !v)}
            aria-expanded={browseAllOpen}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{browseAllOpen ? 'Less' : `All (${SOUND_OPTIONS.length - 1})`}</span>
            {browseAllOpen ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Optional Compact Audio Settings Drawer */}
        {optionsOpen && (
          <div className="pt-3 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() =>
                sacredSoundEngine.setOriginalPitchLock(!engineSnap.originalPitchLock)
              }
              aria-pressed={engineSnap.originalPitchLock}
              title="Lock playback to exact 1.0x original acoustic recording pitch and timbre"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                engineSnap.originalPitchLock
                  ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
              }`}
            >
              {engineSnap.originalPitchLock ? (
                <Lock className="w-3.5 h-3.5" />
              ) : (
                <Unlock className="w-3.5 h-3.5" />
              )}
              <span>
                {engineSnap.originalPitchLock ? 'Original Pitch' : 'Tempo Flex'}
              </span>
            </button>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sacred-sound-bpm"
                className="text-xs text-[#78716C] dark:text-[#A8A095] whitespace-nowrap"
              >
                {ext.bpmLabel}
              </label>
              <input
                id="sacred-sound-bpm"
                type="range"
                min={52}
                max={136}
                step={2}
                value={displayedBpm}
                disabled={!bpmAdjustable}
                onChange={(e) => onChangeBpm(Number(e.target.value))}
                className="w-20 accent-[#B53708] cursor-pointer disabled:opacity-35"
              />
              <span className="text-xs font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6] w-14 text-right whitespace-nowrap">
                {displayedBpm} BPM
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                sacredSoundEngine.setTempleAcoustics(!engineSnap.templeAcoustics)
              }
              aria-pressed={engineSnap.templeAcoustics}
              title="Switch between Pure Studio original recording and optional Temple Hall reverb"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                engineSnap.templeAcoustics
                  ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{engineSnap.templeAcoustics ? 'Temple Hall' : 'Pure Studio'}</span>
            </button>

            {onToggleBgVisualizer && (
              <button
                type="button"
                onClick={onToggleBgVisualizer}
                aria-pressed={Boolean(bgVisualizerEnabled)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  bgVisualizerEnabled
                    ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{bgVisualizerEnabled ? 'Page BG: On' : 'Page BG: Off'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setAssetsModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileAudio className="w-3.5 h-3.5" />
              <span>Audio Assets</span>
            </button>
          </div>
        )}

        {/* Daily Japa Mala Chant Streak Tracker & Completion History Drawer */}
        {japaTrackerOpen && (
          <JapaStreakHistoryPanel
            source="sound-bar"
            defaultMantraLabel={
              preset === 'off'
                ? 'Om Meditation Chant'
                : ext.instrumentLabels[preset] || activeOption.label
            }
            variant="compact"
          />
        )}

        {/* Optional Interactive Sacred Audio Visualizer */}
        {visualizerOpen && (
          <SacredSoundVisualizer
            preset={preset}
            isPlaying={isPlaying}
            awaitingGesture={awaitingGesture}
            bpm={bpm}
            volume={volume}
            language={language}
            mode={visualizerMode}
            onChangeMode={onChangeVisualizerMode}
            bgVisualizerEnabled={bgVisualizerEnabled}
            onToggleBgVisualizer={onToggleBgVisualizer}
            instrumentLabel={ext.instrumentLabels[preset] || activeOption.label}
            onTogglePlay={onTogglePlay}
          />
        )}

        {/* Optional Expandable Full Chants & Instruments Browser */}
        {browseAllOpen && (
          <div className="pt-3 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {FAMILY_FILTERS.map((fam) => {
                const active = familyFilter === fam;
                return (
                  <button
                    key={fam}
                    type="button"
                    onClick={() => setFamilyFilter(fam)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#B53708] text-white'
                        : 'bg-[#F2EDE3] dark:bg-[#141210] text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                    }`}
                  >
                    {fam === 'all'
                      ? `All (${SOUND_OPTIONS.length - 1})`
                      : ext.instrumentFamilies[fam]}
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label={ext.soundStudioTitle}
              className="flex flex-wrap items-center gap-1.5"
            >
              {visibleOptions.map((opt) => {
                const selected = preset === opt.id;
                const isCustom =
                  opt.id !== 'off' && Boolean(engineSnap.assets[opt.id]?.isCustom);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onSelectPreset(opt.id)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selected
                        ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                        : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]/60'
                    }`}
                  >
                    {ext.instrumentLabels[opt.id] || opt.label}
                    {isCustom ? ' •' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <AudioAssetModal
        open={assetsModalOpen}
        ext={ext}
        onClose={() => setAssetsModalOpen(false)}
        onSelectAndPlay={onSelectPreset}
        onStop={() => {
          if (isPlaying) {
            onTogglePlay();
          } else {
            sacredSoundEngine.stop();
          }
        }}
      />
    </section>
  );
}

interface FloatingSoundControlProps {
  preset: SoundPreset;
  isPlaying: boolean;
  bpm: number;
  ext: ExtendedUITranslations;
  onTogglePlay: () => void;
  onSelectPreset: (preset: SoundPreset) => void;
}

export function FloatingSoundControl({
  preset,
  isPlaying,
  bpm,
  ext,
  onTogglePlay,
  onSelectPreset,
}: FloatingSoundControlProps) {
  const [loopEnabled, setLoopEnabled] = useState<boolean>(() =>
    sacredSoundEngine.getLoopEnabled()
  );

  useEffect(() => {
    return sacredSoundEngine.subscribe((snap) => setLoopEnabled(snap.loopEnabled));
  }, []);

  return (
    <div
      aria-label={ext.soundStudioTitle}
      className="fixed bottom-4 right-4 z-30 flex items-center gap-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/95 dark:bg-[#1B1815]/95 backdrop-blur-sm px-2.5 py-1.5 shadow-sm"
    >
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? ext.paused : ext.playing}
        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
          isPlaying
            ? 'bg-[#B53708] text-white hover:bg-[#962D06]'
            : 'bg-[#F2EDE3] dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
        }`}
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5" />
        ) : (
          <Play className="w-3.5 h-3.5 translate-x-[0.5px]" />
        )}
      </button>

      <button
        type="button"
        onClick={() => sacredSoundEngine.setLoopEnabled(!loopEnabled)}
        disabled={preset === 'off'}
        aria-pressed={loopEnabled}
        aria-label={loopEnabled ? 'Loop enabled — click to play once' : 'Loop off — click to loop'}
        title={loopEnabled ? 'Loop: On' : 'Loop: Off'}
        className={`w-7 h-7 rounded-lg flex items-center justify-center border transition-colors cursor-pointer shrink-0 disabled:opacity-40 ${
          loopEnabled
            ? 'border-[#B53708]/50 bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B]/50 dark:text-[#E06A3B]'
            : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#78716C] dark:text-[#A8A095] hover:border-[#B53708]'
        }`}
      >
        {loopEnabled ? (
          <Repeat className="w-3.5 h-3.5" />
        ) : (
          <Repeat1 className="w-3.5 h-3.5" />
        )}
      </button>

      <div className="flex items-center gap-1.5 pr-1">
        <Music
          aria-hidden="true"
          className="w-3.5 h-3.5 text-[#78716C] dark:text-[#A8A095] shrink-0"
        />
        <label htmlFor="floating-sound-select" className="sr-only">
          {ext.soundStudioTitle}
        </label>
        <select
          id="floating-sound-select"
          value={preset}
          onChange={(e) => onSelectPreset(e.target.value as SoundPreset)}
          className="bg-transparent text-xs font-medium text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none cursor-pointer max-w-[140px]"
        >
          {SOUND_OPTIONS.map((opt) => (
            <option
              key={opt.id}
              value={opt.id}
              className="bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6]"
            >
              {ext.instrumentLabels[opt.id] || opt.label}
            </option>
          ))}
        </select>
        {preset !== 'off' && !MANTRA_CHANT_PRESETS.has(preset) && preset !== 'tanpura' && (
          <span className="text-[11px] tabular-nums text-[#78716C] dark:text-[#A8A095] whitespace-nowrap">
            · {bpm} BPM
          </span>
        )}
      </div>
    </div>
  );
}
