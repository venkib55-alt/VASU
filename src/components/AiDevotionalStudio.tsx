import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardPaste,
  Copy,
  Download,
  Feather,
  FileAudio,
  Flame,
  Hash,
  Loader2,
  Music,
  Play,
  RotateCcw,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Square,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import {
  getLanguageOption,
  type LanguageCode,
  type UITranslations,
} from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import { getAiStudioCopy } from '../i18n/aiStudioTranslations';
import { getClassicalMusicMeta } from '../data/classicalMusicMeta';
import {
  DEFAULT_TEMPO_GUIDE,
  DEFAULT_TUNING_GUIDE,
  LEGENDARY_VOCAL_STYLES,
  RAGAM_GROUPS,
  RAGAM_SUGGESTIONS,
  TALAM_GROUPS,
  TALAM_SUGGESTIONS,
  TEMPO_GUIDE_OPTIONS,
  TRADITIONAL_VOCAL_STYLES,
  TUNING_GUIDE_OPTIONS,
  VOCAL_AGE_OPTIONS,
  VOCAL_STYLE_OPTIONS,
  buildCombinedVocalDirection,
  type VocalAgeId,
  type VocalStyleId,
} from '../data/classicalStudioCatalog';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';
import {
  japaTrackerStore,
  type JapaLedgerSnapshot,
} from '../utils/japaTrackerStore';
import {
  playSacredJapaBeadSound,
  triggerJapaHardwareHaptic,
  type JapaPulseKind,
} from '../utils/japaHapticAudio';
import { JapaStreakHistoryPanel } from './JapaStreakHistoryPanel';
import {
  DEITIES,
  MOOD_GROUPS,
  SOUND_OPTIONS,
  normalizeSoundPreset,
  type Bhajan,
  type BhajanCategory,
  type BhajanFormInput,
  type Deity,
  type DevotionalMood,
  type SoundPreset,
} from '../types';

interface AiDevotionalStudioProps {
  bhajans: Bhajan[];
  language: LanguageCode;
  t: UITranslations;
  ext: ExtendedUITranslations;
  standalone?: boolean;
  onUseComposedBhajan: (draft: BhajanFormInput) => void;
  onPlayInstrument: (preset: SoundPreset, bpm?: number) => void;
}

interface ComposedResult {
  title: string;
  subtitle: string;
  openingVerse: string;
  lyricsOriginal: string;
  lyricsTransliteration: string;
  meaning: string;
  language: string;
  form?: BhajanCategory;
  ragam?: string;
  talam?: string;
  bpm?: number;
  recommendedInstrument?: SoundPreset;
  hashtags?: string[];
}

type ChantTypeId =
  | 'vedic-mantra'
  | 'nama-japa'
  | 'dhyana-shloka'
  | 'peace-chant'
  | 'aarti-refrain';

interface ChantResult {
  title: string;
  chantDevanagari: string;
  chantNativeScript: string;
  phoneticPronunciation: string;
  wordByWordMeaning: Array<{ word: string; meaning: string }>;
  spiritualEssence: string;
  chantingGuidance: string;
  recommendedRepetitions: number;
  recommendedInstrument: SoundPreset;
  bpm: number;
  chantType: ChantTypeId;
  deity: Deity;
  language: string;
}

interface SavedAiCreation {
  id: string;
  kind: 'bhajan' | 'chant';
  title: string;
  deity: Deity;
  createdAt: number;
  bhajan?: ComposedResult;
  chant?: ChantResult;
}

const LOCAL_AI_CREATIONS_KEY = 'onlydevotional9_ai_creations_v1';

const CHANT_TYPE_OPTIONS: Array<{
  id: ChantTypeId;
  label: string;
  sanskrit: string;
}> = [
  { id: 'vedic-mantra', label: 'Vedic Mantra', sanskrit: 'वैदिक मन्त्र' },
  { id: 'nama-japa', label: 'Nama Japa', sanskrit: 'नाम जप' },
  { id: 'dhyana-shloka', label: 'Dhyana Shloka', sanskrit: 'ध्यान श्लोक' },
  { id: 'peace-chant', label: 'Shanti Peace Chant', sanskrit: 'शान्ति पाठ' },
  { id: 'aarti-refrain', label: 'Kirtan & Aarti Refrain', sanskrit: 'कीर्तन धुन' },
];

const BHAJAN_FORM_OPTIONS: BhajanCategory[] = [
  'Bhajan',
  'Aarti',
  'Stotra',
  'Soul Lyrics',
];

const AI_BHAJAN_PROMPT_STARTERS = [
  'Dawn flute devotion in Vrindavan with serene longing and surrender',
  'Evening temple lamp aarti filled with gratitude and peace for the family',
  'Quiet meditative prayer for inner strength, healing, and calm mind',
  'Joyful festive sankirtan celebrating divine grace and protection',
];

const AI_CHANT_INTENTION_STARTERS = [
  'Morning mental clarity, wisdom, and peaceful focus',
  'Deep stillness, stress relief, and inner healing',
  'Divine protection, courage, and harmony at home',
  'Heartfelt gratitude and devotion before evening prayer',
];

interface TranscriptResult {
  title: string;
  stylePrompt: string;
  structuredTranscript: string;
  phoneticSingableTranscript: string;
  ragam: string;
  talam: string;
  tempoDescription?: string;
  tuning?: string;
  bpm: number;
  recommendedInstrument: SoundPreset;
  productionNotes: string;
}

type ToolPresetId = 'suno' | 'lyria' | 'studio';

const INSTRUMENT_FAMILY_GROUPS: Array<{
  family: 'sacred' | 'wind' | 'string' | 'percussion';
  label: string;
}> = [
  { family: 'sacred', label: 'Sacred & Drone' },
  { family: 'wind', label: 'Wind & Reed' },
  { family: 'string', label: 'Classical Strings' },
  { family: 'percussion', label: 'Talam & Percussion' },
];

const INSTRUMENT_CHOICES = SOUND_OPTIONS.filter((opt) => opt.id !== 'off');

async function postAiJson<T>(
  url: string,
  payload: Record<string, unknown>,
  fallbackError: string
): Promise<T> {
  const maxAttempts = 2;
  let lastError: Error | null = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 90000);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const rawText = await res.text();
      let parsed: Record<string, unknown> | null = null;
      if (rawText.trim().length > 0) {
        try {
          parsed = JSON.parse(rawText) as Record<string, unknown>;
        } catch {
          parsed = null;
        }
      }

      if (res.ok && parsed) {
        return parsed as T;
      }

      const serverMsg =
        parsed && typeof parsed.error === 'string' && parsed.error.trim().length > 0
          ? parsed.error.trim()
          : res.status === 503 || res.status === 504 || res.status === 502
            ? 'The AI service is momentarily busy. Please try again in a few seconds.'
            : fallbackError;

      const err = new Error(serverMsg);
      lastError = err;

      // Retry once automatically on transient 502/503/504 overload responses
      if ((res.status === 502 || res.status === 503 || res.status === 504) && attempt < maxAttempts) {
        await new Promise((resolve) => window.setTimeout(resolve, 1400));
        continue;
      }
      throw err;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        lastError = new Error('The AI request took too long. Please try again.');
      } else if (err instanceof Error) {
        lastError = err;
      } else {
        lastError = new Error(fallbackError);
      }

      const retryable =
        attempt < maxAttempts &&
        /busy|timed out|too long|Failed to fetch|NetworkError|503|504/i.test(lastError.message);
      if (retryable) {
        await new Promise((resolve) => window.setTimeout(resolve, 1400));
        continue;
      }
      throw lastError;
    } finally {
      window.clearTimeout(timer);
    }
  }

  throw lastError ?? new Error(fallbackError);
}

export function AiDevotionalStudio({
  bhajans,
  language,
  t,
  ext,
  standalone = false,
  onUseComposedBhajan,
  onPlayInstrument,
}: AiDevotionalStudioProps) {
  const [activeTab, setActiveTab] = useState<'compose' | 'chant' | 'transcript' | 'guide'>('compose');
  const [composeMode, setComposeMode] = useState<'original' | 'paste-transcript'>('original');
  const [studioSearch, setStudioSearch] = useState('');
  const langOption = getLanguageOption(language);
  const aiCopy = getAiStudioCopy(language);
  const lyricsFileInputRef = useRef<HTMLInputElement | null>(null);

  // Speech reader state for chanting/listening directly inside AI Creator
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );
  useEffect(() => sacredSpeechReader.subscribe((next) => setSpeechSnap(next)), []);

  // Unified Daily Japa Mala Streak Tracker & Completion History state
  const [japaSnap, setJapaSnap] = useState<JapaLedgerSnapshot>(() =>
    japaTrackerStore.getSnapshot()
  );
  const [studioJapaDrawerOpen, setStudioJapaDrawerOpen] = useState(false);
  useEffect(() => japaTrackerStore.subscribe((next) => setJapaSnap(next)), []);

  // Recent AI creations history (stored locally so users never lose creations on refresh)
  const [recentCreations, setRecentCreations] = useState<SavedAiCreation[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_AI_CREATIONS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? (parsed as SavedAiCreation[]).slice(0, 10) : [];
    } catch {
      return [];
    }
  });

  const recordCreation = (entry: SavedAiCreation) => {
    setRecentCreations((prev) => {
      const next = [entry, ...prev.filter((item) => item.id !== entry.id)].slice(0, 10);
      try {
        localStorage.setItem(LOCAL_AI_CREATIONS_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Bhajan Composer state
  const [deity, setDeity] = useState<Deity>('Krishna');
  const [bhajanForm, setBhajanForm] = useState<BhajanCategory>('Bhajan');
  const [stanzaCount, setStanzaCount] = useState<2 | 4 | 6>(4);
  const [mood, setMood] = useState<DevotionalMood>('Soul-Touching');
  const [theme, setTheme] = useState('');
  const [composeRagam, setComposeRagam] = useState('');
  const [composeTalam, setComposeTalam] = useState('');
  const [composeInstrument, setComposeInstrument] = useState<SoundPreset | ''>('');
  const [composeVocalStyle, setComposeVocalStyle] = useState<VocalStyleId>('msSubbulakshmi');
  const [composeVocalAge, setComposeVocalAge] = useState<VocalAgeId>('auto');
  const [composeMusicalOpen, setComposeMusicalOpen] = useState(false);
  const [composing, setComposing] = useState(false);
  const [composeError, setComposeError] = useState<string | null>(null);
  const [composed, setComposed] = useState<ComposedResult | null>(null);
  const [copiedTags, setCopiedTags] = useState(false);
  const [copiedComposedLyrics, setCopiedComposedLyrics] = useState(false);

  // Sacred Chant Creator state
  const [chantDeity, setChantDeity] = useState<Deity>('Shiva');
  const [chantType, setChantType] = useState<ChantTypeId>('vedic-mantra');
  const [chantReps, setChantReps] = useState<11 | 21 | 54 | 108>(108);
  const [chantIntention, setChantIntention] = useState('');
  const [creatingChant, setCreatingChant] = useState(false);
  const [chantError, setChantError] = useState<string | null>(null);
  const [chantResult, setChantResult] = useState<ChantResult | null>(null);
  const [japaCount, setJapaCount] = useState(0);
  const [studioJapaPulse, setStudioJapaPulse] = useState<{
    id: number;
    kind: JapaPulseKind;
  } | null>(null);
  const [studioJapaRipples, setStudioJapaRipples] = useState<
    Array<{ id: number; x: number; y: number; kind: JapaPulseKind }>
  >([]);
  const studioJapaPulseCounterRef = useRef(0);
  const [copiedChant, setCopiedChant] = useState(false);

  // AI Song Transcript state
  const [selectedLibraryId, setSelectedLibraryId] = useState<string>('');
  const [transcriptTitle, setTranscriptTitle] = useState('');
  const [transcriptLyrics, setTranscriptLyrics] = useState('');
  const [transcriptDeity, setTranscriptDeity] = useState<Deity | ''>('');
  const [transcriptMood, setTranscriptMood] = useState<DevotionalMood | ''>('');
  const [transcriptRagamHint, setTranscriptRagamHint] = useState('');
  const [transcriptTalamHint, setTranscriptTalamHint] = useState('');
  const [transcriptTempo, setTranscriptTempo] = useState<string>(DEFAULT_TEMPO_GUIDE);
  const [transcriptTuning, setTranscriptTuning] = useState<string>(DEFAULT_TUNING_GUIDE);
  const [transcriptBpmHint, setTranscriptBpmHint] = useState<number | undefined>(undefined);
  const [customMusicalOpen, setCustomMusicalOpen] = useState(false);
  const [toolPreset, setToolPreset] = useState<ToolPresetId>('suno');
  const [vocalStyle, setVocalStyle] = useState<VocalStyleId>('msSubbulakshmi');
  const [vocalAge, setVocalAge] = useState<VocalAgeId>('auto');
  const [leadInstrument, setLeadInstrument] = useState<SoundPreset>('bansuri');
  const [generatingTranscript, setGeneratingTranscript] = useState(false);
  const [transcriptError, setTranscriptError] = useState<string | null>(null);
  const [transcriptResult, setTranscriptResult] = useState<TranscriptResult | null>(null);
  const [copiedField, setCopiedField] = useState<'style' | 'script' | 'phonetic' | null>(null);

  // Spiritual Guide state
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [guideError, setGuideError] = useState<string | null>(null);
  const [guideAnswer, setGuideAnswer] = useState<string | null>(null);

  const selectedVocalStyleObj =
    VOCAL_STYLE_OPTIONS.find((item) => item.id === vocalStyle) ?? VOCAL_STYLE_OPTIONS[0];
  const composeCustomCount = [
    composeRagam.trim(),
    composeTalam.trim(),
    composeInstrument,
    composeVocalAge !== 'auto' ? composeVocalAge : '',
  ].filter(Boolean).length;

  const runCompose = async () => {
    setComposing(true);
    setComposeError(null);

    try {
      const data = await postAiJson<ComposedResult>(
        '/api/ai/compose',
        {
          deity,
          form: bhajanForm,
          stanzaCount,
          mood,
          theme:
            theme.trim() ||
            `A heartfelt ${mood.toLowerCase()} ${bhajanForm.toLowerCase()} dedicated to ${deity}`,
          ragam: composeRagam.trim(),
          talam: composeTalam.trim(),
          instrument: composeInstrument,
          vocalStyle: buildCombinedVocalDirection(composeVocalStyle, composeVocalAge),
          vocalAge: composeVocalAge,
          targetLanguage: language,
        },
        'Could not compose bhajan right now.'
      );
      const nextResult: ComposedResult = {
        ...data,
        form: bhajanForm,
        recommendedInstrument: normalizeSoundPreset(data.recommendedInstrument),
      };
      setComposed(nextResult);
      recordCreation({
        id: `bhajan-${Date.now()}`,
        kind: 'bhajan',
        title: nextResult.title,
        deity,
        createdAt: Date.now(),
        bhajan: nextResult,
      });
    } catch (err) {
      setComposeError(
        err instanceof Error ? err.message : 'Unable to compose bhajan right now.'
      );
    } finally {
      setComposing(false);
    }
  };

  const handleCompose = async (e: React.FormEvent) => {
    e.preventDefault();
    await runCompose();
  };

  const runCreateChant = async () => {
    setCreatingChant(true);
    setChantError(null);

    try {
      const data = await postAiJson<ChantResult>(
        '/api/ai/chant',
        {
          deity: chantDeity,
          chantType,
          repetitions: chantReps,
          intention:
            chantIntention.trim() ||
            `A serene sacred chant invoking the blessings and grace of ${chantDeity}`,
          targetLanguage: language,
        },
        'Could not create sacred chant right now.'
      );
      const nextChant: ChantResult = {
        ...data,
        deity: chantDeity,
        recommendedInstrument: normalizeSoundPreset(data.recommendedInstrument),
      };
      setChantResult(nextChant);
      setJapaCount(0);
      recordCreation({
        id: `chant-${Date.now()}`,
        kind: 'chant',
        title: nextChant.title,
        deity: chantDeity,
        createdAt: Date.now(),
        chant: nextChant,
      });
    } catch (err) {
      setChantError(
        err instanceof Error ? err.message : 'Unable to create sacred chant right now.'
      );
    } finally {
      setCreatingChant(false);
    }
  };

  const handleCreateChant = async (e: React.FormEvent) => {
    e.preventDefault();
    await runCreateChant();
  };

  const handleToggleReciteComposed = () => {
    if (!composed) return;
    const sourceId = `ai-composed-${composed.title}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title: composed.title,
      text: `${composed.title}.\n${composed.lyricsOriginal || composed.lyricsTransliteration}`,
      language,
      recitationStyle: bhajanForm === 'Stotra' || bhajanForm === 'Mantra' ? 'sanskrit-chant' : 'standard',
    });
  };

  const handleToggleReciteChant = () => {
    if (!chantResult) return;
    const sourceId = `ai-chant-${chantResult.title}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }
    sacredSpeechReader.readText({
      sourceId,
      title: chantResult.title,
      text: chantResult.chantDevanagari || chantResult.chantNativeScript,
      language: 'sa',
      recitationStyle: 'sanskrit-chant',
    });
  };

  const handlePublishChant = () => {
    if (!chantResult) return;
    const opening =
      chantResult.chantDevanagari.split('\n')[0] ||
      chantResult.chantNativeScript.split('\n')[0] ||
      chantResult.title;
    onUseComposedBhajan({
      title: chantResult.title.slice(0, 140),
      subtitle: `${CHANT_TYPE_OPTIONS.find((c) => c.id === chantResult.chantType)?.label || 'Sacred Chant'} · ${chantResult.recommendedRepetitions}x Japa`,
      deity: chantResult.deity,
      category: 'Mantra',
      language: chantResult.language || langOption.name,
      mood: 'Deep Meditation',
      poet: '@OnlyDevotional9',
      openingVerse: opening.slice(0, 400),
      lyricsOriginal: chantResult.chantDevanagari.slice(0, 12000),
      lyricsTransliteration: `${chantResult.chantNativeScript}\n\nPronunciation:\n${chantResult.phoneticPronunciation}`.slice(0, 12000),
      meaning: `${chantResult.spiritualEssence}\n\nChanting Guidance: ${chantResult.chantingGuidance}`.slice(0, 4000),
      readTimeMinutes: Math.max(2, Math.round(chantResult.recommendedRepetitions / 20)),
      featured: false,
    });
  };

  const handleCopyComposedLyrics = async () => {
    if (!composed) return;
    try {
      const fullText = [
        composed.title,
        composed.subtitle,
        '',
        composed.lyricsOriginal,
        '',
        composed.lyricsTransliteration,
        composed.meaning ? `\nMeaning:\n${composed.meaning}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      await navigator.clipboard.writeText(fullText);
      setCopiedComposedLyrics(true);
      window.setTimeout(() => setCopiedComposedLyrics(false), 2000);
    } catch {
      setCopiedComposedLyrics(false);
    }
  };

  const handleCopyChantText = async () => {
    if (!chantResult) return;
    try {
      const fullText = [
        chantResult.title,
        '',
        chantResult.chantDevanagari,
        chantResult.chantNativeScript,
        '',
        `Pronunciation: ${chantResult.phoneticPronunciation}`,
        '',
        `Meaning: ${chantResult.spiritualEssence}`,
        `Guidance: ${chantResult.chantingGuidance}`,
      ].join('\n');
      await navigator.clipboard.writeText(fullText);
      setCopiedChant(true);
      window.setTimeout(() => setCopiedChant(false), 2000);
    } catch {
      setCopiedChant(false);
    }
  };

  const handleSelectLibraryBhajan = (bhajanId: string) => {
    setSelectedLibraryId(bhajanId);
    setTranscriptError(null);
    if (!bhajanId) {
      return;
    }
    const found = bhajans.find((b) => b.id === bhajanId);
    if (!found) return;
    const meta = getClassicalMusicMeta(found);
    setTranscriptTitle(found.title);
    setTranscriptLyrics(
      language === 'en'
        ? found.lyricsTransliteration.trim() || found.lyricsOriginal.trim()
        : found.lyricsOriginal.trim() || found.lyricsTransliteration.trim()
    );
    setTranscriptDeity(found.deity);
    setTranscriptMood(found.mood);
    setTranscriptRagamHint(meta.ragam);
    setTranscriptTalamHint(meta.talam);
    setTranscriptBpmHint(meta.bpm);
    setLeadInstrument(meta.recommendedInstrument);
  };

  const handleSendComposedToTranscript = () => {
    if (!composed) return;
    setSelectedLibraryId('');
    setTranscriptTitle(composed.title);
    setTranscriptLyrics(
      language === 'en'
        ? composed.lyricsTransliteration.trim() || composed.lyricsOriginal.trim()
        : composed.lyricsOriginal.trim() || composed.lyricsTransliteration.trim()
    );
    setTranscriptDeity(deity);
    setTranscriptMood(mood);
    setTranscriptRagamHint(composed.ragam || composeRagam || '');
    setTranscriptTalamHint(composed.talam || composeTalam || '');
    setTranscriptBpmHint(composed.bpm);
    setVocalStyle(composeVocalStyle);
    setVocalAge(composeVocalAge);
    if (composed.recommendedInstrument) {
      setLeadInstrument(composed.recommendedInstrument);
    } else if (composeInstrument) {
      setLeadInstrument(composeInstrument);
    }
    setTranscriptError(null);
    setActiveTab('transcript');
  };

  const generateTranscriptDirect = async (override?: {
    lyrics?: string;
    title?: string;
    deity?: Deity | '';
    mood?: DevotionalMood | '';
    switchToTranscriptTab?: boolean;
  }) => {
    const rawLyrics = (override?.lyrics ?? transcriptLyrics).trim();
    if (rawLyrics.length < 10) {
      setTranscriptError(aiCopy.lyricsInputPlaceholder);
      return;
    }

    if (override?.switchToTranscriptTab) {
      setActiveTab('transcript');
    }

    setGeneratingTranscript(true);
    setTranscriptError(null);

    try {
      const data = await postAiJson<TranscriptResult>(
        '/api/ai/transcript',
        {
          title: (override?.title ?? transcriptTitle).trim(),
          deity: override?.deity !== undefined ? override.deity : transcriptDeity,
          mood: override?.mood !== undefined ? override.mood : transcriptMood,
          lyrics: rawLyrics,
          ragam: transcriptRagamHint.trim(),
          talam: transcriptTalamHint.trim(),
          tempo: transcriptTempo.trim(),
          tuning: transcriptTuning.trim(),
          bpm: transcriptBpmHint,
          instrument: leadInstrument,
          vocalStyle: buildCombinedVocalDirection(vocalStyle, vocalAge),
          vocalAge,
          toolPreset,
          targetLanguage: language,
        },
        'Could not generate AI song transcript right now.'
      );
      setTranscriptResult({
        ...data,
        recommendedInstrument: normalizeSoundPreset(data.recommendedInstrument),
      });
    } catch (err) {
      setTranscriptError(
        err instanceof Error ? err.message : 'Unable to generate AI song transcript.'
      );
    } finally {
      setGeneratingTranscript(false);
    }
  };

  const handleGenerateTranscript = async (e: React.FormEvent) => {
    e.preventDefault();
    await generateTranscriptDirect();
  };

  const handlePasteFromClipboard = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (clip && clip.trim().length > 0) {
        setSelectedLibraryId('');
        setTranscriptLyrics(clip.trim().slice(0, 9000));
        setTranscriptError(null);
      }
    } catch {
      setTranscriptError('Clipboard permission unavailable — paste directly into the box with Ctrl/Cmd + V.');
    }
  };

  const handleUploadLyricsFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      if (text.trim().length > 0) {
        setSelectedLibraryId('');
        setTranscriptLyrics(text.trim().slice(0, 9000));
        if (!transcriptTitle.trim()) {
          const derived = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
          if (derived) setTranscriptTitle(derived.slice(0, 140));
        }
        setTranscriptError(null);
      }
    } catch {
      setTranscriptError('Unable to read that file. Please upload a .txt, .md, or .lrc lyrics file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleConvertThemeLyricsToTranscript = async () => {
    const pasted = theme.trim();
    if (pasted.length < 10) return;
    setSelectedLibraryId('');
    setTranscriptLyrics(pasted);
    setTranscriptTitle('');
    setTranscriptDeity(deity);
    setTranscriptMood(mood);
    await generateTranscriptDirect({
      lyrics: pasted,
      title: '',
      deity,
      mood,
      switchToTranscriptTab: true,
    });
  };

  const looksLikePastedLyrics =
    theme.trim().length >= 36 &&
    (theme.includes('\n') || theme.trim().length >= 90);

  const customSettingsCount = [
    transcriptDeity,
    transcriptMood,
    transcriptRagamHint.trim(),
    transcriptTalamHint.trim(),
    transcriptBpmHint,
  ].filter(Boolean).length;

  const handleCopyText = async (
    text: string,
    field: 'style' | 'script' | 'phonetic'
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleDownloadTranscript = () => {
    if (!transcriptResult) return;
    const content = [
      `TITLE: ${transcriptResult.title}`,
      `RAGAM: ${transcriptResult.ragam} | TALAM: ${transcriptResult.talam} | BPM: ${transcriptResult.bpm}`,
      transcriptResult.tempoDescription ? `TEMPO: ${transcriptResult.tempoDescription}` : '',
      transcriptResult.tuning ? `TUNING: ${transcriptResult.tuning}` : '',
      `INSTRUMENT: ${ext.instrumentLabels[transcriptResult.recommendedInstrument] || transcriptResult.recommendedInstrument}`,
      '',
      '=== AI MUSIC STYLE / GENRE PROMPT ===',
      transcriptResult.stylePrompt,
      '',
      `=== STRUCTURED AI SONG TRANSCRIPT (${langOption.nativeName}) ===`,
      transcriptResult.structuredTranscript,
      '',
      '=== PHONETIC SINGABLE TRANSCRIPT (FOR AI VOCALS) ===',
      transcriptResult.phoneticSingableTranscript,
      '',
      '=== PRODUCTION NOTES ===',
      transcriptResult.productionNotes,
      '',
      `Generated via ${ext.siteName} (${ext.sanatanaDharma})`,
    ]
      .filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '')
      .join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = (transcriptResult.title || 'bhajan-transcript')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 50);
    a.href = url;
    a.download = `${safeName || 'bhajan'}-ai-song-transcript.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleAskGuide = async (promptText?: string) => {
    const queryText = (promptText ?? question).trim();
    if (queryText.length < 2) return;
    if (promptText) setQuestion(promptText);

    setAsking(true);
    setGuideError(null);
    try {
      const data = await postAiJson<{ answer?: string }>(
        '/api/ai/guide',
        {
          question: queryText,
          targetLanguage: language,
        },
        'Unable to get spiritual guidance right now.'
      );
      setGuideAnswer(String(data.answer || ''));
    } catch (err) {
      setGuideError(
        err instanceof Error ? err.message : 'Unable to reach spiritual guide.'
      );
    } finally {
      setAsking(false);
    }
  };

  const handlePublishComposed = () => {
    if (!composed) return;
    onUseComposedBhajan({
      title: composed.title.slice(0, 140),
      subtitle: composed.subtitle.slice(0, 200),
      deity,
      category: composed.form || bhajanForm || 'Bhajan',
      language: composed.language || langOption.name,
      mood,
      poet: '@OnlyDevotional9',
      openingVerse: composed.openingVerse.slice(0, 400),
      lyricsOriginal: composed.lyricsOriginal.slice(0, 12000),
      lyricsTransliteration: composed.lyricsTransliteration.slice(0, 12000),
      meaning: composed.meaning.slice(0, 4000),
      readTimeMinutes: Math.max(2, Math.round(stanzaCount * 0.85)),
      featured: false,
    });
  };

  const handleCopyComposedTags = async () => {
    if (!composed?.hashtags?.length) return;
    try {
      await navigator.clipboard.writeText(composed.hashtags.join(' '));
      setCopiedTags(true);
      window.setTimeout(() => setCopiedTags(false), 2000);
    } catch {
      setCopiedTags(false);
    }
  };

  return (
    <section
      aria-label={ext.aiCompanionKicker}
      className={
        standalone
          ? 'max-w-[1200px] mx-auto px-4 sm:px-6 py-10 lg:py-14'
          : 'max-w-[1200px] mx-auto px-6 mt-16'
      }
    >
      <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] overflow-hidden">
        {/* Header & Segmented 4-Mode Switch */}
        <div className="theme-hero-wash p-6 sm:p-8 lg:px-10 lg:pt-10 lg:pb-7 border-b border-[#E4DDD0] dark:border-[#2C2722] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B] mb-2">
              {ext.aiCompanionKicker} · {langOption.nativeName}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
              AI Bhajan &amp; Sacred Chant Creator
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start">
            <div
              role="tablist"
              aria-label={ext.aiCompanionKicker}
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#141210] border border-[#E4DDD0]/70 dark:border-[#2C2722]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'compose'}
                onClick={() => setActiveTab('compose')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'compose'
                    ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                    : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                <Feather className="w-3.5 h-3.5" />
                <span>Create Bhajan</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'chant'}
                onClick={() => setActiveTab('chant')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'chant'
                    ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                    : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Create Chant</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'transcript'}
                onClick={() => setActiveTab('transcript')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'transcript'
                    ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                    : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                <FileAudio className="w-3.5 h-3.5" />
                <span>{aiCopy.transcriptTab}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'guide'}
                onClick={() => setActiveTab('guide')}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'guide'
                    ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                    : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{ext.aiGuideTab}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setStudioJapaDrawerOpen((v) => !v)}
              aria-expanded={studioJapaDrawerOpen}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                studioJapaDrawerOpen || japaSnap.completedToday
                  ? 'border-[#B53708] bg-[#B53708]/10 text-[#B53708] dark:border-[#E06A3B] dark:bg-[#E06A3B]/15 dark:text-[#E06A3B]'
                  : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span className="tabular-nums">
                {japaSnap.currentStreak > 0
                  ? `${japaSnap.currentStreak}d Streak · ${japaSnap.todayBeads} beads`
                  : `Japa Streak (${japaSnap.todayBeads})`}
              </span>
            </button>
          </div>
        </div>

        {/* Collapsible Daily Japa Streak & Completion History Panel across all AI Studio tabs */}
        {studioJapaDrawerOpen && (
          <div className="px-6 sm:px-8 lg:px-10 pt-5">
            <JapaStreakHistoryPanel
              source="ai-studio"
              defaultMantraLabel={
                chantResult?.title ||
                composed?.title ||
                `${t.deities[chantDeity]} Sacred Japa`
              }
              defaultDeity={t.deities[chantResult?.deity || chantDeity]}
              variant="studio"
            />
          </div>
        )}

        {/* Unified AI Studio Search Bar (Deities, Ragas, Talas, Instruments & Saved Creations) */}
        <div className="px-6 sm:px-8 lg:px-10 pt-5 pb-1">
          <div className="relative max-w-2xl">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <label htmlFor="ai-studio-search-input" className="sr-only">
              Search deities, ragas, talas, sacred instruments, or saved AI compositions
            </label>
            <input
              id="ai-studio-search-input"
              type="search"
              value={studioSearch}
              onChange={(e) => setStudioSearch(e.target.value)}
              placeholder="Search any of 36 Deities, Ragas (Yaman, Bhairav, Hamsadhwani), Talas (Adi, Keherwa), or Instruments..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#8C8378] focus:outline-none focus:border-[#B53708]"
            />
            {studioSearch && (
              <button
                type="button"
                aria-label="Clear AI studio search"
                onClick={() => setStudioSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          {studioSearch.trim() && (() => {
            const q = studioSearch.trim().toLowerCase();
            const matches: Array<{ id: string; label: string; meta: string; apply: () => void }> = [];

            for (const d of DEITIES) {
              const label = t.deities[d] || d;
              if (`${d} ${label}`.toLowerCase().includes(q)) {
                matches.push({
                  id: `d-${d}`,
                  label: `Deity: ${label}`,
                  meta: 'Select in Composer & Chant',
                  apply: () => {
                    setDeity(d);
                    setChantDeity(d);
                    setStudioSearch('');
                  },
                });
              }
            }

            for (const r of RAGAM_SUGGESTIONS) {
              if (r.toLowerCase().includes(q)) {
                matches.push({
                  id: `r-${r}`,
                  label: `Ragam: ${r}`,
                  meta: 'Apply to Bhajan',
                  apply: () => {
                    setComposeRagam(r);
                    setComposeMusicalOpen(true);
                    setActiveTab('compose');
                    setStudioSearch('');
                  },
                });
              }
            }

            for (const tl of TALAM_SUGGESTIONS) {
              if (tl.toLowerCase().includes(q)) {
                matches.push({
                  id: `t-${tl}`,
                  label: `Talam: ${tl}`,
                  meta: 'Apply to Bhajan',
                  apply: () => {
                    setComposeTalam(tl);
                    setComposeMusicalOpen(true);
                    setActiveTab('compose');
                    setStudioSearch('');
                  },
                });
              }
            }

            for (const inst of INSTRUMENT_CHOICES) {
              if (`${inst.label} ${inst.subtitle}`.toLowerCase().includes(q)) {
                matches.push({
                  id: `i-${inst.id}`,
                  label: `${inst.label} — ${inst.subtitle}`,
                  meta: 'Apply & Play',
                  apply: () => {
                    setComposeInstrument(inst.id);
                    setComposeMusicalOpen(true);
                    onPlayInstrument(inst.id);
                    setStudioSearch('');
                  },
                });
              }
            }

            const top = matches.slice(0, 8);
            return (
              <div className="mt-2 max-w-2xl rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] divide-y divide-[#E4DDD0]/75 dark:divide-[#2C2722] overflow-hidden">
                {top.length === 0 ? (
                  <p className="px-4 py-3 text-xs text-[#78716C] dark:text-[#A8A095]">
                    No deity, ragam, talam, or instrument matched “{studioSearch}”.
                  </p>
                ) : (
                  top.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={m.apply}
                      className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-3 hover:bg-[#FAF4E8] dark:hover:bg-[#231D16] transition-colors cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-medium text-[#1C1917] dark:text-[#F4EFE6] truncate">
                        {m.label}
                      </span>
                      <span className="text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B] whitespace-nowrap shrink-0">
                        {m.meta} →
                      </span>
                    </button>
                  ))
                )}
              </div>
            );
          })()}
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          {/* TAB 1: AI BHAJAN COMPOSER OR QUICK PASTE LYRICS -> AI SONG TRANSCRIPT */}
          {activeTab === 'compose' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-5">
                {/* 2-Way Mode Switch: Compose New vs Paste Lyrics Directly */}
                <div
                  role="tablist"
                  aria-label="Compose or paste lyrics mode"
                  className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#141210] border border-[#E4DDD0]/75 dark:border-[#2C2722]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={composeMode === 'original'}
                    onClick={() => setComposeMode('original')}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      composeMode === 'original'
                        ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                        : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                    }`}
                  >
                    <Feather className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Compose New</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={composeMode === 'paste-transcript'}
                    onClick={() => setComposeMode('paste-transcript')}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      composeMode === 'paste-transcript'
                        ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                        : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                    }`}
                  >
                    <ClipboardPaste className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">Paste Lyrics → AI Transcript</span>
                  </button>
                </div>

                {composeMode === 'original' ? (
                  <form onSubmit={handleCompose} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="ai-compose-deity"
                          className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                        >
                          {t.navDeities}
                        </label>
                        <select
                          id="ai-compose-deity"
                          value={deity}
                          onChange={(e) => setDeity(e.target.value as Deity)}
                          className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                        >
                          {DEITIES.map((d) => (
                            <option key={d} value={d}>
                              {t.deities[d]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="ai-compose-mood"
                          className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                        >
                          {ext.moodLabel}
                        </label>
                        <select
                          id="ai-compose-mood"
                          value={mood}
                          onChange={(e) => setMood(e.target.value as DevotionalMood)}
                          className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                        >
                          {MOOD_GROUPS.map((group) => (
                            <optgroup key={group.id} label={group.label}>
                              {group.moods.map((m) => (
                                <option key={m} value={m}>
                                  {t.moods[m]}
                                </option>
                              ))}
                            </optgroup>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="ai-compose-form"
                          className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                        >
                          {ext.formLabel}
                        </label>
                        <select
                          id="ai-compose-form"
                          value={bhajanForm}
                          onChange={(e) => setBhajanForm(e.target.value as BhajanCategory)}
                          className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                        >
                          {BHAJAN_FORM_OPTIONS.map((f) => (
                            <option key={f} value={f}>
                              {t.categories[f]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="ai-compose-stanzas"
                          className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                        >
                          Length
                        </label>
                        <select
                          id="ai-compose-stanzas"
                          value={stanzaCount}
                          onChange={(e) => setStanzaCount(Number(e.target.value) as 2 | 4 | 6)}
                          className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                        >
                          <option value={2}>Short (2 stanzas)</option>
                          <option value={4}>Classic (4 stanzas)</option>
                          <option value={6}>Extended (6 stanzas)</option>
                        </select>
                      </div>
                    </div>

                    {/* Collapsible Classical Ragam, Talam, Instrument & Vocal Style for Composition */}
                    <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/60 dark:bg-[#141210]/70 overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setComposeMusicalOpen((open) => !open)}
                        aria-expanded={composeMusicalOpen}
                        className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2">
                          <SlidersHorizontal className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                          <span>
                            Ragam, Talam, Classical Instrument &amp; Vocal Style (Optional)
                            {composeCustomCount > 0 ? ` · ${composeCustomCount} set` : ''}
                          </span>
                        </span>
                        {composeMusicalOpen ? (
                          <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                        )}
                      </button>

                      {composeMusicalOpen && (
                        <div className="px-3.5 pb-3.5 pt-2 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor="ai-compose-ragam"
                                className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                              >
                                {ext.ragamLabel}
                              </label>
                              <select
                                id="ai-compose-ragam"
                                value={composeRagam}
                                onChange={(e) => setComposeRagam(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                              >
                                <option value="">Auto-choose classical Ragam</option>
                                {RAGAM_GROUPS.map((group) => (
                                  <optgroup key={group.group} label={group.group}>
                                    {group.items.map((item) => (
                                      <option key={item.value} value={item.value}>
                                        {item.label}
                                      </option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label
                                htmlFor="ai-compose-talam"
                                className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                              >
                                {ext.talamLabel}
                              </label>
                              <select
                                id="ai-compose-talam"
                                value={composeTalam}
                                onChange={(e) => setComposeTalam(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                              >
                                <option value="">Auto-choose classical Talam</option>
                                {TALAM_GROUPS.map((group) => (
                                  <optgroup key={group.group} label={group.group}>
                                    {group.items.map((item) => (
                                      <option key={item.value} value={item.value}>
                                        {item.label}
                                      </option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="ai-compose-vocal-style"
                              className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                            >
                              {aiCopy.vocalStyleLabel}
                            </label>
                            <select
                              id="ai-compose-vocal-style"
                              value={composeVocalStyle}
                              onChange={(e) => setComposeVocalStyle(e.target.value as VocalStyleId)}
                              className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                            >
                              <optgroup label="Iconic Classical &amp; Devotional Styles (M.S. Subbulakshmi &amp; Legends)">
                                {LEGENDARY_VOCAL_STYLES.map((item) => (
                                  <option key={item.id} value={item.id}>
                                    {item.label}
                                  </option>
                                ))}
                              </optgroup>
                              <optgroup label="Core Devotional Vocal Formats">
                                {TRADITIONAL_VOCAL_STYLES.map((item) => (
                                  <option key={item.id} value={item.id}>
                                    {item.label}
                                  </option>
                                ))}
                              </optgroup>
                            </select>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label
                                htmlFor="ai-compose-vocal-age"
                                className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                              >
                                Vocal Age &amp; Register
                              </label>
                              <select
                                id="ai-compose-vocal-age"
                                value={composeVocalAge}
                                onChange={(e) => setComposeVocalAge(e.target.value as VocalAgeId)}
                                className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                              >
                                {VOCAL_AGE_OPTIONS.map((ageOpt) => (
                                  <option key={ageOpt.id} value={ageOpt.id}>
                                    {ageOpt.label}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div>
                              <label
                                htmlFor="ai-compose-instrument"
                                className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                              >
                                {aiCopy.soloInstrumentLabel}
                              </label>
                              <select
                                id="ai-compose-instrument"
                                value={composeInstrument}
                                onChange={(e) =>
                                  setComposeInstrument(e.target.value as SoundPreset | '')
                                }
                                className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                              >
                                <option value="">Auto-choose instrument</option>
                                {INSTRUMENT_FAMILY_GROUPS.map((grp) => (
                                  <optgroup key={grp.family} label={grp.label}>
                                    {INSTRUMENT_CHOICES.filter(
                                      (opt) => opt.family === grp.family
                                    ).map((opt) => (
                                      <option key={opt.id} value={opt.id}>
                                        {ext.instrumentLabels[opt.id] || opt.label}
                                      </option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[11px] font-medium text-[#78716C] dark:text-[#A8A095]">
                        Quick inspiration
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {AI_BHAJAN_PROMPT_STARTERS.map((starter) => (
                          <button
                            key={starter}
                            type="button"
                            onClick={() => setTheme(starter)}
                            className="px-2.5 py-1 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-[11px] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer text-left"
                          >
                            {starter.length > 36 ? `${starter.slice(0, 36)}…` : starter}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="ai-compose-theme"
                        className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                      >
                        {ext.themeLabel}
                      </label>
                      <textarea
                        id="ai-compose-theme"
                        rows={4}
                        maxLength={4000}
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        placeholder={aiCopy.composePlaceholder}
                        className="w-full p-3.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708] resize-y"
                      />

                      {looksLikePastedLyrics && (
                        <div className="mt-2.5 rounded-xl border border-[#B53708]/30 dark:border-[#E06A3B]/35 bg-[#B53708]/[0.06] dark:bg-[#E06A3B]/10 p-3 flex flex-wrap items-center justify-between gap-2.5">
                          <p className="text-xs text-[#44403C] dark:text-[#D6CFC5]">
                            Pasted lyrics detected — convert directly into an AI Song Transcript?
                          </p>
                          <button
                            type="button"
                            disabled={generatingTranscript}
                            onClick={() => void handleConvertThemeLyricsToTranscript()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Generate AI Transcript</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {composeError && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[#991B1B]/30 dark:border-[#FCA5A5]/30 bg-[#FEF2F2] dark:bg-[#2A1515] px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs text-[#991B1B] dark:text-[#FCA5A5]"
                      >
                        <p className="leading-relaxed">{composeError}</p>
                        <button
                          type="button"
                          onClick={() => void runCompose()}
                          className="shrink-0 px-2.5 py-1 rounded-lg border border-current font-medium hover:opacity-80 cursor-pointer whitespace-nowrap"
                        >
                          Retry
                        </button>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={composing}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {composing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{ext.composingBtn}</span>
                        </>
                      ) : (
                        <>
                          <Feather className="w-4 h-4" />
                          <span>
                            {ext.composeBtn} ({langOption.nativeName})
                          </span>
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      void generateTranscriptDirect({ switchToTranscriptTab: true });
                    }}
                    className="space-y-4"
                  >
                    <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      Just paste your bhajan or devotional lyrics below — title, Ragam, Talam, and BPM are auto-detected unless you customize them.
                    </p>

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <label
                          htmlFor="ai-quick-paste-lyrics"
                          className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]"
                        >
                          {aiCopy.lyricsInputLabel}
                        </label>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handlePasteFromClipboard()}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            <ClipboardPaste className="w-3 h-3" />
                            <span>Paste</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => lyricsFileInputRef.current?.click()}
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] dark:hover:text-[#E06A3B] cursor-pointer whitespace-nowrap"
                          >
                            <Upload className="w-3 h-3" />
                            <span>.txt</span>
                          </button>
                          {transcriptLyrics && (
                            <button
                              type="button"
                              onClick={() => {
                                setTranscriptLyrics('');
                                setSelectedLibraryId('');
                              }}
                              className="inline-flex items-center gap-0.5 text-[11px] text-[#78716C] hover:text-[#991B1B] cursor-pointer"
                              aria-label="Clear pasted lyrics"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                      <textarea
                        id="ai-quick-paste-lyrics"
                        rows={5}
                        maxLength={9000}
                        value={transcriptLyrics}
                        onChange={(e) => {
                          setSelectedLibraryId('');
                          setTranscriptLyrics(e.target.value);
                        }}
                        placeholder={aiCopy.lyricsInputPlaceholder}
                        className="w-full p-3.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708] resize-y"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="ai-quick-preset"
                          className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                        >
                          {aiCopy.aiToolPresetLabel}
                        </label>
                        <select
                          id="ai-quick-preset"
                          value={toolPreset}
                          onChange={(e) => setToolPreset(e.target.value as ToolPresetId)}
                          className="w-full px-3 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                        >
                          <option value="suno">{aiCopy.toolPresets.suno}</option>
                          <option value="lyria">{aiCopy.toolPresets.lyria}</option>
                          <option value="studio">{aiCopy.toolPresets.studio}</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="ai-quick-instrument"
                          className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                        >
                          {aiCopy.soloInstrumentLabel}
                        </label>
                        <select
                          id="ai-quick-instrument"
                          value={leadInstrument}
                          onChange={(e) => setLeadInstrument(e.target.value as SoundPreset)}
                          className="w-full px-3 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                        >
                          {INSTRUMENT_FAMILY_GROUPS.map((grp) => (
                            <optgroup key={grp.family} label={grp.label}>
                              {INSTRUMENT_CHOICES.filter((opt) => opt.family === grp.family).map(
                                (opt) => (
                                  <option key={opt.id} value={opt.id}>
                                    {ext.instrumentLabels[opt.id] || opt.label}
                                  </option>
                                )
                              )}
                            </optgroup>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="ai-quick-vocal"
                          className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                        >
                          {aiCopy.vocalStyleLabel}
                        </label>
                        <select
                          id="ai-quick-vocal"
                          value={vocalStyle}
                          onChange={(e) => setVocalStyle(e.target.value as VocalStyleId)}
                          className="w-full px-3 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                        >
                          <optgroup label="Iconic Classical &amp; Devotional Styles (M.S. Subbulakshmi &amp; Legends)">
                            {LEGENDARY_VOCAL_STYLES.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.label}
                              </option>
                            ))}
                          </optgroup>
                          <optgroup label="Core Devotional Vocal Formats">
                            {TRADITIONAL_VOCAL_STYLES.map((item) => (
                              <option key={item.id} value={item.id}>
                                {item.label}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="ai-quick-vocal-age"
                          className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                        >
                          Vocal Age &amp; Register
                        </label>
                        <select
                          id="ai-quick-vocal-age"
                          value={vocalAge}
                          onChange={(e) => setVocalAge(e.target.value as VocalAgeId)}
                          className="w-full px-3 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                        >
                          {VOCAL_AGE_OPTIONS.map((ageOpt) => (
                            <option key={ageOpt.id} value={ageOpt.id}>
                              {ageOpt.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab('transcript')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>
                        Customize Ragam, Talam, BPM, Vocal & Title
                        {customSettingsCount > 0 ? ` (${customSettingsCount} set)` : ''}
                      </span>
                    </button>

                    {transcriptError && (
                      <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                        {transcriptError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={generatingTranscript || transcriptLyrics.trim().length < 10}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {generatingTranscript ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{aiCopy.generatingTranscriptBtn}</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>
                            {aiCopy.generateTranscriptBtn} ({langOption.nativeName})
                          </span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>

              {/* Output Preview */}
              <div className="lg:col-span-7 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-6 min-h-[260px]">
                {composeMode === 'paste-transcript' ? (
                  <div className="h-full flex flex-col justify-center py-6 text-center max-w-md mx-auto">
                    <FileAudio className="w-7 h-7 text-[#B53708] dark:text-[#E06A3B] mx-auto mb-3" />
                    <p className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                      {aiCopy.transcriptEmptyTitle}
                    </p>
                    <p className="mt-2 text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      Paste any devotional lyrics on the left — we automatically structure [Intro], [Chorus], [Verse], and [Solo] tags with authentic Ragam, Talam, BPM, and a phonetic singable script for Suno, Udio, or Lyria.
                    </p>
                    {transcriptResult && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('transcript')}
                        className="mt-4 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer mx-auto whitespace-nowrap"
                      >
                        <FileAudio className="w-3.5 h-3.5" />
                        <span>View Latest Transcript: {transcriptResult.title}</span>
                      </button>
                    )}
                  </div>
                ) : !composed ? (
                  <div className="h-full flex flex-col justify-center py-6 text-center max-w-md mx-auto">
                    <p className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                      {ext.aiComposerTab}
                    </p>
                    <p className="mt-2 text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      {aiCopy.composeEmptyDesc}
                    </p>
                  </div>
                ) : (
                  <div dir={langOption.rtl ? 'rtl' : 'ltr'} className="space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                      <div>
                        <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          {composed.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA]">
                          {composed.subtitle}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handleToggleReciteComposed}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {speechSnap.isActive &&
                          speechSnap.sourceId === `ai-composed-${composed.title}` ? (
                            <>
                              <Square className="w-3 h-3 fill-current text-[#B53708]" />
                              <span>Stop Voice</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                              <span>Listen Aloud</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleCopyComposedLyrics()}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {copiedComposedLyrics ? (
                            <Check className="w-3.5 h-3.5 text-[#15803D]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copiedComposedLyrics ? 'Copied' : 'Copy'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleSendComposedToTranscript}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <FileAudio className="w-3.5 h-3.5" />
                          <span>{aiCopy.sendToTranscriptBtn}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handlePublishComposed}
                          className="px-4 py-2 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {ext.openInPublisher}
                        </button>
                      </div>
                    </div>

                    {/* Classical Ragam, Talam, BPM & Solo Instrument Strip */}
                    {(composed.ragam || composed.talam || composed.bpm) && (
                      <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#44403C] dark:text-[#D6CFC5]">
                          {composed.ragam && (
                            <span>
                              <strong className="text-[#B53708] dark:text-[#E06A3B]">
                                {ext.ragamLabel}:
                              </strong>{' '}
                              {composed.ragam}
                            </span>
                          )}
                          {composed.talam && (
                            <span>
                              <strong className="text-[#B53708] dark:text-[#E06A3B]">
                                {ext.talamLabel}:
                              </strong>{' '}
                              {composed.talam}
                            </span>
                          )}
                          {composed.bpm && (
                            <span className="tabular-nums">
                              <strong className="text-[#B53708] dark:text-[#E06A3B]">
                                {ext.bpmLabel}:
                              </strong>{' '}
                              {composed.bpm}
                            </span>
                          )}
                        </div>
                        {composed.recommendedInstrument && (
                          <button
                            type="button"
                            onClick={() =>
                              onPlayInstrument(
                                composed.recommendedInstrument || 'bansuri',
                                composed.bpm || 82
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <Play className="w-3 h-3" />
                            <span>
                              {ext.instrumentLabels[composed.recommendedInstrument] ||
                                composed.recommendedInstrument}
                            </span>
                          </button>
                        )}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-2">
                          {langOption.nativeName}
                        </p>
                        <div className="whitespace-pre-line text-sm leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
                          {composed.lyricsOriginal}
                        </div>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-2">
                          {t.transliteration}
                        </p>
                        <div className="font-serif whitespace-pre-line text-base leading-relaxed text-[#292524] dark:text-[#EAE3D8]">
                          {composed.lyricsTransliteration}
                        </div>
                      </div>
                    </div>

                    {composed.meaning && (
                      <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722]">
                        <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1.5">
                          {t.meaning}
                        </p>
                        <p className="text-sm leading-relaxed text-[#44403C] dark:text-[#D6CFC5]">
                          {composed.meaning}
                        </p>
                      </div>
                    )}

                    {composed.hashtags && composed.hashtags.length > 0 && (
                      <div className="pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                            <Hash className="w-3 h-3 text-[#B53708] dark:text-[#E06A3B]" />
                            <span>{ext.trendingHashtagsTitle}</span>
                          </p>
                          <button
                            type="button"
                            onClick={handleCopyComposedTags}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            {copiedTags ? (
                              <Check className="w-3 h-3 text-[#15803D]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedTags ? ext.copiedHashtags : ext.copyHashtags}</span>
                          </button>
                        </div>
                        <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA] break-words">
                          {composed.hashtags.join(' ')}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 1B: AI SACRED CHANT, MANTRA & JAPA CREATOR */}
          {activeTab === 'chant' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <form onSubmit={handleCreateChant} className="lg:col-span-5 space-y-5">
                <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                  Create an authentic Sanskrit mantra, Nama Japa, Dhyana Shloka, or peace chant with syllable-by-syllable pronunciation, word meanings, live voice chanting, and a built-in Japa Mala counter.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ai-chant-deity"
                      className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                    >
                      {t.navDeities}
                    </label>
                    <select
                      id="ai-chant-deity"
                      value={chantDeity}
                      onChange={(e) => setChantDeity(e.target.value as Deity)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                    >
                      {DEITIES.map((d) => (
                        <option key={d} value={d}>
                          {t.deities[d]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ai-chant-reps"
                      className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                    >
                      Japa Mala Count
                    </label>
                    <select
                      id="ai-chant-reps"
                      value={chantReps}
                      onChange={(e) =>
                        setChantReps(Number(e.target.value) as 11 | 21 | 54 | 108)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                    >
                      <option value={11}>11 repetitions (Quick)</option>
                      <option value={21}>21 repetitions (Morning)</option>
                      <option value={54}>54 repetitions (Half Mala)</option>
                      <option value={108}>108 repetitions (Full Mala)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <p className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2">
                    Chant Style
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CHANT_TYPE_OPTIONS.map((opt) => {
                      const active = chantType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setChantType(opt.id)}
                          className={`px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#B53708] dark:border-[#E06A3B] bg-[#B53708]/[0.07]'
                              : 'border-[#E4DDD0] dark:border-[#2C2722] hover:border-[#C69338]'
                          }`}
                        >
                          <p className="text-[10px] font-medium text-[#B53708] dark:text-[#E06A3B]">
                            {opt.sanskrit}
                          </p>
                          <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                            {opt.label}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ai-chant-intention"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-2"
                  >
                    Spiritual Intention / Prayer Focus
                  </label>
                  <textarea
                    id="ai-chant-intention"
                    rows={3}
                    maxLength={320}
                    value={chantIntention}
                    onChange={(e) => setChantIntention(e.target.value)}
                    placeholder="e.g., Calmness before morning meditation, clarity of mind, family peace, or devotion..."
                    className="w-full p-3.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708] resize-y"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {AI_CHANT_INTENTION_STARTERS.map((starter) => (
                      <button
                        key={starter}
                        type="button"
                        onClick={() => setChantIntention(starter)}
                        className="px-2.5 py-1 rounded-lg border border-[#E4DDD0] dark:border-[#2C2722] text-[11px] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                      >
                        {starter}
                      </button>
                    ))}
                  </div>
                </div>

                {chantError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-[#991B1B]/30 dark:border-[#FCA5A5]/30 bg-[#FEF2F2] dark:bg-[#2A1515] px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs text-[#991B1B] dark:text-[#FCA5A5]"
                  >
                    <p className="leading-relaxed">{chantError}</p>
                    <button
                      type="button"
                      onClick={() => void runCreateChant()}
                      className="shrink-0 px-2.5 py-1 rounded-lg border border-current font-medium hover:opacity-80 cursor-pointer whitespace-nowrap"
                    >
                      Retry
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={creatingChant}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {creatingChant ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Creating Sacred Chant...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Create Sacred Chant ({langOption.nativeName})</span>
                    </>
                  )}
                </button>
              </form>

              {/* Generated Sacred Chant Output Sanctuary */}
              <div className="lg:col-span-7 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-6 min-h-[320px]">
                {!chantResult ? (
                  <div className="h-full flex flex-col justify-center py-10 text-center max-w-md mx-auto">
                    <Sparkles className="w-7 h-7 text-[#B53708] dark:text-[#E06A3B] mx-auto mb-3" />
                    <p className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                      Sacred Chant &amp; Mantra Sanctuary
                    </p>
                    <p className="mt-2 text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      Choose a deity, chant style, and prayer intention on the left to generate a reverent Sanskrit &amp; {langOption.nativeName} chant with pronunciation cadence and a live Japa Mala counter.
                    </p>
                  </div>
                ) : (
                  <div dir={langOption.rtl ? 'rtl' : 'ltr'} className="space-y-6">
                    {/* Title & Action Bar */}
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                      <div>
                        <p className="text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B]">
                          {t.deities[chantResult.deity]} ·{' '}
                          {CHANT_TYPE_OPTIONS.find((c) => c.id === chantResult.chantType)
                            ?.label || 'Sacred Chant'}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          {chantResult.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handleToggleReciteChant}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {speechSnap.isActive &&
                          speechSnap.sourceId === `ai-chant-${chantResult.title}` ? (
                            <>
                              <Square className="w-3 h-3 fill-current" />
                              <span>Stop Chant Voice</span>
                            </>
                          ) : (
                            <>
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>Chant Aloud</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onPlayInstrument(
                              chantResult.recommendedInstrument || 'om',
                              chantResult.bpm || 64
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Play className="w-3 h-3 text-[#B53708] dark:text-[#E06A3B]" />
                          <span>
                            {ext.instrumentLabels[chantResult.recommendedInstrument] ||
                              chantResult.recommendedInstrument}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => void handleCopyChantText()}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:border-[#B53708] cursor-pointer whitespace-nowrap"
                        >
                          {copiedChant ? (
                            <Check className="w-3.5 h-3.5 text-[#15803D]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copiedChant ? 'Copied' : 'Copy'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handlePublishChant}
                          className="px-3.5 py-2 rounded-lg text-xs font-medium border border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {ext.openInPublisher}
                        </button>
                      </div>
                    </div>

                    {/* Sacred Chant Verse Block */}
                    <div className="rounded-2xl border border-[#C69338]/40 bg-white dark:bg-[#1B1815] p-5 sm:p-6 text-center space-y-3">
                      <p className="font-serif text-xl sm:text-2xl leading-relaxed font-semibold text-[#1C1917] dark:text-[#F4EFE6] whitespace-pre-line">
                        {chantResult.chantDevanagari}
                      </p>
                      {chantResult.chantNativeScript &&
                        chantResult.chantNativeScript !== chantResult.chantDevanagari && (
                          <p className="text-base leading-relaxed text-[#44403C] dark:text-[#D6CFC5] whitespace-pre-line">
                            {chantResult.chantNativeScript}
                          </p>
                        )}
                      {chantResult.phoneticPronunciation && (
                        <p className="pt-2 border-t border-[#E4DDD0]/80 dark:border-[#2C2722] text-xs sm:text-sm italic text-[#B53708] dark:text-[#E06A3B] whitespace-pre-line">
                          Uccharana: {chantResult.phoneticPronunciation}
                        </p>
                      )}
                    </div>

                    {/* Interactive Live Japa Mala Counter with Tactile Haptic Audio-Visual Ripples */}
                    <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {/* Tactile Circular Bead Emblem with Expanding SVG Ripple Rings */}
                          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
                            <svg
                              viewBox="0 0 48 48"
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
                            >
                              {studioJapaPulse && (
                                <g key={studioJapaPulse.id}>
                                  <circle
                                    cx="24"
                                    cy="24"
                                    r="9"
                                    fill={studioJapaPulse.kind === 'complete' ? '#D97706' : '#B53708'}
                                    fillOpacity="0.18"
                                    stroke={studioJapaPulse.kind === 'complete' ? '#D97706' : '#B53708'}
                                    strokeWidth="1.4"
                                    className="japa-svg-ripple"
                                  />
                                  <circle
                                    cx="24"
                                    cy="24"
                                    r="10"
                                    fill="none"
                                    stroke="#D97706"
                                    strokeOpacity="0.55"
                                    strokeWidth="1.1"
                                    className="japa-svg-ripple-secondary"
                                  />
                                </g>
                              )}
                            </svg>
                            <div
                              key={studioJapaPulse ? `sbadge-${studioJapaPulse.id}` : 'sbadge-idle'}
                              className={`relative z-10 w-10 h-10 rounded-full border border-[#C9A679] dark:border-[#6A5640] bg-[#FAF5EB] dark:bg-[#241E18] flex items-center justify-center font-serif text-sm font-semibold tabular-nums text-[#8A3210] dark:text-[#ECC28E] ${
                                studioJapaPulse
                                  ? studioJapaPulse.kind === 'complete'
                                    ? 'japa-haptic-complete'
                                    : studioJapaPulse.kind === 'milestone'
                                    ? 'japa-haptic-milestone'
                                    : 'japa-haptic-tap'
                                  : ''
                              }`}
                            >
                              {japaCount}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                              Live Japa Mala Counter
                            </p>
                            <p className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
                              {japaCount} of {chantResult.recommendedRepetitions} chants completed
                              {japaCount >= chantResult.recommendedRepetitions
                                ? ' · Mala Complete ॐ'
                                : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              const target = Math.max(1, chantResult.recommendedRepetitions);
                              const next = japaCount >= target ? 1 : japaCount + 1;
                              const reached108Mala = next % 108 === 0;
                              const reachedTarget = next === target;
                              const reachedQuarter = next % 27 === 0;
                              const pulseKind: JapaPulseKind =
                                reached108Mala || reachedTarget
                                  ? 'complete'
                                  : reachedQuarter
                                  ? 'milestone'
                                  : 'bead';

                              const rect = e.currentTarget.getBoundingClientRect();
                              const hasCoords = e.clientX !== 0 || e.clientY !== 0;
                              const x = hasCoords
                                ? Math.max(8, Math.min(192, ((e.clientX - rect.left) / Math.max(1, rect.width)) * 200))
                                : 100;
                              const y = hasCoords
                                ? Math.max(6, Math.min(54, ((e.clientY - rect.top) / Math.max(1, rect.height)) * 60))
                                : 30;
                              const pulseId = ++studioJapaPulseCounterRef.current;

                              triggerJapaHardwareHaptic(pulseKind, 'balanced');
                              playSacredJapaBeadSound({
                                kind: pulseKind,
                                material: 'rudraksha',
                                withTactileThump: true,
                                intensity: 'balanced',
                                beadIndexOnMala: ((next - 1) % 108) + 1,
                              });

                              setStudioJapaPulse({ id: pulseId, kind: pulseKind });
                              setStudioJapaRipples((prev) => [
                                ...prev.slice(-3),
                                { id: pulseId, x, y, kind: pulseKind },
                              ]);
                              window.setTimeout(() => {
                                setStudioJapaRipples((prev) =>
                                  prev.filter((r) => r.id !== pulseId)
                                );
                              }, 820);

                              setJapaCount(next);
                              japaTrackerStore.recordBead({
                                mantraLabel: chantResult.title,
                                deity: t.deities[chantResult.deity] || chantResult.deity,
                                source: 'ai-studio',
                                reached108Mala,
                                reachedTarget,
                                sessionBeads: next,
                              });
                            }}
                            className="relative overflow-hidden px-4 py-2 rounded-xl bg-[#B53708] text-white text-xs font-medium hover:bg-[#962D06] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap"
                          >
                            <svg
                              viewBox="0 0 200 60"
                              preserveAspectRatio="none"
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 w-full h-full"
                            >
                              {studioJapaRipples.map((r) => (
                                <circle
                                  key={r.id}
                                  cx={r.x}
                                  cy={r.y}
                                  r={r.kind === 'complete' ? 20 : 14}
                                  fill="#FDE68A"
                                  fillOpacity={r.kind === 'complete' ? 0.42 : 0.3}
                                  className="japa-medallion-ripple"
                                />
                              ))}
                            </svg>
                            <span className="relative z-10">
                              {japaCount >= chantResult.recommendedRepetitions
                                ? 'Start New Round (+1)'
                                : 'Count Bead (+1)'}
                            </span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setJapaCount(0);
                              setStudioJapaPulse(null);
                            }}
                            aria-label="Reset Japa counter"
                            className="p-2 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] text-[#78716C] hover:text-[#1C1917] dark:hover:text-[#F4EFE6] cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="relative h-2 rounded-full bg-[#EFE9DD] dark:bg-[#2A241E] overflow-hidden">
                        <div
                          className="relative h-full rounded-full bg-[#B53708] dark:bg-[#E06A3B] transition-[width] duration-200 overflow-hidden"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.round(
                                (japaCount / Math.max(1, chantResult.recommendedRepetitions)) *
                                  100
                              )
                            )}%`,
                          }}
                        >
                          {studioJapaPulse && (
                            <span
                              key={`barpulse-${studioJapaPulse.id}`}
                              aria-hidden="true"
                              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#FDE68A]/75 to-transparent japa-studio-bar-pulse"
                            />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Word-by-Word Meaning */}
                    {chantResult.wordByWordMeaning.length > 0 && (
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-2">
                          Word-by-Word Sacred Meaning
                        </p>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                          {chantResult.wordByWordMeaning.map((entry, idx) => (
                            <div
                              key={`${entry.word}-${idx}`}
                              className="py-1.5 border-b border-[#E4DDD0]/60 dark:border-[#2C2722] flex items-baseline justify-between gap-2"
                            >
                              <dt className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                                {entry.word}
                              </dt>
                              <dd className="text-[#57534E] dark:text-[#BDB5AA] text-right">
                                {entry.meaning}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}

                    {/* Spiritual Essence & Chanting Guidance */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E4DDD0] dark:border-[#2C2722] text-sm">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1.5">
                          Spiritual Essence
                        </p>
                        <p className="text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                          {chantResult.spiritualEssence}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1.5">
                          Chanting Guidance
                        </p>
                        <p className="text-[#44403C] dark:text-[#D6CFC5] leading-relaxed">
                          {chantResult.chantingGuidance}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Integrated Daily Japa Mala Streak Tracker & Completion History Log inside Create Chant Tab */}
              {!studioJapaDrawerOpen && (
                <div className="lg:col-span-12">
                  <JapaStreakHistoryPanel
                    source="ai-studio"
                    defaultMantraLabel={
                      chantResult?.title || `${t.deities[chantDeity]} Sacred Chant`
                    }
                    defaultDeity={t.deities[chantResult?.deity || chantDeity]}
                    variant="studio"
                  />
                </div>
              )}
            </div>
          )}

          {/* TAB 2: AI SONG TRANSCRIPT GENERATOR (SUNO / UDIO / LYRIA / AI MUSIC TOOLS) */}
          {activeTab === 'transcript' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <form onSubmit={handleGenerateTranscript} className="lg:col-span-5 space-y-4">
                <div>
                  <p className="text-xs text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                    {aiCopy.transcriptSubtitle}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="ai-transcript-library"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1.5"
                  >
                    {aiCopy.selectFromLibrary}
                  </label>
                  <select
                    id="ai-transcript-library"
                    value={selectedLibraryId}
                    onChange={(e) => handleSelectLibraryBhajan(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  >
                    <option value="">{aiCopy.customLyricsOption}</option>
                    {bhajans.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.title} ({t.deities[b.deity]})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ai-transcript-title"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1.5"
                  >
                    {aiCopy.songTitleLabel}
                  </label>
                  <input
                    id="ai-transcript-title"
                    type="text"
                    maxLength={140}
                    value={transcriptTitle}
                    onChange={(e) => setTranscriptTitle(e.target.value)}
                    placeholder={aiCopy.songTitlePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <label
                      htmlFor="ai-transcript-lyrics"
                      className="text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]"
                    >
                      {aiCopy.lyricsInputLabel}
                    </label>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => void handlePasteFromClipboard()}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        <ClipboardPaste className="w-3 h-3" />
                        <span>Paste</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => lyricsFileInputRef.current?.click()}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] dark:hover:text-[#E06A3B] cursor-pointer whitespace-nowrap"
                      >
                        <Upload className="w-3 h-3" />
                        <span>Upload .txt</span>
                      </button>
                      {transcriptLyrics && (
                        <button
                          type="button"
                          onClick={() => {
                            setTranscriptLyrics('');
                            setSelectedLibraryId('');
                          }}
                          className="inline-flex items-center gap-0.5 text-[11px] text-[#78716C] hover:text-[#991B1B] cursor-pointer"
                          aria-label="Clear lyrics"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                  <textarea
                    id="ai-transcript-lyrics"
                    rows={5}
                    maxLength={9000}
                    value={transcriptLyrics}
                    onChange={(e) => {
                      setSelectedLibraryId('');
                      setTranscriptLyrics(e.target.value);
                    }}
                    placeholder={aiCopy.lyricsInputPlaceholder}
                    className="w-full p-3.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708] resize-y"
                  />
                  <p className="mt-1 text-[11px] text-[#78716C] dark:text-[#A8A095]">
                    Only lyrics are required — leave Title, Ragam, Talam, or BPM blank to auto-detect from your pasted text.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="ai-transcript-preset"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1.5"
                  >
                    {aiCopy.aiToolPresetLabel}
                  </label>
                  <select
                    id="ai-transcript-preset"
                    value={toolPreset}
                    onChange={(e) => setToolPreset(e.target.value as ToolPresetId)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  >
                    <option value="suno">{aiCopy.toolPresets.suno}</option>
                    <option value="lyria">{aiCopy.toolPresets.lyria}</option>
                    <option value="studio">{aiCopy.toolPresets.studio}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="ai-transcript-vocal"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1.5"
                  >
                    {aiCopy.vocalStyleLabel}
                  </label>
                  <select
                    id="ai-transcript-vocal"
                    value={vocalStyle}
                    onChange={(e) => setVocalStyle(e.target.value as VocalStyleId)}
                    className="w-full px-3 py-2.5 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  >
                    <optgroup label="Iconic Classical &amp; Devotional Styles (M.S. Subbulakshmi &amp; Legends)">
                      {LEGENDARY_VOCAL_STYLES.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Core Devotional Vocal Formats">
                      {TRADITIONAL_VOCAL_STYLES.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.label}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {selectedVocalStyleObj && (
                    <p className="mt-1 text-[11px] text-[#78716C] dark:text-[#A8A095]">
                      {selectedVocalStyleObj.shortHint}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="ai-transcript-vocal-age"
                      className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1.5"
                    >
                      Vocal Age &amp; Register
                    </label>
                    <select
                      id="ai-transcript-vocal-age"
                      value={vocalAge}
                      onChange={(e) => setVocalAge(e.target.value as VocalAgeId)}
                      className="w-full px-3 py-2.5 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                    >
                      {VOCAL_AGE_OPTIONS.map((ageOpt) => (
                        <option key={ageOpt.id} value={ageOpt.id}>
                          {ageOpt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ai-transcript-instrument"
                      className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1.5"
                    >
                      {aiCopy.soloInstrumentLabel}
                    </label>
                    <select
                      id="ai-transcript-instrument"
                      value={leadInstrument}
                      onChange={(e) => setLeadInstrument(e.target.value as SoundPreset)}
                      className="w-full px-3 py-2.5 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                    >
                      {INSTRUMENT_FAMILY_GROUPS.map((grp) => (
                        <optgroup key={grp.family} label={grp.label}>
                          {INSTRUMENT_CHOICES.filter((opt) => opt.family === grp.family).map(
                            (opt) => (
                              <option key={opt.id} value={opt.id}>
                                {ext.instrumentLabels[opt.id] || opt.label}
                              </option>
                            )
                          )}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Tempo & Tuning Direction Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="ai-transcript-tempo"
                      className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1.5"
                    >
                      Tempo
                    </label>
                    <select
                      id="ai-transcript-tempo"
                      value={transcriptTempo}
                      onChange={(e) => setTranscriptTempo(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                    >
                      <option value="">Auto-detect from lyrics</option>
                      {TEMPO_GUIDE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ai-transcript-tuning"
                      className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1.5"
                    >
                      Tuning
                    </label>
                    <select
                      id="ai-transcript-tuning"
                      value={transcriptTuning}
                      onChange={(e) => setTranscriptTuning(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                    >
                      <option value="">Auto-detect from Ragam</option>
                      {TUNING_GUIDE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Collapsible Custom Musical Settings (Ragam, Talam, BPM, Deity, Mood) */}
                <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0]/60 dark:bg-[#141210]/70 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setCustomMusicalOpen((open) => !open)}
                    aria-expanded={customMusicalOpen}
                    className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs font-medium text-[#44403C] dark:text-[#D6CFC5] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#B53708] dark:text-[#E06A3B]" />
                      <span>
                        Customize Ragam, Talam, BPM & Deity (Optional)
                        {customSettingsCount > 0 ? ` · ${customSettingsCount} set` : ''}
                      </span>
                    </span>
                    {customMusicalOpen ? (
                      <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                    )}
                  </button>

                  {customMusicalOpen && (
                    <div className="px-3.5 pb-3.5 pt-2 border-t border-[#E4DDD0]/75 dark:border-[#2C2722] space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="ai-transcript-deity"
                            className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                          >
                            {t.navDeities}
                          </label>
                          <select
                            id="ai-transcript-deity"
                            value={transcriptDeity}
                            onChange={(e) =>
                              setTranscriptDeity(e.target.value as Deity | '')
                            }
                            className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                          >
                            <option value="">Auto-detect from lyrics</option>
                            {DEITIES.map((d) => (
                              <option key={d} value={d}>
                                {t.deities[d]}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="ai-transcript-mood"
                            className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                          >
                            {ext.moodLabel}
                          </label>
                          <select
                            id="ai-transcript-mood"
                            value={transcriptMood}
                            onChange={(e) =>
                              setTranscriptMood(e.target.value as DevotionalMood | '')
                            }
                            className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                          >
                            <option value="">Auto-detect from lyrics</option>
                            {MOOD_GROUPS.map((group) => (
                              <optgroup key={group.id} label={group.label}>
                                {group.moods.map((m) => (
                                  <option key={m} value={m}>
                                    {t.moods[m]}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="ai-transcript-ragam"
                            className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                          >
                            {ext.ragamLabel}
                          </label>
                          <select
                            id="ai-transcript-ragam"
                            value={transcriptRagamHint}
                            onChange={(e) => setTranscriptRagamHint(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                          >
                            <option value="">Auto-detect from lyrics</option>
                            {transcriptRagamHint &&
                              !RAGAM_SUGGESTIONS.includes(transcriptRagamHint) && (
                                <option value={transcriptRagamHint}>
                                  {transcriptRagamHint}
                                </option>
                              )}
                            {RAGAM_GROUPS.map((group) => (
                              <optgroup key={group.group} label={group.group}>
                                {group.items.map((item) => (
                                  <option key={item.value} value={item.value}>
                                    {item.label}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="ai-transcript-talam"
                            className="block text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA] mb-1"
                          >
                            {ext.talamLabel}
                          </label>
                          <select
                            id="ai-transcript-talam"
                            value={transcriptTalamHint}
                            onChange={(e) => setTranscriptTalamHint(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg text-xs bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                          >
                            <option value="">Auto-detect from lyrics</option>
                            {transcriptTalamHint &&
                              !TALAM_SUGGESTIONS.includes(transcriptTalamHint) && (
                                <option value={transcriptTalamHint}>
                                  {transcriptTalamHint}
                                </option>
                              )}
                            {TALAM_GROUPS.map((group) => (
                              <optgroup key={group.group} label={group.group}>
                                {group.items.map((item) => (
                                  <option key={item.value} value={item.value}>
                                    {item.label}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <label
                            htmlFor="ai-transcript-bpm"
                            className="text-[11px] font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]"
                          >
                            {ext.bpmLabel}:{' '}
                            <span className="tabular-nums text-[#B53708] dark:text-[#E06A3B]">
                              {transcriptBpmHint ? `${transcriptBpmHint} BPM` : 'Auto'}
                            </span>
                          </label>
                          {transcriptBpmHint !== undefined && (
                            <button
                              type="button"
                              onClick={() => setTranscriptBpmHint(undefined)}
                              className="text-[11px] text-[#78716C] hover:text-[#B53708] dark:hover:text-[#E06A3B] cursor-pointer"
                            >
                              Reset to Auto
                            </button>
                          )}
                        </div>
                        <input
                          id="ai-transcript-bpm"
                          type="range"
                          min={56}
                          max={136}
                          step={2}
                          value={transcriptBpmHint ?? 82}
                          onChange={(e) => setTranscriptBpmHint(Number(e.target.value))}
                          className="w-full accent-[#B53708] cursor-pointer"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {transcriptError && (
                  <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                    {transcriptError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={generatingTranscript}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {generatingTranscript ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{aiCopy.generatingTranscriptBtn}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {aiCopy.generateTranscriptBtn} ({langOption.nativeName})
                      </span>
                    </>
                  )}
                </button>
              </form>

              {/* Transcript Output Panel */}
              <div className="lg:col-span-7 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-6 min-h-[340px]">
                {!transcriptResult ? (
                  <div className="h-full flex flex-col justify-center py-8 text-center max-w-md mx-auto">
                    <FileAudio className="w-7 h-7 text-[#B53708] dark:text-[#E06A3B] mx-auto mb-3" />
                    <p className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                      {aiCopy.transcriptEmptyTitle}
                    </p>
                    <p className="mt-2 text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      {aiCopy.transcriptEmptyDesc}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {/* Top strip: Title + Classical Specs + Download */}
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                      <div dir={langOption.rtl ? 'rtl' : 'ltr'} className="space-y-1.5">
                        <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                          {transcriptResult.title}
                        </h3>
                        <p className="text-xs text-[#57534E] dark:text-[#BDB5AA]">
                          {transcriptResult.ragam} · {transcriptResult.talam} ·{' '}
                          <span className="tabular-nums font-medium text-[#B53708] dark:text-[#E06A3B]">
                            {transcriptResult.bpm} BPM
                          </span>
                        </p>
                        {(transcriptResult.tempoDescription || transcriptResult.tuning) && (
                          <dl className="pt-1 space-y-0.5 text-xs text-[#44403C] dark:text-[#D6CFC5]">
                            {transcriptResult.tempoDescription && (
                              <div className="flex flex-wrap gap-x-1.5">
                                <dt className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                                  Tempo:
                                </dt>
                                <dd>{transcriptResult.tempoDescription}</dd>
                              </div>
                            )}
                            {transcriptResult.tuning && (
                              <div className="flex flex-wrap gap-x-1.5">
                                <dt className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                                  Tuning:
                                </dt>
                                <dd>{transcriptResult.tuning}</dd>
                              </div>
                            )}
                          </dl>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onPlayInstrument(
                              transcriptResult.recommendedInstrument,
                              transcriptResult.bpm
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] cursor-pointer whitespace-nowrap"
                        >
                          <Play className="w-3 h-3 text-[#B53708] dark:text-[#E06A3B]" />
                          <span>
                            {ext.instrumentLabels[transcriptResult.recommendedInstrument] ||
                              transcriptResult.recommendedInstrument}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadTranscript}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>{aiCopy.downloadTranscriptBtn}</span>
                        </button>
                      </div>
                    </div>

                    {/* 1. Style / Genre Prompt */}
                    <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                          {aiCopy.stylePromptHeading}
                        </p>
                        <button
                          type="button"
                          onClick={() => void handleCopyText(transcriptResult.stylePrompt, 'style')}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          {copiedField === 'style' ? (
                            <Check className="w-3 h-3 text-[#15803D]" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>
                            {copiedField === 'style'
                              ? aiCopy.copiedLabel
                              : aiCopy.copyStylePromptBtn}
                          </span>
                        </button>
                      </div>
                      <p className="text-xs leading-relaxed text-[#1C1917] dark:text-[#F4EFE6] font-mono bg-[#F9F6F0] dark:bg-[#141210] p-3 rounded-lg border border-[#E4DDD0]/70 dark:border-[#2C2722]">
                        {transcriptResult.stylePrompt}
                      </p>
                    </div>

                    {/* 2. Structured Tagged Transcript (Selected Language Script) */}
                    <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                          {aiCopy.fullTranscriptHeading} · {langOption.nativeName}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            void handleCopyText(transcriptResult.structuredTranscript, 'script')
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          {copiedField === 'script' ? (
                            <Check className="w-3 h-3 text-[#15803D]" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>
                            {copiedField === 'script'
                              ? aiCopy.copiedLabel
                              : aiCopy.copyTranscriptBtn}
                          </span>
                        </button>
                      </div>
                      <pre
                        dir={langOption.rtl ? 'rtl' : 'ltr'}
                        className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#1C1917] dark:text-[#F4EFE6] max-h-72 overflow-y-auto bg-[#F9F6F0] dark:bg-[#141210] p-3.5 rounded-lg border border-[#E4DDD0]/70 dark:border-[#2C2722]"
                      >
                        {transcriptResult.structuredTranscript}
                      </pre>
                    </div>

                    {/* 3. Phonetic Singable Transcript (For AI Vocals) */}
                    {transcriptResult.phoneticSingableTranscript && (
                      <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                            {aiCopy.phoneticVersionHeading}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              void handleCopyText(
                                transcriptResult.phoneticSingableTranscript,
                                'phonetic'
                              )
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            {copiedField === 'phonetic' ? (
                              <Check className="w-3 h-3 text-[#15803D]" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>
                              {copiedField === 'phonetic'
                                ? aiCopy.copiedLabel
                                : aiCopy.copyTranscriptBtn}
                            </span>
                          </button>
                        </div>
                        <pre className="whitespace-pre-wrap font-serif text-sm leading-relaxed text-[#292524] dark:text-[#EAE3D8] max-h-60 overflow-y-auto bg-[#F9F6F0] dark:bg-[#141210] p-3.5 rounded-lg border border-[#E4DDD0]/70 dark:border-[#2C2722]">
                          {transcriptResult.phoneticSingableTranscript}
                        </pre>
                      </div>
                    )}

                    {/* 4. Production Cues */}
                    {transcriptResult.productionNotes && (
                      <div
                        dir={langOption.rtl ? 'rtl' : 'ltr'}
                        className="pt-2 border-t border-[#E4DDD0] dark:border-[#2C2722]"
                      >
                        <p className="text-[11px] uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1.5">
                          {aiCopy.productionNotesHeading}
                        </p>
                        <p className="text-xs leading-relaxed text-[#44403C] dark:text-[#D6CFC5] whitespace-pre-line">
                          {transcriptResult.productionNotes}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: SPIRITUAL VERSE & PRAYER GUIDE */}
          {activeTab === 'guide' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    void handleAskGuide();
                  }}
                  className="space-y-4"
                >
                  <label
                    htmlFor="ai-guide-question"
                    className="block text-xs font-medium uppercase tracking-wider text-[#57534E] dark:text-[#BDB5AA]"
                  >
                    {ext.askGuideLabel} ({langOption.nativeName})
                  </label>
                  <textarea
                    id="ai-guide-question"
                    rows={3}
                    maxLength={500}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder={aiCopy.guidePlaceholder}
                    className="w-full p-3.5 rounded-xl text-sm bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708] resize-none"
                  />
                  {guideError && (
                    <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                      {guideError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={asking || question.trim().length < 2}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {asking ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{ext.reflectingBtn}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{ext.askGuideBtn}</span>
                      </>
                    )}
                  </button>
                </form>

                <div className="pt-2 space-y-2">
                  <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                    {ext.quickPrompts}
                  </p>
                  {aiCopy.guideSuggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      disabled={asking}
                      onClick={() => void handleAskGuide(item)}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl text-xs border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-6 min-h-[260px]">
                {!guideAnswer ? (
                  <div className="h-full flex flex-col justify-center py-6 text-center max-w-md mx-auto">
                    <Music className="w-6 h-6 text-[#B53708] dark:text-[#E06A3B] mx-auto mb-3" />
                    <p className="font-serif text-2xl font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                      {ext.sanatanaDharma} · {ext.aiGuideTab}
                    </p>
                    <p className="mt-2 text-sm text-[#57534E] dark:text-[#BDB5AA] leading-relaxed">
                      {aiCopy.guideEmptyDesc}
                    </p>
                  </div>
                ) : (
                  <div
                    dir={langOption.rtl ? 'rtl' : 'ltr'}
                    className="space-y-4 text-[15px] leading-[1.85] text-[#292524] dark:text-[#EAE3D8] whitespace-pre-line"
                  >
                    {guideAnswer}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Recent AI Created Bhajans & Chants History Strip */}
          {recentCreations.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[#E4DDD0] dark:border-[#2C2722] space-y-3">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                  Recent AI Creations ({recentCreations.length})
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRecentCreations([]);
                    try {
                      localStorage.removeItem(LOCAL_AI_CREATIONS_KEY);
                    } catch {
                      // ignore storage error
                    }
                  }}
                  className="text-xs text-[#78716C] hover:text-[#991B1B] cursor-pointer"
                >
                  Clear History
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentCreations.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      if (entry.kind === 'bhajan' && entry.bhajan) {
                        setDeity(entry.deity);
                        setComposed(entry.bhajan);
                        setComposeMode('original');
                        setActiveTab('compose');
                      } else if (entry.kind === 'chant' && entry.chant) {
                        setChantDeity(entry.deity);
                        setChantResult(entry.chant);
                        setJapaCount(0);
                        setActiveTab('chant');
                      }
                    }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-xs text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] transition-colors cursor-pointer"
                  >
                    <span className="text-[10px] font-semibold uppercase text-[#B53708] dark:text-[#E06A3B]">
                      {entry.kind === 'chant' ? 'Chant' : 'Bhajan'}
                    </span>
                    <span className="truncate max-w-[180px]">{entry.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <input
          ref={lyricsFileInputRef}
          type="file"
          accept=".txt,.md,.lrc,text/plain"
          onChange={handleUploadLyricsFile}
          className="hidden"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
