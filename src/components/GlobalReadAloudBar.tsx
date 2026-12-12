import { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Loader2,
  Pause,
  Play,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getLanguageOption, type LanguageCode } from '../i18n/translations';
import { getWellnessAndReaderCopy } from '../i18n/wellnessAndReaderTranslations';
import {
  sacredSpeechReader,
  VOICE_PERSONA_OPTIONS,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';

interface GlobalReadAloudBarProps {
  language: LanguageCode;
}

const SPEED_OPTIONS = [0.75, 0.9, 1.0, 1.15, 1.3];

export function GlobalReadAloudBar({ language }: GlobalReadAloudBarProps) {
  const [snap, setSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );
  const [expanded, setExpanded] = useState(true);

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSnap(next));
  }, []);

  useEffect(() => {
    sacredSpeechReader.syncLanguage(language);
  }, [language]);

  if (!snap.isActive) return null;

  const copy = getWellnessAndReaderCopy(language);
  const readingLang = getLanguageOption(snap.language);
  const currentChunk = snap.chunks[snap.currentIndex] || '';
  const totalChunks = snap.chunks.length;

  return (
    <aside
      aria-label={copy.readingNow}
      className="fixed bottom-4 left-4 z-40 w-[min(430px,calc(100vw-2rem))] rounded-2xl border border-[#B53708]/35 dark:border-[#E06A3B]/45 bg-[#F9F6F0]/98 dark:bg-[#1B1815]/98 backdrop-blur-md shadow-xl overflow-hidden"
    >
      {/* Top Control Header */}
      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 border-b border-[#E4DDD0] dark:border-[#2C2722]">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => sacredSpeechReader.togglePause()}
            aria-label={snap.isPlaying ? copy.pauseReading : copy.resumeReading}
            className="w-8 h-8 rounded-lg bg-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            {snap.isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : snap.isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 translate-x-[0.5px]" />
            )}
          </button>

          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6] truncate">
              {snap.title}
            </p>
            <p className="text-[11px] text-[#B53708] dark:text-[#E06A3B] truncate">
              {snap.isLoading ? copy.preparingVoice : copy.readingNow} ·{' '}
              {readingLang.nativeName} · {snap.currentIndex + 1}/{totalChunks}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => sacredSpeechReader.stepChunk(-1)}
            disabled={snap.currentIndex <= 0}
            aria-label="Previous section"
            className="p-1.5 rounded-lg text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] disabled:opacity-35 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => sacredSpeechReader.stepChunk(1)}
            disabled={snap.currentIndex >= totalChunks - 1}
            aria-label="Next section"
            className="p-1.5 rounded-lg text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] disabled:opacity-35 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-label={expanded ? 'Collapse reader details' : 'Expand reader details'}
            className="p-1.5 rounded-lg text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] cursor-pointer"
          >
            {expanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronUp className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => sacredSpeechReader.stop()}
            aria-label={copy.stopReading}
            className="p-1.5 rounded-lg text-[#57534E] dark:text-[#BDB5AA] hover:text-[#991B1B] dark:hover:text-[#FCA5A5] cursor-pointer"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
          </button>
        </div>
      </div>

      {/* Progress Hairline */}
      <div className="h-1 bg-[#E4DDD0] dark:bg-[#2C2722]">
        <div
          className="h-full bg-[#B53708] dark:bg-[#E06A3B] transition-all duration-300"
          style={{
            width: `${totalChunks > 0 ? Math.round(((snap.currentIndex + 1) / totalChunks) * 100) : 0}%`,
          }}
        />
      </div>

      {expanded && (
        <div className="px-3.5 py-3 space-y-2.5">
          {/* Active Spoken Passage Preview (Teleprompter Highlight) */}
          {currentChunk && (
            <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white/90 dark:bg-[#141210]/90 px-3 py-2 max-h-24 overflow-y-auto">
              <p
                dir={readingLang.rtl ? 'rtl' : 'ltr'}
                className="text-xs sm:text-[13px] leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]"
              >
                {currentChunk}
              </p>
            </div>
          )}

          {/* Voice Engine, Voice Persona, Speed & Auto-Duck Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* HD AI Voice vs Instant Device Voice */}
            <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F2EDE3] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[11px]">
              <button
                type="button"
                onClick={() => sacredSpeechReader.setEngineMode('ai-hd')}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  snap.engineMode === 'ai-hd'
                    ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                    : 'text-[#57534E] dark:text-[#A8A095]'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>{copy.aiVoiceHd}</span>
              </button>
              <button
                type="button"
                onClick={() => sacredSpeechReader.setEngineMode('device')}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md font-medium cursor-pointer transition-colors ${
                  snap.engineMode === 'device'
                    ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                    : 'text-[#57534E] dark:text-[#A8A095]'
                }`}
              >
                <Volume2 className="w-3 h-3" />
                <span>{copy.deviceVoice}</span>
              </button>
            </div>

            {/* Auto-Duck Background Music Toggle */}
            <button
              type="button"
              onClick={() => sacredSpeechReader.setAutoDuckMusic(!snap.autoDuckMusic)}
              aria-pressed={snap.autoDuckMusic}
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-medium cursor-pointer transition-colors ${
                snap.autoDuckMusic
                  ? 'border-[#B53708]/50 bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B]/50 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#78716C] dark:text-[#A8A095]'
              }`}
            >
              {snap.autoDuckMusic ? (
                <VolumeX className="w-3 h-3" />
              ) : (
                <Volume2 className="w-3 h-3" />
              )}
              <span>{copy.autoDuckMusic}</span>
            </button>
          </div>

          {/* Indian Reader Voices Selector (8 Devotional Indian Voices) */}
          <div className="space-y-2 pt-0.5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-[#78716C] dark:text-[#A8A095]">
                  Indian Reader Voice ({VOICE_PERSONA_OPTIONS.length})
                </span>
                <span className="text-[10px] font-medium text-[#B53708] dark:text-[#E06A3B] truncate max-w-[180px]">
                  {VOICE_PERSONA_OPTIONS.find((v) => v.id === snap.voicePersona)?.indianRole}
                </span>
              </div>
              <div
                role="radiogroup"
                aria-label="Choose Indian reader voice"
                className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722]"
              >
                {VOICE_PERSONA_OPTIONS.map((v) => {
                  const selected = snap.voicePersona === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      title={`${v.label} — ${v.description}`}
                      onClick={() => sacredSpeechReader.setVoicePersona(v.id)}
                      className={`px-1.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap truncate cursor-pointer transition-colors ${
                        selected
                          ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B] shadow-2xs'
                          : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                      }`}
                    >
                      {v.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Installed OS Device Voice Selector (Shown when Device Voice is active) */}
            {snap.engineMode === 'device' && (
              <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#141210] p-2 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="device-os-voice-select"
                    className="text-[10px] font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]"
                  >
                    OS Device Voice ({snap.availableDeviceVoices.length})
                  </label>
                  <button
                    type="button"
                    onClick={() => sacredSpeechReader.testDeviceVoice()}
                    className="text-[10px] font-semibold text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                  >
                    Test Voice
                  </button>
                </div>
                <select
                  id="device-os-voice-select"
                  value={snap.selectedDeviceVoiceURI}
                  onChange={(e) => sacredSpeechReader.setSelectedDeviceVoiceURI(e.target.value)}
                  className="w-full px-2 py-1 rounded-lg text-[11px] bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708] cursor-pointer"
                >
                  <option value="auto">
                    Auto-Match Best Indian / Native OS Voice
                  </option>
                  {snap.availableDeviceVoices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      {v.isIndian ? '★ ' : ''}
                      {v.displayName} ({v.lang})
                    </option>
                  ))}
                </select>
                {snap.devicePhoneticFallback && (
                  <p className="text-[10px] text-[#78716C] dark:text-[#A8A095] leading-snug">
                    No Hindi/Sanskrit voice pack found on this device — using smooth phonetic Sanskrit pronunciation.
                  </p>
                )}
              </div>
            )}

            {/* Recitation Style (Natural vs Shuddha Sanskrit Shloka Cadence) */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[#78716C] dark:text-[#A8A095]">
                Style
              </span>
              <div className="inline-flex items-center p-0.5 rounded-lg bg-[#F2EDE3] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[11px]">
                <button
                  type="button"
                  onClick={() => sacredSpeechReader.setRecitationStyle('standard')}
                  className={`px-2 py-0.5 rounded-md font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    snap.recitationStyle === 'standard'
                      ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                      : 'text-[#57534E] dark:text-[#A8A095]'
                  }`}
                >
                  Natural
                </button>
                <button
                  type="button"
                  onClick={() => sacredSpeechReader.setRecitationStyle('sanskrit-chant')}
                  className={`px-2 py-0.5 rounded-md font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    snap.recitationStyle === 'sanskrit-chant'
                      ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                      : 'text-[#57534E] dark:text-[#A8A095]'
                  }`}
                >
                  Sanskrit Shloka
                </button>
              </div>
            </div>
          </div>

          {/* Speed Presets */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {SPEED_OPTIONS.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => sacredSpeechReader.setRate(spd)}
                  className={`px-1.5 py-0.5 rounded-md text-[11px] font-medium tabular-nums cursor-pointer transition-colors ${
                    Math.abs(snap.rate - spd) < 0.02
                      ? 'bg-[#B53708] text-white'
                      : 'bg-[#F2EDE3] dark:bg-[#141210] text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
            <span className="text-[10px] text-[#78716C] dark:text-[#A8A095] truncate max-w-[200px]">
              {snap.devicePhoneticFallback
                ? `Phonetic Sanskrit · ${snap.activeVoiceLabel || 'Device'}`
                : snap.recitationStyle === 'sanskrit-chant'
                  ? `Shuddha Uccharana${snap.activeVoiceLabel ? ` · ${snap.activeVoiceLabel}` : ''}`
                  : snap.activeVoiceLabel && snap.activeLangTag
                    ? `${snap.activeVoiceLabel} · ${snap.activeLangTag}`
                    : readingLang.nativeName}
            </span>
          </div>

          {snap.error && (
            <p className="text-[11px] text-[#991B1B] dark:text-[#FCA5A5]">{snap.error}</p>
          )}
        </div>
      )}
    </aside>
  );
}
