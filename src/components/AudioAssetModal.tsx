import { useEffect, useState } from 'react';
import {
  Check,
  FolderOpen,
  Link2,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import {
  SOUND_OPTIONS,
  type ExternalAudioAsset,
  type InstrumentPreset,
  type SoundPreset,
} from '../types';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import {
  sacredSoundEngine,
  type SoundEngineSnapshot,
} from '../audio/sacredSoundEngine';

interface AudioAssetModalProps {
  open: boolean;
  ext: ExtendedUITranslations;
  onClose: () => void;
  onSelectAndPlay: (preset: SoundPreset) => void;
  onStop: () => void;
}

const INSTRUMENT_OPTIONS = SOUND_OPTIONS.filter(
  (opt): opt is (typeof SOUND_OPTIONS)[number] & { id: InstrumentPreset } =>
    opt.id !== 'off'
);

export function AudioAssetModal({
  open,
  ext,
  onClose,
  onSelectAndPlay,
  onStop,
}: AudioAssetModalProps) {
  const [snapshot, setSnapshot] = useState<SoundEngineSnapshot>(() =>
    sacredSoundEngine.getSnapshot()
  );
  const [manifestInput, setManifestInput] = useState(snapshot.manifestUrl);
  const [manifestBusy, setManifestBusy] = useState(false);
  const [manifestStatus, setManifestStatus] = useState<string | null>(null);
  const [manifestError, setManifestError] = useState<string | null>(null);

  const [urlDrafts, setUrlDrafts] = useState<Partial<Record<InstrumentPreset, string>>>({});
  const [busyPreset, setBusyPreset] = useState<InstrumentPreset | null>(null);
  const [rowError, setRowError] = useState<Partial<Record<InstrumentPreset, string>>>({});
  const [rowSuccess, setRowSuccess] = useState<Partial<Record<InstrumentPreset, string>>>({});

  useEffect(() => {
    if (!open) return;
    const unsubscribe = sacredSoundEngine.subscribe((next) => {
      setSnapshot(next);
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      unsubscribe();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setManifestInput(snapshot.manifestUrl);
      setManifestError(null);
      setManifestStatus(null);
    }
    // Sync manifest field when modal opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const handleLoadManifest = async (e: React.FormEvent) => {
    e.preventDefault();
    setManifestBusy(true);
    setManifestError(null);
    setManifestStatus(null);
    try {
      const res = await sacredSoundEngine.loadExternalManifest(manifestInput);
      setManifestStatus(
        `Loaded ${res.loadedCount} instrument recording${res.loadedCount === 1 ? '' : 's'}${
          res.manifestName ? ` from "${res.manifestName}"` : ''
        }.`
      );
    } catch (err) {
      setManifestError(
        err instanceof Error ? err.message : 'Unable to load external manifest.'
      );
    } finally {
      setManifestBusy(false);
    }
  };

  const handleLoadUrl = async (preset: InstrumentPreset) => {
    const rawUrl = (urlDrafts[preset] ?? '').trim();
    if (!rawUrl) {
      setRowError((prev) => ({ ...prev, [preset]: 'Enter an audio file URL (.mp3, .wav, .ogg).' }));
      return;
    }
    setBusyPreset(preset);
    setRowError((prev) => ({ ...prev, [preset]: undefined }));
    setRowSuccess((prev) => ({ ...prev, [preset]: undefined }));
    try {
      await sacredSoundEngine.loadExternalUrl(preset, rawUrl);
      setUrlDrafts((prev) => ({ ...prev, [preset]: '' }));
      setRowSuccess((prev) => ({ ...prev, [preset]: 'Loaded & verified' }));
      window.setTimeout(() => {
        setRowSuccess((prev) => ({ ...prev, [preset]: undefined }));
      }, 2600);
    } catch (err) {
      setRowError((prev) => ({
        ...prev,
        [preset]:
          err instanceof Error ? err.message : 'Could not decode external audio URL.',
      }));
    } finally {
      setBusyPreset(null);
    }
  };

  const handleFileChange = async (
    preset: InstrumentPreset,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setBusyPreset(preset);
    setRowError((prev) => ({ ...prev, [preset]: undefined }));
    setRowSuccess((prev) => ({ ...prev, [preset]: undefined }));
    try {
      await sacredSoundEngine.loadLocalFile(preset, file);
      setRowSuccess((prev) => ({ ...prev, [preset]: 'Loaded local recording' }));
      window.setTimeout(() => {
        setRowSuccess((prev) => ({ ...prev, [preset]: undefined }));
      }, 2600);
    } catch (err) {
      setRowError((prev) => ({
        ...prev,
        [preset]:
          err instanceof Error ? err.message : 'Unsupported or unreadable audio file.',
      }));
    } finally {
      setBusyPreset(null);
    }
  };

  const handleResetOne = async (preset: InstrumentPreset) => {
    setBusyPreset(preset);
    setRowError((prev) => ({ ...prev, [preset]: undefined }));
    try {
      await sacredSoundEngine.resetAsset(preset);
    } finally {
      setBusyPreset(null);
    }
  };

  const handleResetAll = async () => {
    setManifestBusy(true);
    setManifestError(null);
    setManifestStatus(null);
    try {
      await sacredSoundEngine.resetAllAssets();
      setManifestInput('/audio/manifest.json');
      setManifestStatus('Restored all 13 authentic built-in instrument recordings.');
    } finally {
      setManifestBusy(false);
    }
  };

  const hasAnyCustom = INSTRUMENT_OPTIONS.some(
    (opt) => snapshot.assets[opt.id]?.isCustom
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audio-assets-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F9F6F0] dark:bg-[#181512] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#181512]">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
              Authentic Instrument Recordings
            </p>
            <h2
              id="audio-assets-title"
              className="font-serif text-2xl sm:text-3xl font-semibold mt-0.5"
            >
              External Audio Asset Library
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close external audio asset manager"
            className="p-2 rounded-lg text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Bulk External JSON Manifest Loader */}
          <form
            onSubmit={handleLoadManifest}
            className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] p-4 sm:p-5 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-[#B53708] dark:text-[#E06A3B]" />
                <h3 className="text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                  External Audio Manifest (JSON)
                </h3>
              </div>
              {hasAnyCustom && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  disabled={manifestBusy}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore All Default Recordings</span>
                </button>
              )}
            </div>

            <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
              All 13 instruments load authentic recordings via{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#F2EDE3] dark:bg-[#1E1B18] text-[11px]">
                /audio/manifest.json
              </code>
              . You can also load your own hosted manifest JSON URL or swap individual recordings below.
            </p>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={manifestInput}
                onChange={(e) => setManifestInput(e.target.value)}
                placeholder="https://example.com/indian-instruments-manifest.json"
                className="flex-1 px-3.5 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
              />
              <button
                type="submit"
                disabled={manifestBusy}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
              >
                {manifestBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Load Manifest</span>
              </button>
            </div>

            {manifestStatus && (
              <p className="text-xs text-[#166534] dark:text-[#86EFAC]">{manifestStatus}</p>
            )}
            {manifestError && (
              <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                {manifestError}
              </p>
            )}
          </form>

          {/* Individual Instrument Asset Controls */}
          <div className="space-y-3">
            {INSTRUMENT_OPTIONS.map((opt) => {
              const asset: ExternalAudioAsset = snapshot.assets[opt.id];
              const isActivePlaying =
                snapshot.isPlaying && snapshot.preset === opt.id;
              const isLoadingThis =
                snapshot.loadingPreset === opt.id || busyPreset === opt.id;

              return (
                <div
                  key={opt.id}
                  className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#141210] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          if (isActivePlaying) {
                            onStop();
                          } else {
                            onSelectAndPlay(opt.id);
                          }
                        }}
                        aria-label={
                          isActivePlaying
                            ? `Pause ${opt.label}`
                            : `Preview ${opt.label}`
                        }
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                          isActivePlaying
                            ? 'bg-[#B53708] text-white'
                            : 'border border-[#E4DDD0] dark:border-[#2C2722] text-[#B53708] dark:text-[#E06A3B] hover:border-[#B53708]'
                        }`}
                      >
                        {isLoadingThis ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : isActivePlaying ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5 translate-x-[0.5px]" />
                        )}
                      </button>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                            {ext.instrumentLabels[opt.id] || opt.label}
                          </h4>
                          {asset.isCustom && (
                            <span className="text-[10px] uppercase tracking-wider font-medium text-[#B53708] dark:text-[#E06A3B]">
                              Custom Asset
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#44403C] dark:text-[#D6CFC5] truncate mt-0.5">
                          {asset.title}
                        </p>
                        {asset.attribution && (
                          <p className="text-[11px] text-[#78716C] dark:text-[#A8A095] truncate">
                            {asset.attribution}
                          </p>
                        )}
                      </div>
                    </div>

                    {asset.isCustom && (
                      <button
                        type="button"
                        onClick={() => handleResetOne(opt.id)}
                        disabled={isLoadingThis}
                        title="Restore default authentic recording"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer shrink-0"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Default</span>
                      </button>
                    )}
                  </div>

                  {/* External URL or Local File Loader Row */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div className="relative flex-1">
                      <Link2 className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={urlDrafts[opt.id] ?? ''}
                        onChange={(e) =>
                          setUrlDrafts((prev) => ({ ...prev, [opt.id]: e.target.value }))
                        }
                        placeholder="Paste external .mp3 / .wav / .ogg URL..."
                        className="w-full pl-8 pr-3 py-1.5 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                      />
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleLoadUrl(opt.id)}
                        disabled={isLoadingThis}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium border border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer disabled:opacity-50 whitespace-nowrap"
                      >
                        Load URL
                      </button>

                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap">
                        <Upload className="w-3.5 h-3.5" />
                        <span>File</span>
                        <input
                          type="file"
                          accept="audio/*,.mp3,.wav,.ogg,.m4a,.flac"
                          onChange={(e) => handleFileChange(opt.id, e)}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  {rowSuccess[opt.id] && (
                    <p className="inline-flex items-center gap-1 text-xs text-[#166534] dark:text-[#86EFAC]">
                      <Check className="w-3.5 h-3.5" />
                      <span>{rowSuccess[opt.id]}</span>
                    </p>
                  )}
                  {rowError[opt.id] && (
                    <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                      {rowError[opt.id]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
