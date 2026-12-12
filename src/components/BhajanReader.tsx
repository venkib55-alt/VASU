import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Check,
  Copy,
  Download,
  Edit3,
  FileAudio,
  Hash,
  Loader2,
  Music,
  Pause,
  Play,
  RefreshCw,
  Send,
  Share2,
  Sparkles,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  db,
  handleFirestoreError,
  isAdminUser,
  OperationType,
  signInWithGoogle,
} from '../firebase';
import {
  getLanguageOption,
  type LanguageCode,
  type UITranslations,
} from '../i18n/translations';
import type { ExtendedUITranslations } from '../i18n/extendedTranslations';
import { getAiStudioCopy } from '../i18n/aiStudioTranslations';
import { getWellnessAndReaderCopy } from '../i18n/wellnessAndReaderTranslations';
import {
  sacredSpeechReader,
  type SpeechReaderSnapshot,
} from '../utils/sacredSpeechReader';
import { getClassicalMusicMeta, getRagaInfo } from '../data/classicalMusicMeta';
import { ragaPreviewSynth } from '../audio/ragaPreviewSynth';
import {
  DEFAULT_TEMPO_GUIDE,
  DEFAULT_TUNING_GUIDE,
  LEGENDARY_VOCAL_STYLES,
  TEMPO_GUIDE_OPTIONS,
  TRADITIONAL_VOCAL_STYLES,
  TUNING_GUIDE_OPTIONS,
  VOCAL_AGE_OPTIONS,
  buildCombinedVocalDirection,
  type VocalAgeId,
  type VocalStyleId,
} from '../data/classicalStudioCatalog';
import { getDeityArtwork } from '../data/sacredArtwork';
import {
  BLUEPRINT_LIMITS,
  DEFAULT_LOGO_URL,
  SOUND_OPTIONS,
  normalizeSoundPreset,
  type Bhajan,
  type ClassicalMusicMeta,
  type Reflection,
  type SiteBranding,
  type SoundPreset,
} from '../types';
import { FollowControl } from './FollowControl';
import { LanguageSelector } from './LanguageSelector';
import {
  DEFAULT_READING_SCALE,
  MAX_READING_SCALE,
  MIN_READING_SCALE,
} from './BhajanCardHeaderControls';
import {
  buildBhajanShareUrl,
  shareDevotionalContent,
} from '../utils/shareUtils';

type ReadingMode = 'translated' | 'both' | 'original' | 'transliteration' | 'meaning';

interface TranslatedBhajan {
  title: string;
  subtitle: string;
  lyricsInTargetScript: string;
  meaning: string;
}

interface BhajanReaderProps {
  bhajan: Bhajan;
  allBhajans: Bhajan[];
  branding: SiteBranding;
  user: User | null;
  isSaved: boolean;
  language: LanguageCode;
  t: UITranslations;
  ext: ExtendedUITranslations;
  soundPreset: SoundPreset;
  isSoundPlaying: boolean;
  soundBpm: number;
  followerCount: number;
  isFollowing: boolean;
  notificationsEnabled: boolean;
  followBusy: boolean;
  onChangeLanguage: (lang: LanguageCode) => void;
  onPlayWithSong: (preset: SoundPreset, bpm?: number) => void;
  onToggleSoundPlay: () => void;
  onChangeSoundBpm: (bpm: number) => void;
  onToggleFollow: () => void;
  onToggleNotifications: () => void;
  onToggleSave: (bhajan: Bhajan) => void;
  onBack: () => void;
  onSelectBhajan: (bhajan: Bhajan) => void;
  onEditBhajan: (bhajan: Bhajan) => void;
  onDeleteBhajan: (bhajan: Bhajan) => Promise<void>;
  readingScale?: number;
  onChangeReadingScale?: (scale: number) => void;
}

function getTranslationCacheKey(bhajanId: string, lang: LanguageCode): string {
  return `onlydevotional9_tr_v1::${bhajanId}::${lang}`;
}

export function BhajanReader({
  bhajan,
  allBhajans,
  branding,
  user,
  isSaved,
  language,
  t,
  ext,
  soundPreset,
  isSoundPlaying,
  soundBpm,
  followerCount,
  isFollowing,
  notificationsEnabled,
  followBusy,
  onChangeLanguage,
  onPlayWithSong,
  onToggleSoundPlay,
  onChangeSoundBpm,
  onToggleFollow,
  onToggleNotifications,
  onToggleSave,
  onBack,
  onSelectBhajan,
  onEditBhajan,
  onDeleteBhajan,
  readingScale,
  onChangeReadingScale,
}: BhajanReaderProps) {
  const hasOriginalScript = bhajan.lyricsOriginal.trim().length > 0;
  const langOption = getLanguageOption(language);
  const aiCopy = getAiStudioCopy(language);
  const wCopy = getWellnessAndReaderCopy(language);
  const baseMusicMeta = getClassicalMusicMeta(bhajan);
  const displayBrandName =
    language === 'en' ? branding.brandHandle || '@OnlyDevotional9' : `@${ext.siteName}`;

  const [mode, setMode] = useState<ReadingMode>(
    language !== 'en'
      ? 'translated'
      : hasOriginalScript
        ? 'both'
        : 'transliteration'
  );
  const [localReadingScale, setLocalReadingScale] = useState<number>(
    readingScale ?? DEFAULT_READING_SCALE
  );
  const activeReadingScale = readingScale ?? localReadingScale;
  const updateReadingScale = (next: number) => {
    const clamped = Math.max(MIN_READING_SCALE, Math.min(MAX_READING_SCALE, Math.round(next)));
    setLocalReadingScale(clamped);
    onChangeReadingScale?.(clamped);
  };
  const [copiedLyrics, setCopiedLyrics] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<'idle' | 'shared' | 'copied'>('idle');
  const [copiedHashtags, setCopiedHashtags] = useState(false);

  // Classical Ragam/Talam/BPM & Hashtags state (base + optional live AI enrichment)
  const [aiMusicMeta, setAiMusicMeta] = useState<ClassicalMusicMeta | null>(null);
  const [loadingMusicMeta, setLoadingMusicMeta] = useState(false);
  const [musicMetaError, setMusicMetaError] = useState<string | null>(null);
  const musicMeta = aiMusicMeta ?? baseMusicMeta;

  // Translation state
  const [translated, setTranslated] = useState<TranslatedBhajan | null>(null);
  const [translating, setTranslating] = useState(false);
  const [translationError, setTranslationError] = useState<string | null>(null);

  // Chanting auto-scroll state
  const [autoScrolling, setAutoScrolling] = useState(false);
  const [scrollPace, setScrollPace] = useState<'slow' | 'medium'>('slow');
  const scrollTimerRef = useRef<number | null>(null);

  // Multilingual Read-Aloud subscription
  const [speechSnap, setSpeechSnap] = useState<SpeechReaderSnapshot>(() =>
    sacredSpeechReader.getSnapshot()
  );

  useEffect(() => {
    return sacredSpeechReader.subscribe((next) => setSpeechSnap(next));
  }, []);

  // 5-second synthesized Raga Alap preview state (uses classicalMusicMeta scales & Shruti)
  const [ragaPreviewPlaying, setRagaPreviewPlaying] = useState(false);
  const [ragaPreviewProgress, setRagaPreviewProgress] = useState(0);

  useEffect(() => {
    ragaPreviewSynth.stop();
    setRagaPreviewPlaying(false);
    setRagaPreviewProgress(0);
    return () => {
      ragaPreviewSynth.stop();
    };
  }, [bhajan.id]);

  // Reflections state
  const [reflections, setReflections] = useState<Reflection[]>([]);
  const [reflectionInput, setReflectionInput] = useState('');
  const [submittingReflection, setSubmittingReflection] = useState(false);
  const [reflectionError, setReflectionError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  // Delete confirmation state
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Inline AI Spiritual Guide state for this bhajan
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Inline AI Song Transcript state (for Suno / Udio / Lyria / AI Music Tools)
  const [transcriptTool, setTranscriptTool] = useState<'suno' | 'lyria' | 'studio'>('suno');
  const [transcriptVocal, setTranscriptVocal] = useState<VocalStyleId>('msSubbulakshmi');
  const [transcriptVocalAge, setTranscriptVocalAge] = useState<VocalAgeId>('auto');
  const [transcriptTempo, setTranscriptTempo] = useState<string>(DEFAULT_TEMPO_GUIDE);
  const [transcriptTuning, setTranscriptTuning] = useState<string>(DEFAULT_TUNING_GUIDE);
  const [transcriptLoading, setTranscriptLoading] = useState(false);
  const [transcriptError, setTranscriptError] = useState<string | null>(null);
  const [transcriptData, setTranscriptData] = useState<{
    title: string;
    stylePrompt: string;
    structuredTranscript: string;
    phoneticSingableTranscript: string;
    ragam: string;
    talam: string;
    tempoDescription?: string;
    tuning?: string;
    bpm: number;
    productionNotes: string;
  } | null>(null);
  const [copiedTranscriptField, setCopiedTranscriptField] = useState<
    'style' | 'script' | 'phonetic' | null
  >(null);

  const canManageBhajan =
    bhajan.source === 'community' &&
    Boolean(
      user &&
        user.emailVerified &&
        (user.uid === bhajan.authorUid || isAdminUser(user))
    );

  // Fetch / load translation whenever language changes to a non-English Indian language
  const fetchTranslation = useCallback(
    async (forceRefresh = false) => {
      if (language === 'en') {
        setTranslated(null);
        setTranslationError(null);
        setTranslating(false);
        return;
      }

      const cacheKey = getTranslationCacheKey(bhajan.id, language);
      if (!forceRefresh) {
        try {
          const cachedRaw = localStorage.getItem(cacheKey);
          if (cachedRaw) {
            const parsed = JSON.parse(cachedRaw) as TranslatedBhajan;
            if (parsed && parsed.lyricsInTargetScript) {
              setTranslated(parsed);
              setTranslationError(null);
              setTranslating(false);
              return;
            }
          }
        } catch {
          // ignore storage cache errors
        }
      }

      setTranslating(true);
      setTranslationError(null);
      try {
        const response = await fetch('/api/translate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            bhajanId: bhajan.id,
            targetLanguage: language,
            title: bhajan.title,
            subtitle: bhajan.subtitle,
            lyricsOriginal: bhajan.lyricsOriginal,
            lyricsTransliteration: bhajan.lyricsTransliteration,
            meaning: bhajan.meaning,
          }),
        });

        const payload = await response.json();
        if (!response.ok) {
          throw new Error(
            typeof payload?.error === 'string'
              ? payload.error
              : 'Translation request failed.'
          );
        }

        const result = payload as TranslatedBhajan;
        setTranslated(result);
        try {
          localStorage.setItem(cacheKey, JSON.stringify(result));
        } catch {
          // ignore storage quota errors
        }
      } catch (err) {
        setTranslated(null);
        setTranslationError(
          err instanceof Error
            ? err.message
            : 'Unable to translate this bhajan right now.'
        );
      } finally {
        setTranslating(false);
      }
    },
    [bhajan, language]
  );

  useEffect(() => {
    void fetchTranslation(false);
  }, [fetchTranslation]);

  // Adjust reading mode when switching bhajan or language
  useEffect(() => {
    if (language !== 'en') {
      setMode('translated');
    } else {
      setMode(bhajan.lyricsOriginal.trim().length > 0 ? 'both' : 'transliteration');
    }
  }, [bhajan.id, bhajan.lyricsOriginal, language]);

  useEffect(() => {
    setAutoScrolling(false);
    setConfirmDelete(false);
    setAiAnswer(null);
    setAiError(null);
    setAiQuestion('');
    setAiMusicMeta(null);
    setMusicMetaError(null);
    setTranscriptData(null);
    setTranscriptError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [bhajan.id]);

  useEffect(() => {
    setTranscriptData(null);
    setTranscriptError(null);
  }, [language]);

  // Hands-free chanting auto-scroll loop
  useEffect(() => {
    if (!autoScrolling) {
      if (scrollTimerRef.current !== null) {
        window.clearInterval(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
      return;
    }

    const stepPx = scrollPace === 'slow' ? 1 : 2;
    scrollTimerRef.current = window.setInterval(() => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setAutoScrolling(false);
      } else {
        window.scrollBy({ top: stepPx, behavior: 'auto' });
      }
    }, 55);

    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearInterval(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
    };
  }, [autoScrolling, scrollPace]);

  // Live Firestore public reflections query
  useEffect(() => {
    const reflectionsPath = 'reflections';
    const q = query(
      collection(db, reflectionsPath),
      where('isPublic', '==', true)
    );
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: Reflection[] = [];
        snapshot.forEach((docSnap) => {
          const data = docSnap.data();
          if (data.bhajanSlug === bhajan.id) {
            const createdAtMs =
              data.createdAt && typeof data.createdAt.toMillis === 'function'
                ? data.createdAt.toMillis()
                : Date.now();
            items.push({
              id: docSnap.id,
              bhajanSlug: String(data.bhajanSlug),
              authorUid: String(data.authorUid),
              authorName: String(data.authorName),
              message: String(data.message),
              isPublic: Boolean(data.isPublic),
              createdAtMs,
            });
          }
        });
        items.sort((a, b) => b.createdAtMs - a.createdAtMs);
        setReflections(items);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, reflectionsPath);
      }
    );
    return () => unsubscribe();
  }, [bhajan.id]);

  const activeTitle =
    language !== 'en' && translated?.title ? translated.title : bhajan.title;
  const activeSubtitle =
    language !== 'en' && translated?.subtitle ? translated.subtitle : bhajan.subtitle;
  const activeMeaning =
    language !== 'en' && translated?.meaning ? translated.meaning : bhajan.meaning;
  const isDevanagariLanguage =
    language === 'sa' || language === 'hi' || language === 'mr';
  const originalHasDevanagari = /[\u0900-\u097F]/.test(bhajan.lyricsOriginal);
  const activeLyricsForSpeech =
    language === 'sa' && originalHasDevanagari
      ? bhajan.lyricsOriginal
      : language !== 'en' && translated?.lyricsInTargetScript
        ? translated.lyricsInTargetScript
        : isDevanagariLanguage && originalHasDevanagari
          ? bhajan.lyricsOriginal
          : bhajan.lyricsTransliteration || bhajan.lyricsOriginal;

  const isSanskritChantWork =
    bhajan.language.toLowerCase().includes('sanskrit') ||
    bhajan.category === 'Mantra' ||
    bhajan.category === 'Stotra';

  const handleReadBhajanPart = (
    part: 'full' | 'lyrics' | 'meaning' | 'sanskrit'
  ) => {
    const readLang: LanguageCode = part === 'sanskrit' ? 'sa' : language;
    const sourceId = `bhajan-${bhajan.id}-${part}-${readLang}`;
    if (speechSnap.isActive && speechSnap.sourceId === sourceId) {
      sacredSpeechReader.stop();
      return;
    }

    let textToRead = '';
    let recitationStyle: 'standard' | 'sanskrit-chant' =
      readLang === 'sa' ? 'sanskrit-chant' : 'standard';

    if (part === 'sanskrit') {
      textToRead = bhajan.lyricsOriginal.trim() || bhajan.lyricsTransliteration;
      recitationStyle = 'sanskrit-chant';
    } else if (part === 'lyrics') {
      textToRead = `${activeTitle}.\n\n${activeLyricsForSpeech}`;
      if (isSanskritChantWork && (language === 'sa' || originalHasDevanagari)) {
        recitationStyle = 'sanskrit-chant';
      }
    } else if (part === 'meaning') {
      textToRead = `${activeTitle}.\n\n${activeMeaning}`;
    } else {
      textToRead = [
        activeTitle,
        activeSubtitle,
        activeLyricsForSpeech,
        activeMeaning ? `${t.meaning}: ${activeMeaning}` : '',
      ]
        .filter((s) => s && s.trim().length > 0)
        .join('\n\n');
    }

    sacredSpeechReader.readText({
      sourceId,
      title: part === 'sanskrit' ? `${activeTitle} (संस्कृतम्)` : activeTitle,
      text: textToRead,
      language: readLang,
      recitationStyle,
    });
  };

  const handleCopyLyrics = async () => {
    const parts = [
      `${activeTitle} — ${bhajan.poet}`,
      `${ext.ragamLabel}: ${musicMeta.ragam} | ${ext.talamLabel}: ${musicMeta.talam} | ${musicMeta.bpm} BPM`,
      language !== 'en' && translated?.lyricsInTargetScript
        ? `\n${translated.lyricsInTargetScript.trim()}`
        : bhajan.lyricsOriginal.trim()
          ? `\n${bhajan.lyricsOriginal.trim()}`
          : '',
      `\n${bhajan.lyricsTransliteration.trim()}`,
      `\n${musicMeta.hashtags.join(' ')}`,
      `\nShared via ${displayBrandName} (${ext.sanatanaDharma})`,
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(parts.join('\n'));
      setCopiedLyrics(true);
      window.setTimeout(() => setCopiedLyrics(false), 2200);
    } catch {
      setCopiedLyrics(false);
    }
  };

  const handleCopyHashtags = async () => {
    try {
      await navigator.clipboard.writeText(musicMeta.hashtags.join(' '));
      setCopiedHashtags(true);
      window.setTimeout(() => setCopiedHashtags(false), 2200);
    } catch {
      setCopiedHashtags(false);
    }
  };

  const handleFetchAiMusicMeta = async () => {
    setLoadingMusicMeta(true);
    setMusicMetaError(null);
    try {
      const response = await fetch('/api/ai/music-meta', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bhajanId: bhajan.id,
          title: bhajan.title,
          deity: bhajan.deity,
          category: bhajan.category,
          mood: bhajan.mood,
          lyrics: bhajan.lyricsTransliteration,
          targetLanguage: language,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || 'Unable to generate classical suggestions.');
      }
      setAiMusicMeta({
        ...(payload as ClassicalMusicMeta),
        recommendedInstrument: normalizeSoundPreset(payload.recommendedInstrument),
      });
    } catch (err) {
      setMusicMetaError(
        err instanceof Error ? err.message : 'Unable to fetch classical suggestions.'
      );
    } finally {
      setLoadingMusicMeta(false);
    }
  };

  const handleShareLink = async () => {
    const shareUrl = buildBhajanShareUrl(bhajan.id);
    const res = await shareDevotionalContent({
      title: `${activeTitle} · OnlyDevotional9`,
      text: bhajan.openingVerse,
      url: shareUrl,
    });
    if (res === 'shared' || res === 'copied') {
      setShareFeedback(res);
      window.setTimeout(() => setShareFeedback('idle'), 2400);
    }
  };

  const handlePostReflection = async (e: React.FormEvent) => {
    e.preventDefault();
    setReflectionError(null);

    if (!user) {
      setReflectionError('Please sign in with Google to share a reflection.');
      return;
    }

    const trimmed = reflectionInput.trim();
    if (
      trimmed.length < BLUEPRINT_LIMITS.reflectionMessage.min ||
      trimmed.length > BLUEPRINT_LIMITS.reflectionMessage.max
    ) {
      setReflectionError(
        `Reflection must be between ${BLUEPRINT_LIMITS.reflectionMessage.min} and ${BLUEPRINT_LIMITS.reflectionMessage.max} characters.`
      );
      return;
    }

    setSubmittingReflection(true);
    const reflectionId = `ref_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const path = `reflections/${reflectionId}`;
    try {
      const displayName = (user.displayName || 'Devotee').trim().slice(0, 80);
      await setDoc(doc(db, 'reflections', reflectionId), {
        bhajanSlug: bhajan.id,
        authorUid: user.uid,
        authorName: displayName,
        message: trimmed,
        isPublic: true,
        createdAt: serverTimestamp(),
      });
      setReflectionInput('');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setSubmittingReflection(false);
    }
  };

  const handleDeleteReflection = async (reflectionId: string) => {
    const path = `reflections/${reflectionId}`;
    try {
      await deleteDoc(doc(db, 'reflections', reflectionId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const handleSignInForReflection = async () => {
    setSigningIn(true);
    setReflectionError(null);
    try {
      await signInWithGoogle();
    } catch (error) {
      setReflectionError(
        error instanceof Error ? error.message : 'Unable to complete sign-in.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleConfirmDeleteBhajan = async () => {
    setDeleting(true);
    try {
      await onDeleteBhajan(bhajan);
    } finally {
      setDeleting(false);
    }
  };

  const handleAskBhajanAi = async (customPrompt?: string) => {
    const queryText = (customPrompt ?? aiQuestion).trim();
    if (queryText.length < 2) return;
    if (customPrompt) setAiQuestion(customPrompt);
    setAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch('/api/ai/guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: queryText,
          bhajanTitle: bhajan.title,
          bhajanLyrics: bhajan.lyricsTransliteration,
          targetLanguage: language,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || 'Could not reach spiritual guide.');
      }
      setAiAnswer(String(payload.answer || ''));
    } catch (err) {
      setAiError(
        err instanceof Error ? err.message : 'Unable to generate insight right now.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleGenerateReaderTranscript = async () => {
    setTranscriptLoading(true);
    setTranscriptError(null);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 75000);
    try {
      const sourceLyrics =
        language !== 'en' && translated?.lyricsInTargetScript
          ? translated.lyricsInTargetScript.trim()
          : language === 'en'
            ? bhajan.lyricsTransliteration.trim() || bhajan.lyricsOriginal.trim()
            : bhajan.lyricsOriginal.trim() || bhajan.lyricsTransliteration.trim();

      const response = await fetch('/api/ai/transcript', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          title: activeTitle,
          deity: bhajan.deity,
          mood: bhajan.mood,
          lyrics: sourceLyrics,
          ragam: musicMeta.ragam,
          talam: musicMeta.talam,
          tempo: transcriptTempo.trim(),
          tuning: transcriptTuning.trim(),
          bpm: musicMeta.bpm,
          instrument: musicMeta.recommendedInstrument,
          vocalStyle: buildCombinedVocalDirection(transcriptVocal, transcriptVocalAge),
          vocalAge: transcriptVocalAge,
          toolPreset: transcriptTool,
          targetLanguage: language,
        }),
      });
      const rawText = await response.text();
      let payload: Record<string, unknown> | null = null;
      if (rawText.trim().length > 0) {
        try {
          payload = JSON.parse(rawText) as Record<string, unknown>;
        } catch {
          payload = null;
        }
      }
      if (!response.ok || !payload) {
        const msg =
          payload && typeof payload.error === 'string' && payload.error.trim().length > 0
            ? payload.error.trim()
            : response.status === 503 || response.status === 504 || response.status === 502
              ? 'The AI service is momentarily busy. Please try again in a few seconds.'
              : 'Could not generate AI song transcript.';
        throw new Error(msg);
      }
      setTranscriptData(payload as unknown as NonNullable<typeof transcriptData>);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setTranscriptError('The AI transcript request took too long. Please try again.');
      } else {
        setTranscriptError(
          err instanceof Error ? err.message : 'Unable to generate AI song transcript.'
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      setTranscriptLoading(false);
    }
  };

  const handleCopyTranscriptPart = async (
    text: string,
    field: 'style' | 'script' | 'phonetic'
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTranscriptField(field);
      window.setTimeout(() => setCopiedTranscriptField(null), 2000);
    } catch {
      setCopiedTranscriptField(null);
    }
  };

  const handleDownloadReaderTranscript = () => {
    if (!transcriptData) return;
    const text = [
      `TITLE: ${transcriptData.title}`,
      `RAGAM: ${transcriptData.ragam} | TALAM: ${transcriptData.talam} | BPM: ${transcriptData.bpm}`,
      transcriptData.tempoDescription ? `TEMPO: ${transcriptData.tempoDescription}` : '',
      transcriptData.tuning ? `TUNING: ${transcriptData.tuning}` : '',
      '',
      '=== AI MUSIC STYLE / GENRE PROMPT ===',
      transcriptData.stylePrompt,
      '',
      `=== STRUCTURED AI SONG TRANSCRIPT (${langOption.nativeName}) ===`,
      transcriptData.structuredTranscript,
      '',
      '=== PHONETIC SINGABLE TRANSCRIPT (FOR AI VOCALS) ===',
      transcriptData.phoneticSingableTranscript,
      '',
      '=== PRODUCTION NOTES ===',
      transcriptData.productionNotes,
      '',
      `Generated via ${displayBrandName} (${ext.sanatanaDharma})`,
    ]
      .filter((line, idx, arr) => line !== '' || arr[idx - 1] !== '')
      .join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${bhajan.id}-ai-song-transcript.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const relatedBhajans = allBhajans
    .filter(
      (item) =>
        item.id !== bhajan.id &&
        (item.deity === bhajan.deity || item.mood === bhajan.mood)
    )
    .slice(0, 4);

  const scaleFactor = activeReadingScale / 100;
  const verseStyle = {
    fontSize: `${Math.round(19.5 * scaleFactor * 10) / 10}px`,
    lineHeight: 1.95,
  };
  const indicStyle = {
    fontSize: `${Math.round(22.5 * scaleFactor * 10) / 10}px`,
    lineHeight: 2.05,
  };
  const meaningStyle = {
    fontSize: `${Math.round(17 * scaleFactor * 10) / 10}px`,
    lineHeight: 1.85,
  };

  return (
    <article className="max-w-[1200px] mx-auto px-6 py-10 lg:py-14">
      {/* Top breadcrumb / action row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E4DDD0] dark:border-[#2C2722]">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#57534E] dark:text-[#BDB5AA] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.backToLibrary}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <LanguageSelector
            id="reader-language-selector"
            value={language}
            onChange={onChangeLanguage}
            label={t.translateWebsite}
          />

          <button
            type="button"
            onClick={() => onToggleSave(bhajan)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              isSaved
                ? 'border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] bg-[#B53708]/5'
                : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
            }`}
          >
            {isSaved ? (
              <BookmarkCheck className="w-3.5 h-3.5" />
            ) : (
              <Bookmark className="w-3.5 h-3.5" />
            )}
            <span>{isSaved ? t.savedLabel : t.save}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLyrics}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedLyrics ? (
              <Check className="w-3.5 h-3.5 text-[#15803D]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copiedLyrics ? t.copied : t.copyLyrics}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleShareLink()}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              shareFeedback !== 'idle'
                ? 'border-[#15803D]/50 bg-[#15803D]/10 text-[#15803D] dark:border-[#4ADE80]/40 dark:text-[#86EFAC]'
                : 'border-[#B53708]/45 bg-[#B53708]/10 dark:bg-[#E06A3B]/15 text-[#B53708] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white'
            }`}
          >
            {shareFeedback !== 'idle' ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
            <span>
              {shareFeedback === 'shared'
                ? 'Shared!'
                : shareFeedback === 'copied'
                  ? t.linkCopied
                  : t.shareLink}
            </span>
          </button>

          {canManageBhajan && (
            <>
              <button
                type="button"
                onClick={() => onEditBhajan(bhajan)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>

              {!confirmDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#991B1B] dark:text-[#F87171] hover:border-[#991B1B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 pl-2">
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={handleConfirmDeleteBhajan}
                    className="px-3 py-2 rounded-xl text-xs font-medium bg-[#991B1B] text-white hover:bg-[#7F1D1D] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
                  >
                    {deleting ? 'Deleting...' : 'Confirm Delete'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="px-3 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] cursor-pointer whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Asymmetric 70/30 Editorial Reading Layout */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Main Reading Column (8 cols) */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-wider uppercase text-[#78716C] dark:text-[#A8A095] mb-4">
            <span>{t.deities[bhajan.deity]}</span>
            <span aria-hidden="true">·</span>
            <span>{t.categories[bhajan.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{bhajan.language}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {bhajan.readTimeMinutes} {t.minChant}
            </span>
          </div>

          <h1
            dir={langOption.rtl && translated ? 'rtl' : 'ltr'}
            className="font-serif font-semibold text-[#1C1917] dark:text-[#F4EFE6]"
          >
            {activeTitle}
          </h1>

          {language !== 'en' && translated && translated.title !== bhajan.title && (
            <p className="mt-1.5 text-xs text-[#78716C] dark:text-[#A8A095]">
              {bhajan.title}
            </p>
          )}

          {activeSubtitle && (
            <p
              dir={langOption.rtl && translated ? 'rtl' : 'ltr'}
              className="mt-3 text-base text-[#57534E] dark:text-[#BDB5AA] max-w-2xl leading-relaxed"
            >
              {activeSubtitle}
            </p>
          )}

          {/* Sacred Darshan Picture for this Deity & Bhajan */}
          {(() => {
            const art = getDeityArtwork(bhajan.deity);
            return (
              <figure className="mt-6 rounded-2xl overflow-hidden border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#161310]">
                <div className="aspect-[16/9] max-h-[340px] w-full overflow-hidden bg-[#231B13]">
                  <img
                    src={art.src}
                    alt={`${activeTitle} — ${art.alt}`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${art.objectPosition || 'object-center'}`}
                  />
                </div>
                <figcaption className="px-4 py-2.5 text-xs font-serif italic text-[#78716C] dark:text-[#A8A095]">
                  {art.title} — {art.caption}
                </figcaption>
              </figure>
            );
          })()}

          {/* Translation Status / Error Notice */}
          {language !== 'en' && translating && (
            <div className="mt-5 px-4 py-3 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3]/70 dark:bg-[#1B1815] flex items-center gap-2.5 text-xs text-[#57534E] dark:text-[#BDB5AA]">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#B53708] dark:text-[#E06A3B] shrink-0" />
              <span>
                {t.translatingNotice} ({langOption.nativeName})...
              </span>
            </div>
          )}

          {language !== 'en' && translationError && (
            <div
              role="alert"
              className="mt-5 px-4 py-3 rounded-xl border border-[#FECACA] dark:border-[#5C2424] bg-[#FEF2F2] dark:bg-[#2C1616] flex flex-wrap items-center justify-between gap-3 text-xs text-[#991B1B] dark:text-[#FCA5A5]"
            >
              <span>{translationError}</span>
              <button
                type="button"
                onClick={() => void fetchTranslation(true)}
                className="inline-flex items-center gap-1.5 font-medium underline cursor-pointer whitespace-nowrap"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{t.retryTranslation}</span>
              </button>
            </div>
          )}

          {/* Reader Workspace Toolbar: Script Switcher + Typography + Auto-Scroll */}
          <div className="mt-8 py-4 border-y border-[#E4DDD0] dark:border-[#2C2722] flex flex-wrap items-center justify-between gap-4">
            {/* Script mode segmented buttons */}
            <div
              role="tablist"
              aria-label="Lyrics display format"
              className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F2EDE3] dark:bg-[#1E1B18]"
            >
              {language !== 'en' && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'translated'}
                  onClick={() => setMode('translated')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'translated'
                      ? 'bg-white dark:bg-[#2B2621] text-[#B53708] dark:text-[#E06A3B]'
                      : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                  }`}
                >
                  {langOption.nativeName}
                </button>
              )}
              {hasOriginalScript && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'both'}
                  onClick={() => setMode('both')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'both'
                      ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                      : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                  }`}
                >
                  {t.sideBySide}
                </button>
              )}
              {hasOriginalScript && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'original'}
                  onClick={() => setMode('original')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'original'
                      ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                      : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                  }`}
                >
                  {t.originalScript}
                </button>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'transliteration'}
                onClick={() => setMode('transliteration')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'transliteration'
                    ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                    : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                }`}
              >
                {t.transliteration}
              </button>
              {activeMeaning.trim().length > 0 && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'meaning'}
                  onClick={() => setMode('meaning')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'meaning'
                      ? 'bg-white dark:bg-[#2B2621] text-[#1C1917] dark:text-[#F4EFE6]'
                      : 'text-[#57534E] dark:text-[#A8A095] hover:text-[#1C1917] dark:hover:text-[#F4EFE6]'
                  }`}
                >
                  {t.meaning}
                </button>
              )}
            </div>

            {/* Quick-Access Instant Reading Scale Slider & Hands-free Chanting Scroll */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                aria-label="Reading font size slider"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#161310]"
              >
                <span
                  aria-hidden="true"
                  className="text-[11px] font-serif font-semibold text-[#78716C] dark:text-[#A8A095] select-none"
                >
                  A
                </span>
                <label htmlFor="reader-font-scale-slider" className="sr-only">
                  Adjust bhajan reading font size
                </label>
                <input
                  id="reader-font-scale-slider"
                  type="range"
                  min={MIN_READING_SCALE}
                  max={MAX_READING_SCALE}
                  step={5}
                  value={activeReadingScale}
                  onChange={(e) => updateReadingScale(Number(e.target.value))}
                  className="w-24 sm:w-32 h-1.5 accent-[#B53708] dark:accent-[#E06A3B] cursor-pointer"
                />
                <span
                  aria-hidden="true"
                  className="text-sm font-serif font-bold text-[#1C1917] dark:text-[#F4EFE6] select-none"
                >
                  A
                </span>
                <span className="text-xs font-medium tabular-nums text-[#B53708] dark:text-[#E06A3B] w-10 text-right">
                  {activeReadingScale}%
                </span>
                {activeReadingScale !== DEFAULT_READING_SCALE && (
                  <button
                    type="button"
                    onClick={() => updateReadingScale(DEFAULT_READING_SCALE)}
                    title="Reset reading scale to 100%"
                    aria-label="Reset reading scale to 100%"
                    className="p-0.5 text-[#78716C] hover:text-[#B53708] dark:hover:text-[#E06A3B] transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setAutoScrolling((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  autoScrolling
                    ? 'border-[#B53708] bg-[#B53708] text-white'
                    : 'border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                }`}
              >
                {autoScrolling ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                <span>{autoScrolling ? t.pauseScroll : t.autoScroll}</span>
              </button>

              {autoScrolling && (
                <button
                  type="button"
                  onClick={() =>
                    setScrollPace((prev) => (prev === 'slow' ? 'medium' : 'slow'))
                  }
                  className="px-2.5 py-1.5 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#57534E] dark:text-[#BDB5AA] hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                >
                  {scrollPace === 'slow' ? 'Calm' : 'Steady'}
                </button>
              )}
            </div>
          </div>

          {/* Multilingual Enhanced Read-Aloud Action Strip */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'full', label: wCopy.listenFull, show: true, langOverride: language },
                { id: 'lyrics', label: wCopy.listenLyrics, show: true, langOverride: language },
                {
                  id: 'sanskrit',
                  label: 'संस्कृतम् · Sanskrit',
                  show: hasOriginalScript && originalHasDevanagari && language !== 'sa',
                  langOverride: 'sa' as LanguageCode,
                },
                {
                  id: 'meaning',
                  label: wCopy.listenMeaning,
                  show: activeMeaning.trim().length > 0,
                  langOverride: language,
                },
              ] as const
            )
              .filter((btn) => btn.show)
              .map((btn) => {
                const sourceId = `bhajan-${bhajan.id}-${btn.id}-${btn.langOverride}`;
                const active =
                  speechSnap.isActive && speechSnap.sourceId === sourceId;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    disabled={btn.id !== 'sanskrit' && language !== 'en' && translating}
                    onClick={() => handleReadBhajanPart(btn.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 ${
                      active
                        ? 'border-[#B53708] bg-[#B53708] text-white'
                        : btn.id === 'sanskrit'
                          ? 'border-[#D97706]/50 dark:border-[#E06A3B]/50 bg-[#FDF8EF] dark:bg-[#231D17] text-[#9A3412] dark:text-[#F6B26B] hover:border-[#B53708]'
                          : 'border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B]'
                    }`}
                  >
                    {active ? (
                      <Square className="w-3 h-3 fill-current" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                    <span>{active ? wCopy.stopReading : btn.label}</span>
                  </button>
                );
              })}
            <span className="text-[11px] text-[#78716C] dark:text-[#A8A095] ml-1">
              {langOption.nativeName}
            </span>
          </div>

          {/* Lyrics Canvas */}
          <div className="mt-10">
            {mode === 'translated' && language !== 'en' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                <div dir={langOption.rtl ? 'rtl' : 'ltr'}>
                  <h2 className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B] pb-3 mb-6 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                    {langOption.nativeName} · {t.translatedNotice}
                  </h2>
                  {translated ? (
                    <div
                      style={indicStyle}
                      className="whitespace-pre-line text-[#1C1917] dark:text-[#F4EFE6] transition-[font-size] duration-100"
                    >
                      {translated.lyricsInTargetScript}
                    </div>
                  ) : translating ? (
                    <div className="space-y-3 py-2">
                      <div className="h-4 w-3/4 bg-[#E4DDD0]/70 dark:bg-[#2C2722]" />
                      <div className="h-4 w-5/6 bg-[#E4DDD0]/70 dark:bg-[#2C2722]" />
                      <div className="h-4 w-2/3 bg-[#E4DDD0]/70 dark:bg-[#2C2722]" />
                      <div className="h-4 w-4/5 bg-[#E4DDD0]/70 dark:bg-[#2C2722] mt-6" />
                      <div className="h-4 w-3/4 bg-[#E4DDD0]/70 dark:bg-[#2C2722]" />
                    </div>
                  ) : (
                    <div
                      style={verseStyle}
                      className="font-serif whitespace-pre-line text-[#292524] dark:text-[#EAE3D8] transition-[font-size] duration-100"
                    >
                      {bhajan.lyricsTransliteration}
                    </div>
                  )}
                </div>

                <div>
                  <h2 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] pb-3 mb-6 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                    {t.transliteration}
                  </h2>
                  <div
                    style={verseStyle}
                    className="font-serif whitespace-pre-line text-[#292524] dark:text-[#EAE3D8] transition-[font-size] duration-100"
                  >
                    {bhajan.lyricsTransliteration}
                  </div>
                </div>
              </div>
            )}

            {mode === 'both' && hasOriginalScript && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                <div>
                  <h2 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] pb-3 mb-6 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                    {t.originalScript}
                  </h2>
                  <div
                    style={indicStyle}
                    className="font-devanagari whitespace-pre-line text-[#1C1917] dark:text-[#F4EFE6] transition-[font-size] duration-100"
                  >
                    {bhajan.lyricsOriginal}
                  </div>
                </div>

                <div>
                  <h2 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] pb-3 mb-6 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                    {t.transliteration}
                  </h2>
                  <div
                    style={verseStyle}
                    className="font-serif whitespace-pre-line text-[#292524] dark:text-[#EAE3D8] transition-[font-size] duration-100"
                  >
                    {bhajan.lyricsTransliteration}
                  </div>
                </div>
              </div>
            )}

            {mode === 'original' && hasOriginalScript && (
              <div className="max-w-2xl">
                <div
                  style={indicStyle}
                  className="font-devanagari whitespace-pre-line text-[#1C1917] dark:text-[#F4EFE6] transition-[font-size] duration-100"
                >
                  {bhajan.lyricsOriginal}
                </div>
              </div>
            )}

            {mode === 'transliteration' && (
              <div className="max-w-2xl">
                <div
                  style={verseStyle}
                  className="font-serif whitespace-pre-line text-[#1C1917] dark:text-[#F4EFE6] transition-[font-size] duration-100"
                >
                  {bhajan.lyricsTransliteration}
                </div>
              </div>
            )}

            {mode === 'meaning' && activeMeaning.trim().length > 0 && (
              <div
                dir={langOption.rtl && translated ? 'rtl' : 'ltr'}
                className="max-w-2xl"
              >
                <h2 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] mb-5">
                  {t.meaning}
                </h2>
                <p
                  style={indicStyle}
                  className="font-serif text-[#292524] dark:text-[#EAE3D8] transition-[font-size] duration-100"
                >
                  {activeMeaning}
                </p>
              </div>
            )}

            {/* Always show essence below lyrics when reading lyrics */}
            {mode !== 'meaning' && activeMeaning.trim().length > 0 && (
              <section
                dir={langOption.rtl && translated ? 'rtl' : 'ltr'}
                className="mt-14 pt-8 border-t border-[#E4DDD0] dark:border-[#2C2722] max-w-2xl"
              >
                <h2 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] mb-4">
                  {t.meaning}
                  {language !== 'en' && translated ? ` · ${langOption.nativeName}` : ''}
                </h2>
                <p
                  style={meaningStyle}
                  className="text-[#44403C] dark:text-[#D6CFC5] transition-[font-size] duration-100"
                >
                  {activeMeaning}
                </p>
              </section>
            )}

            {/* Indian Classical Solo Instruments Background Studio for This Song */}
            <section
              aria-label={ext.soundStudioTitle}
              className="mt-12 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                <div>
                  <p className="text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
                    {ext.soundStudioTitle}
                  </p>
                  <p className="mt-1 text-sm text-[#57534E] dark:text-[#BDB5AA]">
                    {ext.recommendedInstrumentLabel}:{' '}
                    <strong className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                      {ext.instrumentLabels[musicMeta.recommendedInstrument]}
                    </strong>{' '}
                    · {musicMeta.bpm} BPM
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onPlayWithSong(musicMeta.recommendedInstrument, musicMeta.bpm)
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>
                      {isSoundPlaying &&
                      soundPreset === musicMeta.recommendedInstrument
                        ? ext.playingNow
                        : `${ext.playWithSong} (${musicMeta.bpm} BPM)`}
                    </span>
                  </button>

                  {isSoundPlaying && (
                    <button
                      type="button"
                      onClick={onToggleSoundPlay}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] cursor-pointer whitespace-nowrap"
                    >
                      <Pause className="w-3.5 h-3.5" />
                      <span>{ext.paused}</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {SOUND_OPTIONS.map((opt) => {
                  const active = soundPreset === opt.id && isSoundPlaying;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onPlayWithSong(opt.id, musicMeta.bpm)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'border-[#B53708] bg-[#B53708] text-white'
                          : opt.id === musicMeta.recommendedInstrument
                            ? 'border-[#B53708]/60 bg-[#B53708]/5 text-[#B53708] dark:text-[#E06A3B]'
                            : 'border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708]'
                      }`}
                    >
                      {ext.instrumentLabels[opt.id] || opt.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#78716C] dark:text-[#A8A095]">
                <label htmlFor="reader-bpm-slider" className="whitespace-nowrap">
                  {ext.bpmLabel}:
                </label>
                <input
                  id="reader-bpm-slider"
                  type="range"
                  min={52}
                  max={136}
                  step={2}
                  value={soundBpm}
                  onChange={(e) => onChangeSoundBpm(Number(e.target.value))}
                  className="w-36 accent-[#B53708] cursor-pointer"
                />
                <span className="font-medium tabular-nums text-[#1C1917] dark:text-[#F4EFE6]">
                  {soundBpm} BPM
                </span>
              </div>
            </section>

            {/* AI Song Transcript Generator for This Bhajan (Suno / Udio / Lyria / AI Song Tools) */}
            <section
              aria-label={aiCopy.transcriptTitle}
              className="mt-8 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E4DDD0] dark:border-[#2C2722]">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
                    <FileAudio className="w-3.5 h-3.5" />
                    <span>
                      {aiCopy.transcriptTitle} · {langOption.nativeName}
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-[#57534E] dark:text-[#BDB5AA] max-w-xl leading-relaxed">
                    {aiCopy.transcriptSubtitle}
                  </p>
                </div>
                {transcriptData && (
                  <button
                    type="button"
                    onClick={handleDownloadReaderTranscript}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{aiCopy.downloadTranscriptBtn}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
                <div>
                  <label
                    htmlFor="reader-transcript-tool"
                    className="block text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1.5"
                  >
                    {aiCopy.aiToolPresetLabel}
                  </label>
                  <select
                    id="reader-transcript-tool"
                    value={transcriptTool}
                    onChange={(e) =>
                      setTranscriptTool(e.target.value as 'suno' | 'lyria' | 'studio')
                    }
                    className="w-full px-3 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  >
                    <option value="suno">{aiCopy.toolPresets.suno}</option>
                    <option value="lyria">{aiCopy.toolPresets.lyria}</option>
                    <option value="studio">{aiCopy.toolPresets.studio}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="reader-transcript-vocal"
                    className="block text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1.5"
                  >
                    {aiCopy.vocalStyleLabel}
                  </label>
                  <select
                    id="reader-transcript-vocal"
                    value={transcriptVocal}
                    onChange={(e) => setTranscriptVocal(e.target.value as VocalStyleId)}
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
                    htmlFor="reader-transcript-age"
                    className="block text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1.5"
                  >
                    Vocal Age &amp; Register
                  </label>
                  <select
                    id="reader-transcript-age"
                    value={transcriptVocalAge}
                    onChange={(e) => setTranscriptVocalAge(e.target.value as VocalAgeId)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
                  >
                    {VOCAL_AGE_OPTIONS.map((ageOpt) => (
                      <option key={ageOpt.id} value={ageOpt.id}>
                        {ageOpt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  disabled={transcriptLoading}
                  onClick={() => void handleGenerateReaderTranscript()}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {transcriptLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{aiCopy.generatingTranscriptBtn}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{aiCopy.readerTranscriptBtn}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label
                    htmlFor="reader-transcript-tempo"
                    className="block text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1.5"
                  >
                    Tempo
                  </label>
                  <select
                    id="reader-transcript-tempo"
                    value={transcriptTempo}
                    onChange={(e) => setTranscriptTempo(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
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
                    htmlFor="reader-transcript-tuning"
                    className="block text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095] mb-1.5"
                  >
                    Tuning
                  </label>
                  <select
                    id="reader-transcript-tuning"
                    value={transcriptTuning}
                    onChange={(e) => setTranscriptTuning(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] focus:outline-none focus:border-[#B53708]"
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

              {transcriptError && (
                <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                  {transcriptError}
                </p>
              )}

              {transcriptData && (
                <div className="space-y-4 pt-2">
                  {(transcriptData.tempoDescription || transcriptData.tuning) && (
                    <dl className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#191613] p-3.5 space-y-1.5 text-xs text-[#44403C] dark:text-[#D6CFC5]">
                      {transcriptData.tempoDescription && (
                        <div className="flex flex-wrap gap-x-1.5">
                          <dt className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                            Tempo:
                          </dt>
                          <dd>{transcriptData.tempoDescription}</dd>
                        </div>
                      )}
                      {transcriptData.tuning && (
                        <div className="flex flex-wrap gap-x-1.5">
                          <dt className="font-medium text-[#1C1917] dark:text-[#F4EFE6]">
                            Tuning:
                          </dt>
                          <dd>{transcriptData.tuning}</dd>
                        </div>
                      )}
                    </dl>
                  )}

                  {/* Style Prompt */}
                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#B53708] dark:text-[#E06A3B]">
                        {aiCopy.stylePromptHeading}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          void handleCopyTranscriptPart(transcriptData.stylePrompt, 'style')
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        {copiedTranscriptField === 'style' ? (
                          <Check className="w-3 h-3 text-[#15803D]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>
                          {copiedTranscriptField === 'style'
                            ? aiCopy.copiedLabel
                            : aiCopy.copyStylePromptBtn}
                        </span>
                      </button>
                    </div>
                    <p className="text-xs font-mono leading-relaxed text-[#1C1917] dark:text-[#F4EFE6]">
                      {transcriptData.stylePrompt}
                    </p>
                  </div>

                  {/* Structured Tagged Transcript */}
                  <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-3.5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                        {aiCopy.fullTranscriptHeading} ({langOption.nativeName})
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          void handleCopyTranscriptPart(
                            transcriptData.structuredTranscript,
                            'script'
                          )
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                      >
                        {copiedTranscriptField === 'script' ? (
                          <Check className="w-3 h-3 text-[#15803D]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>
                          {copiedTranscriptField === 'script'
                            ? aiCopy.copiedLabel
                            : aiCopy.copyTranscriptBtn}
                        </span>
                      </button>
                    </div>
                    <pre
                      dir={langOption.rtl ? 'rtl' : 'ltr'}
                      className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-[#1C1917] dark:text-[#F4EFE6] max-h-64 overflow-y-auto"
                    >
                      {transcriptData.structuredTranscript}
                    </pre>
                  </div>

                  {/* Phonetic Singable Transcript */}
                  {transcriptData.phoneticSingableTranscript && (
                    <div className="rounded-xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F9F6F0] dark:bg-[#141210] p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#78716C] dark:text-[#A8A095]">
                          {aiCopy.phoneticVersionHeading}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            void handleCopyTranscriptPart(
                              transcriptData.phoneticSingableTranscript,
                              'phonetic'
                            )
                          }
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#B53708] dark:text-[#E06A3B] hover:underline cursor-pointer whitespace-nowrap"
                        >
                          {copiedTranscriptField === 'phonetic' ? (
                            <Check className="w-3 h-3 text-[#15803D]" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>
                            {copiedTranscriptField === 'phonetic'
                              ? aiCopy.copiedLabel
                              : aiCopy.copyTranscriptBtn}
                          </span>
                        </button>
                      </div>
                      <pre className="whitespace-pre-wrap font-serif text-xs sm:text-sm leading-relaxed text-[#292524] dark:text-[#EAE3D8] max-h-52 overflow-y-auto">
                        {transcriptData.phoneticSingableTranscript}
                      </pre>
                    </div>
                  )}

                  {transcriptData.productionNotes && (
                    <p
                      dir={langOption.rtl ? 'rtl' : 'ltr'}
                      className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA] whitespace-pre-line"
                    >
                      <strong className="text-[#1C1917] dark:text-[#F4EFE6]">
                        {aiCopy.productionNotesHeading}:{' '}
                      </strong>
                      {transcriptData.productionNotes}
                    </p>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Right Margin Archival Sidebar (4 cols) */}
        <aside className="lg:col-span-4 lg:border-l lg:border-[#E4DDD0] lg:dark:border-[#2C2722] lg:pl-8 space-y-8">
          {/* Creator Channel Follow Strip (Instagram / YouTube style) */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5">
            <div className="flex items-center gap-3.5 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-transparent p-0.5 flex items-center justify-center shrink-0">
                <img
                  src={branding.logoUrl || DEFAULT_LOGO_URL}
                  alt={`${displayBrandName} transparent emblem`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain dark:brightness-125"
                />
              </div>
              <div>
                <p className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F4EFE6]">
                  {displayBrandName}
                </p>
                <p className="text-xs text-[#78716C] dark:text-[#A8A095]">
                  {ext.sanatanaDharma}
                </p>
              </div>
            </div>
            <FollowControl
              followerCount={followerCount}
              isFollowing={isFollowing}
              notificationsEnabled={notificationsEnabled}
              busy={followBusy}
              compact
              t={t}
              onToggleFollow={onToggleFollow}
              onToggleNotifications={onToggleNotifications}
            />
          </div>

          {/* Classical Ragam, Talam & BPM Suggestion Card */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
                <Music className="w-3.5 h-3.5 shrink-0" />
                <span>{ext.classicalSuggestionTitle}</span>
              </div>
            </div>

            <dl className="divide-y divide-[#E4DDD0] dark:divide-[#2C2722] text-xs border-y border-[#E4DDD0] dark:border-[#2C2722]">
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-[#78716C] dark:text-[#A8A095] shrink-0">
                  {ext.ragamLabel}
                </dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                  {musicMeta.ragam}
                </dd>
              </div>
              {musicMeta.alternateRagams.length > 0 && (
                <div className="py-2.5 flex justify-between gap-3">
                  <dt className="text-[#78716C] dark:text-[#A8A095] shrink-0">
                    {ext.alternateRagamsLabel}
                  </dt>
                  <dd className="text-[#44403C] dark:text-[#D6CFC5] text-right">
                    {musicMeta.alternateRagams.join(' · ')}
                  </dd>
                </div>
              )}
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-[#78716C] dark:text-[#A8A095] shrink-0">
                  {ext.talamLabel}
                </dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                  {musicMeta.talam}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-[#78716C] dark:text-[#A8A095] shrink-0">
                  {ext.suggestedBpmLabel}
                </dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right tabular-nums">
                  {musicMeta.bpm} BPM · {musicMeta.tempoLabel}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-[#78716C] dark:text-[#A8A095] shrink-0">
                  {ext.shrutiLabel}
                </dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                  {musicMeta.shruti}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-[#78716C] dark:text-[#A8A095] shrink-0">
                  {ext.recommendedInstrumentLabel}
                </dt>
                <dd className="font-medium text-[#B53708] dark:text-[#E06A3B] text-right">
                  {ext.instrumentLabels[musicMeta.recommendedInstrument]}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              disabled={loadingMusicMeta}
              onClick={() => void handleFetchAiMusicMeta()}
              className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] hover:border-[#B53708] hover:text-[#B53708] dark:hover:text-[#E06A3B] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {loadingMusicMeta ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{ext.analyzingMusic}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{ext.aiMusicSuggestBtn}</span>
                </>
              )}
            </button>

            {musicMetaError && (
              <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                {musicMetaError}
              </p>
            )}
          </div>

          {/* Raga Mood (Rasa), Performance Time & 5-Second Audio Preview Info-Card */}
          {(() => {
            const ragaInfo = musicMeta.ragaInfo ?? getRagaInfo(musicMeta.ragam, bhajan.mood);
            const handleToggleRagaPreview = () => {
              if (ragaPreviewPlaying) {
                ragaPreviewSynth.stop();
                setRagaPreviewPlaying(false);
                setRagaPreviewProgress(0);
                return;
              }
              setRagaPreviewPlaying(true);
              setRagaPreviewProgress(0);
              const started = ragaPreviewSynth.play({
                ragaInfo,
                shruti: musicMeta.shruti,
                onProgress: (pct) => setRagaPreviewProgress(pct),
                onEnd: () => {
                  setRagaPreviewPlaying(false);
                  setRagaPreviewProgress(0);
                },
              });
              if (!started) {
                setRagaPreviewPlaying(false);
              }
            };

            return (
              <section
                aria-label="Raga mood and performance time"
                className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#FAF7F2] dark:bg-[#191613] p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <p className="text-[11px] font-medium text-[#B53708] dark:text-[#E06A3B]">
                      Raga Guide{ragaInfo.prahar ? ` · ${ragaInfo.prahar}` : ''}
                    </p>
                    <h2 className="font-serif text-lg font-semibold leading-snug text-[#1C1917] dark:text-[#F4EFE6]">
                      {ragaInfo.name}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleRagaPreview}
                    aria-pressed={ragaPreviewPlaying}
                    title={`Play a 5-second synthesized sample in ${ragaInfo.name} (${musicMeta.shruti})`}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      ragaPreviewPlaying
                        ? 'bg-[#B53708] border-[#B53708] text-white hover:bg-[#962D06] dark:bg-[#C94414] dark:border-[#C94414]'
                        : 'bg-white dark:bg-[#1B1815] border-[#B53708] text-[#B53708] dark:border-[#E06A3B] dark:text-[#E06A3B] hover:bg-[#B53708] hover:text-white dark:hover:bg-[#C94414] dark:hover:text-white'
                    }`}
                  >
                    {ragaPreviewPlaying ? (
                      <>
                        <Square className="w-3 h-3 fill-current shrink-0" />
                        <span>Stop Preview</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 fill-current shrink-0" />
                        <span>Preview Raga</span>
                      </>
                    )}
                  </button>
                </div>

                {ragaPreviewPlaying && (
                  <div
                    role="progressbar"
                    aria-label={`Playing 5-second sample of ${ragaInfo.name}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(ragaPreviewProgress * 100)}
                    className="w-full h-1 rounded-full bg-[#E4DDD0] dark:bg-[#2C2722] overflow-hidden"
                  >
                    <div
                      className="h-full bg-[#B53708] dark:bg-[#E06A3B] transition-[width] duration-75"
                      style={{ width: `${Math.round(ragaPreviewProgress * 100)}%` }}
                    />
                  </div>
                )}

                <p className="text-xs leading-relaxed text-[#44403C] dark:text-[#D6CFC5]">
                  {ragaInfo.rasaDescription}
                </p>

                <dl className="divide-y divide-[#E4DDD0] dark:divide-[#2C2722] text-xs border-t border-[#E4DDD0] dark:border-[#2C2722]">
                  <div className="py-2 flex items-baseline justify-between gap-3">
                    <dt className="text-[#78716C] dark:text-[#A8A095] shrink-0">
                      Mood (Rasa)
                    </dt>
                    <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                      {ragaInfo.rasa}
                    </dd>
                  </div>
                  <div className="py-2 flex items-baseline justify-between gap-3">
                    <dt className="text-[#78716C] dark:text-[#A8A095] shrink-0">
                      Best Time
                    </dt>
                    <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right tabular-nums">
                      {ragaInfo.timeOfDay}
                    </dd>
                  </div>
                  {ragaInfo.swaraLabel && (
                    <div className="pt-2 flex items-baseline justify-between gap-3">
                      <dt className="text-[#78716C] dark:text-[#A8A095] shrink-0">
                        Swaras
                      </dt>
                      <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right tracking-wide">
                        {ragaInfo.swaraLabel}
                      </dd>
                    </div>
                  )}
                </dl>
              </section>
            );
          })()}

          {/* Trending Social Media Hashtags Card */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
                <Hash className="w-3.5 h-3.5 shrink-0" />
                <span>{ext.trendingHashtagsTitle}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {musicMeta.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopyHashtags}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-[#F2EDE3] dark:bg-[#24201C] text-[#1C1917] dark:text-[#F4EFE6] hover:bg-[#B53708] hover:text-white transition-colors cursor-pointer"
            >
              {copiedHashtags ? (
                <Check className="w-3.5 h-3.5 text-[#15803D]" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedHashtags ? ext.copiedHashtags : ext.copyHashtags}</span>
            </button>
          </div>

          {/* Inline AI Verse Companion */}
          <div className="rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-white dark:bg-[#1B1815] p-5 space-y-3.5">
            <div className="flex items-center gap-2 text-xs tracking-widest uppercase text-[#B53708] dark:text-[#E06A3B]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {ext.aiInsightTitle} · {langOption.nativeName}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={aiLoading}
                onClick={() =>
                  void handleAskBhajanAi(
                    'Explain the deeper devotional meaning of this bhajan in simple, heartfelt words.'
                  )
                }
                className="px-3 py-1.5 rounded-lg text-xs border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer"
              >
                {ext.explainMeaningBtn}
              </button>
              <button
                type="button"
                disabled={aiLoading}
                onClick={() =>
                  void handleAskBhajanAi(
                    'Offer a short peaceful prayer inspired by this bhajan for daily chanting.'
                  )
                }
                className="px-3 py-1.5 rounded-lg text-xs border border-[#E4DDD0] dark:border-[#2C2722] text-[#44403C] dark:text-[#D6CFC5] hover:border-[#B53708] hover:text-[#B53708] transition-colors cursor-pointer"
              >
                {ext.dailyPrayerBtn}
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleAskBhajanAi();
              }}
              className="flex items-center gap-2"
            >
              <label htmlFor="reader-ai-question" className="sr-only">
                {ext.aiInsightTitle}
              </label>
              <input
                id="reader-ai-question"
                type="text"
                maxLength={240}
                value={aiQuestion}
                onChange={(e) => setAiQuestion(e.target.value)}
                placeholder={aiCopy.guidePlaceholder}
                className="flex-1 px-3 py-2 rounded-xl text-xs bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] focus:outline-none focus:border-[#B53708]"
              />
              <button
                type="submit"
                disabled={aiLoading || aiQuestion.trim().length < 2}
                aria-label={ext.askGuideBtn}
                className="p-2 rounded-xl bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-40 transition-colors cursor-pointer"
              >
                {aiLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
              </button>
            </form>

            {aiError && (
              <p role="alert" className="text-xs text-[#991B1B] dark:text-[#FCA5A5]">
                {aiError}
              </p>
            )}

            {aiAnswer && (
              <div
                dir={langOption.rtl ? 'rtl' : 'ltr'}
                className="p-3.5 rounded-xl bg-[#F9F6F0] dark:bg-[#141210] border border-[#E4DDD0] dark:border-[#2C2722] text-xs leading-relaxed text-[#292524] dark:text-[#EAE3D8] whitespace-pre-line"
              >
                {aiAnswer}
              </div>
            )}
          </div>

          {/* Accession-style Hymn Details */}
          <div>
            <h2 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] mb-4">
              {t.hymnDetails}
            </h2>
            <dl className="divide-y divide-[#E4DDD0] dark:divide-[#2C2722] text-sm border-y border-[#E4DDD0] dark:border-[#2C2722]">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#78716C] dark:text-[#A8A095]">{t.navDeities}</dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                  {t.deities[bhajan.deity]}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#78716C] dark:text-[#A8A095]">{ext.poetLineage}</dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                  {bhajan.poet}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#78716C] dark:text-[#A8A095]">{ext.formLabel}</dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                  {t.categories[bhajan.category]}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#78716C] dark:text-[#A8A095]">{ext.moodLabel}</dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                  {t.moods[bhajan.mood]}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#78716C] dark:text-[#A8A095]">{ext.languageLabel}</dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                  {bhajan.language}
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#78716C] dark:text-[#A8A095]">{ext.sharedBy}</dt>
                <dd className="font-medium text-[#1C1917] dark:text-[#F4EFE6] text-right">
                  {bhajan.authorName}
                </dd>
              </div>
            </dl>
          </div>

          {/* Public Devotee Reflections */}
          <div>
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095]">
                {t.reflections}
              </h2>
              <span className="text-xs text-[#78716C] dark:text-[#A8A095] tabular-nums">
                {reflections.length}
              </span>
            </div>

            {user ? (
              <form onSubmit={handlePostReflection} className="mb-6">
                <label htmlFor="reflection-input" className="sr-only">
                  Leave a prayer or reflection
                </label>
                <textarea
                  id="reflection-input"
                  rows={3}
                  maxLength={BLUEPRINT_LIMITS.reflectionMessage.max}
                  value={reflectionInput}
                  onChange={(e) => setReflectionInput(e.target.value)}
                  placeholder="Share a quiet prayer or what this bhajan means to you..."
                  className="w-full p-3 rounded-xl text-sm bg-white dark:bg-[#1B1815] border border-[#E4DDD0] dark:border-[#2C2722] text-[#1C1917] dark:text-[#F4EFE6] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#B53708] resize-none"
                />
                {reflectionError && (
                  <p className="mt-1.5 text-xs text-[#991B1B] dark:text-[#F87171]">
                    {reflectionError}
                  </p>
                )}
                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#78716C] dark:text-[#A8A095] tabular-nums">
                    {reflectionInput.length}/{BLUEPRINT_LIMITS.reflectionMessage.max}
                  </span>
                  <button
                    type="submit"
                    disabled={submittingReflection || reflectionInput.trim().length < 2}
                    className="px-4 py-1.5 rounded-xl text-xs font-medium bg-[#B53708] text-white hover:bg-[#962D06] disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {submittingReflection ? 'Posting...' : t.postReflection}
                  </button>
                </div>
              </form>
            ) : (
              <div className="mb-6 p-4 rounded-2xl border border-[#E4DDD0] dark:border-[#2C2722] bg-[#F2EDE3]/60 dark:bg-[#1B1815]">
                <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#BDB5AA] mb-3">
                  Sign in with Google to leave a public prayer or reflection on this hymn.
                </p>
                <button
                  type="button"
                  disabled={signingIn}
                  onClick={handleSignInForReflection}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-medium border border-[#1C1917] dark:border-[#F4EFE6] text-[#1C1917] dark:text-[#F4EFE6] hover:bg-[#1C1917] hover:text-white dark:hover:bg-[#F4EFE6] dark:hover:text-[#141210] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {signingIn ? 'Signing in...' : t.signInToReflect}
                </button>
              </div>
            )}

            {reflections.length === 0 ? (
              <p className="text-xs italic text-[#78716C] dark:text-[#A8A095]">
                No reflections yet. Be the first to leave a quiet prayer for fellow
                devotees.
              </p>
            ) : (
              <ul className="divide-y divide-[#E4DDD0] dark:divide-[#2C2722]">
                {reflections.map((item) => {
                  const canDelete =
                    user &&
                    user.emailVerified &&
                    (user.uid === item.authorUid || isAdminUser(user));
                  return (
                    <li key={item.id} className="py-4 first:pt-0">
                      <p className="text-sm leading-relaxed text-[#292524] dark:text-[#EAE3D8]">
                        {item.message}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#78716C] dark:text-[#A8A095]">
                        <span>
                          {item.authorName} ·{' '}
                          {new Date(item.createdAtMs).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => handleDeleteReflection(item.id)}
                            className="text-[#991B1B] dark:text-[#F87171] hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Related Hymns */}
          {relatedBhajans.length > 0 && (
            <div>
              <h2 className="text-xs tracking-widest uppercase text-[#78716C] dark:text-[#A8A095] mb-4">
                {t.continueReading}
              </h2>
              <ul className="divide-y divide-[#E4DDD0] dark:divide-[#2C2722] border-t border-[#E4DDD0] dark:border-[#2C2722]">
                {relatedBhajans.map((related) => (
                  <li key={related.id}>
                    <button
                      type="button"
                      onClick={() => onSelectBhajan(related)}
                      className="w-full text-left py-3.5 group cursor-pointer"
                    >
                      <p className="font-serif text-lg font-medium text-[#1C1917] dark:text-[#F4EFE6] group-hover:text-[#B53708] dark:group-hover:text-[#E06A3B] transition-colors">
                        {related.title}
                      </p>
                      <p className="mt-1 text-xs text-[#78716C] dark:text-[#A8A095]">
                        {t.deities[related.deity]} · {t.categories[related.category]} ·{' '}
                        {related.poet}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
